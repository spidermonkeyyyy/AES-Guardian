# SANAD B08-B - Final Protocol Provenance Clarification

**Date:** 2026-12-15
**Batch:** B08-B continuation
**Agent:** GitHub Copilot
**Mode:** Repository audit, narrow implementation correction and regression validation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Mandatory source gate

All three mandatory sources were accessible and reviewed:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

The engineering blueprints were substantively compared and the Academy compendium was consulted for curriculum, evidence, privacy and integration boundaries. Programme I was not reconstructed.

P6-OQ-012 remains the controlling owner decision: clinician-derived content is transient and historical data must not become current guidance merely through later version matching.

## 2. Same-version historical-record problem

Before migration 17, a care plan recorded only `plan_version`; it did not retain a creation-time record of the exact approval authorization.

Therefore a historical row containing version `X` could appear to match a later approval record for `X`, even if the row was created before that approval or by an unverifiable legacy path.

Migration 17 resolves this by adding creation-time provenance fields to `care_plans`:

- `approved_protocol_version`
- `approval_reviewer_name`
- `approval_reviewer_role`
- `approval_date`
- `creation_approval_authorized`

Existing care-plan rows receive `creation_approval_authorized = 0` and no authorization snapshot. They cannot become authorized merely because a matching approval record appears later.

## 3. New care-plan creation provenance

`createCarePlan` first verifies:

- startup protocol verification is active;
- the exact submitted version is present in `protocol_approval_records`;
- reviewer name, reviewer role and approval date match exactly.

After all checks pass, the care plan insert stores both `plan_version` and a creation-time authorization snapshot:

- approved protocol version;
- reviewer name;
- reviewer role;
- approval date;
- authorized flag = 1.

This snapshot proves that the record was created through the approved activation path, subject to later independent audit of reviewer authority.

## 4. Historical read and activation boundary

`isCurrentApprovedCarePlan` requires all of the following:

- startup verification active;
- care plan is nonsynthetic;
- `creation_approval_authorized = 1`;
- `approved_protocol_version` equals the active protocol;
- `plan_version` equals the active protocol;
- reviewer name is present;
- reviewer role is present;
- approval date is valid.

Matching version alone is insufficient. Historical and synthetic projections are sanitized.

## 5. `referent_type`

Database persistence:

- `care_plans.referent_type` remains in migration 12-compatible storage.

Read paths:

- `getNurseCarePlanByIncident`
- `listNurseCarePlans`
- `getClinicianCarePlan`
- `listClinicianCarePlans`
- `getClinicianIncidentExportSnapshot`
- nurse/clinician PDF snapshot paths

Historical/unapproved/synthetic projections now set `referent_type = null`.

UI/export treatment:

- Nurse and clinician projections can distinguish an absent referent.
- PDF export uses the localized unknown value for a null referent.
- Historical referent values are not represented as current guidance.
- No reminder or notification logic uses `referent_type`.

## 6. Reminder and notification treatment

Nurse and clinician reminder-target queries now require:

- active startup protocol;
- nonsynthetic care plan;
- exact active plan version;
- `creation_approval_authorized = 1`;
- approved protocol version snapshot;
- reviewer name snapshot;
- reviewer role snapshot;
- approval date snapshot.

`refreshFollowUpReminders` also excludes plans through `isCurrentApprovedCarePlan`.

## 7. Regression evidence

The protocol provenance suite covers:

- exact valid approval;
- missing approval;
- version mismatch;
- invalid reviewer metadata;
- invalid approval date;
- unavailable approval table;
- startup failure blocking care-plan activation;
- historical care plan reads;
- later matching approval of an unverifiable historical plan;
- genuinely approved new care plan provenance;
- different-version exclusion;
- synthetic-plan exclusion;
- stale startup state clearing.

The broader final suite also covers:

- nurse and clinician read paths;
- clinician UI;
- PDF projection;
- migration file-backed behavior;
- deletion and handoff behavior.

## 8. Exact test commands

```text
npm test -- --runInBand src/core/database/__tests__/protocol-startup-approval.test.ts

npm test -- --runInBand src/core/database/__tests__/protocol-startup-approval.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration12-care-plans.test.ts src/core/domain/__tests__/b06-domain-contracts.test.ts src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx src/features/aes-guardian/__tests__/incident-summary-pdf.test.ts
```

Results:

- Protocol provenance suite: 9 tests passed.
- Final combined suite: 7 suites passed, 52 tests passed.
- 0 failures.

## 9. Typecheck and lint

- `npm run typecheck`: passed.
- `npm run lint`: passed with 0 errors and 331 warnings.

## 10. Files changed

- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/types.ts`
- `src/features/aes-guardian/incident-summary-pdf.ts`
- `src/core/database/__tests__/database.test.ts`
- `src/core/database/__tests__/migration8.test.ts`
- `src/core/database/__tests__/migration9.test.ts`
- `src/core/database/__tests__/migration11-nurse-incidents.test.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/core/database/__tests__/migration13-incident-uncertainty.test.ts`
- `src/core/database/__tests__/migration14-personal-exposure-record.test.ts`
- `src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts`
- `src/core/database/__tests__/protocol-startup-approval.test.ts`

No existing B08-B report was overwritten.

## 11. Migration disposition

Migration 17 was necessary because version and timestamp alone could not distinguish a historically unverified care plan from one created under an exact approval authorization.

Migration 17 is append-only. Migrations 1-16 were not rewritten.

Existing care-plan rows remain stored. They receive no retroactive approval authorization.

## 12. Remaining limitations

- No actual reviewer identity or approved clinical protocol is present in the repository.
- `creation_approval_authorized` is application-enforced, so independent reviewer authority still requires an external governance process.
- Historical care plans remain stored and preserve their meaning, but current projections neutralize and PDF/reminder consumers exclude them.
- No APK, Gradle, emulator or device test was run.

## 13. Final disposition

The same-version historical protocol concern is resolved by creation-time provenance in migration 17. A later approval cannot retroactively authorize a historical care plan.

`referent_type` is neutralized to null in historical/unapproved projections and represented as unknown in PDF output.

B08-B is ready for independent review. Independent acceptance is not claimed, and B08-C through B08-F remain unauthorized.
