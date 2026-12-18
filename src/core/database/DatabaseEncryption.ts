import { NativeModules, Platform } from 'react-native';
import { isSQLCipher, open, type DB } from '@op-engineering/op-sqlite';

interface SanadKeystoreNativeModule {
  getDatabaseEncryptionKey: (databaseName: string) => Promise<string>;
  getDatabasePath: (name: string) => Promise<string>;
  isPlaintextDatabase: (name: string) => Promise<boolean>;
  removeDatabaseTemporaryFile: (name: string) => Promise<boolean>;
  promoteEncryptedDatabase: (plainName: string, encryptedName: string) => Promise<boolean>;
  recoverDatabaseMigration: (name: string) => Promise<boolean>;
  setDatabaseMigrationMarker: (name: string, state: string) => Promise<boolean>;
  recordVerifiedDatabaseMigration: (
    name: string,
    encryptedName: string,
    migrationVersion: number,
  ) => Promise<boolean>;
  getDatabaseMigrationMarker: (name: string) => Promise<string>;
  confirmEncryptedDatabase: (name: string) => Promise<boolean>;
  databaseExists: (name: string) => Promise<boolean>;
  keyEnvelopeExists: () => Promise<boolean>;
  hasDatabaseMigrationArtifacts: (name: string) => Promise<boolean>;
}

const DATABASE_MIGRATION_FORMAT_VERSION = 1;
const MAX_SUPPORTED_SCHEMA_VERSION = 17;

function getNativeKeyModule(): SanadKeystoreNativeModule {
  const module = NativeModules.SanadKeystore as SanadKeystoreNativeModule | undefined;
  if (!module ||
      typeof module.getDatabaseEncryptionKey !== 'function' ||
      typeof module.getDatabasePath !== 'function' ||
      typeof module.isPlaintextDatabase !== 'function' ||
      typeof module.removeDatabaseTemporaryFile !== 'function' ||
      typeof module.promoteEncryptedDatabase !== 'function' ||
      typeof module.recoverDatabaseMigration !== 'function' ||
      typeof module.setDatabaseMigrationMarker !== 'function' ||
      typeof module.recordVerifiedDatabaseMigration !== 'function' ||
      typeof module.getDatabaseMigrationMarker !== 'function' ||
      typeof module.confirmEncryptedDatabase !== 'function' ||
      typeof module.databaseExists !== 'function' ||
      typeof module.keyEnvelopeExists !== 'function' ||
      typeof module.hasDatabaseMigrationArtifacts !== 'function') {
    throw new Error('SANAD database encryption is unavailable: Android Keystore bridge is missing.');
  }
  return module;
}

async function requireNativeSuccess(operation: Promise<boolean>, description: string): Promise<void> {
  if (!(await operation)) {
    throw new Error(`SANAD ${description} failed.`);
  }
}

function sqlCipherEscape(value: string): string {
  return value.replace(/'/g, "''");
}

function getResultRows(result: unknown): unknown[] {
  const candidate = result as {
    rows?: unknown[] | { item?: (index: number) => unknown; length?: number };
  };
  if (Array.isArray(candidate.rows)) return candidate.rows;
  if (candidate.rows && typeof candidate.rows.item === 'function') {
    const resultRows: unknown[] = [];
    const length = typeof candidate.rows.length === 'number' ? candidate.rows.length : 0;
    for (let index = 0; index < length; index++) {
      resultRows.push(candidate.rows.item(index));
    }
    return resultRows;
  }
  return [];
}

function getRowValue(row: unknown, key: string): unknown {
  if (!row || typeof row !== 'object') return undefined;
  const record = row as Record<string, unknown>;
  return record[key] ?? Object.values(record)[0];
}

async function verifyDatabaseSchema(
  database: DB,
  label: string,
  allowFreshEmptySchema = false,
): Promise<void> {
  const schema = await database.execute('PRAGMA schema_version;');
  const schemaRows = getResultRows(schema);
  if (schemaRows.length !== 1) {
    throw new Error(`SANAD ${label} schema verification failed.`);
  }
  const schemaCookie = Number(getRowValue(schemaRows[0], 'schema_version'));
  if (!Number.isInteger(schemaCookie) || schemaCookie < 0) {
    throw new Error(`SANAD ${label} schema version is invalid.`);
  }
  if (schemaCookie === 0) {
    if (allowFreshEmptySchema) return;
    throw new Error(`SANAD ${label} application schema history is missing.`);
  }

  const versionRows = getResultRows(
    await database.execute('SELECT version FROM schema_versions ORDER BY version ASC;'),
  );
  if (versionRows.length === 0) {
    throw new Error(`SANAD ${label} application schema history is missing.`);
  }
  for (let index = 0; index < versionRows.length; index++) {
    const version = Number(getRowValue(versionRows[index], 'version'));
    if (!Number.isInteger(version) || version !== index + 1 || version > MAX_SUPPORTED_SCHEMA_VERSION) {
      throw new Error(`SANAD ${label} application schema history is invalid or unsupported.`);
    }
  }
}

async function verifyDatabaseIntegrity(database: DB, label: string): Promise<void> {
  const integrityRows = getResultRows(await database.execute('PRAGMA integrity_check;'));
  if (integrityRows.length === 0) {
    throw new Error(`SANAD ${label} integrity check returned no result.`);
  }
  const integrityValues = integrityRows.map(row => {
    if (row && typeof row === 'object') {
      const record = row as Record<string, unknown>;
      return record.integrity_check ?? Object.values(record)[0];
    }
    return row;
  });
  if (integrityValues.some(value => value !== 'ok')) {
    throw new Error(`SANAD ${label} integrity check failed.`);
  }

  const foreignKeys = await database.execute('PRAGMA foreign_key_check;');
  if (getResultRows(foreignKeys).length > 0) {
    throw new Error(`SANAD ${label} foreign-key check failed.`);
  }
}

async function validatePlaintextMigrationSource(name: string): Promise<void> {
  const source = open({ name });
  try {
    await verifyDatabaseSchema(source, 'plaintext migration source');
    const requiredTables = ['schema_versions', 'demo_users', 'aes_declarations', 'audit_events'];
    const tableRows = getResultRows(
      await source.execute(
        `SELECT name FROM sqlite_master WHERE type = 'table' AND name IN (${requiredTables
          .map(table => `'${table}'`)
          .join(', ')});`,
      ),
    );
    const tableNames = new Set(tableRows.map(row => getRowValue(row, 'name')));
    if (requiredTables.some(table => !tableNames.has(table))) {
      throw new Error('SANAD plaintext migration source application schema is incomplete.');
    }
    await verifyDatabaseIntegrity(source, 'plaintext migration source');
  } finally {
    source.close();
  }
}

async function migratePlaintextDatabase(
  name: string,
  encryptionKey: string,
): Promise<void> {
  await validatePlaintextMigrationSource(name);
  const native = getNativeKeyModule();
  const encryptedName = `${name}.encrypted-migration.tmp`;
  await requireNativeSuccess(
    native.setDatabaseMigrationMarker(name, 'exporting'),
    'database migration marker update',
  );
  await requireNativeSuccess(
    native.removeDatabaseTemporaryFile(encryptedName),
    'stale temporary database cleanup',
  );

  const plain = open({ name });
  try {
    await plain.execute(
      `ATTACH DATABASE '${sqlCipherEscape(await native.getDatabasePath(encryptedName))}' AS encrypted KEY '${sqlCipherEscape(encryptionKey)}';`,
    );
    await plain.execute("SELECT sqlcipher_export('encrypted');");
    await plain.execute('DETACH DATABASE encrypted;');
  } catch (error) {
    try {
      await plain.execute('DETACH DATABASE encrypted;');
    } catch {
      // Preserve the migration error.
    }
    throw error;
  } finally {
    plain.close();
  }

  const encrypted = open({ name: encryptedName, encryptionKey });
  try {
    await verifyDatabaseSchema(encrypted, 'encrypted database');
    await verifyDatabaseIntegrity(encrypted, 'encrypted database');
  } finally {
    encrypted.close();
  }

  await requireNativeSuccess(
    native.recordVerifiedDatabaseMigration(
      name,
      encryptedName,
      DATABASE_MIGRATION_FORMAT_VERSION,
    ),
    'temporary database verification record',
  );
  await requireNativeSuccess(
    native.setDatabaseMigrationMarker(name, 'promoting'),
    'database migration promotion marker update',
  );
  const promoted = await native.promoteEncryptedDatabase(name, encryptedName);
  if (!promoted) {
    throw new Error('SANAD database migration could not be verified and was not finalized.');
  }
}

async function verifyEncryptedDatabase(
  name: string,
  encryptionKey: string,
  allowFreshEmptySchema: boolean,
): Promise<void> {
  const encrypted = open({ name, encryptionKey });
  try {
    await verifyDatabaseSchema(
      encrypted,
      'encrypted final database',
      allowFreshEmptySchema,
    );
    await verifyDatabaseIntegrity(encrypted, 'encrypted final database');
  } finally {
    encrypted.close();
  }
}

export async function openSanadDatabase(params: {
  name: string;
  encryptionKeyProvider?: () => Promise<string>;
}) {
  let sqlCipherEnabled = false;
  try {
    sqlCipherEnabled = typeof isSQLCipher === 'function' && isSQLCipher();
  } catch {
    sqlCipherEnabled = false;
  }

  if (!sqlCipherEnabled) {
    if (Platform.OS === 'android') {
      throw new Error(
        'SANAD database encryption is unavailable: the Android native build is not SQLCipher-enabled.',
      );
    }
    return open({ name: params.name });
  }

  const native = getNativeKeyModule();
  const [databaseExisted, envelopeExisted] = await Promise.all([
    native.databaseExists(params.name),
    native.keyEnvelopeExists(),
  ]);
  const [databaseIsPlaintext, migrationArtifactsExist] = await Promise.all([
    databaseExisted ? native.isPlaintextDatabase(params.name) : Promise.resolve(false),
    native.hasDatabaseMigrationArtifacts(params.name),
  ]);

  if (!envelopeExisted && migrationArtifactsExist) {
    throw new Error(
      'SANAD database migration artifacts exist without a wrapped key envelope; initialization failed closed.',
    );
  }
  if (!envelopeExisted && databaseExisted && !databaseIsPlaintext) {
    throw new Error(
      'SANAD encrypted database exists without its wrapped key envelope; refusing to generate a replacement key.',
    );
  }
  if (Platform.OS === 'android' && params.encryptionKeyProvider) {
    throw new Error('SANAD Android database keys must be retrieved from the wrapped Keystore envelope.');
  }

  const freshInstall = !databaseExisted && !envelopeExisted && !migrationArtifactsExist;
  if (databaseIsPlaintext) {
    await validatePlaintextMigrationSource(params.name);
  }

  const encryptionKey = params.encryptionKeyProvider
    ? await params.encryptionKeyProvider()
    : await native.getDatabaseEncryptionKey(params.name);

  if (!/^[0-9a-fA-F]{64}$/.test(encryptionKey)) {
    throw new Error('SANAD database encryption key is missing or invalid.');
  }

  await requireNativeSuccess(
    native.recoverDatabaseMigration(params.name),
    'database migration recovery',
  );

  const databaseExistsAfterRecovery = await native.databaseExists(params.name);
  if (!databaseExistsAfterRecovery && envelopeExisted) {
    throw new Error(
      'SANAD encrypted database is missing while a wrapped database key envelope exists; initialization failed closed.',
    );
  }

  if (await native.isPlaintextDatabase(params.name)) {
    await migratePlaintextDatabase(params.name, encryptionKey);
  } else {
    await verifyEncryptedDatabase(params.name, encryptionKey, freshInstall);
  }

  if (await native.getDatabaseMigrationMarker(params.name)) {
    const confirmed = await native.confirmEncryptedDatabase(params.name);
    if (!confirmed) {
      throw new Error('SANAD encrypted database confirmation failed.');
    }
  }
  return open({ name: params.name, encryptionKey });
}
