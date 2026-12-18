package com.sanad;

import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.os.Build;
import android.system.ErrnoException;
import android.system.Os;
import android.system.OsConstants;
import android.system.StructStat;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.io.File;
import java.io.FileDescriptor;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.ByteBuffer;
import java.security.MessageDigest;
import java.security.KeyStore;
import java.security.SecureRandom;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

import org.json.JSONException;
import org.json.JSONObject;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

public class SanadKeystoreModule extends ReactContextBaseJavaModule {
  private static final String KEY_ALIAS = "sanad.database.sqlcipher.v1";
  private static final String KEYSTORE_PROVIDER = "AndroidKeyStore";
  private static final String KEY_FILE_NAME = "database-key-v1.bin";
  private static final String TEMPORARY_DATABASE_SUFFIX = ".encrypted-migration.tmp";
  private static final String PRESERVED_DATABASE_SUFFIX = ".plaintext-migration-pending";
  private static final int MIGRATION_FORMAT_VERSION = 1;
  private static final int SCHEMA_VERSION = 17;

  private static final class MigrationMarker {
    int formatVersion;
    int schemaVersion;
    String databaseName;
    String encryptedName;
    String generation;
    String state;
    String sha256;
    boolean legacy;

    JSONObject toJson() throws JSONException {
      JSONObject json = new JSONObject();
      json.put("formatVersion", formatVersion);
      json.put("schemaVersion", schemaVersion);
      json.put("databaseName", databaseName);
      json.put("encryptedName", encryptedName);
      json.put("generation", generation);
      json.put("state", state);
      if (sha256 != null) json.put("sha256", sha256);
      return json;
    }

    static MigrationMarker fromJson(JSONObject json) throws JSONException {
      MigrationMarker marker = new MigrationMarker();
      marker.formatVersion = json.getInt("formatVersion");
      marker.schemaVersion = json.getInt("schemaVersion");
      marker.databaseName = json.getString("databaseName");
      marker.encryptedName = json.getString("encryptedName");
      marker.generation = json.getString("generation");
      marker.state = json.getString("state");
      marker.sha256 = json.has("sha256") ? json.getString("sha256") : null;
      return marker;
    }
  }

  SanadKeystoreModule(ReactApplicationContext context) {
    super(context);
  }

  @NonNull
  @Override
  public String getName() {
    return "SanadKeystore";
  }

  @ReactMethod
  public void getDatabaseEncryptionKey(String databaseName, Promise promise) {
    try {
      validateDatabaseName(databaseName);
      File keyFile = getKeyFile();
      File temporaryKeyFile = new File(keyFile.getAbsolutePath() + ".tmp");
      StructStat keyStat = statIfPresent(keyFile);
      StructStat temporaryKeyStat = statIfPresent(temporaryKeyFile);
      byte[] envelope;
      if (keyStat != null) {
        if (!OsConstants.S_ISREG(keyStat.st_mode)) {
          throw new IllegalStateException("Wrapped database key file is not a regular file.");
        }
        if (temporaryKeyStat != null) {
          throw new IllegalStateException("Ambiguous wrapped database key state.");
        }
        envelope = readAll(keyFile);
      } else {
        if (temporaryKeyStat != null) {
          throw new IllegalStateException("Wrapped database key file is not a regular file.");
        }
        assertKeyCreationAllowed(databaseName);
        byte[] databaseKey = new byte[32];
        new SecureRandom().nextBytes(databaseKey);
        envelope = encryptEnvelope(databaseKey);
        writeAtomicFile(keyFile, temporaryKeyFile, envelope);
      }
      byte[] databaseKey = decryptEnvelope(envelope);
      promise.resolve(toHex(databaseKey));
    } catch (Exception error) {
      promise.reject("SANAD_KEYSTORE_UNAVAILABLE", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void getDatabasePath(String name, Promise promise) {
    try {
      validateDatabaseName(name);
      promise.resolve(getReactApplicationContext().getDatabasePath(name).getAbsolutePath());
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_PATH_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void databaseExists(String name, Promise promise) {
    try {
      validateDatabaseName(name);
      promise.resolve(pathExists(getReactApplicationContext().getDatabasePath(name)));
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_STATE_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void keyEnvelopeExists(Promise promise) {
    try {
      StructStat stat = statIfPresent(getKeyFile());
      if (stat != null && !OsConstants.S_ISREG(stat.st_mode)) {
        throw new IllegalStateException("Wrapped database key file is not a regular file.");
      }
      promise.resolve(stat != null);
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_STATE_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void isPlaintextDatabase(String name, Promise promise) {
    try {
      validateDatabaseName(name);
      File database = getReactApplicationContext().getDatabasePath(name);
      StructStat stat = statIfPresent(database);
      if (stat == null) {
        promise.resolve(false);
        return;
      }
      if (!OsConstants.S_ISREG(stat.st_mode)) {
        throw new IllegalStateException("Database path is not a regular file.");
      }
      byte[] header = new byte[16];
      try (FileInputStream stream = new FileInputStream(database)) {
        readHeader(stream, header);
      }
      String prefix = new String(header, 0, 16, java.nio.charset.StandardCharsets.ISO_8859_1);
      promise.resolve("SQLite format 3\u0000".equals(prefix));
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_HEADER_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void removeDatabaseTemporaryFile(String name, Promise promise) {
    try {
      validateDatabaseName(name);
      File database = getReactApplicationContext().getDatabasePath(name);
      deleteWithSidecars(database);
      syncDirectory(database.getParentFile());
      promise.resolve(true);
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_TEMP_CLEANUP_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void promoteEncryptedDatabase(String plainName, String encryptedName, Promise promise) {
    try {
      validateDatabaseName(plainName);
      validateTemporaryDatabaseName(plainName, encryptedName);
      Context context = getReactApplicationContext();
      File plain = context.getDatabasePath(plainName);
      File encrypted = context.getDatabasePath(encryptedName);
      File preservedPlaintext = getPreservedDatabaseFile(plainName);
      MigrationMarker marker = requireMigrationMarker(plainName);
      if (!"promoting".equals(marker.state)) {
        throw new IllegalStateException("Encrypted database promotion requires a promoting marker.");
      }
      verifyTemporaryDatabaseBinding(marker, encrypted);
      syncFile(encrypted);

      if (isRegularFile(plain)) {
        if (!isPlaintextFile(plain)) {
          throw new IllegalStateException("Refusing to replace a non-plaintext database during migration.");
        }
        if (pathExists(preservedPlaintext)) {
          throw new IllegalStateException("Ambiguous encrypted migration: plaintext recovery already exists.");
        }
        requireNoSidecars(plain);
        syncFile(plain);
        renameAndSync(plain, preservedPlaintext);
      } else if (!isRegularFile(preservedPlaintext)) {
        throw new IllegalStateException("No known-good plaintext recovery copy exists before promotion.");
      }

      renameAndSync(encrypted, plain);
      verifyFileDigest(plain, marker.sha256);
      deleteSidecars(encrypted);
      writeMigrationMarkerState(marker, "promoted");
      promise.resolve(true);
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_MIGRATION_FAILED", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void setDatabaseMigrationMarker(String name, String state, Promise promise) {
    try {
      validateDatabaseName(name);
      if ("exporting".equals(state)) {
        File plain = getReactApplicationContext().getDatabasePath(name);
        if (!isRegularFile(plain) || !isPlaintextFile(plain)
            || pathExists(getPreservedDatabaseFile(name))) {
          throw new IllegalStateException("Exporting state requires the known plaintext source database.");
        }
        MigrationMarker marker = new MigrationMarker();
        marker.formatVersion = MIGRATION_FORMAT_VERSION;
        marker.schemaVersion = SCHEMA_VERSION;
        marker.databaseName = name;
        marker.encryptedName = name + TEMPORARY_DATABASE_SUFFIX;
        marker.generation = UUID.randomUUID().toString();
        marker.state = "exporting";
        writeMigrationMarker(marker);
      } else if ("promoting".equals(state)) {
        MigrationMarker marker = requireMigrationMarker(name);
        requireVerificationMetadata(marker, name, name + TEMPORARY_DATABASE_SUFFIX);
        if (!"verified".equals(marker.state)) {
          throw new IllegalStateException("Promoting state requires a verified migration record.");
        }
        writeMigrationMarkerState(marker, "promoting");
      } else {
        throw new IllegalArgumentException("Unsupported externally requested migration marker state.");
      }
      promise.resolve(true);
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_MIGRATION_MARKER_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void recordVerifiedDatabaseMigration(
      String name,
      String encryptedName,
      int migrationVersion,
      Promise promise
  ) {
    try {
      validateDatabaseName(name);
      validateTemporaryDatabaseName(name, encryptedName);
      if (migrationVersion != MIGRATION_FORMAT_VERSION) {
        throw new IllegalStateException("Unsupported database migration verification version.");
      }
      MigrationMarker marker = requireMigrationMarker(name);
      if (!"exporting".equals(marker.state)) {
        throw new IllegalStateException("Only an exporting migration can be verified.");
      }
      requireVerificationMetadata(marker, name, encryptedName);
      File encrypted = getReactApplicationContext().getDatabasePath(encryptedName);
      marker.sha256 = sha256ClosedDatabaseFile(encrypted);
      marker.state = "verified";
      writeMigrationMarker(marker);
      promise.resolve(true);
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_MIGRATION_MARKER_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void getDatabaseMigrationMarker(String name, Promise promise) {
    try {
      validateDatabaseName(name);
      MigrationMarker marker = readMigrationMarker(name);
      promise.resolve(marker == null ? "" : marker.state);
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_MIGRATION_MARKER_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void confirmEncryptedDatabase(String name, Promise promise) {
    try {
      validateDatabaseName(name);
      File plain = getReactApplicationContext().getDatabasePath(name);
      if (!isRegularFile(plain)) {
        throw new IllegalStateException("Verified encrypted database is missing.");
      }
      MigrationMarker marker = readMigrationMarker(name);
      if (marker != null) {
        requireVerificationMetadata(marker, name, name + TEMPORARY_DATABASE_SUFFIX);
        if (!"promoted".equals(marker.state) && !"promoting".equals(marker.state)) {
          throw new IllegalStateException("Migration cleanup requires a promoted encrypted database.");
        }
        verifyFileDigest(plain, marker.sha256);
        if ("promoting".equals(marker.state)) {
          marker.state = "promoted";
          writeMigrationMarker(marker);
        }
      } else if (hasDatabaseMigrationArtifacts(name)) {
        throw new IllegalStateException("Migration artifacts exist without their verification marker.");
      }
      deleteWithSidecars(getEncryptedTemporaryFile(name));
      deleteWithSidecars(getPreservedDatabaseFile(name));
      syncDirectory(plain.getParentFile());
      ensureNoDatabaseRecoveryArtifacts(name);
      if (marker != null) clearMigrationMarker(name);
      promise.resolve(true);
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_MIGRATION_CONFIRM_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void recoverDatabaseMigration(String name, Promise promise) {
    try {
      validateDatabaseName(name);
      if (hasTemporaryMarkerFile(name)) {
        throw new IllegalStateException("Incomplete migration marker replacement requires fail-closed recovery.");
      }
      File plain = getReactApplicationContext().getDatabasePath(name);
      File encrypted = getEncryptedTemporaryFile(name);
      File preserved = getPreservedDatabaseFile(name);
      MigrationMarker marker = readMigrationMarker(name);

      if (marker != null && "exporting".equals(marker.state)) {
        if (pathExists(preserved) || !isRegularFile(plain) || !isPlaintextFile(plain)) {
          throw new IllegalStateException("Ambiguous exporting state: plaintext recovery file exists.");
        }
        deleteWithSidecars(encrypted);
        syncDirectory(plain.getParentFile());
        promise.resolve(true);
        return;
      }

      if (marker == null) {
        if (hasDatabaseMigrationArtifacts(name)) {
          throw new IllegalStateException("Ambiguous database migration state requires fail-closed recovery.");
        }
        promise.resolve(true);
        return;
      }

      requireVerificationMetadata(marker, name, name + TEMPORARY_DATABASE_SUFFIX);
      if ("verified".equals(marker.state) || "promoting".equals(marker.state)) {
        recoverVerifiedOrPromotingMigration(marker, plain, encrypted, preserved);
        promise.resolve(true);
        return;
      }
      if ("promoted".equals(marker.state)) {
        recoverPromotedMigration(marker, plain, encrypted, preserved);
        promise.resolve(true);
        return;
      }
      throw new IllegalStateException("Unknown database migration marker state.");
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_MIGRATION_RECOVERY_FAILED", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void hasDatabaseMigrationArtifacts(String name, Promise promise) {
    try {
      validateDatabaseName(name);
      promise.resolve(hasDatabaseMigrationArtifacts(name));
    } catch (Exception error) {
      promise.reject("SANAD_DATABASE_MIGRATION_STATE_ERROR", error.getMessage(), error);
    }
  }

  private File getKeyFile() {
    File directory = new File(getReactApplicationContext().getNoBackupFilesDir(), "sanad-keystore");
    return new File(directory, KEY_FILE_NAME);
  }

  private void assertKeyCreationAllowed(String databaseName) throws Exception {
    File database = getReactApplicationContext().getDatabasePath(databaseName);
    if (hasDatabaseMigrationArtifacts(databaseName)) {
      throw new IllegalStateException(
          "Refusing to create a database key while migration artifacts exist."
      );
    }
    if (!pathExists(database)) return;
    if (!isRegularFile(database) || !isPlaintextFile(database)) {
      throw new IllegalStateException(
          "Refusing to create a database key while a non-plaintext database exists."
      );
    }
    validatePlaintextMigrationDatabase(database);
  }

  private void validatePlaintextMigrationDatabase(File database) throws Exception {
    SQLiteDatabase source = null;
    try {
      source = SQLiteDatabase.openDatabase(
          database.getAbsolutePath(),
          null,
          SQLiteDatabase.OPEN_READONLY
      );
      validatePlaintextSchema(source);
      validatePlaintextIntegrity(source);
      validatePlaintextForeignKeys(source);
    } catch (Exception error) {
      throw new IllegalStateException(
          "Existing plaintext database failed native SANAD validation.",
          error
      );
    } finally {
      if (source != null) source.close();
    }
  }

  private static void validatePlaintextSchema(SQLiteDatabase database) {
    Cursor schemaCookie = null;
    try {
      schemaCookie = database.rawQuery("PRAGMA schema_version;", null);
      if (!schemaCookie.moveToFirst()
          || schemaCookie.getType(0) != Cursor.FIELD_TYPE_INTEGER
          || schemaCookie.getLong(0) <= 0
          || schemaCookie.moveToNext()) {
        throw new IllegalStateException("Plaintext database schema cookie is missing or invalid.");
      }
    } finally {
      if (schemaCookie != null) schemaCookie.close();
    }

    Set<String> requiredTables = new HashSet<>();
    Cursor tables = null;
    try {
      tables = database.rawQuery(
          "SELECT name FROM sqlite_master WHERE type = 'table' "
              + "AND name IN ('schema_versions', 'demo_users', 'aes_declarations', 'audit_events');",
          null
      );
      while (tables.moveToNext()) requiredTables.add(tables.getString(0));
    } finally {
      if (tables != null) tables.close();
    }
    if (!requiredTables.contains("schema_versions")
        || !requiredTables.contains("demo_users")
        || !requiredTables.contains("aes_declarations")
        || !requiredTables.contains("audit_events")) {
      throw new IllegalStateException("Plaintext database is missing required SANAD tables.");
    }

    Cursor history = null;
    try {
      history = database.rawQuery(
          "SELECT version FROM schema_versions ORDER BY version ASC;",
          null
      );
      int expectedVersion = 1;
      while (history.moveToNext()) {
        if (history.getType(0) != Cursor.FIELD_TYPE_INTEGER
            || history.getLong(0) != expectedVersion
            || expectedVersion > SCHEMA_VERSION) {
          throw new IllegalStateException("Plaintext database migration history is invalid or unsupported.");
        }
        expectedVersion++;
      }
      if (expectedVersion == 1) {
        throw new IllegalStateException("Plaintext database migration history is missing.");
      }
    } finally {
      if (history != null) history.close();
    }
  }

  private static void validatePlaintextIntegrity(SQLiteDatabase database) {
    Cursor integrity = null;
    try {
      integrity = database.rawQuery("PRAGMA integrity_check;", null);
      boolean hasResults = false;
      while (integrity.moveToNext()) {
        hasResults = true;
        if (!"ok".equals(integrity.getString(0))) {
          throw new IllegalStateException("Plaintext database integrity check failed.");
        }
      }
      if (!hasResults) {
        throw new IllegalStateException("Plaintext database integrity check returned no results.");
      }
    } finally {
      if (integrity != null) integrity.close();
    }
  }

  private static void validatePlaintextForeignKeys(SQLiteDatabase database) {
    Cursor violations = null;
    try {
      violations = database.rawQuery("PRAGMA foreign_key_check;", null);
      if (violations.moveToFirst()) {
        throw new IllegalStateException("Plaintext database foreign-key check failed.");
      }
    } finally {
      if (violations != null) violations.close();
    }
  }

  private SecretKey getOrCreateSecretKey() throws Exception {
    KeyStore keyStore = KeyStore.getInstance(KEYSTORE_PROVIDER);
    keyStore.load(null);
    if (!keyStore.containsAlias(KEY_ALIAS)) {
      KeyGenerator generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, KEYSTORE_PROVIDER);
      KeyGenParameterSpec.Builder builder = new KeyGenParameterSpec.Builder(
          KEY_ALIAS,
          KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT
      ).setBlockModes(KeyProperties.BLOCK_MODE_GCM)
          .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
          .setKeySize(256);
      if (Build.VERSION.SDK_INT >= 31) {
        builder.setUnlockedDeviceRequired(true);
      }
      generator.init(builder.build());
      return generator.generateKey();
    }
    return (SecretKey) keyStore.getKey(KEY_ALIAS, null);
  }

  private SecretKey getExistingSecretKey() throws Exception {
    KeyStore keyStore = KeyStore.getInstance(KEYSTORE_PROVIDER);
    keyStore.load(null);
    if (!keyStore.containsAlias(KEY_ALIAS)) {
      throw new IllegalStateException("Wrapped database key cannot be decrypted because its Keystore key is missing.");
    }
    SecretKey key = (SecretKey) keyStore.getKey(KEY_ALIAS, null);
    if (key == null) {
      throw new IllegalStateException("Wrapped database key cannot be decrypted because its Keystore key is unavailable.");
    }
    return key;
  }

  private byte[] encryptEnvelope(byte[] plaintext) throws Exception {
    Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
    cipher.init(Cipher.ENCRYPT_MODE, getOrCreateSecretKey());
    byte[] iv = cipher.getIV();
    byte[] ciphertext = cipher.doFinal(plaintext);
    ByteBuffer buffer = ByteBuffer.allocate(Integer.BYTES + iv.length + ciphertext.length);
    buffer.putInt(iv.length).put(iv).put(ciphertext);
    return buffer.array();
  }

  private byte[] decryptEnvelope(byte[] envelope) throws Exception {
    ByteBuffer buffer = ByteBuffer.wrap(envelope);
    if (buffer.remaining() < Integer.BYTES) throw new IllegalStateException("Invalid wrapped key envelope.");
    int ivLength = buffer.getInt();
    if (ivLength < 12 || ivLength > 64 || buffer.remaining() < ivLength + 16) {
      throw new IllegalStateException("Invalid wrapped key IV.");
    }
    byte[] iv = new byte[ivLength];
    buffer.get(iv);
    byte[] ciphertext = new byte[buffer.remaining()];
    buffer.get(ciphertext);
    Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
    cipher.init(Cipher.DECRYPT_MODE, getExistingSecretKey(), new GCMParameterSpec(128, iv));
    byte[] databaseKey = cipher.doFinal(ciphertext);
    if (databaseKey.length != 32) {
      throw new IllegalStateException("Wrapped database key has an invalid length.");
    }
    return databaseKey;
  }

  private static byte[] readAll(File file) throws Exception {
    try (FileInputStream stream = new FileInputStream(file)) {
      byte[] data = new byte[(int) file.length()];
      int offset = 0;
      while (offset < data.length) {
        int read = stream.read(data, offset, data.length - offset);
        if (read < 0) break;
        offset += read;
      }
      if (offset != data.length) throw new IllegalStateException("Wrapped key file was truncated.");
      return data;
    }
  }

  private static String toHex(byte[] data) {
    StringBuilder value = new StringBuilder(data.length * 2);
    for (byte item : data) value.append(String.format(Locale.US, "%02x", item & 0xff));
    return value.toString();
  }

  private static void syncFile(File file) throws Exception {
    if (!isRegularFile(file)) {
      throw new IllegalStateException("Required file is missing before synchronization.");
    }
    FileDescriptor descriptor = null;
    try {
      descriptor = Os.open(file.getAbsolutePath(), OsConstants.O_RDONLY, 0);
      Os.fsync(descriptor);
    } catch (ErrnoException error) {
      if (isUnsupportedSyncError(error)) {
        throw new UnsupportedOperationException("File synchronization is unsupported.", error);
      }
      throw error;
    } finally {
      if (descriptor != null) Os.close(descriptor);
    }
  }

  private static void syncDirectory(File directory) throws Exception {
    if (directory == null || !isDirectory(directory)) {
      throw new IllegalStateException("Required database directory is missing.");
    }
    FileDescriptor descriptor = null;
    try {
      descriptor = Os.open(
          directory.getAbsolutePath(),
          OsConstants.O_RDONLY,
          0
      );
      Os.fsync(descriptor);
    } catch (ErrnoException error) {
      if (isUnsupportedSyncError(error)) {
        throw new UnsupportedOperationException(
            "Directory synchronization is unsupported; refusing to claim durable database recovery.",
            error
        );
      }
      throw error;
    } finally {
      if (descriptor != null) Os.close(descriptor);
    }
  }

  private static boolean isUnsupportedSyncError(ErrnoException error) {
    return error.errno == OsConstants.EINVAL
        || error.errno == OsConstants.ENOTSUP
        || error.errno == OsConstants.EOPNOTSUPP;
  }

  private static void renameAndSync(File source, File target) throws Exception {
    if (!isRegularFile(source)) throw new IllegalStateException("Rename source file is missing.");
    File sourceParent = source.getParentFile().getCanonicalFile();
    File targetParent = target.getParentFile().getCanonicalFile();
    if (!sourceParent.equals(targetParent)) {
      throw new IllegalArgumentException("Atomic migration rename requires one directory.");
    }
    if (pathExists(target)) throw new IllegalStateException("Refusing to replace an existing database file.");
    Os.rename(source.getAbsolutePath(), target.getAbsolutePath());
    syncDirectory(sourceParent);
  }

  private static void writeAtomicFile(File target, File temporary, byte[] contents) throws Exception {
    File parent = target.getParentFile();
    if (!parent.equals(temporary.getParentFile())) {
      throw new IllegalArgumentException("Atomic file replacement requires one directory.");
    }
    ensureDirectory(parent);
    if (pathExists(temporary)) {
      throw new IllegalStateException("Stale temporary file blocks atomic replacement.");
    }
    try (FileOutputStream stream = new FileOutputStream(temporary, false)) {
      stream.write(contents);
      stream.flush();
      stream.getFD().sync();
    }
    Os.rename(temporary.getAbsolutePath(), target.getAbsolutePath());
    syncDirectory(parent);
  }

  private static void ensureDirectory(File directory) throws Exception {
    if (isDirectory(directory)) return;
    File parent = directory.getParentFile();
    if (parent == null || (!directory.mkdirs() && !isDirectory(directory))) {
      throw new IllegalStateException("Could not create the required private directory.");
    }
    syncDirectory(parent);
  }

  private static boolean isPlaintextFile(File database) throws Exception {
    if (!isRegularFile(database)) return false;
    byte[] header = new byte[16];
    try (FileInputStream stream = new FileInputStream(database)) {
      readHeader(stream, header);
    }
    String prefix = new String(header, 0, header.length, java.nio.charset.StandardCharsets.ISO_8859_1);
    return "SQLite format 3\u0000".equals(prefix);
  }

  private static void readHeader(FileInputStream stream, byte[] header) throws Exception {
    int offset = 0;
    while (offset < header.length) {
      int count = stream.read(header, offset, header.length - offset);
      if (count < 0) {
        throw new IllegalStateException("Existing database header is incomplete.");
      }
      offset += count;
    }
  }

  private static String sha256ClosedDatabaseFile(File database) throws Exception {
    if (!isRegularFile(database)) {
      throw new IllegalStateException("Verified temporary database is missing.");
    }
    requireNoSidecars(database);
    long lengthBefore = database.length();
    long modifiedBefore = database.lastModified();
    MessageDigest digest = MessageDigest.getInstance("SHA-256");
    try (FileInputStream stream = new FileInputStream(database)) {
      byte[] buffer = new byte[64 * 1024];
      int read;
      while ((read = stream.read(buffer)) != -1) digest.update(buffer, 0, read);
    }
    if (lengthBefore != database.length() || modifiedBefore != database.lastModified()) {
      throw new IllegalStateException("Database file changed while its verification digest was computed.");
    }
    requireNoSidecars(database);
    return toHex(digest.digest());
  }

  private static void verifyFileDigest(File database, String expectedDigest) throws Exception {
    String actualDigest = sha256ClosedDatabaseFile(database);
    if (!MessageDigest.isEqual(
        expectedDigest.getBytes(java.nio.charset.StandardCharsets.US_ASCII),
        actualDigest.getBytes(java.nio.charset.StandardCharsets.US_ASCII)
    )) {
      throw new IllegalStateException("Database file does not match the verified migration digest.");
    }
  }

  private static void requireNoSidecars(File database) throws Exception {
    if (pathExists(new File(database.getAbsolutePath() + "-wal"))
        || pathExists(new File(database.getAbsolutePath() + "-shm"))) {
      throw new IllegalStateException("Database sidecars must be closed and absent before verification.");
    }
  }

  private File getEncryptedTemporaryFile(String name) {
    return getReactApplicationContext().getDatabasePath(name + TEMPORARY_DATABASE_SUFFIX);
  }

  private File getPreservedDatabaseFile(String name) {
    return getReactApplicationContext().getDatabasePath(name + PRESERVED_DATABASE_SUFFIX);
  }

  private File getMigrationMarkerFile(String name) throws Exception {
    File directory = new File(getReactApplicationContext().getNoBackupFilesDir(), "sanad-keystore");
    ensureDirectory(directory);
    return new File(directory, name + ".database-migration-state");
  }

  private File getTemporaryMarkerFile(String name) throws Exception {
    File marker = getMigrationMarkerFile(name);
    return new File(marker.getParentFile(), marker.getName() + ".tmp");
  }

  private boolean hasTemporaryMarkerFile(String name) throws Exception {
    return pathExists(getTemporaryMarkerFile(name));
  }

  private boolean hasDatabaseMigrationArtifacts(String name) throws Exception {
    File marker = getMigrationMarkerFile(name);
    return pathExists(marker)
        || pathExists(new File(marker.getAbsolutePath() + ".tmp"))
        || hasDatabaseOrSidecars(getEncryptedTemporaryFile(name))
        || hasDatabaseOrSidecars(getPreservedDatabaseFile(name));
  }

  private static boolean hasDatabaseOrSidecars(File database) throws Exception {
    return pathExists(database)
        || pathExists(new File(database.getAbsolutePath() + "-wal"))
        || pathExists(new File(database.getAbsolutePath() + "-shm"));
  }

  private void ensureNoDatabaseRecoveryArtifacts(String name) throws Exception {
    if (hasDatabaseOrSidecars(getEncryptedTemporaryFile(name))
        || hasDatabaseOrSidecars(getPreservedDatabaseFile(name))
        || hasTemporaryMarkerFile(name)) {
      throw new IllegalStateException("Database migration cleanup is incomplete.");
    }
  }

  private MigrationMarker readMigrationMarker(String name) throws Exception {
    File markerFile = getMigrationMarkerFile(name);
    StructStat markerStat = statIfPresent(markerFile);
    if (markerStat == null) return null;
    if (!OsConstants.S_ISREG(markerStat.st_mode)) {
      throw new IllegalStateException("Migration marker is not a regular file.");
    }
    String value = new String(readAll(markerFile), java.nio.charset.StandardCharsets.UTF_8).trim();
    if ("exporting".equals(value)) {
      MigrationMarker legacyMarker = new MigrationMarker();
      legacyMarker.state = value;
      legacyMarker.legacy = true;
      return legacyMarker;
    }
    try {
      return MigrationMarker.fromJson(new JSONObject(value));
    } catch (JSONException error) {
      throw new IllegalStateException("Migration marker is malformed.", error);
    }
  }

  private MigrationMarker requireMigrationMarker(String name) throws Exception {
    MigrationMarker marker = readMigrationMarker(name);
    if (marker == null) throw new IllegalStateException("Database migration marker is missing.");
    return marker;
  }

  private static void requireVerificationMetadata(
      MigrationMarker marker,
      String databaseName,
      String encryptedName
  ) {
    if (marker.legacy
        || marker.formatVersion != MIGRATION_FORMAT_VERSION
        || marker.schemaVersion != SCHEMA_VERSION
        || !databaseName.equals(marker.databaseName)
        || !encryptedName.equals(marker.encryptedName)
        || marker.generation == null
        || !marker.generation.matches("[0-9a-fA-F-]{36}")) {
      throw new IllegalStateException("Migration verification identity is missing, stale or malformed.");
    }
    try {
      UUID.fromString(marker.generation);
    } catch (IllegalArgumentException error) {
      throw new IllegalStateException("Migration generation identity is malformed.", error);
    }
    if (!"exporting".equals(marker.state)
        && (marker.sha256 == null || !marker.sha256.matches("[0-9a-f]{64}"))) {
      throw new IllegalStateException("Migration verification digest is missing or malformed.");
    }
  }

  private void writeMigrationMarker(MigrationMarker marker) throws Exception {
    File markerFile = getMigrationMarkerFile(marker.databaseName);
    File temporary = new File(markerFile.getParentFile(), markerFile.getName() + ".tmp");
    byte[] contents = marker.toJson().toString().getBytes(java.nio.charset.StandardCharsets.UTF_8);
    writeAtomicFile(markerFile, temporary, contents);
  }

  private void writeMigrationMarkerState(MigrationMarker marker, String state) throws Exception {
    marker.state = state;
    writeMigrationMarker(marker);
  }

  private void clearMigrationMarker(String name) throws Exception {
    File marker = getMigrationMarkerFile(name);
    deleteIfPresent(new File(marker.getAbsolutePath() + ".tmp"));
    deleteIfPresent(marker);
    syncDirectory(marker.getParentFile());
    if (pathExists(marker) || pathExists(new File(marker.getAbsolutePath() + ".tmp"))) {
      throw new IllegalStateException("Migration marker cleanup is incomplete.");
    }
  }

  private void recoverVerifiedOrPromotingMigration(
      MigrationMarker marker,
      File plain,
      File encrypted,
      File preserved
  ) throws Exception {
    if (!isRegularFile(encrypted)) {
      if (!isRegularFile(plain) || !isRegularFile(preserved)) {
        throw new IllegalStateException("Verified migration has no recoverable final and plaintext copies.");
      }
      verifyFileDigest(plain, marker.sha256);
      return;
    }

    verifyTemporaryDatabaseBinding(marker, encrypted);
    if (pathExists(plain)) {
      if (!isRegularFile(plain) || pathExists(preserved) || !isPlaintextFile(plain)) {
        throw new IllegalStateException("Ambiguous plaintext state before verified temporary promotion.");
      }
      requireNoSidecars(plain);
      syncFile(plain);
      renameAndSync(plain, preserved);
    } else if (!isRegularFile(preserved)) {
      throw new IllegalStateException("Known-good plaintext recovery copy is missing.");
    }

    syncFile(encrypted);
    renameAndSync(encrypted, plain);
    verifyFileDigest(plain, marker.sha256);
    deleteSidecars(encrypted);
    writeMigrationMarkerState(marker, "promoted");
  }

  private void recoverPromotedMigration(
      MigrationMarker marker,
      File plain,
      File encrypted,
      File preserved
  ) throws Exception {
    if (!isRegularFile(plain)) {
      if (!isRegularFile(encrypted) || !isRegularFile(preserved)) {
        throw new IllegalStateException("Promoted migration has no recoverable encrypted database.");
      }
      verifyTemporaryDatabaseBinding(marker, encrypted);
      syncFile(encrypted);
      renameAndSync(encrypted, plain);
    }
    verifyFileDigest(plain, marker.sha256);
    if (pathExists(encrypted)) {
      verifyTemporaryDatabaseBinding(marker, encrypted);
      deleteWithSidecars(encrypted);
      syncDirectory(plain.getParentFile());
    }
  }

  private static void verifyTemporaryDatabaseBinding(MigrationMarker marker, File encrypted) throws Exception {
    if (!encrypted.getName().equals(marker.encryptedName)) {
      throw new IllegalStateException("Temporary database identity does not match its verification marker.");
    }
    verifyFileDigest(encrypted, marker.sha256);
  }

  private static void validateTemporaryDatabaseName(String databaseName, String encryptedName) {
    if (!(databaseName + TEMPORARY_DATABASE_SUFFIX).equals(encryptedName)) {
      throw new IllegalArgumentException("Unexpected temporary database name.");
    }
  }

  private static void validateDatabaseName(String name) {
    if (name == null
        || !name.matches("[A-Za-z0-9][A-Za-z0-9_.-]{0,127}")
        || ".".equals(name)
        || "..".equals(name)) {
      throw new IllegalArgumentException("Invalid database name.");
    }
  }

  private static void deleteWithSidecars(File file) throws Exception {
    deleteSidecars(file);
    deleteIfPresent(file);
    if (pathExists(file)) throw new IllegalStateException("Database file deletion did not complete.");
  }

  private static void deleteSidecars(File file) throws Exception {
    deleteIfPresent(new File(file.getAbsolutePath() + "-wal"));
    deleteIfPresent(new File(file.getAbsolutePath() + "-shm"));
  }

  private static void deleteIfPresent(File file) throws Exception {
    StructStat stat = statIfPresent(file);
    if (stat == null) return;
    if (!OsConstants.S_ISREG(stat.st_mode)) {
      throw new IllegalStateException("Could not delete required recovery file: " + file.getName());
    }
    try {
      Os.remove(file.getAbsolutePath());
    } catch (ErrnoException error) {
      if (error.errno == OsConstants.ENOENT) return;
      throw error;
    }
  }

  private static StructStat statIfPresent(File file) throws Exception {
    try {
      return Os.lstat(file.getAbsolutePath());
    } catch (ErrnoException error) {
      if (error.errno == OsConstants.ENOENT) return null;
      throw error;
    }
  }

  private static boolean pathExists(File file) throws Exception {
    return statIfPresent(file) != null;
  }

  private static boolean isRegularFile(File file) throws Exception {
    StructStat stat = statIfPresent(file);
    return stat != null && OsConstants.S_ISREG(stat.st_mode);
  }

  private static boolean isDirectory(File file) throws Exception {
    StructStat stat = statIfPresent(file);
    return stat != null && OsConstants.S_ISDIR(stat.st_mode);
  }
}
