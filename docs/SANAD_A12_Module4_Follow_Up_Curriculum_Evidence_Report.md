# SANAD — A12 Module 4: Comprendre le suivi
## Evidence-Based Curriculum Development & Controlled Implementation Report

**Batch identifier:** A12  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**Baseline HEAD:** `06701db26c743461c7356adff470b7b865f627b5`  
**Date:** 2026-12-18  
**Disposition:** `IMPLEMENTED` AND `TESTED` (within non-schedule, draft-only, governance-safe boundaries) — **NOT approved or published for clinical learner release.**

> **Governance notice:** Sources are not approval. Passing automated tests is not clinical validation. All Module 4 clinical content remains `status: 'draft'` (zero published learner-facing items). M4-02, M4-03, and M4-04 remain `category_c` `placeholder_blocked` pending clinical/editorial adjudication.

---

## 1. Research methodology

A12 followed a strict research-first, primary-source-grounded workflow before modifying any file:

1. **Repository & governance baseline inspection:** Located all Module 4 references in `src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/academy-content.test.ts`, and `src/features/academy/__tests__/readiness-audit.test.ts`.
2. **Master specifications consultation:** Consulted:
   - `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (Module 4 slot inventory, `B-SCR-06`, five-dimension boundary, `ACA-007`).
   - `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` (Pillar IV — *Comprendre le suivi*, lines 438–650: four-lesson progression, unified 5-dimension model, 22 draft interaction concepts, 4 animation concepts, local studies, `PIV-07`–`PIV-11`).
   - A9 Targeted Remediation Dossier, A9 Post-Commit Adversarial Audit, A10 Technical Excellence Report, and A11 Learning Experience Report.
   - **Programme I:** Absent from repository and reference directory; **not reconstructed or invented.**
3. **Primary local artifact inspection:** Directly read `docs/evidence/sources/a8/guide-national-aes-tunisie-2025.txt` lines 520–625 (`§7.4`, `§7.4.1–7.4.3`, Tableau III, `§7.5`, `§7.6`, Figure 1) and searched for confidentiality/consent terminology across the full extracted text.
4. **International & peer-reviewed web verification:** Performed targeted live searches for WHO 2024 HIV PEP guidelines, 2025 U.S. Public Health Service / CDC occupational HIV guidelines (ICHE), CDC occupational HBV and HCV guidance, ECDC / EU Directive 2010/32/EU context, Baraketi et al. (2026, PMID `42962767`), and systematic/scoping reviews on psychological impact and confidentiality after needlestick/blood exposure.
5. **Jurisdiction separation:** Strictly separated Tunisian official guidance/law (`source-guide-national-aes-2025`, `source-dssb-arv-2022`, `source-tunisia-privacy-law-2004-63`) and Tunisian observational studies (`source-baraketi-2026`) from international guidance (WHO, CDC/USPHS, EU/ECDC). International guidelines are **never** presented as Tunisian institutional policy.

---

## 2. Sources and evidence quality

| Source ID / Reference | Authority & Jurisdiction | Publication / Status | Relevant Section / Scope | Quality & Limitations | Educational Appropriateness |
|---|---|---|---|---|---|
| `source-guide-national-aes-2025` (archived locally) | Ministère de la Santé Publique / DSSB / PNLS — **Tunisia** | 2025 (PDF created 2025-02-10; 28 pp., FR) | p. 17 `§7.4`, `§7.4.1–7.4.3`; p. 18 Tableau III & `§7.5` (*Prise en charge psychologique*); pp. 18–19 `§7.6` (*Circuit de la prise en charge*, Figure 1) | Primary Tunisian artifact. **Critical internal contradiction observed directly:** `§7.4.3` body (p. 17) requests HIV serology at weeks 6 and 12, while Tableau III (p. 18, citing GERES 2017 / GERES 2019 arrêté) says S12 HIV serology *« sauf en cas de TPE »*. Zero matches for `confidentialit`, `consentement`, `dossier`, `anonyme`, or `secret` in the extracted text. Mentions Laws 94/28 (1994) & 95/56 (1995) for occupational compensation. | **Appropriate** for follow-up purpose, 5-pillar framing, psychological care (`§7.5`), and risk/source dependence. **NOT appropriate** for publishing fixed lab schedules or PEP protocols until `G-1 / CR-10` is adjudicated. |
| `source-tunisia-privacy-law-2004-63` (archived locally) | République tunisienne (INS-hosted FR copy) — **Tunisia** | 2004-07-27 | Article 23 (PDF p. 5) | Official government-hosted copy (not verified as a JORT facsimile). Establishes confidentiality duty for personal data controllers/processors/agents only. | **Appropriate** strictly for the confidentiality duty of follow-up data. Does **not** define AES reporting routes, deadlines, or retention periods. |
| `source-baraketi-2026` (PMID `42962767`) | Baraketi E., Belghith Y., Hsinet J., Khouja N., Benzarti A. — *AJIC* — **Tunisia** (Rabta Hospital) | Online Oct 2026 (secondary/abstract record) | Discontinuation of post-exposure follow-up; retrospective cohort 2021–2024 | Single-hospital retrospective study with recall/response bias; Compendium notes 2,798 exposures, 472 meeting interruption criteria (not prevalence across all exposures). **Unresolved DOI conflict in repo records:** `10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`. Live secondary web hit reported `10.1016/j.ajic.2026.10.021`, but canonical Elsevier/PubMed API primary verification is still required before closing `BARAKETI-DOI-CONFLICT`. | **Appropriate** for non-numeric context explaining that early discontinuation occurs and warrants proactive coordination. **Not** proof that an app improves adherence; **no canonical DOI asserted** in learner text. |
| `source-who-post-exposure-prophylaxis-2024` | World Health Organization — **International** (NOT Tunisian policy) | 2024-07-22 (ISBN 978-92-4-009513-7) | Occupational HIV PEP emergency evaluation, baseline & post-PEP testing, community delivery/task sharing | High-quality international guideline. Does not override national Tunisian clinical authority. | **Context only** in A12 report & M4-02 research baseline; schedules/regimens **excluded** from learner-facing text. |
| U.S. PHS / CDC 2025 Occupational HIV Guidelines (*ICHE*) | CDC / USPHS interagency working group — **International (US)** (NOT Tunisian policy) | 2025 (supersedes 2013 guidelines) | Urgent evaluation, modern 3-drug PEP, shortened HIV follow-up window with 4th-gen/NAT assays, elimination of routine toxicity labs for asymptomatic normal-baseline HCP, undetectable source viral load, HCP on PrEP | High-quality international guideline; highlights how rapidly follow-up testing schedules evolve vs older 2017/2019 tables. | **Comparison context only** (demonstrates why older static schedules must not be frozen in app code). **Excluded** from learner-facing clinical rules. |
| CDC Occupational HBV & HCV Guidance | U.S. CDC — **International (US)** (NOT Tunisian policy) | Updated guidance (HCV baseline + early RNA + anti-HCV; HBV triple panel & anti-HBs responder status) | Source/worker baseline immunity, HBV vaccination/responder pathway, HCV early detection & DAA referral (no routine HCV drug PEP) | Authoritative international guidance; jurisdiction is US, not Tunisia. | **Comparison context only** for `G-1` / `G-2` adjudication. **Excluded** from learner-facing schedules/titers. |
| ECDC / EU Directive 2010/32/EU & *Eurosurveillance* literature | European Union / *Eurosurveillance* — **International (EU)** (NOT Tunisian policy) | 2010 Directive; ongoing EU surveillance | Institutional sharps prevention framework, reporting, counseling, secondary-transmission precautions during follow-up | Legal/framework guidance (ECDC focuses on surveillance/risk assessment rather than prescriptive clinical PEP protocols). | **Context only** for institutional continuity & non-punitive reporting environment. |
| Peer-reviewed psychological impact & confidentiality reviews | PubMed / ResearchGate / Taylor & Francis indexed reviews — **International** | Multi-year systematic & scoping reviews | Acute anxiety, distress, sleep disturbance, PTSD symptoms during waiting periods; stigma/confidentiality fear driving underreporting and drop-off | Secondary web-search syntheses in this session (full texts not archived locally). | **Qualitative conceptual support** for Dimension 4 (psychological support) and Dimension 5 (confidentiality & trust). No prevalence figures inserted into learner copy. |
| `source-dssb-arv-2022` (archived locally) | DSSB / PNLS — **Tunisia** | 2020 internal edition (2022 PDF) | Predates 2025 Guide; antiretroviral & fluid-qualification context | Superseded in part by 2025 Guide. | Reference reserve for `G-1 / CR-10` reconciliation only. |
| Ariana / Hôpital Abderrahmane Mami poster (from Compendium) | **Tunisia** (conference poster) | Jan 2015–Jun 2023 (440 cases) | Source unknown in 144 (32.7%); low PEP adherence & insufficient serological follow-up reported | Conference poster only, not peer-reviewed full paper, not national prevalence. | **Context only** in Compendium; not cited as active learner evidence in `modules.ts`. |

---

## 3. Clinical claim register

| Claim ID | Exact Claim Statement | Primary Source & Locator | Date | Limitations / Conflicts | Educational Inclusion? | Required Reviewer |
|---|---|---|---|---|---|---|
| `A12-CL-01` | Post-AES follow-up continues the initial evaluation; its content depends on exposure transmission risk and source status, and includes evaluating prescribed prophylaxis tolerance and detecting seroconversion when indicated. | Guide National AES 2025, printed p. 17 `§7.4` & pp. 18–19 `§7.6` (prose p. 18, Figure 1 p. 19) | 2025 | Does **not** justify a single universal schedule; exact intervals conflict internally (`A12-CL-07`). | **YES** (general purpose only, draft) | Tunisian infectious-disease / occupational-health clinician |
| `A12-CL-02` | An exposed healthcare worker may experience stress, anxiety, or depressive symptoms in the days following an AES; referral for psychological support aims to reduce distress, support adjustment and adherence, help manage side effects, and aid return to optimal functioning. | Guide National AES 2025, p. 18 `§7.5` (*Prise en charge psychologique*); international systematic/scoping reviews | 2025 | Guide `§7.5` omits operational referral logistics or privacy safeguards; international review full texts not archived locally. | **YES** (now explicitly cited in M4-01 `§7.5`, draft) | Tunisian clinician + nursing-educational reviewer |
| `A12-CL-03` | Personal data processed during care and follow-up is subject to a general confidentiality duty (not to be confused with an AES-specific reporting route or retention period). | Organic Law No. 2004-63, Art. 23, PDF p. 5 (INS-hosted copy) | 2004-07-27 | Not verified as a JORT facsimile; Guide 2025 itself omits confidentiality/consent terms. | **YES** (strictly confidentiality duty only, draft) | Legal/privacy reviewer + bilingual FR/AR reviewer |
| `A12-CL-04` | Early discontinuation of post-exposure follow-up is a documented challenge among Tunisian healthcare workers (associated with perceived low risk, symptom absence, and scheduling barriers). | Baraketi et al., *AJIC*, PMID `42962767` (secondary/abstract scope); Compendium Pillar IV | 2026 | Single-hospital retrospective cohort; **DOI conflict unresolved** (`10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`). Does not prove app adherence benefit. | **YES** (qualitative discontinuation context only; **no PMID/DOI in learner text**) | Tunisian clinician + editorial + technical primary-record check |
| `A12-CL-05` | Feeling physically well or having no symptoms does not mean post-exposure follow-up is complete; only an authorized clinician can adapt or close follow-up. | Guide National AES 2025 `§7.4`/`§7.6`; WHO 2024; USPHS/CDC 2025; CDC HBV/HCV | 2024–2025 | Educational safety principle; exact closure milestones remain clinician/protocol-defined. | **YES** (core M4-01 principle, draft) | Tunisian clinician + nursing-educational reviewer |
| `A12-CL-06` | Follow-up spans five educational dimensions: clinical, biological, therapeutic (when prescribed), psychological, and informational/communication continuity (including confidentiality). Adaptation to individual circumstances is cross-cutting, not a 6th dimension. | Master Compendium Pillar IV (`PIV-07`); Guide National AES 2025 `§7.4–§7.6`; Law 2004-63 Art. 23 | 2025–2026 | Pedagogical taxonomy, not five mandatory clinical procedures for every case. | **YES** (unified in M4-01 explanation & matching activity, draft) | Tunisian clinician + bilingual FR/AR + editorial reviewer |
| `A12-CL-07` | **BLOCKED — Serological testing schedules (HIV/HCV/HBV):** Guide 2025 `§7.4.3` (p. 17) states HIV serology at S6 & S12, whereas Tableau III (p. 18, GERES 2017/2019) states S12 *« sauf en cas de TPE »*. Meanwhile WHO 2024 requires post-PEP testing after 28 days, USPHS/CDC 2025 shortens HIV follow-up based on modern assays, and CDC HCV specifies RNA 3–6 weeks + anti-HCV 4–6 months. | Guide 2025 pp. 17–18; WHO 2024; USPHS/CDC 2025; CDC HCV | 2024–2025 | **Direct internal and cross-jurisdictional contradiction** (`G-1 / CR-10`). | **NO — BLOCKED** | Tunisian Ministry / infectious-disease specialist |
| `A12-CL-08` | **BLOCKED — HBV vaccination & anti-HBs monitoring thresholds / HBIG indications:** Exact anti-HBs thresholds, booster schedules, and HBIG timing vary across documents (`G-2`). | Guide 2025 `§7.4.2` p. 17; CDC HBV guidance; ECDC/Eurosurveillance | 2025 | Operational clinical protocol requiring national confirmation. | **NO — BLOCKED** | Tunisian occupational-health clinician |
| `A12-CL-09` | **BLOCKED — Occupational disease/accident compensation framework:** Guide 2025 p. 17 references Law 94/28 (1994, private sector) and Law 95/56 (1995, public sector) in case of seroconversion. | Guide 2025 `§7.4` p. 17 | 2025 | Primary statutes not yet archived/verified locally in `sourceReferences`. | **NO — BLOCKED** (legal verification required) | Tunisian legal/occupational reviewer |
| `A12-CL-10` | **BLOCKED — Individual result interpretation, stopping criteria, clearance decisions, PEP indications/duration/regimens.** | WHO 2024; USPHS/CDC 2025; Guide 2025 | 2024–2025 | Strictly outside SANAD PFE educational scope; belongs to authorized clinicians. | **NO — PROHIBITED** | N/A (clinician-only) |

---

## 4. Existing Module 4 audit

Live repository state prior to A12 (`module-understand-followup`):

- **Four core slots (unchanged count):**
  1. **M4-01 — `lesson-professional-follow-up-boundary`** (*Pourquoi le suivi relève du professionnel*): Substantive `draft` (`category_b`, `clinical_sensitive`, `review.version: '1.3.0'`), 8 sections (`curiosity`, `objective`, `visual`, `explanation`, `example`, `warning`, `source`, `summary`), 3 activities (`mcq`, `matching`, `scenario_branch`), 1 objective (`objective-professional-follow-up-boundary` at `1.2.0`), 1 claim (`claim-professional-follow-up-boundary`), 1 review package (`contentVersion: '1.3.0'`).
  2. **M4-02 — `module-understand-followup-lesson-02`**: `placeholder_blocked` (`category_c`) — in `plannedLessonIds`.
  3. **M4-03 — `module-understand-followup-lesson-03`**: `placeholder_blocked` (`category_c`) — in `plannedLessonIds`.
  4. **M4-04 — `module-understand-followup-lesson-04`**: `placeholder_blocked` (`category_c`) — in `plannedLessonIds`.

- **Specific audit findings identified in live Module 4:**
  1. **Missing `§7.5` citation & Dimension 5 drift in M4-01:** `lesson-professional-follow-up-explanation` and `lesson-professional-follow-up-source` cited only `p. 17 §7.4` and `p. 19 §7.6`, omitting `p. 18 §7.5` (*Prise en charge psychologique*). Dimension 5 was labeled *continuité de prise en charge* rather than Pillar IV's unified *continuité informationnelle et communicationnelle* (and omitted confidentiality anchored in Law 2004-63 Art. 23).
  2. **M4-01 MCQ hint leakage & option-length imbalance:** `activity-professional-follow-up-boundary` hint literally disclosed the answer phrase (*« seule la personne autorisée adapte ou clôt ce plan »*), and FR option lengths were `[93, 116, 113, 83]` (**1.398x** ratio).
  3. **M4-01 Matching hint leakage:** `activity-m401-dimensions-matching` hint named all four category labels directly.
  4. **Internal contradiction in primary Tunisian source not yet flagged in `claim-professional-follow-up-boundary`:** The `§7.4.3` vs Tableau III S12 HIV-PEP contradiction directly inspected on pp. 17–18 was not explicitly noted in the claim's `limitations`.
  5. **Statutory legal-review domain check:** Adding `source-tunisia-privacy-law-2004-63` triggered `validateAcademyContent`'s mandatory `legal_privacy` review-domain check — confirming the validator actively protects legal/privacy governance.
  6. **Pillar IV vs `readiness.ts` slot-focus divergence on M4-02 and M4-03:**
     - `readiness.ts` previously framed **M4-02** around *« serological follow-up intervals »* (schedule-centric, blocked by `G-1 / CR-10`), whereas **Pillar IV L2** is *« Que comprend le suivi médical ? »* (five complementary dimensions, schedule-free).
     - `readiness.ts` previously framed **M4-03** around *« Hepatitis B vaccination status, anti-HBs follow-up »* (pathogen-specific, blocked by `G-2`), whereas **Pillar IV L3** is *« Comprendre les résultats au fil du suivi »* (snapshot vs longitudinal meaning, why additional tests occur, reassuring result ≠ stop follow-up, asking questions).
     - **M4-04** aligns closely between `readiness.ts` (*adherence challenges, discontinuation factors, occupational-health support*) and **Pillar IV L4** (*Rester acteur de son suivi*).
  7. **Cross-module overlap check:**
     - M1 defines AES, routes, fluids, and factual reporting.
     - M2 covers immediate local response (do not confuse M2's flagged `هذه المتابعة` with longitudinal M4 follow-up).
     - M3 covers urgent initial consultation, handover facts, and initial professional evaluation (distinct from ongoing M4 follow-up).
     - M5 covers organizational/system prevention rather than individual post-exposure follow-up.

---

## 5. Curriculum architecture (4 core slots preserved)

| Slot | ID | Live Status | Recommended Coherent Progression (Pillar IV + Readiness Reconciliation) | Primary Overlap Guard |
|---|---|---|---|---|
| **M4-01** | `lesson-professional-follow-up-boundary` | `draft` (`category_b`, v1.3.0) | **Why follow-up exists & belongs to professional care** — beyond visit 1, risk/source dependence, 5-dimension overview, confidentiality duty, feeling well ≠ finished. | Distinct from M3 initial consultation; schedule-free. |
| **M4-02** | `module-understand-followup-lesson-02` | `placeholder_blocked` (`category_c`) | **What follow-up can include (5 dimensions in depth)** *(requires owner decision reconciling Pillar IV L2 vs biological/interval framing)* — clinical, biological, therapeutic, psychological (`§7.5`), informational/confidentiality continuity (Law 2004-63 Art. 23); individual adaptation as cross-cutting principle. | No fixed lab intervals or titers until `G-1 / CR-10` resolved. |
| **M4-03** | `module-understand-followup-lesson-03` | `placeholder_blocked` (`category_c`) | **Understanding results over time without self-interpretation** *(requires owner decision reconciling Pillar IV L3 vs HBV/anti-HBs framing)* — single snapshot vs longitudinal context, why clinicians order further tests, reassuring result ≠ stop follow-up, preparing questions for clinicians. | No self-interpretation rules, cutoffs, or HBV schedules until `G-2` resolved. |
| **M4-04** | `module-understand-followup-lesson-04` | `placeholder_blocked` (`category_c`) | **Staying an active participant & sustaining continuity** — recognizing practical/emotional barriers, non-blaming dialogue, rescheduling vs silent drop-off, preparing follow-up visits, navigating differing explanations with the referring team. | No autonomous protocol changes; Baraketi DOI stays unresolved until primary verification. |

*Zero core slots were added; all three `category_c` placeholders remain untouched in `plannedLessonIds`.*

---

## 6. Lesson-by-lesson development blueprint

### M4-01 — *Pourquoi le suivi relève du professionnel* (Live draft refined in A12)
- **Learning purpose:** Establish why post-AES care extends beyond the first consultation under authorized clinician oversight across five coordinated dimensions (including psychological support and confidentiality).
- **Objective (`objective-professional-follow-up-boundary`):** Explain why post-AES follow-up coordinates five complementary dimensions and remains defined by an authorized clinician rather than self-discontinued.
- **Prior knowledge:** `objective-professional-consultation-boundary` (M3-01).
- **Core concepts:** Initial visit ≠ end of care; risk/source dependence; 5 complementary dimensions (`§7.4`, `§7.5`, `§7.6`, Law 2004-63 Art. 23); early discontinuation risk; symptom absence ≠ clearance.
- **Misconceptions targeted:** (1) "No symptoms = done"; (2) "App logging creates a medical calendar"; (3) "Follow-up is only for PEP recipients".
- **Sequence:** Curiosity reflection → Objective → 5-pillar SVG visual → Segmented explanation (`§7.4/§7.5/§7.6` + Art. 23) → Role comparison → Clinical review warning → Simplified source card (no PMID/DOI) → Summary → 3 activities (MCQ, Matching, Scenario) — preserving existing 11-entry `learningSequence`.
- **Clinical review requirements:** `clinical`, `bilingual_linguistic`, `editorial`, and `legal_privacy` domains — **all `pending`**.

### M4-02 — *Que comprend le suivi médical ?* (Blueprint only — `category_c` placeholder)
- **Learning purpose:** Deepen understanding of what each of the five follow-up dimensions covers and why care plans are individualized (cross-cutting principle, not a 6th dimension).
- **Objectives (proposed):** (a) Distinguish the role of clinical, biological, therapeutic, psychological, and informational/confidentiality dimensions; (b) Explain why two exposed workers may have different follow-up pathways.
- **Prior knowledge:** M4-01 (`objective-professional-follow-up-boundary`).
- **Core concepts:** Five-dimension interplay; non-mandatory/overlapping dimensions; biological tests are *one* dimension, not the whole follow-up; confidentiality & clear documentation.
- **Misconceptions:** "Follow-up = just blood tests"; "Every AES follows the exact same checklist".
- **Educational sequence:** Retrieval hook → Visual map of 5 dimensions → Case contrast (two fictional exposures) → Confidentiality boundary note → Matching/Sorting activity → Constructed recall ("Which dimension beyond lab testing matters in this scenario?") → Reflection → Summary.
- **Evidence refs:** Guide 2025 `§7.4–§7.6`; Law 2004-63 Art. 23; Compendium Pillar IV (`L2-I01`–`L2-I05`).
- **Review requirements:** Owner scope reconciliation (`Pillar IV L2` vs `G-1/CR-10` interval focus), Tunisian clinician, bilingual FR/AR, editorial, `legal_privacy`.

### M4-03 — *Comprendre les résultats au fil du suivi* (Blueprint only — `category_c` placeholder)
- **Learning purpose:** Build health-literacy reasoning about why follow-up information evolves over time and why a single result is never self-interpreted as final clearance.
- **Objectives (proposed):** (a) Explain why a result represents information at a specific point in time; (b) Formulate clear, non-blaming questions to bring to the clinician rather than drawing independent conclusions.
- **Prior knowledge:** M4-01, M4-02.
- **Core concepts:** Point-in-time snapshot vs longitudinal trajectory; why an additional exam ≠ automatic diagnosis; reassuring result ≠ stopping recommended follow-up; clinician-directed interpretation.
- **Misconceptions:** "One reassuring test closes follow-up"; "An extra test means I am infected"; "I can read lab values myself from an online chart".
- **Educational sequence:** Recall hook → Visual timeline metaphor (**no numeric dates!**) → Comparison ("What I know vs what requires clinician interpretation") → Question-framing activity (`multi_select` or `constructed_recall`) → Scenario on premature reassurance → Summary.
- **Evidence refs:** Guide 2025 `§7.4` (general risk/source-dependence only); WHO 2024 & CDC/USPHS 2025 (context only explaining why assay/context matters — **no intervals/cutoffs**); Compendium Pillar IV (`L3-I01`–`L3-I06`).
- **Review requirements:** Owner scope reconciliation (`Pillar IV L3` vs `G-2` HBV focus), Tunisian clinician, bilingual FR/AR, editorial.

### M4-04 — *Rester acteur de son suivi* (Blueprint only — `category_c` placeholder)
- **Learning purpose:** Support active, non-blaming participation in follow-up continuity amid real Tunisian nursing shift constraints and emotional stress.
- **Objectives (proposed):** (a) Recognize practical and emotional barriers to follow-up continuity without self-blame; (b) Plan constructive communication with the referring team to clarify next steps or reschedule.
- **Prior knowledge:** M4-01, M4-02, M4-03.
- **Core concepts:** Active participation ≠ autonomous modification; recognizing hidden barriers (shift load, anxiety, stigma, fear of judgment, confusion after receiving differing explanations); preparing for visits; keeping dialogue open.
- **Misconceptions:** "Missing or struggling with a visit means failure"; "If I'm embarrassed, it's better to stop going"; "Asking questions wastes the doctor's time".
- **Educational sequence:** Curiosity hook → Non-blaming framing (*« Une difficulté n'est pas un échec. Elle mérite d'être comprise et discutée. »* / *« الصعوبة ليست فشلاً، بل أمر يستحق الفهم والمناقشة. »*) → Barrier-sorting activity → Constructed recall (preparing 2 questions for next visit) → Branching scenario on conflicting explanations → Reflection → Summary.
- **Evidence refs:** Guide 2025 `§7.5` & `§7.6`; Baraketi et al. 2026 (qualitative discontinuation context, **no DOI asserted**); Law 2004-63 Art. 23; Compendium Pillar IV (`L4-I01`–`L4-I06`).
- **Review requirements:** `BARAKETI-DOI-CONFLICT` primary-record check, `CR-Q07` role terminology, Tunisian clinician, bilingual FR/AR, editorial, `legal_privacy`.

---

## 7. FR/EN/AR localization

- All modified M4-01 strings in `src/features/academy/modules.ts` were written in **French, English, and Arabic** with equivalent clinical boundaries and no added schedules/thresholds.
- Key terms updated/aligned:
  - FR: *continuité informationnelle, confidentialité et coordination*
  - EN: *informational continuity, confidentiality, and coordination*
  - AR: *استمرارية المعلومات والسرية والتنسيق*
- **Unresolved translation uncertainties explicitly flagged in `lessonReviewPackages`:**
  - Arabic semantic parity for *suivi clinique/biologique*, *continuité informationnelle et confidentialité*, *plan professionnel*, and *interruption de suivi* (pending qualified bilingual FR/AR reviewer sign-off).
  - Pre-existing M2-01 blocker (`هذه المتابعة` vs `هذا التمييز`) remains untouched and open outside M4.

---

## 8. Activities and learning interactions

All live M4-01 activities use the existing Academy renderers (no new engine, no points/streaks/badges/timers/locks/AI grading):

1. **`activity-professional-follow-up-boundary` (`mcq`, `review.version: '1.3.0'`):**
   - **Hint de-leaked:** Replaced answer-revealing text with a 3-question reasoning scaffold across FR/EN/AR.
   - **Options balanced:** Longest/shortest character-length ratios improved from FR **1.398x** (`[93, 116, 113, 83]`) to **FR 1.055x** (`[93, 92, 96, 91]`), **EN 1.056x** (`[93, 95, 91, 90]`), **AR 1.082x** (`[79, 74, 73, 75]`) — all well under the 1.25x quality threshold.
   - Preserves `optionFeedback` and 6-field `feedbackSpec`.
2. **`activity-m401-dimensions-matching` (`matching`, `review.version: '1.3.0'`):**
   - **Hint de-leaked:** Removed explicit enumeration of all 4 right-side categories.
   - **Dimension 5 updated:** `m401-left-psy-cont` and `m401-right-psy-cont` now integrate confidentiality and informational continuity alongside psychological support.
3. **`activity-m401-followup-discontinuation-scenario` (`scenario_branch`, ungraded, unchanged v1.2.0):**
   - Already presents a contextualized Tunisian nursing-student case (*Nadia*) contrasting silent drop-off vs proactive coordination.

---

## 9. Implementation changes

### Modified files (3)
1. `src/features/academy/modules.ts`:
   - `lesson-professional-follow-up-explanation`: added `p. 18 §7.5`, aligned Dimension 5 with informational continuity & confidentiality (`Law 2004-63 Art. 23`), preserved all required anchor phrases and `>=3` paragraphs.
   - `lesson-professional-follow-up-source`: added `source-tunisia-privacy-law-2004-63` & `§7.5` (no `PMID|DOI|10.1016`).
   - `lesson-professional-follow-up-boundary`: added `source-tunisia-privacy-law-2004-63` to `review.sourceReferences`.
   - `activity-professional-follow-up-boundary`: de-leaked hint, balanced FR/EN/AR option lengths (`<=1.09x`), bumped `review.version` `'1.2.0'` → `'1.3.0'`.
   - `activity-m401-dimensions-matching`: de-leaked hint, updated Dimension 5 confidentiality/informational wording, bumped `review.version` `'1.2.0'` → `'1.3.0'`.
   - `claim-professional-follow-up-boundary`: added `§7.5`, `source-tunisia-privacy-law-2004-63` (Art. 23 confidentiality only), and explicit note on the `§7.4.3` vs Tableau III S12 HIV-PEP contradiction.
   - M4-01 `lessonReviewPackages` entry: added `source-tunisia-privacy-law-2004-63`, updated `reviewerQuestions` & `terminologyUncertainties`, and added mandatory pending `legal_privacy` review domain.
2. `src/features/academy/readiness.ts`:
   - Updated M4-02 and M4-03 `expectedFocusSummary` / `dependencies` to document the Pillar IV (`L2`/`L3`) vs earlier slot-focus reconciliation need, added `source-tunisia-privacy-law-2004-63` to M4-02 `knownSourceIds` and M4-01 `evidenceSourceIds`, and noted the Guide 2025 `§7.4.3` vs Tableau III contradiction on M4-02.
   - Preserved `category_c` / `placeholder_blocked` on M4-02/03/04 and `current v1.3.0 (A7 v1.2.0 historical baseline)` on M4-01.
3. `src/features/academy/__tests__/academy-content.test.ts`:
   - Updated M4-01's review-domain expectation (lines 611–615 and 1535–1540) to include `legal_privacy` (matching `M3-01` convention when referencing `source-tunisia-privacy-law-2004-63`).
   - Added regression test `'aligns Module 4 M4-01 with A12 evidence traceability, non-leaking hints, balanced options, and confidentiality boundaries'`.

### Added deliverable (1)
- `docs/SANAD_A12_Module4_Follow_Up_Curriculum_Evidence_Report.md` (this report — sole A12 deliverable).

*Unrelated modules (M1, M2, M3, M5, supplementary), `validation.ts`, `loader.ts`, dependencies, native Android/Gradle files, and all pre-existing untracked artifacts remain untouched. Uncommitted A11 changes remain preserved in the working tree (no Git commits/resets performed).*

---

## 10. Test results

| Check | Command | Exit | Result | Status |
|---|---|---|---|---|
| Focused Academy Jest (final) | `npx jest src/features/academy --silent` | 0 | **24/24 suites, 338/338 tests PASS** (23.7s) | `TESTED` |
| Full Jest suite (final) | `npx jest --silent` | 0 | **118/118 suites, 1,797/1,797 tests PASS** (37.9s) | `TESTED` |
| TypeScript typecheck | `npm run typecheck` (`tsc --noEmit`) | 0 | **0 errors** | `TESTED` |
| Targeted ESLint — Academy | `npx eslint src/features/academy` | 0 | **0 errors, 0 warnings** | `TESTED` |
| Full repo ESLint | `npm run lint` (`eslint .`) | 0 | **0 errors, 317 warnings** (exact match to A9/A10/A11 baseline; 0 new warnings) | `TESTED` |
| `git diff --check` | `git diff --check` | 0 | No whitespace errors (CRLF/LF working-copy notice only on `readiness.ts`) | `TESTED` |
| Content, readiness & localization suites (inside Jest runs above) | `academy-content.test.ts`, `readiness-audit.test.ts`, `b05-localization-integrity.test.ts` | 0 | All PASS (`validateAcademyContent` & `validateAcademyReadinessRegisters` clean) | `TESTED` |
| Android build / runtime verification | Not performed | — | Explicitly prohibited/out of scope | `NOT VERIFIED` |

*(During iteration, the validator caught `review package lesson-professional-follow-up-boundary: statutory legal source requires dedicated legal_privacy review domain` after adding `source-tunisia-privacy-law-2004-63`. Adding the pending `legal_privacy` domain — matching M3-01 — resolved the validator error and strengthened review governance. One over-broad `edit_file` replacement on `academy-content.test.ts` line 1157 for M2-01 was caught immediately via `git diff` and reverted.)*

---

## 11. Clinical and editorial blockers

1. **`G-1 / CR-10` (`BLOCKED`):** Reconcile Tunisian follow-up schedules (`M1/M3/M4` vs `S6/S12/M6`) **and** the directly observed internal contradiction in Guide National AES 2025 (`§7.4.3` p. 17 vs Tableau III p. 18 *« sauf en cas de TPE »*), plus alignment against WHO 2024 and USPHS/CDC 2025.
2. **`G-2` (`BLOCKED`):** Confirm Tunisian HBV vaccination, anti-HBs monitoring parameters, and HBIG indications.
3. **`BARAKETI-DOI-CONFLICT` (`BLOCKED`):** Perform authoritative Elsevier ScienceDirect / PubMed API primary verification on PMID `42962767` (`10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`).
4. **`CR-Q07` (`BLOCKED`):** Finalize Tunisian occupational-health role terminology (*médecin du travail*, *médecin référent*, *déclaration*).
5. **Pillar IV vs slot-scope decision (`BLOCKED`):** Project owner must confirm whether M4-02 and M4-03 are authored around Pillar IV's schedule-free themes (*5 dimensions in depth* / *understanding results over time*) or await `G-1`/`G-2` closure for interval/HBV content.
6. **Named reviewer sign-offs (`BLOCKED`):** Tunisian clinical reviewer, qualified FR/AR bilingual reviewer, educational/editorial reviewer, and legal/privacy reviewer (Law 2004-63 Art. 23 & Laws 94/28 / 95/56 if ever cited).
7. **Programme I (`BLOCKED`):** Absent; not reconstructed.

---

## 12. Governance verification

| Invariant | Status |
|---|---|
| 19 core Academy slots | `VERIFIED` — unchanged |
| 7 Category C placeholders (`placeholder_blocked`) | `VERIFIED` — M4-02, M4-03, M4-04 remain in `plannedLessonIds` & `category_c` |
| 5 Academy categories | `VERIFIED` — unchanged |
| Published-only loader & zero-publication state | `VERIFIED` — 0 published learner-facing items |
| Offline-only & session-only progress | `VERIFIED` — unchanged |
| Existing review gates (including new pending `legal_privacy` on M4-01) | `VERIFIED` — all pending |
| P25 orphans & A40 supplementary boundary | `VERIFIED` — untouched |
| No schedules, lab protocols, PEP regimens, self-interpretation, or gamification | `VERIFIED` — locked by regression test |
| Git safety & binary artifact preservation | `VERIFIED` — no commit/push/reset/clean/stash; existing untracked APKs & reports preserved |

---

## 13. Remaining work

1. Owner curriculum decision reconciling **Pillar IV L2/L3** themes with `readiness.ts` M4-02/M4-03 slot expectations — prerequisite to converting any `category_c` placeholder into a drafted lesson.
2. Primary verification of `source-baraketi-2026` (Elsevier / PubMed API) and full-text retrieval where permitted.
3. Written Tunisian Ministry / specialist adjudication of `G-1 / CR-10` (including the Guide 2025 `§7.4.3` vs Tableau III conflict) and `G-2`.
4. Archival verification of Laws 94/28 (1994) and 95/56 (1995) if occupational compensation context is planned for future learner copy.
5. Formal human reviews across `clinical`, `bilingual_linguistic`, `editorial`, and `legal_privacy` domains prior to any publication consideration.
6. Final-stage Android runtime / TalkBack / RTL / font-scaling verification (deferred per project plan).

---

## 14. Final disposition

**A12: `IMPLEMENTED` AND `TESTED` (DRAFT-ONLY, NON-PUBLISHED) — SUBSTANTIVE MODULE 4 EVIDENCE & CURRICULUM PROGRESS DELIVERED.**

A12 completed primary-source research (directly uncovering the Guide 2025 `§7.4.3` vs Tableau III HIV-PEP S12 contradiction and the absence of confidentiality clauses inside Guide 2025), documented a full 10-claim Module 4 evidence register separated by jurisdiction, established a coherent 4-lesson curriculum blueprint reconciling Pillar IV with `readiness.ts`, hardened M4-01 (`§7.5` citation, Law 2004-63 Art. 23 confidentiality boundary + mandatory pending `legal_privacy` review domain, de-leaked MCQ/matching hints, balanced FR/EN/AR option lengths ≤1.09x), and added targeted regression tests — all while preserving 19 core slots, 7 `category_c` placeholders, zero publication, and zero unrelated modifications.
