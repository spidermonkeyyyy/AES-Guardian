# SANAD A13 — Module 4 Curriculum Reconciliation & Placeholder Adjudication Report

**Batch identifier:** A13
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**Baseline HEAD:** `06701db26c743461c7356adff470b7b865f627b5`
**Date:** 2026-12-18
**Disposition:** `IMPLEMENTED` AND `TESTED` (curriculum architecture reconciliation and readiness metadata only). M4-02, M4-03 and M4-04 remain `category_c` / `placeholder_blocked`. No lesson was drafted or promoted.

> **Governance notice:** This batch reconciles curriculum architecture and readiness metadata. It does not approve clinical content, does not resolve any clinical evidence gate, and does not authorize publication. Sources are not approval. Passing tests are not clinical validation. Zero core lessons are published.

---

## 1. Research methodology

A13 followed a research-first procedure before any modification:

1. **Specifications consulted:** `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` and `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` (Pillar IV, lines 438–660: four-lesson progression, unified five-dimension model, 22 draft interaction concepts, 4 animation concepts, local studies, PIV-07 to PIV-11).
2. **Approved registers consulted:** `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`, `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`, `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`, `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`.
3. **Prior batch reports consulted:** A9 Targeted Remediation Dossier, A9 Independent Audit Report, A9 Post-Commit Adversarial Audit, A10 Technical Excellence Report, A11 Learning Experience Report, and A12 Module 4 Follow-Up Curriculum Evidence Report.
4. **Repository audit consulted:** `docs/SANAD_ACADEMY_BATCH_A13_CURRICULUM_AND_EVIDENCE_AUDIT.md` (an earlier read-only curriculum/evidence audit; its Module 4 wording is historical and is reconciled by this report).
5. **Live repository inspected:** `src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/validation.ts`, `src/features/academy/loader.ts`, `src/features/academy/types.ts`, `src/features/academy/__tests__/academy-content.test.ts`, `src/features/academy/__tests__/readiness-audit.test.ts`, and the related M1, M2, M3, M5 lesson/module definitions.
6. **Git state inspected before edits:** `git status --short` showed pre-existing A11/A12 tracked modifications (11 files) and untracked A10/A11/A12 paths and A9 adversarial audit plus binary APK artifacts. All were preserved untouched.
7. **Programme I:** Absent from the repository and from the reference directory. It was not reconstructed, inferred or invented.
8. **Evidence classification:** This report separates repository facts, previous-agent claims, evidence-supported conclusions, and proposed curriculum decisions in each section.

No Git staging, commit, push, fetch, reset, clean, stash, dependency installation, Android build or runtime verification was performed.

---

## 2. Repository and governance baseline

| Item | Observed value | Status |
|---|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` | `VERIFIED` |
| Branch / HEAD | `migration/aes-guardian` @ `06701db26c743461c7356adff470b7b865f627b5` | `VERIFIED` |
| Pre-existing tracked modifications | 11 files (A11 learning-experience work + A12 M4-01 evidence hardening), preserved untouched | `VERIFIED` |
| Pre-existing untracked files | A10/A11/A12 reports, A9 adversarial audit, A11 test file, APK artifacts under `docs/screenshots/` and `evidence/`, preserved untouched | `VERIFIED` |
| Core Academy slots | 19 records in `ACADEMY_19_CORE_SLOT_READINESS_RECORDS` | `VERIFIED` |
| Substantive core lessons | 12 linked lessons; 1 published core lesson = 0 | `VERIFIED` |
| Category C placeholders | 7 (`M2-03`, `M3-02`, `M3-03`, `M3-04`, `M4-02`, `M4-03`, `M4-04`), all `placeholder_blocked` | `VERIFIED` |
| Academy categories | `category_a`, `category_b`, `category_c` (counts 1 / 11 / 7) | `VERIFIED` |
| Published learner-facing items | 0 core lessons; only supplementary `lesson-active-retrieval` is published | `VERIFIED` |
| P25 orphan activities | 3 `image_hotspot` activities detached (`activity-p25-exposure-wash`, `activity-p25-hand-rub-palm`, `activity-p25-ppe-cuff`) | `VERIFIED` |
| A40 supplementary boundary | Intact, out of scope | `VERIFIED` |
| Validation architecture | `validateAcademyContent`, `validateAcademyReadinessRegisters`, published-only loader | `VERIFIED` |

**Live Module 4 baseline (`module-understand-followup`), inspected directly:**

- Module is `status: 'draft'`.
- `lessonIds`: `lesson-professional-follow-up-boundary` plus the three planned IDs (`-lesson-02`, `-lesson-03`, `-lesson-04`).
- `plannedLessonIds`: `module-understand-followup-lesson-02`, `-03`, `-04`.
- M4-01 `lesson-professional-follow-up-boundary` is `status: 'draft'`, `category_b`, `clinical_sensitive`, `review.version: '1.3.0'`, with objective `objective-professional-follow-up-boundary`, 3 activities, claim `claim-professional-follow-up-boundary`, and a review package with pending `clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy` domains.
- M4-02, M4-03, M4-04 exist only as planned slot identifiers: `existingLessonId: null`, `disposition: 'placeholder_blocked'`, `readinessCategory: 'category_c'`, `publicationEligible: false`, no lesson text, no objective, no claim mapping, and `not_applicable_placeholder` review status.

**Governance rules in code that constrain placeholder promotion (`VERIFIED` in `readiness.ts` validation):**

- `placeholder_blocked` slots must carry `readinessCategory: 'category_c'`.
- A placeholder record must not have an authored lesson (`placeholder record unexpectedly has a lesson`).
- A planned slot must remain in its module's `plannedLessonIds` and must not appear in `pack.lessons`.
- A new authored lesson requires an objective, claim mapping, review package, and review domains matching the readiness record; adding a statutory source such as Law 2004-63 Art. 23 triggers a required `legal_privacy` review domain.
- `publicationEligible` must remain `false` in the readiness reconciliation.
- Blocker references must be reciprocal: every `blockerIds` entry on a slot must exist and must list the slot in `affectedContentIds`.

**Conclusion of baseline:** repository facts show that placeholder promotion is not a documentation-only act. It requires an authored lesson plus objective, claim mapping, review package, and pending human review domains. This batch does not have owner authorization or reviewer decisions, so placeholders must stay blocked.

---

## 3. Original Pillar IV architecture

From the Master Compendium (`PILLAR IV — COMPRENDRE LE SUIVI`, Arabic `فهم المتابعة الطبية`), the original four-lesson curriculum is:

- **L1** — *Pourquoi le suivi médical est-il nécessaire ?* / لماذا تُعدّ المتابعة الطبية ضرورية؟
- **L2** — *Que comprend le suivi médical ?* / ماذا يشمل المتابعة الطبية؟
- **L3** — *Comprendre les résultats au fil du suivi* / فهم نتائج الفحوصات خلال المتابعة
- **L4** — *Rester acteur de son suivi* / المشاركة الفاعلة في المتابعة الطبية

**Unified five-dimension model (Pillar IV, preserved verbatim in meaning):**

1. Clinical — *Suivi clinique* / المتابعة السريرية
2. Biological — *Suivi biologique* / المتابعة البيولوجية
3. Therapeutic — *Suivi thérapeutique* / متابعة العلاج
4. Psychological — *Soutien psychologique* / الدعم النفسي
5. Informational and communication continuity — *Continuité informationnelle et communicationnelle* / استمرارية المعلومات والتواصل

Compendium explicitly states: adaptation to individual circumstances is cross-cutting, not a sixth dimension; these are educational categories, not five mandatory processes; not everyone needs all five, and dimensions can overlap. A12 anchored confidentiality in Dimension 5 using Law 2004-63 Art. 23.

**Pillar IV educational themes per lesson (Compendium):**

- L1: first consultation, then what follows; why certain evaluations continue; continuity as part of care; understanding uncertainty; feeling better does not always mean follow-up is finished. Core message: follow-up is part of professional care; no identical pathway; symptoms alone do not end follow-up.
- L2: clinical, biological, therapeutic, psychological, and informational/dialogue dimensions; *« Un suivi adapté à chaque situation »* is cross-cutting.
- L3: a result at one precise moment; successive results; why a complementary exam; a reassuring result and follow-up still necessary; asking the right questions. Core message: meaning depends on context and professional interpretation; an extra exam does not automatically mean a diagnosis; a reassuring result alone does not authorize stopping follow-up.
- L4: understand next steps; recognise barriers; express difficulties; prepare later consultations; maintain dialogue. Participation means understanding, questioning, communicating — not changing treatment or follow-up independently. Non-blaming language: *« Une difficulté n'est pas un échec. Elle mérite d'être comprise et discutée. »* / *« الصعوبة ليست فشلاً، بل أمر يستحق الفهم والمناقشة. »*

**Status in the Compendium:** all four lessons are educational drafts under clinical review; none is approved or published; all 22 interaction scripts remain drafts until human review.

**Conclusion of section 3:** the Pillar IV architecture is already schedule-free, threshold-free, and coherent. It does not require fixed intervals or vaccination protocols to define learning purposes.
---

## 4. Readiness divergence analysis

### 4.1 Observed divergence

Before A13, live `readiness.ts` metadata and prior audits described M4-02 and M4-03 differently from Pillar IV:

| Slot | Earlier readiness framing | Pillar IV framing | Nature of divergence |
|---|---|---|---|
| M4-02 | Serological follow-up intervals; remaining blocker *“Serological schedule unresolved”*; dependency on written `G-1 / CR-10` closure | *Que comprend le suivi médical ?* — five complementary dimensions, individual adaptation cross-cutting, schedule-free | Not a genuine curriculum conflict. It is an **outdated schedule-centric readiness description** that coupled an educational theme to a clinical schedule gate. |
| M4-03 | HBV vaccination and anti-HBs monitoring; remaining blocker *“HBV vaccination and anti-HBs scope unresolved”*; dependency on written `G-2` closure | *Comprendre les résultats au fil du suivi* — result at one moment, longitudinal interpretation, why extra exams occur, reassuring result is not closure, asking questions | Not a genuine curriculum conflict. It is a **pathogen-specific clinical dependency merged into an educational slot description**. |
| M4-04 | Adherence challenges, discontinuation factors, occupational-health support | *Rester acteur de son suivi* — next steps, barriers, expressing difficulty, preparing consultations, dialogue | Broadly aligned; needed Pillar IV naming and clearer separation of the Baraketi bibliographic gate from the educational theme. |

A12 evidence already identified this divergence (A12 report §4 finding 6 and §11 blocker 5). Repository facts confirm it: the old `expectedFocusSummary` and `remainingBlockers` strings centred M4-02 on serology and M4-03 on HBV/anti-HBs, while the Compendium gives broader educational themes.

### 4.2 Adjudication of the four possible interpretations

| Hypothesis | Assessment |
|---|---|
| Outdated readiness description | **Supported.** The live module description (*“sans définir soi-même les rendez-vous ou les examens”*) and M4-01 already frame M4 as schedule-free. The schedule-centric slot focus contradicted the Pillar IV source and the module-level description. |
| Intentional clinical dependency | **Partially true but misplaced.** G-1/CR-10 and G-2 are real unresolved clinical evidence gates. They must block any schedule, threshold, HBIG or vaccination-protocol content. They are not prerequisites for teaching general concepts. |
| Genuine curriculum conflict | **Rejected.** Pillar IV themes and the five-dimension model remain the authoritative curriculum source. The narrower readiness wording was a carry-over, not an alternative approved curriculum. |
| Dependency that should be separated from the educational lesson | **Adopted.** Separate the clinical evidence gates from the educational purpose. Keep the gates attached to the slots and the blocker register as evidence boundaries, and describe them as independent gates, not as the lesson's educational premise. |

### 4.3 Adopted direction

1. Adopt Pillar IV's broader, schedule-free educational themes for M4-02 and M4-03.
2. Preserve `G-1 / CR-10` and `G-2` as separate unresolved clinical evidence gates in the blocker register and slot `blockerIds`.
3. Do not make fixed laboratory schedules, anti-HBs thresholds, HBIG indications or vaccination protocols prerequisites for teaching the general educational concepts.
4. Keep M4-02, M4-03 and M4-04 as `category_c` / `placeholder_blocked` because owner adjudication, reviewer assignment and named human review have not occurred.
5. Record the remaining owner decision: confirm the reconciled Pillar IV scope and authorize any future lesson authoring. No owner approval is fabricated.

---

## 5. Final proposed four-lesson architecture

| Slot | Slot ID | Current status | Lesson title | Educational purpose |
|---|---|---|---|---|
| M4-01 | `lesson-professional-follow-up-boundary` | `draft`, `category_b` | Pourquoi le suivi relève du professionnel | Understand why post-AES follow-up extends beyond the initial consultation and remains professionally supervised. |
| M4-02 | `module-understand-followup-lesson-02` | `placeholder_blocked`, `category_c` | Que comprend le suivi médical ? | Understand the five complementary dimensions of follow-up and why they interact. |
| M4-03 | `module-understand-followup-lesson-03` | `placeholder_blocked`, `category_c` | Comprendre les résultats au fil du suivi | Understand the difference between an individual result and longitudinal professional interpretation. |
| M4-04 | `module-understand-followup-lesson-04` | `placeholder_blocked`, `category_c` | Rester acteur de son suivi | Understand how to maintain continuity, communicate difficulties, and participate constructively in follow-up. |

**Progression logic:**

1. **M4-01 establishes the need and the boundary:** why continuity exists, why an authorized professional defines it, and why symptom absence is not closure.
2. **M4-02 expands the concept:** what follow-up can include across five interacting dimensions, without schedules or mandatory checklists.
3. **M4-03 builds interpretative health literacy:** results are point-in-time information whose meaning needs professional longitudinal context; a reassuring result is not autonomous closure.
4. **M4-04 turns understanding into constructive participation:** barriers, non-blaming communication, preparation and continued dialogue, without autonomous changes.

**Five-dimensional model preserved without change:** clinical; biological; therapeutic when prescribed; psychological; informational and communication continuity including confidentiality. Individual adaptation is cross-cutting and not a sixth dimension. This matches Pillar IV and M4-01 v1.3.0.

**Cross-module boundary:**

- M1: define AES, routes, fluids, factual reporting.
- M2: immediate local response after exposure, not longitudinal follow-up.
- M3: urgent initial consultation and initial professional evaluation.
- M4: longitudinal follow-up across the four slots above.
- M5: organisational prevention and safety systems.

**Conclusion of section 5:** one coherent four-slot progression now exists in `readiness.ts` and is locked by a regression test. Slot count is unchanged.
---

## 6. Slot-by-slot curriculum specifications

Each specification uses the 14 required fields. These are curriculum specifications, not drafted learner copy. Prohibited clinical content remains excluded.

### 6.1 M4-01 — *Pourquoi le suivi relève du professionnel* (`lesson-professional-follow-up-boundary`)

1. **Learning purpose:** Establish why post-AES care continues after the first consultation under authorized professional oversight, across five complementary dimensions, and why it is not self-discontinued.
2. **Intended learner:** Tunisian nursing students and nurses completing the Academy AES pathway, after M3-01.
3. **Prerequisite knowledge:** `objective-professional-consultation-boundary` (M3-01).
4. **Learning objectives:** `objective-professional-follow-up-boundary` — explain why post-AES follow-up coordinates five complementary dimensions and remains defined by an authorized clinician rather than self-discontinued.
5. **Core concepts:** initial visit is not the end of care; content depends on risk and source status; five dimensions (Guide 2025 `§7.4`, `§7.5`, `§7.6`; Law 2004-63 Art. 23 confidentiality); early discontinuation context (Baraketi et al. 2026 qualitative context only); feeling well does not mean follow-up is finished.
6. **Misconceptions to correct:** “No symptoms = follow-up finished”; “App logging creates a medical calendar”; “Follow-up is only for people receiving PEP”.
7. **Proposed lesson sequence:** curiosity reflection → objective → five-dimension visual → segmented explanation → example/role comparison → clinical-boundary warning → simplified source card → summary → MCQ, matching and branching scenario (already live as draft v1.3.0).
8. **Appropriate educational activities:** contextualised scenario reflection, matching five dimensions to purposes, branching dialogue on discontinuation, constructed recall. No points, streaks, badges, timers, locks, rankings, AI grading or competence claims.
9. **Evidence requirements:** `source-guide-national-aes-2025` (`§7.4`, `§7.5`, `§7.6`), `source-dssb-arv-2022` (context), `source-baraketi-2026` (qualitative context; DOI unresolved), `source-tunisia-privacy-law-2004-63` (confidentiality duty only). Claim mapping `claim-professional-follow-up-boundary` exists.
10. **Clinical boundaries:** no schedules, intervals, thresholds, PEP indications/durations, individual result interpretation, closure criteria or medical clearance. The Guide 2025 `§7.4.3` vs Tableau III contradiction is recorded as a limitation, not resolved.
11. **FR/EN/AR terminology requirements:** preserve equivalence for *suivi*, *continuité informationnelle et confidentialité*, *professionnel autorisé*, *interrompre le suivi*; Arabic terms for these remain flagged for qualified bilingual review.
12. **Required human review domains:** `clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy` — all pending in the live review package.
13. **Dependencies and exclusions:** depends on M3-01; excludes schedule/interval content (G-1/CR-10), HBV vaccination/anti-HBs content (G-2), occupational compensation (Laws 94/28 and 95/56 not archived/verified), and autonomous app calendars.
14. **Distinction from M1/M2/M3/M5:** M3 covers the initial consultation; M4-01 covers why continuity continues after it. M2 covers immediate response, M5 covers system prevention, M1 covers definitions and reporting.

### 6.2 M4-02 — *Que comprend le suivi médical ?* (`module-understand-followup-lesson-02`)

1. **Learning purpose:** Deepen understanding of the five complementary follow-up dimensions and why they interact, with individual adaptation as a cross-cutting principle.
2. **Intended learner:** Same Tunisian nursing audience, after M4-01.
3. **Prerequisite knowledge:** M4-01 (`objective-professional-follow-up-boundary`).
4. **Learning objectives (proposed):** (a) distinguish the roles of the five dimensions; (b) explain why two exposed workers can have different follow-up pathways; (c) identify when biological tests are only one part of follow-up.
5. **Core concepts:** clinical; biological; therapeutic when prescribed; psychological (`§7.5`); informational/communication continuity including confidentiality (Law 2004-63 Art. 23). Dimensions are educational categories, not mandatory processes; they can overlap; adaptation is cross-cutting and not a sixth dimension.
6. **Misconceptions to correct:** “Follow-up = only blood tests”; “Every AES follows the same checklist”; “Confidentiality is separate from care continuity”.
7. **Proposed lesson sequence:** retrieval hook from M4-01 → visual map of five dimensions → two fictional case contrasts → confidentiality boundary note → sorting/matching activity → constructed recall → reflection → summary.
8. **Appropriate educational activities:** sorting scenarios by dimension, comparing two fictional pathways, matching dimension to purpose, constructed-recall explanation. Avoid repetitive MCQs; no gamification.
9. **Evidence requirements:** `source-guide-national-aes-2025` (`§7.4`–`§7.6`), `source-tunisia-privacy-law-2004-63` (Art. 23), Compendium Pillar IV L2 (`L2-I01`–`L2-I05`). `source-dssb-arv-2022` and `source-who-post-exposure-prophylaxis-2024` remain comparison context only.
10. **Clinical boundaries:** no fixed laboratory intervals, no serological panels, no schedule, no anti-HBs thresholds, no HBIG, no vaccination protocol, no treatment recommendation, no closure criteria. G-1/CR-10 and G-2 remain separate unresolved gates.
11. **FR/EN/AR terminology requirements:** *suivi clinique*, *suivi biologique*, *suivi thérapeutique*, *soutien psychologique*, *continuité informationnelle et communicationnelle*, *confidentialité*, *adaptation à chaque situation*; Arabic equivalents pending bilingual FR/AR review. Glossary stubs `term-confidentiality` and `term-law-2004-63` remain blocked for authoring.
12. **Required human review domains:** `clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy`.
13. **Dependencies and exclusions:** depends on M4-01; educational authoring requires owner adjudication and reviewer assignment, not G-1/CR-10 closure; excludes all schedule, threshold, vaccination and individual-interpretation content until separately adjudicated.
14. **Distinction from M4-01/M4-03 and other modules:** M4-01 introduces the five dimensions; M4-02 explains each dimension in depth. M4-03 focuses on interpreting results over time. M1 definitions, M2 immediate response, M3 initial consultation, M5 systems prevention.
### 6.3 M4-03 — *Comprendre les résultats au fil du suivi* (`module-understand-followup-lesson-03`)

1. **Learning purpose:** Build health-literacy reasoning that a result is one point-in-time piece of information whose meaning needs professional longitudinal interpretation, and that a reassuring result is not autonomous closure.
2. **Intended learner:** Same Tunisian nursing audience, after M4-01 and M4-02.
3. **Prerequisite knowledge:** M4-01 and M4-02.
4. **Learning objectives (proposed):** (a) explain why a result represents information at one moment; (b) explain why clinicians may order another test without that meaning a diagnosis; (c) formulate clear, non-blaming questions to bring to the clinician instead of self-interpreting.
5. **Core concepts:** point-in-time snapshot vs longitudinal trajectory; results gain meaning from context and professional interpretation; an additional exam does not automatically mean a diagnosis; a reassuring result alone does not authorize stopping recommended follow-up; preparing questions.
6. **Misconceptions to correct:** “One reassuring test closes follow-up”; “An extra test means I am infected”; “I can interpret my own lab values from an online chart”.
7. **Proposed lesson sequence:** recall hook from M4-02 → visual timeline metaphor with no numeric dates → comparison “what I know vs what needs clinician interpretation” → question-framing activity → scenario on premature reassurance → summary.
8. **Appropriate educational activities:** constructed recall of question formulation, scenario branching on premature reassurance, comparison/sorting of statements, multi-select without clinical interpretation. Avoid numeric dates and repetitive MCQs; no gamification.
9. **Evidence requirements:** `source-guide-national-aes-2025` (`§7.4` general risk/source-dependence only); Compendium Pillar IV L3 (`L3-I01`–`L3-I06`). WHO 2024 and CDC/USPHS 2025 may be cited only as comparison context explaining why assay and context change interpretation — never as Tunisian policy and never with intervals or cutoffs.
10. **Clinical boundaries:** no serological schedules (G-1/CR-10), no HBV vaccination or anti-HBs thresholds or HBIG (G-2), no individual laboratory result interpretation, no follow-up closure criteria, no medical clearance decisions, no treatment recommendation.
11. **FR/EN/AR terminology requirements:** *résultat*, *à un moment précis*, *interprétation professionnelle*, *examen complémentaire*, *résultat rassurant*, *poser les bonnes questions*; CR-Q07 occupational-health role terminology remains open; Arabic semantic parity pending qualified review.
12. **Required human review domains:** `clinical`, `bilingual_linguistic`, `editorial`; `legal_privacy` if confidentiality content is included.
13. **Dependencies and exclusions:** depends on M4-01 and M4-02; educational authoring requires owner adjudication and reviewer assignment, not G-2 closure; excludes all vaccination, threshold, HBIG, schedule and result-interpretation content until separately adjudicated.
14. **Distinction from M1/M2/M3/M4-02/M5:** M1 governs factual definitions and reporting; M3 governs initial evaluation; M4-02 explains what follow-up includes; M4-03 explains how to understand successive results. M2 immediate response and M5 system prevention remain separate.

### 6.4 M4-04 — *Rester acteur de son suivi* (`module-understand-followup-lesson-04`)

1. **Learning purpose:** Support active, non-blaming participation in follow-up continuity amid real Tunisian nursing shift constraints and emotional stress, without autonomous changes to treatment or follow-up.
2. **Intended learner:** Same Tunisian nursing audience, after M4-01, M4-02 and M4-03.
3. **Prerequisite knowledge:** M4-01, M4-02 and M4-03.
4. **Learning objectives (proposed):** (a) recognise practical and emotional barriers to continuity without self-blame; (b) plan constructive communication with the referring team to clarify next steps or reschedule; (c) prepare questions for future consultations.
5. **Core concepts:** active participation is not autonomous modification; hidden barriers such as shift load, anxiety, stigma, fear of judgment, confusion after differing explanations; preparing visits; keeping dialogue open; non-blaming framing *« Une difficulté n'est pas un échec. Elle mérite d'être comprise et discutée. »* / *« الصعوبة ليست فشلاً، بل أمر يستحق الفهم والمناقشة. »*.
6. **Misconceptions to correct:** “Missing or struggling with a visit means failure”; “If I am embarrassed, it is better to stop going”; “Asking questions wastes the doctor's time”.
7. **Proposed lesson sequence:** curiosity hook → non-blaming framing → barrier-sorting activity → constructed recall preparing two questions → branching scenario on differing explanations → reflection → summary.
8. **Appropriate educational activities:** barrier sorting, branching dialogue, constructed recall for visit preparation, reflection prompt, short matching. Avoid repetitive MCQs; no gamification, points, streaks, badges, timers or locks.
9. **Evidence requirements:** `source-guide-national-aes-2025` (`§7.5`, `§7.6`); `source-baraketi-2026` (qualitative discontinuation context only, no DOI/PMID in learner text); Compendium Pillar IV L4 (`L4-I01`–`L4-I06`). BARAKETI-DOI-CONFLICT remains unresolved.
10. **Clinical boundaries:** no autonomous protocol changes, no testing schedules, no thresholds, no PEP or treatment advice, no closure criteria, no helmet or occupational clearance decision. CR-Q07 role terminology remains open.
11. **FR/EN/AR terminology requirements:** *rester acteur*, *obstacles*, *exprimer ses difficultés*, *préparer les consultations*, *maintenir le dialogue*; non-blaming phrasing in FR and AR; CR-Q07 role terms (*médecin du travail*, *médecin référent*, *déclaration*) remain unresolved.
12. **Required human review domains:** `clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy` if confidentiality or personal-data content is used.
13. **Dependencies and exclusions:** depends on M4-01, M4-02 and M4-03; educational authoring requires owner adjudication, reviewer assignment and primary-scope scoping of Baraketi et al.; excludes all schedule and clinical-protocol content.
14. **Distinction from M1/M2/M3/M5:** M1 reporting facts, M2 immediate response, M3 initial consultation, M5 systems safety; M4-04 covers continued individual participation and dialogue during longitudinal follow-up.
---

## 7. Placeholder adjudication and remaining authorization requirements

### 7.1 Adjudication result

| Slot | Previous status | A13 decision | Reason |
|---|---|---|---|
| M4-02 | `category_c` / `placeholder_blocked` | **Remains** `category_c` / `placeholder_blocked` | Educational scope is clearer, but no owner adjudication, reviewer decision or authoring authorization exists. Validator rules require an authored lesson, objective, claim mapping and review package before promotion. |
| M4-03 | `category_c` / `placeholder_blocked` | **Remains** `category_c` / `placeholder_blocked` | Same reason, plus CR-Q07 terminology remains open and no named reviewer authorization exists. |
| M4-04 | `category_c` / `placeholder_blocked` | **Remains** `category_c` / `placeholder_blocked` | Same reason, plus BARAKETI-DOI-CONFLICT and CR-Q07 remain open. |

**Governance conclusion:** clarifying educational scope is not a promotion trigger. The placeholders are not promoted. No approval, reviewer decision or owner authorization was fabricated.

### 7.2 Slot metadata summary (live after A13)

| Slot | Intended scope | Required prerequisite lessons | Evidence sources (readiness record) | Clinical sensitivity | Required review domains | Unresolved terminology | Clinical exclusions | Authorization still required |
|---|---|---|---|---|---|---|---|---|
| M4-02 | Pillar IV L2 five dimensions, schedule-free | M4-01 | Guide 2025; DSSB ARV context; WHO 2024 context; Law 2004-63 Art. 23 | `clinical_sensitive` | clinical, bilingual FR/AR, editorial, legal/privacy | *continuité informationnelle*, *confidentialité* and Arabic parity; glossary stubs blocked | Schedules, intervals, thresholds, HBIG, vaccination protocols, treatment, interpretation, closure | Owner scope adjudication; named reviewers; authorized authoring batch |
| M4-03 | Pillar IV L3 results over time, schedule/threshold-free | M4-01, M4-02 | Guide 2025 (`§7.4` general only) | `clinical_sensitive` | clinical, nursing-educational, bilingual FR/AR, editorial | Occupational-health role terms (CR-Q07); Arabic parity | Schedules, anti-HBs thresholds, HBIG, vaccination protocols, individual result interpretation, closure | Owner scope adjudication; named reviewers; CR-Q07; authorized authoring batch |
| M4-04 | Pillar IV L4 active participation | M4-01, M4-02, M4-03 | Guide 2025 (`§7.5`, `§7.6`); Baraketi 2026 qualitative context | `clinical_sensitive` | clinical, nursing-educational, editorial, bilingual FR/AR | Non-blaming phrasing; CR-Q07 role terms | Autonomous changes, schedules, thresholds, PEP/treatment advice, closure, clearance | Owner scope adjudication; named reviewers; Baraketi primary-record scope; CR-Q07; authorized authoring batch |

### 7.3 Conditions required before drafting any placeholder

1. Written owner adjudication confirming the Pillar IV schedule-free scope for the slot.
2. Assignment of named reviewers for the required domains.
3. An authorized curriculum-authoring batch (separate from A13) that creates the lesson, objective, claim mapping, activities, and `lessonReviewPackages` entry with all review domains pending.
4. Explicit confirmation that G-1/CR-10 and G-2 remain excluded from learner copy unless separately adjudicated.
5. For M4-04, a documented decision on how Baraketi et al. is cited and CR-Q07 terminology resolution.
6. Removal of the slot from `plannedLessonIds` only in the same authorized batch that adds the authored lesson and updates the readiness record; placeholder status must not be removed on its own.

---

## 8. Evidence dependencies and unresolved clinical questions

All A12 evidence findings and unresolved questions are retained. No architecture decision resolves them.

| ID | Unresolved clinical question | Status | Cannot be used as a lesson prerequisite | Remains excluded from learner content |
|---|---|---|---|---|
| `G-1 / CR-10` | Tunisian HIV follow-up schedule contradiction: Guide 2025 `§7.4.3` (p. 17) vs Tableau III (p. 18, *« sauf en cas de TPE »*) vs Annex p. 26; M1/M3/M4 vs S6/S12/M6; WHO 2024 and CDC/USPHS 2025 divergence | `BLOCKED` | Yes — independent evidence gate | Testing intervals, serological schedules, follow-up milestones |
| `G-2` | Tunisian HBV vaccination, anti-HBs thresholds and HBIG indications | `BLOCKED` | Yes — independent evidence gate | Anti-HBs thresholds, vaccination protocols, HBIG indications |
| `BARAKETI-DOI-CONFLICT` | PMID `42962767` DOI conflict (`10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`) | `BLOCKED` | Yes for authoritative citation; qualitative context only | DOI/PMID in learner copy, adherence proof claims |
| `CR-Q07` | Tunisian occupational-health terminology (*médecin du travail*, *médecin référent*, *déclaration*, Arabic variants) | `BLOCKED` | Yes for terminology sign-off | Unverified statutory role labels |
| Law 2004-63 Art. 23 | Confidentiality duty interpretation and legal review; INS-hosted copy not verified as JORT facsimile | `BLOCKED` pending legal/privacy review | No for general confidentiality duty if review remains pending | Reporting routes, retention periods, statutory procedure |
| Laws 94/28 (1994) and 95/56 (1995) | Occupational disease/accident compensation framework | `BLOCKED` not archived/verified | Yes | Compensation claims |
| Tunisian vs international guidance | WHO 2024, CDC/USPHS 2025, ECDC/EU are comparison context, never Tunisian institutional policy | `VERIFIED` separation | N/A | International schedules/protocols presented as Tunisian policy |

**Explicit prohibitions preserved:** no testing intervals, serological schedules, anti-HBs thresholds, HBIG indications, PEP regimens or durations, treatment recommendations, individual laboratory result interpretation, follow-up closure criteria, or medical clearance decisions are introduced by this batch.

---

## 9. FR/EN/AR terminology considerations

- **Learner locales:** Academy content uses FR, EN and AR strings (`localized(fr, en, ar)`); supported pack locales are `fr` and `ar`, with EN present in content and localization.
- **Pillar IV canonical terms:** *suivi clinique* / clinical follow-up / المتابعة السريرية; *suivi biologique* / biological follow-up / المتابعة البيولوجية; *suivi thérapeutique* / therapeutic follow-up / متابعة العلاج; *soutien psychologique* / psychological support / الدعم النفسي; *continuité informationnelle et communicationnelle* / informational and communication continuity / استمرارية المعلومات والتواصل.
- **Confidentiality:** FR *confidentialité*, EN *confidentiality*, AR *السرية*; legal anchor Law 2004-63 Art. 23, pending legal/privacy review.
- **Participation:** *rester acteur de son suivi* / stay an active participant / المشاركة الفاعلة في المتابعة; non-blaming phrasing must keep equivalent meaning in all three languages.
- **Open terminology:** CR-Q07 statutory Arabic terms (`التصريح` vs `البلاغ`; `الاحتياطات القياسية` vs `المعيارية`; `طبيب الشغل` vs `طبيب العمل`) and the M2-01 defect (`هذه المتابعة`) remain open outside this batch.
- **Pending bilingual review:** Arabic semantic parity for *suivi biologique*, *continuité informationnelle et confidentialité*, *professionnel autorisé*, *interruption de suivi*, and *résultat rassurant* must be signed off by a qualified FR/AR reviewer.
- **No new localization keys were needed** for this batch; no learner-facing string was added or changed.
---

## 10. Implementation changes

### 10.1 Modified files (2)

1. `src/features/academy/readiness.ts`
   - `PLANNED_CORE_SLOT_READINESS_RECORDS` M4-02: `expectedFocusSummary` now states Pillar IV L2 five complementary dimensions, schedule-free; `blockingClinicalQuestions`, `dependencies` and `authoringPrerequisites` now mark G-1/CR-10 as a separate clinical evidence gate that is not a prerequisite for the educational theme, while owner adjudication and reviewer authorization remain required; added `legal_privacy` to required reviewer expertise mirroring Law 2004-63 Art. 23.
   - `PLANNED_CORE_SLOT_READINESS_RECORDS` M4-03: `expectedFocusSummary` now states Pillar IV L3 results over time, schedule-free and threshold-free; G-2 is marked as a separate clinical evidence gate not required for the educational theme; CR-Q07 and owner/reviewer authorization remain blockers.
   - `PLANNED_CORE_SLOT_READINESS_RECORDS` M4-04: `expectedFocusSummary` now states Pillar IV L4 active participation; G-1/CR-10 is marked as a separate gate; owner adjudication and Baraketi scoping remain prerequisites.
   - `ACADEMY_19_CORE_SLOT_READINESS_RECORDS` M4-02: added `source-tunisia-privacy-law-2004-63` to `evidenceSourceIds`; `remainingBlockers` now separate G-1/CR-10 and G-2 from the schedule-free educational theme and state that placeholder promotion requires owner adjudication and named reviewer authorization.
   - `ACADEMY_19_CORE_SLOT_READINESS_RECORDS` M4-03 and M4-04: `remainingBlockers` now state that G-2/G-1-CR-10 and BARAKETI-DOI-CONFLICT are separate gates and that placeholder promotion requires owner adjudication and named reviewer authorization.
   - Preserved on M4-02/03/04: `disposition: 'placeholder_blocked'`, `readinessCategory: 'category_c'`, `publicationEligible: false`, `existingLessonId: null`, `blockerIds`, `not_applicable_placeholder` review status, and `plannedLessonIds` membership.
2. `src/features/academy/__tests__/readiness-audit.test.ts`
   - Added regression test `keeps the Module 4 four-slot progression coherent with Pillar IV and placeholder governance (A13)` asserting: four ordered M4 slots; M4-01 `category_b` authored; M4-02/03/04 `category_c`/`placeholder_blocked`/no lesson/false publication/Category C blocker; Pillar IV L2/L3/L4 focus summaries with no schedule/threshold terms; separate clinical-gate language; owner-adjudication prerequisite language; planned IDs unchanged; `validateAcademyReadinessRegisters` clean.

### 10.2 Not changed

- No lesson was drafted or added; `modules.ts` was not modified by A13.
- No core slot added or removed; 19 slots preserved.
- No Academy category changed; five categories preserved.
- No placeholder promoted; 7 Category C placeholders preserved.
- No publication status changed; 0 published core lessons preserved.
- No loader, validation, P25, A40, localization, dependency or Android file changed.
- All pre-existing A11/A12 tracked and untracked work preserved.
- No staging, commit, push, fetch, reset, clean or stash performed.

---

## 11. Test results

All commands were run from `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` on the final working tree.

| Check | Command | Exit | Actual result |
|---|---|---|---|
| Focused Module 4 readiness + content tests | `npx jest src/features/academy/__tests__/readiness-audit.test.ts src/features/academy/__tests__/academy-content.test.ts --silent` | 0 | **2/2 suites, 74/74 tests PASS** (9.93 s) |
| Full Academy Jest suite | `npx jest src/features/academy --silent` | 0 | **24/24 suites, 339/339 tests PASS** (23.43 s) |
| Full Jest suite | `npx jest --silent` | 0 | **118/118 suites, 1,798/1,798 tests PASS** (41.54 s) |
| TypeScript typecheck | `npm run typecheck` (`tsc --noEmit`) | 0 | **0 errors** |
| Targeted ESLint — Academy | `npx eslint src/features/academy` | 0 | **0 errors, 0 warnings** |
| Full repository ESLint | `npm run lint` (`eslint .`) | 0 | **0 errors, 317 warnings** (unchanged from A12 baseline; 0 new warnings) |
| `git diff --check` | `git diff --check` | 0 | No whitespace errors (CRLF/LF working-copy notice only) |
| Academy content validation | Included in focused Jest (`validateAcademyContent`) | 0 | Clean |
| Academy readiness validation | Included in focused Jest (`validateAcademyReadinessRegisters`) | 0 | Clean |
| Localization integrity | Included in full Academy Jest (`b05-localization-integrity.test.ts`) | 0 | PASS |

Note: during iteration, three assertions in the new regression test were corrected for exact string case and completeness (test text only, not weakened). Final run is clean.

---

## 12. Governance verification

| Invariant | Status | Evidence |
|---|---|---|
| 19 core Academy slots | `VERIFIED` | `ACADEMY_19_CORE_SLOT_READINESS_RECORDS` length 19, test-locked |
| 7 Category C placeholders | `VERIFIED` | M2-03, M3-02, M3-03, M3-04, M4-02, M4-03, M4-04 still `placeholder_blocked` / `category_c` |
| M4-02/03/04 placeholder status | `VERIFIED` | Remain `category_c`, no authored lesson, present in `plannedLessonIds` |
| Five Academy categories | `VERIFIED` | `category_a`, `category_b`, `category_c` unchanged (1 / 11 / 7) |
| Zero published core lessons | `VERIFIED` | Published-only loader tests pass; only supplementary `lesson-active-retrieval` published |
| P25 orphans | `VERIFIED` | Three detached `image_hotspot` activities unchanged |
| A40 supplementary boundary | `VERIFIED` | Untouched |
| Existing clinical review gates | `VERIFIED` | All review domains still pending; no fabricated approval |
| Schedule-free M4-02/M4-03 educational purpose | `VERIFIED` | Readiness focus metadata now matches Pillar IV and is test-locked |
| No clinical protocol invented or implicitly approved | `VERIFIED` | G-1/CR-10, G-2, BARAKETI-DOI-CONFLICT, CR-Q07 all remain blocked |
| Unrelated work preserved | `VERIFIED` | `git status` shows A11/A12 modifications and all untracked artifacts intact |

---

## 13. Remaining decisions and recommended next steps

1. **Owner curriculum decision (required before any promotion):** formally confirm that M4-02 and M4-03 adopt the schedule-free Pillar IV themes and authorize or defer authoring of M4-02, M4-03 and M4-04.
2. **Named reviewers:** assign Tunisian clinical, qualified FR/AR bilingual, editorial and legal/privacy reviewers for the review domains.
3. **Clinical evidence gates (separate):** obtain written Tunisian adjudication for `G-1 / CR-10` (including the Guide 2025 `§7.4.3` vs Tableau III contradiction) and `G-2`; these are required before any schedule, threshold, HBIG or vaccination content.
4. **Bibliographic resolution:** complete authoritative verification of `BARAKETI-DOI-CONFLICT` for PMID `42962767`.
5. **Terminology:** resolve `CR-Q07` occupational-health terms and the pre-existing M2-01 Arabic defect.
6. **Legal verification:** verify Law 2004-63 Art. 23 against an official JORT source; archive Laws 94/28 and 95/56 if compensation context is ever planned.
7. **Authoring batch:** if authorized, draft M4-02, M4-03 and M4-04 in a separate batch with objectives, claims, activities, review packages and pending review domains, while keeping lessons `draft` and unpublished.
8. **Android acceptance:** deferred to the final project stage; not performed here.

---

## 14. Final disposition

**A13: `IMPLEMENTED` AND `TESTED` — MODULE 4 CURRICULUM ARCHITECTURE RECONCILED; PLACEHOLDER STATUS PRESERVED.**

The four Module 4 slots now have one coherent documented progression aligned with Pillar IV. The readiness divergence is resolved by adopting the broader schedule-free educational themes for M4-02 and M4-03, while keeping `G-1 / CR-10` and `G-2` as separate unresolved clinical evidence gates. M4-02, M4-03 and M4-04 remain `category_c` / `placeholder_blocked` because owner adjudication and human review authorization have not occurred. No clinical protocol was invented, no lesson was drafted, no publication boundary was weakened, all automated checks pass, and all unrelated project work remains preserved.

**Final principle:** the curriculum is built around what nurses can safely understand, while unresolved medical decisions stay under the authority of qualified Tunisian clinical reviewers.
