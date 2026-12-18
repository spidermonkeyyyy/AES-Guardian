# SANAD Academy — Batch A13: Curriculum and Evidence Audit

**Status:** Read-only reconciliation audit.
**Branch:** `migration/aes-guardian`
**Scope:** Academy curriculum, source provenance, review readiness and learner architecture.

## 1. Research materials consulted

- `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`
- Academy implementation reports A1–A12.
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
- A8 source artifacts and A9–A12 claim-mapping reports.

The researched target remains five modules and approximately 19 micro-lessons. It remains a proposed PFE curriculum, not evidence that every lesson is clinically approved.

## 2. Preservation confirmation

No source, lesson, test, navigation, database or localization file was modified in this batch.
No staging, commit, branch switch, build or Android installation occurred.
The only intended A13 change is this report.
The existing dirty worktree and untracked evidence remain preserved.

## 3. Current lesson inventory

The pack contains 19 core curriculum slots and one supplementary lesson.

| Module | Researched objective | Implemented substantive lesson | Draft/under-review status | Planned placeholders |
|---|---|---|---|---|
| 1 Comprendre les AES | 4 lessons: definition, routes, fluids, reporting | 4 actual lessons | 3 under review, 1 draft | 0 |
| 2 Réagir immédiatement | 4 lessons: first aid and prohibited actions | 1 boundary lesson | Under clinical review | 3 |
| 3 Consulter sans délai | 4 lessons: role, urgency and professional boundary | 1 boundary lesson | Under clinical review | 3 |
| 4 Comprendre le suivi | 4 lessons: continuity, timelines, serology and barriers | 1 boundary lesson | Under clinical review | 3 |
| 5 Prévenir les AES | 3 lessons: system safety and prevention | 1 systems-safety lesson | Draft | 2 |

The 19-slot count matches the original proposal exactly by lesson slot count:
4 + 4 + 4 + 4 + 3.

Only eight core lessons are substantive:

1. `lesson-aes-definition`
2. `lesson-aes-routes-categories`
3. `lesson-aes-fluids-and-risk`
4. `lesson-aes-exposure-and-reporting`
5. `lesson-immediate-response-boundary`
6. `lesson-professional-consultation-boundary`
7. `lesson-professional-follow-up-boundary`
8. `lesson-prevention-system-safety`

Eleven lesson IDs remain unresolved planned placeholders.

One lesson is supplementary:

- `lesson-active-retrieval`

It is not an AES curriculum lesson and must remain outside the 19 core slots.

## 4. Module coherence

**Module 1** is structurally coherent and follows definition, routes, fluids and factual reporting. Its clinical lessons remain under review and reporting remains draft.

**Module 2** has only a route-versus-clinical-decision boundary. It is not a complete four-lesson first-aid module. Skin care, mucosal care and prohibited actions remain missing.

**Module 3** has one role-boundary lesson. It lacks the researched who-to-consult and prompt-consultation lessons, and no local contacts or deadlines should be added until evidence is approved.

**Module 4** has one professional-continuity lesson. It lacks the planned follow-up concept, serological window and barriers lessons. All specific schedules remain intentionally missing.

**Module 5** has one systems-safety/reporting lesson. It lacks the researched prevention-detail lessons on standard precautions, sharps and HBV prevention.

## 5. Source provenance matrix

| Source | Identity | Artifact | Claim support | Main limitation |
|---|---|---|---|---|
| National AES Guide 2025 | MSP/DSSB/PNLS; 28 pages; French | PDF and text extracted in `docs/evidence/sources/a8/` | Definition, routes, role boundaries and reporting context | Internal contradictions; named clinical/bilingual approval absent |
| DSSB/PNLS ARV | Internal December 2020; 48 pages; PDF creation 2022-03-23 | PDF and text extracted | Fluid exclusion and PEP-context distinction | Not authority for general risk, testing or follow-up decisions |
| Roediger & Butler 2011 | Crossref and DOI verified; 15(1), 20–27 | No local PDF | Retrieval practice as learning method | Supplementary only; not clinical evidence |
| Braiki 2019 | PMID 31959256; Santé publique 31(4), 553–559 | No article artifact | Reporting barriers and training context | Full article abstract only; no AES filing procedure |
| Tlili et al. 2020 | PMID 33226102; DOI 10.26719/emhj.20.026 | No local artifact | Tunisian safety culture and reporting context | General evidence; no institutional requirement |
| Tlili et al. 2022 | PMID 35044996; DOI 10.1097/PTS.0000000000000961 | No local artifact | Combined training and non-punitive intervention findings | ICU-specific; no universal procedure |
| Baraketi 2026 | PMID 42962767; in press | No full article artifact | Follow-up discontinuation and Day-0 dropout context | DOI conflict; abstract/in-press status; no schedule or test support |
| Organic Law 2004-63 | National legal source in research record | No local artifact | Confidentiality and data minimization concepts | No local reporting route or deadline |

The AES and DSSB PDF hashes match the A8 values:

- AES Guide: `0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F`
- DSSB: `1B073E6509F4B28BB2A58FD78B9CD5DECF75A3D1F4B6A1893319B66E1AA09C11`

## 6. Claim reconciliation findings

Eight claim mappings currently exist.

Five are marked verified:

- AES definition.
- Exposure-route distinction.
- Immediate-response route boundary.
- Systems-safety/reporting principle.
- Professional consultation role boundary.

Three are marked secondary record:

- Fluids and PEP-context distinction.
- Factual reporting and privacy.
- Professional follow-up continuity.

No mapping represents named clinical approval.

The national guide's HIV follow-up formulations remain internally contradictory:
page 17, Tableau III page 18 and Annex page 26 do not agree.
No J0, J15, M1.5, M3, S6 or S12 timetable is implemented.

The Baraketi DOI conflict remains unresolved.
PMID 42962767 should be the stable identifier until the publication record is resolved.

## 7. Review-readiness matrix

Seven substantive/defined lessons have review packages.

| Lesson | Source identity | Claim mapping | Clinical review | Bilingual review | Editorial review | Publication |
|---|---|---|---|---|---|---|
| AES definition | Verified | Verified | Pending | Pending | Pending | Blocked |
| Exposure routes | Verified | Verified | Pending | Pending | Pending | Blocked |
| Biological fluids | Verified | Secondary | Pending | Pending | Pending | Blocked |
| Factual reporting | Partial/secondary | Secondary | Not claimed as clinical | Pending | Pending | Draft |
| Immediate-response boundary | Verified | Verified | Pending | Pending | Pending | Blocked |
| Professional consultation | Verified | Verified | Pending | Pending | Pending | Blocked |
| Professional follow-up | Verified/partial | Secondary | Pending | Pending | Pending | Blocked |
| Prevention systems safety | Verified secondary | Verified | Not claimed as clinical | Pending | Pending | Draft |

The Module 2 immediate-response lesson is missing a review package even though its source and claim are mapped. This is a confirmed audit defect.

No lesson has an actual qualified reviewer or approval record.
The fact that a source artifact exists does not advance any reviewer domain.

Factual reporting and systems-safety lessons can undergo editorial and bilingual review independently of clinical publication approval.
Clinical lessons remain blocked until named clinical evidence exists.

## 8. Product and architecture audit

Independent public Academy routes remain separate from clinical role workflows.
The production loader validates and filters to published content only.
The only published Academy lesson is `lesson-active-retrieval`.
The remaining lessons and objectives are draft or under clinical review.

The learning engine remains session-only.
Progress resets remain learner-session scoped; no SQLite learner identity was added.
The published-only loader, supplementary-resource split and preview/production separation remain intact.
No PEP engine, source-patient linkage, T0/T1 storage or autonomous clinical recommendation exists.

No confirmed architectural divergence was found from the approved scope.

## 9. Confirmed defects and uncertainties

1. The six unverified Module 2–5 procedural areas should not be represented by placeholder IDs as implemented.
2. Module 2 lacks a lesson review package.
3. Baraketi DOI and publication metadata remain ambiguous.
4. National and DSSB source artifacts are bundled, but secondary articles are represented as metadata only.
5. The `legislation.tn` URL is not independently traceable to the exact relevant 2004-63 article in this batch.
6. Eleven core lesson IDs are placeholders, not completed lessons.
7. No substantive Module 2, 3 or 4 clinical lesson is publication-ready.
8. No named reviewer evidence exists in the pack.

## 10. Prioritized recommendations

1. Create a separate Module 2 review package for the immediate-response boundary.
2. Resolve Baraketi publication/DOI metadata and obtain or document the study abstract/full text.
3. Obtain the exact privacy-law article locator used by the factual-reporting lesson.
4. Conduct independent bilingual and editorial review of the reporting and systems-safety lessons.
5. Obtain named clinical review before advancing any clinical Module 1–4 content.
6. Resolve the national guide's HIV, J15, S6 and S12 contradictions.
7. Complete substantive lesson evidence before replacing Module 2–5 placeholders.
8. Preserve the existing 19-slot target; do not publish partial clinical lessons to appear complete.

## 11. Validation

Non-mutating Academy content validation passed:

- 36 Academy content tests passed.
- Reported source hashes match the stored PDF artifacts.
- No Android build or runtime validation was performed.

The audit conclusion is that content volume has increased, but publication readiness remains minimal:
the only production-published lesson is the supplementary retrieval-practice resource, with no substantive core AES lesson published.
