# SANAD B08-B - Authorization Bypass and Synthetic Incident Corrections

**Date:** 2026-12-15
**Agent:** GitHub Copilot
**Mode:** Inspect, root-cause correction, targeted file-backed tests and documentation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
**Worktree status:** Dirty. Final refresh reported 466 porcelain entries, compared with 465 before the continuation; the additional entry is the new/changed correction test/report surface plus the continued existing dirty worktree. No reset, clean, checkout, stash, fetch, stage, commit or push was performed.

## 1. Mandatory sources consulted

The complete mandatory source gate was re-read before repository-code correction:

1. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
2. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
3. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

Both DOCX files were textually extracted completely. The Markdown and DOCX engineering blueprints remain substantively consistent on B08 persistence, Pillar A/B boundaries and migration principles. Existing B08-B reports, the approved scope/decision/evidence material in `docs/`, Academy materials and Programme II-IV were consulted. Programme I was not reconstructed.

## 2. Findings, root causes and corrections

### Finding A - Public raw-SQL care-plan authorization bypass

**Root cause**

`AesGuardianDatabase` exposed `run`, `execute`, `query`, `transaction`, `get` and `all`, and `DatabaseService` exposed its own direct execute/query/transaction primitives. The care-plan authorization fields were not restricted to an application service boundary in the code.

**Correction**

- Added `AesGuardianDatabase.assertPublicCarePlanMutationAllowed()` to block direct `INSERT`, `UPDATE` or `REPLACE` care-plan mutations reached through public wrappers.
- Wrapped public `transaction()` callbacks so direct transaction SQL is subject to the same care-plan mutation guard.
- Added the same guard to `DatabaseService.execute()`, `DatabaseService.query()`, transaction execute/query operations and direct singleton service primitives.
- Introduced narrow trusted contexts for:
  - `authorized-create`: the centralized `createCarePlan()` transaction.
  - `migration`: migration registry transactions, including migration 15 care-plan table reconstruction.
- Ordinary direct SQL has no trusted context and cannot insert care plans or mutate authorization/provenance/version/synthetic fields.
- Migration and database initialization remain allowed under explicit migration context.
- The test/native adapter remains testable without weakening the production `DatabaseService` boundary.

**Limitation**

This is a process-level application boundary guard, not a database trigger or a separate privileged SQL role. A caller with unrestricted direct access to a native SQLite connection can still use the test/native adapter or the SQLite engine outside the application API. That capability is not a normal application pathway, but it cannot be described as cryptographic or OS-level non-bypassable enforcement.

### Finding B - Synthetic incident care-plan authorization

**Root cause**

`createCarePlan()` checked only recorded status and owner. It did not reject `nurse_incidents.is_synthetic=1`. Active-plan validation checked only the care-plan `is_synthetic` flag, so a synthetic incident attached to a nonsynthetic plan could appear authorized.

**Correction**

- `createCarePlan()` now selects `is_synthetic` in the same transaction used for care-plan creation and rejects synthetic incidents.
- Active-plan validation joins `nurse_incidents` and rejects plans whose attached incident is synthetic.
- Detached plans (`incident_id IS NULL`) remain allowed when the rest of their creation provenance is valid.
- Synthetic incidents are excluded from the clinician unassigned incident queue.
- Reminder refresh joins the incident and excludes synthetic-attached plans.
- Nurse and clinician P24 reminder target queries join the incident and exclude synthetic-attached plans.

### Finding C - Migration 13 baseline reconciliation

**Evidence**

- HEAD registry contains migrations 1-12 only.
- The dirty worktree registry contains migration 13 and migrations 14-17.
- Migration 13 SQL adds:
  - `incident_date_precision`
  - `incident_date_start`
  - `incident_date_end`
  - `incident_time_precision`
  - `incident_time_start`
  - `incident_time_end`
  - `circumstances_certainty`
- Migration 13 is an exact append-only addition in the worktree and precedes migration 14.
- Migration 14-17 are also worktree-only relative to HEAD; migrations 14-17 have dedicated file-backed tests and existing reports.
- Repository history contains no matching migration-13 commit or approved-batch commit establishing migration 13 ownership.
- Existing B08-B reports do not establish that migration 13 was owner-approved.

**Disposition**

**UNRESOLVED — OWNER DECISION REQUIRED**

The migration is consistent in SQL and append-only in sequence, but the evidence is insufficient to establish that it was an approved pre-existing change. No migration file was modified, and no migration was renumbered, reverted or deleted.

## 3. Complete raw-SQL caller inventory

| Category | Caller / path | Mutation risk |
|---|---|---|
| Production application | `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx:300` calls `createCarePlan()` | Legitimate centralized authorized creation only |
| Production application | Nurse/clinician detail, PDF/export, list and reminder UI call read methods | Read-only; no direct care-plan write |
| Database initialization | `AesGuardianDatabase.runInitialization()` calls `this.db.transaction()` for migrations | Explicit migration trusted context |
| Migration 15 | Migration rebuild executes care-plan copy SQL | Explicit migration context; no provenance authorization addition |
| Migration 17 | `ALTER TABLE care_plans` adds default-zero provenance columns | No direct authorized insert |
| Demo/development | `AesGuardianDatabase` demo scenario/reset uses `tx.execute()` | Deletes/resets demo data; not an authorization pathway |
| Test-only | File-backed and Jest suites use `NativeSQLiteAdapter` and public `AesGuardianDatabase.execute/query/transaction` | Test fixtures remain available; no production `DatabaseService` exposure |
| Compatibility | `AesGuardianDatabase.run`, `execute`, `query`, `get`, `all` | Guarded for direct care-plan mutations in production |
| Underlying service | `DatabaseService.execute/query/transaction` | Added care-plan mutation guard at the production service boundary |
| Unused | No application import of `AesGuardianDatabase.execute` for care-plan writes was found outside tests and initialization/internal database methods | No normal production bypass found |

Direct care-plan SQL writes found in tests are fixture/setup or historical/synthetic projection tests. The only application direct care-plan writes in source are internal `AesGuardianDatabase` methods and migration SQL.

## 4. Exact files changed

- `src/core/database/AesGuardianDatabase.ts`
  - Added public care-plan mutation guard.
  - Added migration trusted transaction context.
  - Added authorized-care-plan-create trusted transaction context.
  - Added synthetic incident check inside care-plan creation transaction.
  - Added synthetic incident join to active-plan validation.
  - Excluded synthetic incidents from the clinician unassigned queue.
  - Excluded synthetic-attached plans from reminder refresh and P24 nurse/clinician targets.
- `src/core/database/DatabaseService.ts`
  - Added production direct-SQL care-plan mutation guards to execute/query/transaction primitives.
  - Added narrow authorized-create/migration context handling.
- `src/core/database/__tests__/protocol-startup-approval.test.ts`
  - Added synthetic incident rejection coverage.
  - Added synthetic-attached direct-provenance exclusion coverage.
  - Added detached care-plan consistency coverage.
  - Added repeated-initialization stability coverage.
  - Added public raw care-plan mutation regression coverage.

No migration 1-16 or 17 SQL was changed.

## 5. Synthetic incident enforcement points

1. `createCarePlan()` performs a transaction-local `nurse_incidents` lookup and rejects `is_synthetic=1`.
2. `isCurrentApprovedCarePlan()` joins the attached incident and requires it to be nonsynthetic or detached.
3. Nurse/clinician projections use `isCurrentApprovedCarePlan()` and sanitize synthetic-attached plans.
4. Clinician unassigned queue excludes synthetic incidents.
5. Reminder refresh and P24 notification targets require no synthetic attached incident.

Detached plans remain valid for active validation when `incident_id IS NULL`, preserving the independent-record rule.

## 6. Tests added and exact commands/results

### Added/updated regression coverage

- Recorded nonsynthetic incident with valid approval remains creatable.
- Recorded synthetic incident with valid approval is rejected.
- Care plan attached to a synthetic incident is excluded after direct provenance manipulation.
- Synthetic-attached plans are excluded from nurse and clinician P24 reminder targets.
- Detached plan behavior remains active where all approved provenance is present.
- Repeated initialization leaves synthetic-attached plans excluded and detached plans unchanged.
- Public `execute()`/`run()` mutation of care-plan authorization fields is rejected by a production-shaped database instance.

### Required targeted command

```powershell
npm test -- --runInBand src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration17-file-backed.test.ts src/core/database/__tests__/protocol-startup-approval.test.ts
```

Final result:

- 4 test suites passed
- 24 tests passed
- 0 test failures
- Duration: 15.758 seconds

### Typecheck

```powershell
npm run typecheck
```

Result: passed (`tsc --noEmit`, exit 0).

### Lint

```powershell
npm run lint -- --format stylish
```

Result: 0 errors and 331 warnings.

The 331-warning baseline is unchanged from the prior B08-B measurement. No warning-only failure was introduced. Warning provenance cannot be cleanly classified because the worktree remains dirty and no clean-HEAD lint baseline was available.

No Gradle, APK, emulator, device or dependency-install command was executed.

## 7. Remaining limitations and risks

- Migration 13 ownership/approval remains unresolved.
- Raw-SQL enforcement is application/process-boundary enforcement, not an SQLite privilege or trigger boundary.
- Direct access to an SQLite-native/test adapter outside the app could still manipulate data, which is a test/development capability rather than a normal production UI path.
- The 331 lint warnings require a clean baseline comparison for exact introduced/pre-existing attribution.
- Synthetic incident and direct-provenance tests use synthetic fixtures only.
- Real clinical approval governance remains external and no clinical acceptance is claimed.

## 8. Final facts, interpretations and assumptions

**Facts**

- Live branch is `migration/aes-guardian`.
- Actual HEAD is `6613859de9978f0de6ad048cfd758fcd26a70a35`.
- The targeted suites pass 24/24.
- Typecheck passes.
- Lint remains 331 warnings and 0 errors.
- Migration 13 exists only in the dirty worktree registry and has no matching repository-history or report evidence found.

**Interpretation**

- The normal application and singleton database pathways are now centralized for care-plan authorization mutations.
- Migration 13 appears technically compatible with the append-only sequence but may require owner confirmation.

**Assumption**

- No production caller holds a lower-level SQLite adapter and bypasses `AesGuardianDatabase`/`DatabaseService` outside the audited source.

**Unresolved**

- Migration 13 ownership and approval.

## 9. Final batch disposition

**INCONCLUSIVE — OWNER DECISION REQUIRED**

The two implementation defects have been corrected and validated, but migration 13 is not reconciled by repository or approved-owner evidence. Because the task explicitly prohibits declaring independent readiness while migration 13 remains unresolved, B08-B remains blocked on owner baseline disposition.

**Recommended next action:** Obtain an approved owner decision confirming migration 13 as an existing approved change, or formally record that it is unauthorized. Do not modify or renumber migration 13. Do not authorize B08-C.
