# SANAD Academy — Batch A37 End-to-End Learning Loop

## 1. Research-first consultation

Consulted before implementation:

- Academy reports A1–A36.
- Programme II Batches 1–5 and Programme III Batches 1–6.
- Master syntheses, approved scope/roadmap and clinical/evidence/decision registers.
- A29 progress semantics, A30–A36 M1/M5 decisions and A36 post-A35 reviewer baseline.

Programme I remains unavailable. No learner, reviewer or device evidence was added.

## 2. Actual production baseline

The published-only loader exposes only:

- Module: none; core modules remain draft and filtered out.
- Lesson: `lesson-active-retrieval`
- Activity: `activity-active-retrieval`
- Supplementary curriculum only.

Draft M1/M5 lessons and preview fixtures are not production content.

## 3. Learning loop inspected

The learner journey was traced through the supplementary lesson, MCQ submission, retry feedback, session progress, revision recommendation and module objective display.

The major state boundary was between:

- persisted objective state
- revision due date
- learner-facing objective labels

## 4. Selected defect

**Defect:** an objective remained labeled by its latest answer state after its provisional revision date arrived.

Before correction:

- A correct response stored `revisionDueAt` but retained `correct_response_observed`.
- The revision screen knew the recommendation was due, but module objective cards had no due-revision display.
- `AcademyLearningState` already included `due_for_revision`, but the learning engine never assigned or derived it for display.

Root cause:

- Due status was calculated only by the revision recommendation screen.
- Objective display code read stored state alone and did not compare it with the current UTC time.

This is a learning-loop defect because it is a small but visible mismatch: the learner can know a revision is due in one screen while seeing an objective as merely observed in another.

## 5. Correction

Added `getObjectiveDisplayState` in `src/features/academy/learning-engine.ts`.

It:

- Returns `due_for_revision` when `revisionDueAt <= now` and the objective has a latest outcome.
- Preserves the stored objective state unchanged.
- Preserves future and completed states until their actual display-time condition arrives.
- Throws for invalid ISO timestamps consistently with existing learning-engine validation.

Updated `AcademyModuleScreen` to use the display-state helper while leaving stored progress unchanged.

No M1 content, A36 artifacts, M5 content, clinical content or publication state was changed.

Before/after:

- Before: an overdue objective could show `correct_response_observed`.
- After: it shows the localized `dueForRevision` label in the module objective card.

## 6. Verification

Added a regression test proving:

- The state remains `correct_response_observed` before the due date.
- Display state becomes `due_for_revision` on the due date.
- Stored state is not mutated by display-state derivation.

Validation:

- Learning engine + Academy screen tests: 70 tests passed.
- Full focused Academy suite: 139 tests passed.
- `npm run typecheck`: passed.
- Targeted ESLint: passed.
- `git diff --check`: passed.

The full Academy suite count increased from 138 to 139 with the A37 display-state test.

## 7. Preserved behavior

- Session-only progress remains unchanged.
- Stored objective state remains A29-compatible.
- Correct/incorrect aggregate counts remain unchanged.
- Revision due intervals remain provisional.
- Published-only loader remains enforced.
- A36 M1 reviewer artifacts and M1 learner content remain untouched.

## 8. Remaining limitations

- No real learner or device validation was performed.
- The due-state derivation is UTC-based display logic; a learner-clock or timezone UX acceptance run is not included.
- Revision remains session-only and is not persisted across app sessions.
- The only production-published lesson remains the supplementary active-retrieval lesson.

## 9. Recommended next batch

Improve the session-only revision message to explain that it is a provisional reminder and to retain truthful progress when the learner resets or leaves the session.
