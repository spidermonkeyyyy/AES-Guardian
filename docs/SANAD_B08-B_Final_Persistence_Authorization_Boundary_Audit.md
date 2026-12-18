# SANAD B08-B - Final Persistence and Authorization Boundary Audit

**Date:** 2026-12-15
**Agent:** GitHub Copilot
**Mode:** Source inspection, call-site tracing, targeted verification and documentation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
**Worktree status:** Dirty. `git status --porcelain=v1` reports 465 entries: mixed modified and deleted source/assets/build outputs plus many untracked report, skill, native-module and Android resource entries. `git diff --cached --stat` was empty, so no staged changes were detected. The repository was not reset, cleaned, checked out or otherwise changed by this audit.

## 1. Mandatory documents consulted

All three mandatory sources were accessed before repository-code inspection:

1. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
2. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
3. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

The Markdown blueprint was reviewed in complete 1000-line paged ranges. The Academy and engineering DOCX files were completely extracted to text in the session workspace for complete textual review. Relevant approved scope, decision, evidence and validation material was consulted, together with Programme II-IV and repository/implementation reports in `docs/`, including the existing B08-B reports. Programme I was not reconstructed.

### Markdown/DOCX substantive comparison

No substantive contradiction was found between the Markdown and DOCX engineering blueprints in the inspected P4 Pillar A/B, B08 persistence, decision and test sections. The DOCX restates the Markdown's B08 scope and exclusions and both preserve the same local-only, no-prohibited-field, atomic-migration and fail-closed concepts. Differences found are presentation/formatting differences (Markdown paragraph and table layout versus DOCX table extraction), not approved-owner requirement differences.

## 2. Exact files and pathways inspected

- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/types.ts`
- `src/core/database/DatabaseService.ts`
- `src/core/database/NativeSQLiteAdapter.ts`
- `src/core/domain/pillarA.ts`
- `src/core/domain/pillarB.ts`
- `src/core/domain/handoff.ts`
- `src/core/domain/serialization.ts`
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
- `src/features/aes-guardian/incident-summary-pdf.ts`
- `src/features/aes-guardian/care-plan-follow-up.ts`
- `src/features/aes-guardian/care-follow-up-reminders.ts`
- `src/features/aes-guardian/clinician-dashboard.ts`
- `src/core/database/__tests__/migration14-personal-exposure-record.test.ts`
- `src/core/database/__tests__/migration15-file-backed.test.ts`
- `src/core/database/__tests__/migration17-file-backed.test.ts`
- `src/core/database/__tests__/protocol-startup-approval.test.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`
- `src/features/aes-guardian/__tests__/incident-summary-pdf.test.ts`
- Existing `docs/SANAD_B08-B_*.md` reports

## 3. Requirement-by-requirement audit matrix

| Area | Requirement | Result | Evidence |
|---|---|---|---|
| A | Personal lifecycle supports only draft, recorded, under_follow_up, closed | COMPLIANT | Migration 14 check constraint in `AesGuardianDatabase.ts:634-675`; transition allowlist in `AesGuardianDatabase.ts:1655-1728`; domain lifecycle in `src/core/domain/pillarA.ts:1-6, 67-77` |
| A | Partial updates preserve lifecycle | COMPLIANT | `updateNurseIncident()` updates allowed fields and only moves draft to recorded when status becomes recorded; lifecycle is otherwise not overwritten (`AesGuardianDatabase.ts:1569-1653`) |
| A | One-way lifecycle transitions | COMPLIANT | Explicit draft→recorded, recorded→under_follow_up/closed, under_follow_up→closed transition map (`AesGuardianDatabase.ts:1688-1728`) |
| A | Existing-record migration behavior | COMPLIANT, UNRELATED-PATH CONSIDERATION | Migration 14 migrates legacy recorded records to `recorded`, other records to `draft`, and care-plan-linked recorded records to `under_follow_up`; synthetic/historical safeguards remain separate |
| A | No institutional declaration/HRCNAM fields leak into personal record | COMPLIANT | Personal incident fields are separate from institutional declaration tables/workflows; source-patient reference is explicitly rejected |
| A | No source-patient identity collected | COMPLIANT | `source_context_ref` is rejected unless an approved opaque token is introduced (`AesGuardianDatabase.ts:1374-1376`); no source-patient name/identity field exists in the personal draft |
| A | No T0/T1 persistence | COMPLIANT | No T0/T1 fields or columns were found in `nurse_incidents` or migration 14-17 |
| A | No auto-expiry | COMPLIANT | No expiry timestamp or scheduled expiry transaction was found in the personal lifecycle implementation |
| A | Hard deletion is confirmed and preserves independent care plans | COMPLIANT | `deletePersonalExposureRecord()` requires confirmation and ownership, deletes only incident-linked reminders/handoff, detaches care plans with `incident_id = NULL`, and deletes the incident in one transaction (`AesGuardianDatabase.ts:1739-1787`) |
| A | Milestones and independent care plans survive incident deletion | COMPLIANT | Deletion leaves care-plan rows and milestones; file-backed test verifies this and repeated deletion is idempotent |
| B | Handoff exact allowlist | COMPLIANT | Contract allows only confirmation, exposure type, exact/approximate date and body-fluid category (`src/core/domain/handoff.ts:1-127`) |
| B | Handoff requires user confirmation and decline is possible | COMPLIANT | Database method rejects `false`; UI presents Accept/Decline and only Accept calls the method (`NurseJourneyScreens.tsx:698-713`) |
| B | No PEP/free text/source identity in handoff | COMPLIANT | Projection selects and persists only exposure type/date/body fluid plus required owner/incident/confirmation metadata |
| B | Handoff persisted allowlist cannot expand through serializer | COMPLIANT | Serializer validates/whitelists keys and rejects extra fields (`handoff.ts:94-129`) |
| C | Clinician guidance cannot bypass approval | COMPLIANT | Startup verification and creation checks require active startup state plus exact approval-record provenance |
| C | Synthetic/historical plans are not active guidance | COMPLIANT | `isCurrentApprovedCarePlan()` excludes `is_synthetic=1`, mismatched version, missing provenance and unauthorized snapshots; projections sanitize historical plans |
| C | Historical plans cannot acquire authorization retroactively | COMPLIANT | Migration 17 adds default `creation_approval_authorized=0`; historical rows are not updated to authorized values |
| C | User reminders remain distinct | COMPLIANT | Reminders derive and persist read state/user owner separately from clinician milestone/plan origin; direct milestones have `updated_by_role/user_id` provenance |
| C | Clinician-derived content is transient and not newly persisted | COMPLIANT | `requireTransientClinicalCareContent()` blocks all covered update methods; private-note update is an intentional throwing compatibility method |
| D | Only authorized creation can write `creation_approval_authorized=1` | COMPLIANT WITH GAP | `createCarePlan()` is the sole application insertion that sets the flag, after clinician role, startup verification and exact approval-record lookup |
| D | Update paths cannot retrofit authorization | COMPLIANT WITH GAP | No application update writes provenance or authorization fields, and guarded update methods are transient-only |
| D | Direct SQL bypass absent | DEFECT | `AesGuardianDatabase.execute/run/query/transaction/get/all` are public raw database APIs (`AesGuardianDatabase.ts:944-984`). Any caller can issue direct SQL and set `creation_approval_authorized=1` or insert authorized-looking care-plan data without `createCarePlan()` checks |
| D | Version equality insufficient by itself | COMPLIANT | `isCurrentApprovedCarePlan()` also requires synthetic=0, creation authorization=1, exact reviewer/provenance fields and valid approval date |
| E | Nurse/clinician projections sanitize historical plans | COMPLIANT | Nurse and clinician list/detail/export projections call `sanitizeHistoricalCarePlanProjection()` and remove guidance fields (`AesGuardianDatabase.ts:2120-2289`) |
| E | Reminders/notification targets exclude synthetic and unapproved plans | COMPLIANT | Nurse/clinician reminder target queries require `is_synthetic=0`, exact active version, authorization=1 and complete provenance (`AesGuardianDatabase.ts:2589-2675`) |
| E | PDF/export historical projection is sanitized | COMPLIANT | Export snapshots consume the same sanitized care-plan projections; PDF only serializes projected fields |
| E | Historical detail and queue projection cannot present approved guidance | COMPLIANT | Queue/detail sanitization replaces historical versions/referent/status/milestones and private clinician notes |
| F | Read/unread reminder deletion | COMPLIANT | Deletion removes owner-matching reminders for the incident-linked plan before detaching plan |
| F | Care-plan incident relationship | COMPLIANT | Deletion sets `incident_id=NULL` in the care plan, preserving the independent care-plan record |
| F | Milestones and independent plans survive | COMPLIANT | Deletion transaction leaves milestones and detached/independent care plans intact |
| F | Repeated deletion behavior | COMPLIANT | Missing incident path removes residual handoff and returns without error |
| F | Transaction/rollback behavior | COMPLIANT | Deletion uses one database transaction; migration rebuilds use migration transactions |
| G | Migrations 1-13 frozen | DEFECT / UNRESOLVED | HEAD contains migration registry versions 1-12 only. The worktree registry contains version 13 plus versions 14-17. Migration 13 is therefore worktree-only relative to HEAD and cannot be certified as frozen |
| G | Migrations 14-17 append-only | COMPLIANT WITH MIGRATION-13 NOTE | Worktree registry appends 14-17 after existing 1-12/13; no separate migration files are present. The current line of append-only implementation is relative to the dirty worktree and cannot be compared against a clean baseline |
| G | Migration 17 registration/normal initialization | COMPLIANT | Version 17 is in `MIGRATIONS` and run by `initialize()/runInitialization()` |
| G | Repeated initialization safe | COMPLIANT | `initialize()` memoizes initialization and reruns migrations only where `version > currentVersion`; migration 17 file-backed tests initialize repeatedly |
| G | Existing data preserved | COMPLIANT | Migration 17 `ALTER TABLE` with default0 and file-backed tests preserve historical/provenance rows |
| G | Migration failure atomic | COMPLIANT | Migration SQL and schema-version insert run inside one transaction; migration 15/16/17 rollback tests pass in the file-backed suite |
| G | Foreign-key integrity | COMPLIANT | Migration 15 rebuild preserves/copies rows and FK check tests show no violations |
| H | Direct tests | COMPLIANT WITH GAPS | Four targeted suites executed; 22 tests pass, covering lifecycle, handoff, deletion, migration rollback/idempotency, startup approval and creation provenance |

## 4. Confirmed compliant behavior

- Pillar A lifecycle and partial-update behavior consistently preserve the personal lifecycle.
- Handoff confirmation and whitelisting are enforced at domain and SQLite projection boundaries.
- Existing personal/historical care plans receive `creation_approval_authorized=0` under migration 17.
- Startup verification fails closed and historical/synthetic/different-version plans are sanitized or excluded.
- Care-plan incident deletion preserves independent care plans and milestones while removing read/unread reminders for the deleted incident relationship.
- Migration 15 and migration 16/17 rollback/idempotency behavior is covered with file-backed SQLite databases.
- No source-patient identity, T0/T1, institutional submission/approval/HR/CNAM workflow or personal auto-expiry was found in the personal SQLite pathway.

## 5. Defects, bypasses and inconsistencies

### Defect 1 - Public raw-SQL bypass

**Severity: Material authorization gap**

`AesGuardianDatabase` exposes `run`, `execute`, `query`, `transaction`, `get` and `all` as public compatibility/utility methods. Because care-plan provenance columns have no database constraint requiring an authorized approval row, an application or compatibility caller can directly insert or update a care plan with `creation_approval_authorized=1` and matching approved-looking fields. The file-backed tests themselves use direct SQL, but direct SQL bypasses the role, startup, approval-record and target-incident checks in `createCarePlan()`.

### Defect 2 - Synthetic incident can create an authorized-looking care plan

`createCarePlan()` requires the target incident to be recorded but does not reject `nurse_incidents.is_synthetic=1`. It inserts `is_synthetic=0` by default for the new care plan and writes authorized provenance if startup approval is valid. `isCurrentApprovedCarePlan()` then excludes only a care plan marked synthetic, not a care plan attached to a synthetic incident. This can make synthetic incident-derived guidance appear current unless every synthetic plan is separately marked by a direct caller.

**Test gap:** No direct test verifies that a synthetic recorded incident cannot create or activate a care plan.

### Defect 3 - Migration 13 is worktree-only relative to HEAD

HEAD registry has versions 1-12. The dirty worktree registry has versions 1-17, adding migration 13 and 14-17. This audit cannot certify migrations 1-13 frozen because migration 13 is not present in HEAD. If migration 13 is an approved pre-existing user change, it is outside the unmodified freeze baseline; if not, it is an implementation defect. It should be reconciled with the batch owner before independent review.

### Defect 4 - Complete clinical care-plan update behavior is intentionally blocked

`updateConsultationStatus`, J0, J15 and milestone updates all call `requireTransientClinicalCareContent()`, which throws, and `updateClinicianPrivateNote()` also throws. This prevents unapproved clinician guidance persistence but means clinician care-plan updates are not implemented in this database API. This is not a data-bypass defect, but it is a material functional limitation.

## 6. Test evidence and exact commands

The following targeted, non-destructive test command was executed:

```powershell
npm test -- --runInBand src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration17-file-backed.test.ts src/core/database/__tests__/protocol-startup-approval.test.ts
```

Result:

- 4 test suites passed
- 22 tests passed
- 0 failures
- Duration: 9.99 seconds

The following read-only lint command was executed:

```powershell
npm run lint -- --format stylish
```

Result:

- 0 ESLint errors
- 331 ESLint warnings

No Gradle, APK, emulator, dependency installation or device command was run.

## 7. Test coverage gaps

- File-backed: migration 14-17, migration rollback/idempotency and personal lifecycle/handoff/deletion/provenance behavior have direct file-backed coverage.
- In-memory: existing nurse, clinician and screen suites use Jest adapters or mocks; some care-plan and screen tests are indirect.
- Directly covered: partial updates, lifecycle transitions, handoff confirmation/decline at the database contract, repeated deletion, migration 15/16/17 rollback, historical/synthetic/different-version projection exclusion and exact provenance creation.
- Indirectly covered: PDF/export, some nurse/clinician projections and UI routing rely on database snapshots and disambiguation tests.
- Untested bypass scenarios:
  - Direct `execute/transaction` insertion of authorized care-plan provenance.
  - Creation of an authorized plan from a synthetic incident.
  - An application update that changes `approved_protocol_version` or `creation_approval_authorized` outside `createCarePlan()`.
  - Migration 13 freeze and migration 1-13 historical-upgrade matrix.
  - Supported migration rollback at every 14-17 step in combination, not only 15/16/17 as separate injected failures.
  - Clinical update paths under a real live UI, rather than the intentionally throwing database methods.

## 8. Lint-warning classification

The lint scan reports 331 warnings and 0 errors.

- **Modified-file warnings:** `AesGuardianDatabase.ts` has warnings including unused compatibility imports/constants and unused private-note parameters; `ClinicianCarePlanScreens.tsx` has an unused `setProtocolActive` state setter. These are in B08-B-related or closely related modified files.
- **Potentially introduced by B08-B:** warnings for the migration compatibility `(this as any).MIGRATIONS` line and the deliberately throwing `updateClinicianPrivateNote` parameters are the clearest B08-B-related candidates. No warning was produced at migration 14-17 SQL or provenance lines.
- **Pre-existing versus introduced:** Cannot be certified without a lint run against the clean HEAD baseline. The user explicitly preserved a dirty worktree, so no checkout or baseline worktree was created.
- **Unrelated:** The majority of warnings are elsewhere in existing application code/tests and are unrelated to B08-B.
- **Modified-file scope:** The dirty worktree contains many unrelated modified/deleted files, so warning location alone does not prove warning provenance.

## 9. Remaining dependencies and clinical-governance limitations

- Real clinical protocol approval, reviewer identities, reviewer roles and approval dates remain external governance dependencies; synthetic values in tests are not clinical approval.
- The implementation is a prototype/offline PFE database and does not claim regulatory or clinical acceptance.
- Clinician-derived guidance must remain within approved provenance and publication controls.
- Historical, synthetic and mismatched-protocol records remain excluded from active projections.
- Independent human/clinical review is still required.
- The migration13 freeze discrepancy and raw-SQL authorization boundary must be corrected or explicitly dispositioned before independent review.

## 10. Verified facts, interpretations and unresolved assumptions

**Verified facts**

- Live branch is `migration/aes-guardian`; HEAD is `6613859de9978f0de6ad048cfd758fcd26a70a35`.
- Worktree is dirty with 465 porcelain entries and no staged diff.
- The 22 targeted tests passed.
- Lint reports 331 warnings and 0 errors.
- Migration registry in HEAD stops at 12; worktree registry includes 13-17.
- Public raw-SQL methods exist and synthetic incident care-plan creation is unguarded.

**Interpretations**

- Migration 13 worktree-only status may represent an existing user change rather than an implementation defect by B08-B, but it prevents certification of the 1-13 freeze.
- The raw-SQL API is likely a test/compatibility surface rather than an intentional production UI feature, but because it is public, it is an authorization-bypass risk.

**Unverified assumptions**

- Whether any production caller outside `src/` uses `AesGuardianDatabase.execute/run/transaction`.
- Whether migration 13 is owner-approved and historically frozen outside this worktree.
- Whether synthetic incidents are reachable from production UI or only demo seeding/direct fixtures.

**Unresolved defects**

- Raw-SQL authorization boundary.
- Synthetic incident-to-care-plan authorization gap.
- Migration 13 freeze discrepancy.

**Recommendations**

1. Restrict or remove public raw-SQL mutation APIs from production database services, or add a high-level authorization gate that cannot be bypassed.
2. Add `nurse_incidents.is_synthetic=0` to `createCarePlan()` target checks and test synthetic-incident rejection.
3. Reconcile migration 13 against the approved owner baseline and confirm migrations 1-13 are unchanged.

## 11. Explicit final disposition

**NOT READY - CORRECTIONS REQUIRED**

Known implementation blockers/material evidence gaps remain: public raw-SQL authorization bypass, synthetic incident care-plan activation risk, and migration 13 worktree-only/freeze discrepancy. The tested B08-B persistence and projection behavior is substantial and internally consistent, but independent review should not proceed until these gaps are corrected or formally dispositioned by the owner.

**Next recommended action:** Correct or formally scope the three unresolved defects above, rerun the targeted 22-test set and migration/freeze checks, then repeat this audit. B08-C remains unauthorized.
