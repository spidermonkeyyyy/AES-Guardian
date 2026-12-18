jest.mock('@op-engineering/op-sqlite', () => ({
  open: jest.fn(),
  isSQLCipher: () => true,
  isLibsql: () => false,
}));

import { NativeModules, Platform } from 'react-native';
import { open } from '@op-engineering/op-sqlite';
import { openSanadDatabase } from '../DatabaseEncryption';

const mockOpen = open as jest.MockedFunction<typeof open>;
const nativeModuleKey = 'SanadKeystore';

function getAppliedVersions(sql: string) {
  if (sql !== 'SELECT version FROM schema_versions ORDER BY version ASC;') return undefined;
  return {
    rowsAffected: 0,
    rows: Array.from({ length: 17 }, (_, index) => ({ version: index + 1 })),
  };
}

function makeValidDatabaseConnection() {
  const execute = jest.fn(async (sql: string): Promise<{ rowsAffected: number; rows: unknown[] }> => {
    if (sql === 'PRAGMA schema_version;') {
      return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
    }
    const appliedVersions = getAppliedVersions(sql);
    if (appliedVersions) return appliedVersions;
    if (sql.startsWith('SELECT name FROM sqlite_master')) {
      return {
        rowsAffected: 0,
        rows: ['schema_versions', 'demo_users', 'aes_declarations', 'audit_events'].map(name => ({ name })),
      };
    }
    if (sql === 'PRAGMA integrity_check;') {
      return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
    }
    return { rowsAffected: 0, rows: [] };
  });
  return { close: jest.fn(), execute };
}

function setNativeModule(module: Record<string, unknown> | undefined) {
  if (module) {
    if (!module.recoverDatabaseMigration) {
      module.recoverDatabaseMigration = jest.fn(async () => true);
    }
    if (!module.setDatabaseMigrationMarker) {
      module.setDatabaseMigrationMarker = jest.fn(async () => true);
    }
    if (!module.recordVerifiedDatabaseMigration) {
      module.recordVerifiedDatabaseMigration = jest.fn(async () => true);
    }
    if (!module.getDatabasePath) {
      module.getDatabasePath = jest.fn(async (name: string) => `/data/data/com.sanad/databases/${name}`);
    }
    if (!module.removeDatabaseTemporaryFile) {
      module.removeDatabaseTemporaryFile = jest.fn(async () => true);
    }
    if (!module.isPlaintextDatabase) {
      module.isPlaintextDatabase = jest.fn(async () => false);
    }
    if (!module.promoteEncryptedDatabase) {
      module.promoteEncryptedDatabase = jest.fn(async () => true);
    }
    if (!module.getDatabaseMigrationMarker) {
      module.getDatabaseMigrationMarker = jest.fn(async () => '');
    }
    if (!module.confirmEncryptedDatabase) {
      module.confirmEncryptedDatabase = jest.fn(async () => true);
    }
    if (!module.databaseExists) {
      module.databaseExists = jest.fn(async () => true);
    }
    if (!module.keyEnvelopeExists) {
      module.keyEnvelopeExists = jest.fn(async () => false);
    }
    if (!module.hasDatabaseMigrationArtifacts) {
      module.hasDatabaseMigrationArtifacts = jest.fn(async () => false);
    }
    (NativeModules as Record<string, unknown>)[nativeModuleKey] = module;
  } else {
    delete (NativeModules as Record<string, unknown>)[nativeModuleKey];
  }
}

describe('database encryption initialization', () => {
  beforeAll(() => {
    (Platform as unknown as { OS: string }).OS = 'android';
  });

  afterEach(() => {
    mockOpen.mockReset();
    setNativeModule(undefined);
  });

  it('fails closed when the Android Keystore bridge is missing', async () => {
    await expect(openSanadDatabase({ name: 'missing-bridge.db' })).rejects.toThrow(
      'Android Keystore bridge is missing',
    );
  });

  it('rejects a missing or malformed database key', async () => {
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => 'not-a-key'),
      databaseExists: jest.fn(async () => false),
      keyEnvelopeExists: jest.fn(async () => false),
      promoteEncryptedDatabase: jest.fn(async () => true),
    });

    await expect(openSanadDatabase({ name: 'invalid-key.db' })).rejects.toThrow(
      'database encryption key is missing or invalid',
    );
  });

  it('fails closed when database is missing but a wrapped key envelope exists', async () => {
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => 'e'.repeat(64)),
      keyEnvelopeExists: jest.fn(async () => true),
      databaseExists: jest.fn(async () => false),
      isPlaintextDatabase: jest.fn(async () => false),
      promoteEncryptedDatabase: jest.fn(async () => true),
    });

    await expect(openSanadDatabase({ name: 'missing-with-envelope.db' })).rejects.toThrow(
      'encrypted database is missing while a wrapped database key envelope exists',
    );
  });

  it('does not request or generate a replacement key for an encrypted database without an envelope', async () => {
    const getKey = jest.fn(async () => 'e'.repeat(64));
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      databaseExists: jest.fn(async () => true),
      keyEnvelopeExists: jest.fn(async () => false),
      isPlaintextDatabase: jest.fn(async () => false),
    });

    await expect(openSanadDatabase({ name: 'encrypted-without-envelope.db' })).rejects.toThrow(
      'exists without its wrapped key envelope',
    );
    expect(getKey).not.toHaveBeenCalled();
    expect(mockOpen).not.toHaveBeenCalled();
  });

  it('rejects a caller-supplied key provider on Android', async () => {
    const provider = jest.fn(async () => '4'.repeat(64));
    const getKey = jest.fn(async () => '5'.repeat(64));
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      databaseExists: jest.fn(async () => false),
      keyEnvelopeExists: jest.fn(async () => false),
    });

    await expect(
      openSanadDatabase({ name: 'provider-bypass.db', encryptionKeyProvider: provider }),
    ).rejects.toThrow('must be retrieved from the wrapped Keystore envelope');
    expect(provider).not.toHaveBeenCalled();
    expect(getKey).not.toHaveBeenCalled();
    expect(mockOpen).not.toHaveBeenCalled();
  });

  it('does not generate a key when migration artifacts exist without an envelope', async () => {
    const getKey = jest.fn(async () => 'e'.repeat(64));
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      databaseExists: jest.fn(async () => false),
      keyEnvelopeExists: jest.fn(async () => false),
      hasDatabaseMigrationArtifacts: jest.fn(async () => true),
    });

    await expect(openSanadDatabase({ name: 'orphan-migration.db' })).rejects.toThrow(
      'migration artifacts exist without a wrapped key envelope',
    );
    expect(getKey).not.toHaveBeenCalled();
    expect(mockOpen).not.toHaveBeenCalled();
  });

  it('stops plaintext export when the exporting marker is not durably recorded', async () => {
    const setMarker = jest.fn(async () => false);
    const plaintextCheck = jest.fn(async () => true);
    mockOpen
      .mockReturnValueOnce(makeValidDatabaseConnection() as never)
      .mockReturnValueOnce(makeValidDatabaseConnection() as never);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => '1'.repeat(64)),
      getDatabasePath: jest.fn(async (name: string) => `/data/data/com.sanad/databases/${name}`),
      isPlaintextDatabase: plaintextCheck,
      setDatabaseMigrationMarker: setMarker,
    });

    await expect(openSanadDatabase({ name: 'marker-failure.db' })).rejects.toThrow(
      'database migration marker update failed',
    );
    expect(mockOpen).toHaveBeenCalledTimes(2);
    expect(setMarker).toHaveBeenCalledWith('marker-failure.db', 'exporting');
  });

  it('allows a fresh encrypted database only when no database or envelope exists', async () => {
    const connection = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') return { rowsAffected: 0, rows: [{ schema_version: 0 }] };
        if (sql === 'PRAGMA integrity_check;') return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
        return { rowsAffected: 0, rows: [] };
      }),
    };
    mockOpen.mockReturnValue(connection as never);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => 'f'.repeat(64)),
      keyEnvelopeExists: jest.fn(async () => false),
      databaseExists: jest.fn(async () => false),
      isPlaintextDatabase: jest.fn(async () => false),
      promoteEncryptedDatabase: jest.fn(async () => true),
    });

    await expect(openSanadDatabase({ name: 'fresh.db' })).resolves.toBe(connection);
  });

  it('rejects an existing plaintext source with a zero schema cookie before key generation', async () => {
    const source = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') {
          return { rowsAffected: 0, rows: [{ schema_version: 0 }] };
        }
        return { rowsAffected: 0, rows: [] };
      }),
    };
    mockOpen.mockReturnValue(source as never);
    const getKey = jest.fn(async () => '1'.repeat(64));
    const setMarker = jest.fn(async () => true);
    const removeTemporary = jest.fn(async () => true);
    const promote = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      databaseExists: jest.fn(async () => true),
      keyEnvelopeExists: jest.fn(async () => false),
      isPlaintextDatabase: jest.fn(async () => true),
      setDatabaseMigrationMarker: setMarker,
      removeDatabaseTemporaryFile: removeTemporary,
      promoteEncryptedDatabase: promote,
    });

    await expect(openSanadDatabase({ name: 'zero-cookie-plaintext.db' })).rejects.toThrow(
      'plaintext migration source application schema history is missing',
    );
    expect(source.close).toHaveBeenCalledTimes(1);
    expect(getKey).not.toHaveBeenCalled();
    expect(setMarker).not.toHaveBeenCalled();
    expect(removeTemporary).not.toHaveBeenCalled();
    expect(promote).not.toHaveBeenCalled();
  });

  it('rejects a corrupt plaintext source with a valid header before key generation', async () => {
    const source = makeValidDatabaseConnection();
    source.execute.mockImplementation(async (sql: string) => {
      if (sql === 'PRAGMA schema_version;') {
        return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
      }
      const appliedVersions = getAppliedVersions(sql);
      if (appliedVersions) return appliedVersions;
      if (sql.startsWith('SELECT name FROM sqlite_master')) {
        return {
          rowsAffected: 0,
          rows: ['schema_versions', 'demo_users', 'aes_declarations', 'audit_events'].map(name => ({ name })),
        };
      }
      if (sql === 'PRAGMA integrity_check;') {
        return { rowsAffected: 0, rows: [{ integrity_check: 'database disk image is malformed' }] };
      }
      return { rowsAffected: 0, rows: [] };
    });
    mockOpen.mockReturnValue(source as never);
    const getKey = jest.fn(async () => '2'.repeat(64));
    const setMarker = jest.fn(async () => true);
    const removeTemporary = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      databaseExists: jest.fn(async () => true),
      keyEnvelopeExists: jest.fn(async () => false),
      isPlaintextDatabase: jest.fn(async () => true),
      setDatabaseMigrationMarker: setMarker,
      removeDatabaseTemporaryFile: removeTemporary,
    });

    await expect(openSanadDatabase({ name: 'corrupt-plaintext.db' })).rejects.toThrow(
      'plaintext migration source integrity check failed',
    );
    expect(getKey).not.toHaveBeenCalled();
    expect(setMarker).not.toHaveBeenCalled();
    expect(removeTemporary).not.toHaveBeenCalled();
  });

  it('rejects a truncated header-bearing plaintext source before key generation', async () => {
    const source = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') {
          return { rowsAffected: 0, rows: [] };
        }
        return { rowsAffected: 0, rows: [] };
      }),
    };
    mockOpen.mockReturnValue(source as never);
    const getKey = jest.fn(async () => '3'.repeat(64));
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      databaseExists: jest.fn(async () => true),
      keyEnvelopeExists: jest.fn(async () => false),
      isPlaintextDatabase: jest.fn(async () => true),
    });

    await expect(openSanadDatabase({ name: 'truncated-plaintext.db' })).rejects.toThrow(
      'plaintext migration source schema verification failed',
    );
    expect(getKey).not.toHaveBeenCalled();
    expect(source.close).toHaveBeenCalledTimes(1);
  });

  it('rejects non-contiguous plaintext migration history before key generation', async () => {
    const source = makeValidDatabaseConnection();
    source.execute.mockImplementation(async (sql: string) => {
      if (sql === 'PRAGMA schema_version;') {
        return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
      }
      if (sql === 'SELECT version FROM schema_versions ORDER BY version ASC;') {
        return { rowsAffected: 0, rows: [{ version: 1 }, { version: 3 }] };
      }
      if (sql === 'PRAGMA integrity_check;') {
        return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
      }
      return { rowsAffected: 0, rows: [] };
    });
    mockOpen.mockReturnValue(source as never);
    const getKey = jest.fn(async () => '4'.repeat(64));
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      databaseExists: jest.fn(async () => true),
      keyEnvelopeExists: jest.fn(async () => false),
      isPlaintextDatabase: jest.fn(async () => true),
    });

    await expect(openSanadDatabase({ name: 'invalid-history-plaintext.db' })).rejects.toThrow(
      'application schema history is invalid or unsupported',
    );
    expect(getKey).not.toHaveBeenCalled();
    expect(source.close).toHaveBeenCalledTimes(1);
  });

  it('rejects plaintext migration sources with foreign-key violations before key generation', async () => {
    const source = makeValidDatabaseConnection();
    source.execute.mockImplementation(async (sql: string) => {
      if (sql === 'PRAGMA schema_version;') {
        return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
      }
      const appliedVersions = getAppliedVersions(sql);
      if (appliedVersions) return appliedVersions;
      if (sql.startsWith('SELECT name FROM sqlite_master')) {
        return {
          rowsAffected: 0,
          rows: ['schema_versions', 'demo_users', 'aes_declarations', 'audit_events'].map(name => ({ name })),
        };
      }
      if (sql === 'PRAGMA integrity_check;') {
        return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
      }
      if (sql === 'PRAGMA foreign_key_check;') {
        return { rowsAffected: 0, rows: [{ table: 'aes_declarations', rowid: 1 }] };
      }
      return { rowsAffected: 0, rows: [] };
    });
    mockOpen.mockReturnValue(source as never);
    const getKey = jest.fn(async () => '5'.repeat(64));
    const setMarker = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      databaseExists: jest.fn(async () => true),
      keyEnvelopeExists: jest.fn(async () => false),
      isPlaintextDatabase: jest.fn(async () => true),
      setDatabaseMigrationMarker: setMarker,
    });

    await expect(openSanadDatabase({ name: 'foreign-key-plaintext.db' })).rejects.toThrow(
      'plaintext migration source foreign-key check failed',
    );
    expect(getKey).not.toHaveBeenCalled();
    expect(setMarker).not.toHaveBeenCalled();
  });

  it('preserves plaintext and migration artifacts when source validation fails', async () => {
    const source = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') {
          return { rowsAffected: 0, rows: [{ schema_version: 0 }] };
        }
        return { rowsAffected: 0, rows: [] };
      }),
    };
    mockOpen.mockReturnValue(source as never);
    const recover = jest.fn(async () => true);
    const removeTemporary = jest.fn(async () => true);
    const promote = jest.fn(async () => true);
    const setMarker = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => '6'.repeat(64)),
      databaseExists: jest.fn(async () => true),
      keyEnvelopeExists: jest.fn(async () => true),
      isPlaintextDatabase: jest.fn(async () => true),
      hasDatabaseMigrationArtifacts: jest.fn(async () => true),
      recoverDatabaseMigration: recover,
      removeDatabaseTemporaryFile: removeTemporary,
      promoteEncryptedDatabase: promote,
      setDatabaseMigrationMarker: setMarker,
    });

    await expect(openSanadDatabase({ name: 'preserve-recovery.db' })).rejects.toThrow(
      'plaintext migration source application schema history is missing',
    );
    expect(recover).not.toHaveBeenCalled();
    expect(removeTemporary).not.toHaveBeenCalled();
    expect(promote).not.toHaveBeenCalled();
    expect(setMarker).not.toHaveBeenCalled();
  });

  it('opens an existing encrypted database with the wrapped key', async () => {
    const connection = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') {
          return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
        }
        const appliedVersions = getAppliedVersions(sql);
        if (appliedVersions) return appliedVersions;
        if (sql === 'PRAGMA integrity_check;') {
          return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
        }
        return { rowsAffected: 0, rows: [] };
      }),
    };
    mockOpen.mockReturnValue(connection as never);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => 'a'.repeat(64)),
      keyEnvelopeExists: jest.fn(async () => true),
      isPlaintextDatabase: jest.fn(async () => false),
      promoteEncryptedDatabase: jest.fn(async () => true),
    });

    await expect(openSanadDatabase({ name: 'encrypted.db' })).resolves.toBe(connection);
    expect(mockOpen).toHaveBeenCalledWith({
      name: 'encrypted.db',
      encryptionKey: 'a'.repeat(64),
    });
  });

  it('rejects encrypted databases with a non-contiguous application schema history', async () => {
    const connection = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') {
          return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
        }
        if (sql === 'SELECT version FROM schema_versions ORDER BY version ASC;') {
          return { rowsAffected: 0, rows: [{ version: 1 }, { version: 3 }] };
        }
        return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
      }),
    };
    mockOpen.mockReturnValue(connection as never);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => '8'.repeat(64)),
      keyEnvelopeExists: jest.fn(async () => true),
      isPlaintextDatabase: jest.fn(async () => false),
    });

    await expect(openSanadDatabase({ name: 'invalid-schema-history.db' })).rejects.toThrow(
      'application schema history is invalid or unsupported',
    );
    expect(connection.close).toHaveBeenCalledTimes(1);
  });

  it('recovers interrupted migration state before database classification', async () => {
    const connection = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
        const appliedVersions = getAppliedVersions(sql);
        if (appliedVersions) return appliedVersions;
        if (sql === 'PRAGMA integrity_check;') return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
        return { rowsAffected: 0, rows: [] };
      }),
    };
    mockOpen.mockReturnValue(connection as never);
    const recover = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => 'c'.repeat(64)),
      keyEnvelopeExists: jest.fn(async () => true),
      recoverDatabaseMigration: recover,
      isPlaintextDatabase: jest.fn(async () => false),
      promoteEncryptedDatabase: jest.fn(async () => true),
    });

    await openSanadDatabase({ name: 'restart.db' });
    expect(recover).toHaveBeenCalledWith('restart.db');
  });

  it('exports plaintext to a temporary encrypted database before promotion', async () => {
    const sourceBeforeKey = makeValidDatabaseConnection();
    const sourceBeforeExport = makeValidDatabaseConnection();
    const plain = {
      execute: jest.fn(async () => ({ rowsAffected: 0 })),
      close: jest.fn(),
    };
    const encrypted = {
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') {
          return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
        }
        const appliedVersions = getAppliedVersions(sql);
        if (appliedVersions) return appliedVersions;
        if (sql === 'PRAGMA integrity_check;') {
          return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
        }
        return { rowsAffected: 0, rows: [] };
      }),
      close: jest.fn(),
    };
    mockOpen
      .mockReturnValueOnce(sourceBeforeKey as never)
      .mockReturnValueOnce(sourceBeforeExport as never)
      .mockReturnValueOnce(plain as never)
      .mockReturnValueOnce(encrypted as never)
      .mockReturnValueOnce(encrypted as never)
      .mockReturnValueOnce(encrypted as never);

    const getKey = jest.fn(async () => 'b'.repeat(64));
    const promote = jest.fn(async () => true);
    const recordVerified = jest.fn(async () => true);
    const setMarker = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: getKey,
      getDatabasePath: jest.fn(async (name: string) => `/data/data/com.sanad/databases/${name}`),
      isPlaintextDatabase: jest.fn(async () => true),
      removeDatabaseTemporaryFile: jest.fn(async () => true),
      setDatabaseMigrationMarker: setMarker,
      recordVerifiedDatabaseMigration: recordVerified,
      getDatabaseMigrationMarker: jest.fn(async () => 'promoted'),
      promoteEncryptedDatabase: promote,
    });

    await expect(openSanadDatabase({ name: 'aes_guardian.db' })).resolves.toBe(encrypted);
    expect(plain.execute).toHaveBeenCalledWith(expect.stringContaining('ATTACH DATABASE'));
    expect(plain.execute).toHaveBeenCalledWith("SELECT sqlcipher_export('encrypted');");
    expect(recordVerified).toHaveBeenCalledWith(
      'aes_guardian.db',
      'aes_guardian.db.encrypted-migration.tmp',
      1,
    );
    expect(sourceBeforeKey.close.mock.invocationCallOrder[0]).toBeLessThan(
      getKey.mock.invocationCallOrder[0],
    );
    expect(sourceBeforeExport.close).toHaveBeenCalledTimes(1);
    expect(recordVerified.mock.invocationCallOrder[0]).toBeGreaterThan(
      plain.close.mock.invocationCallOrder[0],
    );
    expect(setMarker).toHaveBeenCalledWith('aes_guardian.db', 'promoting');
    expect(promote).toHaveBeenCalledWith('aes_guardian.db', 'aes_guardian.db.encrypted-migration.tmp');
  });

  it('closes plaintext and encrypted handles and stops if SQLCipher export fails', async () => {
    mockOpen
      .mockReturnValueOnce(makeValidDatabaseConnection() as never)
      .mockReturnValueOnce(makeValidDatabaseConnection() as never);
    const plain = {
      execute: jest.fn(async (sql: string) => {
        if (sql.includes('sqlcipher_export')) {
          throw new Error('export interrupted');
        }
        return { rowsAffected: 0 };
      }),
      close: jest.fn(),
    };
    mockOpen.mockReturnValueOnce(plain as never);
    const promote = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => 'd'.repeat(64)),
      getDatabasePath: jest.fn(async (name: string) => `/data/data/com.sanad/databases/${name}`),
      isPlaintextDatabase: jest.fn(async () => true),
      removeDatabaseTemporaryFile: jest.fn(async () => true),
      promoteEncryptedDatabase: promote,
    });

    await expect(openSanadDatabase({ name: 'failure.db' })).rejects.toThrow('export interrupted');
    expect(plain.close).toHaveBeenCalledTimes(1);
    expect(promote).not.toHaveBeenCalled();
  });

  it('does not promote when the native verification record is rejected', async () => {
    mockOpen
      .mockReturnValueOnce(makeValidDatabaseConnection() as never)
      .mockReturnValueOnce(makeValidDatabaseConnection() as never);
    const plain = {
      execute: jest.fn(async () => ({ rowsAffected: 0 })),
      close: jest.fn(),
    };
    const encrypted = {
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
        const appliedVersions = getAppliedVersions(sql);
        if (appliedVersions) return appliedVersions;
        if (sql === 'PRAGMA integrity_check;') return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
        return { rowsAffected: 0, rows: [] };
      }),
      close: jest.fn(),
    };
    mockOpen.mockReturnValueOnce(plain as never).mockReturnValueOnce(encrypted as never);
    const promote = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => '2'.repeat(64)),
      getDatabasePath: jest.fn(async (name: string) => `/data/data/com.sanad/databases/${name}`),
      isPlaintextDatabase: jest.fn(async () => true),
      removeDatabaseTemporaryFile: jest.fn(async () => true),
      recordVerifiedDatabaseMigration: jest.fn(async () => false),
      promoteEncryptedDatabase: promote,
    });

    await expect(openSanadDatabase({ name: 'verification-record-failure.db' })).rejects.toThrow(
      'temporary database verification record failed',
    );
    expect(encrypted.close).toHaveBeenCalledTimes(1);
    expect(promote).not.toHaveBeenCalled();
  });

  it('rejects encrypted verification when integrity_check returns no rows', async () => {
    const connection = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
        const appliedVersions = getAppliedVersions(sql);
        if (appliedVersions) return appliedVersions;
        if (sql === 'PRAGMA integrity_check;') return { rowsAffected: 0, rows: [] };
        return { rowsAffected: 0, rows: [] };
      }),
    };
    mockOpen.mockReturnValue(connection as never);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => '3'.repeat(64)),
      keyEnvelopeExists: jest.fn(async () => true),
      isPlaintextDatabase: jest.fn(async () => false),
    });

    await expect(openSanadDatabase({ name: 'empty-integrity-result.db' })).rejects.toThrow(
      'integrity check returned no result',
    );
    expect(connection.close).toHaveBeenCalledTimes(1);
  });

  it('reverifies a final database after a promoting-state restart before cleanup', async () => {
    const final = {
      close: jest.fn(),
      execute: jest.fn(async (sql: string) => {
        if (sql === 'PRAGMA schema_version;') return { rowsAffected: 0, rows: [{ schema_version: 17 }] };
        const appliedVersions = getAppliedVersions(sql);
        if (appliedVersions) return appliedVersions;
        if (sql === 'PRAGMA integrity_check;') return { rowsAffected: 0, rows: [{ integrity_check: 'ok' }] };
        return { rowsAffected: 0, rows: [] };
      }),
    };
    mockOpen.mockReturnValue(final as never);
    const recover = jest.fn(async () => true);
    const confirm = jest.fn(async () => true);
    setNativeModule({
      getDatabaseEncryptionKey: jest.fn(async () => '9'.repeat(64)),
      keyEnvelopeExists: jest.fn(async () => true),
      databaseExists: jest.fn(async () => true),
      isPlaintextDatabase: jest.fn(async () => false),
      recoverDatabaseMigration: recover,
      getDatabaseMigrationMarker: jest.fn(async () => 'promoting'),
      confirmEncryptedDatabase: confirm,
    });

    await openSanadDatabase({ name: 'rename-crash.db' });

    expect(recover).toHaveBeenCalledWith('rename-crash.db');
    expect(mockOpen).toHaveBeenNthCalledWith(1, {
      name: 'rename-crash.db',
      encryptionKey: '9'.repeat(64),
    });
    expect(final.execute).toHaveBeenCalledWith('PRAGMA integrity_check;');
    expect(confirm).toHaveBeenCalledWith('rename-crash.db');
    expect(final.close.mock.invocationCallOrder[0]).toBeLessThan(
      confirm.mock.invocationCallOrder[0],
    );
  });
});
