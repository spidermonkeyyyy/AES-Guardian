# SANAD Academy — Batch A29
## Truthful Learning Progress, Assessment Semantics and Constructed Recall

**Mode:** Progress-contract correction and focused regression validation.
No clinical content, publication state, content pack, database, or schema changed.

## Research-first consultation

Reviewed `docs/SANAD_ACADEMY_BATCH_A1_PRODUCT_REALITY_AND_BLUEPRINT.md` through
`docs/SANAD_ACADEMY_BATCH_A28_WHOLE_CURRICULUM_EDUCATIONAL_AUDIT.md`, repeating
the required consultation rather than relying on prior-session conclusions.
Particular references: A2 learning engine, A4 revision behavior, A19 review
readiness, A24 educational quality, A25 feedback, A26 model-lesson objectives,
A27 constructed recall, and A28 curriculum audit.

Also reviewed all reports under `docs/research/research-programme-ii/` and
`docs/research/research-programme-iii/`; `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`,
`SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`,
`SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`,
`SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`,
`SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`,
`SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`, and
`SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md` in
`docs/research/master-synthesis/`; `docs/SANAD_ACADEMY_FINAL_MASTER_AUDIT.md`;
and the relevant educational evidence cited in A24/A27. Programme I remains
unavailable and was not reconstructed.

Governing constraints retained: five modules / 19 core slots; supplementary
content stays separate; bundled/offline content and published-only production
loading; session-only progress; FR/EN/AR and RTL; no response collection,
identity linkage, analytics, gamification, mastery claim, or clinical decision.
Open clinical decisions—including C-1 / CR-01 / CR-04, CR-Q02, G-1 / CR-10 and
the M2 Arabic discrepancy—remain untouched. A2 is historical; later settled
privacy and educational requirements govern this work. A4's 1/3/7/21-day
revision intervals remain provisional, not validated retention intervals.

The A28 finding was confirmed: fixed-answer completion and objective status did
not preserve an activity's latest correctness, and constructed recall had no
progress callback. This batch adds transparent participation and observation
semantics without scoring the learner's written response.

## Existing lifecycle and defects

- Fixed-answer controls previously had no progress state until submission.
  Submission completed the activity whether correct or incorrect; objective
  counts recorded the outcome, but the activity snapshot could not show it.
- A correct answer changed objective state to `demonstrated`; this name overstated
  the evidence even though only one answer had been observed. Incorrect answers
  did not create that state.
- A retry submitted again to the objective engine, but no per-activity outcome
  showed that the latest response had changed.
- A confirmed scenario choice counted as an attempt; reaching either terminal
  completed the scenario interaction. Terminal paths did not provide objective
  correctness evidence. The reader did not complete a lesson after a scenario
  terminal.
- Constructed recall kept response text in component state, but typing/revealing
  did not mark an attempt or complete its lesson interaction. Empty reveal was
  allowed, but had no progress effect.
- Lessons complete when all authored activity IDs are complete. This means an
  incorrect submission can complete an interaction/lesson; it does not mean the
  objective was answered correctly. A constructed-recall activity could
  otherwise block a mixed lesson indefinitely.

## Explicit progress contract

| Concept | Stored meaning |
|---|---|
| Not started | No recorded learner interaction with the activity. |
| Attempted | A fixed-answer choice/action, scenario choice, or constructed-recall typing/reveal was made. |
| Completed | The authored interaction was submitted, a scenario terminal was reached, or the model answer was revealed. |
| Correct response observed | An authored, objectively gradable response matched its key on one recorded attempt. |
| Incorrect response observed | An authored, objectively gradable response did not match its key on one recorded attempt. |
| Ungraded participation | A completed scenario or constructed-recall interaction with no automated correctness judgement. |
| Objective evidence | Correct/incorrect counts and latest outcome from fixed-answer activities explicitly linked to that objective. |

These are not interchangeable. `activityOutcomes` stores only the latest
per-activity `correct`, `incorrect`, or `ungraded` result. Objective progress
retains attempt/correct/incorrect counts and the latest objective outcome.
The session-only objective state is now `correct_response_observed`, not
`demonstrated`; it never means mastery, competence, durable retention, or
transfer. An incorrect latest answer leaves the state `in_progress`, while
earlier counts remain visible in aggregate.

Selecting or changing a fixed-answer control now records an attempt without
completing it. Submission separately records completion and its correct/incorrect
outcome. A retry updates that activity's latest outcome and adds an objective
attempt; it does not erase prior aggregate counts. Lesson completion means all
authored interactions were completed, irrespective of correctness.

Every confirmed scenario edge records an attempt. Reaching either terminal
records the activity as completed and ungraded, with no objective assessment.
The reader now checks mixed/scenario lessons for completion after terminal
arrival.

Constructed recall records an attempt when text is entered or the model is
revealed, and records ungraded completion only when the authored model is
revealed. Empty reveal remains permitted. It is not routed through boolean
grading or objective callbacks. Reset, route blur, app background, and unmount
clear local text/reveal state; leaving without revealing does not complete it.

## Privacy, localization and revision boundaries

The written response remains only in the renderer's local state. Attempt and
completion callbacks carry no answer text; progress holds activity IDs and
outcomes only. It is not added to navigation parameters, objective progress,
storage, logs, analytics, exports, or session summaries. A mixed-lesson
integration test verifies that a non-empty response is absent from the complete
progress snapshot after reveal. `clearSession` clears all progress and outcomes.

Progress labels now distinguish observed correct, observed incorrect, and
ungraded participation in FR/EN/AR. Arabic progress text uses RTL layout.
Objective/dashboard wording describes the latest correct response as one
attempt, not mastery. Revision copy no longer labels understanding as weak or presents the
spacing schedule as validated; the provisional interval values and behavior
remain unchanged.

## Changes and exact A29 files

- `src/features/academy/learner-progress.ts` — session-only outcome map and
  attempted/completed state updates.
- `src/features/academy/learning-engine.ts`, `types.ts` — rename objective state
  to `correct_response_observed`; preserve observed counts and revision behavior.
- `src/features/academy/activities/AcademyActivityRenderer.tsx`,
  `McqActivityRenderer.tsx`, `TrueFalseActivityRenderer.tsx`,
  `MultiSelectActivityRenderer.tsx`, `OrderingActivityRenderer.tsx`, and
  `MatchingActivityRenderer.tsx` — report learner engagement before submission.
- `src/features/academy/activities/ConstructedRecallActivityRenderer.tsx` —
  report ID-only attempts and ungraded completion on reveal.
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx` — connect
  completion/outcome callbacks, preserve objective grading boundaries, and
  complete mixed/scenario lessons.
- `src/features/academy/screens/AcademyModuleScreen.tsx`,
  `AcademyProgressScreen.tsx`, `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`,
  and `src/localization/index.ts` — truthful progress, objective, and revision
  wording with FR/EN/AR coverage.
- `src/features/academy/__tests__/learner-progress.test.ts`,
  `learning-engine.test.ts`, `activities/__tests__/ConstructedRecallActivityRenderer.test.tsx`,
  and `screens/__tests__/academy-screens.test.tsx` — contract and UI regressions.

These are the files directly touched for A29; several were already dirty or
untracked from earlier batches. All other pre-existing worktree and generated
files were preserved.

## Validation and limitations

- `npx jest src/features/academy --runInBand` — **7 suites, 136 tests passed**.
  Coverage includes correct/incorrect/retry outcomes, selection-before-submit,
  scenario terminal semantics, mixed graded/ungraded lesson completion,
  constructed-recall empty/non-empty reveal, lifecycle clearing, session reset,
  FR/EN/AR progress labels and Arabic RTL, loader/version integrity, and
  existing Academy navigation/progress/renderers.
- `npm run typecheck` — passed.
- Targeted ESLint over all A29 implementation and test files — passed.
- `git diff --check` — passed.
- Tests emitted existing non-failing React Native Animated `act(...)` warnings.
  No full application suite, native build, Android/device test, or learner
  evaluation was performed.

No persistent-state migration is needed: Academy progress is in-memory and
resets with the session. No content or production-loader change was made;
published-only loading, supplementary version history, and review/publication
states are unchanged. The revision schedule remains unvalidated, and a single
correct response remains only one observed answer—not evidence of mastery.
