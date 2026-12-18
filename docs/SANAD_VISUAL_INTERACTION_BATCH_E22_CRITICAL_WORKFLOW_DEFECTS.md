# SANAD — UX & Interaction Quality — Batch E22
## Critical Workflow Defect Reproduction and Minimal Corrections

**Outcome: focused source corrections PASS; Android runtime reproduction is
blocked because no Android device or emulator is currently connected.**

## Scope and preservation

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Batch date: 2026-12-03
- No Welcome or Access/role-entry implementation was changed.
- SANAD identity, logo, green visual identity, feature set, SQLite schema,
  migrations, fixtures, and clinical content were not changed.
- No build, commit, push, fetch, reset, clean, stash, branch switch,
  database reset, data deletion, or app-data overwrite was performed.
- Pre-existing worktree changes and generated Android/Gradle files were
  preserved.

## Classification summary

| Item | Classification | Result |
|---|---|---|
| Incident time field, keyboard variants | **NOT TESTABLE** | No emulator or physical Android device was connected; exact keyboard variants could not be exercised. |
| Android system Back from clinician event detail, five repetitions | **NOT TESTABLE** | No Android runtime was connected. Static navigation behavior was inspected but not reproduced. |
| Nurse care / My Care duplicate heading | **REPRODUCED** | The follow-up heading appeared twice in the same screen in source; the duplicate was removed. |
| Clinician assigned-follow-up duplicate title | **REPRODUCED** | The queue title appeared both as the page title and immediately before the assigned-plan section; the duplicate was removed. |
| Help/Glossary status-bar overlap | **REPRODUCED** | The screen lacked the existing top/bottom safe-area wrapper used elsewhere; a `SafeAreaView` wrapper was added. |
| Profile status-bar overlap | **REPRODUCED** | The screen lacked the existing top/bottom safe-area wrapper used elsewhere; a `SafeAreaView` wrapper was added. |
| Required source-context default | **REQUIRES SEPARATE DECISION** | Report-only: `not_recorded` is preselected, indistinguishable initially from an explicit answer, treated as a valid field state, and saved unless changed. |
| Existing synthetic incident draft | **NOT TESTABLE** | Static code confirms owner-filtered draft restore and a nurse record label, but the original runtime database could not be queried. |
| Leaving the incomplete incident form through “Ma prise en charge” | **NOT TESTABLE** | Static code shows debounce autosave and draft restoration, but runtime entered-value behavior could not be verified on Android. |
| Clinician-mode role boundary | **REPRODUCED** | The nurse profile has one explicit demo-mode button; it changes only the local synthetic role store and no institutional authorization mechanism exists. |
| Timezone and UTC behavior | **REQUIRES SEPARATE DECISION** | The model stores entered local `HH:MM` plus timezone ID/offset; no UTC conversion or date rollover conversion was found in the incident path. |

## A. Time-field keyboard

### Test conditions

Attempted:
- Emulator hardware-keyboard enabled: **NOT TESTABLE**, no running emulator
  was available.
- Emulator hardware keyboard disabled, software keyboard enabled:
  **NOT TESTABLE**.
- Additional Android emulator configurations: **NOT TESTABLE**.
- Physical Android device: **NOT TESTABLE**.

`adb devices -l` returned only:

```text
List of devices attached
```

### Source observation

The incident time field is a `TextInput` with:

- `keyboardType="numbers-and-punctuation"`
- `maxLength={5}`
- placeholder `HH:MM`
- strict validation of `HH:MM` before submission

No source change was made because the defect was not reproducible in an
available Android configuration.

**Classification: NOT TESTABLE**

## B. Android system Back

### Test conditions

The requested clinician event-detail five-time repetition could not be
performed because no Android runtime was available.

Static inspection found the follow-up event screen handling
`BackHandler.hardwareBackPress`; a dirty follow-up form shows a leave
confirmation and an untouched form returns with `navigation.goBack()`.
The clinician care-plan detail route also uses native-stack navigation.

No route or Back behavior was changed.

**Classification: NOT TESTABLE**

## C. Duplicate screen headings

### Nurse care / My Care

Before: `PersonalCareScreen` displayed the screen title and later repeated
the `care.followup.heading` text as a section heading.

After: one page title remains and the useful follow-up content remains
below it. The existing timeline and incident-section headings are
preserved.

**Classification: REPRODUCED**

### Clinician assigned-follow-up queue

Before: `ClinicianCarePlanQueueScreen` displayed
`care.clinician.queueTitle` as both page title and assigned-plan section
heading.

After: one queue page title remains. The useful assigned and unassigned
section headings remain separate.

**Classification: REPRODUCED**

## D. Status-bar overlap

### Help/Glossary

Before: the root `ScrollView` had no screen-level `SafeAreaView`.

After: the existing architecture now wraps the screen in
`SafeAreaView` for `top`, `left`, `right`, and `bottom`.
Existing title, subtitle, banner, tabs, and inner scroll behavior remain
unchanged.

### Profile

Before: the Profile root `ScrollView` had no screen-level `SafeAreaView`.

After: the existing architecture now wraps the screen in
`SafeAreaView` for `top`, `left`, `right`, and `bottom`.
No duplicate padding or unrelated layout change was introduced.

**Classification: REPRODUCED**

## E. Required source-context default

The initial field state is `sourceContextStatus: 'not_recorded'`, and the
UI preselects the option labeled `incident.source.notRecorded`
(`"Non renseigné"` in French).

Findings:

- Untouched and explicitly selected “Non renseigné” are not visually
  distinguishable.
- The required save validation does not require a source-context choice;
  `source_context_status` is not one of the save-required fields.
- The default is therefore saved as `not_recorded` when the incident draft
  or recorded incident is persisted.
- Explicitly changing to another source-context option changes the stored
  value.

No field, validation, database, or schema change was made.

**Classification: REQUIRES SEPARATE DECISION**

## Additional read-only investigations

### Existing draft discoverability

Static database/UI investigation found:

- Nurse incidents have a `draft | recorded` status.
- `listNurseIncidents(requestingUserId)` lists incidents for the owner.
- The nurse care hub loads `listNurseIncidents` and labels rows according
  to `recorded` versus `draft`.
- `NurseIncidentCaptureScreen` searches for a draft for the requesting
  user and restores incident fields when found.
- The capture screen exposes a “New capture” action but individual care
  records are not implemented as selectable navigation cards.

Actual original-database status and relationship could not be verified
because no Android runtime with the original database was connected.
Therefore the previously observed draft cannot be confirmed as genuinely
orphaned or merely undiscoverable in E22.

**Classification: NOT TESTABLE**

### Leaving the incident form through “Ma prise en charge”

Static implementation behavior:

- Any form edit sets `touched=true`.
- A 350 ms debounce schedules a draft autosave.
- The “Ma prise en charge” navigation replaces stale capture entries while
  retaining the existing route state.
- Reopening capture searches for the owner’s draft and restores fields.
- Capture cleanup clears the active autosave timer, so values changed
  within the debounce window may not be written before the timer is
  cancelled.
- There is no leave-warning or confirmation in the capture-screen code
  itself.

This behavior was not runtime-tested. Entered-value outcomes are therefore
not claimed as reproduced Android behavior.

**Classification: NOT TESTABLE**

### Clinician-mode boundary

From the nurse profile:

1. Press `nurse-profile-clinician-mode`.
2. The local demo role store changes to `oh_professional`.
3. Open the clinician queue/home action if needed.

The profile text explicitly describes an in-memory synthetic demonstration
account and no persistent session or credentials. The clinician description
uses “Restricted demonstration space” / “authorized” wording.

The implementation has role checks and route guards, but role switching
does not represent institutional authentication or real authorization.
The profile route changes the active demo role directly through the local
store.

**Classification: REPRODUCED**

### Timezone and UTC behavior

The incident form stores:

- `incident_date` as a local ISO date string.
- `incident_time` as local `HH:MM`.
- `timezone_id`.
- `timezone_offset_minutes`.

No UTC timestamp conversion or date rollover conversion was found in the
input or persistence path. The offset is calculated from the device
timezone at save time, and display uses the date/time strings without
UTC conversion.

No runtime timezone rollover test was possible in this batch.

**Classification: REQUIRES SEPARATE DECISION**

## Files modified

### Source

- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`
  - Removed the duplicate follow-up section heading.
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
  - Removed the duplicate clinician queue heading.
- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
  - Added the existing safe-area wrapper with top, left, right, and bottom
    edges.
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
  - Added the existing safe-area wrapper with top, left, right, and bottom
    edges.

### Focused tests

- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
  - Added a follow-up heading cardinality assertion.
- `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`
  - Added a clinician queue title cardinality assertion.
- `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
  - Added safe-area wrapper assertions for Help/Glossary and Profile.

## Regression tests

Command:

```powershell
npm test -- --runInBand src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx
```

Result:

- 3 suites passed
- 31 tests passed
- 0 snapshots failed

Existing React Reanimated `act(...)` console warnings appeared in the
nurse suite; they did not fail any test.

Formatting:

- `git diff --check` passed for the focused files.

## Required evidence status

### Before/after screenshots

**NOT AVAILABLE.** No emulator or physical Android device was connected,
so genuine before/after runtime captures could not be produced. Source
cardinality and wrapper assertions were used instead.

### Relevant screen names

- Nurse care / My Care
- Clinician assigned follow-up queue
- Clinician event-detail route
- Help/Glossary
- Nurse Profile
- Incident capture
- Clinician mode home

### Items reported without modification

- Incident time keyboard behavior
- Android system Back repetitions
- Required source-context default
- Existing draft discoverability
- Leaving incomplete incident form
- Clinician-mode authorization implications
- Timezone and UTC behavior

## Exit status

E22 source corrections are complete within the authorized boundary.
Android runtime conditions, actual database draft discoverability, and
leave/system-Back behavior remain explicitly untested until a device or
emulator is available. No database, migration, fixture, authentication,
clinical-content, Welcome, Access, or unrelated UI change was made.
