# SANAD Academy — Batch A39: Published Supplementary Lesson Quality

## Research-first consultation

Consulted before implementation:

- SANAD Academy batch reports A1–A38, with particular attention to A25 Instructional Feedback and Retrieval, A26 Model Lesson Excellence, A27 Constructed Recall and Model Comparison, A28 curriculum boundaries, A29 progress semantics, A37 display-only due-revision derivation and A38 session-only messaging.
- Programme II Batches 1–5, including both Batch 4 reports, in `docs/research/research-programme-ii/`.
- Programme III Batches 1–6 in `docs/research/research-programme-iii/`.
- Master research synthesis, approved scope/roadmap, requirements and decision register, evidence/source register, clinical content/validation register, file inventory and research handover in `docs/research/master-synthesis/`.

Programme I remains unavailable and was not reconstructed.

Governing decisions retained:

- Supplementary learning stays distinct from the five-module/19-slot core curriculum. Production loading remains published-only and offline-bundled.
- A29 separates attempts, completed interactions and observed outcomes. Constructed recall is private, ungraded participation; scenario completion is ungraded. Neither is objective-assessment evidence. A correct MCQ remains one observed response, not mastery.
- A25/A27 support a bounded design principle: let a learner attempt recall before revealing authored guidance, and do not invent feedback. The existing Roediger–Butler source record is classified as a secondary record; this supports a design rationale, not a SANAD effectiveness claim.
- Existing revision intervals remain provisional. A37 due status is display-only. A38 session-only progress wording and behavior remain unchanged.
- Draft successors require review and remain excluded from production. No content or approval is published by this batch.

Evidence limitations and unresolved questions: there is no SANAD learner study, retention or transfer measure, independent educational review, or independent FR/EN/AR review. Clinical-register questions remain open and are outside this non-clinical lesson.

## Confirmed production baseline

The production loader is published-only. It exposes no published core module and only:

| Entity | Exact production record |
|---|---|
| Pack | `sanad-academy`, `1.0.0` |
| Lesson | `lesson-active-retrieval`, review version `1.0.0`, `published`, `supplementary` |
| Objective | `objective-active-retrieval`, `published` |
| Activity | `activity-active-retrieval`, review version `1.0.0`, `published`, MCQ |

The lesson renders a learning-objective section, a concise explanation (“close the resource, state the idea in your own words, then verify and correct”), a passive-rereading versus active-retrieval comparison, a source card, and one two-option MCQ. That MCQ is the objective’s only assessment activity. Draft successors v1.1.0, v1.2.0 and v1.3.0 are bundled separately but are not listed in `supplementaryLessonIds` or exposed by the production loader. Draft previews are not production content.

## Instructional walkthrough and highest-impact defect

**Purpose and explanation:** The objective is bounded and understandable: explain the purpose of active retrieval in a short review. The explanation contributes directly and distinguishes retrieval from rereading, although it is presented before learners have any chance to try the strategy themselves.

**Activity and feedback:** The production activity asks which of two practices best represents retrieval. “Reread without self-testing” is contrasted with “state the idea from memory, then verify.” The activity is correctly linked to the objective; authored incorrect and correct option explanations appear after submission, and retry is enabled. However, the choices disclose the contrast before the learner generates a response. This is recognition of an already-explained idea, not an actual unaided retrieval attempt. The two options also make the distinction unusually easy to recognize.

**Selected defect:** The only production activity does not require the learner to retrieve information before seeing answer choices, despite the lesson’s purpose and title. This wastes the main instructional opportunity in a three-minute supplementary lesson: the learner reads about recall and selects a description but never performs the recall-then-check sequence.

**Why this is the highest-impact correction per minute:** A25/A27’s bounded retrieval principle supports an attempt before showing model guidance. An existing typed `constructed_recall` renderer already supports an ephemeral response followed by optional model reveal, without grading or retaining the response. The existing v1.3 draft already contains such an activity, so placing it before recognition/application practice is smaller and safer than inventing a renderer or adding clinical content.

No evidence establishes that this change improves learning outcomes. It is an instructional-design correction supported by the repository’s stated retrieval principle, not a measured effectiveness claim.

## Narrow correction and version boundary

The current published v1.0.0 lesson and activity remain unchanged. The production loader, `supplementaryLessonIds`, publication state, content pack version, and all prior v1.1/v1.2 draft records remain unchanged.

Refined only the existing `lesson-active-retrieval-v1-3` draft candidate, incrementing its review version to `1.3.1`:

1. Keep the existing initial private recall, objective, explanation and fictional example.
2. Move the existing constructed-recall activity immediately after the example and before the recognition MCQ and fictional scenario.
3. Keep the learner’s typed response ephemeral and ungraded; reveal the authored model only on request.
4. Restrict `objective-active-retrieval-v1-3.assessmentActivityIds` to the discrimination MCQ. The scenario and constructed-recall activity remain associated practice and lesson-completion activities, not graded objective evidence.
5. Keep all v1.3.1 lesson sections, objective and activities in `draft` state with no publication evidence. The draft remains excluded from the production loader.

**Before (v1.3.0 draft sequence):** explanation/example → recognition MCQ → scenario → source note → constructed recall at the end.

**After (v1.3.1 draft sequence):** explanation/example → private constructed recall and optional model comparison → recognition MCQ → scenario → source note.

This gives the learner an opportunity to attempt retrieval before seeing answer options, followed by two forms of practice. It does not change A29 completion/outcome semantics, session-only progress, A37 display derivation, or A38 messaging.

## Verification

Added/updated content assertions verify:

- Exact published lesson/activity/objective identifiers, state, review version, MCQ type, two options and objective link.
- v1.3.1 sequence places constructed recall before recognition and application.
- Only the MCQ is recorded as objective assessment; all three activities remain lesson activities.
- v1.3.1 sections, objective and activities remain drafts with no publication evidence.
- The production loader still exposes only `lesson-active-retrieval` and `activity-active-retrieval`; the v1.3.1 candidate is excluded.
- Existing schema validation and FR/EN/AR completeness continue to pass, including the constructed-recall model answer.

This verifies content relationships and gates; existing renderer/progress regressions cover post-submission feedback, retry, ungraded constructed recall, ephemeral response handling, locale and RTL behavior. It does not establish learner effectiveness or independent linguistic quality.

## Files and validation

Changed:

- `src/features/academy/modules.ts` — reordered the v1.3 draft learning sequence, corrected its objective-assessment mapping, and advanced the candidate review version to `1.3.1`; published v1.0.0 was not edited.
- `src/features/academy/__tests__/academy-content.test.ts` — asserts production baseline, draft version/state, sequence, assessment mapping, localization and published-only exclusion.
- This report.

Validation results:

- Full Academy suite: 7 suites, 146 tests passed.
- `npm run typecheck`: passed.
- Targeted ESLint on `modules.ts` and `academy-content.test.ts`: passed.
- `git diff --check`: passed.

No install, build, device testing, staging, commit, push, fetch, reset, clean, stash or branch switch was performed.

## Remaining limitations and next step

Production still serves the unchanged v1.0.0 lesson, so the instructional improvement is not yet learner-facing. v1.3.1 remains a draft pending independent educational/editorial and FR/EN/AR review and the existing publication gate. No clinical content was added; no clinical review or effectiveness claim is implied. M1/M5 content and the A36 frozen reviewer artifact were not intentionally changed.

**Recommended next step:** obtain independent educational/editorial and bilingual review of the exact v1.3.1 candidate, then decide separately whether it may advance through publication review.
