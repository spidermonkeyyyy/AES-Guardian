# SANAD — Final Security Source Correction Report

**Date:** 2026-12-17
**Agent:** GitHub Copilot
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
**Expected HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Worktree baseline

The branch was `migration/aes-guardian` and HEAD matched the expected baseline. The worktree was already heavily dirty and included existing tracked/generated/native files and untracked evidence. Existing owner work was preserved.

No staging, commit, push, fetch, reset, clean, checkout or stash was performed.

No migration 18 was created and migrations 1–17 were not changed. No database was deleted or recreated. No dependency was installed or upgraded. No Gradle command, Android build, APK/AAB, emulator or physical-device operation was performed.

## 2. Mandatory documents consulted

Both mandatory documents were read completely:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I was absent and was not reconstructed.

Additional reports inspected:

- `docs/SANAD_B21_Final_Documentation_Source_Readiness_Report.md`
- `docs/SANAD_Final_Security_Remediation_Report.md`
- `docs/SANAD_Final_Security_Verification_B22_Preflight_Report.md`
- `docs/SANAD_Final_Owner_Decisions_and_Android_Acceptance_Readiness.md`
- B08 persistence and P6-OQ-012 reports
- P6-OQ-013, P6-OQ-017 and P6-OQ-027/P6-OQ-028 evidence

No signed P6-OQ-027 matrix or written P6-OQ-028 authorization was located.

## 3. Files inspected and modified

Inspected:

- `package.json`
- `src/core/database/DatabaseEncryption.ts`
- `src/core/database/DatabaseService.ts`
- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/__tests__/database-encryption.test.ts`
- `android/app/src/main/java/com/sanad/SanadKeystoreModule.java`
- `android/app/src/main/java/com/sanad/SanadKeystorePackage.java`
- `android/app/src/main/java/com/sanad/MainApplication.java`
- Installed op-sqlite Gradle, CMake and native bridge sources

Modified:

- `android/app/src/main/java/com/sanad/SanadKeystoreModule.java`
- `src/core/database/DatabaseEncryption.ts`
- `src/core/database/__tests__/database-encryption.test.ts`

The native package registration remains in `SanadKeystorePackage.java` and `MainApplication.java`; no registration change was required.

## 4. Java compilation defect correction

The current source previously contained `recoverDatabaseMigration()` declared inside `promoteEncryptedDatabase()`. That invalid nested method placement was corrected.

The method is now declared at class scope at `SanadKeystoreModule.java:209`.

Additional placement defects were found and corrected:

- `databaseExists()` is now class-scoped at line 78.
- `keyEnvelopeExists()` is now class-scoped at line 87.

A self-contained Java syntax/type pass was executed with temporary Android/React stub classes. It passed with no source diagnostics.

This proves source structure and Java syntax only. It does not prove an authorized Android native build or native library linkage.

The native module is registered by:

- `SanadKeystorePackage.createNativeModules()`
- `MainApplication.getPackages()` adding `SanadKeystorePackage()`

## 5. Migration marker and recovery state machine

A small app-private migration marker was added under `noBackupFilesDir/sanad-keystore/<database>.database-migration-state`.

The marker states are:

- `exporting`
- `verified`
- `promoting`
- `promoted`

The marker is separate from SQLCipher data and is excluded from ordinary backup policy by app-private no-backup storage.

| State | Identification | Encryption established | Integrity authority | Safe action | Fail-close rule |
|---|---|---|---|---|---|
| Original plaintext only | Final SQLite header, no temp/preserved/marker | No | Plaintext file is known existing source | Export to verified temporary database | Fail if export or verification fails |
| Plaintext + incomplete temp | Plain final plus temp file | Possibly temp partial | Plaintext remains source; temp unverified | Marker `exporting` permits temp cleanup and retry | If marker absent, ambiguous state fails closed |
| Verified temp only | Temp exists, marker `verified` | Temp opened with expected key | JS verified schema/integrity/FK | Promote temporary to final, preserve plaintext | Never clean plaintext before verification |
| Encrypted final only | Final opens with expected key and integrity checks pass | Yes | Final key/open/schema/integrity | Confirm and clear marker/recovery files | Fail if key or verification fails |
| Final + temp | Both files exist, no no-loss marker evidence | Unknown | Neither file wins automatically | Fail closed unless marker `verified/promoting` proves temp was verified | Do not overwrite or delete |
| Final + plaintext recovery | Marker `promoted` plus preserved plaintext | Final should be verified | Final verification is authoritative | Verify final key/integrity, then delete preserved copy | Fail closed until final verification succeeds |
| Plaintext recovery only | Preserved file only | No | No verified encrypted final | Fail closed | Never silently promote or recreate |
| Missing database with key envelope | No DB file, key envelope exists | Ambiguous | No verified source copy | Fail closed | Never recreate records or database silently |
| Missing database with no envelope | Fresh-install state | No current database | No existing source | Create only a new empty encrypted database | Distinguish with key-envelope existence |
| Corrupted partial encrypted final | Final exists but key/open/integrity fails | Unverified | Preserve all files | Fail closed | No recreation or overwrite |

The recovery logic now never treats the final header alone as proof of a successful migration.

## 6. Migration correction details

`DatabaseEncryption.ts` now:

- Checks whether the key envelope existed before key retrieval.
- Calls `recoverDatabaseMigration()`.
- Checks whether the final database exists.
- Fails closed if a database is missing while a wrapped key envelope exists.
- Marks `exporting` before temporary export begins.
- Marks `verified` after schema/integrity/FK verification of the temporary encrypted database.
- Marks `promoting` before native promotion.
- Verifies the final encrypted database again after promotion.
- Calls `confirmEncryptedDatabase()` only after final verification.
- Closes temporary and verification handles with `finally`.

The native promotion method:

- Rejects promotion if the temporary encrypted file is missing.
- Preserves plaintext as a recovery file.
- Syncs the temporary file and parent directory before rename.
- Renames temporary to final.
- Records `promoted`.
- Does not delete plaintext recovery data until JS final verification succeeds.

Native restart recovery:

- `exporting` cleans only an incomplete temporary database and leaves the plaintext source.
- `verified/promoting` promotes only the temporary database proven by marker and preserves/replaces the old plaintext safely.
- `promoted` leaves final/preserved state for final key/integrity verification.
- Unknown markers fail closed.
- Ambiguous final/temp/preserved states fail closed.

## 7. SQLCipher source-level findings

The installed `@op-engineering/op-sqlite` v11.4.9 package supports SQLCipher as a native compilation target.

Source consistency:

- `package.json` declares `"op-sqlite": {"sqlcipher": true}`.
- Package Gradle maps it to `USE_SQLCIPHER`.
- CMake adds SQLCipher source and SQLCipher codec definitions.
- CMake links OpenSSL.
- Native bridge applies `PRAGMA key` when `encryptionKey` is present.
- `DatabaseEncryption.ts` passes the key only to SQLCipher open calls.
- Vanilla SQLite fallback is rejected on Android if `isSQLCipher()` is false.

The final application open path cannot silently open vanilla SQLite on Android. Native SQLCipher effectiveness remains unverified because no authorized Android build or native execution was performed.

## 8. Keystore lifecycle findings

`SanadKeystoreModule.java`:

- Generates a 256-bit AES/GCM Android Keystore key.
- Uses a 128-bit GCM authentication tag.
- Wraps a random 32-byte SQLCipher database key in an envelope.
- Stores the envelope under app-private `noBackupFilesDir/sanad-keystore`.
- Rejects missing, truncated or malformed envelopes through GCM/AES decoding.
- Fails closed on key invalidation or decryption failure.
- Uses `setUnlockedDeviceRequired(true)` on Android 31+.

Reboot-before-first-unlock, hardware-backed storage behavior and Keystore invalidation require native device validation.

App-data deletion or reinstallation normally removes the envelope and key context. Existing database records become unrecoverable unless the owner supplies a separate recovery policy. No fallback key or plaintext recovery mechanism was added.

## 9. P6-OQ-012 and P6-OQ-013 reconciliation

P6-OQ-012 remains conceptually approved for user-owned reminders/milestones, while exact persistence and migration authorization remain unresolved.

The implementation did not add migration 18 or any user-owned reminder/milestone schema.

P6-OQ-013 remains unresolved for exact retention, linked-record deletion and historical care-plan visibility. No data deletion or migration behavior was changed.

Clinician-derived plans and schedules remain excluded from the security correction.

## 10. Native module registration

`SanadKeystorePackage.java` constructs `SanadKeystoreModule`.

`MainApplication.java` registers `SanadKeystorePackage`.

The Java syntax/stub pass confirms the corrected method placement and class structure. It does not prove Android/React Native package linking.

## 11. Validation commands and results

Java syntax/type pass:

- Temporary Android/React stub compilation of `SanadKeystoreModule.java` passed.
- Result: no Java parser/type diagnostics.
- Limitation: not an Android Gradle/native build.

TypeScript:

- `npm run typecheck` passed.

Focused database and security tests:

- 4 suites passed.
- 27 tests passed.

Full Jest suite:

- 117 suites passed.
- 1759 tests passed.
- 0 snapshots.

ESLint:

- 0 errors.
- 317 warnings.

Diff check:

- `git --no-pager diff --check` passed.
- Only pre-existing/generated line-ending warnings were emitted.

## 12. Remaining native/device requirements

- Authorized Android Gradle/native compilation.
- Runtime verification that `isSQLCipher()` is true.
- Real existing plaintext database migration.
- Crash injection across export, verification, rename and marker writes.
- Real encrypted database restart, integrity and foreign-key validation.
- Keystore invalidation and corrupt-envelope testing.
- Reinstall and app-data deletion policy testing.
- Reboot-before-first-unlock testing.
- P6-OQ-027 matrix execution.
- P6-OQ-028 written Android authorization.

Mocked Jest tests establish only source orchestration and fail-closed expectations.

## 13. Facts, interpretations and unresolved issues

Facts:

- The nested Java method defect was corrected.
- DatabaseExists/key-envelope-existence checks were added.
- A durable migration marker now controls interrupted recovery.
- Ambiguous file states fail closed.
- No migration 18 or migration 1–17 change occurred.

Interpretations:

- Source-level migration recovery is materially safer than the previous header-only/final-file-only behavior.
- Native crash-durability and file-rename behavior still require Android evidence.

Unresolved issues:

- Owner recovery policy after Keystore invalidation or app-data deletion.
- P6-OQ-027 signed device/API matrix.
- P6-OQ-028 written build/execution authorization.

## 14. Final disposition

**SOURCE SECURITY CORRECTIONS COMPLETE — READY FOR OWNER AUTHORIZATION**

The Java compilation defect and source-level migration ambiguity have been corrected and source-validated. Native Android validation remains required and is not authorized by this report.
