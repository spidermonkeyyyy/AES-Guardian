# SANAD B06 — Domain Contracts, Validation and Serialization Report

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B06  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Date:** 2026-12-14

## 1. Outcome

B06 adds a pure domain-contract layer for Pillar A, the Pillar A-to-Pillar B handoff, and Pillar B care-plan provenance.

Implemented:

- exact personal exposure lifecycle and transition rules;
- known/unknown/not-provided typed values;
- active and legacy exposure classifications;
- retirement of `sexual_assault` from active user selection and active validation;
- legacy `sexual_assault` read/deserialization compatibility;
- explicit user-confirmed handoff limited to three fields;
- clinician-derived protocol provenance validation;
- deterministic serialization and handoff JSON;
- structured Pillar A, deletion and handoff validation results.

No database migration, UI redesign, clinical protocol engine or APK/Gradle build was introduced.

## 2. Initial repository state

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Staged files: 0
- Modified tracked files: 147
- Deleted tracked files: 30
- Tracked changed files: 177
- Untracked files: 910

The pre-existing worktree remained dirty. B06 did not reset, clean, stash or overwrite unrelated work.

## 3. Research reconciled

Inspected:

- SANAD master synthesis and approved scope.
- Master requirements and decision register.
- P6-OQ-010, P6-OQ-011, P6-OQ-012, P6-OQ-013 and P6-OQ-016.
- REQ-P1-07 unknown/approximate information requirements.
- `sexual_assault` legacy and deactivation findings.
- B02, B03, B04, B05 and B13 reports.
- Existing `NurseIncident`, `AesDeclaration`, care-plan, milestone, reminder and coordination types.
- Live database implementation and migration chain.

Programme I was not reconstructed.

## 4. Existing live domain architecture

Before B06, the live repository had two separate representations:

- Institutional-style `AesDeclaration` and `DeclarationStatus`:
  - `draft`
  - `submitted`
  - `under_review`
  - `correction_requested`
  - `resubmitted`
  - `closed`
- New nurse-incident and care-plan model:
  - incident status `draft | recorded`
  - care-plan milestones J0/J15/M1.5/M3
  - clinician-private notes
  - follow-up reminders

Existing database code also:

- accepted `sexual_assault` in `AES_INCIDENT_TYPES`;
- rendered it in the declaration form;
- preserved it in legacy migration SQL;
- represented source context with `not_recorded`, `unknown` and `context_only`;
- already distinguished exact, approximate, unknown and legacy date/time precision;
- allowed approximate and unknown information for draft incident capture.

## 5. Added Pillar A domain contract

Created `src/core/domain/pillarA.ts`.

### Lifecycle

The domain contract defines exactly:

- `draft`
- `recorded`
- `under_follow_up`
- `closed`

Transitions:

- `draft -> recorded`
- `recorded -> under_follow_up`
- `recorded -> closed`
- `under_follow_up -> closed`
- no transition out of `closed`

This contract is separate from institutional declaration lifecycle and care-plan lifecycle.

### Unknown/incomplete representation

Uses:

- `{ state: 'known'; value: T }`
- `{ state: 'unknown' }`
- `{ state: 'not_provided' }`

This distinguishes:

- known value;
- explicitly unknown value;
- not yet provided;
- invalid value.

Unknown and not-provided exposure data remain soft warnings rather than automatic record invalidation where they are nonessential.

### Exposure fields

The contract includes:

- exposure date
- exposure time
- active exposure type
- body-fluid category
- source status
- exposure setting
- user-owned PEP note

It excludes:

- source-patient identity
- source-patient identifiers
- T0/T1 identifiers
- institutional reference numbers
- reviewer identity
- administrative statuses
- clinical risk scores

### PEP note boundary

`PersonalPepNote` explicitly has:

- `source: 'user'`
- `state: 'not_provided' | 'provided'`

It is not a clinician assessment or protocol instruction.

## 6. `sexual_assault` compatibility

The active `AesIncidentType` and `AES_INCIDENT_TYPES` now contain only:

- `percutaneous_exposure`
- `mucocutaneous_exposure`
- `other`

`sexual_assault` remains available only through:

- `LegacyAesIncidentType`
- `LegacyExposureType`
- legacy read/deserialization helpers

Declaration form active selection no longer renders it.

Legacy declaration values are normalized to `other` when hydrated into the active UI form.

Database migration 1–13 SQL remains unchanged.

The migration-chain compatibility remains because migrations 3 and 5 historically allowed `sexual_assault` in the SQLite declaration schema. B06 does not rewrite or reinterpret those historical records.

## 7. User deletion semantics

Added `PersonalExposureDeletionRequest` and `validatePersonalExposureDeletion`.

Deletion requires:

- `confirmedByUser: true`
- stable `recordId`

No expiry, automatic closure deletion or silent cleanup is encoded.

Closed records remain until an explicit user confirmation is provided.

## 8. Pillar A-to-Pillar B handoff

Created `src/core/domain/handoff.ts`.

The handoff contains exactly:

- `confirmedByUser`
- `exposureType`
- `exposureDate`
- `bodyFluidCategory`

Validation rejects:

- missing confirmation;
- malformed exposure date;
- invalid exposure type;
- invalid body-fluid category;
- unknown extra fields;
- PEP notes;
- source identity;
- source identifiers;
- institutional metadata;
- full-record transfer objects.

Handoff serialization is deterministic and explicit.

No reverse synchronization or UI workflow was implemented in B06.

## 9. Pillar B domain boundary

Created `src/core/domain/pillarB.ts`.

Added clear types for:

- clinician-derived care plans;
- user-confirmed follow-up records;
- protocol provenance;
- approved versus unapproved protocol versions;
- clinician milestone provenance.

Clinician-derived milestones require:

- `origin: 'clinician_derived'`
- `provenance.state: 'approved'`
- a non-empty `protocolVersion`

Unapproved protocol-provenance milestones are rejected as active guidance.

No PEP decision engine, clinical risk score or protocol scheduler was added.

## 10. Serialization

Created `src/core/domain/serialization.ts`.

Personal record serialization:

- deterministic JSON property ordering;
- explicit domain values;
- no locale labels;
- no implicit timestamps;
- no source-patient fields;
- no T0/T1 identifiers;
- no institutional reference fields;
- legacy `sexual_assault` serialization is rejected for new records.

Legacy deserialization:

- `sexual_assault` is read as a legacy value;
- it cannot be serialized as a new active record;
- active types remain separate.

Handoff serialization uses an explicit key allowlist and rejects extra fields.

## 11. Files created

- `src/core/domain/pillarA.ts`
- `src/core/domain/pillarB.ts`
- `src/core/domain/handoff.ts`
- `src/core/domain/serialization.ts`
- `src/core/domain/index.ts`
- `src/core/domain/__tests__/b06-domain-contracts.test.ts`

## 12. Files modified

- `src/core/domain/pillarA.ts`
- `src/core/index.ts`
- `src/core/database/types.ts`
- `src/core/database/index.ts`
- `src/core/database/AesGuardianDatabase.ts`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationListScreen.tsx`
- `src/features/aes-guardian/__tests__/oh-coordination-detail-screen.test.tsx`

No new migration or UI batch was introduced.

## 13. Tests

Added 11 focused B06 tests:

- exact lifecycle transitions;
- known/unknown/not-provided distinction;
- invalid date/type rejection;
- legacy `sexual_assault` handling;
- explicit deletion confirmation;
- personal-record deterministic round-trip;
- prohibited handoff fields;
- handoff confirmation;
- deterministic handoff serialization;
- clinician-approved protocol provenance;
- rejection of unapproved milestone protocol provenance.

## 14. Test results

Previous baseline:

- 99 suites
- 1,640 tests

Final B06:

- **100 suites passed**
- **1,651 tests passed**
- **0 snapshots**
- **64.65 seconds**

The 11-test increase exactly matches the new B06 domain-contract suite.

Targeted B06 domain suite:

- **1 suite passed**
- **11 tests passed**

TypeScript:

- `npm run typecheck`: passed

ESLint:

- `npm run lint`: **0 errors**
- **326 warnings**

## 15. Migration 1–13 integrity

No migration file or migration SQL was modified.

Migration 1–13 integrity remains unchanged.

The migration chain retains historical `sexual_assault` SQL compatibility for old records, but B06 added no new migration and did not reinterpret legacy values.

## 16. B03 continuity backlog

The following remain explicitly deferred:

- exposed-professional coordination status integration;
- approved Pillar A-to-Pillar B handoff workflow;
- care-plan creation and incident handoff UI;
- milestone persistence coverage;
- nurse reminder display coverage;
- coordination status role-projection recovery;
- follow-up event UI coverage;
- duplicate coordination coverage;
- stale async refresh coverage.

No retired Admin/CAPA routes or screens were restored.

## 17. Repository preservation

Final state:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Staged: 0
- Modified tracked: 147
- Deleted tracked: 30
- Tracked changes: 177
- Untracked: 911

No prohibited repository operation occurred.

No APK, Gradle build or emulator operation occurred.

No package manifest or lockfile change was made by B06.

No database migration file was changed.

## 18. Limitations

- The database's nurse incident model still has only `draft | recorded`; persistence mapping for `under_follow_up | closed` remains a subsequent implementation concern.
- Body-fluid category is defined in the domain contract but is not yet a migrated SQLite field.
- PEP-related personal notes are represented in domain code but require the approved persistence/UI batch before physical storage.
- Clinician care-plan provenance is contract-validated but existing database plan creation still needs approved-protocol integration validation.
- Handoff workflow UI remains deferred.
- Institutional declaration lifecycle remains present in legacy database code; it is not an active personal-record lifecycle contract.
