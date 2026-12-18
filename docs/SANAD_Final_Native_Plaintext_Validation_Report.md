# SANAD Native Plaintext Validation Boundary Report

**Date:** 2026-12-17
**Batch:** Final Security Correction — Native Key-Creation Boundary
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`
**Disposition:** **B. SOURCE CORRECTIONS PARTIALLY COMPLETE — EXPLICIT LIMITATIONS**

## Repository baseline and preservation

Immediately before this report was created, the fresh expanded status contained 1,171 entries: 161 tracked modifications, 30 tracked deletions, 980 untracked paths, and no staged changes. The branch and HEAD match the expected values. The native module, database-encryption implementation, and source-hardening test are untracked in this worktree; the migration registry has an existing tracked modification. Their presence predates this report. The native implementation and source test were part of this correction work; the registry was inspected but not edited here. The report itself is a new untracked file.

No staging, commit, push, fetch, reset, clean, checkout, stash, dependency operation, migration/schema/database operation, Gradle/Android build, APK/AAB generation, emulator, or device operation was performed. No existing path was intentionally deleted. The historical difference between 1,170 and 529 status entries remains unexplained: status formats collapse untracked directories differently, and there is no historical path manifest to establish which paths account for the difference. This report therefore does not certify exact path-by-path preservation across those earlier snapshots.

## Research gate and owner boundary

The two mandatory programme documents were read completely in the preceding research gate in this task chain. The completed-read record is in `docs/SANAD_Final_Security_Corrections_Source_Report.md` and gives 9,602 lines for the engineering blueprint and 7,174 lines for the Academy compendium:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

The five requested current reports were consulted: `docs/SANAD_Final_Security_Corrections_Source_Report.md`, `docs/SANAD_Final_Security_Source_Readiness_Review.md`, `docs/SANAD_Final_Database_Encryption_Recovery_Correction_Report.md`, `docs/SANAD_Final_Adversarial_Database_Recovery_Audit.md`, and `docs/SANAD_Final_Owner_Decisions_and_Android_Acceptance_Readiness.md`. Programme I remains absent and was not reconstructed. This work does not resolve any owner decision, authorize B22, or claim Android runtime acceptance or SANAD completion.

## Scope and exact files

| File | Work in this batch |
|---|---|
| `android/app/src/main/java/com/sanad/SanadKeystoreModule.java` | Added a native, read-only validation gate before creating a database key/envelope for an existing plaintext database. |
| `src/privacy/__tests__/security-source-hardening.test.ts` | Added a source-level regression assertion that the native gate precedes key generation/envelope encryption. Corrected its ordering assertion to compare against the actual key-generation and envelope-write calls. |
| `src/core/database/DatabaseEncryption.ts` | Inspected the existing TypeScript source-validation and fresh-install paths; not changed in this native-boundary correction. |
| `src/core/database/AesGuardianDatabase.ts` | Inspected the migration registry and initial schema; not changed in this correction. |
| `src/core/database/__tests__/database-encryption.test.ts`, `src/core/database/__tests__/database-service.test.ts` | Ran focused existing Jest coverage. |
| `docs/SANAD_Final_Native_Plaintext_Validation_Report.md` | Created this evidence report. |

## Verified implementation behavior

### Actual schema contract

`src/core/database/AesGuardianDatabase.ts:118` sets the current supported schema version to 17; migration definitions run from version 1 (`:131`) through version 17 (`:831`). Migration 1 defines `schema_versions` with `version INTEGER PRIMARY KEY`, `applied_at`, and `description`, and creates the required initial application tables `demo_users`, `aes_declarations`, and `audit_events` (`:134-166`). The normal initializer inserts each migration version and description as each migration transaction completes (`:1170-1183`). No migration 18 was added.

The existing TypeScript validation in `DatabaseEncryption.ts:80-133` requires a single nonnegative schema cookie, rejects zero for an existing migration source, requires nonempty contiguous migration history beginning at 1 and no higher than 17, verifies the four required tables, requires nonempty `integrity_check` results all equal to `ok`, and rejects any `foreign_key_check` rows. The fresh-install exception is separately classified at `:279-281`: database, envelope, and migration artifacts must all be absent; schema cookie zero is allowed only for the fresh encrypted database path.

### Native key-creation boundary

`SanadKeystoreModule.java:97-127` first checks the envelope and its temporary file. If an envelope already exists, native code decrypts it with the existing Keystore key; it does not enter the key-creation branch. If the envelope is absent, `assertKeyCreationAllowed(databaseName)` runs at `:117`, before `new SecureRandom()` and `encryptEnvelope(databaseKey)` (`:118-121`).

The native precondition at `:408-422`:

- Rejects migration artifacts before considering the target database.
- Permits an absent database only after that artifact check, preserving the fresh-install route.
- For an existing file, requires a regular file and the exact plaintext SQLite header through `isPlaintextFile`.
- Calls the new database-level validator before key bytes are generated or an envelope is written.

`validatePlaintextMigrationDatabase` (`:424-443`) opens the source with Android `SQLiteDatabase.OPEN_READONLY`, invokes schema, integrity, and foreign-key validation, wraps errors as an explicit validation failure, and closes the database in `finally`. Each validator closes its cursor in `finally`.

`validatePlaintextSchema` (`:445-499`) requires exactly one integer schema-cookie result greater than zero; requires `schema_versions`, `demo_users`, `aes_declarations`, and `audit_events`; and requires nonempty integer migration history contiguous from 1 without a version above `SCHEMA_VERSION` (17). An existing plaintext database with a zero schema cookie or empty history is rejected, not treated as fresh.

`validatePlaintextIntegrity` (`:501-518`) rejects no-result output and any result other than `ok`. `validatePlaintextForeignKeys` (`:520-530`) rejects any row returned by `PRAGMA foreign_key_check`. A validation exception exits the native key method through its existing error path; it does not generate a key, write an envelope, export/promote a replacement, or delete the plaintext source.

The native checks mirror the current TypeScript acceptance rules and initial table contract. They check required table names, not every column, index, trigger, or later-migration DDL definition independently; this is also the boundary of the existing TypeScript source validator. The subsequent approved schema migrations remain responsible for upgrading supported older contiguous histories.

## Fresh install, migration, and recovery behavior

An absent database with no envelope and no migration artifacts passes the native precondition without attempting to open a nonexistent plaintext database. This preserves the existing fresh encrypted database flow, whose empty schema is separately allowed by TypeScript. Existing plaintext databases do not receive that exception.

The TypeScript flow validates the plaintext source before requesting its key (`DatabaseEncryption.ts:279-286`) and repeats validation before marker creation/export (`:135-176`). The native check is an independent guard for callers reaching key creation outside the ordinary TypeScript call chain. Existing envelope/key recovery is not weakened: an existing envelope uses the existing-key decryption path, and a missing/corrupt/invalidated Keystore key or invalid envelope remains an error rather than triggering replacement-key generation.

The implementation does not introduce a recovery path bypassing encryption. Plaintext is not deleted by the new validator. Existing digest-bound migration verification, SQLCipher enforcement, expected-key verification, promotion, and cleanup paths were not changed by this correction.

## Tests and verification

| Command/check | Result | What it establishes |
|---|---|---|
| `npm test -- --runInBand --runTestsByPath src/core/database/__tests__/database-encryption.test.ts src/core/database/__tests__/database-service.test.ts src/privacy/__tests__/security-source-hardening.test.ts` | Final run passed: 3 suites, 31 tests. | Jest orchestration/source assertions. The database-encryption tests mock op-sqlite and NativeModules; the service tests mock the connection layer. The native source test statically checks gate ordering and required validation constructs. None executes Android SQLite or filesystem behavior. |
| `npm run typecheck` | Final run passed. | TypeScript typecheck for the existing project state. |
| `npx eslint src/privacy/__tests__/security-source-hardening.test.ts` | Passed after correcting the test regex spacing. | Lint for the modified source regression test. |
| Direct `javac -proc:none -Xlint:none` for `SanadKeystoreModule.java` with cached Android API 34, React Native 0.76.9 classes, and AndroidX annotation 1.3.0 | Passed. | Java syntax and referenced API-signature compatibility against cached artifacts only; not a Gradle/Android build or runtime test. |
| `git diff --check` | Final run passed; Git emitted existing line-ending warnings for unrelated files. | Git-visible whitespace check; it does not inspect untracked files. |

Existing TypeScript tests include cases for valid mocked plaintext, fresh zero-schema state, zero-schema rejection for existing plaintext, corrupt/truncated header-bearing input, non-contiguous history, foreign-key violations, and preservation of plaintext/artifacts on rejection (`database-encryption.test.ts:199-426`). These tests establish JS validation behavior using mocks; they do not prove actual SQLite corruption handling or native Java behavior. No Android instrumentation infrastructure was used for this source-only correction.

## Limitations and unresolved questions

**Verified:** The native method now independently validates an existing plaintext database before creating the wrapped database key. Existing-source schema cookie zero, missing required tables/history, non-contiguous or unsupported history, failed/empty integrity results, foreign-key violations, and conflicting migration artifacts fail closed. The code compiles directly against cached Android API/React Native artifacts, and the focused TypeScript suites pass.

**Not established:** There was no Gradle/Android build, Android SQLite execution, Keystore execution, SQLCipher runtime check, emulator/device test, or real filesystem fault injection. Direct `javac` cannot establish those runtime properties. Jest source checks cannot substitute for them.

**Concurrency assumption:** Validation closes the read-only SQLite handle before the key envelope is written. The check and envelope write are not one filesystem/database transaction and this method does not hold a native migration lock across the sequence. Ordinary application initialization is serialized by the existing database-service lifecycle, but concurrent direct calls or another writer/process are not ruled out as a native guarantee. This source-level TOCTOU limitation remains.

**Preservation certification:** This batch performed no Git mutation and intentionally deleted no path. The expanded status was 1,171 entries before adding this report and 1,172 after it, with no staged changes; status totals alone and the historical 1,170/529 discrepancy do not provide a complete historical path manifest, so exact preservation across those snapshots cannot be certified.

## Final disposition

**B. SOURCE CORRECTIONS PARTIALLY COMPLETE — EXPLICIT LIMITATIONS**

The requested native key-creation validation boundary is present and source-checked. The source change is not Android runtime-verified, and the residual concurrency and worktree-history limitations above remain. No B22 authorization or Android acceptance is granted.
