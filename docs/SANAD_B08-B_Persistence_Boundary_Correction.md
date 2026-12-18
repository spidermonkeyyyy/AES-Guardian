# SANAD B08-B - Persistence Boundary Correction and Evidence Completion

**Date:** 2026-12-15
**Batch:** B08-B
**Agent:** GitHub Copilot
**Mode:** Authorized targeted implementation, audit and validation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Mandatory source gate

The three mandatory sources were accessible and reviewed completely:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

The Markdown and DOCX engineering blueprints were substantively equivalent. Applicable approved decisions P6-OQ-010 through P6-OQ-013 and P6-OQ-016 were preserved. Academy and Programme II-IV boundaries were consulted. Programme I was not reconstructed.

## 2. Initial state and worktree preservation

The repository remained on `migration/aes-guardian` at the current HEAD. The worktree was heavily dirty before this correction. Migration 15 and the original B08-B report were preserved. Existing unrelated dirty files were not reset, cleaned, restored or deleted.

## 3. Pillar B field-level persistence audit

### `care_plans`

| Field | Classification | P6-OQ-012 disposition |
|---|---|---|
| `id` | Technical metadata | Permissible technical identifier |
| `incident_id` | Personal linkage / technical metadata | Legacy; migration 15 permits NULL and deletion no longer cascades |
| `owner_user_id` | Ownership metadata | Permissible technical ownership |
| `assigned_clinician_user_id` | Ownership metadata | Permissible technical ownership |
| `plan_version` | Protocol provenance | Permissible where an exact approved protocol approval record exists |
| `referent_type` | Clinician-derived metadata | Transient clinician content; existing historical rows may be preserved but not newly activated without approval |
| `orientation_status` | Clinician-derived content | Prohibited as broad persistent clinician output under P6-OQ-012 |
| `consultation_occurred/date/provenance` | Clinician/user-confirmed state | Persist only as approved user-confirmed state if applicable; broad clinician-derived output remains provisional |
| `j0_serology_status/completed_at/provenance` | Clinician-derived content | Prohibited persistent clinician output unless a later approved clinical-workflow decision is documented |
| `j15_indicated/condition_note` | Clinician-derived content | Prohibited persistent clinician output; J15 remains conditional |
| `clinician_private_note` | Clinician-derived private content | Transient/provisional; must not become a personal-record copy |
| `is_synthetic` | Synthetic/technical metadata | Synthetic fixture metadata only |
| timestamps | Technical metadata | Permissible technical metadata |

### `follow_up_milestones`

| Field | Classification | P6-OQ-012 disposition |
|---|---|---|
| `milestone_code` | Clinician-defined code / user milestone state | Codes may identify user-owned state, but do not authorize target dates |
| `target_date` | Clinician-derived target date | Transient; never inferred from J0/J15/M1.5/M3 offsets |
| `status` | Mixed clinician/user state | Existing status is historical; no universal schedule |
| `completed_at` | Event metadata | Permissible only for an actual user-confirmed or clinician-confirmed event |
| updater role/user | Technical/provenance metadata | Permissible provenance metadata |
| timestamps | Technical metadata | Permissible technical metadata |

### `care_follow_up_reminders`

| Field | Classification | P6-OQ-012 disposition |
|---|---|---|
| `owner_user_id` | User ownership | Permissible |
| `milestone_id` | Relationship metadata | Permissible technical relationship |
| `category` | Evaluated reminder state | User/reminder state; valid only for an existing target date |
| `target_date` | Clinician-derived date or linked state | No persistence without a clinician-provided approved target date |
| `title_key/message_key` | Generic localization metadata | Not personal data; clinician clinical content must not be persisted |
| `is_read/read_at` | User-owned reminder state | Permitted |
| `idempotency_key` | Technical metadata | Permitted |
| timestamps | Technical metadata | Permitted |

### Existing historical/synthetic records

Existing care-plan, milestone and reminder rows are treated as legacy/synthetic implementation state and are preserved. The correction does not indiscriminately delete or rewrite their historical meaning.

New pending care plans are blocked. No approved protocol exists in the repository, so no clinical activation is available.

## 4. Root causes and corrections

- Partial incident updates no longer reset `personal_lifecycle`.
- Migration 15 decouples the personal incident relationship while preserving clinician care-plan and milestone rows.
- Repeated confirmed deletion is safe and idempotent.
- Read and unread reminders are both deleted for the affected care plan.
- Migration 16 adds a minimal durable Pillar A-to-B handoff projection containing only the exact allowlist plus ownership, incident linkage and confirmation timestamp.
- Repeated handoff acceptance uses one unique row per owner/incident and updates only the allowlisted fields.
- Declining handoff performs no database write and leaves Pillar B unchanged.
- Care-plan activation remains blocked unless exact protocol approval data is matched.
- Fixed J0 offset inference was removed for milestone activation.
- J15 remains conditional.

## 5. Deletion transaction and relationship integrity

Confirmed deletion:

1. Requires `confirmedByUser === true`.
2. Requires the requesting user role and matching incident ownership.
3. Deletes all reminders linked to the affected care plan, regardless of read state.
4. Sets the care plan's `incident_id` to NULL.
5. Hard-deletes the personal incident and cascades/deletes its handoff projection.
6. Preserves unrelated clinician care-plan and milestone records.

The transaction is atomic. If the incident is absent, confirmed deletion returns safely without side effects. The operation does not use soft deletion or automatic expiry.

The retained care plan may contain clinician-private content and clinician-confirmed status fields, but it no longer retains the incident linkage or approved personal exposure fields. The migration test verifies that the retained care-plan/milestones remain while personal incident rows, reminders and handoff state are removed.

## 6. Handoff behavior

The database workflow creates one allowlisted handoff record containing:

- `exposure_type`
- `exposure_date`
- `body_fluid_category`

It also stores technical `owner_user_id`, `incident_id`, and confirmation time. It does not store PEP notes, free text, source-patient identity, institutional metadata or other personal fields.

Acceptance requires explicit confirmation and valid exposure type/date. Unknown body-fluid category is preserved as `unknown`. Missing or approximate-only dates are rejected. Repeated acceptance updates the same unique owner/incident row and does not duplicate state. The UI's decline action performs no write.

The receiving Pillar B read method returns only the confirmed allowlist. It does not copy or reverse-synchronize the Pillar A incident record.

## 7. Protocol approval enforcement

Migration 15 creates `protocol_approval_records`.

`createCarePlan` now requires:

- exact matching protocol version;
- exact matching reviewer name;
- exact matching reviewer role;
- exact matching approval date;
- valid YYYY-MM-DD approval date.

It also rejects activation when the approval table is unavailable. Pending protocol names and arbitrary version strings do not activate. The live clinician screen uses a pending version and therefore cannot create an approved plan until genuine reviewer data exists.

No protocol approval record or clinical approval was fabricated.

## 8. Migration 15

Migration 15:

- preserves migration 1-14;
- adds protocol approval records;
- rebuilds care plans, milestones and reminders;
- makes `care_plans.incident_id` nullable;
- removes cascade deletion from personal incident to clinician care-plan records;
- recreates indexes.

Migration 16 then adds the minimal handoff table.

Rollback limitations: no destructive data wipe or reset was added. Migration failure is rolled back by the existing transaction wrapper. A data-preserving application rollback would require a separate later migration; it was not invented in this batch.

## 9. Genuine file-backed migration evidence

Executed with `NativeSQLiteAdapter` and a real temporary SQLite database file:

- A real schema-v14 database was initialized.
- Representative nurse incident, care plan, four milestones, and read/unread reminders were inserted.
- The database was closed and reopened.
- Migrations 15 and 16 applied.
- Existing rows and indexes were preserved.
- `PRAGMA foreign_key_check` was empty.
- Confirmed incident deletion nulled `incident_id`, deleted both reminder rows, preserved four milestones, and removed the incident.
- Repeated deletion succeeded safely.
- A separate migration-15 failure test injected invalid SQL and verified no legacy rebuild table remained and version 15 was not recorded.

This is genuine file-backed SQLite evidence, not only mocked or in-memory evidence.

## 10. Exact test commands

Passed:

```text
npm test -- --runInBand src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration12-care-plans.test.ts src/core/domain/__tests__/b06-domain-contracts.test.ts
```

Result: 4 suites passed, 22 tests passed.

## 11. Typecheck and lint

- `npm run typecheck`: passed.
- `npm run lint`: exit success, 327 warnings and 0 errors.

## 12. Changed files

- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/types.ts`
- `src/core/database/__tests__/database.test.ts`
- `src/core/database/__tests__/migration11-nurse-incidents.test.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/core/database/__tests__/migration13-incident-uncertainty.test.ts`
- `src/core/database/__tests__/migration14-personal-exposure-record.test.ts`
- `src/core/database/__tests__/migration15-file-backed.test.ts`
- `src/core/database/__tests__/migration8.test.ts`
- `src/core/database/__tests__/migration9.test.ts`
- `src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts`

The original B08-B report was not overwritten.

## 13. Remaining limitations

- Existing historical care-plan and milestone rows remain in provisional legacy tables; their old broad clinician-derived fields were not silently wiped or rewritten.
- No genuine approved protocol is present, so clinical activation remains unavailable.
- There is no clinician approval administration UI.
- The UI decline path is confirmation-only and performs no persistence write, as required.
- No native, APK, Gradle, emulator or device checks were performed.
- SQLCipher, Keystore, backup/extraction controls and network validation remain outside scope.

## 14. B08-C onward dependencies

B08-C depends on migration 15/16 stability and the fact that the deletion/handoff state no longer introduces a hidden personal-data copy. B08-D and later stages should use the appended migration chain and file-backed evidence as their starting point.

B08-B is not independent acceptance. B08-C, B08-D, B08-E and B08-F were not started.
