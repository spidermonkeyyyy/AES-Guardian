# SANAD Final Database Encryption and Crash-Recovery Correction Report

**Date:** 2026-12-17
**Batch:** Final Security Correction — Post-Adversarial Audit
**Agent:** GitHub Copilot
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`
**Disposition:** **B. SOURCE SECURITY CORRECTIONS PARTIALLY COMPLETE — EXPLICIT LIMITATIONS**

## Scope and baseline

This was a targeted source correction and verification task. No Android/Gradle build, APK/AAB, emulator, device, database operation, migration/schema change, dependency operation, or Git mutation was performed. No B22 authorization or Android acceptance is claimed.

The initial worktree was already heavily dirty: 1,168 porcelain entries (977 untracked, 161 modified, 30 deleted), zero staged entries. The three implementation/test files changed below were already untracked owner work at the initial baseline; their existing content was preserved and edited in place. The branch was ahead of its configured origin by two commits. Final status after this report was updated: 1,169 entries (978 untracked, 161 modified, 30 deleted), zero staged entries. The report is the additional untracked file. No attempt was made to clean or normalize unrelated owner work.

The two mandatory research documents were read completely before implementation:

1. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` — lines 1–9,602.
2. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` — lines 1–7,174.

Programme I remains absent and was not reconstructed. Also inspected: `docs/SANAD_Final_Adversarial_Database_Recovery_Audit.md`, `docs/SANAD_Final_Security_Source_Correction_Report.md`, `docs/SANAD_Final_Security_Remediation_Report.md`, `docs/SANAD_Final_Security_Verification_B22_Preflight_Report.md`, `docs/SANAD_B08-B_P6-OQ-012_Final_Persistence_Correction.md`, and `docs/SANAD_B08-B_P6-OQ-012_Persistence_Redesign_Proposal.md`.

## Files and methods inspected

- `android/app/src/main/java/com/sanad/SanadKeystoreModule.java` — complete module; key envelope and preconditions; migration marker reads/writes; verification binding; promotion and restart recovery; synchronization, rename, hashing and cleanup helpers.
- `android/app/src/main/java/com/sanad/SanadKeystorePackage.java` and `android/app/src/main/java/com/sanad/MainApplication.java` — module registration.
- `src/core/database/DatabaseEncryption.ts` — `getNativeKeyModule`, `migratePlaintextDatabase`, `verifyEncryptedDatabase`, and `openSanadDatabase`.
- `src/core/database/__tests__/database-encryption.test.ts` — focused initialization, migration, failure, and restart tests.
- `src/core/database/DatabaseService.ts` — application database opening path.
- Installed `@op-engineering/op-sqlite` package/build sources, root package SQLCipher setting, and native C++ bridge/bindings.
- The source inspection also confirmed migrations remain at versions 1–17; no migration 18 was added.

## Corrections and evidence

### A — Key-envelope/database state classification

`openSanadDatabase` now reads database existence, envelope existence, plaintext header classification, and migration-artifact state before requesting a key (`src/core/database/DatabaseEncryption.ts:211–256`). An existing non-plaintext database without an envelope is rejected before the native key call; plaintext/no-envelope migration and absent/no-envelope fresh-install paths remain allowed. Migration artifacts without an envelope, and a missing database with an envelope after recovery, fail closed. An Android caller-supplied key provider is rejected so it cannot bypass the wrapped Keystore envelope (`DatabaseEncryption.ts:246–256`).

The native `getDatabaseEncryptionKey` independently checks key-creation preconditions before generating a random 32-byte database key (`SanadKeystoreModule.java:92–117, 389–400`). Plaintext classification requires the exact 16-byte SQLite header, not just a prefix (`SanadKeystoreModule.java:150–165, 574–590`). Existing envelopes are decrypted only with an existing Keystore alias; a missing/unavailable alias fails rather than creating a replacement wrapper key (`SanadKeystoreModule.java:423–435, 448–462`). Corrupt envelope/invalidated-key errors propagate; the code does not replace the database key or envelope.

Classification implemented:

| Database | Envelope | Artifacts / header | Result |
|---|---|---|---|
| Absent | Absent | No migration artifacts | Fresh-install path; native may create the wrapped random key, then SQLCipher opens/creates the DB. |
| Present | Absent | Exact plaintext SQLite header; no migration ambiguity | First-migration path; native may create the wrapped key, then export to an encrypted temporary DB. |
| Present | Present | Encrypted header | Retrieve the existing key; recover if marked; verify the final DB with that key. |
| Present | Absent | Not plaintext, including incomplete/unrecognized header | Reject before key retrieval or database open. |
| Present | Present but unreadable/corrupt | Any | Envelope/Keystore failure propagates; no replacement key or DB recreation. |
| Absent | Present | No valid verified recovery that restores the final DB | Reject before SQLite open; do not create a replacement DB. |
| Any | Absent or present | Ambiguous/stale/malformed marker/artifacts | Native recovery rejects unless a recognized, digest-bound recovery state applies. |

Focused tests cover encrypted DB/no envelope, artifacts/no envelope, caller-key-provider rejection, fresh install, plaintext export, and invalid/non-contiguous application schema history (`database-encryption.test.ts:100–165, 169–220, 245–295, 308–438`). These Jest cases mock the native bridge; they do not prove Android Keystore behavior.

### B — Bind verification to the exact database promoted

The native marker now stores `formatVersion`, `schemaVersion` (17), database name, exact temporary filename, a UUID generation, state, and—after verification—a lowercase SHA-256 digest (`SanadKeystoreModule.java:45–78, 697–723`). JavaScript exports to the temporary database, closes the plaintext handle, opens the temporary database with the expected key, and requires schema-cookie output, a valid application schema history, a nonempty all-`ok` integrity result, and an empty foreign-key check. It closes the encrypted handle before calling `recordVerifiedDatabaseMigration` (`DatabaseEncryption.ts:80–104, 106–162`).

Native recording accepts only the expected `exporting` identity/version and hashes the closed temporary file while requiring WAL/SHM absence (`SanadKeystoreModule.java:256–286, 593–625`). Promotion requires the `promoting` marker, strict identity/digest metadata, and a fresh digest match immediately before rename (`SanadKeystoreModule.java:183–218, 697–723, 803–810`). Restart recovery repeats the digest check before temporary promotion; when the temporary file is gone but the final file and plaintext recovery copy remain, it checks the final digest instead (`SanadKeystoreModule.java:744–815`).

SHA-256 plus strict state/name/version/generation binding is sufficient for detecting stale, accidentally replaced, or corrupted files in the app-private migration threat model, assuming this process controls the migration directory and no concurrent writer remains after handles close. The marker is not a keyed MAC: this does not authenticate metadata against a compromised same-process writer or a privileged/root attacker. Final SQLCipher opening with the expected key and integrity checks remains mandatory; the digest alone is not proof of encryption.

### C — Atomic marker and directory durability

Marker and key-envelope files use a same-directory temporary file, file-content flush/`FileDescriptor.sync()`, `Os.rename`, then directory synchronization (`SanadKeystoreModule.java:545–570, 724–733`). Database renames are constrained to the same canonical parent directory and followed by a directory sync (`SanadKeystoreModule.java:533–543`). File and directory sync failures are propagated; unsupported sync errno values are distinguished as `UnsupportedOperationException` rather than silently treated as success (`SanadKeystoreModule.java:486–532`). Cleanup deletions and marker removal also synchronize their containing directories (`SanadKeystoreModule.java:295–323, 734–742`).

The implementation fails the operation if required synchronization is unsupported or fails. On Android/private filesystems, the source establishes the attempted `fsync` calls, not that every device/filesystem honors power-loss durability; this must be validated on authorized target devices. A failure after a successful rename can leave the result of that rename uncertain across power loss; recovery inspects the actual file state and fails closed if neither a verified final nor a recoverable copy is present.

Before preserving plaintext, the implementation now requires no plaintext WAL/SHM sidecars rather than renaming the main file and deleting potentially data-bearing sidecars. It then syncs and renames the plaintext DB to its recovery name (`SanadKeystoreModule.java:200–211, 758–769`). If sidecars remain after database handles close, migration stops with plaintext intact; this is a safe availability failure, not a destructive cleanup shortcut.

### D — Checked, retryable cleanup

`deleteIfPresent` checks each deletion result and verifies absence; `deleteWithSidecars` handles WAL/SHM before the database (`SanadKeystoreModule.java:821–840`). Final confirmation first requires a present final DB and, when marked, a valid promoted/promoting verification record and matching final digest. It then deletes temporary DB plus sidecars, plaintext recovery DB plus sidecars, synchronizes, verifies no recovery artifacts remain, and only then clears/synchronizes the marker (`SanadKeystoreModule.java:295–323, 734–742`).

Any failed deletion, sync, artifact check, or marker removal rejects confirmation. The marker remains available for another startup attempt; the encrypted final remains, and plaintext is not intentionally deleted before JavaScript final-database verification. Cleanup is idempotent over absent files and partially completed deletion. A failed cleanup does not return success.

`requireNativeSuccess` now treats `false` from marker updates, stale-temp cleanup, verification recording, recovery, and confirmation as failure instead of continuing (`DatabaseEncryption.ts:47–51, 79–87, 135–150, 233–255`). The verification sequence rejects empty schema/integrity results and invalid or unsupported migration history, and checks foreign-key consistency on both the temporary DB and final DB (`DatabaseEncryption.ts:80–104, 106–162, 183–208`). A zero schema cookie is accepted as a fresh empty database; nonzero schema state requires contiguous versions beginning at 1 and no version above 17.

## Transition ordering and crash-point matrix

The current transition sequence is:

1. **`exporting`** — persist and sync the marker before deleting stale encrypted temp files or exporting (`DatabaseEncryption.ts:112–123`; native marker validation/write at `SanadKeystoreModule.java:223–254, 724–738`).
2. **`verified`** — after export, detach, close plaintext, open temp with expected key, schema/integrity/FK checks, and close temp, native computes SHA-256 and atomically persists the complete identity/digest record (`DatabaseEncryption.ts:125–162`; `SanadKeystoreModule.java:256–286`).
3. **`promoting`** — persist/sync this state before native promotion; native validates the identity and temp digest, then preserves plaintext and renames temp to final (`DatabaseEncryption.ts:157–171`; `SanadKeystoreModule.java:183–218`).
4. **`promoted`** — after rename and final digest match, persist/sync state. On restart after a successful rename but before this write, recovery recognizes final+plaintext with no temp and validates the final digest. JavaScript then opens the final with the expected key, runs schema/integrity/FK checks, and calls confirmation (`SanadKeystoreModule.java:744–815`; `DatabaseEncryption.ts:183–208, 264–282`).

| Interruption point | Durable/observable state and next startup action | Safety disposition |
|---|---|---|
| 1. Before `exporting` is written | No new marker/temp. Existing plaintext remains; startup reclassifies and can retry. | Safe retry. |
| 2. During marker creation | Either no marker/temp marker or an incomplete `.tmp`. A temp marker makes recovery fail closed; plaintext remains. | No unverified acceptance/data deletion; availability may require owner recovery if `.tmp` persists. |
| 3. During plaintext export | `exporting` marker and partial temp. Recovery deletes temp and sidecars, syncs, then retries from plaintext. | Safe retry; plaintext retained. |
| 4. After export, before verification | Still `exporting`; recovery discards temp and retries. | Safe retry; plaintext retained. |
| 5. During encrypted-temp verification | Still `exporting`; recovery discards temp after process handles close. | Safe retry; plaintext retained. |
| 6. After verification, before `verified` persists | Still `exporting`; recovery treats temp as untrusted and discards it. | Safe retry; no unverified DB accepted. |
| 7. After `verified`, before promotion | Digest-bound marker/temp plus plaintext. Recovery rechecks digest, preserves plaintext, and can promote. | Safe retry if required sync operations succeed. |
| 8. During plaintext preservation | `promoting`; same-directory rename is atomic, followed by directory sync. Restart handles source-present or preserved-present states; ambiguous/missing-copy states fail closed. | Last-known-good copy retained when filesystem honors successful sync; uncertain sync can block recovery, not silently succeed. |
| 9. During temp-to-final rename | Same-directory atomic rename; restart observes temp or final. Temp state is digest-checked before promotion; final state is digest-checked. | Safe retry for either persisted side; ambiguous states fail closed. |
| 10. After rename, before `promoted` | `promoting`, no temp, final plus plaintext recovery. Recovery hashes final and returns to JS verification. | Critical path is supported; cleanup waits for expected-key verification. |
| 11. After `promoted`, before final DB verification | Final and plaintext remain. Startup checks marker digest, then JS opens final with expected key and runs checks. | If verification fails, startup rejects and plaintext recovery remains. |
| 12. After final verification, before plaintext deletion | Marker remains; confirmation rechecks final digest then begins cleanup. | Safe retry. |
| 13. During plaintext recovery deletion | Deletion checks sidecars first, then DB; marker is retained on any failure. Startup retries. | Incomplete cleanup is reported; encrypted final remains. Sensitive plaintext may remain until retry. |
| 14. After recovery deletion, before marker cleanup | Final remains; promoted marker may remain with no plaintext copy. Recovery validates final digest; confirmation can clear marker. | Safe retry; encrypted final was already verified before deletion. |
| 15. During marker cleanup | Marker deletion is followed by directory sync and absence checks. Startup either retries with the marker or, if deletion persisted, performs ordinary expected-key final verification. | No success is returned for failed cleanup; no plaintext is required after final verification. |

**Critical rename-success case:** With a `promoting` marker, verified temp, successful temp-to-final rename, process crash before `promoted`, no temp, final encrypted DB and plaintext recovery file, startup’s `recoverVerifiedOrPromotingMigration` validates the final digest and does not require the now-absent temp. JavaScript then opens the final with the original wrapped key and runs schema-result, nonempty integrity-check, and foreign-key checks. Only after these succeed does confirmation advance/retain `promoted` and remove plaintext recovery. If final open/check fails, confirmation is not reached and plaintext remains. This path is source-verified; it is not device-crash-tested.

## SQLCipher and native integration

- Installed `@op-engineering/op-sqlite` is **11.4.9** (`node_modules/@op-engineering/op-sqlite/package.json:3`); root config sets `"sqlcipher": true` (`package.json:57–59`).
- Package Gradle reads the root setting and selects SQLCipher (`node_modules/@op-engineering/op-sqlite/android/build.gradle:30–65`); CMake includes the SQLCipher SQLite sources and `SQLITE_HAS_CODEC` (`node_modules/@op-engineering/op-sqlite/android/CMakeLists.txt:30–35`).
- Native bindings expose `isSQLCipher()` based on the compile-time SQLCipher define (`node_modules/@op-engineering/op-sqlite/cpp/bindings.cpp:67, 88–90`); bridge code applies `PRAGMA key` (`node_modules/@op-engineering/op-sqlite/cpp/bridge.cpp:110`).
- Android rejects initialization if `isSQLCipher()` is false or throws; only non-Android retains the plaintext fallback (`src/core/database/DatabaseEncryption.ts:211–231`). The app opens through `DatabaseService` (`src/core/database/DatabaseService.ts:59–61`).
- The temporary export is attached with the expected key and verified via an encrypted open; final opening and checks use the same expected key (`DatabaseEncryption.ts:125–162, 183–208, 278`).
- `SanadKeystorePackage.createNativeModules` constructs the module (`SanadKeystorePackage.java:14–20`) and `MainApplication` registers the package (`MainApplication.java:24–31`).

This is configuration/source evidence only. No Android build was run, so the installed runtime binary’s SQLCipher effectiveness, generated native target, and device behavior are **not claimed as verified**. No vanilla SQLite fallback exists on the Android source path.

## Keystore failure behavior

The database key is 32 random bytes, encrypted as an AES/GCM envelope, and stored atomically (`SanadKeystoreModule.java:107–117, 400–462, 545–560`). Key creation is denied if the target database is non-plaintext or migration artifacts exist (`SanadKeystoreModule.java:389–400`). Existing envelope read/decrypt failure rejects; missing Keystore alias on an existing envelope rejects without creating a new alias/key (`SanadKeystoreModule.java:96–117, 423–435`). Invalid envelope length/tag/key size rejects (`SanadKeystoreModule.java:448–462`). The TypeScript classification rejects an encrypted DB with no envelope before key acquisition (`DatabaseEncryption.ts:233–256`). No path opens an existing encrypted DB without the expected key, recreates an existing DB after key failure, or deletes the only plaintext copy before final encrypted verification.

## Validation and limitations

Commands and results:

| Command | Result |
|---|---|
| `npm test -- --runInBand src/core/database/__tests__/database-encryption.test.ts` | **1 suite, 16 tests passed.** Includes mocked state classification, first plaintext migration, schema-history rejection, verification failure, and `promoting` restart verification. |
| `npm test -- --runInBand` | **117 suites, 1,767 tests passed**, 0 snapshots. React test-renderer `act(...)` console warnings were present in unrelated tests; no test failures. |
| `npm run typecheck` | Passed (`tsc --noEmit`). |
| `npm run lint` | Exit 0; **0 errors, 317 warnings** across the existing repository. A targeted `npx eslint src/core/database/DatabaseEncryption.ts src/core/database/__tests__/database-encryption.test.ts` also passed without warnings. |
| `git diff --check` | Exit 0; reported pre-existing working-tree LF/CRLF conversion warnings in unrelated files. The touched untracked sources were additionally checked for trailing whitespace; all passed. |
| Direct Java compile: `javac -proc:none` with Android API 35 `android.jar`, cached React Native 0.76.9 debug `classes.jar`, and cached AndroidX annotation jar | Passed for `SanadKeystoreModule.java`. One warning: Kotlin `AnnotationRetention` metadata was unavailable on the compile classpath. This was not a Gradle/Android build. An initial compile exposed `OsConstants.O_DIRECTORY` as unavailable in the actual Android API jar; the implementation was corrected to open the already-validated directory with `O_RDONLY`, then compiled successfully. |

Jest mocks do **not** exercise native filesystem operations, actual marker replacement, SHA-256 mismatch behavior, native sidecar deletion, directory/file fsync, Android Keystore invalidation, SQLCipher runtime key rejection, or power-loss/reboot states. The Java compile checks source/API compatibility against cached compile-time artifacts, not runtime/native linkage.

Remaining limitations and required owner follow-up:

- Validate the packaged Android native library is SQLCipher-enabled and verify Keystore behavior on authorized devices.
- Exercise crash/restart and deletion/fsync fault injection on target Android filesystems; source-level `fsync` calls cannot guarantee hardware/filesystem power-loss semantics.
- Native replacement/digest mismatch/malformed marker/failed sync/failed sidecar deletion/repeated-cleanup scenarios have source-reviewed fail-closed paths but no runnable native unit/instrumentation harness was present, and Android execution was prohibited.
- SHA-256 marker data is unkeyed; its guarantee is bounded to app-private state integrity against stale/accidental replacement, not hostile same-process/root modification.
- An interrupted marker replacement leaving its `.tmp` intentionally blocks recovery rather than guessing which state is authoritative; manual owner recovery may be required.

**Facts:** all source behavior, commands, and line references above are tied to the listed files and results.
**Interpretation:** SHA-256 plus strict identity binding is adequate for the stated app-private migration threat model, subject to the limits above.
**Unresolved:** Android native build/runtime, Keystore, and filesystem crash-durability/device acceptance remain unverified.

## Change record

Files touched in this batch:

- `android/app/src/main/java/com/sanad/SanadKeystoreModule.java` — state/identity-bound marker, SHA-256 binding, fail-closed key-envelope creation/decryption, file/directory synchronization, atomic renames, guarded promotion/recovery, checked cleanup, and sidecar safety.
- `src/core/database/DatabaseEncryption.ts` — pre-key state classification, native bridge success checks, SQLCipher and application schema-history verification, cleanup ordering, and provider bypass rejection on Android.
- `src/core/database/__tests__/database-encryption.test.ts` — focused classification, migration, invalid schema-history, return-failure, final-integrity and restart tests.
- `docs/SANAD_Final_Database_Encryption_Recovery_Correction_Report.md` — this evidence report.

No package/dependency manifest, schema, migration, APK/AAB, or database file was changed. No Git staging, commit, push, fetch, reset, clean, checkout, or stash was performed.
