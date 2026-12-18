# SANAD B08-B - Final Historical Read and Startup Integrity Audit

**Date:** 2026-12-15
**Batch:** B08-B continuation
**Agent:** GitHub Copilot
**Mode:** Targeted repository audit, narrow correction and validation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Mandatory source gate

All three mandatory sources were accessible and reviewed:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

The two engineering blueprints were substantively compared. The Academy compendium and applicable Phase/Programme boundaries were consulted. Programme I was not reconstructed.

Approved P6-OQ-012 remains controlling. Exact `REQ-P0-02` text was not found in the available extracted engineering sources. It is therefore recorded as an owner-provided alias/reference, not invented or cited as an exact source identifier. The underlying implemented requirement is fail-closed startup approval of the active protocol and exact version/reviewer/role/date match.

## 2. Worktree preservation

The existing migration 15/16 implementation and prior B08-B reports were preserved. Existing unrelated dirty worktree content was not reset, cleaned or restored.

## 3. Historical field read audit

### Database read paths

`AesGuardianDatabase` now sanitizes care-plan projections unless:

- startup protocol verification is active;
- the plan version equals the active protocol version;
- the plan is not synthetic.

Sanitized historical projections set:

- `plan_version = HISTORICAL_UNVERIFIED`
- `orientation_status = pending`
- `consultation_occurred = pending`
- consultation date/provenance = null
- J0 status = pending, completion/provenance = null
- J15 indicated = 0, condition note = null
- milestone target date = null
- milestone status = not_applicable
- milestone completion/updater provenance = null
- clinician private note = null

This data is only a read projection. Stored legacy rows remain unchanged.

Relevant methods:

- `getNurseCarePlanByIncident`
- `listNurseCarePlans`
- `getClinicianCarePlan`
- `listClinicianCarePlans`
- `getClinicianIncidentExportSnapshot`
- `getNurseIncidentExportSnapshot`
- `refreshFollowUpReminders`
- `getP24NurseReminderTargets`
- `getP24ClinicianReminderTargets`

### Field-level UI/export implications

| Field | Read path and UI impact | Boundary result |
|---|---|---|
| `referent_type` | Care-plan projections/PDF snapshot | Historical remains unapproved; current UI does not treat it as active guidance |
| `orientation_status` | Nurse/clinician projections/PDF | Sanitized to pending |
| `consultation_occurred/date/provenance` | Nurse projections, PDF, PersonalCareScreen | Sanitized to pending/null |
| J0 status/completed/provenance | Nurse/clinician projections, timeline/PDF | Sanitized to pending/null |
| J15 indication/condition | Nurse/clinician projections/PDF | Sanitized to 0/null |
| `clinician_private_note` | Clinician projection/PDF excluded | Null for historical/unapproved plans |
| milestone target date/status/completed_at | Timeline, summary, reminders/PDF | Target and status neutralized; reminders excluded |
| `plan_version` | Dashboard/detail/PDF | Replaced in projections with `HISTORICAL_UNVERIFIED` |

UI components consuming the projections:

- `PersonalCareScreen`
- `CareFollowUpSummary`
- `CarePlanTimeline`
- `NurseIncidentDetailScreen`
- `ClinicianCarePlanDetailScreen`
- `incident-summary-pdf.ts`

Clinical action controls are hidden for historical plans in the clinician detail view. The existing unassigned incident and export context remains visible.

## 4. Startup approval verification

Startup sequence:

1. `App.tsx` calls `initializeDatabase()`.
2. `AesGuardianDatabase.runInitialization()` resets startup verification to inactive, applies migrations, and verifies active configuration after migration completion.
3. `App.tsx` calls `verifyStartupProtocolApproval(...)` explicitly.
4. Successful exact-match verification sets active protocol state.
5. Missing approval, missing table, mismatch, malformed reviewer metadata or invalid date leaves activation false.

Alternate activation paths:

- `createCarePlan` independently checks startup state, approval table and exact version/reviewer/role/date row.
- Clinician-derived update methods call `requireTransientClinicalCareContent` and cannot persist clinical changes.
- Demo/seeder direct care-plan SQL was removed; migrations preserve legacy rows only.
- Reminder targets and refreshes are excluded unless startup approval is active and plan version matches and plan is nonsynthetic.

A stale active state is cleared at the start of database initialization and whenever startup verification receives missing/malformed/unmatched approval data.

No application-wide fatal error is introduced. Database readiness remains independent of failed clinical activation.

## 5. Deletion reconstruction integrity

File-backed tests verify:

- the personal incident row is absent after deletion;
- the handoff row is absent;
- read and unread reminders are absent;
- the target care plan retains `incident_id = NULL`;
- the unrelated care plan and milestones remain unchanged;
- direct nurse incident, handoff and Pillar-A field queries cannot reconstruct the deleted record;
- repeated confirmed deletion is safe;
- `PRAGMA foreign_key_check` remains empty.

No remaining fields in the care plan or milestone tables are used to copy exposure type, exact/approximate date, body-fluid category or PEP note.

## 6. Migration repeatability and integrity

Genuine file-backed tests verify:

- schema-v14 databases upgrade through migrations 15 and 16;
- migration 15 and 16 failure rollbacks leave their versions unapplied;
- repeated initialize calls do not duplicate migration versions;
- close/reopen preserves care-plan and milestone counts;
- migration 15/16 indexes remain present;
- foreign-key checks remain clean;
- existing records survive migration and unrelated records survive personal deletion.

No migration 1-14 was modified.

## 7. Exact test commands

```text
npm test -- --runInBand src/core/database/__tests__/protocol-startup-approval.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration12-care-plans.test.ts src/core/domain/__tests__/b06-domain-contracts.test.ts src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx
```

Result:

- 6 suites passed
- 39 tests passed
- 0 failed
- 0 snapshots

## 8. Typecheck and lint

- `npm run typecheck`: passed.
- `npm run lint`: passed, 0 errors and 331 warnings.

## 9. Files modified

- `App.tsx`
- `src/core/database/AesGuardianDatabase.ts`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
- `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`
- `src/core/database/__tests__/protocol-startup-approval.test.ts`
- `src/core/database/__tests__/migration15-file-backed.test.ts`
- `src/core/domain/__tests__/b06-domain-contracts.test.ts`

Existing B08-B reports were not overwritten.

## 10. Remaining limitations

- No genuine approved protocol record exists.
- Clinical activation remains unavailable until a real approved version and reviewer record are supplied.
- Historical rows remain physically stored for preservation; they are neutralized in current projections and reminder/export behavior.
- No native, APK, Gradle, emulator or device checks were performed.
- SQLCipher, Keystore, backup/extraction and network validation remain out of scope.

## 11. Final disposition

The remaining historical-read, startup-bypass, deletion-reconstruction and migration-repeatability blockers identified for this continuation were addressed and verified with focused real-database and UI tests.

B08-B is ready for independent review, not independent acceptance. B08-C, B08-D, B08-E and B08-F were not started.
