# SANAD Academy — Batch A26: Model Lesson Excellence

## Outcome

Created `lesson-active-retrieval-v1-2`, a non-clinical v1.2.0 draft successor to the
published v1.0.0 lesson and the existing v1.1.0 draft. It sequences reflection,
explanation, worked comparison, discrimination, contextual application, and final
sequence reconstruction. The new material remains excluded from the production loader.
No learner outcomes were evaluated.

## Research-first consultation

Research was reviewed before implementation inspection. Programme I remains unavailable
and was not reconstructed. Consulted exact governing records:

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`;
  `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`;
  `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`;
  `SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md`.
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`;
  `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`;
  `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`;
  `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`.
- All six Programme II research batches under
  `docs/research/research-programme-ii/` (Batches 1, 2, 3, 4 NSI, 4 architecture,
  and 5 integrated specification).
- All six Programme III research batches under
  `docs/research/research-programme-iii/` (clinical validation, evaluation method,
  nursing needs, bilingual validation, privacy/ethics, and integrated audit).
- All Academy reports A1–A25 (`docs/SANAD_ACADEMY_BATCH_A*_*.md`), including
  `docs/SANAD_ACADEMY_BATCH_A24_EDUCATIONAL_EXCELLENCE.md` and
  `docs/SANAD_ACADEMY_BATCH_A25_INSTRUCTIONAL_FEEDBACK_AND_RETRIEVAL.md`.

The A25 report, current v1.0/v1.1 lesson records, activity/objective maps, all six
renderers, feedback components, learning-sequence validation/reader, publication loader,
review metadata, and Academy tests were then inspected.

### Governing decisions and evidence limits

- Preserve five modules/19 core slots and keep this learning-method lesson supplementary.
- Retain offline bundled content, published-only production loading, session-only progress,
  FR/EN/AR localization, RTL behavior, and existing activity types.
- Keep clinical, bilingual, and editorial approval separate. C-1 / CR-01 / CR-04,
  CR-Q02, G-1 / CR-10, the M2 Arabic discrepancy, and other clinical decisions remain
  unresolved and outside this non-clinical batch.
- A24 records WHO's *Global Competency and Outcomes Framework for Universal Health
  Coverage* (2022), retrieval/distributed-practice research, and feedback/worked-example
  evidence as design support, not proof of SANAD efficacy.
- The lesson relies only on the existing `source-roediger-butler-2011` record
  (`verified_secondary_record`) for the bounded recall-before-checking explanation.
  It does not support guaranteed memory improvement, durable retention, professional
  transfer, competence, or clinical performance. No new source or evidence claim was added.
- No SANAD usability, retention, learner-performance, or outcome study exists in the
  consulted record. No reviewer acceptance or endorsement is implied.

## v1.1.0 instructional diagnosis

- **Initial retrieval:** the prompt asked learners to think how they could check an idea,
  before supplying a concrete prior-study context. It could prompt reflection but did
  not clearly establish a useful baseline or preview how to revisit it.
- **Explanation:** “recall, check, correct” was concise and bounded, but the contrast
  between source-visible study and retrieval was not developed into separate practice.
- **Worked example:** the library-hours example was understandable and safely fictional.
  It illustrated the distinction but was static, with no learner decision about why the
  two approaches differ.
- **Discrimination:** the first MCQ asked learners to identify recall-before-checking
  from alternatives. Its option feedback was authored, but it remained a recognition
  task in the same example context.
- **Application and feedback:** despite its “application” label, the first item did not
  transfer the principle to a new study situation. Its rationale was useful but repeated
  the explanation. The final MCQ used the same response format and substantially repeated
  the first distinction.
- **Final retrieval:** a second selection among described options did not require the
  learner to reconstruct the sequence. Both assessed items measured recognition more
  than independent recall.
- **Length/load:** the five-minute lesson was short and readable; adding more repeated
  MCQs would increase question count without resolving the objective mismatch.

## v1.2.0 draft design

The objective is to distinguish retrieval from rereading, choose a recall-and-check
sequence in a fictional study situation, and restate its steps in order. All three
activities link to that objective.

| Sequence | Learner task and purpose |
|---|---|
| Initial reflection | Voluntary, unsaved recall of a recent study approach; establishes a personal comparison point without collecting a response. |
| Objective and principle | States the observable target; explains hide source → attempt recall → reopen, compare, correct. No outcome promise. |
| Worked comparison | Contrasts source-visible rereading/copying with recall before checking using a fictional community-garden schedule. |
| Discrimination MCQ | Four plausible study choices distinguish source-visible familiarity, full recall/check, recall without verification, and copying first. Every option has authored, answer-specific reasoning. |
| Application scenario | Noor studies a fictional neighborhood-fair program with two details, a context distinct from the example. Three choices receive their own rationale/takeaway and terminal debrief; the scenario is retryable and does not infer mastery. |
| Final ordering | Learner reconstructs the three-step sequence after application. Incorrect submission can reveal the authored expected order and rationale; retry is allowed. |
| Final reflection/self-check | Voluntary unsaved recall revisits the objective, followed by a concise three-step comparison. Correctness is not treated as mastery. |

Three distinct activities are the minimum selected here: discriminate among similar study
choices, apply the principle in a new fictional context, and reconstruct the sequence.
MCQ, branching scenario, and ordering each serve a different purpose. True/false,
multi-select, and matching were not added merely for renderer coverage.

### Feedback and architecture limits

Feedback explains the distinction rather than attributing a reason to a learner. MCQ
option explanations are authored for each choice and appear only after submission.
Scenario choices present their authored reasoning after selection; the branch is not
graded as clinical or professional performance. Ordering uses the existing expected
sequence and shared post-submission feedback.

The existing architecture has no free-response renderer. Reflection remains optional,
unrecorded, and unassessed; ordering is scaffolded by visible step cards, not unaided
free recall. The lesson therefore offers a stronger practice exemplar, but cannot verify
independent recall or learning. This limitation is explicit rather than masked by a score.

## Versioning, safeguards, and validation

- v1.0.0 remains published with its original publication evidence. v1.1.0 remains its
  own draft. Neither version was overwritten or changed by A26.
- v1.2.0 lesson, objective, sections, and three activities are `draft`, supplementary,
  educational, and have no publication evidence. `supplementaryLessonIds` remains
  `['lesson-active-retrieval']`; the production loader exposes only published v1.0.0.
- No core lesson, clinical content, source claim, review package, clinical decision,
  publication state, module slot, identity tracking, or progress behavior was changed.
- Academy plus targeted navigation regressions: **8 suites, 160 tests passed**. Coverage
  includes objective/sequence/version/loader integrity, locale completeness, existing
  answer-gating and feedback behavior, scenario behavior, RTL, and progress/navigation.
- `npm run typecheck`, targeted Academy ESLint, and `git diff --check`: passed.
- This was focused Academy/navigation validation, not a full application suite, Android
  build, learner study, or outcome evaluation.

## Modified files

- `src/features/academy/modules.ts` — new v1.2.0 draft lesson, objective, and activities.
- `src/features/academy/__tests__/academy-content.test.ts` — sequence, alignment,
  localization, version, loader, and draft-state assertions; bundled inventory counts.
- `src/features/academy/__tests__/learning-engine.test.ts` — updated bundled inventory
  counts; production supplementary assertions remain unchanged.
- `docs/SANAD_ACADEMY_BATCH_A26_MODEL_LESSON_EXCELLENCE.md` — this research and
  implementation report.

Pre-existing dirty, untracked, and generated files were preserved. No files were staged;
no commit, push, fetch, reset, clean, stash, branch switch, build, install, or Android
operation was performed. Publication and qualified review remain future gates.
