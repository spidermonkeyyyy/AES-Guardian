# SANAD Final Security Corrections: Source Report

**Date:** 2026-12-17
**Batch:** Final Security Correction - Findings 1 and 2
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`
**Disposition:** **B. SOURCE SECURITY CORRECTIONS PARTIALLY COMPLETE — EXPLICIT LIMITATIONS**

## Repository baseline and preservation

The batch-start snapshot recorded 1,170 worktree status entries: 161 tracked modifications, 30 tracked deletions, 979 untracked paths, and no staged changes. A fresh read-only status check before final verification reported 529 entries: 161 tracked modifications, 30 tracked deletions, 338 untracked paths, and no staged changes. The difference is unexplained; no Git mutation or cleanup was performed for this correction, and the change in counts cannot be attributed from `git status` alone. The branch and HEAD remained as expected. No unrelated owner file was intentionally edited or deleted, but the count discrepancy prevents certifying path-by-path preservation of every owner-generated item.

No staging, commit, push, fetch, reset, clean, checkout, stash, dependency operation, database operation, migration, Gradle/Android build, APK/AAB generation, emulator, or device test was performed.

## Research and prior evidence

The two mandatory programme documents were read completely before implementation, as recorded in the preceding research gate:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

The requested final security, recovery, owner-readiness, B22 preflight and B08/P6-OQ-012 reports were consulted, including `docs/SANAD_Final_Security_Source_Readiness_Review.md`, `docs/SANAD_Final_Database_Encryption_Recovery_Correction_Report.md`, `docs/SANAD_Final_Adversarial_Database_Recovery_Audit.md`, `docs/SANAD_Final_Security_Source_Correction_Report.md`, `docs/SANAD_Final_Security_Verification_B22_Preflight_Report.md`, `docs/SANAD_Final_Owner_Decisions_and_Android_Acceptance_Readiness.md`, and the B08-A persistence reconciliation and B08-B P6-OQ-012 reports. Programme I remains absent and was not reconstructed.

## Files inspected and changed

| File | Work |
|---|---|
| `src/core/database/DatabaseEncryption.ts` | Implemented plaintext-source validation before key retrieval and again before export; retained encrypted temporary/final verification. |
| `src/core/database/__tests__/database-encryption.test.ts` | Added focused mocked tests for accepted/rejected source states and preservation on rejection. |
| `android/app/src/main/java/com/sanad/SanadKeystoreModule.java` | Replaced ambiguous `File.exists()` deletion checks with `Os.lstat`/`Os.remove` semantics; deletion accepts only `ENOENT` as absence. `Os.remove` is the Android API method available in the checked SDK stubs. |
| `src/core/database/AesGuardianDatabase.ts` | Read the append-only migration registry and supported schema version. |
| `src/core/database/DatabaseService.ts` and `src/core/database/__tests__/database-service.test.ts` | Reviewed connection lifecycle; ran focused service tests. |
| `package.json`, installed op-sqlite package metadata, and prior security/B08 reports | Reviewed package/test context and prior decisions. |

No files were deleted. The three implementation/test files were already untracked owner work at the fresh status check; this correction changed their contents without staging them. This report is newly created.

## Finding 1: Plaintext source validation

**Verified source behavior:** `openSanadDatabase` classifies the database, envelope and migration artifacts before requesting the key (`DatabaseEncryption.ts:235-286`). It only accepts a fresh empty schema when the database, envelope and migration artifacts were all absent (`:279-280`, `:224-231`). An existing header-classified plaintext database is opened and validated before key retrieval (`:135-155`, `:279-286`); the migration function repeats that validation before writing `exporting`, removing a stale temporary database, or exporting (`:157-176`). The source connection closes in `finally` (`:135-155`).

Validation requires a single nonnegative schema cookie and rejects cookie zero for an existing source (`:80-110`). The migration history must be nonempty, contiguous from version 1 and no higher than 17 (`:99-110`); the existing registry is append-only and currently ends at version 17 (`AesGuardianDatabase.ts:118-170, 831`). The initial application tables must all exist, and integrity results must be nonempty and all `ok`; foreign-key violations reject the source (`DatabaseEncryption.ts:113-155`). Failures occur before key retrieval, marker creation, temporary-file cleanup, export, or promotion in the normal application path. No code in this path deletes or overwrites the plaintext source on validation failure.

**Tests:** `database-encryption.test.ts` covers a valid mocked source, fresh zero-cookie state, existing zero-cookie rejection, header-bearing corrupt/truncated source rejection, invalid migration history, integrity and foreign-key failures, and plaintext/artifact preservation. The test names and assertions are source-level orchestration evidence only; op-sqlite and NativeModules are Jest mocks.

**Limitation:** The native `getDatabaseEncryptionKey` precondition (`SanadKeystoreModule.java:404-415`) independently checks file type, SQLite header and migration artifacts, but does not independently execute integrity, schema-history or foreign-key validation. The normal TypeScript call chain validates before invoking it; a direct native-module caller could create an envelope for a malformed header-bearing plaintext file. That leaves an avoidable fail-closed/availability risk outside the normal call chain and is not independently verified as impossible.

## Finding 2: Filesystem absence and cleanup semantics

**Verified source behavior:** `statIfPresent` uses `Os.lstat` and maps only `ErrnoException` with `ENOENT` to absence; other stat errors propagate (`SanadKeystoreModule.java:868-875`). `deleteIfPresent` rejects non-regular paths, invokes `Os.remove`, accepts only `ENOENT` as a concurrent absence, and propagates other errors (`:854-865`). Permission, I/O and unexpected errors therefore reject the native promise rather than being interpreted as absence.

Confirmation preserves the encrypted final database while deleting temporary and preserved plaintext database files with their WAL/SHM sidecars, synchronizing the parent directory, checking remaining recovery artifacts, and removing the migration marker last (`:310-339`, `:684-689`, `:756-763`, `:843-889`). A failure before marker removal rejects confirmation and leaves the marker available for retry. `lstat`-based checks are also used for final absence verification; lookup errors cannot be silently treated as missing.

There are no Java filesystem instrumentation tests in this verification. This behavior is supported by source inspection and direct compilation only; actual Android permission/errno and filesystem durability behavior were not exercised.

## Verification evidence

| Check | Result |
|---|---|
| `npm test -- --runInBand --runTestsByPath src/core/database/__tests__/database-encryption.test.ts src/core/database/__tests__/database-service.test.ts` | Passed: 2 suites, 24 tests. Jest mocks; no real SQLite or Android filesystem evidence. |
| `npm run typecheck` | Passed. |
| `npx eslint src/core/database/DatabaseEncryption.ts src/core/database/__tests__/database-encryption.test.ts` | Passed. |
| Direct `javac -proc:none -Xlint:none` compile of `SanadKeystoreModule.java` against cached Android API 34, React Native 0.76.9 classes and AndroidX annotation 1.3.0 | Passed. This is a Java source/API-signature check, not an Android build. An initial API-stub compile exposed that `Os.unlink` is unavailable; code now uses the supported `Os.remove`. |
| `git diff --check` | Passed for Git-visible changes; Git emitted existing line-ending warnings. Untracked files are not included by this Git check. |

The installed `@op-engineering/op-sqlite` version is 11.4.9 and `package.json` sets `op-sqlite.sqlcipher: true`. No Gradle/Android build was run, so SQLCipher native effectiveness, Android Keystore behavior and device-level recovery remain unverified.

## Facts, assumptions and unresolved issues

**Facts:** The application flow validates an existing plaintext source before key retrieval and repeats validation before export. The source must have nonzero schema state, contiguous supported migration history, the required initial tables, clean integrity results and no foreign-key violations. Cleanup code no longer uses `File.exists()` to decide whether deletion succeeded. Focused tests, TypeScript checking, targeted lint and direct Java compilation passed.

**Assumptions:** The supported schema contract is the current migration registry and required initial tables; zero-cookie state is valid only for a strictly classified fresh installation. Test mocks represent SQL result shapes, not SQLite engine behavior.

**Unresolved:** Native key creation does not duplicate the database-level plaintext validation; real SQLite corruption/history behavior and Android filesystem error semantics were not instrumented. The fresh status count differs from the earlier recorded batch-start count, so complete preservation of every owner-generated path cannot be attested. P6-OQ-012, P6-OQ-013, P6-OQ-020, P6-OQ-026, P6-OQ-027 and P6-OQ-028 remain owner decisions; no authorization, migration 18, B22 or Android acceptance is granted.

**Final disposition: B. SOURCE SECURITY CORRECTIONS PARTIALLY COMPLETE — EXPLICIT LIMITATIONS.** The two requested normal-path corrections are implemented and source-checked, but the limitations above prevent a claim of full source/runtime security verification.
