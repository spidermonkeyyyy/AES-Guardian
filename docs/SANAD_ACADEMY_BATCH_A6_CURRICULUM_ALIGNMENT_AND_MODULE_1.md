# SANAD Academy — Batch A6: Curriculum Alignment and Module 1

**Status:** Implemented curriculum correction and first substantive Module 1 content.
**Branch:** `migration/aes-guardian`
**Scope:** Supplementary-resource classification, Module 1 content map and two clinical-gated lessons.

## 1. Research materials consulted

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch1.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- A1 through A5 implementation reports.

Governing requirements preserve the five-module, approximately 19-microlesson Academy, independent offline access, FR/AR/RTL support, published-only production loading and named clinical approval for clinical claims.

A6 advances the original vision by prioritizing educational content and separating learning-method support from the AES curriculum. No governing contradiction was found.

## 2. A5 alignment issue and resolution

A5 published `lesson-active-retrieval` inside `module-understand-aes`. That resource teaches retrieval practice, not AES knowledge, and could have miscounted toward the 19-lesson curriculum.

A6 introduces a narrow `curriculumScope: 'supplementary'` classification and a pack-level `supplementaryLessonIds` reference. The A5 lesson remains published and retains its objective, activity, progress and source.

It is no longer listed by Module 1 and is excluded from core missions and Module 1 lesson sequences. It remains discoverable as supplementary through existing search behavior and its existing lesson reader route.

No sixth curriculum module was created and no validation gate was weakened.

## 3. Five-module curriculum alignment

The five researched titles remain unchanged:

1. Comprendre les AES.
2. Réagir immédiatement.
3. Consulter sans délai.
4. Comprendre le suivi.
5. Prévenir les AES.

Supplementary learning-method resources are outside this sequence. Module 1 remains the 4-lesson substantive foundation described by the research: definition, routes and categories, biological-fluid distinctions, and factual/confidential reporting context.

## 4. Module 1 content map

| Lesson ID | Learner outcome | Concepts | Activity | Status |
|---|---|---|---|---|
| `lesson-aes-definition` | Distinguish exposure, infection and disease | Involuntary professional contact; skin/mucosal routes; bounded non-certainty | MCQ | Under clinical review |
| `lesson-aes-routes-categories` | Recognize major exposure routes and skin-integrity categories | Percutaneous; mucosal; damaged skin; intact skin | True/false | Under clinical review |
| `lesson-aes-fluids-and-risk` | Distinguish major and non-hematic fluid concepts | Blood and significant fluids; fluid context; no personal risk calculation | Planned, not implemented | Placeholder |
| `lesson-aes-exposure-and-reporting` | Understand factual, confidential reporting boundaries | Exposure facts; privacy; protective system-safety role | Planned, not implemented | Placeholder |

The last two IDs are explicit unresolved placeholders. They are not countable implemented AES lessons and remain excluded from production learners.

## 5. Developed lesson content

`lesson-aes-definition` teaches that an AES is professional, unintended contact through a breach, mucosa or damaged skin. It separates exposure, infection and disease and prevents the event alone from implying a clinical outcome.

`lesson-aes-routes-categories` distinguishes percutaneous, mucosal, damaged-skin and intact-skin situations. Its copy explicitly avoids uncertain self-classification and does not provide personal-risk or clinical-response instructions.

Both lessons include explicit objectives, bilingual explanations, concise comparisons, option or true/false retrieval practice, and correct/incorrect explanations.

## 6. Sources and evidence

`source-guide-national-aes-2025` is recorded as the Tunisian guideline context.
`source-dssb-arv-2022` is recorded for biological-fluid and occupational-exposure review context.
`source-roediger-butler-2011` remains the supplementary lesson source.

No named clinical reviewer, bilingual reviewer, signature or approval date was fabricated.
The two new lessons remain `under_clinical_review` and their reference cards disclose the missing clinical and bilingual validation explicitly.

## 7. Clinical sensitivity and approval

The AES definition lesson has high clinical sensitivity because classification can affect medical evaluation.
The exposure-route lesson has high clinical sensitivity because skin integrity and mucosal status require context.
Both are educational drafts, not clinical decision instructions.
Neither is included in the production learner pack.

The active-retrieval resource is non-clinical and remains published.
No first aid, antiseptic, PEP, serology, follow-up schedule or source-patient assessment was introduced.

## 8. Production behavior

The production pack remains `published`.
Module 1 is `draft`, not published.
The two substantive AES lessons and objectives are `under_clinical_review`.
The supplement remains `published` and outside the core module.
Remaining modules remain `draft`.

The production loader excludes Module 1 and both clinical-gated lessons.
The supplementary resource is retained in the active learner pack and search index.

## 9. Files changed

- `src/features/academy/types.ts`: curriculum scope and supplementary lesson pack reference.
- `src/features/academy/modules.ts`: Module 1 map, supplementary classification and two new lessons.
- `src/features/academy/validation.ts`: supplementary/parent lifecycle validation.
- `src/features/academy/search-index.ts`: supplementary discoverability without core mission membership.
- `src/features/academy/missions.ts`: core-only mission membership.
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`: explicit supplementary-resource access.
- Focused Academy content, engine and screen tests.
- This report.

## 10. Exact test results

- Focused four-suite Academy run: 97 tests passed.
- Academy content suite: passed with curriculum and supplement expectations.
- TypeScript `npm run typecheck`: passed.
- Focused ESLint: passed.
- `git diff --check`: passed.
- No Android build or installation was performed.

## 11. Remaining gaps

Module 1's fluids/risk and reporting/boundary lessons remain to be developed and reviewed.
No named Tunisian physician or bilingual clinical reviewer is recorded.
Clinical approval evidence is still missing for both developed AES lessons.
Durable learner identity, SQLite progress and ADR-11 gamification decisions remain unresolved.
The four remaining module curricula require future reviewed content batches.

**Recommended next batch:** Add the two remaining Module 1 lesson shells only after source, terminology and clinical-review decisions are available. Then obtain genuine publication approval before promoting any Module 1 lesson to published status.
