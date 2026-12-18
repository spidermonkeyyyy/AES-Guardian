# SANAD — Final Adversarial Database Encryption and Recovery Audit

**Date:** 2026-12-17  
**Mode:** Read-only source audit; no B22 authorization  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Expected branch / observed branch:** `migration/aes-guardian`  
**Expected HEAD / observed HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Scope and repository baseline

The audit was limited to source inspection and creation of this requested evidence report. No source, migration, schema, dependency, database or generated owner file was edited. No staging, commit, push, fetch, reset, clean, checkout or stash was performed. No Gradle/Android build, APK/AAB generation, emulator or device execution was performed.

Before creating this report, `git status --short --branch` showed branch `migration/aes-guardian`, ahead of `origin/migration/aes-guardian` by 2 commits, at the expected HEAD. The worktree was already dirty: 526 grouped porcelain entries (191 tracked and 335 untracked). The count of untracked *files* is higher when `-uall` expands directories; no existing work was altered. The only task-created worktree item is this report.

## 2. Research documents and prior reports

The two mandatory documents were located and their contents searched; the source-reference agent identified relevant passages:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (9,602 lines): Programme I absence / no-reconstruction statements at lines 33 and 189; open-question register at lines 9284–9298.
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` (7,174 lines): Programme I absence / no-reconstruction statement at lines 2034–2035, with related records at lines 1352 and 4692.

**Research limitation:** The full text of these two very large mandatory documents was not read end-to-end in this audit. Relevant passages were located and read, and full-text searches were used, but the stated mandatory complete-read gate is not satisfied. This is an unresolved audit limitation, not evidence that the documents are inconsistent. Programme I was not reconstructed.

The following prior reports were consulted for the correction history, boundary and prior evidence. Their claims are distinguished below from current-source findings:

- `docs/SANAD_Final_Security_Source_Correction_Report.md` — especially §§5–8, 12–14.
- `docs/SANAD_Final_Security_Remediation_Report.md` — especially §§7–9, 13–16.
- `docs/SANAD_Final_Security_Verification_B22_Preflight_Report.md` — especially §§4–6, 12–14.
- `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation_v2.md` and `_v3.md` — persistence boundary and evidence sections.
- `docs/SANAD_B08-B_Final_Persistence_Boundary_and_Startup_Approval_Correction.md` — especially §§8, 12.
- `docs/SANAD_B08-B_Independent_Adversarial_Audit.md` — especially authorization, migration and limitations sections.
- Related B08/P6-OQ-012 correction and proposal reports cited by those reports.

Earlier security reports claim the mandatory sources were read completely and characterize marker-driven recovery as safe. Those are historical report claims; they do not remove the incomplete-read limitation above or substitute for the adversarial findings below.

## 3. Files and methods inspected

Current implementation inspected:

- `android/app/src/main/java/com/sanad/SanadKeystoreModule.java` (complete, 418 lines): `getDatabaseEncryptionKey`, `databaseExists`, `keyEnvelopeExists`, `promoteEncryptedDatabase`, `setDatabaseMigrationMarker`, `getDatabaseMigrationMarker`, `confirmEncryptedDatabase`, `recoverDatabaseMigration`, `getOrCreateSecretKey`, `encryptEnvelope`, `decryptEnvelope`, `syncFile`, `syncDirectory`, `getMigrationMarkerFile`, `readMigrationMarker`, `writeMigrationMarker`, `clearMigrationMarker`, `deleteWithSidecars`, `deleteSidecars`, `deleteIfPresent`.
- `android/app/src/main/java/com/sanad/SanadKeystorePackage.java` (complete).
- `android/app/src/main/java/com/sanad/MainApplication.java` (complete).
- `src/core/database/DatabaseEncryption.ts` (complete): `migratePlaintextDatabase`, `verifyEncryptedDatabase`, `openSanadDatabase`, and all native bridge call sites.
- `src/core/database/DatabaseService.ts` (complete): `open()` and connection failure/close behavior.
- Installed `node_modules/@op-engineering/op-sqlite/package.json`, Android `build.gradle`, `android/CMakeLists.txt`, `cpp/bridge.cpp`, and `cpp/bindings.cpp`.
- Root `package.json`.

The three Java sources have class-scope method declarations only. `SanadKeystoreModule`'s native methods are not nested; no duplicate method declaration was found. Imports correspond to used APIs. Errors are generally rejected to the React Native promise. `SanadKeystorePackage.createNativeModules()` registers one `SanadKeystoreModule`, and `MainApplication.getPackages()` adds `SanadKeystorePackage` (`SanadKeystorePackage.java:15–18`; `MainApplication.java:20–31`). This is source-structure verification only, not Android compilation or linkage proof.

## 4. Marker durability, integrity and database binding

### Durability

`writeMigrationMarker()` writes the state into a sibling `.tmp` file, calls `flush()` and `FileDescriptor.sync()`, then calls `temporary.renameTo(marker)` (`SanadKeystoreModule.java:385–397`). It does **not** synchronize the marker directory after the rename. Unlike the database path's helper, no directory-sync attempt follows marker replacement. The code therefore requests file-content durability for the temporary marker but does not establish durable directory-entry replacement.

The Java `File.renameTo()` call does not itself establish a portable atomicity or crash-durability guarantee in this source. In the usual same-filesystem case a rename may be atomic at runtime, but this code does not prove that the final marker is always old-or-new after a crash. A crash while writing the temporary file can leave it truncated; it is not read as the marker. A crash during/recently after rename can leave the prior marker, new marker, or absent/stale directory entry depending on filesystem behavior. Invalid/unknown visible marker contents cause recovery rejection rather than a successful recovery.

`syncFile()` forces the encrypted temporary database before promotion (`:353–358`), but `syncDirectory()` catches every exception and explicitly ignores it (`:360–366`). Promotion directory synchronization is therefore best effort, not a required durability gate. The source does not establish durable preservation or promotion rename directory entries.

### Integrity and binding

The marker contains only a UTF-8 state string (`exporting`, `verified`, `promoting`, or `promoted`); its filename is derived from a sanitized database name (`:367–397`). It contains no temporary-database digest, generation/nonce, file identity, length, schema version, key identity, or verification result. It is not authenticated or cryptographically bound to the SQLCipher key or bytes.

The temporary database is closed after verification and before `verified`/`promoting` are written (`DatabaseEncryption.ts:82–113`). It can subsequently be replaced or changed without changing the state-only marker. `recoverDatabaseMigration()` accepts `verified`/`promoting` plus an existing temp file and renames it into the final path without re-running SQLCipher open, schema, integrity or foreign-key checks (`SanadKeystoreModule.java:230–253`). Thus the verification record does not prove the identity/content of the file later promoted.

`recoverDatabaseMigration()` does reject unknown marker strings and several ambiguous file combinations (`:212–272`). However, the separately exposed `promoteEncryptedDatabase()` checks only that the temp file exists before preservation and rename (`:129–163`); it does not require/read a `verified` or `promoting` marker. `confirmEncryptedDatabase()` checks only that the final path is a file, then performs cleanup and clears the marker (`:193–205`). `setDatabaseMigrationMarker()` accepts any state string (`:168–175`). The normal TypeScript caller orders these operations correctly, but the native privileged operations do not independently enforce that order or marker state.

**Finding:** A stale or replacement temporary database can be promoted under a state-only `verified`/`promoting` marker. The later JavaScript final check rejects an invalid key or failed integrity/FK check, but can accept a different, valid SQLCipher database encrypted with the expected key and passing those checks. This is a source-level database identity/integrity-binding defect; no claim is made that an external actor can ordinarily write the app-private directory.

## 5. Marker transition ordering

| Transition | Exact operation order | Durability and crash implication |
|---|---|---|
| `→ exporting` | `migratePlaintextDatabase()` writes `exporting`; then removes the temp DB; opens plaintext; attaches encrypted temp; runs `sqlcipher_export`; detaches and closes plaintext (`DatabaseEncryption.ts:58–80`). | Marker temp file is synced, but marker-directory rename is not. If marker write fails, export does not start. If interrupted after export begins, plaintext final remains the recovery source; `exporting` recovery attempts to delete temp. |
| `exporting → verified` | After export closes, opens temp with `encryptionKey`; checks schema query, `integrity_check`, and `foreign_key_check`; closes temp; then writes `verified` (`DatabaseEncryption.ts:82–110`). | Verification precedes marker. A crash before successful verified-marker replacement leaves `exporting` (or old/absent marker), causing temp cleanup/retry or ambiguous-state failure. The marker does not bind the checks to later file bytes. |
| `verified → promoting` | TypeScript writes `verified`, then immediately writes `promoting`, then calls `promoteEncryptedDatabase()` (`DatabaseEncryption.ts:110–112`). | Both are separate file replacements; neither is directory-synced. A crash with either state and temp present permits native recovery to promote without re-verification. |
| `promoting → promoted` | Native promotion moves plaintext to `.plaintext-migration-pending` if present; deletes plaintext sidecars; `syncFile(encrypted)`; best-effort directory sync; renames temp to final; best-effort directory sync; deletes temp sidecars; then writes `promoted` (`SanadKeystoreModule.java:129–163`). | Promotion rename precedes `promoted`. Crash after successful rename but before marker update leaves `promoting`, temp absent, final and plaintext recovery present. The source has a specific recovery branch for this state, described below. Neither rename's directory durability is enforced. |
| `promoted → confirmed/marker cleared` | JavaScript opens final with the expected key, checks schema/integrity/FK (`DatabaseEncryption.ts:118–141`); after this, `openSanadDatabase()` calls native confirmation. Native confirmation deletes temp and plaintext recovery (including sidecars), clears marker, returns true, then TypeScript opens final with key (`:193–198`; Java `:193–205`). | Cleanup is after final verification, but delete results are discarded. The final open happens after backup deletion and uses the package's normal create-capable open path. Normal ordering is safe; native confirmation does not itself verify key/integrity or require the expected marker. |

## 6. Mandatory crash-point matrix

This matrix is source-control-flow analysis, not crash-injection evidence. “Preserves last good copy” assumes filesystem operations reported successful; directory-entry durability is not guaranteed by the source.

| # / interruption | Expected on-disk state and next startup | Safety assessment |
|---|---|---|
| 1. Before `exporting` is written | No migration operation has begun. Plaintext source remains; startup detects it and retries migration. | Safe retry; known plaintext copy remains. No unverified DB accepted. |
| 2. During marker creation/update | `.tmp` may be partial; final marker is old, new, missing or stale per filesystem behavior. No following export/promotion operation starts until the marker call returns. Startup ignores `.tmp`; absent marker with no migration artifacts can retry, while unknown/stale state or leftover temp/preserved files fails closed. | No direct data deletion at this point. Marker atomicity/directory durability is not established; may cause fail-closed availability issue. |
| 3. During plaintext export | Normally marker `exporting`, plaintext final untouched, encrypted temp partial. Startup's `exporting` branch attempts temp/sidecar deletion and retries from plaintext. | Last good plaintext source is preserved. Delete failure is ignored and can make retry fail or reuse stale temp; no final promotion occurs through this path. |
| 4. After export but before verification | Same as #3: state remains `exporting`; temp is discarded/retried on startup. | Safe retry if cleanup succeeds; plaintext remains. If temp deletion fails, no explicit error is surfaced. |
| 5. During encrypted-temp verification | State remains `exporting`; temp remains unverified. Startup attempts to delete it and retries from plaintext. | Verification failure does not promote; plaintext remains. Cleanup failure may leave stale temp. |
| 6. After verification but before `verified` is persisted | Marker remains `exporting`; temp has passed checks but is treated as incomplete on restart and is deleted/re-exported. | Safe retry in intended path; preserves plaintext. The uncommitted verification is not reused. |
| 7. After `verified` but before promotion | Marker can be `verified` or `promoting`; temp exists. Startup recovery promotes temp without rechecking it natively, then the JS path checks final using expected key/integrity/FK. | Plaintext is moved to recovery before promotion. Invalid/corrupt final fails before cleanup; a different valid same-key DB can pass because marker is not bound to verified bytes. Integrity/provenance risk remains. |
| 8. During plaintext preservation | If source was renamed, `promoting` plus temp and preserved plaintext let recovery continue. If rename failed, normal promotion rejects; failure while restoring plaintext also rejects. Directory sync is best effort. | Usually retains plaintext or its preserved name and can retry. A crash can lose/omit a directory entry because durability is not enforced; source-level guarantee is incomplete. |
| 9. During temp-to-final rename | Failed rename attempts plaintext restoration and rejects; successful rename proceeds to sidecar cleanup and `promoted` write. `File.renameTo()`/directory sync do not prove crash atomicity/durability. Recovery handles common pre- or post-rename states and fails closed on ambiguous combinations. | Expected failures preserve a plaintext recovery file; unexpected filesystem states may fail closed or lose availability. No blanket atomicity claim is justified. |
| 10. After rename succeeds, before `promoted` | Marker is `promoting`; temp absent; final encrypted DB and plaintext recovery remain. On startup recovery returns success for final+preserved when temp is absent; TypeScript then verifies final with expected key/integrity/FK and only then confirms cleanup. | **The specified critical case is handled for the normal durable file state.** Final is re-opened with expected key and checked; plaintext remains if verification fails. Availability is recoverable. Directory durability and file-content binding remain limitations. |
| 11. After `promoted`, before final DB verification | Marker `promoted`; final and plaintext recovery remain. Startup accepts state, then TypeScript verifies final. | Verification failure rejects before confirmation; plaintext recovery is retained. No invalid-key final is opened as the service DB. |
| 12. After final verification, before plaintext deletion | Final and plaintext recovery remain; marker normally `promoted`. Startup repeats recovery and final verification, then retries confirmation. | Safe retry; last known-good copies remain until cleanup. |
| 13. During plaintext recovery deletion | `File.delete()` results for file and sidecars are ignored; execution can continue to marker cleanup and return success even if plaintext or WAL/SHM remains. | Final had been verified, so no unverified DB acceptance is implied. **Sensitive plaintext residue can be silently reported as successful migration**; cleanup is not reliably retried if marker is also removed. |
| 14. After recovery deletion, before marker cleanup | Final remains; marker generally remains `promoted`. Startup verifies final and retries confirmation. | Safe retry if marker remains. If marker removal has already taken effect, see #15. |
| 15. During marker cleanup | Marker and `.tmp` deletion results are ignored. A stale `promoted` marker triggers final re-verification/retry. If marker disappears while recovery/temp artifacts remain, the empty-marker branch rejects those artifacts. | Fail-closed on detectable ambiguity, but may leave plaintext/temp artifacts and availability issues. Marker cleanup success is not proven to caller. |

## 7. Critical rename-success / `promoting` scenario

**Determination: the specific restart path is present and can continue safely, conditional on the final file and its directory entry surviving the crash.**

When temp-to-final rename succeeds but `writeMigrationMarker(name, "promoted")` has not completed, the marker remains `promoting`, temp is absent, and both final and `.plaintext-migration-pending` exist. In `recoverDatabaseMigration()`, the `verified`/`promoting` branch sees no temp and both final and preserved files and resolves success (`SanadKeystoreModule.java:230–233`) without deleting either copy. `openSanadDatabase()` then checks existence, classifies the final path, and calls `verifyEncryptedDatabase()` with the key retrieved from the envelope (`DatabaseEncryption.ts:169–192`). That opens the actual final path using `encryptionKey` and runs schema, integrity and FK checks (`:118–141`). Only on success does it call `confirmEncryptedDatabase()` to delete recovery data and clear the marker (`:193–195`).

If final verification fails, initialization rejects before confirmation, leaving the plaintext recovery file and marker for later recovery. This closes the user-specified availability gap in the common post-rename state. It does **not** repair lack of marker-to-file identity binding or best-effort directory durability.

## 8. SQLCipher and final database verification

- Installed package is `@op-engineering/op-sqlite` **11.4.9** (`node_modules/@op-engineering/op-sqlite/package.json:1–3`); root dependency range is `^11.4.9`, with `"op-sqlite": { "sqlcipher": true }` (`package.json:58–60`).
- Package Android Gradle reads that option and maps it to `USE_SQLCIPHER` / `OP_SQLITE_USE_SQLCIPHER` (`node_modules/@op-engineering/op-sqlite/android/build.gradle:53, 139–140, 184`). CMake compiles `cpp/sqlcipher/sqlite3.c`, defines SQLCipher codec flags and links OpenSSL when `USE_SQLCIPHER` is true; the alternate branch compiles vanilla SQLite (`node_modules/@op-engineering/op-sqlite/android/CMakeLists.txt:29–46, 72–91`).
- `bindings.cpp` reads `encryptionKey` and exposes `isSQLCipher()` from the compile-time macro (`cpp/bindings.cpp:60–90`). `bridge.cpp` executes `PRAGMA key` on open when a nonempty key is supplied (`cpp/bridge.cpp:85–110`).
- `openSanadDatabase()` catches `isSQLCipher()` errors as disabled; on Android it throws before opening if SQLCipher is false (`DatabaseEncryption.ts:153–167`). There is no Android vanilla fallback in this application path. Non-Android platforms have a plain `open({name})` path; it is not the Android acceptance path.
- The plaintext source is opened without a key only during migration, and exports to an attached SQLCipher database using the expected key (`:61–80`). The temp is opened with that key and checked before marking verified (`:82–109`). Final verification reopens the final path using that same expected key and runs schema/integrity/FK checks (`:118–141`).
- `DatabaseService.open()` uses `openSanadDatabase()` and on failure leaves `db` null, attempts to close any returned connection, and rethrows (`DatabaseService.ts:49–76`). It does not silently recover by opening another database.

**Limits:** These are configuration/source facts only. No Android build, native library inspection of a produced artifact, `isSQLCipher()` runtime call, or device test was performed. No claim of native effectiveness is made. The final checks are called against the path intended for promotion; they do not prove the same bytes were the ones verified pre-promotion.

## 9. Keystore and missing/corrupt key-envelope behavior

`getDatabaseEncryptionKey()` reads/decrypts an existing envelope; malformed/truncated data, invalid IV/tag, unavailable Keystore key, or GCM authentication failure is rejected (`SanadKeystoreModule.java:46–69, 313–333`). It does not fall back to plaintext or return a replacement database key when an existing envelope file is present. If the Android Keystore alias is absent, `getOrCreateSecretKey()` can create a new AES wrapping key, but decryption of the old envelope then fails; it does not recover the old SQLCipher key (`:279–301`).

**Source-level defect — missing envelope with an existing encrypted DB:** `openSanadDatabase()` records whether the envelope exists, then calls `getDatabaseEncryptionKey()` before checking whether the database exists (`DatabaseEncryption.ts:169–180`). If the envelope is missing while an encrypted database remains, the native method creates and persists a new random database key/envelope because it has no database-state guard (`SanadKeystoreModule.java:46–61`). Later final verification uses this replacement key and should fail; the old database is not deliberately deleted or opened without a key. Nevertheless, a replacement key is silently generated for an existing database, contrary to the required invariant, and the original encrypted DB remains unavailable. This is an availability/recovery defect. A missing envelope with an existing plaintext database is the intended first-migration case, so the state must be distinguished before key generation.

If a present envelope is corrupt or the wrapping key is invalidated, retrieval rejects before database opening; no database recreation occurs. If both database and envelope are absent, a new wrapped key can be generated and the later create-capable SQLCipher open is the fresh-install path. If an envelope exists but the database is missing, `openSanadDatabase()` rejects after recovery rather than silently accepting the missing database (`:180–185`).

The wrapped-key file itself is written directly with `FileOutputStream` without a temp/rename or `sync()` (`SanadKeystoreModule.java:57–61`). A crash can leave a truncated present envelope; subsequent reads reject rather than silently replacing it. This is fail-closed but may require owner recovery.

## 10. Concrete defects and severity

| # | Severity | Evidence | Defect and impact | Confidence |
|---|---|---|---|---|
| 1 | HIGH | `DatabaseEncryption.ts:169–180`; `SanadKeystoreModule.java:46–61` | If an encrypted DB exists but its envelope is missing, startup generates/persists a new SQLCipher key before checking DB state. Verification later fails, but a replacement key has been created and no safe recovery path exists. | 9/10 |
| 2 | HIGH | `SanadKeystoreModule.java:168–175, 230–253`; `DatabaseEncryption.ts:82–113, 118–141` | State-only marker is not bound to verified temp bytes; recovery promotes temp without re-verification. Final key/integrity/FK checks can accept a different valid same-key database. Native promotion/confirmation do not enforce marker state. | 8/10 |
| 3 | MEDIUM | `SanadKeystoreModule.java:360–366, 385–397`; promotion at `:143–160` | Marker and DB directory-entry durability is not guaranteed. Marker file is synced but its directory is not; DB directory-sync errors are explicitly swallowed. Crash may leave stale/missing state or availability ambiguity. | 9/10 |
| 4 | MEDIUM | `SanadKeystoreModule.java:193–205, 405–417` | Cleanup ignores deletion failures and returns success. Plaintext recovery DB, WAL/SHM, temp DB or marker may remain; plaintext can remain after marker cleanup with no retry trigger. | 9/10 |

No separate finding asserts that the critical `promoting`/rename recovery branch is absent; it is present and was traced above. Its safe result assumes the final file is durable and valid.

## 11. Facts, interpretations and unresolved issues

**Observed facts**

- Java methods are class-scoped and the Keystore package is manually registered in `MainApplication`.
- Marker transitions occur in `DatabaseEncryption.ts` and native promotion; `promoted` is written after temp-to-final rename.
- `syncFile()` forces the temp database; directory sync is best effort.
- Recovery recognizes final+preserved with `promoting` and no temp, then the TypeScript open path verifies final using the expected key before cleanup.
- SQLCipher build configuration and native `PRAGMA key` / `isSQLCipher()` source wiring are present.
- Missing envelope with an existing encrypted database can cause a new envelope/key to be generated before database existence is checked.
- Delete helpers discard delete return values.
- No Android build or device/runtime validation was performed.

**Interpretations**

- The rename-success recovery case is source-recoverable under ordinary filesystem persistence, but source code does not guarantee directory-entry durability.
- A marker with no content identity cannot prove that the file later promoted is the exact file previously verified.
- The missing-envelope key generation and residual plaintext cleanup paths violate required recovery/confidentiality invariants even though they fail later or may leave the final DB intact.

**Unresolved**

- Complete end-to-end reading of the two very large mandatory source documents remains outstanding.
- Android filesystem rename and directory-fsync behavior, SQLCipher native effectiveness, WAL/sidecar behavior, and KeyStore failure modes require authorized build/device validation.
- This audit did not execute test suites or crash injection.
- No owner recovery policy for loss of the wrapped-key envelope or invalidated Keystore key is established here.

## 12. Final disposition

**C. SOURCE SECURITY NOT YET VERIFIED — CORRECTION REQUIRED**

Source-level defects remain: replacement-key generation can occur for an existing encrypted database whose envelope is missing; a `verified` marker is not bound to the temporary database later promoted; directory durability is not enforced; and cleanup can report success while plaintext recovery files remain. The incomplete mandatory-document read is an additional audit limitation. The recoverable rename-success/`promoting` crash case is acknowledged, but does not resolve these defects.

This is not B22 authorization and does not claim SANAD is complete.
