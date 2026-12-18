# SANAD Academy — Batch A8: Source Verification and Editorial Readiness

**Status:** Implemented evidence verification and reporting-lesson review readiness.
**Branch:** `migration/aes-guardian`
**Scope:** Source artifact provenance, claim mapping, Braiki bibliographic correction and Module 1 governance.

## 1. Research materials consulted

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- `docs/SANAD_ACADEMY_BATCH_A1_PRODUCT_REALITY_AND_BLUEPRINT.md`
- A2–A7 Academy implementation reports.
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

Governing requirements preserve independent open Academy access, offline bundled content, five researched modules, approximately 19 micro-lessons and the published-only content gate.

No unresolved clinical contradiction is used to justify publication. Verified source artifacts remain evidence, not clinical or bilingual approval.

## 2. Actual source artifacts obtained

The two Tunisian Ministry PDFs were retrieved successfully from the authoritative URLs reported in the research.

**Guide National AES**

- Filename: `docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf`
- URL: `https://santetunisie.rns.tn/images/guide-prevention-accidents-exposition-sang.pdf`
- Retrieved: 2026-12-03
- SHA-256: `0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F`
- Page count: 28
- Cover title: *Guide national sur la prévention et la prise en charge des accidents d’exposition au sang*
- PDF creation metadata: 2025-02-10
- Language: French
- Issuer: Tunisian Ministry of Public Health / DSSB / PNLS

**DSSB/PNLS antiretroviral guide**

- Filename: `docs/evidence/sources/a8/dssb-pnls-arv-tunisie-2020-server-2022.pdf`
- URL: `https://santetunisie.rns.tn/images/recommandations_antiretrovirauxvih2022.pdf`
- Retrieved: 2026-12-03
- SHA-256: `1B073E6509F4B28BB2A58FD78B9CD5DECF75A3D1F4B6A1893319B66E1AA09C11`
- Page count: 48
- Internal cover date: December 2020
- PDF creation metadata: 2022-03-23
- Issuer: Republic of Tunisia, Ministry of Health / Direction des Soins de Santé de Base

The server filename or PDF creation date is not treated as a substitute for the document’s internal edition date.

## 3. Document identity and claim support

The AES guide directly states on page 6 that an AES is accidental exposure to blood or another potentially contaminating fluid through skin breach, mucous membrane or damaged skin.

Page 13 distinguishes immediate local care, transmission-risk assessment and reporting/consultation. It also documents the 4-hour and 48-hour reporting wording that is internally disputed elsewhere in the document.

The AES guide’s page 24 annex supports factual circumstance collection. This does not make SANAD an official filing system.

The DSSB guide directly states on page 35 that urine, nasal secretions, saliva, sweat or tears are not PEP indications when not visibly contaminated with blood. This is PEP-context guidance, not a personal exposure-risk model.

Retrieval-practice metadata was verified through Crossref: 2011; 15(1); pages 20–27; DOI `10.1016/j.tics.2010.09.003`.

## 4. Claim-to-source mapping

| Lesson | Objective claim | Source | Locator / support |
|---|---|---|---|
| AES definition | Exposure is accidental contact through breach, mucosa or damaged skin | AES guide | p. 6; primary artifact |
| Exposure routes | Percutaneous, mucosal and damaged-skin routes | AES guide | pp. 6, 13; primary artifact |
| Biological fluids | Non-hematic fluids without visible blood are contextually distinct | AES guide + DSSB guide | DSSB p. 35; AES pp. 10–11; clinical context |
| Factual reporting | Minimize identifiers and describe verifiable circumstances | Privacy law + Braiki + AES guide | Art. 23; 2019 record; AES pp. 13, 24 |

These mappings are stored in `BUNDLED_ACADEMY_CONTENT.claimSourceMappings` and validated for lesson, objective and source references.

## 5. Braiki bibliographic verification

PubMed PMID `31959256` identifies:

- First author: Braiki R.
- Co-authors: Douville F., Hasine AB. and Souli I.
- Title: “Factors of reporting adverse events in a Tunisian hospital.”
- French title: “Facteurs liés au signalement des évènements indésirables associés aux soins dans un hôpital tunisien.”
- Journal: Santé publique
- 2019, volume 31, issue 4, pages 553–559
- DOI: `10.3917/spub.194.0553`

This source supports general Tunisian reporting barriers. It does not prove an AES-specific procedure or an institutional filing requirement.

## 6. Reporting lesson readiness

`lesson-aes-exposure-and-reporting` remains `draft`.

Its scope is factual:

- Describe what happened.
- Record the observable route and circumstances.
- Minimize names and identifiers.
- Avoid unsupported clinical conclusions.
- State that SANAD is not an official filing system.

French, English and Arabic localized text remain complete.
No named reviewer or independently documented editorial/bilingual review packet was found.
No fabricated reviewer reference, signature or approval date was added.

The lesson is structurally review-ready, but it is not editorially or bilingually approved.

## 7. Clinical approval boundaries

`lesson-aes-definition`, `lesson-aes-routes-categories` and `lesson-aes-fluids-and-risk` remain under clinical review.

The PDF verification establishes source identity and claim locators only.
It does not replace named Tunisian clinical and Arabic bilingual approval.

No first aid, antiseptic, PEP, serology, follow-up schedule, treatment or patient-specific risk calculation was added.

## 8. Publication status

The active production pack remains published.
Module 1 remains draft.
The two new clinical lessons remain under clinical review.
The factual-reporting lesson remains draft.
The four lessons do not publish merely because source metadata is complete.
`lesson-active-retrieval` remains a separate supplementary resource.

## 9. Files changed

- `src/features/academy/types.ts`: source provenance and claim-mapping fields.
- `src/features/academy/modules.ts`: verified artifact metadata, corrected Braiki citation and claim mappings.
- `src/features/academy/validation.ts`: artifact/hash and claim-mapping validation.
- `src/features/academy/__tests__/academy-content.test.ts`: provenance, mapping and fail-close tests.
- Downloaded two PDF artifacts and extraction text under `docs/evidence/sources/a8/`.
- `docs/SANAD_ACADEMY_BATCH_A8_SOURCE_VERIFICATION_AND_EDITORIAL_READINESS.md`: this report.

## 10. Exact test results

- Academy content suite: 31 tests passed.
- Focused four-suite Academy run: 100 tests passed.
- TypeScript `npm run typecheck`: passed.
- Focused ESLint: passed.
- `git diff --check`: passed.
- No Android build or runtime installation was performed.

## 11. Remaining blockers

Named independent clinical and bilingual reviewers are not recorded.
The reporting lesson still lacks legitimate editorial and Arabic/bilingual review evidence.
The AES guide internally disagrees on some consultation and follow-up details, so unrelated claims remain blocked.
The DSSB guide predates the 2025 guide and is not used for follow-up or treatment conclusions.

## 12. Recommended next batch

Add a real editorial/bilingual review record for the reporting lesson, or keep it draft.

Before publishing any clinical Module 1 lesson, obtain named source-specific clinical and bilingual approvals and update lifecycle evidence explicitly.
