# SANAD Academy — Batch A5: First Production Lesson

**Status:** Implemented and validated as an isolated non-clinical production pilot.
**Branch:** `migration/aes-guardian`
**Scope:** One published educational lesson, one objective, one activity, lifecycle evidence and focused regression tests.

## 1. Mandatory research review

Materials consulted:

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- `docs/SANAD_ACADEMY_BATCH_A1_PRODUCT_REALITY_AND_BLUEPRINT.md`
- `docs/SANAD_ACADEMY_BATCH_A2_LEARNING_ENGINE_FOUNDATION.md`
- `docs/SANAD_ACADEMY_BATCH_A3_LEARNER_EXPERIENCE.md`
- `docs/SANAD_ACADEMY_BATCH_A4_REVISION_PERSISTENCE_PILOT.md`

Governing requirements:

- Preserve a five-module, approximately 19-microlesson Academy ambition.
- Keep microlearning short, bilingual, offline-first and non-clinical.
- Use active retrieval, concise explanation, explanatory feedback and spaced revision.
- Keep Academy access independent of incident, declaration, research and clinical-role state.
- Publish only lifecycle-approved content through the existing static pack loader.
- Do not represent content as clinical competence or physician-approved.

Alignment is direct: retrieval practice and a neutral 3-minute microlesson match the A1 blueprint and A4 revision foundation. No contradiction required scope expansion.

## 2. Selected lesson

The first production lesson is `lesson-active-retrieval`, titled "Se rappeler avant de relire" / "Retrieve before rereading" / "الاستدعاء قبل إعادة القراءة".

It fits module 1, `module-understand-aes`, but teaches a learning skill rather than AES clinical practice. The bounded objective is to explain why recalling an idea before rereading it is useful in a short review.

The lesson includes:

- One explicit learning objective.
- A concise explanatory section.
- A passive-versus-active applied comparison.
- One objective-linked MCQ.
- Separate correct and incorrect option explanations.
- Retry support and revision availability.
- A 3-minute estimate.

This subject is useful to nursing professionals, locally applicable without patient records, and suitable for FR/EN/AR localization.

## 3. Source and review evidence

The substantive educational source is:

- Roediger III, H. L., & Butler, A. C. (2011), "The critical role of retrieval practice in long-term retention", Trends in Cognitive Sciences.
- DOI: `10.1016/j.tics.2010.09.003`
- The pack records it as `primary_study`.
- The limitation states that the evidence supports learning methods and does not establish clinical competence.

Every published module, lesson, section, objective and activity carries technical, bilingual, editorial and nursing-educational publication evidence. The identifiers are batch/validation evidence references, not invented names or person signatures.

The evidence is honest about the authority:

- It does not claim physician, institutional or named bilingual clinical approval.
- It does not claim clinical-review authority.
- It records implementation and source-validation status within the established non-clinical lifecycle.

## 4. Publication lifecycle

The module, lesson, objective and MCQ are `published`.
The remaining four modules remain `draft`.
The production pack status is `published` at version `1.0.0`.

The existing lifecycle remains:
`draft → under_clinical_review → approved → published`; withdrawn remains terminal.
The validator requires stable IDs, complete FR/EN/AR localization, matching parent/child status, source relationships and objective/activity links.

Legacy tests no longer inherit the production pilot accidentally. They now use isolated neutral fixture packs.

## 5. Preview separation

`BUNDLED_ACADEMY_CONTENT` is the production pack and contains only the validated pilot.
`PREVIEW_ACADEMY_CONTENT` remains a separate synthetic three-lesson preview pack.
No preview module, lesson or activity enters the production pack.
Preview and production loaders continue to use independent data references and published-only filtering.

## 6. Learner journey

The existing journey covers independent landing, published module discovery, lesson reading, MCQ submission and revision navigation.

Validated behavior includes:

- Correct and incorrect MCQ feedback.
- Option-specific explanatory feedback.
- Objective state and retry updates.
- Duplicate-safe lesson completion XP.
- Duplicate-safe meaningful revision XP.
- Due/weak/scheduled revision recommendations.
- Revision attempt submission.
- Back navigation and lesson continuation.
- FR/AR localization and RTL coverage.
- Independent Academy access without clinical-role gating.

## 7. Files changed

- `src/features/academy/modules.ts`: production pilot pack and pilot publication evidence.
- `src/features/academy/__tests__/academy-content.test.ts`: pilot-aware expectations and isolated fixtures.
- `src/features/academy/__tests__/learning-engine.test.ts`: production pilot/remaining-draft expectations.
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`: published pilot catalogue assertion.
- `docs/SANAD_ACADEMY_BATCH_A5_FIRST_PRODUCTION_LESSON.md`: this report.

## 8. Exact test results

- Academy content suite: 27 tests passed.
- Four-suite focused Academy run: 96 tests passed.
- TypeScript `npm run typecheck`: passed.
- Focused ESLint: passed for changed Academy source and test files.
- `git diff --check`: passed.
- No Android build or installation was performed.
- Existing React/Reanimated test act warnings were not promoted to failures.

## 9. Remaining gaps

No named external educational, editorial or bilingual reviewer is recorded. A5 therefore proves technical publication behavior, source presence and existing lifecycle validation, not institutional endorsement.

The remaining 18 lessons are still unavailable.
ADR-11 milestones, durable SQLite progress and participant identity remain unresolved.
Clinical Academy modules remain unsuitable for publication without named clinical and bilingual clinical approval.
No T0/T1, incident, care-plan or participant score is stored in the Academy.

## 10. Recommended next batch

Obtain traceable external or named educational review evidence before claiming independent editorial or nursing-learning endorsement.

Then publish the next bounded lesson through the same pack architecture, add its objective and assessment, and retain isolated preview and production paths.
