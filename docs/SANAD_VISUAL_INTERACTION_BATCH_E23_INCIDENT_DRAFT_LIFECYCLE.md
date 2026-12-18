# SANAD — UX & Interaction Quality — Batch E23
## Incident Draft Lifecycle, Data Preservation and Time Semantics

**Outcome:** the declaration lifecycle is now mapped and the immediate autosave
loss risk has a narrow source correction. No SQLite schema or migration was
changed.

## Preservation

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Batch date: 2026-12-03
- No Welcome or Access screen was changed.
- SANAD identity and visual design were preserved.
- No SQLite schema, migration, fixture, record, or existing draft was changed.
- No build, commit, push, fetch, reset, clean, stash, branch switch,
  database reset, or app-data reset was performed.
- Existing worktree changes and generated Android/Gradle files were preserved.

## 1. Declaration lifecycle state diagram

```text
NEW SCREEN
  |
  +--> restore owner incidents
  |      |
  |      +--> newest draft found --> restore fields --> DRAFT RECOVERY
  |      |
  |      +--> no draft found --> initialFields --> EDITABLE DRAFT CANDIDATE
  |
EDIT FIRST FIELD
  |
  +--> touched=true
  +--> latest FieldsState stored in fieldsRef
  +--> dirty UI; saved=false
  +--> 350 ms debounce scheduled
  |
DEBOUNCED AUTOSAVE
  |
  +--> serialized persist(fieldsRef, "draft")
  +--> create once using idempotency key
  +--> update by owner and incident ID
  +--> status remains "draft"
  |
LEAVE / BLUR / APP BACKGROUND
  |
  +--> clear pending timer
  +--> serialize latest fields as "draft"
  +--> if save succeeds, UI may show "Draft saved locally"
  |
REOPEN CAPTURE
  |
  +--> list owner incidents
  +--> select first draft in updated_at DESC, id DESC order
  +--> restore fields
  |
REVIEW / SAVE
  |
  +--> validate required date, time, exposure, location,
  |   mechanism, activity, and circumstances
  +--> clear pending autosave timer
  +--> submissionInFlight=true
  +--> serialized persist(latestFields, "recorded")
  |
RECORDED
  |
  +--> update status to "recorded"
  +--> recordedIncident=true
  +--> open submission confirmation
  +--> nurse care list refreshes and shows "Saved locally"
```

The states must remain semantically distinct:

- **Draft:** editable local row with `status='draft'`.
- **Recorded declaration:** local row with `status='recorded'`.
- **Clinically reviewed record:** no separate status exists in the incident
  model. Recorded does not imply institutional submission or clinical review.

## 2. Source-level trace

### Starting and editing

- `NurseIncidentCaptureScreen.initialFields()` starts:
  - empty date and time
  - no exposure/location/mechanism/activity
  - empty circumstances
  - `sourceContextStatus='not_recorded'`
- `updateField()` now updates both React state and `fieldsRef.current`, so the
  latest value is available immediately for save/leave flushes.
- `touchedRef.current=true` marks the screen dirty.

### Debounced autosave

- The existing `350 ms` timer calls `persist(fieldsRef.current, 'draft')`.
- `persist()` serializes operations through `saveQueue.current`.
- A draft is created once with `createNurseIncident()` and then reused through
  `incidentIdRef.current`.
- `createNurseIncident()` uses the owner plus idempotency key; a matching key
  returns the existing incident ID.
- `updateNurseIncident()` persists local fields and `status='draft'`.

### Leaving through “Ma prise en charge”

The care button now:

1. Clears the pending debounce.
2. Awaits a draft flush with the latest `fieldsRef.current`.
3. Navigates to `personalCare`.

Leaving by navigation blur also flushes the latest draft.

App background or inactive state also calls the same draft flush through
`AppState.addEventListener`.

The implementation does not prove process-death durability. Android process
termination remains runtime-tested territory.

### Returning and restoring

On mount, `restoreDraft()` calls `listNurseIncidents(requestUserId)`, verifies
the current synthetic nurse context, and chooses:

```text
incidents.find(incident => incident.status === 'draft')
```

`listNurseIncidents()` is owner-filtered and ordered by:

```text
ORDER BY updated_at DESC, id DESC
```

The selected draft is restored only while `touchedRef.current` is false.

### Saving and recording

`saveIncident()` validates the latest ref, clears the debounce, sets
submission guards, and calls `persist(latestFields, 'recorded')`.

The database's `updateNurseIncident()`:

- rejects recorded-to-draft transitions,
- validates required fields before `recorded`,
- prevents recorded incidents from being turned back into drafts,
- updates `status='recorded'`.

The confirmation screen verifies the incident is owner-readable and has
`status='recorded'`, then says **“Saved locally.”** It does not say that an
institutional submission or clinical review occurred.

### Nurse care location

`NurseCareScreen` loads `listNurseIncidents(ownerUserId)` and renders:

- draft as `incident.draft`,
- recorded as `nurse.care.savedLocally`.

`PersonalCareScreen` separately loads nurse incidents and care plans. It can
locate a record locally but has no clinical-review status state.

## 3. Autosave risk analysis and correction

### Previous risk

The previous cleanup behavior cleared the 350 ms timer without persisting the
latest React state. Rapid edits inside the debounce window could therefore be
lost, and navigation blur or app state changes had no explicit flush.

### Minimal correction

The correction uses the existing model and queue:

- `fieldsRef.current` holds the latest edit synchronously.
- Care navigation awaits `flushDraft()`.
- Navigation blur flushes the latest draft.
- App inactive/background state flushes the latest draft.
- `saveQueue` remains the ordering mechanism for create/update operations.
- The draft timer is cleared before explicit record save or leave flush.

### Stale and reordered writes

The persisted queue prevents newer operations from overtaking earlier
operations. Two edits inside the debounce create only timer reschedules;
when the timer fires, it persists `fieldsRef.current`, not an older render
snapshot.

A care-leave flush and background flush are also queued. If an older draft
operation is still running, recording or leave persistence waits in the existing
`saveQueue`.

### Not proved

- Process-death durability.
- App-store Android process restoration.
- OS-terminated database transaction behavior.
- Exact Android navigation timing after system Back.

Do not claim these behaviors without Android runtime testing.

## 4. Draft discoverability

### Retrieval

A draft can be retrieved after leaving and reopening the capture screen:

- `restoreDraft()` is owner-filtered.
- The newest draft is restored from `listNurseIncidents()`.

### Multiple drafts

Multiple drafts are possible. A separate idempotency key is created after a
new capture lifecycle or role reset, while each recorded incident produces no
new draft. If one or more old drafts exist, they can coexist with newer drafts.

### Selection behavior

The query first sorts drafts/records by `updated_at DESC, id DESC`, and the
capture restore code chooses the first row whose status is `draft`.

Consequently, the application chooses the most recently updated draft, not
an explicitly selected draft.

### Nurse identification and resume

The nurse care area labels rows as draft or recorded and shows incident date,
but a draft row is not a dedicated resume action.

The capture screen has a new-capture action and opening capture restores the
latest draft automatically. The nurse cannot use the UI to choose among older
drafts, and the UI does not show a draft title or last-edited timestamp.

### Orphan risk

A row cannot be called genuinely orphaned solely because it is not visible in
one route. In this implementation:

- owner-filtered draft listing finds it,
- nurse care `listNurseIncidents()` sees it,
- capture restore chooses it only if it is the newest draft.

Older drafts may be semantically stranded/undiscoverable for user selection,
but this is **draft discoverability**, not proof of database orphaning.

No existing synthetic row was altered or queried as part of E23.

## 5. Source-context field

### Current states

The database and UI can represent:

- `not_recorded`
- `unknown`
- `context_only`

They cannot distinguish:

- no answer supplied yet,
- an explicit selection of “Non renseigné”.

Both no answer and explicit “Non renseigné” currently produce
`source_context_status='not_recorded'`.

The field is preselected in `initialFields()`, so a draft or recorded incident
can persist `not_recorded` without a user interaction.

### Recommendation

The smallest compatible proposal is:

- add a nullable/explicit `source_context_answered` boolean, or
- add an enum state for `unanswered`, `not_recorded`, `unknown`, and
  `context_only`.

Keeping the existing value and adding a separate answer-touched flag is more
compatible than replacing `source_context_status`:

```text
source_context_answered = 0 | 1
source_context_status = not_recorded | unknown | context_only
```

Migration implications:

- existing rows require a conservative default,
- `source_context_answered=0` can represent legacy/unanswered without implying
  an explicit answer,
- explicit UI choice sets it to `1`,
- recorded validation may then require an explicit answer if product approval
  defines that requirement,
- no silent rewrite of existing `not_recorded` values.

This batch did not implement the model or migration.

## 6. Exact, approximate and unknown time model

### Existing fields

- `incident_date`: local ISO date string
- `incident_time`: local `HH:MM`
- `timezone_id`
- `timezone_offset_minutes`

### Recommended compatible model

Keep existing fields for compatibility and add explicit precision/range fields
by migration only after approval:

```text
incident_time_precision = exact | approximate | unknown
incident_time_min = HH:MM | null
incident_time_max = HH:MM | null
incident_time_unknown = 1 | 0
```

Rules:

- **Exact:** `incident_time` set and min/max null.
- **Approximate:** min/max set; never synthesize or display one exact time.
- **Unknown:** date may remain known, incident_time and min/max null.
- **Midpoint:** never persisted or inferred from a range.

The existing exact `incident_time` is retained for current exact-time rows.

### Migration options

1. **Nullable precision with backward compatibility**
   - add `incident_time_precision` default `exact` for existing rows,
   - add nullable range fields,
   - avoid reinterpreting legacy `HH:MM`.
2. **Separate time-quality table**
   - preserve incident table compatibility,
   - add range/unknown metadata in a linked record,
   - more complex and not compatible with no-migration constraints.

No option is authorized for implementation in E23.

## 7. Timezone compatibility analysis

### Device timezone change

The `timezone_id` and offset are recomputed when a draft/record is built.
Reopening or editing an existing record does not convert the stored local date
or time before rewriting the draft.

No exact UTC instant is stored. Opening in another timezone may therefore
preserve the entered local date/time rather than prove the original instant.

### Midnight and date rollover

The date and time are separate strings. No rollover conversion is applied.
An entered `23:50` remains `23:50`; changing timezone metadata alone does not
move the date or time.

### DST

The offset is a snapshot. It can disambiguate or conflict with DST depending
on the timezone and date. Because no UTC instant is stored, a date with DST
cannot be reconstructed reliably as an exact instant from offset alone.

### Reopening in another timezone

The UI displays the stored local date/time string and metadata; it does not
convert the string. This is stable for preserving entered values but is not a
timezone-normalized exact-time representation.

### Editing existing incident

Every draft/record persistence rebuilds timezone metadata from the current
device. Editing a previously entered exact incident in another timezone can
change timezone metadata without changing the entered local date/time.

### Sufficiency

The current model is sufficient to preserve the nurse's local date/time and
timezone metadata. It is **not sufficient** to:

- prove an exact instant across DST/device-timezone changes,
- represent approximation without fabrication,
- distinguish unknown time from an omitted exact time,
- disambiguate two occurrences during DST fallback.

## 8. UX communication

### Existing behavior

- Debounced save: `Saving locally…` then `Draft saved locally.`
- Leaving: no confirmation, and the care button waits for the latest draft
  flush before navigation.
- Recording: `Saved locally` confirmation.
- Care hub: draft versus locally saved event status.
- Care area: `No follow-up plan assigned` and general care information.

### Missing communication

The UI does not clearly distinguish:

- draft currently saving,
- draft successfully saved,
- locally recorded declaration,
- awaiting clinical review.

No clinical-review status exists in the incident model. The UI should not add
“awaiting clinical review” until product and clinical ownership approve a
real review lifecycle.

## 9. Tests and evidence

### Authorized source correction

- `NurseIncidentCaptureScreen.tsx`
  - latest-fields ref
  - care-navigation draft flush
  - navigation-blur draft flush
  - app-inactive/background draft flush
  - latest-field save validation and persistence
- `nurse-phase2.test.tsx`
  - rapid two-edit care-leave test verifies latest persisted circumstances
  - existing restore, recorded, ordering, validation and failure tests remain

### Test command

```powershell
npm test -- --runInBand src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/core/database/__tests__/migration11-nurse-incidents.test.ts
```

### Results

- 2 suites passed
- 23 tests passed
- 0 snapshots failed
- existing React Reanimated `act(...)` console warnings remained
- `git diff --check` passed for the two modified E23 files

### Android runtime tests not completed

No emulator or physical device was connected. Therefore not claimed:

- hardware/software keyboard behavior,
- process-death loss prevention,
- Android navigation-blur timing,
- app-background flush timing,
- system-Back behavior,
- DST/rollover behavior on a real device.

## 10. Modified-file list

- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `docs/SANAD_VISUAL_INTERACTION_BATCH_E23_INCIDENT_DRAFT_LIFECYCLE.md`

No database, migration, schema, fixture, or generated Android file was changed.

## 11. Decisions requiring approval

1. **Source-context semantics**
   - approve whether explicit “Non renseigné” must be distinguishable,
   - approve whether explicit answer is required before local recording.
2. **Approximate/unknown incident time**
   - approve whether to support ranges and unknown time,
   - approve clinical/product wording and display conventions.
3. **Exact-time migration**
   - approve UTC instant storage or a compatible local/range model.
4. **Clinical review status**
   - approve whether “awaiting clinical review” is a real lifecycle state,
   - define the institution or role that owns review,
   - do not label local recording as clinical approval.
5. **Multiple-draft UX**
   - approve whether nurses need explicit draft selection/resume,
   - approve draft ordering and last-edited labels.
6. **Android acceptance**
   - authorize device/emulator runtime testing for blur, process background,
     system Back, DST, and date rollover behavior.

## Exit status

E23 maps the lifecycle and source persistence, implements the narrow autosave
flush correction, verifies it through focused unit tests, and documents source-
context and time-model migrations separately. No SQLite migration or existing
record modification was performed.
