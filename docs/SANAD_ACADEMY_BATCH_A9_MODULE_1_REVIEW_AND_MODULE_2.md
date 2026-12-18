# SANAD Academy — Batch A9: Module 1 Review and Module 2

**Status:** Review package prepared and first Module 2 draft developed.
**Branch:** `migration/aes-guardian`
**Scope:** Module 1 reviewer-readiness metadata, fail-closed review domains and a bounded Module 2 lesson.

## 1. Research documents consulted

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- A1–A8 Academy implementation reports.
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`
- `docs/SANAD_ACADEMY_BATCH_A8_SOURCE_VERIFICATION_AND_EDITORIAL_READINESS.md`

Requirements preserve the five-module, approximately 19-lesson target, Tunisian nursing audience, offline static packs, independent access and published-only clinical safety.

A9 advances the vision by separating reviewer domains and adding the first substantive Module 2 boundary lesson rather than adding infrastructure.

## 2. Module 1 review package

The pack now contains one `lessonReviewPackage` per Module 1 lesson:

- `lesson-aes-definition`
- `lesson-aes-routes-categories`
- `lesson-aes-fluids-and-risk`
- `lesson-aes-exposure-and-reporting`

Each package records target audience, complete FR/EN/AR locale coverage, clinical sensitivity, reviewer questions, terminology uncertainties and missing approval evidence.

The three review domains remain independent:

- Clinical: named Tunisian physician or authorized occupational-health/clinical reviewer.
- Bilingual: qualified Arabic/French semantic and terminology reviewer.
- Editorial: objective, activity, feedback and instructional-clarity reviewer.

No package can be marked approved merely because content is present.
All domain entries remain `pending`, and missing evidence is explicitly listed.

## 3. Module 1 content audit and defects

The sequence is definition, routes and skin integrity, biological-fluid context, and factual/confidential reporting.
The lesson IDs in Module 1 match that order.

No personal-risk calculation or patient-specific conclusion was found.
The reporting text clearly distinguishes factual description from institutional declaration.
The route text avoids a universal care sequence and directs uncertain skin integrity toward professional context.

Terminology uncertainties remain visible for:

- Percutaneous exposure and damaged skin in Arabic.
- Mucous membrane and intact/damaged skin.
- Non-bloody fluid and visible-blood wording.
- Confidentiality versus administrative declaration.

These are reviewer questions, not silent fixes.

## 4. Outstanding reviewer requirements

The three clinical lessons require:

- A named Tunisian clinical reviewer and source-specific approval record.
- A qualified French/Arabic bilingual reviewer.
- An educational/editorial reviewer.

The reporting lesson requires:

- Qualified educational/editorial review.
- Qualified French/Arabic bilingual review.
- No clinical-approval requirement is asserted for the lesson itself.

No names, institutions, signatures or dates were invented.

## 5. Module 2 curriculum map

Module 2 retains its researched title and scope:

| Lesson ID | Title | Objective | Activity | Sensitivity | Status |
|---|---|---|---|---|---|
| `lesson-immediate-response-boundary` | Distinguish routes before professional evaluation | Explain route distinction without selecting care | True/false | Clinical | Under clinical review |
| `module-react-immediately-lesson-02` | Planned: skin/percutaneous care | Resolved protocol only after named approval | Planned | Clinical | Placeholder |
| `module-react-immediately-lesson-03` | Planned: mucosal/eye care | Resolved protocol only after named approval | Planned | Clinical | Placeholder |
| `module-react-immediately-lesson-04` | Planned: prohibited actions | Resolved prohibitions only after named approval | Planned | Clinical | Placeholder |

Only the first lesson is implemented. The remaining IDs are unresolved planned placeholders and are not counted as developed or published lessons.

## 6. Developed Module 2 content

`lesson-immediate-response-boundary` teaches route distinction only:

- A factual description distinguishes cutaneous, percutaneous and mucosal contexts.
- This distinction supports professional evaluation.
- It does not select a technique, duration or treatment.
- Exact care remains under authorized validated clinical protocol.

The lesson includes a localized learning objective, concise explanation, route-versus-decision comparison, source card and true/false assessment.
The feedback explains the answer and includes an explicit clinical boundary.

No wound-care sequence, antiseptic, rinse duration, PEP, serology or escalation instruction was added.

## 7. Source and claim traceability

The Module 2 lesson maps to `source-guide-national-aes-2025`:

- p. 6: exposure definition and routes.
- p. 13: route-specific immediate-care and reporting distinction.

The mapping states the exact limitations and does not claim that route text authorizes a care protocol.
The same claim-mapping and source-validator architecture applies to all Module 1 and Module 2 claims.

## 8. Clinical sensitivity and publication

Module 1 remains draft.
The three clinical lessons remain under clinical review.
The reporting lesson remains draft.

Module 2 remains draft.
Its one complete lesson remains under clinical review.
Its unresolved planned lessons remain unavailable.

No clinical Module 2 content is published.

## 9. Files changed

- `src/features/academy/types.ts`: review-package and review-domain model.
- `src/features/academy/modules.ts`: Module 2 draft map, boundary lesson and four Module 1 review packages.
- `src/features/academy/validation.ts`: pending-domain, locale and review-package validation.
- `src/features/academy/__tests__/academy-content.test.ts`: review-package and Module 2 tests.
- `src/features/academy/__tests__/learning-engine.test.ts`: updated clinical-gated lesson inventory.
- `docs/SANAD_ACADEMY_BATCH_A9_MODULE_1_REVIEW_AND_MODULE_2.md`: this report.

## 10. Exact test results

- Focused four-suite Academy run: 102 tests passed.
- Academy content suite: 33 tests passed.
- TypeScript `npm run typecheck`: passed.
- Focused ESLint: passed.
- `git diff --check`: passed.
- No Android build or runtime installation was performed.

## 11. Remaining gaps

No independent clinical, bilingual or editorial reviewer is currently recorded.
Module 2 first-aid, antiseptic, mucosal-care, prohibited-action and escalation lessons remain unresolved.
The national guide has internal contradictions relevant to timing and follow-up claims.
The reporting lesson is structurally complete but remains draft until genuine external review.
Clinical Module 1 and Module 2 publication is blocked by named approval evidence.

## 12. Recommended next batch

Submit the Module 1 review package to independent clinical, bilingual and educational reviewers.

After genuine domain-specific evidence exists, update one specific lesson at a time rather than promoting the module wholesale.
Continue Module 2 only when the institution-specific clinical boundary decisions are available.
