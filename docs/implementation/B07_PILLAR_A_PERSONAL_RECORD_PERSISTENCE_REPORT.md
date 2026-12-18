# SANAD B07 — Pillar A Personal Record Persistence and Lifecycle

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B07  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Date:** 2026-12-14

## 1. Initial repository state

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Staged files: 0
- Modified tracked files: 147
- Deleted tracked files: 30
- Tracked changed files: 177
- Untracked files: 911

B07 preserved the pre-existing worktree. No reset, clean, checkout, stash, commit or staging occurred.

## 2. Research and schema inspected

Inspected:

- SANAD master synthesis and approved scope
- P6-OQ-010, P6-OQ-011, P6-OQ-012, P6-OQ-013 and P6-OQ-016
- REQ-P1-07
- B02 database and architecture audits
- B03 route/deletion audits
- B04 and B05 implementation reports
- B06 domain contracts and serialization report
- Migration 1–13 source
- `NurseIncident`, `AesDeclaration`, care-plan, milestone, reminder and OH coordination models
- Existing database migration and upgrade tests

Programme I was not reconstructed.

## 3. Existing database architecture

Two persisted exposure representations existed:

1. **Historical/institutional `aes_declarations`**
   - Reference-number-oriented
   - Institutional lifecycle states
   - Administrative review/correction data
   - Historical `sexual_assault` compatibility

2. **User-owned `nurse_incidents`**
   - Owner-scoped
   - Exact/approximate/unknown date and time
   - Exposure type and setting fields
   - First-aid checklist
   - Source-context status
   - Existing care-plan/reminder relationships

B07 extended `nurse_incidents` as the smallest coherent personal-record persistence boundary. It did not create a competing personal-record table or merge historical declarations into the personal lifecycle.

## 4. Migration 14

Migration 14 is an additive append-only migration.

It adds:

- `personal_lifecycle`
- `body_fluid_category`
- `exposure_setting`
- `user_pep_note`
- `pep_note_owner`
- `personal_lifecycle_changed_at`
- `closed_at`

Migration 14 also:

- preserves existing incident rows;
- maps existing `recorded` incidents to personal lifecycle `recorded`;
- maps existing `draft` incidents to personal lifecycle `draft`;
- maps incidents with care plans to `under_follow_up`;
- derives exposure setting from existing `nursing_activity` where possible;
- defaults unknown categories explicitly;
- does not add timestamps implicitly to historical rows beyond existing `updated_at`;
- does not modify historical declaration rows.

It did not edit migrations 1–13.

The new current schema version is 14.

## 5. Persistent personal lifecycle

The database now persists:

- `draft`
- `recorded`
- `under_follow_up`
- `closed`

Lifecycle transitions enforced:

- `draft -> recorded`
- `recorded -> under_follow_up`
- `recorded -> closed`
- `under_follow_up -> closed`
- closed records cannot transition onward

Closing does not delete a record and sets `closed_at`.

## 6. Known, unknown and not-provided behavior

Existing date/time precision fields preserve:

- exact
- approximate
- unknown
- legacy

Migration 14 adds explicit body-fluid and setting states:

- body fluid: `blood`, `potentially_infectious_body_fluid`, `unknown`
- setting: `patient_care`, `specimen_handling`, `device_disposal`, `cleaning`, `other`, `unknown`

`unknown` is a real value rather than a nullable default.

Nonessential unknown values remain eligible for draft persistence.

Invalid enum values are rejected at the database/domain boundary.

## 7. `sexual_assault` compatibility

The active personal exposure contract accepts only:

- `percutaneous_exposure`
- `mucocutaneous_exposure`
- `other`

`sexual_assault` is not accepted for creation or update of a new personal record.

Historical institutional declarations preserve the original SQL value unchanged.

B07 did not:

- map historical `sexual_assault` to `other` in persistent storage;
- rewrite migrations 3 or 5;
- erase historical records;
- reinterpret the historical meaning.

The declaration form normalizes legacy hydrated values to `other` only for active form state.

## 8. PEP note provenance

The personal incident fields now include:

- `user_pep_note`
- `pep_note_owner = 'user'`

The database rejects any `pep_note_owner` value other than `user`.

The PEP note is not:

- a clinician assessment;
- a protocol instruction;
- a PEP recommendation;
- automatically serialized into a Pillar A-to-Pillar B handoff.

## 9. User-initiated deletion

`deletePersonalExposureRecord` requires:

- owner authorization;
- explicit `confirmedByUser=true`;
- matching record ID.

Closing a record does not delete it.

Deletion is blocked if a care plan still depends on the incident.

The implementation does not:

- expire records automatically;
- delete closed records;
- cascade-delete care plans;
- silently remove related reminders or milestones.

## 10. Existing Pillar B behavior

Preserved and tested:

- care plans
- milestone persistence
- follow-up reminders
- OH coordination repository behavior
- follow-up events
- role projections
- migration 12/13 behavior

Migration 14 maps existing care-plan-linked incidents to `under_follow_up` only in the new personal lifecycle field.

It does not alter care-plan lifecycle or coordination status.

## 11. Database mapping

`NurseIncidentDraft` now accepts the approved personal persistence fields.

Create/update methods:

- normalize explicit `unknown` and default body-fluid/setting values;
- validate enum values;
- validate PEP note text and owner;
- preserve owner and idempotency identity;
- reject invalid record transitions;
- update lifecycle metadata and closure timestamps transactionally.

Migration-aware create/update logic preserves compatibility with databases reflecting versions before migration 14.

## 12. Files modified or created

### Created

- `src/core/database/__tests__/migration14-personal-exposure-record.test.ts`

### Modified

- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/types.ts`
- `src/core/database/index.ts`
- `src/core/index.ts`
- `src/core/database/__tests__/database.test.ts`
- `src/core/database/__tests__/migration8.test.ts`
- `src/core/database/__tests__/migration9.test.ts`
- `src/core/database/__tests__/migration11-nurse-incidents.test.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/core/database/__tests__/migration13-incident-uncertainty.test.ts`
- `src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts`

No migration files 1–13 were edited.

No package manifest or lockfile was intentionally changed by B07.

No Android native file was intentionally changed by B07.

## 13. Tests

Migration 14 tests cover:

- v13 to v14 upgrade
- historical declaration preservation
- historical `sexual_assault` preservation
- known and unknown field round trips
- user-owned PEP note round trip
- draft to recorded transition
- recorded to under-follow-up transition
- under-follow-up to closed transition
- invalid transition rejection
- unconfirmed deletion rejection
- confirmed deletion
- closure without deletion
- deletion blocked by dependent care plans

Migration suites 12–14 pass together.

## 14. Test results

B06 baseline:

- 100 suites
- 1,651 tests

B07 final:

- **101 suites passed**
- **1,655 tests passed**
- **0 snapshots**
- **82.825 seconds**

The suite increased by 4 tests.

`npm run typecheck`: passed.

`npm run lint`:

- 0 errors
- 326 warnings

## 15. Migration integrity

Migration 1–13 remain unchanged.

Migration 14:

- is appended after migration 13;
- is idempotent through `ALTER TABLE` behavior and schema-version tracking;
- runs in the existing transaction wrapper;
- preserves existing rows;
- preserves foreign keys and care-plan relationships;
- upgrades v13 databases and fresh databases.

Fresh database initialization applies versions 1–14.

## 16. Security and privacy

Preserved:

- owner-scoped SQL queries;
- parameterized SQL;
- no source-patient identity fields;
- no T0/T1 identifiers;
- no institutional reviewer identity fields;
- no PEP recommendation engine;
- no personal PEP note transfer to B-to-B or OH APIs.

No SQLCipher or Android security configuration was changed.

## 17. Remaining limitations

- The UI does not yet expose all migration 14 fields.
- Body-fluid category, exposure setting and PEP note have persistence support but require a dedicated UI/UX batch if owner-approved.
- The handoff workflow remains deferred.
- A user can close an incident; automatic care-plan synchronization to `under_follow_up` exists only through migration and not through a complete workflow API.
- Historical institutional declarations remain in the separate declaration tables and are not converted into personal lifecycle records.
- Native Android/runtime verification remains deferred to B22.

## 18. B03 and B06 backlog status

No retired Admin/CAPA route was restored.

No Academy Missions or standalone Help Glossary route was restored.

Deferred:

- complete Pillar A-to-Pillar B handoff UI
- coordination status integration
- OH/care-plan continuity UI
- retained Pillar B regression recovery beyond existing repository tests

## 19. Repository final state

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Staged: 0
- Modified tracked: 147
- Deleted tracked: 30
- Tracked changes: 177
- Untracked: 913

Note: The repository HEAD field is SHA `6613859de9978f0de6ad048cfd758fcd26a70a35`; no commit was created.
