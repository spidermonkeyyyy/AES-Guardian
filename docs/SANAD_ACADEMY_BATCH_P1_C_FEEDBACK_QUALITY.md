# SANAD Academy — Batch P1-C: Feedback Quality and Response-Specific Support

## Status

Audited all seven live activity renderers and the shared feedback path. The existing schema and UI already provide substantial authored feedback, so no new feedback schema, clinical copy, hint sequence, or content was justified. One narrow rendering defect was confirmed and corrected: an incorrect multi-select submission now displays authored explanations for omitted correct options as well as selected options.

The change is a presentation of existing authored `optionFeedback`, not a diagnostic. It does not interpret why an option was omitted or label the learner.

## Research-first consultation and source basis

Re-read the Programme IV architecture/evidence sections and the learning-engine compendium’s feedback and adaptive-design recommendations, applying the explicit P1-C and product constraints. Also reviewed P1-A, A29, A37–A40, and the directly relevant A25 instructional-feedback audit. Programme I remains unavailable and was not reconstructed.

Relevant governing decisions:

- A25 found that option explanations were shown only for selected options and explicitly recorded the resulting multi-select omission-feedback limitation. It also distinguishes a rationale hypothesis from evidence of effectiveness.
- A29 separates interaction completion from graded response observations; no feedback here changes attempt evidence or objective status.
- A37/A38 revision status remains session-local and provisional.
- The P1-A hint remains optional and does not affect correctness; hint viewing is not a learner deficit.
- Clinical content remains gated by its publication/review lifecycle; no draft or source copy was edited.

**Evidence classification:** This is a product-level display correction that surfaces an already-authored explanation when the learner’s submitted set omits a correct option. It is not a clinical recommendation, standard, or validated teaching intervention. No educational-effectiveness claim is made, so no external publication is relied on as proof of this UI behavior.

The sole published lesson’s existing source record is Roediger III & Butler, “The critical role of retrieval practice in long-term retention,” *Trends in Cognitive Sciences* 15(1), 20–27 (2011), DOI: https://doi.org/10.1016/j.tics.2010.09.003. The repository marks it both `primary_study` and `verified_secondary_record`; Programme IV flags that metadata discrepancy. It supports the existing bounded recall-before-checking lesson only, not this renderer correction or any SANAD efficacy claim.

## Live implementation audit

| Renderer/path | Observed feedback behavior | Finding |
|---|---|---|
| MCQ | Shows correctness after submission; an incorrect answer reveals the authored key, general `FeedbackSpec`, and selected option’s authored explanation when present. A correct choice gets its authored option explanation. | Existing response-specific support is adequate; no content added. |
| True/false | Shows correctness and expected statement after an incorrect answer; optional rationale, takeaway, boundary and retry text render only when authored. | No invented explanation; existing fallback is truthful. |
| Multi-select | Shows correctness, expected set, general `FeedbackSpec` and selected options’ explanations. Previously omitted correct options’ explanations were not shown. | Confirmed gap; corrected below. |
| Ordering | Shows correctness and expected order after an incorrect answer, plus authored general feedback. | No per-position explanation is authored in this schema; renderer does not diagnose a particular ordering error. |
| Matching | Shows correctness and expected pairs after an incorrect answer, plus authored general feedback. | No pair-specific explanation is authored; no inferred diagnosis. |
| Branching scenario | Shows authored feedback on each chosen transition; terminal debrief and optional overall feedback are displayed, with path review. | Remains ungraded; no fabricated correct/incorrect result. |
| Constructed recall | Keeps typed response local to the component; learner may reveal an authored model answer/comparison guidance and retry. | No text is graded, persisted, parsed, or sent to the orchestrator. |
| Hint pathway | Existing single optional hint is localized and session-tracked; it does not change correctness. | No reviewed staged-hint content exists to justify a multi-stage workflow. |

`FeedbackDetails`, `ActivityOptionFeedback`, and the shared activity shell present optional fields without filling missing explanations. Fixed-answer answer keys remain submission-gated. Existing localization covers feedback labels in FR/EN/AR and uses direction-aware layout for Arabic. No independent linguistic review was performed.

Production inspection confirmed the published supplementary active-retrieval MCQ has a localized explanation for both options. Core clinical activities remain unpublished drafts and were not altered. Existing content validation checks option references and locale completeness where publication requires it.

## Correction

`MultiSelectActivityRenderer` now includes authored explanations for all selected options plus any omitted correct options after an incorrect submission. On a correct submission it continues to show explanations only for selected options. Missing authored explanations remain absent; no generic rationale is fabricated.

Added a synthetic regression in `academy-screens.test.tsx`: select one correct and one incorrect option, submit, and verify that the omitted correct option’s authored explanation appears only after submission.

## Files changed

- `src/features/academy/activities/MultiSelectActivityRenderer.tsx` — render the omitted correct-option explanations after an incorrect set.
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` — cover the omitted-option behavior with synthetic content.
- This report.

No modules/content text, clinical guidance, database/schema, learner profile, event persistence, publication state, or generated Android/Gradle files were changed intentionally.

## Validation and limitations

- `npx jest src/features/academy --runInBand --silent` — **9 suites, 171 tests passed**.
- `npm run typecheck` — passed.
- Targeted ESLint on the changed renderer and screen-test file — passed.
- `git diff --check` — passed.

These are synthetic/unit regressions, not learner testing. No hint-staging behavior, concept-tag routing, clinical validation, independent French/Arabic review, native build, or device testing was performed. Existing feedback depth varies by authored activity; absent authored fields are not replaced with guesses. No content was published.
