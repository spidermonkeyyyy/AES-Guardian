# SANAD Wave 3-B: AES Declaration Workflow Integrity

## Scope and evidence

The live repository contains both the multi-step `DeclarationFormScreen` draft/submission journey and the nurse-facing `NurseIncidentCaptureScreen` incident workflow. This report does not treat them as equivalent or remove either. Evidence reviewed includes their persistence calls, the incident capture screen's save queue and navigation handlers, `AesGuardianDatabase.ts`, `declaration-workflow.test.tsx`, and `nurse-phase2.test.tsx`.

## Journey findings

| Journey step | Current behavior and evidence | Wave 3 result |
|---|---|---|
| Start / resume | The declaration wizard loads and persists drafts; nurse capture restores an owned partial incident draft from SQLite. Tests verify re-opening a synthetic incident draft. | Existing behavior retained. |
| Exposure details | Nurse capture validates date, time, categorical fields and circumstances. Approved choice lists are sourced from the protocol configuration. No source-patient identifier was added. | No clinical or administrative fields added. |
| Approximate / unknown time | The capture UI currently requires an exact time and has no approved approximate/unknown-time encoding. | Blocked by `REQ-P1-07`; no fabricated exact time or silent default added. |
| Draft save / recovery | Debounced persistence and serialized writes are present. A recent edit is flushed before care navigation and before ordinary route removal. | Failure no longer presents a successful transition; failed back-save prevents removal and retains the form value. |
| Validation / correction | The wizard validates required fields and displays localized field errors; incident capture keeps validation feedback visible and prevents a success state on invalid input. | Existing validation preserved. |
| Completion / duplicate actions | Declaration submission has rapid-tap protection and tests for persistence errors. Incident recording waits for pending draft writes and avoids creating a draft after a successful recorded event. | Existing safeguards preserved. |
| Restart / persistence | SQLite is the local persistence boundary. Automated tests cover database behavior and draft restoration; no connected device was available for an actual process-kill/restart check. | Device acceptance remains pending. |

## Correction implemented

`NurseIncidentCaptureScreen.tsx` now requires a successful draft flush before it navigates to care. Its `beforeRemove` listener prevents the requested removal, flushes the latest values, and dispatches the original navigation action only after the save succeeds. On save failure it stays on capture and shows the existing localized save error. This addresses recoverable navigation interruption without creating a new schema or changing incident meaning.

Regression coverage in `nurse-phase2.test.tsx` verifies both save outcomes:

- failed write: removal prevented, no dispatch, latest synthetic input retained;
- successful write: latest synthetic draft exists before the original back action is dispatched.

## Remaining constraints

- Exact incident time and mandatory circumstances are a known usability limitation, but `REQ-P1-07` explicitly awaits owner approval. No approximate-time UI, default time, relaxed validation, legal deadline or institutional route was introduced.
- The existence of both declaration and incident records is an integration risk, not sufficient authority to migrate or delete routes/tables.
- This operation used synthetic test data only. It did not submit real records, initiate clinical validation, or run a device workflow.
