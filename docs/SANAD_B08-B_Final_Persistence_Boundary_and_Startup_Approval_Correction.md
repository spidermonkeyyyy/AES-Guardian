# SANAD B08-B - Final Persistence Boundary and Startup Approval Correction

**Date:** 2026-12-15
**Batch:** B08-B (continuation)
**Agent:** GitHub Copilot
**Mode:** Targeted implementation correction, audit and validation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Mandatory source gate

All three mandatory sources were accessible:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

The engineering Markdown and DOCX sources were substantively compared. The Academy compendium was consulted for curriculum, evidence, privacy and integration boundaries. Programme I was not reconstructed.

P6-OQ-010 through P6-OQ-013 and P6-OQ-016 remain controlling approved decisions. The exact identifier `REQ-P0-02` was not found as an exact string in the extracted engineering sources available in this session. The startup fail-closed rule supplied in the owner request was implemented directly and reconciled with the approved protocol/version/reviewer/role/date requirements.

## 2. Initial state and preservation

The existing migration 15 and migration 16 implementation was preserved. The original B08-B reports were not overwritten. Existing unrelated dirty worktree changes were not reset, cleaned or restored.

The current work adds narrow corrections for:

- startup protocol approval verification;
- exact/approximate handoff date representation;
- application-level rejection of newly persisted clinician-derived care-plan content;
- startup and alternate-path approval tests;
- migration 16 failure evidence.

## 3. Pillar B field disposition

### `care_plans`

| Field | Classification | Actual B08-B boundary |
|---|---|---|
| `id` | Technical metadata | Permitted |
| `incident_id` | Personal/technical link | Nullable after migration 15; deletion decouples rather than retaining personal record identity |
| `owner_user_id` | Ownership metadata | Permitted |
| `assigned_clinician_user_id` | Ownership metadata | Permitted |
| `plan_version` | Protocol provenance | Persisted only for activated plans; exact approval record is required |
| `referent_type` | Clinician-derived | Existing historical rows may remain; newly created shells do not expose it as active guidance |
| `orientation_status` | Clinician-derived | Existing rows remain preserved; new writes use compatibility `pending` only |
| `consultation_occurred/date/provenance` | Clinician/user-confirmed state | Write paths are blocked; historical values remain untouched |
| `j0_serology_status/completed_at/provenance` | Clinician-derived | New writes blocked; new care plans use compatibility `pending`/NULL |
| `j15_indicated/condition_note` | Clinician-derived | New writes blocked; new care plans use 0/NULL |
| `clinician_private_note` | Clinician-derived private content | New writes blocked; existing historical values remain read-compatible |
| `is_synthetic` | Synthetic/technical | Fixture metadata only |
| timestamps | Technical metadata | Permitted |

### `follow_up_milestones`

| Field | Classification | Actual B08-B boundary |
|---|---|---|
| `milestone_code` | Clinician code / state key | Compatibility only; does not infer a date |
| `target_date` | Clinician-derived target date | New writes use NULL rather than fixed offsets or draft targets |
| `status` | Clinician/user state | New writes use `not_applicable` compatibility state rather than clinical instructions |
| `completed_at` | Event metadata | No new clinician completion write path |
| updater provenance | Technical/provenance | NULL for new compatibility rows |
| timestamps | Technical metadata | Permitted |

### `care_follow_up_reminders`

| Field | Classification | Actual B08-B boundary |
|---|---|---|
| owner/milestone relationship | Technical ownership | Permitted |
| category | User/reminder state | Only generated from an existing valid target date |
| target date | Clinician-derived date | No universal inference; no newly created target date |
| title/message keys | Localized user-facing metadata | No clinical instruction text is persisted |
| is_read/read_at | User-owned reminder state | Permitted |
| idempotency_key | Technical metadata | Permitted |

### Handoff projection

Migration 16 stores only:

- owner user ID;
- incident ID;
- exposure type;
- exposure date or approximate range structure;
- body-fluid category;
- confirmation timestamp.

No PEP note, source-patient identity, institutional metadata or free text is persisted.

## 4. Concrete code paths

Pillar B database writes:

- `AesGuardianDatabase.createCarePlan`
- `AesGuardianDatabase.updateConsultationStatus`
- `AesGuardianDatabase.updateConsultationStatusByClinician`
- `AesGuardianDatabase.updateJ0SerologyStatus`
- `AesGuardianDatabase.setJ15Indication`
- `AesGuardianDatabase.updateClinicianMilestone`
- `AesGuardianDatabase.updateClinicianPrivateNote`

Clinician-derived write methods now call `requireTransientClinicalCareContent`, except creation of a compatibility shell remains approval-gated and persists pending/NULL compatibility values.

No fixed-offset schedule is used to set milestone target dates. The reminder evaluator only classifies existing milestones with valid target dates.

## 5. Startup protocol approval

The application startup point is `App.tsx` after `initializeDatabase()`:

- it calls `db.verifyStartupProtocolApproval(...)`;
- active protocol fields in `clinicalProtocolConfig.ts` are currently null/pending;
- the database imports the same active configuration during `AesGuardianDatabase.runInitialization`;
- startup verification checks the exact protocol version, reviewer name, reviewer role and approval date;
- missing table, missing row, mismatch, malformed metadata or malformed date produce `active: false`;
- no approval row is fabricated.

Clinical activation remains unavailable by default.

`createCarePlan` independently repeats the approval-table and exact-row checks and also requires successful startup verification.

## 6. Approximate handoff date reconciliation

The Pillar A database model already has approved approximate date precision fields:

- `incident_date_precision`
- `incident_date_start`
- `incident_date_end`

Handoff now preserves approximate uncertainty as a structured exposure-date value:

- exact: `{ state: "exact", value: "YYYY-MM-DD" }`
- approximate: `{ state: "approximate", start: "YYYY-MM-DD", end: "YYYY-MM-DD" }`

Approximate dates are therefore valid. Unknown/missing date precision is rejected for handoff. Legacy/unsupported precision is rejected. The approved allowlist remains exposure date only, without PEP notes or extra personal fields.

## 7. Handoff and deletion behavior

Acceptance:

- requires explicit confirmation;
- creates or updates one unique owner/incident row;
- stores the allowlisted exact or approximate date;
- performs no reverse synchronization.

Decline:

- performs no database write.

Deletion:

- requires explicit confirmation and owner authorization;
- deletes read and unread reminders associated with the care plan;
- sets `incident_id = NULL` on the retained care plan;
- hard-deletes the personal incident;
- cascades/deletes the handoff row;
- preserves unrelated care plans and milestones.

Repeated deletion is idempotent.

## 8. Migration 15/16 file-backed evidence

A real temporary SQLite file was used for migration testing.

Verified:

- schema-v14 representative records upgrade through migrations 15 and 16;
- care plan, four milestones and read/unread reminders preserve their existing rows;
- migration 15 rebuild recreates indexes;
- `PRAGMA foreign_key_check` is empty;
- confirmed deletion removes both reminders, decouples the care plan and hard-deletes the incident;
- repeated deletion succeeds;
- migration 15 failure rolls back and leaves version 15 unapplied;
- migration 16 failure rolls back and leaves version 16 unapplied.

This is genuine file-backed SQLite evidence, not an in-memory-only migration claim.

## 9. Exact changed files

- `App.tsx`
- `src/features/aes-guardian/config/clinicalProtocolConfig.ts`
- `src/core/domain/handoff.ts`
- `src/core/domain/__tests__/b06-domain-contracts.test.ts`
- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/core/database/__tests__/migration14-personal-exposure-record.test.ts`
- `src/core/database/__tests__/migration15-file-backed.test.ts`
- `src/core/database/__tests__/protocol-startup-approval.test.ts`

Existing B08-B reports were not overwritten.

## 10. Tests executed

```text
npm test -- --runInBand src/core/database/__tests__/protocol-startup-approval.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration12-care-plans.test.ts src/core/domain/__tests__/b06-domain-contracts.test.ts
```

Result:

- 5 suites passed
- 29 tests passed
- 0 failed

## 11. Typecheck and lint

- `npm run typecheck` — passed.
- `npm run lint` — passed with 0 errors and 330 warnings.

## 12. Remaining limitations

- No genuine approved protocol reviewer/role/approval-date record exists in the repository.
- Clinical activation remains unavailable by default.
- Existing historical care-plan records remain in the schema and can be preserved without being rewritten.
- No new approval administration UI was implemented.
- No APK, Gradle, emulator or device testing was performed.
- SQLCipher, Keystore, backup/extraction controls and network validation remain outside scope.

## 13. Final disposition

The identified B08-B blockers concerning startup approval, Pillar B persistence boundaries, approximate handoff dates and file-backed migration/deletion evidence were addressed with narrow implementation and tests.

B08-B is ready for independent repository review. It is not independently accepted. B08-C, B08-D, B08-E and B08-F were not started.
