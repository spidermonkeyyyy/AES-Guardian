# SANAD B08-B - Pillar A/Pillar B Persistence and Lifecycle Correction

**Date:** 2026-12-15
**Batch:** B08-B
**Agent:** GitHub Copilot
**Mode:** Authorized implementation, targeted testing and documentation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Mandatory source gate

All three mandatory sources were accessible and read completely:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

The Markdown and DOCX engineering blueprints were substantively equivalent. Their formatting and presentation differ, but the applicable Pillar A/B, privacy, persistence, protocol and lifecycle requirements are consistent. The Academy compendium was consulted for its curriculum, evidence, privacy and integration boundaries. Programme I was not reconstructed.

The approved owner decisions P6-OQ-010, P6-OQ-011, P6-OQ-012, P6-OQ-013 and P6-OQ-016 were treated as settled and authoritative.

## 2. Documents and decisions consulted

- Mandatory engineering Markdown blueprint
- Mandatory engineering DOCX blueprint
- Academy master compendium
- `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation_v3.md`
- B06 domain-contract report
- B07 personal-record persistence report
- Migration chain 1-14 and live database implementation
- Existing migration, domain, screen and PDF tests

## 3. Initial worktree preservation

Before implementation the repository branch was `migration/aes-guardian` at HEAD `6613859de9978f0de6ad048cfd758fcd26a70a35`. The worktree was already heavily dirty, with modified tracked files and untracked files. Existing changes and untracked files were not reset, restored, cleaned, deleted or broadly formatted.

Existing diffs were inspected in the database, domain, UI and protocol areas before modification.

## 4. Architecture findings and root causes

Verified root causes:

- `updateNurseIncident` normalized omitted `personal_lifecycle` to `draft`, so an unrelated partial update could reset lifecycle state.
- `deletePersonalExposureRecord` blocked deletion whenever a care plan depended on the incident.
- Migration 12 linked `care_plans.incident_id` as `NOT NULL` with `ON DELETE CASCADE`, coupling personal-record deletion to clinician care data.
- `createCarePlan` accepted a nonempty version string without a corresponding approval record and the demo seeder created a pending-protocol synthetic plan and fixed milestones.
- Pillar B domain provenance required only a version string rather than version, reviewer name/role and approval date.
- The handoff domain contract existed, but there was no database workflow that created the explicit approved allowlist payload.

## 5. Exact implementation changes

### Pillar A lifecycle

- Removed lifecycle reset behavior from unrelated `updateNurseIncident` partial updates.
- Lifecycle is now preserved by partial updates.
- Recording a draft sets `recorded` only through the existing status transition logic.
- `under_follow_up` and `closed` remain controlled by `transitionPersonalExposureRecord`.
- Closed records remain archived personal records; closure does not delete.

### Pillar A deletion

- Added migration 15 to decouple `care_plans.incident_id` from a personal incident and make it nullable.
- Deletion still requires explicit confirmation and owner authorization.
- On confirmed deletion, user-owned reminders linked to the incident's care plan are removed.
- The linked care plan remains with `incident_id = NULL`; clinician-owned care-plan and milestone records are not indiscriminately deleted.
- The personal incident row is hard-deleted.
- Existing clinician care content no longer cascades from personal incident deletion.

### Handoff

- Added `createPillarAtoBExposureHandoff` database workflow.
- Handoff requires explicit confirmation.
- Missing exposure date or exposure type is rejected.
- Unknown body-fluid category is preserved as `unknown`.
- Output is restricted to confirmation, exposure type, exposure date and body-fluid category.
- It does not persist the handoff payload and contains no reverse synchronization.
- Added a confirmed/declined Alert workflow to the incident detail UI.

### Pillar B

- Care-plan activation now requires:
  - a matching `protocol_approval_records` row;
  - protocol version;
  - reviewer name;
  - reviewer role;
  - approval date.
- Pending or arbitrary version strings do not activate a care plan.
- Fixed-offset clinical schedule inference for J0 was removed.
- J15 remains conditional and requires explicit clinician indication.
- The reminder evaluator continues to classify only existing valid clinician-provided target dates.
- Demo seeding no longer creates a pending-protocol care plan or fixed synthetic milestones.

### PDF

No export/share feature was removed. Existing export/share behavior is preserved; no out-of-scope encryption or Android backup work was implemented.

## 6. Migration details

Added append-only migration 15.

Migration 15:

- creates `protocol_approval_records`;
- rebuilds `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders` narrowly to preserve existing rows;
- makes `care_plans.incident_id` nullable;
- changes the incident foreign-key behavior from cascade deletion to decoupling with `ON DELETE SET NULL`;
- recreates existing indexes and foreign-key relationships;
- preserves migration 14 and migrations 1-13 unchanged.

Rollback is not a data-loss-free operation. The migration is an append-only additive/relationship rebuild; rollback requires a separately designed restore migration. Migration success/failure behavior is covered by existing migration transaction tests.

## 7. Files changed

Modified tracked implementation/test files:

- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/types.ts`
- `src/core/database/__tests__/database.test.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/core/database/__tests__/migration8.test.ts`
- `src/core/database/__tests__/migration9.test.ts`
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/localization/index.ts`

Additional existing untracked implementation/test areas were edited without creating or restoring unrelated files:

- `src/core/domain/pillarB.ts`
- `src/core/domain/__tests__/b06-domain-contracts.test.ts`
- `src/core/database/__tests__/migration14-personal-exposure-record.test.ts`

No unrelated dirty file was intentionally modified.

## 8. Tests executed

Passed:

- `npm test -- --runInBand src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/domain/__tests__/b06-domain-contracts.test.ts`
  - 2 suites passed
  - 16 tests passed

- `npm test -- --runInBand src/core/database/__tests__/migration12-care-plans.test.ts`
  - 1 suite passed
  - 4 tests passed

- `npm test -- --runInBand src/core/database/__tests__/database.test.ts src/core/database/__tests__/migration12-care-plans.test.ts src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/domain/__tests__/b06-domain-contracts.test.ts src/features/aes-guardian/__tests__/n5-interaction-navigation-polish.test.tsx`
  - The incident-detail UI suite passed.
  - Database/domain suites passed on rerun.
  - The combined batch initially exposed a SQLite undefined-binding defect; after correction, the two failing migration suites passed as above.

Passed rerun:

- `npm test -- --runInBand src/core/database/__tests__/migration12-care-plans.test.ts src/core/database/__tests__/migration14-personal-exposure-record.test.ts`
  - 2 suites passed
  - 9 tests passed

## 9. Typecheck and lint

- `npm run typecheck` — passed.
- `npm run lint` — exit success.
- Result: 327 warnings, 0 errors.

## 10. Deletion and relationship behavior

When the user confirms deletion:

1. The incident owner is verified.
2. Any unread/user-owned reminder rows linked to the incident's care plan are deleted.
3. The care plan is decoupled by setting `incident_id = NULL`.
4. Clinician-owned care-plan and milestone rows remain, but no personal incident identifier remains linked.
5. The personal incident row is hard-deleted.

This is an explicit hard-delete, not archival or soft deletion. Exported PDFs already printed, saved or shared outside the app remain outside database control.

## 11. Known limitations

- No approved protocol currently exists in the repository; care-plan activation is rejected until a genuine approval record is present.
- The UI does not provide an authorized protocol reviewer/approval entry workflow; this batch intentionally does not publish or approve clinical protocol content.
- The incident-detail handoff UI shows acceptance/decline, but it does not persist a handoff state or create a B-side care-plan projection. Handoff payload data remains transient.
- Migration 15 relationship rebuilding may require independent upgrade testing with real file-backed databases.
- No APK, Gradle, emulator or device testing was performed.
- SQLCipher, Keystore, backup/extraction rules and offline/network validation are not started.

## 12. Risks and dependencies for later stages

- B08-C depends on migration/provenance work remaining separate from encryption and key management.
- B08-D depends on database location and migration behavior remaining stable.
- B08-E needs real migration upgrade/failure tests and final network/offline validation.
- B08-F should independently review migration 15, deletion semantics and protocol activation.

## 13. Final disposition

B08-B implementation and targeted verification were completed within scope.

Unrelated pre-existing dirty worktree changes were preserved.

Not started:

- B08-C
- B08-D
- B08-E
- B08-F

This report records implementation/test evidence only and does not represent independent acceptance.
