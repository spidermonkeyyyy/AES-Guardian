# SANAD B08-B - Migration 17 File-Backed Provenance Verification

**Date:** 2026-12-15
**Batch:** B08-B continuation
**Agent:** GitHub Copilot
**Mode:** Targeted audit, testing and narrow correction
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Mandatory source gate

All three mandatory sources were accessible:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx`

The engineering blueprints were substantively compared and applicable P6-OQ-012 historical/provenance boundaries were preserved. The Academy and Programme II-IV materials were consulted. Programme I was not reconstructed.

## 2. Migration 17 schema changes

Migration 17 adds:

- `approved_protocol_version TEXT`
- `approval_reviewer_name TEXT`
- `approval_reviewer_role TEXT`
- `approval_date TEXT`
- `creation_approval_authorized INTEGER NOT NULL DEFAULT 0`
- index `idx_care_plans_protocol_provenance`

Migration 17 is append-only. Migrations 1-16 were not modified.

## 3. Genuine file-backed 16 to 17 upgrade

Test file:

- `src/core/database/__tests__/migration17-file-backed.test.ts`

The test:

1. Initializes a real temporary SQLite file only through migration 16.
2. Creates two historical care plans with different versions.
3. Creates clinician-derived fields, milestones and read/unread reminder rows.
4. Inserts synthetic and nonsynthetic historical records.
5. Closes the database.
6. Reopens it and runs the real initialization/migration path through version 17.

Verified after reopening:

- Schema version ends at 17.
- Existing care-plan versions remain unchanged.
- Both historical care plans have `creation_approval_authorized = 0`.
- `approved_protocol_version`, reviewer name, reviewer role and approval date are all null.
- Existing clinician private notes and referent values remain stored in the historical rows.
- Two milestones remain.
- Two reminders remain.
- Foreign-key check is empty.
- Protocol provenance index exists.

No migration 1-16 artifact was rewritten or deleted.

## 4. Later approval non-retroactivity

The file-backed test introduces synthetic approval data for `PV-HIST-A` only after migration 17.

Startup verification succeeds with the synthetic record.

The existing historical plan remains:

- `creation_approval_authorized = 0`
- `approved_protocol_version = NULL`
- no reviewer snapshot
- no approval date snapshot

Its nurse projection is sanitized:

- `plan_version = HISTORICAL_UNVERIFIED`
- `referent_type = null`
- consultation state pending/null
- milestone target date null
- milestone status not applicable

Reminder targets exclude the historical row.

## 5. New approved care-plan provenance

The same file-backed test creates a new incident and care plan under `PV-HIST-A` using the exact synthetic approval values.

The stored row records:

- `creation_approval_authorized = 1`
- `approved_protocol_version = PV-HIST-A`
- `approval_reviewer_name = Dr Synthetic Later`
- `approval_reviewer_role = Physician`
- `approval_date = 2026-12-01`

The historical row remains unauthorized even though the new row has the same version.

## 6. Invalid activation variants

The file-backed creation test covers:

- startup verification failure/no approval record;
- version mismatch;
- reviewer mismatch;
- reviewer-role mismatch;
- invalid approval date;
- exact valid approval success.

Only exact valid approval succeeds and stores the five-field authorization snapshot.

## 7. Repeatability

In the file-backed suite:

- `initialize()` is called repeatedly after upgrade;
- migration 17 is not reapplied;
- historical authorization remains zero;
- valid new-plan provenance remains unchanged.

The applied migration list is exactly 1-17.

## 8. Migration 17 failure rollback

A dedicated file-backed test injects invalid migration-17 SQL.

It verifies:

- initialization rejects;
- last applied version remains 16;
- approved provenance columns are absent;
- no partial care-plan rebuild artifact remains;
- foreign-key check remains empty.

## 9. Historical read boundary

The test verifies:

- Nurse care-plan projection sanitization;
- reminder target exclusion;
- `referent_type = null`;
- historical clinical fields remain unavailable as current guidance;
- PDF and clinician regressions continue to pass.

## 10. Exact test commands

```text
npm test -- --runInBand src/core/database/__tests__/migration17-file-backed.test.ts

npm test -- --runInBand src/core/database/__tests__/migration17-file-backed.test.ts src/core/database/__tests__/protocol-startup-approval.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration12-care-plans.test.ts src/features/aes-guardian/__tests__/incident-summary-pdf.test.ts
```

Results:

- Migration 17 dedicated suite: 3 tests passed.
- Combined suite: 6 suites passed, 36 tests passed.
- 0 failures.

## 11. Typecheck and lint

- `npm run typecheck`: passed.
- `npm run lint`: 0 errors and 331 warnings.

## 12. Files inspected or created

Created:

- `src/core/database/__tests__/migration17-file-backed.test.ts`

This report.

Existing migration 17 implementation and earlier B08-B reports were preserved and not overwritten.

## 13. Remaining limitations

- Synthetic approval fixtures are test data, not real clinical approval.
- No real reviewer authority or institutional approval process was invented.
- No APK, Gradle, emulator or device validation was performed.
- SQLCipher, Keystore, backup/extraction and network validation remain outside scope.

## 14. Final disposition

Genuine file-backed migration 16 → 17 upgrade, new-plan provenance persistence, non-retroactivity and migration-17 rollback behavior are verified.

Migration 17 and the creation-time authorization boundary are ready for independent review. Independent acceptance is not claimed. B08-C through B08-F remain unauthorized.
