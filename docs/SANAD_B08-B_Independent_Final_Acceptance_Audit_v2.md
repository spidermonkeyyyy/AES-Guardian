# SANAD B08-B — Independent Final Acceptance Audit v2

**Date:** 2026-12-16  
**Agent:** GitHub Copilot  
**Mode:** Direct independent source-level review — read only  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Disposition:** **NOT ACCEPTED — CORRECTIONS REQUIRED**

## Repository snapshot and preservation

At the start of this review, the actual root, branch, and HEAD matched the values above. `git status --porcelain=v1 -uall` reported 1,124 entries: 188 tracked unstaged changes (158 modified, 30 deleted), 936 untracked files, and no staged changes. The ordinary collapsed status contained 487 entries, compared with 486 in the preceding implementation report. The change in count cannot be attributed safely; all existing worktree content was treated as user-owned. The required v2 report did not exist when checked.

No source, test, configuration, migration, database, or Android file was changed. No file other than this report was created. No Git mutation, dependency installation, formatting/autofix, database mutation, Android/Gradle/APK/emulator/device operation, or B08-C work was performed. The prior report `docs/SANAD_B08-B_Independent_Final_Acceptance_Audit.md` was not modified.

## Sources and evidence limits

The two mandatory sources were read completely before repository inspection:

1. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
2. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I is absent and was not reconstructed. Programme II, III, and IV research files and `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` are present. The decision register was checked for `REQ-P1-07`; the Programme II–IV source files were located but were not treated as owner-approval artifacts. Separate signed/current approved-scope, evidence, validation, and repository-audit registers were not located.

Available B08-A/B material was inventoried. Relevant material read or checked for the claims below includes:

- `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation_v3.md`
- `docs/SANAD_B08-B_Persistence_Boundary_Correction.md`
- `docs/SANAD_B08-B_PillarA_PillarB_Persistence_Lifecycle_Correction.md`
- `docs/SANAD_B08-B_Owner_Baseline_Ratification_Final_Authorization_Verification.md`
- `docs/SANAD_B08-B_Final_Persistence_Authorization_Boundary_Audit.md`
- `docs/SANAD_B08-B_Final_Historical_Read_and_Startup_Integrity_Audit.md`
- `docs/SANAD_B08-B_Final_Protocol_Provenance_Clarification.md`
- `docs/SANAD_B08-B_Final_Persistence_Boundary_and_Startup_Approval_Correction.md`
- `docs/SANAD_B08-B_Final_Boundary_Hardening_and_Verification.md`
- `docs/SANAD_B08-B_Critical_Authorization_and_Historical_Lifecycle_Corrections.md`
- `docs/SANAD_B08-B_Authorization_Bypass_Synthetic_Incident_Corrections.md`
- `docs/SANAD_B08-B_Migration17_FileBacked_Provenance_Verification.md`
- `docs/SANAD_B08-B_Independent_Adversarial_Audit.md`
- The prior independent report, without changing it.

The current engineering blueprint still labels P6-OQ-010 through P6-OQ-017 as owner questions at lines 9280–9287, including “transient orientation only” for P6-OQ-012. The later B08-A reconciliation states the relevant decisions are settled and provides explicit approved boundaries (lines 37–47); B08-B correction reports likewise call P6-OQ-010 through P6-OQ-013 and P6-OQ-016 controlling. The only separately located owner-ratification artifact, however, explicitly ratifies migration 13 and does not record these product decisions. This is a provenance/document-control inconsistency. This audit applies the specific approved boundaries documented in the later B08-A reconciliation and B08-B decision records; it does not invent an additional decision.

## Scope and inspected implementation

Inspected the authorization path, transaction adapters, SQL/domain APIs, runtime exports, production imports/callers, relevant tests, synthetic record projections and exports, migration registry entries 1–17, and owner-decision evidence. Key files and symbols:

- `src/core/database/authorized-care-plan-creation.ts`: `validateCreationInput`, `insertAuthorizedCarePlan` (lines 12–179).
- `src/core/database/AesGuardianDatabase.ts`: migration registry (including migration 14, lines 636–678); `deletePersonalExposureRecord` (1797–1844); `createPillarAtoBExposureHandoff` (1846–1905); nurse incident lookup/export/list methods (1944–1975); `createCarePlan` (2037–2061); clinician queue (2064–2088); historical sanitization and care-plan projections (2102–2274); reminders (2479–2518); application type (6724 onward).
- `src/core/database/DatabaseService.ts`: transaction serialization and executor/rollback lifecycle (167–245).
- `src/core/database/NativeSQLiteAdapter.ts`: file-backed adapter serialization and executor/rollback lifecycle (50–124).
- `src/core/database/types.ts`: typed draft, milestone, transaction, and application API types.
- `src/core/database/index.ts`, `src/core/index.ts`, `src/core/testing.ts`: exports, application facade, test helpers.
- `eslint.config.js`: production import restrictions (97–108).
- Production callers: `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx` (creation at 300–303 and export caller); `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` (list at 441, export at 675–683, handoff at 708, incident rendering at 466–494).
- Relevant suites: `authorized-care-plan-transaction.test.ts`, `protocol-startup-approval.test.ts`, `architecture-boundary.test.ts`, `database.test.ts`, and migration 14/15/17 tests.
- `src/core/auth/use-demo-role.ts`: demo role selection is an in-memory prototype role model, not institutional authentication.

### Authorization and transaction result

The core creation operation is a fixed typed domain operation, not a caller-supplied SQL callback. `AesGuardianDatabase.createCarePlan()` snapshots active startup approval under its startup-approval lock, then invokes `insertAuthorizedCarePlan` in an immediate transaction. The internal helper rechecks clinician role, incident existence/recorded status, incident synthetic flag, owner role, exact protocol version/reviewer name/reviewer role/date record, and existing-plan absence using the transaction executor before inserting. It inserts one plan and the explicitly supplied, validated milestone set; failure of any insert rejects the transaction. Existing plans are not overwritten by this operation.

The transaction executor exposes only `execute`, `query`, and completion state, not another transaction method. Executors reject use after completion. Both adapters serialize transactions per adapter instance, begin an immediate transaction when requested, roll back on failure, and release their per-instance queue in `finally`. File-backed tests exercise same-incident and different-incident concurrency, failed milestone insertion, executor retention, rollback, and later transaction recovery.

Important boundaries remain:

- The supported application facade is a runtime `Proxy` that hides low-level SQL, transaction, database-handle, approval mutation, and test-fixture members. `src/core/index.ts` does not export the implementation class. The test helper checks `NODE_ENV === 'test'`.
- ESLint import restrictions are architectural guardrails, not a runtime security boundary. Deliberately written internal code can deep-import infrastructure. No supported application-facing path to arbitrary SQL or adjacent authorization mutation was found.
- A separately captured adapter can deadlock if an outer transaction callback awaits a nested transaction on that same adapter: the nested call waits for the outer transaction queue item, while the outer callback waits for the nested call. This is internal adapter misuse, not exposed by the supported facade, and was not directly tested.
- Production identity is only the demo `demo_users.role` model. These checks do not establish an authenticated real clinician identity. The prototype explicitly has no institutional-authentication guarantee.
- The creation helper checks that the incident belongs to an `exposed_professional` account and is in the recorded state; the clinician queue intentionally exposes unassigned records to any role-authorized clinician. No per-clinician assignment rule or owner-approved assignment policy was found, so no stronger assignment guarantee is claimed.

## Findings

### HIGH — Clinician-derived Pillar B content is durably persisted outside the approved boundary

P6-OQ-012’s documented approved boundary is to persist user-owned reminders/milestones while keeping clinician-derived content transient and regenerated from an approved protocol version (`SANAD_B08-A_Persistence_Architecture_Reconciliation_v3.md`, lines 39–47 and 93–112; engineering blueprint line 9282). The current creation path writes a durable `care_plans` row and durable milestone rows, including clinician assignment, plan version, referent, milestone target dates and statuses, and approval provenance (`authorized-care-plan-creation.ts:129–179`; `AesGuardianDatabase.ts:2037–2061`). The production UI supplies `plan_version: 'PV-7-pending-physician-approval'` (`ClinicianCarePlanScreens.tsx:300–303`). A version-shaped value and approval-record match do not make those clinician-derived fields transient or establish regeneration from an approved protocol.

This is not a failure of the narrowed authorization primitive; it is a scope/persistence violation despite the primitive’s transaction checks. Existing update methods that require transient clinician content fail closed, but they do not undo the durable fields created through this operation. This is an acceptance blocker.

### MEDIUM — Migration 14 assigns ambiguous historical lifecycle state without provenance

Migration 14 sets initial lifecycle values from existing status and then promotes every incident referenced by any `care_plans` row to `under_follow_up` (`AesGuardianDatabase.ts:655–675`). That second update does not distinguish synthetic records, unauthorized/historical plans, or genuine creation-time approval. Migration 17’s later projection checks do not reverse the personal lifecycle value. The migration 14 test suite does not assert synthetic/unauthorized exclusion during this backfill (also noted in `SANAD_B08-B_Independent_Adversarial_Audit.md`, lines 139–141).

No safe correction can be established from the available provenance: a later rewrite could overwrite legitimate lifecycle changes or invent historical authorization. Preserve the current values and treat the legacy lifecycle as ambiguous. Do not retroactively authorize historical plans.

### MEDIUM — Synthetic incidents appear in the ordinary personal incident list without a synthetic indicator

`listNurseIncidents()` selects all owner incidents without filtering `is_synthetic` (`AesGuardianDatabase.ts:1967–1975`), and the nurse list screen renders status as ordinary saved/draft content (`NurseJourneyScreens.tsx:441–494`) without a visible synthetic label. Synthetic incidents cannot be created through the public incident API, and care-plan activation, exports, reminder projections, and clinical projections have synthetic-data gates. The remaining list-path presentation can still make a fixture appear genuine in an ordinary personal workflow. This is not a demonstrated path to a synthetic clinical plan or export, but it weakens source-data distinction.

### MEDIUM — Historical migration 13 full-registry continuity cannot be proven

The owner ratified migration 13 prospectively on 2026-12-15 and froze migrations 1–13; migrations 14–17 must remain append-only (`SANAD_B08-B_Owner_Baseline_Ratification_Final_Authorization_Verification.md:11–21`). The exact migration 13 block in the current worktree was independently re-extracted using the reported boundaries (two leading indentation spaces through the closing `},`) and hashes to the ratified SHA-256:

`60018c66e4f40229673336846f4d4a8d47a08781b6de9ae01e6d4b1af3f54225`

The current registry is ordered 1–17. Migrations 1–12 match the available repository-HEAD blocks after newline normalization; migration 13 is absent from HEAD but its current block matches the ratified fingerprint. Migrations 14–17 are sequential entries after 13 and are append-only relative to the available HEAD evidence. The ratified full-file/full-registry baseline and the old full-file hash extraction boundaries are unavailable, so byte-for-byte continuity for the complete registry cannot be established. The missing artifact is the ratified full `AesGuardianDatabase.ts` or exact complete-registry snapshot/hash and extraction boundaries. No speculative corrective migration is proposed.

### LOW — Deletion removes the personal incident but retains detached care-plan data

`deletePersonalExposureRecord()` removes the owner’s handoff, reminders, and incident, but if a care plan exists it sets `care_plans.incident_id = NULL` and leaves the plan and milestones (`AesGuardianDatabase.ts:1797–1844`). Thus the personal incident is hard-deleted, but clinician-derived plan content and the owner linkage remain. This is also implicated in the HIGH P6-OQ-012 persistence finding. Whether the detached record is separately permitted to be retained is not documented at field-level; do not describe deletion as erasing all associated personal/clinical data.

## Owner-decision compliance

| Requirement | Source-level result |
|---|---|
| P6-OQ-010 — approved Pillar A fields/no source-patient identity | No source-patient identifier is required for authorization; current validators reject non-null `source_context_ref`. The schema and UI contain inherited fields beyond the approved user-facing field set; complete input/projection/export field mapping was not independently established. |
| P6-OQ-011 — explicit allowlisted A→B handoff | Handoff is explicitly confirmed and stores exposure type, exact/approximate date, and body-fluid category (`AesGuardianDatabase.ts:1846–1905`; UI `NurseJourneyScreens.tsx:708`). This matches the allowlisted payload documented by B08-A; it is not silent full-record transfer. |
| P6-OQ-012 — user-owned persistence; clinician content transient | **Noncompliant; HIGH finding above.** Plan and milestone content is durably written; production plan version is marked pending physician approval. |
| P6-OQ-013 — user-controlled hard deletion/retention | Incident row is hard-deleted after explicit confirmation; handoff/reminders are removed. A detached care plan remains, so associated retention semantics require explicit field-level resolution. |
| P6-OQ-014 — encryption and key protection | `DatabaseService` uses the ordinary named SQLite open path; no SQLCipher/Keystore implementation was assessed in this B08-B source review. B08-A records this as the separate B08-C scope; no B08-C work was performed. |
| P6-OQ-015 — backup/extraction | Not independently tested; this belongs to the later platform-protection scope. No Android operations were run. |
| P6-OQ-016 — export/share | Source and tests verify user-initiated export snapshots exclude synthetic incidents. B08-A documents export/share as allowed, while the current blueprint still labels the decision open; the discrepancy in decision records remains. |
| P6-OQ-017 — local lock/screenshot protection | Not independently assessed; no device/runtime test was run. |
| REQ-P1-07 — relaxed exposure capture validation | The master decision register lists `awaiting_user_approval` at lines 221–225. No change to this requirement is claimed. |
| P6-OQ-026–028 | Localization/device/APK acceptance is outside this B08-B review; no Android or APK acceptance was attempted. |

No source-patient identity, T0/T1 research code, or PEP decision engine was found in the reviewed B08-B persistence path. No fixed-offset universal schedule is authorized by the creation primitive; target dates are supplied inputs. The app persists clinician-linked dates/statuses nonetheless, which remains the P6-OQ-012 issue. The one-way handoff is an explicit allowlisted projection, not reverse synchronization.

## Adversarial scenario matrix

“Directly tested” refers only to the named assertions in the suites; source inspection is not represented as a test.

| # | Scenario | Evidence and result |
|---:|---|---|
| 1 | Unauthorized user attempts care-plan creation | **Directly tested and passed** for clinician-role downgrade before the write transaction (`protocol-startup-approval.test.ts:582–677`); creation rejects and leaves no plan/milestones. Not a real-world authentication test. |
| 2 | Clinician targets another user’s incident | **Verified by source inspection.** Creation checks the incident exists, is recorded/nonsynthetic, and is owned by an exposed-professional role (`authorized-care-plan-creation.ts:88–105`). The product uses an unassigned clinician queue; no individual assignment policy was found. |
| 3 | Clinician targets a synthetic incident | **Directly tested and passed** across production and file-backed adapters (`protocol-startup-approval.test.ts:474–574, 699–813`). |
| 4 | Incident is not recorded | **Verified by source inspection.** The write-transaction check requires `status === 'recorded'` (`authorized-care-plan-creation.ts:88–105`); no direct test specific to each non-recorded status was identified. |
| 5 | Wrong protocol version | **Verified by source inspection** through exact transaction-local version matching; direct tests cover wrong-version/stale projection and startup verification, not every creation mismatch (`authorized-care-plan-creation.ts:12–29, 107–119`; `protocol-startup-approval.test.ts:289–350`). |
| 6 | Missing reviewer identity, role, or date | **Partially directly tested.** Empty reviewer name and invalid date are directly tested; required nonempty role and date validation are present in source. No test for every missing-field permutation was identified (`protocol-startup-approval.test.ts:52–62`; helper lines 12–29). |
| 7 | Approval altered/revoked around creation | **Partially directly tested.** Role downgrade and approval deletion before creation are tested (`protocol-startup-approval.test.ts:582–677`); exact record revalidation occurs within the write transaction. No concurrent revoke-during-creation test was identified. |
| 8 | Two simultaneous requests target same incident | **Directly tested and passed:** one plan is created (`authorized-care-plan-transaction.test.ts:127–145`). |
| 9 | Two simultaneous requests target different incidents | **Directly tested and passed:** both creations commit (`authorized-care-plan-transaction.test.ts:127–145`). |
| 10 | Milestone insert fails after plan validation | **Directly tested and passed:** the transaction rolls back the plan and milestone rows (`authorized-care-plan-transaction.test.ts:147–166`). |
| 11 | Caller retains/reuses transaction executor | **Directly tested and passed:** executor methods fail after transaction completion; subsequent transactions work (`authorized-care-plan-transaction.test.ts`; adapter implementations `DatabaseService.ts:185–245`, `NativeSQLiteAdapter.ts:77–124`). |
| 12 | Nested transaction attempt | **Directly tested and passed** for the executor’s absent `transaction` method. **Source-inspected limitation:** a separately captured same-adapter transaction awaited inside an outer transaction can deadlock on the per-adapter queue; this subcase was not directly tested and is not exposed by the application facade. |
| 13 | Raw SQL through public exports | **Directly tested and passed** for the application root/facade export boundary (`architecture-boundary.test.ts`). Deep internal imports remain possible; ESLint is an architectural safeguard, not a security boundary. |
| 14 | Mutate adjacent approval, role, or incident authorization state through exposed APIs | **Verified by source inspection.** Supported application exports omit raw SQL, role/test controls and approval verification/mutation handles; no supported application method to mutate approval or user role was found. Internal infrastructure imports remain privileged. |
| 15 | Synthetic record reaches export or clinical projection | **Partially directly tested and passed:** export snapshots and clinician/nurse care-plan projections reject/sanitize synthetic or unapproved data (`protocol-startup-approval.test.ts:183–210, 699–813`). Ordinary nurse incident listing is not synthetic-filtered; see MEDIUM finding. |
| 16 | Historical plan without creation-time provenance treated as authorized | **Directly tested and passed:** later approval does not retroactively authorize a historical plan (`protocol-startup-approval.test.ts:211–287`). |
| 17 | Rollback leaves authorization available to a later operation | **Directly tested and passed for transaction cleanup:** forced milestone failure leaves no plan/milestones, and later ordinary/authorized operations work (`authorized-care-plan-transaction.test.ts:147–166`; transaction cleanup in both adapters). |

## Implementation-report claim verification

| Claim | Assessment |
|---|---|
| Fixed typed care-plan operation; no privileged caller SQL callback | **Verified.** |
| Clinician, incident, synthetic, approval, and duplicate-plan checks occur in the write transaction | **Verified**, subject to demo identity and no per-clinician assignment rule. |
| Both adapters enforce equivalent authorization | **Verified by targeted adapter-parity test** for synthetic incident rejection; this does not prove all adapter behaviors are identical. |
| Atomic plan/milestone creation and rollback | **Verified by file-backed test.** |
| Runtime application boundary hides low-level SQL and test controls | **Verified for supported exports/facade; partially verified overall** because deliberate internal imports are possible. |
| Executor expires and normal work resumes after rollback | **Verified by targeted tests.** |
| Synthetic records are excluded from exports and genuine clinical projections | **Partially verified.** Export/projection tests pass; the ordinary nurse incident list still includes synthetic rows without a label. |
| Migration 14 history is safe to repair | **Not verified; evidence supports preserving ambiguity.** |
| Full migration registry continuity from ratified baseline | **Not verified; required baseline artifact unavailable.** |
| Approved Pillar B persistence boundary is met | **Not verified; contradicted by current durable plan/milestone writes.** |

## Validation

Commands were run without dependency installation or autofix. The targeted database test command was:

```text
npm test -- --runInBand src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration17-file-backed.test.ts src/core/database/__tests__/protocol-startup-approval.test.ts src/core/database/__tests__/database.test.ts src/core/database/__tests__/architecture-boundary.test.ts src/core/database/__tests__/authorized-care-plan-transaction.test.ts
```

| Command | Result |
|---|---|
| Targeted seven-suite Jest command above | Exit 0; 7 suites passed, 104 tests passed, 0 snapshots. |
| `npm run typecheck` | Exit 0; `tsc --noEmit` passed. |
| `npm run lint -- --format stylish` | Exit 0; 0 errors, 329 warnings. |
| `git diff --check` | Exit 0; Git emitted existing line-ending notices. |

The full test suite was not run. No Android, Gradle, APK, emulator, or device validation was run.

## Facts, interpretations, and unresolved items

**Facts:** the constrained write operation revalidates the core authorization tuple in a transaction; synthetic incidents cannot receive a newly created care plan through that operation; rollback and concurrency behavior have targeted file-backed tests; migration 13’s exact block fingerprint matches; migration 14 promotes all care-plan-linked incidents; the personal incident list does not filter/label synthetic rows; the production creation UI uses a `pending-physician-approval` plan version.

**Interpretation:** the durable clinician-derived plan and milestone state conflicts with the approved P6-OQ-012 boundary documented in B08-A/B reports. This is a product/privacy persistence-scope failure, not an arbitrary-SQL bypass in the corrected creation primitive. The synthetic list presentation is a provenance clarity limitation, not evidence that a synthetic incident can be exported as genuine clinical guidance.

**Unresolved:** no signed/current product-decision artifact was found to reconcile the blueprint’s open-question labels with later B08-A/B reports describing those decisions as settled. The retained detached care-plan data after personal incident deletion needs explicit retention semantics. No ratified full-registry snapshot exists. Same-adapter captured nested transaction deadlock is source-inspected but not directly tested; cross-adapter concurrency on one file is also not directly tested.

## Required corrective work, priority order

1. **HIGH:** Bring Pillar B persistence into the approved transient clinician-content boundary. Preserve only explicitly approved user-owned reminders/milestones and regenerate clinician-derived guidance from an approved protocol; do not use a pending protocol version to establish approval.
2. **MEDIUM:** Keep synthetic/demo records distinguishable in the ordinary nurse incident list or exclude them from ordinary clinical/personal views, and add a focused regression test.
3. **MEDIUM:** Obtain and preserve the ratified complete registry/file snapshot and extraction boundaries if full migration continuity must be claimed. Do not alter migrations 1–17 or fabricate historical provenance.
4. **MEDIUM:** Document and approve how deletion of a personal exposure record affects detached care-plan data; do not claim the operation erases all associated data.
5. **LOW:** Add a test or explicit internal contract for separately captured-adapter nested transaction behavior; do not expose the adapter through the application facade.

## Final disposition

**NOT ACCEPTED — CORRECTIONS REQUIRED.** The source and targeted tests support a materially improved, constrained care-plan authorization boundary. Acceptance is nevertheless blocked by durable clinician-derived Pillar B content and milestone data that exceeds the approved P6-OQ-012 persistence boundary. The synthetic-list provenance gap and migration 14’s irrecoverable historical ambiguity remain separately documented. Passing tests do not resolve these scope and historical-integrity issues.

**Read-only confirmation:** No implementation, test, configuration, migration, database, Git, or Android changes were made. The sole created file is this report.
