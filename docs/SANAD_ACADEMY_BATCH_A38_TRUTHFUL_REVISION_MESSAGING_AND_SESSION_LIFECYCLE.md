# SANAD Academy — Batch A38: Truthful Revision Messaging and Session Lifecycle

## Research-first consultation

Consulted before implementation:

- SANAD Academy reports A1–A37 in `docs/`, including the governing progress and review reports A29, A35, A36 and A37.
- Programme II Batches 1–5, including both Batch 4 reports, in `docs/research/research-programme-ii/`.
- Programme III Batches 1–6 in `docs/research/research-programme-iii/`.
- Approved scope and roadmap, master research synthesis, requirements/decision register, evidence/source register, clinical content/validation register, file inventory and executive handover in `docs/research/master-synthesis/`.
- Research on Academy architecture, instructional design, retrieval, feedback, revision and session progress as recorded in those reports and registers.

Programme I remains unavailable and was not reconstructed.

Governing requirements retained:

- A29 separates attempts, completed interactions and observed correct/incorrect outcomes. An answer is not proof of mastery or incompetence; progress remains session-only.
- The default 1/3/7/21-day revision intervals are provisional and have not been validated as retention intervals.
- A37's `due_for_revision` is a display derivation; it does not mutate stored objective state.
- Published-only production loading, offline bundled content, FR/EN/AR parity, Arabic RTL, and the A36 frozen reviewer baseline remain unchanged.
- No clinical instruction, content publication, authentication, persistence, identity linkage, research linkage or gamification is introduced.

No material contradiction was found for this scope. Clinical and curriculum decisions recorded in the registers remain unresolved and out of scope.

## Verified behavior and lifecycle

| Event | Observed behavior |
|---|---|
| Navigate between Academy screens | Shared Zustand progress remains available; navigating away from and back to the progress screen preserves the recorded lesson state. |
| Leave the Academy route | No Academy navigation handler clears the progress store. State remains in memory while the JavaScript application process remains active. |
| Background and resume | No app-state listener clears Academy progress. If the process remains alive, the in-memory store remains. `ConstructedRecallActivityRenderer` separately clears its component-local response and reveal state when it loses focus or the app is no longer active. |
| Explicit progress reset | The confirmation calls `clearSession()`, which replaces all `byContentVersion` entries with an empty object. Revision recommendations derive from this objective progress and therefore disappear after reset. |
| End or restart the application process | The store has no persistence middleware or durable progress storage. A newly initialized process starts with an empty store. This process-restart behavior is inferred from the implementation; it was not tested on a device, and OS process termination/background behavior was not experimentally exercised. |

These are distinct events: route navigation and app backgrounding do not themselves invoke the Academy progress reset; local constructed-recall text is cleared on blur/background; explicit reset clears all Academy progress; process restart is not persisted.

## Confirmed messaging gap and correction

The revision screen displayed a reason such as “This recommendation follows an incorrect response” and the status “Due now,” without a shared explanation that the reminder is provisional, not a judgment, and not evidence of mastery. The progress notice described memory-only storage but did not make route retention and later-session loss explicit. The reset confirmation mentioned temporary indicators but not that revision reminders would also be removed.

Updated copy only:

| Surface | Before (English) | After (English) |
|---|---|---|
| Revision reason/status | “This recommendation follows an incorrect response.” / “Due now” | “A previous incorrect response may make another attempt useful; this invitation is not a judgment.” / “You can revisit this objective” |
| Revision explanation | No explanatory note | Reminders are provisional, intervals unvalidated, answers are observations rather than proof of mastery, and a reminder is not a judgment of failure or ability. Progress is current-session only. |
| Progress notice | “held only in memory during the current app session” | Explicitly says progress remains during screen navigation, is memory-only, is not saved for a later session, and reset erases it. |
| Reset confirmation | “Temporary learning indicators for this session will be cleared.” | “All temporary learning indicators and revision reminders from this app session will be erased.” |

Equivalent FR/EN/AR copy is present. Revision and progress text use the existing direction-aware layout; tests assert Arabic RTL. The wording has not received independent linguistic review.

No learning-engine schedule, progress-state transition, recommendation-generation, content, publication or persistence behavior was changed.

## Verification

Added/updated regression coverage for:

- Revision explanation, incorrect-response rationale and neutral invitation text in FR/EN/AR, including Arabic RTL.
- Session-retention notice and reset consequence in FR/EN/AR, including Arabic RTL.
- Navigation away from and back to the progress screen without losing current-session state.
- Explicit reset clearing stored state and removing derived revision recommendations.
- Existing correct/incorrect outcome, due/not-yet-due, revision scheduling, display-state derivation and session-reset tests.

Validation results:

- Focused Academy regression run: 3 suites, 86 tests passed.
- Full Academy suite: 7 suites, 146 tests passed.
- TypeScript typecheck: passed.
- Targeted ESLint on changed implementation/localization/test files: passed.
- `git diff --check` on changed implementation/localization/test files: passed.

The focused test run initially exposed an assertion tied to the old progress-notice wording; that assertion was updated to match the new copy.

## Boundaries and limitations

- Correct/incorrect responses remain observations; revision is an invitation, not a judgment. No claim of mastery, retention, competence or certification is made.
- The interval remains provisional; no claim that its timing is clinically or educationally validated is made.
- Progress remains in memory only. Normal route navigation preserves it; explicit reset clears it; a later application session does not restore it.
- Background/resume and process-restart behavior were not device-tested. OS lifecycle behavior can determine whether a backgrounded process remains alive.
- No real learner, external reviewer or independent FR/EN/AR linguistic validation was performed.
- M1/M5 content, the A36 reviewer artifact, schemas, fixtures, published-only loading and clinical boundaries were not changed.

## Recommended next improvement

If device acceptance is authorized, verify background/resume and force-stop/relaunch behavior on supported Android configurations before making stronger lifecycle claims in learner-facing copy.
