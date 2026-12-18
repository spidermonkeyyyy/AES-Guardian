# SANAD — UX & Interaction Quality — Batch E24
## Nurse Incident Detail, Care Status Clarity and Clinician Orientation

**Outcome:** recorded nurse incidents now have a focused detail route, draft
and recorded rows are visually and interactively distinct, Personal Care
distinguishes drafts from recorded care, and clinician plan creation shows
incident context and requires confirmation.

## Preservation

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Batch date: 2026-12-03
- Welcome and Access screens were not changed.
- SANAD identity, logo, green visual identity and navigation architecture were
  preserved.
- No SQLite schema, migration, fixture, existing record or existing draft was
  changed.
- No build, commit, push, fetch, reset, clean, stash, branch switch or app-data
  reset was performed.
- Existing worktree changes and generated Android/Gradle files were preserved.

## Classification summary

| Item | Classification | Result |
|---|---|---|
| Nurse recorded incident identification | **REPRODUCED** | Recorded rows now identify “personal event,” date/time, and local saved status; they open detail. |
| Nurse draft identification | **REPRODUCED** | Draft rows use the existing local-draft label and are not presented as selectable recorded incidents. |
| Opening the correct recorded incident | **REPRODUCED** | Added a focused `nurseIncidentDetail` route keyed by incident ID and owner-checked database lookup. |
| Nurse local recording status | **REPRODUCED** | Detail explicitly says “Saved locally”; no clinical-review status is invented. |
| Care-plan assignment visibility | **REPRODUCED** | Nurse detail reports either that a plan is assigned or that no plan is assigned. |
| Next available nurse action | **REPRODUCED** | Detail links to Personal Care; draft cards continue to the existing capture recovery action. |
| Multiple-draft UX | **REQUIRES PRODUCT DECISION** | Multiple drafts remain possible, but no explicit multi-draft selector was added. |
| Care-status empty states | **REPRODUCED** | Recorded/draft states, no-plan, plan-assigned and existing statuses are now separated. |
| Clinician incident summary | **REPRODUCED** | Unassigned plan creation now shows local reference, date, time, exposure and circumstances. |
| Clinician statuses | **REPRODUCED** | Existing plan/milestone statuses remain intact and are labeled as existing status values. |
| Plan-creation confirmation | **REPRODUCED** | The real `AesButton` now opens an existing confirmation dialog; cancel prevents mutation. |
| Plan associated with correct incident | **REPRODUCED** | Creation still submits `{ incident_id: unassigned.id }` after confirmation. |
| Nurse sees assigned plan | **REPRODUCED** | Existing care-plan loading is owner-scoped and remains visible in Personal Care. |
| Android runtime navigation | **NOT TESTABLE** | No emulator or physical device was available. |

## 1. Nurse care journey audit

### Nurse care hub

Before:

- rows showed either “personal event” or draft,
- draft and recorded rows had the same static row presentation,
- recorded rows were not selectable,
- the hub did not expose incident date/time consistently,
- it was not possible to open a recorded incident detail.

After:

- draft rows remain non-selectable and identify the resume action,
- recorded rows are real buttons with a dedicated incident ID,
- recorded rows show date/time and local saved status,
- a recorded row navigates to a nurse incident detail,
- no clinical-review or approval language was added.

### Nurse incident detail

Added `NurseIncidentDetailScreen`.

The detail uses:

- `getNurseIncidentById(incidentId, ownerUserId)`
- `listNurseCarePlans(ownerUserId)`
- the existing incident date/time, exposure, circumstances and local status
- a plan-assigned versus no-plan message
- a next action into Personal Care

It rejects drafts, inaccessible incidents and unavailable data with the existing
care load error rather than displaying a fabricated record.

### Personal Care

Personal Care now distinguishes:

- draft incidents with a local-draft label and capture action,
- recorded incidents with local-recorded/event information,
- no care plan with the existing no-plan message,
- assigned plans with existing consultation/J0/J15/milestone controls,
- no incidents with the existing empty state.

It does not add clinical review or approval status.

## 2. Incident-detail and draft-discoverability findings

### Recorded incident

A recorded incident can now be identified and opened from the nurse care hub.
The detail is owner-checked and only permits a recorded incident to render.

### Draft

A draft remains visible in the hub and can be resumed through the existing
capture route. The hub does not make an older draft a wrong or misleading
recorded incident.

No explicit draft record detail was added, preventing a false clinical or
recording-status interpretation.

### Multiple drafts

Static source behavior remains unchanged:

- capture restores the newest draft selected by `updated_at DESC, id DESC`,
- the “New capture” action can restore an existing draft,
- the nurse cannot select a particular older draft,
- the care hub shows each draft row but does not provide per-draft detail or
  resume targeting.

**Recommendation:** preserve existing draft records and do not create a new
draft-selection workflow in this batch. A future product decision should
define:

- whether opening capture must always offer the newest draft,
- whether a new capture can create a second draft,
- how a nurse identifies or resumes a particular older draft,
- whether draft age/last-edited metadata should be shown.

## 3. Nurse status and empty-state audit

The existing care states are now more distinct:

| Situation | Existing UI meaning |
|---|---|
| No incident | “No events recorded yet” / existing nurse care empty state |
| Draft exists | Local-draft label plus capture resume text |
| Recorded locally | “Saved locally” in nurse care/detail |
| No plan | Existing no-plan follow-up message |
| Plan exists | Personal Care shows existing plan controls and statuses |
| Milestone exists | Existing J0, J15, M1.5, M3 and timeline statuses |

No generic state is used to imply clinical review. The detail does not claim
submission, approval or clinical disposition.

## 4. Clinician orientation journey

### Queue

The clinician queue already separates:

- assigned care plans,
- unassigned recorded incidents.

The queue remains limited to synthetic recorded incidents and existing plans.

### Plan creation

For an unassigned incident, the detail now shows:

- local incident reference `#id`,
- incident date if present,
- incident time if present,
- exposure category if present,
- circumstances if present,
- J0 date control,
- J15 conditional text,
- real “Create follow-up plan” button.

Unavailable incident fields are omitted rather than fabricated.

The existing unassigned query was extended only to include existing
`incident_time` and `circumstances` columns. No schema or migration changed.

### Duplicate heading audit

The detail retains one `Care plan`/`Plan de prise en charge` page title and
does not add another page-level copy.

### Assigned plan

The existing assigned-plan route remains unchanged and opens the plan detail
with consultation, J0, J15 and milestone controls.

## 5. Plan-creation interaction

Pressing “Create follow-up plan” now opens `AesConfirmDialog`.

Confirm:

- requires the incident and clinician context to remain valid,
- preserves the busy lock,
- creates the plan with the selected `unassigned.id`,
- replaces detail with the created care-plan detail.

Cancel:

- closes the dialog,
- does not call `createCarePlan`,
- leaves the selected incident unchanged.

Repeated confirm taps remain guarded by the existing `busyLockRef`.

## 6. Navigation audit

Static route additions:

- `nurseIncidentDetail -> nurse ID`
- owner guard route for nurse mode
- localized native stack title
- directional Back button support

Existing route access inventory now classifies the detail as
`CLINICAL_NURSE`.

Android opening/return, repeated taps and confirmation behavior remain
unverified by device evidence.

## 7. Tests

### Commands

```powershell
npm run typecheck
npm test -- --runInBand src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx src/navigation/__tests__/AppNavigator.academy-security.test.tsx
npm test -- --runInBand src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx
git diff --check
```

### Results

- TypeScript: **PASS**
- Targeted nurse/clinician/navigation suites: **3 suites, 42 tests passed**
- Clinician confirmation suite rerun: **4 tests passed**
- `git diff --check`: **PASS**

Existing React Reanimated `act(...)` console warnings remain visible in nurse
test output but do not fail the suites.

## 8. Files modified

### Source

- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
  - nurse care hub recorded-row navigation,
  - draft/recorded differentiation,
  - nurse incident detail screen.
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`
  - draft versus recorded card distinction,
  - existing capture action for drafts.
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
  - incident summary,
  - plan-confirmation dialog,
  - cancel and repeated-tap protection.
- `src/features/aes-guardian/index.ts`
  - exports nurse incident detail.
- `src/navigation/routes.ts`
  - adds `nurseIncidentDetail`.
- `src/navigation/AppNavigator.tsx`
  - registers nurse detail route and guard.
- `src/navigation/DirectionalStackBackButton.tsx`
  - adds detail stack title.
- `src/navigation/academy-access.ts`
  - adds nurse route-access inventory.
- `src/core/database/types.ts`
  - adds optional incident summary fields to clinician projection.
- `src/core/database/AesGuardianDatabase.ts`
  - includes existing incident time/circumstances in unassigned queue query.
- `src/localization/index.ts`
  - adds draft, plan-assignment and plan-confirmation copy.

### Tests

- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`

No database schema, migration, fixture or existing-record source file was
modified.

## 9. Android limitations

No Android emulator or physical device was connected. Therefore E24 does not
claim:

- on-device detail Back behavior,
- on-device confirmation appearance,
- system status-bar or keyboard behavior,
- repeated-tap behavior in a real Android runtime,
- nurse-to-clinician context transitions,
- screenshot-based before/after acceptance.

## 10. Product decisions required

1. Confirm whether nurses may create multiple drafts.
2. Decide whether a “New capture” action should always resume the newest draft
   or explicitly offer a new draft.
3. Decide whether nurses need a per-draft list or detail screen.
4. Decide whether draft last-edited date/time should be displayed.
5. Decide whether Personal Care should expose a dedicated “next action” label
   when no plan exists.
6. Confirm that “care plan assigned” wording is sufficient or whether a
   clinically approved status label is required.

## 11. Clinical-supervisor decisions required

1. Clinical meaning and approved wording for incident circumstances in the
   clinician summary.
2. Whether J0, J15, M1.5 and M3 labels are approved clinical follow-up
   milestones in this product context.
3. Whether clinician plan creation is a synthetic administrative workflow
   only or represents an approved clinical follow-up artifact.
4. Whether a plan exists should imply no clinical decision or recommendation
   unless explicitly approved.

No clinical recommendation or follow-up decision was implemented.

## Exit status

E24 adds focused nurse incident detail and plan-context clarity using existing
models, navigation and care-plan statuses. It does not alter SQLite structure
or existing records and does not invent clinical review states.
