# SANAD Academy — Batch A27: Constructed Recall and Model Comparison

## Research-first consultation

Before implementation, I reviewed all Academy batch reports A1–A26, including:

- A1–A6: `SANAD_ACADEMY_BATCH_A1_PRODUCT_REALITY_AND_BLUEPRINT.md`,
  `SANAD_ACADEMY_BATCH_A2_LEARNING_ENGINE_FOUNDATION.md`,
  `SANAD_ACADEMY_BATCH_A3_LEARNER_EXPERIENCE.md`,
  `SANAD_ACADEMY_BATCH_A4_REVISION_PERSISTENCE_PILOT.md`,
  `SANAD_ACADEMY_BATCH_A5_FIRST_PRODUCTION_LESSON.md`, and
  `SANAD_ACADEMY_BATCH_A6_CURRICULUM_ALIGNMENT_AND_MODULE_1.md`.
- A7–A12: `SANAD_ACADEMY_BATCH_A7_MODULE_1_EVIDENCE_AND_CONTENT.md`,
  `SANAD_ACADEMY_BATCH_A8_SOURCE_VERIFICATION_AND_EDITORIAL_READINESS.md`,
  `SANAD_ACADEMY_BATCH_A9_MODULE_1_REVIEW_AND_MODULE_2.md`,
  `SANAD_ACADEMY_BATCH_A10_PREVENTION_LESSON.md`,
  `SANAD_ACADEMY_BATCH_A11_MODULE_3_CONSULTATION_LESSON.md`, and
  `SANAD_ACADEMY_BATCH_A12_MODULE_4_FOLLOW_UP_LESSON.md`.
- A13–A18: `SANAD_ACADEMY_BATCH_A13_CURRICULUM_AND_EVIDENCE_AUDIT.md`,
  `SANAD_ACADEMY_BATCH_A14_EVIDENCE_AND_REVIEW_REPAIR.md`,
  `SANAD_ACADEMY_BATCH_A15_MODULE_5_PREVENTION_COMPLETION.md`,
  `SANAD_ACADEMY_BATCH_A16_CROSS_MODULE_INTEGRATION_AUDIT.md`,
  `SANAD_ACADEMY_BATCH_A17_MODULE_2_IMMEDIATE_RESPONSE_COMPLETION.md`, and
  `SANAD_ACADEMY_BATCH_A18_IMMEDIATE_RESPONSE_EVIDENCE_ADJUDICATION.md`.
- A19–A24: `SANAD_ACADEMY_BATCH_A19_HUMAN_REVIEW_READINESS.md`,
  `SANAD_ACADEMY_BATCH_A20_SOURCE_TRACEABILITY_CLOSURE.md`,
  `SANAD_ACADEMY_BATCH_A21_TARGETED_TRACEABILITY_REPAIR.md`,
  `SANAD_ACADEMY_BATCH_A22_HUMAN_REVIEW_ENGAGEMENT_PLAN.md`,
  `SANAD_ACADEMY_BATCH_A23_REVIEWER_OUTREACH_PACK.md`, and
  `SANAD_ACADEMY_BATCH_A24_EDUCATIONAL_EXCELLENCE.md`.
- A25–A26: `SANAD_ACADEMY_BATCH_A25_INSTRUCTIONAL_FEEDBACK_AND_RETRIEVAL.md` and
  `SANAD_ACADEMY_BATCH_A26_MODEL_LESSON_EXCELLENCE.md`.

I also revisited all six Programme II and six Programme III reports under
`docs/research/research-programme-ii/` and `docs/research/research-programme-iii/`;
the master synthesis, requirements/decision register, evidence/source register,
clinical-content register, approved-scope candidate roadmap, research inventory,
consolidation handover, and `docs/SANAD_ACADEMY_FINAL_MASTER_AUDIT.md`. The bounded
educational source record and its cited Roediger–Butler reference were checked.
Programme I remains unavailable and was not reconstructed.

Governing decisions retained: five modules and 19 core lesson slots; supplementary
learning stays separate; bundled/offline content and published-only production
loading; session-only progress; FR/EN/AR and RTL support; no persistent learner
identity, response analytics, gamification, clinical competence claims, or
unapproved clinical publication. Open clinical and Arabic-review decisions remain
open. The audit’s “readiness work, not implementation” advice is a recommendation,
not a binding prohibition on this explicitly requested non-clinical draft.

A27 advances the educational vision by enabling a learner to generate an answer
before comparing it with authored guidance, without collecting or judging that
answer. The available source supports the bounded recall-before-checking example;
it does not establish individual learning outcomes, durable retention, transfer,
or clinical performance.

## Architecture finding and learner experience

The gap was confirmed. The existing activity union had six activity types but no
learner-authored short answer. `ActivityShell` evaluates a boolean and feeds
correctness/progress callbacks, so reusing it for free text would falsely imply
semantic grading. A reflection prompt is voluntary but has no write-and-compare
experience; MCQ, ordering, and matching cannot substitute for constructed recall.

Added `constructed_recall` as a separate activity and renderer. The learner can
write up to 2,000 characters, then explicitly reveal the model answer; revealing
with an empty response is allowed. The model and optional comparison guidance are
authored content. The UI makes no correctness, mastery, or competence inference.
The optional reflection is a localized prompt, not another response field.
“Clear and try again” removes both the text and revealed model.

The response exists only in component-local state. It is not passed to
`onSubmitted`, `onAttempt`, or `onCompleted`, nor placed in progress, storage,
analytics, navigation parameters, logs, or export paths. Input autocomplete,
autofill, autocorrection, and spellcheck are disabled. The response and reveal
state clear on reset, route blur, or app background; no persistent restoration
mechanism exists. Tests exercise those boundaries. Device/IME-specific behavior
was not tested; native keyboard, screen-reader, and physical-device acceptance
remain necessary before any learner-facing release.

## Versioned supplementary draft

Added `lesson-active-retrieval-v1-3` / review version `1.3.0`, status `draft`,
separate from the five-module core curriculum. It retains v1.0.0, v1.1.0, and
v1.2.0 records unchanged and does not modify `supplementaryLessonIds`.
Production loading remains limited to the published v1.0.0 lesson.

The concise sequence is:

1. Voluntary initial recall, explicitly unrecorded.
2. Observable objective and a bounded recall-before-checking explanation.
3. Worked comparison using a fictional photo-exhibition schedule.
4. MCQ discrimination of rereading, recall-without-checking, and recall-then-check.
5. A new fictional community-garden scenario with authored feedback per choice.
6. Final constructed recall of the sequence, model answer, comparison guidance,
   and optional private reflection.

The objective maps to all three activities: distinguish the strategies, choose
the sequence in a changed fictional context, and reconstruct its steps in the
learner’s own words. MCQ feedback explains each authored choice; scenario feedback
addresses the selected reasoning. Constructed recall shows model elements without
claiming the learner’s wording is exhaustive or evaluating it. The redundant
ordering assessment from v1.2 was not copied into the successor.

## Safeguards, validation, and limitations

- The new content is educational, non-clinical, sourced only to the existing
  bounded retrieval-practice record, and remains draft; no clinical wording,
  answer, review state, or approval metadata was changed.
- Five modules, 19 core slots, the production loader, and v1.0.0–v1.2.0 lesson
  records were preserved. The new activity cannot enter the boolean-correctness
  shell, and its content requires complete FR/EN/AR model-answer localization.
- Focused UI tests cover hidden-before-reveal behavior, empty/non-empty input,
  reset, navigation blur, app background, keyboard dismissal, reader-managed
  scrolling, no progress callbacks, autofill/privacy props, and FR/EN/AR/RTL.
- Content tests cover objective/activity mapping, sequence order, required
  localized model-answer content, prior versions, unchanged supplementary
  production IDs, and published-only loading.
- Validation: 4 focused Academy suites passed (115 tests), TypeScript typecheck
  passed, targeted ESLint passed, and `git diff --check` passed. This was not a
  full application suite, native build, Android run, or device acceptance.
- No learner evaluation was performed; no claim of improved retention, mastery,
  competence, transfer, or educational effectiveness is made.

## A27 file inventory

- `src/features/academy/activities.ts` — new constructed-recall activity type.
- `src/features/academy/activities/AcademyActivityRenderer.tsx` — dispatches to
  the dedicated, non-graded renderer.
- `src/features/academy/activities/ActivityShell.tsx` — excludes constructed
  recall from correctness evaluation.
- `src/features/academy/activities/ConstructedRecallActivityRenderer.tsx` —
  ephemeral input, model reveal, localized comparison, reset, and lifecycle
  clearing.
- `src/features/academy/activities/activity-utils.ts` and
  `src/features/academy/validation.ts` — renderability and localized-content
  validation for the new activity type.
- `src/features/academy/modules.ts` — v1.3.0 draft lesson, objective, and three
  aligned activities; earlier lesson versions retained.
- `src/localization/index.ts` — FR/EN/AR input, privacy, reveal, model, and retry
  strings.
- `src/features/academy/activities/__tests__/ConstructedRecallActivityRenderer.test.tsx`
  — interaction, lifecycle, privacy-prop, and locale/RTL tests.
- `src/features/academy/__tests__/academy-content.test.ts` and
  `src/features/academy/__tests__/learning-engine.test.ts` — version, sequence,
  loader, count, and objective-mapping assertions.

Existing unrelated, dirty, and generated files were preserved. Nothing was staged,
committed, pushed, fetched, reset, cleaned, stashed, built, or installed.
