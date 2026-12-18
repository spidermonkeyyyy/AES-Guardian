# SANAD Academy — Batch A7: Module 1 Evidence and Content

**Status:** Implemented source-provenance reconciliation and four-content Lesson Module 1 inventory.
**Branch:** `migration/aes-guardian`
**Scope:** Module 1 evidence audit, source metadata correction and completion of both substantive remaining lessons.

## 1. Research materials consulted

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch1.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`
- A1–A6 Academy implementation reports.

Governing requirements preserve independent Academy access, the five-module and approximately 19-microlesson target, offline static content and published-only production loading.

Clinical claims remain excluded until named review and approval exist. General learning strategies, factual reporting concepts and privacy boundaries may remain draft or under-review while source and editorial evidence are reconciled.

## 2. Source provenance audit

### `source-guide-national-aes-2025`

The source is identifiable and established by the existing research record:

- Exact title: *Guide National sur la Prévention et la Prise en Charge des Accidents d’Exposition au Sang*
- Issuer: Tunisian Ministry of Public Health, DSSB and PNLS
- Date: PDF metadata 10 February 2025; server Last-Modified 12 June 2025
- Type: 28-page Tunisian national primary clinical guideline, French only
- Authority: Tier 1 in the master evidence register
- URL: `https://santetunisie.rns.tn/images/guide-prevention-accidents-exposition-sang.pdf`

The existing repository contains no verified PDF or extracted text artifact for this source. Its content remains supported by the direct-reading record in the research reports, not by a locally bundled PDF.

The pack metadata now contains the exact title, issuer, date, URL and limitations. Internal contradictions, French-only availability and the absence of named publication approval remain explicit.

### `source-dssb-arv-2022`

This is identifiable as the DSSB/PNLS antiretroviral treatment and prevention guide:

- Internal date: December 2020
- Server edition: March 2022
- Type: Tunisian national primary guideline
- URL: `https://santetunisie.rns.tn/images/recommandations_antiretrovirauxvih2022.pdf`
- Relevant scope: limited biological-fluid and occupational-exposure context

The 2022 pack label is retained as a historical URL/edition identifier, while the metadata now identifies 2020 as the internal document date.

### `source-roediger-butler-2011`

This is a verified peer-reviewed educational source:

- Authors: Henry L. Roediger III and Andrew C. Butler
- Journal: Trends in Cognitive Sciences
- Volume: 15(1), pages 20–27
- DOI: `10.1016/j.tics.2010.09.003`

It supports retrieval practice as a learning method only. It is not clinical evidence and remains supplementary.

## 3. Unsupported metadata correction

A misleadingly concise historical source ID is now expanded into accurate public metadata.
The 2025 guide is no longer represented as a bundled or locally mirrored artifact.
No new or imagined issuing authority, person, signature or approval date was introduced.

Added privacy and reporting evidence:

- Tunisian Organic Law 2004-63 for confidentiality and responsible personal-data handling.
- Braiki et al. 2019 is retained only as an indexed underreporting/barrier context and cannot prescribe local reporting procedures.

## 4. Existing Module 1 lesson review

`lesson-aes-definition` correctly separates exposure, infection and disease.
It remains under clinical review because the defining claim is grounded in a national guideline requiring clinical/bilingual publication approval.

`lesson-aes-routes-categories` distinguishes percutaneous, mucosal, damaged-skin and intact-skin routes.
The copy avoids personal-risk calculations and points uncertain skin integrity toward context-qualified medical evaluation.

Both objectives are observable, activity-linked and localized. The current activities test the stated concept rather than a clinical action.

## 5. New substantive Module 1 content

`lesson-aes-fluids-and-risk` now teaches:

- Visible blood changes the fluid classification context.
- Blood and specified bodily fluids are distinguished from non-hematic fluids.
- The lesson cannot calculate individual risk or determine disease.

It includes an MCQ with option-specific explanatory feedback.

`lesson-aes-exposure-and-reporting` teaches:

- Record what happened using verifiable circumstances.
- Identify the known route and involved object or fluid at an appropriate level of detail.
- Minimize identifiers and avoid unsupported medical conclusions.
- Preserve confidentiality and distinguish factual description from official filing.

It includes a true/false retrieval activity and corrective rationale.

## 6. Objectives, activities and lifecycle

Added `objective-aes-fluids` and `objective-aes-factual-reporting`.
The fluid objective and lesson are under clinical review.
The factual-reporting objective and lesson are draft because no editorial/bilingual publication evidence or reviewer is claimed.

Module 1 contains four real lesson IDs in its core sequence:

1. Definition.
2. Routes and skin integrity.
3. Biological-fluid context.
4. Factual and confidential reporting.

No empty lesson shells remain in Module 1.

## 7. Clinical and evidence status

Clinical classification lessons remain unavailable to production learners.
The reporting lesson contains no clinical direction and does not replace official administrative procedures.
No deadline, institutional contact, PEP, serology, first aid or treatment recommendation was added.

The active-retrieval resource remains published but supplementary.

## 8. Production behavior

The production loader still publishes only published items.
Module 1 remains draft.
The clinical-gated lessons remain excluded.
The reporting lesson remains draft and excluded.
The supplementary lesson remains outside core curriculum membership.

## 9. Files changed

- `src/features/academy/modules.ts`: source provenance and two complete Module 1 lessons.
- `src/features/academy/__tests__/academy-content.test.ts`: source audit and complete Module 1 inventory tests.
- `src/features/academy/__tests__/learning-engine.test.ts`: clinical-gated inventory expectations.
- `docs/SANAD_ACADEMY_BATCH_A7_MODULE_1_EVIDENCE_AND_CONTENT.md`: this report.

## 10. Exact test results

- Academy content suite: 29 tests passed.
- Focused four-suite Academy run: 98 tests passed.
- TypeScript `npm run typecheck`: passed.
- Focused ESLint: passed.
- `git diff --check`: passed.
- No Android build or runtime installation was performed.

## 11. Remaining evidence gaps

The 2025 national guide exists in the research record and has external URL evidence, but no PDF artifact is bundled or independently re-read during this batch.
Named Tunisian physician and Arabic clinical review remain absent.
The Braiki 2019 exact bibliographic title was not reconstructed from available repository evidence.
No institutional reporting route or official filing requirement was invented.

## 12. Recommended next batch

Obtain or bundle a verifiable source artifact and named clinical/bilingual review evidence before publishing any clinical Module 1 lesson.

For the reporting lesson, complete a traceable editorial/bilingual review pass and either publish it as explicitly non-clinical or retain it draft until evidence is available.
