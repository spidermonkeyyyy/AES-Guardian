# SANAD — Final Security Source Readiness Review

**Date:** 2026-12-17<br>
**Batch:** Final Security Source Verification<br>
**Mode:** Read-only independent implementation review<br>
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`<br>
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`<br>
**Disposition:** **C. SOURCE SECURITY NOT YET VERIFIED — CORRECTION REQUIRED**

## Scope and repository baseline

This review inspected the current source and prior evidence without changing application code, tests, configuration, migrations, databases, or existing owner work. The sole file created for this review is this report. No Git mutation, dependency operation, Gradle/Android build, APK/AAB, emulator, or device operation was performed.

Fresh baseline: branch and HEAD match the expected values. `git status --porcelain --untracked-files=all` reported **1,169 entries**: **zero staged**, **191 tracked changes** (161 modified, 30 deleted), and **978 untracked files**. Existing owner and generated work was left intact. The implementation and earlier evidence reports are part of that dirty baseline; they were not treated as clean committed code.

## Mandatory research and prior reports

The complete-read gate was completed in the preceding correction work in this same task chain and recorded in `docs/SANAD_Final_Database_Encryption_Recovery_Correction_Report.md`: the engineering blueprint (9,602 lines) and Academy compendium (7,174 lines) were read completely. This review relies on those completed reads and the current reports rather than repeating a second full dump. Programme I remains absent and was not reconstructed.

Consulted the current:

- `docs/SANAD_Final_Adversarial_Database_Recovery_Audit.md`
- `docs/SANAD_Final_Database_Encryption_Recovery_Correction_Report.md`
- `docs/SANAD_Final_Security_Source_Correction_Report.md`
- `docs/SANAD_Final_Security_Verification_B22_Preflight_Report.md`
- `docs/SANAD_Final_Owner_Decisions_and_Android_Acceptance_Readiness.md`
- `docs/SANAD_B08-B_P6-OQ-012_Final_Persistence_Correction.md`
- `docs/SANAD_B08-B_P6-OQ-012_Persistence_Redesign_Proposal.md`

The earlier audit documents the four original defects. The correction report records the intended fixes and test results. This review distinguishes those claims from what the current source actually enforces.

## Exact files inspected

- `android/app/src/main/java/com/sanad/SanadKeystoreModule.java` — complete module, including `getDatabaseEncryptionKey`, `assertKeyCreationAllowed`, marker read/write, `recordVerifiedDatabaseMigration`, `promoteEncryptedDatabase`, `recoverDatabaseMigration`, `recoverVerifiedOrPromotingMigration`, `recoverPromotedMigration`, synchronization, hashing, and deletion helpers.
- `android/app/src/main/java/com/sanad/SanadKeystorePackage.java`; `android/app/src/main/java/com/sanad/MainApplication.java` — native module registration.
- `src/core/database/DatabaseEncryption.ts` — `verifyDatabaseSchema`, `migratePlaintextDatabase`, `verifyEncryptedDatabase`, and `openSanadDatabase`.
- `src/core/database/DatabaseService.ts` and `src/core/database/__tests__/database-service.test.ts` — application opening lifecycle and in-flight open serialization.
- `src/core/database/__tests__/database-encryption.test.ts` — focused test names and assertions.
- `src/core/database/AesGuardianDatabase.ts` — current schema/migration history.
- Root `package.json` and installed op-sqlite 11.4.9 package metadata, Android Gradle/CMake configuration, `cpp/bridge.cpp`, and `cpp/bindings.cpp`.

## Findings summary

| # | Severity | Finding | Source disposition |
|---|---|---|---|
| 1 | MEDIUM | A plaintext source with a zero schema cookie bypasses application-history checks; the source itself is not integrity/schema-validated before export. | Fail-closed handling is incomplete for damaged or ambiguous plaintext input. |
| 2 | LOW | Deletion’s absence check cannot distinguish a genuinely absent path from a failed filesystem status lookup. | Most deletion failures are surfaced, but the stated absence-vs-failure guarantee is not established. |
| 3 | LIMITATION | Android SQLCipher, Keystore, and filesystem crash semantics remain source-only. | No native/device acceptance claim. |

Findings 1 and 2 are source-level gaps, so the final disposition is **C**, not a device-only limitation disposition.

## A. Key-envelope state classification

**Verified source behavior.** `openSanadDatabase` checks SQLCipher availability before opening on Android (`DatabaseEncryption.ts:211–229`), then reads database/envelope state and migration artifacts before requesting a key (`:231–257`). An existing non-plaintext database with no envelope is rejected before the JavaScript key call (`:246–249`). The native key method independently refuses to create a key if the target exists but is not a regular plaintext SQLite file, or if migration artifacts exist (`SanadKeystoreModule.java:92–116, 389–400`). Existing envelope decryption requires the existing Android Keystore alias and propagates envelope/GCM failures (`:423–462`); it does not create a replacement database key when the envelope exists but is corrupt or the wrapping alias is unavailable.

With no database and no envelope, a new wrapped key can be created, an empty SQLCipher database opened, and schema cookie zero accepted. With a plaintext SQLite-header file and no envelope, key creation and first migration are allowed. A missing database with a pre-existing envelope is rejected after recovery (`DatabaseEncryption.ts:268–272`). Android rejects a caller-supplied key provider (`:251–257`), and the source has no Android plaintext fallback.

**Finding 1 — plaintext source is not fully classified or verified before migration (MEDIUM).** The native classifier checks only that a regular file begins with the exact 16-byte SQLite header (`SanadKeystoreModule.java:150–165, 574–590`). The migration path then exports that source and validates the *encrypted output*, not the source (`DatabaseEncryption.ts:121–162`). `verifyDatabaseSchema` returns immediately for schema cookie zero (`:80–103`); therefore neither `schema_versions` nor an application schema is required for this state. A malformed, truncated, or otherwise ambiguous file that still presents a SQLite header is not rejected by source-level checks before the encrypted output can be accepted and the preserved plaintext later removed. Whether a particular corrupt file survives SQLite export is filesystem/database-runtime dependent; the implementation does not prove that it cannot.

The zero-cookie allowance is necessary for the legitimate fresh encrypted database path, but that path starts with no database. It should not be used as evidence that an existing plaintext migration source is a valid empty application database. The source code does not distinguish those cases at verification time.

**Relevant tests and limits.**

- `does not request or generate a replacement key for an encrypted database without an envelope` (test file lines 108–124) proves the TypeScript branch does not call the mocked key provider or mocked `open`.
- `allows a fresh encrypted database only when no database or envelope exists` (174–192) exercises a mocked no-database state and schema cookie zero; it does not create a real database or exercise native key creation.
- `exports plaintext to a temporary encrypted database before promotion` (276–327) mocks both SQLite connections and returns schema cookie 17 with fabricated contiguous history; it checks call ordering, not SQLite export or source integrity.
- `rejects encrypted databases with a non-contiguous application schema history` (225–250) tests the JS validator with mocked rows, not native migration artifacts.
- No focused test covers a corrupt-but-header-bearing plaintext source or the zero-cookie plaintext migration case.

**Assessment.** Replacement-key generation for an existing encrypted database and corrupt-envelope recovery are source-guarded. Fresh install and ordinary first migration orchestration are present. The ambiguity/corrupt-source requirement is not fully met; do not treat a valid header alone or a zero schema cookie as proof of a safe migration source.

## B. Verification binding and concurrency

The marker stores format/schema versions, database name, exact temporary filename, a UUID generation, state, and a SHA-256 digest after verification (`SanadKeystoreModule.java:45–78, 697–723`). `migratePlaintextDatabase` closes the plaintext connection before opening the temporary encrypted DB, runs schema/integrity/FK checks, closes that DB, and only then asks native code to record verification (`DatabaseEncryption.ts:121–177`). Native hashing requires no `-wal`/`-shm` sidecars before and after reading, and checks file length and modification time did not change during the read (`SanadKeystoreModule.java:593–625`). Promotion and restart recovery recheck the digest before renaming a temporary DB; final-path recovery also checks the same digest (`:183–218, 744–815`).

SHA-256 plus strict marker identity is useful for accidental/stale replacement within app-private storage. It is not keyed or authenticated; an attacker or compromised process able to alter both marker and database can replace the record. It does not claim resistance to root/privileged modification.

**Concurrency assessment.** The app’s production open path goes through the `DatabaseService` singleton. `open()` shares one in-flight promise until connection pragmas complete (`DatabaseService.ts:48–84`), and the migration connections are closed before hashing. The final connection is not returned until final verification and confirmation complete. This makes an ordinary second application initialization or writer during the hash/promote/confirm interval unlikely through the current service lifecycle. The test `shares in-flight open work until connection pragmas are ready` (`database-service.test.ts:17–53`) verifies only that singleton behavior.

There is no native/process-wide migration lock or generation token passed from the JS operation through every state transition. The React Native bridge methods are individually serialized by the module runtime, but the multi-call migration sequence is not one native transaction. Direct concurrent calls to the exported `openSanadDatabase`, a future alternate caller, or another process are not excluded by the source. Same-length writes with unchanged millisecond modification time could also evade the hash helper’s metadata-change test, although normal app lifecycle closes its own handles and the digest is recomputed before promotion. The report therefore treats “no practical concurrent writer” as an app-lifecycle assumption, not an absolute native guarantee.

Final validation opens the actual final path with the expected key and checks schema history, nonempty `integrity_check`, and `foreign_key_check` (`DatabaseEncryption.ts:183–208, 275–287`). Confirmation follows only after those checks pass in the current TypeScript call chain. Native `confirmEncryptedDatabase` itself trusts the marker, digest and caller; it does not independently receive or validate the expected SQLCipher key. Current source has one normal app call chain, but native method invocation alone is not proof of JS final verification.

## C. Marker transitions, durability, and recovery

| Transition | Actual order and current guarantee |
|---|---|
| `→ exporting` | JS persists `exporting` before stale-temp deletion/export (`DatabaseEncryption.ts:112–119`). Native creates a fresh UUID marker only for a plaintext source with no preserved copy (`SanadKeystoreModule.java:223–254`). |
| `exporting → verified` | JS exports, closes handles, verifies temp, then native hashes the closed file and atomically replaces marker with digest-bearing `verified` metadata (`DatabaseEncryption.ts:121–172`; Java `:256–286`). |
| `verified → promoting` | JS writes `promoting` before native promotion; native requires a matching digest-bearing marker before promotion (`DatabaseEncryption.ts:173–177`; Java `:183–218, 223–254`). |
| `promoting → promoted` | Native syncs files, preserves plaintext by same-directory rename, renames temp to final, verifies final digest, then writes `promoted` (`SanadKeystoreModule.java:183–218, 744–775`). |
| `promoted → confirmed/clear` | JS opens final with expected key and runs schema/integrity/FK checks; native confirmation checks marker and final digest, removes temp/preserved files and sidecars, checks remaining artifacts, and clears marker (`DatabaseEncryption.ts:183–208, 281–287`; Java `:295–323, 734–742`). |

Marker and envelope writes use same-directory temporary files, flush and sync file contents, `Os.rename`, then sync the containing directory (`SanadKeystoreModule.java:545–570, 724–738`). Database renames are constrained to the same canonical parent directory and followed by a directory sync (`:533–543`). Required sync errors propagate; unsupported errno values are surfaced as unsupported rather than treated as success (`:486–532`). File/directory syncing is attempted, not device-proven durability. On an interrupted marker replacement, a leftover marker `.tmp` deliberately causes recovery to fail closed (`:328–339`); this can require owner intervention but avoids guessing the authoritative marker. A rename followed by failed directory sync is similarly an error; restart inspects actual files and rejects ambiguous combinations.

SHA-256 is computed after the current migration handles close and with WAL/SHM absence. The source does not lock against an alternate writer, but the singleton app lifecycle described above avoids one in the normal path. No test establishes Android filesystem atomicity, directory fsync support, or power-loss behavior.

## D. Cleanup and confidentiality

Cleanup deletes WAL/SHM before each associated DB file, checks `File.delete()` and checks for remaining artifacts before clearing the marker (`SanadKeystoreModule.java:295–323, 734–742, 821–840`). Plaintext sidecars are required absent before preservation (`:758–769`). JS final expected-key verification precedes `confirmEncryptedDatabase`; cleanup failures that are observed reject and retain the marker for retry. The encrypted final is retained. The staged deletion order is idempotent for files that are actually absent, and the marker is cleared only after all expected artifacts are checked absent.

**Finding 2 — absence and failed status lookup are conflated (LOW).** `deleteIfPresent` returns immediately when `File.exists()` is false; if `delete()` returns false, it throws only when a subsequent `exists()` is true (`SanadKeystoreModule.java:832–840`). Java `File.exists()` can report false both for an absent path and when the system cannot determine existence. Thus this helper cannot strictly distinguish a genuinely absent file from an I/O/status failure or a concurrent disappearance. The normal private-directory case is likely to work, but the implementation does not fully establish the required distinction. A POSIX stat/unlink path that treats only `ENOENT` as absence would make the contract explicit.

**Relevant tests and limits.** The mocked encryption tests cover marker-return failure, failed export, verification-record rejection, empty integrity result, and restart ordering. They do not execute Java deletion helpers, inject native delete failures, inspect sidecars, or prove repeated cleanup. The report’s earlier native-filesystem limitation remains valid.

## E. Critical rename-success crash trace

For verified temp + preserved plaintext + successful temp-to-final rename followed by a crash before `promoted`:

1. Marker remains `promoting`; temp is absent; final and preserved plaintext should remain.
2. `recoverDatabaseMigration` requires a complete identity/digest marker. With temp absent, `recoverVerifiedOrPromotingMigration` requires final and preserved files and checks final bytes against the recorded digest (`SanadKeystoreModule.java:744–761`).
3. `openSanadDatabase` has already retrieved the existing wrapped key; after recovery it opens the final path with that expected key and checks schema, SQLite integrity and foreign-key consistency (`DatabaseEncryption.ts:255–278, 183–208`).
4. Only after those checks close successfully does JS call native confirmation. Native rechecks final digest, records promoted if needed, removes recovery/temp artifacts and marker (`DatabaseEncryption.ts:281–285`; Java `:295–323`).

**Determination:** the requested common crash state is explicitly recoverable, assuming the final and preserved directory entries survive and the marker remains parseable. A digest mismatch, failed SQLCipher open/check, or failed sync rejects before plaintext cleanup. The last known-good plaintext is retained in those normal failure paths. If power-loss semantics lose both final and temp after the preserved rename, recovery fails closed with the preserved plaintext rather than creating a database. The previously noted deletion-status ambiguity and incomplete source validation remain independent risks; no device crash test was run.

## SQLCipher, registration, and runtime boundary

The installed package reports op-sqlite 11.4.9; root `package.json` enables `op-sqlite.sqlcipher`. Its Android Gradle configuration reads that flag; CMake selects SQLCipher sources/codec definitions and OpenSSL; the bridge applies `PRAGMA key` when an encryption key is supplied; `isSQLCipher()` reflects the compile-time macro. `SanadKeystorePackage.createNativeModules()` registers `SanadKeystoreModule`, and `MainApplication` adds the package. The Android JS path rejects false/throwing `isSQLCipher()` before open.

These are source/configuration facts only. No Android build or execution establishes the packaged library’s actual SQLCipher functionality, native bridge registration at runtime, Keystore behavior, fsync/rename behavior, or database recovery after device failure. No vanilla SQLite fallback exists in the Android application path.

## Existing test evidence

The correction report records:

- Focused `database-encryption.test.ts`: 1 suite, 16 tests passed.
- Full Jest: 117 suites, 1,767 tests passed.
- TypeScript typecheck passed; ESLint exited 0 with 317 warnings; `git diff --check` exited 0.
- Direct Java source compilation against cached Android/React Native artifacts passed, with a Kotlin annotation metadata warning; this was not a Gradle/Android build.

This review did not rerun suites because the correction report already records them and the remaining questions are native filesystem/source-semantics gaps, not questions a Jest mock could resolve. These tests establish JS orchestration and control flow only. They do not prove native key generation, SQLCipher effectiveness, Keystore invalidation, atomic filesystem operations, deletion results, or crash durability.

## Owner decisions and readiness boundary

The consulted owner-readiness and B08/P6-OQ-012 records continue to identify unresolved owner matters: P6-OQ-012 persistence/migration authorization and its document-control discrepancy; P6-OQ-013 retention/deletion; P6-OQ-020 and P6-OQ-026 content/publication; and the absence of a signed P6-OQ-027 Android matrix and written P6-OQ-028 authorization. This review does not resolve or infer approval for any of them. No migration 18 was added.

**Source-level readiness:** not verified until the existing-plaintext-source validation/zero-cookie ambiguity and filesystem absence-vs-error distinction are corrected or explicitly bounded by an approved design and tests.

**Android runtime acceptance:** not performed or authorized. B22 remains blocked pending the signed P6-OQ-027 matrix and explicit P6-OQ-028 written authorization. This report does not authorize B22 and does not claim SANAD is complete.

## Final disposition

**C. SOURCE SECURITY NOT YET VERIFIED — CORRECTION REQUIRED**
