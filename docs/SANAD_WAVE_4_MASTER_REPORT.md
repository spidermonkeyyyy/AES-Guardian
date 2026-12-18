# SANAD Wave 4 — Master Report

**Purpose:** Consolidated record of the Wave 4 architecture audit, `REQ-P1-07` decision proposal, declaration-to-care integrity review, draft/recovery and UX audits, privacy review, regression results, Academy boundary checks, device readiness and final handoff.

**Status:** Wave 4 investigation and authorized code changes are complete. Product decisions and device acceptance listed below remain open. This report does not declare SANAD finished.

## Executive summary

The application currently contains two separate local workflows: a declaration wizard stored in `aes_declarations`, and nurse incident capture stored in `nurse_incidents`. They have distinct owners, fields and lifecycle states; there is no shared event identifier or declaration-to-care relationship. Care plans are linked only to recorded nurse incidents. Existing research and the decision register do not authorize merging these records, removing routes, changing lifecycle semantics or migrating data.

**Recommendation:** preserve both workflows and their data for now. Clarify the declaration wizard's approved purpose and user-facing wording with the owner before changing routes or labels. Do not infer duplicates or link records from similar dates, types, owners or narratives.

`REQ-P1-07` remains `awaiting_user_approval`. The proposed improvement is to represent date certainty and time certainty independently and explicitly, so a nurse is not forced to invent precision. This proposal was not implemented: validation, schema and the current exact date/time requirement remain unchanged.

Wave 4 implemented bounded, authorized fixes: declaration navigation now waits for dirty data to save and remains on-screen with an error if saving fails; two touch-target test assertions now measure the existing 48dp `minHeight`; and four exception handlers no longer log raw exception objects. No database migration or clinical-content change was made.

## 1. Research consultation

Research and approved decisions informed product direction; source code and tests informed current implementation findings. Neither was used to silently override the other. Programme I was unavailable and was not reconstructed.

| Materials consulted | Relevant evidence and decisions |
|---|---|
| Programme IV master research report and Academy complete learning-engine compendium | Academy architecture is separate from clinical records. Academy remains bundled/local, independent of AES data and governed by published-only content rules. |
| Master research synthesis, executive handover and master file inventory | Programme I is unavailable. Existing authority and evidence conflicts must stay open rather than be inferred. |
| Master requirements/decision register; evidence/source register; clinical-content/validation register; approved-scope roadmap; repository-reality audit | `REQ-P1-07` is `awaiting_user_approval`. Option A excludes statutory/HR filing and clinical decision automation. No record merge or time-precision change is approved. |
| Programme II research records and batches 1–5, including both Batch 4 reports | Batch 1 distinguishes factual exposure documentation, consultation, medical management and statutory declaration. Batch 5's flexibility proposal is not authorization. Local/offline storage and data minimization remain boundaries. |
| Programme III research records and batches 1–6 | Nursing-needs evidence supports reducing burden under stress; bilingual/clinical approval gates remain; architecture recommendations do not supersede owner decisions. |
| Relevant Academy A1–A40 reports, P1-A/P1-B/P1-C, Wave 2 A–H and consolidated Wave 2 handoff | Guest access remains independent of AES; published-only content, in-memory/version-isolated progress and frozen unpublished A40 candidate remain constraints. |
| Wave 3 reports A–I, consolidated report and final handoff | Preserve declaration and incident routes/tables pending direction; exact-time relaxation remains blocked; clinician authority and nurse bounded-event boundaries remain. |
| Prior declaration, incident, care, navigation, privacy, offline and device evidence, including Phase 2C2, E6/E10/E17/E21/E23/E24 | Older walkthroughs do not establish current behavior when superseded by source/tests. E6 did not test the declaration wizard; E21 did not save a capture or test recovery. |

### Decisions reconciled

- Programme II Batch 1 distinguishes factual exposure documentation from formal statutory/employer filing. The live declaration wizard has a `submitted` and administrative-review lifecycle; its intended purpose cannot be assumed to be the approved clinical capture workflow.
- Programme III Batch 6 discusses retiring declaration/incident duality as an architectural option. Wave 3 and the master decision register preserve both pending owner direction.
- Research supports considering less precise incident-time capture, but `REQ-P1-07` explicitly awaits approval. Proposed flexibility is not permission to change schema or validation.
- The architecture recommendation below preserves existing data and authority boundaries rather than pretending the records have one identity.

## 2. Repository and scope

| Item | Starting state | Final state |
|---|---|---|
| Branch | `migration/aes-guardian` | `migration/aes-guardian` |
| HEAD | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859de9978f0de6ad048cfd758fcd26a70a35` |
| Worktree | 280 entries: 62 modified tracked, 218 untracked; 0 staged, 0 deleted | 297 entries: 69 modified tracked, 228 untracked; 0 staged, 0 deleted |
| Existing generated Android work | Seven modified paths under `android/.gradle/` | Preserved; no Android/Gradle cleanup or edits. |
| Workflow screenshots | 27 existing E21 PNGs | Preserved. |

The starting/final counts include pre-existing user work; not every dirty path is attributable to Wave 4. No prohibited Git operations, data reset, migration, APK build or install occurred.

### Wave 4 implementation and test files

- `src/core/audit/AuditLogger.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/prevention-action-register-ui.test.tsx`
- `src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx`
- `src/features/aes-guardian/screens/AccessScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx`

The existing device evidence file `docs/workflow screenshots and testing/SANAD_END_TO_END_WORKFLOW_TEST_REPORT.md` received an explicitly unexecuted Wave 4 acceptance-plan addendum. Its historical E21 report and images were preserved.

## 3. Declaration and incident architecture

### Current implementation

| Property | Declaration wizard | Nurse incident capture |
|---|---|---|
| Route | `newDeclaration` → `DeclarationFormScreen` | `incidentCapture` → `NurseIncidentCaptureScreen` |
| Record | `aes_declarations`; date, incident type, circumstances, exposure description, protective measures, department code and notes | `nurse_incidents`; date/time and timezone, exposure type, anatomy, mechanism, nursing activity, circumstances, source context and first aid |
| Owner | `declared_by_user_id`; exposed-professional drafts and reviewer path for submitted declarations | `owner_user_id`; owner-scoped nurse operations; synthetic and idempotency metadata |
| Lifecycle | `draft`, `submitted`, `under_review`, `correction_requested`, `resubmitted`, `closed` | `draft`, `recorded`; recorded means locally recorded, not reviewed or approved |
| Care relationship | No incident foreign key or care-plan link | `care_plans.incident_id` uniquely links a care plan to a recorded nurse incident |
| Persistence/recovery | SQLite create/update/submit; serialized draft saves, auto-save state and duplicate-submit guard | SQLite owner-scoped draft queue, idempotency key, owned-draft restore and save-before-care/back flow |

### Field and behavior distinctions

- Both capture an event date and circumstances, but declaration date is date-only while nurse capture stores local date/time and timezone metadata.
- Declaration `incident_type` is not interchangeable with nurse `exposure_type`, which is accompanied by mechanism and anatomy.
- Declaration has exposure description and protective-measures fields; nurse capture has nursing activity, source context and first-aid fields.
- The declaration has an administrative-review lifecycle; nurse `recorded` is a local capture state. Neither status implies the other.
- No shared event key or cross-workflow duplicate detection exists. Similar values are not proof that rows refer to the same event.
- Nurse incidents alone can receive care plans. Only the nurse path currently transitions to care orientation.
- Nurse source-context default `not_recorded` does not distinguish an untouched control from an explicit answer.

### Architecture options

| Option | User journey and data model | Compatibility, ownership, care and offline | Tradeoffs and tests |
|---|---|---|---|
| **1. Keep two distinct workflows (recommended for now)** | Retain separate routes, tables and clearly differentiated local lifecycle wording. | No migration; existing ownership and care link remain. Both stay local/offline. Cross-workflow duplicate descriptions remain possible. | Least destructive and compatible with current evidence, but purpose ambiguity and duplication risk remain. Test each route/lifecycle, owner boundaries, no-plan behavior and wording that makes no external-transmission/clinical-approval claim. |
| **2. Canonical incident with separate interfaces** | Both interfaces operate on one canonical event; declaration becomes a view/action on that event. | Requires owner-approved field mapping, additive migration/backfill, route compatibility and explicit actor roles. Declaration-only and nurse-only fields do not map one-to-one. Care can link directly only if administrative submission and clinical recording remain distinct states. | Reduces future duplication but has high migration and false-link risk. Requires legacy preservation, rollback, duplicate detection and role-transition tests. |
| **3. Shared event with distinct draft, declaration and care states** | One event identity carries separate capture-draft, declaration/submission, incident-recording and care state machines. | Requires a new aggregate/state model, likely migration and explicit transition provenance. Care remains incident-specific and clinician-authorized; offline storage remains possible. | Cleanly separates event identity from process states but adds substantial complexity. Requires lifecycle, migration, ownership and recovery test coverage. |

**Recommendation:** use Option 1 as a preservation decision only. Before changing route labels or entry points, the owner must decide whether the declaration is an in-app factual declaration, an excluded statutory/administrative filing, or another approved purpose. If retained, clearly state that `submitted` is local to SANAD and is not transmitted or clinically approved. Any future Option 2/3 work needs an explicit mapping, migration plan, legacy preservation and rollback approach. Do not auto-link by date, type, owner or narrative.

## 4. `REQ-P1-07` time and circumstances proposal

### Status and requested decision

The requirement remains `awaiting_user_approval`. No new fields, migration, validation relaxation, current-time default or UI behavior was implemented. The current nurse form still requires exact date/time and circumstances.

**Proposed requirement:** do not force falsely precise time or circumstance information. If approved, ask the nurse to choose explicit time precision (`exact`, `approximate range`, `unknown`) and represent date certainty independently (`exact`, `approximate range`, `unknown`) where date uncertainty is approved. Keep timezone context for provided times. Distinguish unanswered circumstances from explicitly unknown; allow a brief, optional, non-identifying explanation. Never default to current date/time, calculate a midpoint or convert unknown into an exact timestamp.

### Candidate representation and validation

| Knowledge state | Interaction and representation | Validation and display |
|---|---|---|
| Exact date/time | Explicit exact choice; calendar date and local `HH:MM`; preserve timezone ID and offset. | Validate supplied values only; no current-time default. Display “exact as recorded,” not independently verified. |
| Approximate time | Explicit approximate choice and two bounds; no midpoint. | Require ordered bounds and explicit overnight/day boundary where applicable. Display “Approx. 10:00–12:00.” |
| Unknown time | Explicit unknown choice; all time values null. | Valid deliberate state, distinct from unanswered. Display “Time unknown.” |
| Partially known time | Capture an honest interval if bounds can be stated; otherwise unknown plus optional explanation. | Do not round or synthesize `HH:MM`; label ranges approximate. |
| Date known/time unknown | Exact date plus independent unknown-time selection. | Do not require an invented hour. Display date and “Time unknown.” |
| Approximate/unknown date | Explicit date certainty and bounds, if approved. | No automatic current date; display approximate range as such. |
| Uncertain circumstances | Known/partly known/unknown/unanswered state with optional brief context. | Distinguish unanswered from explicit unknown; do not make explanatory text mandatory. |

### Illustrative data and user-facing examples

Proposed data fields (not implemented; names/schema require approval):

```text
incident_date_precision = exact | approximate | unknown
incident_date = YYYY-MM-DD | null
incident_date_start = YYYY-MM-DD | null
incident_date_end = YYYY-MM-DD | null
incident_time_precision = exact | approximate | unknown
incident_time = HH:MM | null
incident_time_start = HH:MM | null
incident_time_end = HH:MM | null
timezone_id = existing IANA zone
timezone_offset_minutes = existing offset
circumstances_certainty = known | partial | unknown | unanswered
circumstances = optional non-identifying text | null
```

Example later-view wording: `12 May 2026 · 10:15 (exact as recorded)`; `12 May 2026 · approx. 10:00–12:00`; `12 May 2026 · Time unknown`; `approx. 11–12 May 2026 · Time unknown`; `Circumstances: partly known — “noticed after the procedure”`.

Legacy null time does not prove that the user chose “unknown.” Existing records must remain unchanged absent an approved data policy. Any additive migration must preserve exact values, timezone fields and rows; test null/unresolved legacy values, range ordering, overnight ranges, date rollover, rollback/read compatibility and Arabic/FR/EN wording. Do not repurpose the two different `circumstances` fields without a mapping decision.

## 5. Declaration-to-care integrity

### Authority and ownership boundaries

- Nurse incident creation/update remains owner-scoped. Inaccessible details fail closed.
- A care plan requires an authorized clinician, a recorded incident and ownership checks. The database transaction and unique `incident_id` prevent a second care plan for the same incident.
- Nurses may record only bounded consultation events for their owned plan. A consultation event is not clinical interpretation.
- Assigned clinicians control J0 status, clinical assessment, private notes, plans and milestones. Nurse views exclude clinician-private values; J0 is read-only to nurses.
- No nurse-facing decision engine, PEP recommendation, diagnosis, automated risk assessment or universal J0/J15/M1.5/M3 schedule was added.
- Declaration review remains separate from incident/care and has no care link.

### Journey states

| State | Integrity behavior |
|---|---|
| No incidents | Existing empty state; no record or care plan is fabricated. |
| Draft nurse incident | Owner-filtered and resumable; not eligible for care-plan creation. |
| Recorded incident/no plan | Local recording is distinct from assessment; clinician queue can offer an authorized plan. |
| Assigned plan | Nurse sees allowed projection; clinician sees assigned-plan fields. |
| Unavailable/inaccessible record | Existing fail-closed error/empty behavior; no invented data. |
| Save/route failure | Nurse queue and route guard retain values; declaration now blocks dirty exit on failed save and shows its localized error. |
| Duplicate care-plan attempt | Transaction and unique relationship retain one plan; regression test added. |

The absence of declaration-to-care linkage is an unresolved architecture decision, not an invitation to match rows. Role identity is a local demo context, not production identity proof. Device authorization remains unverified.

## 6. Draft recovery and duplicate protection

| Scenario | Evidence and result |
|---|---|
| Rapid repeated declaration save/submit | Save and submit guards; regression tests assert one write/submit. |
| Declaration Back while dirty | Now waits for confirmed, visible save. Failed save retains values and blocks `goBack`. |
| External declaration route removal | `beforeRemove` guard dispatches the original action only after successful write; failure keeps the form. Both paths tested. |
| Declaration save failure during internal step transition | Existing autosave reports error while retaining mounted-form values; step movement remains existing behavior. Leaving the screen is separately guarded. |
| Incident rapid edits/care transition | Serialized persistence saves the latest edit before navigation; test coverage exists. |
| Incident save failure or Back | Existing localized error and route guard retain values and prevent navigation. |
| Reopen partial incident draft | Screen/database test restores the owned synthetic draft without creating another. This is not a process-death test. |
| Successful incident recording | Existing idempotency key and submission guards prevent draft resurrection/duplicate recording in tests. |
| Duplicate care plan | Existing transaction and unique incident relationship reject the second plan; added regression verifies one remains. |
| Database failures/stale state | Synthetic tests exercise write failures; source uses queues, revisions/tokens and ownership. Not exhaustive multi-process/device contention testing. |
| App background during pending save | Nurse code flushes on app-state changes; source inspection only. No device interruption/relaunch was performed. |

### Implemented declaration correction

Explicit Save Draft already surfaced failure, but Back and external route removal could attempt a silent save and continue. Both exit boundaries now wait for a successful save of the current revision. On failure, the screen stays open, values stay in memory and the existing localized save error appears. No table, lifecycle, route or migration changed.

Automated screen tests do not establish Android process-death durability, native gesture ordering, disk-full handling, power-loss behavior or multi-process contention. Android process restart and pending-save interruption remain device checks.

## 7. Forms and interaction quality

The source/test review covered the five-step declaration form, nurse capture, shared AES controls, date picker, AppText/AppTextInput, buttons, localization/layout direction and E6/E21 evidence. It found separate purposes/lifecycles and no source-backed basis to reorder fields or remove content.

- Required/optional indicators and localized validation patterns remain in place. Nurse exact date/time and circumstances remain required because `REQ-P1-07` is unresolved.
- Declaration save feedback and nurse queued save/error states are preserved; dirty declaration exit now blocks on failure.
- Nurse time entry uses a keyboard field. E21 reported no visible keyboard on one isolated Android 16 emulator focus; repeatability was unresolved. Wave 4 did not device-test it.
- Scroll/keyboard-inset behavior exists for nurse circumstances, but lower controls and primary actions need device verification.
- FR/EN/AR paths and representative RTL tests exist; code coverage does not equal translation approval or device-rendered acceptance.
- Shared button sizing already provides 48dp `minHeight`; only incorrect tests were corrected. The green identity, original logo, frozen entrance and existing component system remain unchanged.

No new design system, framework, component library, VoiceOver/TalkBack or 200% text-scaling acceptance gate was introduced.

## 8. Privacy and operational logging

Before Wave 4, four catches passed raw exception objects to `console.warn`, potentially exposing storage paths, SQL/database details or runtime state. Wave 4 replaced those raw objects with fixed, bounded diagnostics:

| File | Diagnostic | Existing recovery behavior |
|---|---|---|
| `src/core/audit/AuditLogger.ts` | Audit write failed. | Audit failure remains non-fatal to caller. |
| `src/features/aes-guardian/screens/AccessScreen.tsx` | Onboarding state read failed; safe disclaimer route selected. | Demo entry continues through disclaimer. |
| `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx` | Onboarding completion could not be persisted. | Existing navigation continues. |
| `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx` | Role statistics could not be loaded. | Existing error and retry remain. |

The edited console calls no longer pass exception messages/objects, IDs, form values, clinical details or database records. No telemetry, analytics, cloud sync or logging dependency was added. AES data remains local SQLite; Academy content remains bundled and progress in-memory/session-only. Audit rows are not claimed to be tamper-proof, legally immutable or cryptographically signed. No encryption, legal-compliance, production-authentication or retention claim is made. Static inspection does not replace device logcat, storage-file or production diagnostics review.

## 9. Regression and baseline results

### Baseline and final test results

| Check | Baseline | Final |
|---|---|---|
| Focused declaration/incident/care | 5 suites; 65 passed | Cross-pillar focused run: 13 suites, 353 passed |
| Touch-target tests | 2 suites; 38 passed, 2 failed of 40 | Both pass after test reads `height ?? minHeight >= 48`; 48dp threshold unchanged |
| Full Jest | 89 suites: 87 passed, 2 failed; 1,731 passed, 2 failed of 1,733 | `npx jest --runInBand --silent`: 89 suites passed; 1,737 tests passed; 0 failed |
| Wave 3 compatibility | — | Two suites, 55 tests passed |
| TypeScript | — | `npm run typecheck` passed (`tsc --noEmit`) |
| Repository ESLint | — | 260 files; 0 errors; 377 warnings |
| Changed-file ESLint | — | 9 files; 0 errors; 9 warnings |
| Whitespace | — | `git diff --check` passed; Git emitted LF-to-CRLF notice for `prevention-overview-ui.test.tsx` |

The two baseline failures were `.height` assertions in `prevention-action-register-ui.test.tsx` and `prevention-overview-ui.test.tsx`; the shared `AesButton` uses `minHeight`. Tests now check either property without altering dimensions or weakening the 48dp requirement.

Intermediate test-only issues were resolved: a fixture expectation assumed an isolated database list, and a legacy navigation mock lacked `addListener`. Final focused and full runs passed. No final introduced failures remain. Warnings are reported, not assumed pre-existing. Device testing, process-death testing, external review and real-participant testing were not run.

## 10. Academy and whole-app regression

No Academy source, content, publication state, progress storage or navigation was changed. The 13-suite focused run included Academy screens, learner progress, content, navigation foundations, public route boundaries, AES declaration/incident/care, database ownership/authority, workspace/onboarding and both touch-target suites. Full Jest passed all Academy tests.

| Boundary | Result |
|---|---|
| Guest Academy access | Remains independent of AES records and clinical role. |
| Nurse/clinician entry | Nurse Education and clinician-home access regressions passed. |
| Published-only loading | Content tests passed; draft/under-review core lessons remain excluded. |
| Preview state | Preview remains visibly identified; no preview was promoted. |
| Progress | Remains in-memory and content-version isolated; no SQLite learner history was added. |
| AES linkage | No AES record is required for Academy; no learner history is joined to incidents/care. |
| A40 | Frozen candidate remains unchanged and unpublished. |

The current Academy content/empty-state baseline remains as before; passing tests do not establish clinical approval, bilingual review or educational effectiveness. Device-based Arabic RTL and offline launch remain unverified.

## 11. Device acceptance readiness

`adb devices -l` showed no devices attached. No APK was built, installed, uninstalled or launched. No app data, SQLite rows, Android configuration or generated Gradle artifact was changed. The existing E21 workflow/testing directory and 27 screenshots were preserved.

The testing report includes an unexecuted synthetic-data plan covering:

- Guest Academy, nurse incident capture and declaration wizard entry.
- Draft save/resume, save failure, Back navigation, restart recovery and duplicate prevention.
- Care orientation, no-plan/assigned-plan states and correct incident identity.
- Nurse consultation event and clinician-only J0, assessment, private notes and plan controls.
- Academy access from guest, nurse and clinician paths; published-only content and preview labeling.
- Offline mode, Arabic RTL, keyboard/date/time interaction, return paths and interruption during pending writes.

All such device checks remain **unexecuted**. Any future run requires an authorized available device and already-installed build, synthetic records only, and accurate recording of blocked/partial checks.

## 12. Decisions, risks and next operation

### Awaiting owner approval

1. `REQ-P1-07`: whether to allow explicit approximate/unknown time, independent date certainty, and optional/uncertain circumstances.
2. Declaration purpose: whether it is an in-app factual declaration, an excluded statutory/administrative workflow or another approved purpose.
3. Whether a future canonical incident/shared-event architecture is desired; any migration and field mapping require separate approval.

### Remaining risks and limitations

- The same exposure may be described in two distinct records; there is no cross-workflow duplicate detection. Do not auto-link.
- Declaration-to-care linkage does not exist and must not be fabricated.
- Device authorization is unverified; local demo role is not production identity proof.
- Process restart, offline interruption, Android keyboard/date-time interaction, Arabic RTL rendering and device privacy diagnostics remain unverified.
- Clinical, institutional, linguistic and production privacy approvals remain outside Wave 4.

### Recommended next operation

Obtain owner decisions on `REQ-P1-07` and declaration purpose/relationship before altering validation, navigation, lifecycle or data. Then perform the prepared synthetic device acceptance plan only with an authorized device and already-installed build. Maintain the clinical, privacy and Academy publication gates. SANAD is not declared finished.

## Consolidated companion records

This master report incorporates the findings from:

- `SANAD_W4_A_DECLARATION_AND_INCIDENT_ARCHITECTURE_AUDIT.md`
- `SANAD_W4_B_REQ_P1_07_TIME_AND_CIRCUMSTANCE_DECISION.md`
- `SANAD_W4_C_DECLARATION_TO_CARE_INTEGRITY.md`
- `SANAD_W4_D_DRAFT_RECOVERY_AND_DUPLICATE_PROTECTION.md`
- `SANAD_W4_E_FORM_UX_AND_INTERACTION_AUDIT.md`
- `SANAD_W4_F_PRIVACY_AND_OPERATIONAL_LOGGING.md`
- `SANAD_W4_G_REGRESSION_AND_BASELINE_FAILURES.md`
- `SANAD_W4_H_ACADEMY_AND_WHOLE_APP_REGRESSION.md`
- `SANAD_W4_I_DEVICE_ACCEPTANCE_READINESS.md`
- `SANAD_WAVE_4_FINAL_HANDOFF.md`

The individual reports and existing device-test report are retained as source records; this master report is the single consolidated reading copy.
