# SANAD B08-B - Independent Adversarial Audit

**Date:** 2026-12-15
**Agent:** GitHub Copilot - Independent Adversarial Reviewer
**Mode:** Read-only source inspection, call-site tracing, migration verification and targeted validation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
**Worktree state:** Dirty; refreshed porcelain entry count was 470. The worktree was preserved without reset, checkout, clean, stage, commit, push or fetch.

## 1. Mandatory source gate

All three mandatory sources were accessed before repository inspection:

1. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
2. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
3. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

The exact Markdown engineering blueprint was read completely in paged ranges. Both DOCX sources were extracted completely to text. The Markdown and DOCX engineering specifications are substantively consistent on the Pillar A/B persistence boundary and migration principles. Approved scope, repository audit, Academy materials, Programme II-IV and relevant B08 reports were consulted. Programme I was not reconstructed.

## 2. Migration 13 owner baseline

Owner ratification dated 2026-12-15 is recorded as prospective ratification of the exact current worktree migration 13 state. It does not establish historical commit or approval provenance.

**Exact location:** `src/core/database/AesGuardianDatabase.ts`, migration registry entry `version: 13`.

**Reported fingerprint:** `60018c66e4f40229673336846f4d4a8d47a08781b6de9ae01e6d4b1af3f54225`

**Independent result:** MATCHED.

**Independent method:** Extracted the exact migration 13 registry block from the current worktree and SHA-256 hashed the block including its braces. The result was `60018c66e4f40229673336846f4d4a8d47a08781b6de9ae01e6d4b1af3f54225`.

**Full file SHA-256:** `a05789016d0b1b396bb2516a132d0c3cab68132d4c67e56bacacf4e179e51c84`

Migration 13 SQL is:

- Add exact/approximate/unknown/legacy incident date precision.
- Add incident date start/end.
- Add exact/approximate/unknown/legacy incident time precision.
- Add incident time start/end.
- Add known/partial/unknown/unanswered circumstance certainty.

The registry order is 1-17. Migration 17 is in the normal `MIGRATIONS` loop and normal `initialize()/runInitialization()` path. No migration 1-17 content was modified during this independent audit.

## 3. Authorization-boundary findings

| # | Severity | File | Lines | Finding | Confidence |
|---|----------|------|-------|---------|------------|
| 1 | CRITICAL | src/core/database/DatabaseService.ts | 186-229, 231-290 | Public authorized-care-plan transaction exposes an arbitrary callback that can execute any SQL in the privileged transaction. | 10/10 |
| 2 | CRITICAL | src/core/database/AesGuardianDatabase.ts | 952-979 | Public SQL and compatibility methods remain able to fabricate adjacent role, incident and approval state. | 9/10 |
| 3 | HIGH | src/core/database/NativeSQLiteAdapter.ts | 30-134 | Native adapter has unrestricted execute/query/transaction SQL and a public dedicated callback with no operation confinement. | 9/10 |
| 4 | HIGH | src/core/database/AesGuardianDatabase.ts | 940-944 | The public guard disables itself for constructor name `NativeSQLiteAdapter`, creating adapter-dependent security behavior. | 9/10 |
| 5 | HIGH | src/core/database/DatabaseService.ts | 186-220 | Authorization/incident/synthetic/approval data is revalidated before BEGIN, not revalidated transaction-locally for all protected inputs. | 8/10 |
| 6 | MEDIUM | src/core/database/AesGuardianDatabase.ts | 655-674 | Migration 14 promotes every care-plan-linked incident to under_follow_up without synthetic or authorization filtering. | 8/10 |

### Finding 1 - Arbitrary callback under dedicated transaction

`transactionAuthorizedCarePlanCreation()` validates a clinician role, recorded nonsynthetic incident and approval record, then calls `transactionInternal(fn, true)`. `allowProtectedCarePlanMutation=true` permits SQL in the callback but does not restrict the callback to one care-plan insert.

The callback receives `tx.execute` and `tx.query` with arbitrary SQL. It can insert multiple care plans, update existing care plans, change incidents, insert approval records, or mutate users in the transaction.

**Concrete reproduction path:**

1. Obtain `DatabaseService.getInstance(...)`.
2. Supply one valid clinician, incident, protocol version, reviewer name, reviewer role and approval date.
3. Pass a callback that executes arbitrary SQL, including:
   - `INSERT INTO care_plans (...)`
   - `UPDATE care_plans SET creation_approval_authorized=1, approved_protocol_version=? WHERE 1=1`
   - `UPDATE nurse_incidents SET is_synthetic=0, status='recorded' WHERE 1=1`
   - `INSERT INTO protocol_approval_records (...)`

The SQL guard only recognizes text containing care-plan mutations and allows it when `allowProtectedCarePlanMutation=true`. It does not allow a caller to use an arbitrary SQL callback to escalate the caller's role? It has no domain identity in the callback and does not bind inserted rows to the validated incident/owner/clinician tuple.

**Narrow correction:** Replace the callback API with fixed transaction operations that insert exactly one approved care plan for the validated tuple, insert only its supplied milestones, and perform no arbitrary SQL. Revalidate all authorization inputs inside the transaction immediately before writes.

### Finding 2 - Adjacent public SQL bypass

`AesGuardianDatabase.execute`, `run`, `query`, `transaction`, `get` and `all` remain public.

For `DatabaseService`, protected care-plan SQL is filtered, but adjacent protected state is not:

- `protocol_approval_records` is directly writable.
- `nurse_incidents.is_synthetic/status/owner` is directly writable.
- `demo_users.role` is writable through direct SQL or public/demo-user APIs.
- `care_plans` insert statements that omit the provenance fields can still create non-authorized rows; a caller can later manipulate startup approval and use direct SQL depending on guards.

A caller can insert a fake approval row, call `verifyStartupProtocolApproval()`, mutate an incident to recorded/nonsynthetic, and call `createCarePlan()`.

`AesGuardianDatabase.execute("INSERT INTO protocol_approval_records ...")` reaches `DatabaseService.execute`, whose guard does not inspect the approval table.

**Narrow correction:** Remove public SQL APIs from application-facing database service, or restrict SQL operations to a test-only adapter behind a compile/runtime capability boundary. Protect role, approval-record, incident synthetic/status and care-plan provenance mutations with domain operations.

### Finding 3 - Native adapter parity

`NativeSQLiteAdapter` exposes unrestricted `execute`, `query` and transaction SQL. Its `transactionAuthorizedCarePlanCreation()` revalidates its inputs but then returns `this.transaction(fn)`, supplying an arbitrary callback to direct SQL.

The native adapter is used heavily by file-backed tests and can be imported directly by any code that reaches the file. It is not exported from `core/database/index.ts`, but it is not a production service exposed by the app singleton. This remains a serious test/development capability and the same logic must not be presented as a production boundary.

### Finding 4 - Adapter-name guard

`AesGuardianDatabase.assertPublicCarePlanMutationAllowed()` returns immediately when `this.db.constructor?.name === 'NativeSQLiteAdapter'`. Thus a native-adapter instance has no public `AesGuardianDatabase` care-plan guard at all.

This is an explicit adapter-dependent bypass, not a robust policy.

### Finding 5 - Check/use race

`transactionAuthorizedCarePlanCreation()` validates clinician, incident and approval before `transactionInternal()` begins. The callback then rechecks incident status/synthetic state inside the transaction, but:

- It does not revalidate clinician role in the transaction.
- It does not revalidate approval record inside the transaction.
- It does not revalidate startup activation in the callback.
- It does not verify the validated tuple remains unchanged after the callback transaction begins.

`AesGuardianDatabase.createCarePlan()` also performs approval/startup checks outside the dedicated transaction. Concurrent changes to `protocol_approval_records`, `demo_users.role`, or incident state can occur between the preliminary checks and transaction BEGIN.

SQLite serializes writes but the method has no same-transaction validation of every authorization input.

**Narrow correction:** Open and validate every relevant authorization input in the transaction immediately before fixed care-plan writes.

### Finding 6 - Migration 14 synthetic/historical promotion

Migration 14 executes:

```sql
UPDATE nurse_incidents
SET personal_lifecycle = 'under_follow_up'
WHERE id IN (SELECT incident_id FROM care_plans)
  AND personal_lifecycle = 'recorded'
```

It does not filter by:

- `care_plans.is_synthetic`
- `nurse_incidents.is_synthetic`
- `creation_approval_authorized`
- migration 17 provenance
- an exact approved protocol

If a synthetic incident or unauthorized historical care plan existed by migration 14, its personal lifecycle is promoted to `under_follow_up`. Migration 17 later sanitizes some care-plan projections, but it does not reverse this migration 14 personal lifecycle update.

The existing migration 14 test suite does not assert synthetic care-plan exclusion during migration 14 backfill.

## 4. Transaction privilege lifetime analysis

Verified:

- The privilege is a boolean passed into `transactionInternal()` and is not stored in a database/global property.
- There is no privilege reuse after `COMMIT` or `ROLLBACK`.
- `finally` sets the transaction context `completed=true`.
- Public `transaction()` uses `allowProtectedCarePlanMutation=false`.
- Ordinary nested transactions do not inherit the `allowProtectedCarePlanMutation=true` closure.
- Concurrent calls each receive their own transaction callback and boolean closure.

Not verified sufficient:

- Callback can execute arbitrary SQL for the transaction lifetime.
- The dedicated method is publicly callable.
- Validation is split across separate operations and not single transaction-local approval/role validation.
- Native adapter dedicated method also supplies arbitrary SQL.

## 5. Synthetic incident isolation

Verified normal application paths:

- `createCarePlan()` rejects `nurse_incidents.is_synthetic=1` in the dedicated callback.
- `isCurrentApprovedCarePlan()` joins `nurse_incidents` and excludes synthetic attached incidents.
- Nurse care-plan detail/list and clinician care-plan detail/list/export use `sanitizeHistoricalCarePlanProjection()`.
- Clinician unassigned queue excludes `ni.is_synthetic=1`.
- Reminder refresh joins care plans and excludes synthetic incident ids.
- Nurse P24 and clinician P24 target queries join incidents and exclude synthetic incidents.
- Detached plans remain valid if `incident_id IS NULL`.

Potential alternate bypass:

Direct SQL can create or alter synthetic and care-plan rows. Public role/incident/approval SQL is outside the synthetic isolation invariant. A caller can insert a synthetic incident, alter it to nonsynthetic, or directly create an authorized-looking care plan through the public dedicated callback or native adapter.

No stale projection cache was found. UI projections are reconstructed from database reads and are not retaining a separate authorized cache.

PDF/export:

- Nurse export uses `getNurseIncidentExportSnapshot()`.
- Clinician export uses `getClinicianIncidentExportSnapshot()`.
- Both use `sanitizeHistoricalCarePlanProjection()` before the PDF receives care-plan data.
- A synthetic incident exported directly is not explicitly rejected in `getClinicianIncidentExportSnapshot()`/`getNurseIncidentExportSnapshot()` if the incident status is recorded. It can be exported even when attached guidance is sanitized. This is a synthetic incident isolation issue for direct export: synthetic incidents are excluded from the clinician queue and care-plan activation, but the export snapshot methods do not independently reject `nurse_incidents.is_synthetic=1`.

Narrow correction: Add an explicit synthetic/authorized incident predicate to export snapshot methods and P24/clinical projections, even though existing care-plan sanitation reduces the immediate guidance risk.

## 6. Migration and historical persistence

### Migration 14

Real file-backed test setup creates and upgrades from migration 13. However, the migration 14 suite does not test:

- Synthetic incident promotion.
- Unauthorized care-plan-linked incident promotion.
- Historical care-plan backfill with later approval.

The migration SQL itself promotes linked incidents regardless of synthetic/authorization state.

### Migration 15

Migration 15 rebuild is real SQLite-backed in `migration15-file-backed.test.ts`. The test verifies migration rollback 15 and 16, care-plan detachment/deletion behavior, reminder and handoff cleanup, repeated reopen and foreign-key integrity.

### Migration 17

`migration17-file-backed.test.ts` uses `mkdtempSync`, `NativeSQLiteAdapter(databasePath)`, real SQLite files and close/reopen operations. It verifies:

- Historical plans receive no provenance and `creation_approval_authorized=0`.
- Later approval record insertion does not promote historical plans.
- New valid plans receive exact provenance.
- Repeated initialization does not retrofit historical plans.
- Migration 17 rollback and foreign-key checks.

This is substantive file-backed evidence.

### Foreign keys and rollbacks

Migration 15/16/17 rollback tests use real SQLite and injected invalid SQL.

Foreign-key checks are asserted in migration 15/17 tests.

Repeated initialization and close/reopen are asserted.

Migration 14 historical promotion remains the only identified historical-state issue.

## 7. Test evidence

### Required targeted tests

Command executed:

```powershell
npm test -- --runInBand src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration17-file-backed.test.ts src/core/database/__tests__/protocol-startup-approval.test.ts
```

Results:

- 4 suites passed.
- 24 tests passed.
- 0 failures.
- Duration: 11.638 seconds.

### Typecheck

Command executed:

```powershell
npm run typecheck
```

Result: passed, exit 0.

### Lint

Command executed:

```powershell
npm run lint -- --format stylish
```

Result: 0 errors, 331 warnings.

No Gradle, APK, emulator, dependency installation or device command was executed.

## 8. Whether previous Copilot reports are substantiated

**Migration 13:** substantiated. The block fingerprint matches exactly.

**Synthetic incident normal-path protections:** substantially substantiated.

**Dedicated authorized transaction:** not substantiated as a reliable authorization boundary. It revalidates inputs but grants the callback arbitrary SQL and is publicly callable.

**Native adapter parity:** not substantiated. Native has direct SQL and the test adapter bypasses the public guard.

**Historical migration 14:** not previously reported as a defect and not fully covered by the tests.

**Public SQL adjacency:** not fully closed. The production service guard is text/field-specific and does not make adjacent role/approval/incident mutations impossible.

## 9. Confirmed facts

- Migration 13 fingerprint matches.
- Migration registry is ordered 1-17.
- Migration 17 is reached by normal initialization.
- Migration 14-17 file-backed tests use genuine SQLite file adapters where claimed.
- Historical migration 17 plans remain unauthorized unless a newly created plan is authorized.
- Four targeted suites pass 24/24.
- Typecheck passes.
- Lint is 0 errors and 331 warnings.

## 10. Assumptions and residual limitations

- The app prototype does not demonstrate a real untrusted remote caller. The strongest bypass is a caller able to execute JavaScript/application database code or import/exported database services.
- No Android runtime or end-to-end device verification was performed.
- Direct SQLite ownership of test adapters is not an app-surface claim unless an application caller imports `NativeSQLiteAdapter` directly.
- Historical clinical approval governance remains external.

## 11. Every defect requiring correction

1. **Constrain the authorized transaction callback**: fixed insert operations only.
2. **Remove or capability-restrict public SQL mutation APIs**: block role/incident/approval mutations outside domain methods.
3. **Eliminate adapter-name guard bypass** and apply one policy to production and native adapters.
4. **Revalidate role, incident and approval inside the transaction** before fixed writes.
5. **Filter synthetic/historical records explicitly in migration 14 and export snapshots**.
6. **Add direct SQL, synthetic export, migration14 synthetic, and cross-concurrent transaction tests**.

## 12. Final disposition

**NOT ACCEPTED — CORRECTIONS REQUIRED**

The migration 13 fingerprint and normal synthetic care-plan protections are substantiated, and the targeted tests pass, but the dedicated authorized-care-plan callback is not constrained to care-plan creation. It accepts arbitrary SQL with a privileged callback context, and public SQL/domain state remains mutable outside the central approval pathway. Migration 14 can also retroactively promote synthetic or unauthorized care-plan-linked personal lifecycle state.

These are material authorization and lifecycle defects. No code was modified. B08-C remains unauthorized.
