import fs from 'fs';
import path from 'path';

const root = path.resolve(__dirname, '../../..');

describe('source-level Android security hardening', () => {
  it('removes INTERNET and cleartext traffic while retaining backup restrictions', () => {
    const manifest = fs.readFileSync(
      path.join(root, 'android/app/src/main/AndroidManifest.xml'),
      'utf8',
    );
    expect(manifest).not.toContain('android.permission.INTERNET');
    expect(manifest).toContain('android:usesCleartextTraffic="false"');
    expect(manifest).toContain('android:allowBackup="false"');
    expect(manifest).toContain('android:fullBackupContent="@xml/sanad_backup_rules"');
    expect(manifest).toContain('android:dataExtractionRules="@xml/sanad_data_extraction_rules"');
  });

  it('uses strong biometrics or device credential and disables weak biometric fallback', () => {
    const biometric = fs.readFileSync(
      path.join(root, 'android/app/src/main/java/com/sanad/SanadBiometricModule.java'),
      'utf8',
    );
    expect(biometric).toContain('Authenticators.BIOMETRIC_STRONG');
    expect(biometric).toContain('Authenticators.DEVICE_CREDENTIAL');
    expect(biometric).not.toContain('Authenticators.BIOMETRIC_WEAK');
  });

  it('reconciles lock policy to default-on with authenticated explicit disable', () => {
    const store = fs.readFileSync(
      path.join(root, 'src/privacy/biometric.ts'),
      'utf8',
    );
    const gate = fs.readFileSync(
      path.join(root, 'src/privacy/BiometricLockGate.tsx'),
      'utf8',
    );
    expect(store).toContain("preference === null && get().availability.available");
    expect(store).toContain('disable: async (copy)');
    expect(store).toContain('nativeModule.authenticate');
    expect(gate).not.toContain('disableAndContinue');
  });

  it('includes fail-closed Keystore recovery and migration recovery methods', () => {
    const keystore = fs.readFileSync(
      path.join(root, 'android/app/src/main/java/com/sanad/SanadKeystoreModule.java'),
      'utf8',
    );
    expect(keystore).toContain('decryptEnvelope');
    expect(keystore).toContain('SANAD_KEYSTORE_UNAVAILABLE');
    expect(keystore).toContain('recoverDatabaseMigration');
    expect(keystore).toContain('setUnlockedDeviceRequired');
  });

  it('validates existing plaintext databases natively before creating a key envelope', () => {
    const keystore = fs.readFileSync(
      path.join(root, 'android/app/src/main/java/com/sanad/SanadKeystoreModule.java'),
      'utf8',
    );
    const preconditions = keystore.match(
      /private void assertKeyCreationAllowed\(String databaseName\) throws Exception \{([\s\S]*?)\n {2}\}/,
    )?.[1];
    const keyCreation = keystore.match(
      /public void getDatabaseEncryptionKey\(String databaseName, Promise promise\) \{([\s\S]*?)\n {2}\}/,
    )?.[1];
    expect(preconditions).toBeDefined();
    expect(keyCreation).toBeDefined();
    expect(preconditions).toContain('hasDatabaseMigrationArtifacts(databaseName)');
    expect(preconditions).toContain('validatePlaintextMigrationDatabase(database)');
    expect(keyCreation!.indexOf('assertKeyCreationAllowed(databaseName)'))
      .toBeLessThan(keyCreation!.indexOf('new SecureRandom()'));
    expect(keyCreation!.indexOf('assertKeyCreationAllowed(databaseName)'))
      .toBeLessThan(keyCreation!.indexOf('encryptEnvelope(databaseKey)'));
    expect(keystore).toContain('SQLiteDatabase.OPEN_READONLY');
    expect(keystore).toContain('PRAGMA schema_version;');
    expect(keystore).toContain('SELECT version FROM schema_versions ORDER BY version ASC;');
    expect(keystore).toContain('PRAGMA integrity_check;');
    expect(keystore).toContain('PRAGMA foreign_key_check;');
    expect(keystore).toContain('Cursor.FIELD_TYPE_INTEGER');
    expect(keystore).toContain("'schema_versions', 'demo_users', 'aes_declarations', 'audit_events'");
    expect(keystore).toContain('if (source != null) source.close();');
  });

  it('enables FLAG_SECURE and excludes database/key data from backup rules', () => {
    const activity = fs.readFileSync(
      path.join(root, 'android/app/src/main/java/com/sanad/MainActivity.java'),
      'utf8',
    );
    const backup = fs.readFileSync(
      path.join(root, 'android/app/src/main/res/xml/sanad_backup_rules.xml'),
      'utf8',
    );
    const extraction = fs.readFileSync(
      path.join(root, 'android/app/src/main/res/xml/sanad_data_extraction_rules.xml'),
      'utf8',
    );
    expect(activity).toContain('WindowManager.LayoutParams.FLAG_SECURE');
    expect(backup).toContain('<exclude domain="database" path="." />');
    expect(extraction).toContain('<exclude domain="database" path="." />');
    expect(extraction).toContain('<exclude domain="file" path="." />');
  });

  it('does not add migration 18 or change migrations 1-17', () => {
    const database = fs.readFileSync(
      path.join(root, 'src/core/database/AesGuardianDatabase.ts'),
      'utf8',
    );
    expect(database).toContain('const CURRENT_SCHEMA_VERSION = 17');
    expect(database).not.toMatch(/version:\s*18\b/);
  });
});
