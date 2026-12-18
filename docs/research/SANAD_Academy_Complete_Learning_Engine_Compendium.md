# SANAD Academy — Complete Learning Engine Research Programme Compendium
## Consolidated Master Deliverable (Deliverables 1–15 Unified)

**Generated:** 2026-12-05 22:50  
**Workspace Audited (Read-Only):** `c:/Users/User/Desktop/sure/AES-Guardian-phase0.2`  
**Scope:** Research ONLY — zero repository files modified.  

## Table of Contents
- **Deliverable 1:** `deliverable_01_master_research_report.md`
- **Deliverable 2:** `deliverable_02_learning_methods_catalogue.md`
- **Deliverable 3:** `deliverable_03_activity_and_interaction_library.md`
- **Deliverable 4:** `deliverable_04_learning_engine_architecture_blueprint.md`
- **Deliverable 5:** `deliverable_05_instructional_design_specification.md`
- **Deliverable 6:** `deliverable_06_adaptive_learning_specification.md`
- **Deliverable 7:** `deliverable_07_feedback_and_remediation_specification.md`
- **Deliverable 8:** `deliverable_08_assessment_and_mastery_specification.md`
- **Deliverable 9:** `deliverable_09_retention_and_revision_specification.md`
- **Deliverable 10:** `deliverable_10_curriculum_gap_analysis.md`
- **Deliverable 11:** `deliverable_11_technical_feasibility_matrix.md`
- **Deliverable 12:** `deliverable_12_research_evidence_register.md`
- **Deliverable 13:** `deliverable_13_prioritized_development_programme.md`
- **Deliverable 14:** `deliverable_14_academy_excellence_framework.md`
- **Deliverable 15:** `deliverable_15_executive_master_synthesis.md`

---

# SANAD Academy — Deliverable 1: Master Research Report
## Comprehensive Multidisciplinary Investigation for the Best Possible SANAD Learning Engine

**Programme:** SANAD Academy — Comprehensive Educational Intelligence  
**Mode:** Research ONLY — zero repository modifications performed (`c:/Users/User/Desktop/sure/AES-Guardian-phase0.2` verified untouched)  
**Target Architecture:** Offline-first React Native (`0.76.9`) + TypeScript (`^5.7.0`), deterministic where appropriate, privacy-preserving, evidence-grounded, FR/AR/EN + RTL parity, suitable for Tunisian nursing & professional healthcare education.

---

## 1. Executive Framing & Research-First Verification

This investigation establishes the scientific, instructional, adaptive, psychometric, bilingual, and software-architecture foundations for evolving **SANAD Academy** from a bounded MVP module-and-quiz shell into a comprehensive, evidence-grounded, offline-first professional learning ecosystem for Tunisian nursing students and practising nurses regarding **Accidents d’Exposition au Sang (AES)**.

### 1.1 Source-of-Truth Hierarchy & Corpus Reality

Following the commissioned source-of-truth hierarchy, every finding and recommendation is weighted strictly as follows:

1. **Explicitly frozen user decisions** (`PD-01`–`PD-15`, `OD-01`–`OD-05`, `TD-01`–`TD-15` in [SANAD_BATCH_01](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md), plus A24–A40 truth-in-progress and review-packet freezes).
2. **Approved SANAD product scope** (Option A three-pillar split; independent publicly accessible Academy requiring no clinical role, AES declaration, care plan, or PFE study enrolment; strict separation from statutory *Accidents du Travail* / CNAM / HR filings under Tunisian *Loi n° 94-28* and *Loi n° 95-56*; strict ban on PEP drug prescription calculators, risk calculators, source-patient registries, and automated clinical decision-making).
3. **Verified research findings and primary evidence** ([Evidence Register](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md), [Clinical Validation Register](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md), Programme II Batches 2–5, Programme III Batches 2–6, plus freshly verified learning-science meta-analyses).
4. **Latest implementation reports** (`SANAD_ACADEMY_BATCH_5`–`15`, `BATCH_13R`, `BATCH_A1`–`A40`, [A40 Package](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md)).
5. **Actual repository implementation** (`src/features/academy/*`, [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts), [clinicalProtocolConfig.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/config/clinicalProtocolConfig.ts), [AesGuardianTabNavigator.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/navigation/AesGuardianTabNavigator.tsx)).
6. **New multidisciplinary recommendations from this research programme**.

> [!IMPORTANT]
> **Explicit Absence Record (Programme I):** Across the filesystem and [File Inventory](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md#L7) (also logged in A15, A16, A19, and A40), **Research Programme I** is verified absent and unavailable. Per programme rules, Programme I was not reconstructed or cited from memory. Furthermore, the three A40 filenames (`_BASELINE.md`, `_RUBRIC_AND_RESPONSE.md`, `_MANIFEST.md`) exist consolidated inside [SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md).

---

## 2. Historical Reconciliation Across SANAD Corpus vs Live Repository (Domain XI Verification)

Direct inspection of live source code and batches A1–A40 / Batches 5–15 / Master Syntheses uncovered **eight major historical conflicts** that any next-generation learning engine design must reconcile cleanly rather than inheriting stale assumptions:

| Conflict Axis | Earlier Documents / Batches | Later Batches / Live Repository Reality | Authoritative Reconciliation for Future Blueprint |
|---|---|---|---|
| **1. Progress Persistence (SQLite vs Session)** | [Master Synthesis](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md) & [Approved Scope](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md#L149-L158) assumed SQLite **Migration 13** with 5 Academy tables. | Batch 12 & A38 rejected SQLite storage without learner identity/shared-device protection. Live [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L110) stands at `CURRENT_SCHEMA_VERSION = 12`; [learner-progress.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts) is pure in-memory Zustand (`session-only`). | **Keep session-only as default honest baseline.** Any future SQLite Migration 13+ spaced-repetition persistence must be **explicitly opt-in with local profile separation/wipe controls** under Organic Law `2004-63` privacy guardrails (Deliverable 9). |
| **2. Gamification (XP, Milestones, Streaks) & Mastery Claims** | A1–A3 added deterministic XP (`10/20/15/25`), milestone counters, and states `'demonstrated'` / `'mastered'`. Earlier P0 master audits rejected XP. | **A24 & A29** removed XP, milestones, `'demonstrated'`, and `'mastered'`, replacing them with truth-bounded `AcademyLearningState`: `'not_started' \| 'in_progress' \| 'completed' \| 'correct_response_observed' \| 'due_for_revision'` in [types.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts). | **Preserve A24/A29 semantic restraint permanently.** Engagement without XP/streaks/leaderboards must rely on intrinsic competence feedback, curiosity, case agency, and honest progress visualization. Never equate single correct checks with mastery. |
| **3. Activity Renderer Inventory** | Master Syntheses, PII B4, and Approved Scope refer to **6 activity types** (`mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `scenario_branch`). | Live [activities.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities.ts#L117-L124) implements **7 types**, adding `constructed_recall` (`v1.3.0` / A27) via [ConstructedRecallActivityRenderer.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ConstructedRecallActivityRenderer.tsx). | **Baseline = 7 live renderers.** Future activity families (Deliverable 3) build directly upon this validated 7-type core and `ActivityShell` contract. |
| **4. Retry Semantics & First-Attempt Evidence** | PII B4/B5 & Master Audits specified immutable `firstAttemptCorrect` alongside `reduceActivitySession`. | Live standard renderers allow `retryPolicy` locally (`ActivityShell`); `learner-progress.ts` aggregates `attemptCount`, `correctCount`, `incorrectCount`, `lastOutcome` per objective, while `constructed_recall` and `scenario_branch` submit `'ungraded'` participation only (`AcademyLessonReaderScreen.tsx:235-237`). | **Introduce immutable `firstAttemptOutcome` alongside retry-assisted resolution** (Deliverable 8) without penalizing exploratory retries or breaking ephemeral `constructed_recall` privacy. |
| **5. Preview / Draft Content Isolation** | Master Audits requested `includeDraft: true` on loader. | Batch 5 deleted `includeDraft`; A3/A4 introduced isolated [preview.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/preview.ts) (`sanad-academy-preview`) via `preview: true` route param. Production `loadBundledAcademy()` exposes **0 core lessons** and **only 1 supplementary lesson** (`lesson-active-retrieval` v1.0.0). | **Keep fail-closed production loader (`published`-only).** Extend isolated preview & SHA-256 baseline packaging (`A32`–`A40`) across all authoring tools. |
| **6. Clinical Guide Contradictions & Arabic Discrepancies** | Programme III B1 marked Guide `>=5 min` eye rinse unconflicted (`approved_by_guide`). | A17–A22 & Clinical Register proved **11 unresolved clinical/terminology blocks** (`C-1`, `CR-Q02`, `G-1`, `G-2`, `F-1`, `H-1`, `CR-18`, `CR-12/17`, `CR-21`, `CR-22`, `CR-02`), OSHA §1910.1030 omits numeric minutes, `modules.ts` has M2 Arabic `هذه المتابعة` mismatch, `localization/index.ts` has `L3131`/`L3251`/`L3816` defects, and `UrgentFirstAidScreen` runs an unbranched 300s timer (`GAP-02`). | **Zero clinical copy bypasses named Tunisian clinician + bilingual + editorial sign-off.** Engine architecture must separate **pedagogical engine capabilities** (unblocked) from **clinically gated content** (blocked until physician/Arabic sign-off). |
| **7. Education Tab & Legacy UI Components** | Approved Scope required unlocking `education` tab for all roles and wiring [Questionnaire.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/Questionnaire.tsx) + [CircleProgress.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/CircleProgress.tsx). | Live [AesGuardianTabNavigator.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/navigation/AesGuardianTabNavigator.tsx) renders 5 tabs for `nurse` (`education` tab present), standalone clinician/restricted screens for other roles, and public `academy*` guest routes (`academy-access.ts`). Components in `src/components/saved/` (`Questionnaire`, `CircleProgress`, `AnimatedProgressCard`, `AesEventTimeline`, `ProgressIndicator`) remain **unwired to Academy**. | **Reuse ready accessible components in `src/components/saved/`** for honest progress visualization, timelines, and multi-step cases instead of reinventing UI primitives (Deliverable 11). |
| **8. Evidence Classification Metadata** | A14 claimed Baraketi (2026) DOI resolved to `2026.10.021`. `modules.ts:3814-3818` labels `source-roediger-butler-2011` as `'primary_study'` AND `'verified_secondary_record'`. | A20/A21 explicitly reopened Baraketi DOI discrepancy (`2025.09.020` vs `2026.10.021`) using PMID `42962767`; A40 explicitly preserves the Roediger–Butler classification tension for reviewer visibility. | **Engine metadata must support explicit verification tiers & contradiction flags**, preventing overstated evidence badges in learner-facing cards. |

---

## 3. Multidisciplinary Synthesis Across All 13 Research Domains

### 3.1 Domain I–II — What Learning Methods Actually Move Knowledge, Reasoning, Retention, and Practice?

Synthesizing high-tier cognitive psychology and health-professions education meta-analyses yields an unmistakable hierarchy:

1. **Retrieval Practice & Pretesting (Strongest Foundational Lever):**
   - **Roediger & Butler (2011)**, **Dunlosky et al. (2013)**, **Rowland (2014)** ($k=61$ studies, 159 ES: Hedges' $g=0.50$ overall; $g=0.73$ *with* feedback vs $g=0.39$ *without*), and **Adesope et al. (2017)** ($k=118$ articles, 272 ES: $g=0.61$ overall; $g=0.51$ vs restudy) establish retrieval practice with explanatory feedback as one of the highest-utility methods available.
   - **Transfer of Retrieval:** **Pan & Rickard (2018)** demonstrate test-enhanced learning transfers across formats when practice aligns with transfer demands, matching **Morris, Bransford & Franks (1977)** Transfer-Appropriate Processing (TAP): learners must practice the exact cognitive discrimination and routing tasks they face in practice, not merely isolated definitions.
   - **Pretesting / Initial Reflection:** **Kornell, Hays, & Bjork (2009)** and **St. Hilaire, Chan, & Ahn (2024)** ($g=0.54$ specific benefit; $g=0.04$ non-pretested general benefit; **Pan & Carpenter, 2023**; **Sana & Carpenter, 2023**) prove unsuccessful pretest/reflection attempts enhance encoding *of directly queried target material* when followed immediately by the instruction/feedback—meaning SANAD v1.3.1's pre-lesson reflection prompt is well-grounded *specifically if* directly linked to the core distinction immediately following.
   - **Constructed vs Recognition Recall:** Constructed recall demands deeper effortful retrieval without option cueing, yet automated free-text grading in FR/EN/AR (especially clinical/dialectal variations) is error-prone and unsafe without NLP/AI. A39/A40's **private, ungraded `constructed_recall` paired with structured self-comparison checklists and followed by high-discriminability forced-choice items** achieves cognitive generation benefits without algorithmic misgrading or privacy leakage.

2. **Spaced Practice, Successive Relearning & Discriminative Interleaving (Strongest Durability Lever):**
   - **Cepeda et al. (2006)** (184 articles / 839 assessments) prove spacing effects are universal and optimal inter-study interval (ISI) scales with desired retention interval.
   - **Phillips et al. (2019)** (*Med Educ*, 23 studies, 87% practising clinicians) confirm spaced education meaningfully improves clinician knowledge/practice in CPD.
   - **Rawson & Dunlosky (2011)** establish **successive relearning** (practicing to an initial criterion, then re-retrieving to criterion across spaced sessions) dramatically outperforms single-session testing—exposing a major flaw in SANAD's current `learning-engine.ts` where `consecutive` mastery tracking was removed and any single `'correct'` observation (`recordObjectiveAssessment`) sets the objective straight onto `[1, 3, 7, 21]`-day spacing without re-criterion confirmation or confidence checks.
   - **Interleaving Conditionality:** **Brunmair & Richter (2019)** ($k=59$ studies, 238 ES: $g=0.42$ overall) demonstrate interleaving shines for **confusable, visually/structurally similar discrimination categories** ($g=0.67$)—such as *percutaneous vs damaged-skin vs intact-skin vs mucosal routes*, or *non-hematic vs blood-visible body fluids*, or *immediate cutaneous wash vs ocular irrigation contraindications*—whereas interleaving unrelated/isolated factual terms hurts ($g=-0.39$). Thus SANAD should interleave **contrastive AES concepts**, never dump unrelated topics together randomly.

3. **Elaborative Feedback, Self-Explanation & Productive Failure (Understanding Beyond Definitions):**
   - **Hattie & Timperley (2007)** (12 meta-analyses, 196 studies, ~7,000 ES, mean $d=0.79$) demonstrate feedback works via *Feed Up / Feed Back / Feed Forward* across **Task, Process, and Self-Regulation levels**, while **Self/Praise feedback ($d \approx 0.12$)** yields near-zero instructional gain—strongly reinforcing SANAD's exclusion of shallow cheerleading badges/XP in favor of informative explanations.
   - **Van der Kleij et al. (2015)** ($k=40$ studies, 70 ES) show elaborative feedback ($ES \approx 0.49$) decisively outperforms simple knowledge-of-results (KR) or knowledge-of-correct-response (KCR) on higher-order clinical reasoning/transfer.
   - **Shute (2008)** provides concrete guardrails: verify non-evaluatively, elaborate *why* misconceptions occur without cognitive overload, withhold immediate answers until effortful processing occurs on reasoning items, and support immediate verification for early procedural/factual errors.
   - **Bisra et al. (2018)** ($k=64$ reports, 69 ES: $g=0.55$) confirm structured **self-explanation prompts** significantly boost conceptual transfer—far safer and lighter offline than grading free-text paragraphs via structured *menu-based / selectable rationale self-explanation* ("Which rule explains why option B is unsafe?").
   - **Error-Based Learning & Productive Failure:** **Metcalfe (2017)** documents the **hypercorrection effect** (errors committed with high confidence receive heightened attentional reconsolidation when corrected gently in low-stakes settings), while **Sinha & Kapur (2021)** show **Productive Failure (PS-I: Problem-Solving first → Instruction)** yields stronger conceptual understanding and transfer than *Instruction-first (I-PS)* when activation, comparison of flawed mental models, and safe failure conditions are engineered—directly supporting non-punitive **contrasting-case error hunts** and **branching recovery exercises**.

4. **Cognitive Load, Dual Coding, Worked-Example Fading & Expertise Reversal (Domain III):**
   - **Sweller (CLT)**, **Paivio (1986)**, **Mayer (2020, 3rd ed.)**, **Renkl (2014)**, and **Sweller, Ayres, Kalyuga & Chandler (2003) / Kalyuga (2007)**:
     - Every screen in SANAD competes with real nursing fatigue and **bilingual terminology load** (French academic medical lexis vs Arabic MSA/clinical expression and bedside Tunisian *Darja*).
     - **Mayer's Coherence & Contiguity Principles** forbid decorative stock art or audio distractions while showing how **clean, spatially integrated local vector SVG diagrams** (route anatomy, fluid exclusion matrix, care-circuit flowchart) reduce extraneous text scanning. Crucially, live SANAD (`AcademyLessonReaderScreen.tsx:326-344`) currently renders every `'image'` section as a broken/unavailable notice—making a local offline SVG/asset visual layer a top architectural gain.
     - **Worked-Example Fading (Renkl, 2014)** + **Expertise Reversal Effect (Kalyuga, 2007)**: Pre-service nursing students benefit strongly from fully worked decision vignettes transitioning into **partially completed (faded) steps** and self-explanation prompts; experienced ICU/emergency nurses suffer **extraneous load** if forced through novice hand-holding, warranting **optional diagnostic pre-checks** that compress redundant basic cards while verifying critical safety distinctions.

5. **Clinical Reasoning, 2D Virtual Simulation & Error Hunting (Transfer Without Heavy Engines):**
   - **Cook et al. (2010 *Acad Med*)** (virtual patients: knowledge $ES=0.94$, clinical reasoning $ES=0.80$), **Cook et al. (2011 *JAMA*, 609 studies)** (simulation vs no intervention: knowledge $1.20$, skills $1.15$, behaviors $1.01$, patient effects $0.52$), and **Sim et al. (2022)** (12 nursing RCTs) prove **non-immersive 2D progressive scenarios with structured post-scenario debriefing** yield strong clinical-reasoning gains without VR, Unity, WebGL, video streaming, or 3D hardware.
   - **Cognitive Flexibility Theory (Spiro et al.)**: Because clinical AES contexts vary unpredictably (night shift dialysis, paediatric agitation, sharps tray cleanup, splash during suctioning), "criss-crossing the landscape" across varied clinical vignettes prevents rigid textbook oversimplification.
   - **"Room of Errors" / Hazard-Hunt Simulations** (**Lee et al., 2023**, *Nurse Educ Today*): Brief (4–35 min) structured error-identification checklists/diagrams reliably elevate nurses' situational awareness and non-punitive safety vigilance—convertible directly into an **offline 2D SVG Ward/Tray Hazard-Spot activity** in SANAD Module 5 and Module 2.
   - **Hard Professional Boundary (Miller, 1990):** Mobile interactive scenarios operate strictly within **Knows** and **Knows How** (cognitive discrimination, sequence reasoning, boundary awareness, communication readiness). They never claim or replace **Shows How** (OSCE/supervised physical dexterity) or **Does** (real clinical performance), nor act as clinical decision-support.

6. **Gamification & Social Learning Realism (Domains I.G & I.J):**
   - **Gentry et al. (2019 *JMIR*, 30 RCTs)**, **Lee et al. (2024)** ($g=0.75$ knowledge, $g=0.49$ skills), **Demircan et al. (2024)** (nursing $g=0.492$, 95% CI $[-0.094, 1.078]$, $I^2=92\%$), **Leung et al. (2025 *JMIR Serious Games*)**, **Almeida et al. (2023)**, **Rodrigues et al. (2022)** (~4-week novelty decay), and **Sailer & Homner (2020 *Educ Psychol Rev*)** ($g=0.49$ cognitive, $g=0.36$ motivational, $g=0.25$ behavioral): Evidence strongly endorses **authentic game-derived mechanics** (story-driven scenarios, error hunts, non-punitive safe failure, coherent mission progression, clear mastery visualization) while demonstrating **leaderboards, points, and coercive streaks induce anxiety, gaming, and rapid decay**—confirming SANAD's P0/A24 exclusions as scientifically superior.
   - **Cooperative/Peer Learning:** **Choi et al. (2021)** (*Clin Simul Nurs*: nursing affective $ES=0.50$, cognitive/psychomotor $0.27$) and **Brierley et al. / Bristol (2022)** (*Med Educ*: $SMD=0.52$) show high value in peer tutoring/debriefing, **Li et al. (2025)** (*PLoS One*, 81 RCTs) confirm broad utility. Because SANAD has no backend, cooperative/peer methods must be partitioned cleanly into **Tier 1 (Solo perspective-taking / model peer comparison)** and **Tier 2 (Optional zero-backend Ward Huddle / Facilitator Briefing Guide & Pair-Share prompts)**—never forcing Bluetooth/Wi-Fi P2P or backend chat rooms.

---

## 4. Comparative Landscape Benchmarking (Domain X Verification)

| System / Platform | Core Learning Engine & Strengths | Weaknesses / Mismatches for SANAD | Patterns Worth Adopting in SANAD | Patterns Explicitly Rejected |
|---|---|---|---|---|
| **Anki / Open Spaced Repetition (`FSRS`)** | DSR memory model (`Difficulty`, `Stability`, `Retrievability`); reduces review burden **~20–30%** vs SM-2 at equal retention (`srs-benchmark`). | Pure atomic flashcard silo; weak conceptual scaffolding, clinical case reasoning, or bilingual medical nuance; assumes long multi-month user histories. | Lightweight deterministic **DSR/FSRS-lite or enhanced Leitner decay math** calibrated with short-corpus defaults; delayed recall queues. | Default uncontextualized "card cramming"; opaque multi-button rating overload (`Again/Hard/Good/Easy`) if unguided. |
| **AMBOSS** | Bidirectional **clinical knowledge graph** linking Qbank items ↔ reference library sections, highlighted high-yield cues, "Attending Tip" misconception guidance, distractor rationale. | Heavy cloud infrastructure, expensive subscription, full diagnostic/prescribing clinical reference (crosses SANAD safety boundary). | **Deep Concept-Graph Cross-Linking**: tapping any glossary term or clinical boundary inside feedback opens its structured reference card / mini-graph offline. | Therapeutic calculators, diagnostic reference claims, cloud dependency. |
| **Osmosis / Lecturio** | Dual-coding visual schemas, whiteboard concept anchors paired with spaced recall questions mapped to curricula (`Knows` → `Knows How`). | Video streaming bloat (`100s MB`–`GBs`), server sync, passive binge-watching risk if questions aren't interleaved cleanly. | Concise **stepwise SVG diagrams + structured takeaways** paired immediately with retrieval checks; spaced check-ins after lessons. | Heavy MP4 video libraries, passive video-first bingeing. |
| **Duolingo (`Birdbrain` / HLR)** | Half-Life Regression & personalized item-difficulty calibration; micro-session pacing; instant adaptive remediation loops. | Extreme extrinsic gamification (hearts, leagues, streaks, XP inflation) causes anxiety and extrinsic gaming (`Almeida 2023`, 4-week novelty cliff). | **Adaptive error remediation loop** (re-surface missed rule in varied disguise after 2–3 items) & micro-session budgeting (`3–6 min`). | Streaks, XP, hearts, leaderboards, shaming notifications. |
| **Khan Academy / Mastery Models** | Concept dependency DAG (`prerequisite-aware`), cumulative unit challenges proving retained coherence rather than isolated topic clicks. | Primarily K–12 procedural math/STEM focus; assumes persistent cloud account identity. | **Explicit Concept Prerequisite Graph** + multi-objective **Cumulative Cross-Module Reviews**. | Locked paywalls, rigid lockstep barriers blocking urgent access to immediate AES concepts. |
| **BMJ Learning / DynaMed CPD** | Formal peer-reviewed clinical governance, explicit evidence grading, source limitations, post-activity reflective logs for healthcare CPD. | Text-heavy desktop PDF/web feel; weak cognitive interleaving and mobile-first ergonomics. | **Claim-source provenance cards**, transparent uncertainty disclosures (`A8`/`A40`), non-clinical reflective prompts. | Dense non-mobile forms, accredited-CPD claims SANAD cannot legally grant. |
| **Tunisian Clinical Reality (`Baraketi`, `Tlili`, `Belgacem`, `Kacem`)** | Highlights acute real-world gaps: PPE/recapping habits, incomplete reporting (`Braiki 2019`), follow-up discontinuation (`Baraketi 2026`), hierarchical safety culture barriers (`Tlili 2020/2022`), FR–AR medical diglossia. | Local hospitals vary by ward/shift; internet/mobile data unreliability on wards; high workload & shared devices. | **3–6 min offline micro-drills**, explicit FR–AR terminology dual-view bridges, night-shift/resource-constrained scenario variations, strictly non-punitive tone. | Punitive error scoring, hidden identity leakage, clinical protocol overrides without physician approval. |

---

## 5. Adaptive Intelligence, Assessment Integrity & Retention Synthesis (Domains IV–IX)

1. **Deterministic Explainable Adaptation Over Black-Box AI (Domain VI):**
   - Deep Knowledge Tracing or LLMs fail all four of SANAD's hard constraints: (a) offline smartphone execution & bundle size, (b) deterministic auditability required for clinical-adjacent safety education, (c) small sample/cold-start robustness (`Corbett & Anderson 1995` BKT suffers identifiability & degenerate EM fits on short 19-lesson curricula without thousands of prior logs), and (d) zero clinical hallucination tolerance.
   - **Recommended Hybrid Engine:** **Concept Dependency DAG + Performance Factors Analysis (PFA) / Bayesian Beta-Binomial Uncertainty Tracker + Deterministic Pedagogical Rule Policy + FSRS-lite/SM-2 Decay Modulator** (Deliverables 6 & 9). Every routing decision prints an explainable reason (`"Suggested because 2 prior errors occurred distinguishing blood-visible vs non-hematic fluids"`).

2. **Kane-Grounded 8-Tier Evidence Model (Domain V):**
   - Following **Kane (2013)**, interpretation ambition must match empirical warrant. Live `learner-progress.ts` improved dramatically in A29 (`correct_response_observed`, `ungraded`), yet still blurs *retry-corrected* success vs *first-attempt unassisted* discrimination and fails to test *delayed retention* or *cross-context transfer*.
   - Deliverable 8 establishes an exact **8-state evidence ladder** separating Exposure, Participation, Practice Attempt, Immutable First-Attempt Discrimination, Multi-Context Consistency, Delayed Retention Stability, Branched Scenario Transfer, and External Clinical Competence (permanently external to SANAD).

3. **Session-Only Default vs Opt-In Persistent Learning State (Domain IX):**
   - **Preserved Fact:** Live SANAD is intentionally session-only ([learner-progress.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts)) because shared institutional devices risk leaking which topics a nurse studied or got wrong, and PFE ethics strictly separates research records (`SND-XXX`) from app SQLite.
   - **Scientific Tension:** True **spaced repetition (`[1, 3, 7, 21]` days)**, **successive relearning**, and **longitudinal calibration** cannot function across device lock or app restarts in pure volatile RAM!
   - **Reconciliation Architecture:** Keep **Anonymous Session Mode as the zero-friction default**, AND architect an **Optional Consent-Gated Local Learner Profile (`op-sqlite` v13+ isolated from `nurse_incidents`/`care_plans` with explicit local wipe/PIN option & zero link to AES health logs)** as a formal **user decision gate** (Deliverable 4 & 9), never silently overriding A38.

---

## 6. Governance, Clinical Safety & Privacy Architecture (Domains VIII & XII)

1. **Hard Clinical Boundary (`CR-01`..`CR-22`):** The learning engine's capabilities (multi-pattern lessons, worked examples, SVG diagrams, hazard hunts, adaptive remediation, confidence calibration, spaced interleaving) are **clinical-content agnostic** and can be built cleanly on **non-clinical methods (`lesson-active-retrieval`, systems safety, factual reporting confidentiality, FR/AR terminology)**. All clinical/first-aid/follow-up modules remain **strictly lifecycle-gated (`draft → under_clinical_review → approved → published`)** with SHA-256 frozen review packages (`A32`–`A40`) until named Tunisian physician and bilingual reviewers sign off.
2. **Urgent-Care vs Learning Separation:** Immediate post-AES action lives safely in `UrgentFirstAidScreen` (`GAP-02` remediation tracked outside learning gamification). Never embed quizzes, scores, or lessons blocking urgent care steps.
3. **Tunisian Legal & Ethical Compliance (`Loi organique n° 2004-63`, `Code pénal Art. 254`, `WMA Helsinki 2024`, `CIOMS 2016`):** Any PFE effectiveness trial (Scenario 2) remains strictly segregated via physical `SND-XXX` code cards and off-device/consent-separated evaluation instruments, never writing T0/T1 clinical knowledge tests into clinical SQLite tables or exposing nurse study mistakes to ward supervisors (`Art. 63`, `Art. 66–68`, `Code du travail Art. 153–155`).

---

## 7. Primary Strategic Conclusion

**What makes SANAD Academy radically better than a conventional quiz app is NOT gamified points, video bloat, or cloud AI.**  
It is the precision integration of **seven high-effect offline mechanisms** engineered specifically for busy, bilingual Tunisian nurses:
1. **Contrastive Retrieval & Discriminative Interleaving** focused on dangerous clinical lookalikes (exposure routes, fluid exceptions, prohibited gestures, care vs legal AT boundaries).
2. **Ephemeral Constructed Recall + Structured Self-Comparison & Menu-Based Self-Explanation** before forced-choice testing.
3. **Four-Layer Elaborative & Distractor-Diagnostic Feedback** with hypercorrection-aware confidence calibration ("confident error" recovery).
4. **Lightweight Offline 2D SVG Schemas, Decision Flowcharts & "Room-of-Errors" Visual Hazard Hunts** (replacing empty `'image'` placeholders with dual-coded clarity under 50 KB total).
5. **Progressive Faded Worked Examples → Multi-Step Branched Scenarios** modeling shift-specific ambiguity (night shift, ICU, dialysis, primary care) with post-case debriefs—strictly within educational `Knows How`, never clinical prescribing.
6. **Explainable Deterministic Adaptation & Spaced Successive Relearning** (`PFA` + `DSR/FSRS-lite` over a Concept Dependency DAG), paired with explicit consent-controlled local persistence options.
7. **Uncompromising Source-Bounded Governance, Bilingual FR/AR/EN Equivalence & Kane-Honest Progress Language.**

> Next Deliverables: [Deliverable 2 — Complete Learning Methods Catalogue](./deliverable_02_learning_methods_catalogue.md) | [Deliverable 3 — Activity Library](./deliverable_03_activity_and_interaction_library.md) | [Deliverable 4 — Engine Blueprint](./deliverable_04_learning_engine_architecture_blueprint.md)

---

# SANAD Academy — Deliverable 2: Complete Learning Methods Catalogue
## Exhaustive Evaluation of Educational Psychology, Instructional & Adaptive Learning Methods

**Scope:** Evaluates every method class across Research Domain I (**A through L** plus emergent methods) without limiting analysis to features currently implemented in [src/features/academy/](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/).

### Rating Legend

- **Evidence Tier:** `E1 — Strong Meta-Analytic` (multiple RCT/meta-analyses, stable effect sizes) | `E2 — Promising / Conditional` (positive trials/reviews with strong boundary conditions) | `E3 — Theoretical / Mechanistic` (sound cognitive model, sparse direct clinical EdTech meta-analyses) | `E4 — Weak / Harmful / Speculative`
- **Offline Feasibility:** `OF-1` (100% deterministic solo on-device) | `OF-2` (Single-device + optional local human/facilitator prompt, zero backend) | `OF-3` (Requires local network/P2P sync — excluded P0–P2) | `OF-4` (Requires backend/cloud/LLM — excluded)
- **Disposition:** `Implement P0` (critical safety/validity/baseline), `Implement P1` (core engine readiness), `Implement P2` (high-value upgrade), `Implement P3` (advanced optional), `Defer` (post-PFE/Scenario 4+), `Reject` (violates frozen rules/science)

---

## Family A: Memory and Retrieval-Based Learning

*Primary cognitive foundation: Retrieval strengthens memory traces directly and improves future transfer when matched to cognitive demands and followed by explanatory feedback (**Roediger & Butler 2011**; **Rowland 2014**, $g=0.50$, $g=0.73$ w/ feedback; **Adesope et al. 2017**, $g=0.61$; **Dunlosky et al. 2013** High Utility).*

| Method | Mechanism & Evidence | Best-Fit Healthcare Knowledge | Failure Modes & Clinical Guardrails | Offline & Disposition |
|---|---|---|---|---|
| **Active Recall (General)** | Retrieving from memory rather than passive rereading (`Adesope 2017` $g=0.51$ vs restudy). `E1` | All declarative AES definitions, prohibited gestures, pathway roles. | Without feedback on errors, may reinforce misconceptions (`Rowland 2014` without feedback drops to $g=0.39$). | `OF-1` — **`Implement P0`** (already core in `lesson-active-retrieval`, expand to all lessons) |
| **Free Recall** | Uncued recall ("Write everything you recall about immediate cutaneous exposure steps"). `E1` | End-of-lesson synthesis, shift briefing readiness. | High working-memory floor for novices; hard to auto-grade accurately in FR/AR without NLP. Keep private/self-checked via checklist. | `OF-1` — **`Implement P1`** (via `constructed_recall` + self-check rubric) |
| **Cued Recall** | Retrieval guided by a structural prompt, context tag, or partial schema (e.g., "4 excluded non-hematic fluids unless blood-stained: ___"). `E1` | Specific criteria, exceptions, bilingual technical terms. | Cues that give away the target trivially become recognition rather than recall. | `OF-1` — **`Implement P1`** (structured cloze/fill-card) |
| **Constructed Recall** | Generating an unaided answer before seeing model/options (`v1.3.0` live renderer). `E1` | Rationale formulation, explaining clinical boundaries to patients/colleagues. | Slow mobile Arabic/French typing burden if prompt is long; unsafe if auto-graded via string match. Keep concise, short-prompt, private/ephemeral (`ConstructedRecallActivityRenderer.tsx`). | `OF-1` — **`Implement P0`** (live `v1.3.1` A40; fix `minHeight: 44` → `48dp`) |
| **Pretesting / Pre-Questions** | Asking target discrimination *before* explanation (`Kornell, Hays, & Bjork 2009`; `St. Hilaire et al. 2024` specific $g=0.54$, general $g=0.04$). `E1` | Correcting deeply entrenched myths (e.g., squeezing/bleeding wound myth, antiseptic in eye myth). | General transfer is near zero ($g=0.04$); must directly target the exact high-stakes rule taught immediately afterward, framed non-punitively. | `OF-1` — **`Implement P1`** (formalize `pretest_hook` before instruction) |
| **Spaced Retrieval & Distributed Practice** | Expanding intervals between retrieval sessions (`Cepeda et al. 2006`; `Phillips et al. 2019` CPD). `E1` | Persistent retention over 2–12+ weeks post-training (protocols, reporting separation, sharps safety). | Fails completely if learner state dies on app close (`session-only` RAM resets timer!). Requires opt-in local persistence for true multi-day durability. | `OF-1` — **`Implement P1/P2`** (session baseline now; opt-in SQLite DSR scheduler in P2) |
| **Successive Relearning** | Repeatedly retrieving until reaching criterion across multiple spaced days (`Rawson & Dunlosky 2011`: ~3 initial criterion + spaced re-retrievals). `E1` | Must-not-forget safety principles (never recap needles, never use alcohol in eye, 4h consultation urgency awareness). | Too exhausting if applied to trivial details; reserve criterion streaks (`≥2–3` independent correct spaced checks) for critical objectives. | `OF-1` — **`Implement P1/P2`** |
| **Interleaved Retrieval** | Mixing *confusable* categories rather than blocking one concept (`Brunmair & Richter 2019`: $g=0.42$ overall, $g=0.67$ visual discrimination, $g=-0.39$ unrelated word lists). `E1` | Distinguishing percutaneous vs mucosal vs damaged skin; visible-blood vs excluded fluids; AT filing vs clinical consultation. | Hurts acquisition when mixing unrelated atomic facts or on complete novices prior to basic schema induction. | `OF-1` — **`Implement P1`** (contrastive review decks only) |
| **Cumulative Retrieval** | Assessments combining previously learned module rules alongside newly added rules. `E1` | End-to-end exposure chain (Prevention → Exposure → First Aid → Orientation → Follow-Up). | Increases session duration if unbounded; bound to 4–6 adaptive items sampling decayed prerequisite nodes. | `OF-1` — **`Implement P1`** |
| **Flashcard-Based Learning** | Rapid paired prompt-response retrieval with self-rated recall difficulty (Anki/Osmosis pattern). `E1` | FR ↔ AR technical vocabulary (`AES`, `percutanée`, `garrot`, `sérologie`), fluid rules, role definitions. | Encourages rote fragmentation without case reasoning if used alone (`Spiro CFT`). Restrict to vocabulary & atomic factual anchors, never scenarios. | `OF-1` — **`Implement P2`** (dedicated terminology/concept card drill mode) |
| **Question-Based Retrieval & Elaborative Retrieval** | Answering *"why/how/which condition"* MCQs or short-prompts rather than raw definition matching (`Dunlosky 2013`). `E1` | Conditionality rules (`DSSB p.35`: saliva excluded *only if* no visible blood). | Shallow distractors allow test-wiseness guessing without retrieval. | `OF-1` — **`Implement P0/P1`** |
| **Delayed Recall** | Testing retrieval *after* intervening time/distractor gap (end-of-module or days later) vs immediate check right after reading. `E1` | Distinguishing working-memory echo from genuine encoding. | Single-session web/mobile tools often fake "mastery" on immediate retrieval alone. Must separate *Immediate Check* from *Delayed Verification* (`Deliverable 8`). | `OF-1` — **`Implement P1`** |
| **Retrieval with Feedback** | Combining retrieval attempt with explanatory rationale (`Rowland 2014`: $g=0.73$; `Van der Kleij 2015`). `E1` | All objective checks. | Bare "Right/Wrong" badges (`KR`) yield dramatically smaller transfer gains (`Van der Kleij 2015`). | `OF-1` — **`Implement P0`** (live `FeedbackDetails` + distractor expansion) |
| **Confidence-Based Retrieval** | Rating certainty (`Low / Moderate / High` or `Unsure / Sure`) before answer reveal (`Metcalfe 2017` hypercorrection). `E2` | Detecting dangerous *high-confidence misconceptions* (e.g., "100% sure squeezing wound washes HIV out"). | Risk of feeling tested/judged if framed punitively; add only as lightweight 1-tap optional/contextual metacognitive toggle. | `OF-1` — **`Implement P2`** |

---

## Family B: Understanding and Conceptual Learning

*Objective: Move learners beyond memorizing Guide phrasing to integrated mental models transferable across clinical wards.*

| Method | Mechanism & Evidence | Best-Fit Healthcare Knowledge | Failure Modes & Guardrails | Offline & Disposition |
|---|---|---|---|---|
| **Conceptual & Deep Learning** | Connecting causes, risks, boundaries, and underlying transmission/anatomical biology. `E1` | Why intact skin protects while micro-lesions or mucosae allow viral entry; why recapping causes rebound injury. | Unsupported causal rationales (e.g., claiming *why* Guide p.13 forbids tourniquet without verified clinical source—flagged in `A17`). Only teach clinically cited mechanisms! | `OF-1` — **`Implement P0/P1`** |
| **Elaborative Interrogation** | Prompting *"Why does this rule/boundary make sense here?"* (`Dunlosky 2013`: Moderate Utility). `E2` | Rationale behind standard precautions choices and reporting privacy vs employer disclosure (`Code du travail`). | Fails when learner lacks foundational biology schema; scaffold with selectable structured rationales offline. | `OF-1` — **`Implement P1`** |
| **Generative Learning** | Transforming material by reorganizing, classifying, or constructing predictions before seeing synthesis. `E1` | Sorting borderline scenarios into care/orientation vs administrative documentation. | High extraneous effort if poorly scoped on small phone screens. Use tactile categorization/prediction tasks, not essays. | `OF-1` — **`Implement P1`** |
| **Self-Explanation** | Generating or selecting explanations of how worked steps follow principles (`Bisra et al. 2018`, $k=64$ reports, $g=0.55$; `Renkl 2014`). `E1` | Stepwise first-aid sequencing (cutaneous vs mucosal), fluid eligibility reasoning. | Open free-text prompts often get skipped or draw one-word replies on mobile; **Menu-based / Step-Reason selection** captures equivalent cognitive processing offline reliably. | `OF-1` — **`Implement P1`** |
| **Teach-Back Methodology (Educational)** | Nurse explains an AES boundary/concept in clear everyday patient/peer-accessible FR/AR, checking jargon omission. `E2` (clinical communication literature) | Preparing nurses to explain AES reporting or mucosal rinse precautions calmly to nursing students or newly exposed peers in bilingual FR/AR contexts. | Do NOT confuse educational nurse-to-peer teach-back with clinical patient-discharge teaching tools outside SANAD scope. Deliver offline via structured *"Choose clearest jargon-free explanation"* + private self-checklist. | `OF-1` — **`Implement P2`** |
| **Conceptual Comparison & Contrastive Learning** | Side-by-side alignment of minimally contrasting cases (`Brunmair & Richter 2019`; `Sinha & Kapur 2021`). `E1` | Cutaneous vs Mucosal vs Intact skin; SANAD Option A record vs Official HR/CNAM declaration; Blood-stained vs non-hematic saliva. | Unstructured side-by-side tables break RTL/mobile wrapping unless stacked crisply per comparison dimension (`AcademyLessonReaderScreen` `comparison` kind already exists!). | `OF-1` — **`Implement P0/P1`** |
| **Analogical Learning** | Mapping an unfamiliar immunological/structural relationship onto a familiar clinical concept. `E2` | Viral follow-up seroconversion window vs negative early baseline; exposure risk vs disease diagnosis separation. | Weak analogies mislead (e.g., over-simplifying anti-HBs protective titers). Require strict clinical reviewer vetting. | `OF-1` — **`Implement P2`** |
| **Concept Mapping & Knowledge Graph Exploration** | Explicit node-link diagram showing relationships across causes, routes, protections, and clinical actors (`AMBOSS` model; `Spiro CFT`). `E2` | Whole-system AES map connecting Module 1–5 concepts and role boundaries (Nurse vs Referent Physician vs Médecin du Travail vs HR). | Spiderweb graphs become unreadable on 5–6" screens in Arabic RTL; keep graphs compact (≤6–8 interactive focal nodes per layer, zoom/tap-inspect). | `OF-1` — **`Implement P2`** |
| **Structured Note Reconstruction** | Reassembling an incomplete clinical summary or care-pathway card with missing key clauses. `E2` | Reconstructing factual AES incident documentation fields (what belongs vs what PII/MRN is forbidden!). | Must avoid feeling like a clerical fill-in test; tie directly to real `nurse_incidents` privacy safety. | `OF-1` — **`Implement P1`** |
| **Feynman-Style Explanation** | Writing/articulating a principle without jargon for a junior nurse trainee. `E3` | Private understanding check (`constructed_recall` extension). | High typing burden on shift; keep optional micro-prompts (`max 1–2 sentences`). | `OF-1` — **`Implement P2`** (optional prompt in `constructed_recall`) |
| **Examples and Counterexamples** | Pairing prototypical positive cases with deceptive edge/non-examples (`Sweller` + `CFT`). `E1` | "Is urine without blood a PEP-priority fluid?" vs "Urine visibly mixed with macroscopic hematuria after catheter mishap." | Counterexamples without explicit rule contrast cause confusion. Always surface rule takeaway post-selection. | `OF-1` — **`Implement P0/P1`** |

---

## Family C: Problem-Solving and Clinical Educational Reasoning

*Mandatory Boundary: SANAD cultivates **educational reasoning (`Knows How`)** — situational awareness, role boundaries, factual data gathering, and identifying contraindicated steps. **SANAD MUST NEVER become a Clinical Decision Support System (CDSS)**, PEP calculator, or diagnostic engine.*

| Method | Mechanism & Evidence | Best-Fit Healthcare Knowledge | Failure Modes & Guardrails | Offline & Disposition |
|---|---|---|---|---|
| **Case-Based Learning (CBL)** | Authentic short clinical vignettes triggering structured inquiry and decision justification (`Thistlethwaite et al. 2012` *Med Teach* BEME 23). `E2` | Shift-realistic AES incidents (re-capping in ICU, splash during suctioning, torn glove in dialysis). | Overly long narrative text spikes cognitive load; cap vignettes at 3–5 concise sentences with clear factual cues (`fictionalCase: true`). | `OF-1` — **`Implement P1`** |
| **Problem-Based Learning (PBL)** | Unstructured open inquiry driven by team hypothesis investigation. `E2` | Exploring systemic root causes of recurrent needle-stick incidents in a ward (`Tlili 2022` safety culture). | Classic multi-day PBL requires group facilitation and library search—incompatible with 5-minute solo offline mobile micro-sessions; reserve facilitator guides (`OF-2`) only. | `OF-2` — **`Defer / P3 Facilitator Kit`** |
| **Progressive Disclosure Cases** | Revealing vignette facts sequentially (Exposure → Initial state → Contraindicated bystander advice → Role escalation) where each step requires an intermediate judgment (`Cook 2010` virtual patients $ES=0.80$). `E1` | Multi-step AES aftermath orientation & psychological calm under time stress. | Must prevent premature forward leakage; lock forward clues until step prediction is submitted (`ScenarioBranchActivityRenderer` + progressive card stepper). | `OF-1` — **`Implement P1/P2`** |
| **Branching Scenarios** | Consequential multi-node DAGs (`ScenarioNode`) where choices alter downstream situations (`Cook 2010` virtual patients; `Sim et al. 2022`). `E1` | Navigating pressure from a busy ward supervisor not to interrupt work after a deep needle-stick; managing wrong peer advice ("bleed it"). | **Current live defect:** `ScenarioBranchActivityRenderer` marks all completions `'ungraded'` and records zero objective evidence (`AcademyLessonReaderScreen.tsx:235`). Add safety-critical decision telemetry cleanly! | `OF-1` — **`Implement P0/P1`** (upgrade existing renderer + add debrief diagnostics) |
| **Decision-Tree Exercises** | Navigating visual binary/multi-way classification paths (Route? Skin intact? Visible blood? Role boundary?) without calculating patient therapy. `E2` | Teaching *why* cutaneous vs mucosal exposure triggers separate urgent first-aid rules and physician referral workflows. | High danger of users mistaking an educational tree for a live diagnostic triage tool! Display persistent `Educational Concept Tree — Not for live medical triage` disclaimer + fictional framing. | `OF-1` — **`Implement P1`** |
| **Error Analysis & Critiquing Flawed Reasoning** | Diagnosing *why* a depicted nurse's documented action or bystander remark violated protocol (`Metcalfe 2017`; `Room of Errors` `Lee 2023`). `E2` | Spotting flaws: e.g., nurse wrote patient name in incident notes, put alcohol near eye splash, assumed negative J0 test means finished follow-up. | Must target *real documented misconceptions* (`Belgacem`, `Kacem`, `Baraketi`), never absurd strawmen. | `OF-1` — **`Implement P1`** |
| **Hypothesis Generation & Inquiry Learning** | Asking learners *what additional factual context* is needed before documentation/physician assessment (`Guide §7.3` source/exposure facts). `E2` | Distinguishing actionable exposure facts (device type, hollow-bore vs solid, visible blood) from irrelevant rumors or forbidden patient IDs. | Open diagnostic hypothesis testing risks crossing into clinical PEP/transmission estimation; constrain strictly to **factual circumstance elicitation**. | `OF-1` — **`Implement P2`** |
| **Evidence Interpretation (Guideline Literacy)** | Reading an excerpt from National AES Guide / Law 2004-63 / summary graph and identifying what it *does* vs *does not* authorize. `E2` | Knowing `Law 2004-63 Art. 23` mandates confidentiality without replacing HR AT forms; understanding guide scope boundaries. | Dense legal/guideline prose overwhelms nurses; excerpt only 2–4 highlighted lines (`Signaling Principle`). | `OF-1` — **`Implement P1`** |
| **Complex Case & Reflective Reasoning** | Multi-factor vignettes balancing time urgency, confidentiality stigma, equipment availability, and communication with referent physician. `E2` | Addressing `Baraketi (2026)` follow-up discontinuation factors (fear, schedule, stigma, role confusion). | Must avoid preaching or blaming nurses; explore systemic facilitators realistically. | `OF-1` — **`Implement P2`** |
| **Diagnostic Reasoning Engine / Autonomous PEP Calculator** | Algorithmic risk scoring (`HIV/HBV/HCV serostatus + viral load + needle gauge` → recommend ARV regimen). | Excluded clinical decision support. | **Violates frozen product scope, clinical liability, Tunisian Medical Ethics `Décret 93-1155`, and Option A.** | **`Reject Permanently`** |

---

## Family D: Experiential and Simulation-Based Learning

*Evidence anchor: **Cook et al. (2011)** JAMA ($k=609$): simulation knowledge $ES=1.20$, skills $1.15$, behaviors $1.01$; **Sim et al. (2022)**: non-immersive 2D virtual clinical scenarios + structured debrief boost nursing clinical reasoning; **Lee et al. (2023)**: brief low-fidelity Room-of-Horrors simulations elevate safety vigilance.*

| Method | Mechanism & Evidence | Best-Fit Healthcare Knowledge | Offline & Hardware Feasibility | Disposition |
|---|---|---|---|---|
| **Lightweight 2D Interactive Vignette Simulations** | Pure TypeScript/RN state machines (`ScenarioNode`, timelines, SVG ward scenes, progressive cues) + debriefing. `E1` | Post-exposure reaction sequencing, ward safety scans, calm triage communication. | `OF-1` — Zero Unity/WebGL/3D/network; <100 KB per pack; runs smoothly on entry Android phones. | **`Implement P1/P2`** (evolve existing `scenario_branch`) |
| **"Room of Errors" / Visual Hazard-Hunt Simulation** | Inspecting a structured SVG illustration or schematic list of a nursing station/sharps tray to tap hazards (overfilled bin, uncapped needle, exposed eye-wash blocked). `E2` | Module 5 sharps & workspace ergonomics; standard precautions readiness; immediate-response kit inspection. | `OF-1` — Built via `react-native-svg` (`15.12.1` already installed!) + accessible button list fallback for TalkBack screen-reader parity! | **`Implement P2`** (strictly dual-mode: visual SVG + accessible item list!) |
| **Safe Failure & Recovery Simulation** | Making a common mistake in a safe simulation (e.g., wrong first-aid gesture), seeing realistic risk consequences without shame, and executing a recovery pivot. `E1`/`E2` | Recovering if wrong advice is offered by a peer; recognizing why delaying medical orientation compromises PEP windows (once clinically approved). | `OF-1` — Zero punitive point loss; non-judgmental informative consequence cards. | **`Implement P1`** |
| **Event-Sequence Reconstruction** | Reassembling scrambled timestamps/care actions along an exposure timeline (`AesEventTimeline` reuse!). `E2` | Separating exposure → immediate local care → medical consultation → confidential record → clinician follow-up milestones. | `OF-1` — Works via existing `OrderingActivityRenderer` + enhanced timeline visualization (`AesEventTimeline`). | **`Implement P1`** |
| **Simulation Debriefing (Structured)** | Guided 3-stage post-scenario reflection (*Reaction/What happened → Analysis/Why rule applies → Takeaway/Transfer*) modeled on DML/PEARLS (`Lee 2023`; nursing debrief reviews). `E1` | Converting every scenario completion from `'ungraded'` click-through into deep consolidated transfer! | `OF-1` — Adds rich structured debrief + 1 diagnostic consolidation question right after terminal scenario node. | **`Implement P1`** |
| **Tabletop Exercises & Role-Based Ward Simulation** | Structured facilitation prompts enabling 2–5 student nurses or a ward team to step through an AES event offline using SANAD prompts + debrief cards. `E2` | Interprofessional collaboration (`Module 5`: nurse + ward *surveillant* + referent physician + *médecin du travail* boundaries). | `OF-2` — Zero network/backend; delivered as optional printable/on-screen Facilitator Discussion Cards. | **`Implement P3`** (optional educator toolkit) |
| **3D / VR / Mannequin / Haptic Psychomotor Simulators** | Headsets, Unity/WebGL physics, physical cannulation models. | Physical dexterity (`Shows How`). | `OF-4` — Fails APK size, hardware cost, offline battery/GPU limits, and SANAD dependency freeze (zero Unity/WebGL). | **`Reject`** |

---

## Family E: Visual and Multimedia Learning

*Evidence anchor: **Paivio (1986)** Dual Coding + **Mayer (2020, 3rd ed.)** Coherence, Signaling, Spatial & Temporal Contiguity, Segmenting + **Kalyuga (2007)** Redundancy. Live SANAD shows `imageUnavailable` placeholder at [AcademyLessonReaderScreen.tsx:326-344](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx#L326-L344).*

| Method | Mechanism & Evidence | Best-Fit Healthcare Knowledge | Cognitive Load, A11y & Offline Guardrails | Disposition |
|---|---|---|---|---|
| **Compact Static SVG Diagrams & Schemas** | Crisp resolution-independent vector diagrams (`react-native-svg`) with **in-diagram bilingual callouts** (Spatial Contiguity). `E1` | Cutaneous vs mucosal anatomy boundaries, sharps-container fill-line threshold, AES 4-pillar ecosystem map. | `OF-1` — Tiny (<10 KB each), zero blurry raster bloat, respects dark/light tokens (`aesColors.ts`), MUST carry localized `accessibilityLabel` + structured text summary for TalkBack + mirrored layout review for RTL! | **`Implement P1`** (replace `'imageUnavailable'`!) |
| **Interactive Step-by-Step Diagrams / Annotated Maps** | Tappable vector zones revealing layered explanations (`Signaling` + `Segmenting`). `E2` | Inspecting each element of standard precautions or exposure workstation (`no-touch` tray, container <¾ full, gloves). | `OF-1` — Zero hover dependence; every interactive zone MUST map to ≥48dp touch targets or stacked accessible chips (`ActivityChoice` pattern). | **`Implement P2`** |
| **Process Flowcharts & Decision Maps** | Visual directional sequences & conditional forks. `E1` | Separating medical consultation circuit (`Médecin référent` / `Médecin du Travail`) from HR administrative declaration (`AT/MP`). | `OF-1` — Check RTL directional flow in Arabic (right-to-left vs universally labeled numbered steps `1→2→3` with localized text). | **`Implement P1`** |
| **Visual Timelines (`AesEventTimeline`)** | Chronological spacing of urgent vs follow-up milestones (reusing [AesEventTimeline.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesEventTimeline.tsx)!). `E2` | Post-exposure orientation cadence (`<4h` urgency boundary, physician-determined `J0/M1.5/M3` concept—once clinically cleared!). | `OF-1` — Already RTL-tested in codebase with `writingDirection: 'ltr'` numeric protection. Zero raw dates asserted without `pending_physician_approval` clearance. | **`Implement P1`** |
| **Visual Comparison Pairs (Correct vs Unsafe)** | Side-by-side schematic comparison (e.g., Safe one-hand disposal vs dangerous two-handed recapping). `E1` | Sharps handling, intact vs damaged skin barrier, proper vs improper eye splash setup. | `OF-1` — Dual coding strengthens visual discrimination ($g=0.67$ paired with interleaving); mark unsafe panel explicitly with symbol + text (never color-only for colorblind accessibility). | **`Implement P1/P2`** |
| **Micro-Animations (Motion-Gated)** | Subtle Reanimated step transitions (`CircleProgress`, `ProgressIndicator`, directional rinse flow). `E3` | Showing directional flow concepts cleanly when helpful for understanding. | `OF-1` — Mandatory `useReducedMotion()` static fallback on all animated SVGs (fixing current codebase `BreathingAnimation` deficit pattern!). | **`Implement P2`** (strictly `useReducedMotion`-gated) |
| **Illustrated Micro-Case Comics / Storyboards** | 3–4 static crisp illustrated frames depicting ward dilemma. `E2` | Navigating peer stigma, asking supervisor to step out after exposure (`Tlili` safety culture). | `OF-1` — Must avoid stereotypes/decorative bloat (`Mayer Coherence`); every panel serves a narrative decision cue. | **`Implement P3`** |
| **Heavy Video / Streamed Lectures / Audio-Only Narration** | Large MP4s or un-captioned podcasts. | Lecture replacement. | `OF-4` / Rejected in `RESEARCH_TO_PRODUCT`: massive APK bloat (offline bundle ceiling), useless in quiet hospital shifts without headphones, excludes deaf/hard-of-hearing users unless fully subtitled. Offline optional `TTS` accessibility belongs to OS TalkBack, not bundled audio narration. | **`Reject Video/Audio Bundles`** |
| **Decorative Icons / Stock Photos** | Filler imagery with zero explanatory structure. `E4` (harmful!) | None. | **Violates Mayer Coherence Principle**: increases extraneous load and clutter on busy clinical devices. | **`Reject`** |

---

## Family F: Practice and Skill-Development Learning

*Core boundary: Cognitive/procedural sequence rehearsal builds readiness (`Knows` / `Knows How`), **never** establishing psychomotor nursing proficiency (`Shows How`/`Does`).*

| Method | Mechanism & Evidence | Best-Fit Healthcare Knowledge | Guardrails & SANAD Mechanism | Disposition |
|---|---|---|---|---|
| **Worked Examples (Full)** | Complete expert demonstration of problem decomposition + solution (`Renkl 2014`; `Sweller`). `E1` | How to interpret an AES incident scenario, separate facts from rumors, and select non-clinical orientation steps. | Already drafted in `v1.1.0`–`v1.3.1` (`lesson-active-retrieval-v1-3` worked example) — retain for novices, permit diagnostic bypass for experienced staff (`Kalyuga 2007` expertise reversal). | `OF-1` — **`Implement P0`** |
| **Faded Worked Examples & Partial Completion** | Progressively removing final/middle reasoning steps across sequential items (`Renkl 2014`). `E1` | Transitioning from guided classification of exposure routes/fluids to independent scenario judgment. | Pair each omitted step with structured rationale prompt ("Which principle dictates the next missing step?"). | `OF-1` — **`Implement P1/P2`** |
| **Deliberate Practice (Focused Weakness Drills)** | Short high-effort repetitions targeting *specifically diagnosed weak sub-skills* with immediate correction. `E1` | Repeated targeted contrastive drills on misclassified body fluids or misunderstood role boundaries. | Must feel supportive, never punitive grinding. Limit sets to 3–5 focused items per drill. | `OF-1` — **`Implement P1`** |
| **Skill Decomposition & Stepwise Reconstruction** | Breaking complex responses (exposure triage + orientation + factual capture) into atomic sub-steps, then reassembling (`OrderingActivityRenderer`). `E1` | Immediate response prioritization; safe workstation setup checklist; reporting separation steps. | **Fix live bug:** [OrderingActivityRenderer.tsx:21](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/OrderingActivityRenderer.tsx#L21) must shuffle deterministically (not render in pre-solved canonical index order!) and support multi-category ordering when appropriate. | `OF-1` — **`Implement P0/P1`** |
| **Progressive Difficulty & Scaffolding** | Sequencing `Remember → Understand → Discrimination → Apply → Analyze/Scenario Transfer`, withdrawing hints across levels. `E1` | All Modules 1–5 lessons (currently **zero** `analyze`/`evaluate` objectives exist in `modules.ts`!). | Respect `Kalyuga (2007)`: experienced RNs shouldn't be blocked behind Level-1 definitions if they pass a rapid diagnostic check. | `OF-1` — **`Implement P1`** |
| **Mixed / Varied Practice** | Varying clinical settings (ICU, emergency, primary care clinic, pediatric unit, night shift) across practice items (`Spiro CFT`; `Brunmair & Richter`). `E1` | Preventing ward-specific rigidity in standard precautions & consultation readiness. | Keep core safety boundary identical while shifting contextual distractors (`Barnett & Ceci 2002`). | `OF-1` — **`Implement P1`** |
| **Mastery-Oriented Repeated Practice** | Allowing unlimited safe retries *plus* requiring fresh variant re-verification on a subsequent session (`Cook 2013`; `Rawson & Dunlosky 2011`). `E1` | Safety-critical non-negotiable concepts. | Retrying the identical memorized MCQ option 5 seconds later proves **short-term recall of position, NOT concept mastery**. Always label retry-resolved separately and re-test via an isomorphic variant! | `OF-1` — **`Implement P1`** |

---

## Family G: Collaborative and Social Learning (Offline Feasibility Classification)

*Evidence anchor: Peer-assisted & cooperative learning yield solid effects (**Choi et al. 2021** nursing affective $ES=0.50$, cognitive/psychomotor $0.27$; **Brierley et al. / Bristol 2022** *Med Educ* $SMD=0.52$; **Li et al. 2025** 81 RCTs). However, SANAD is **offline-first with zero backend**. Do NOT add servers just for chat rooms!*

| Tier & Method | Educational Value | Technical Architecture & Constraints | SANAD Disposition |
|---|---|---|---|
| **Tier 1 (Entirely Single-Device, Zero Sync):** Perspective-taking cases, peer-dialogue critique ("Two nurses disagree in the breakroom — whose argument holds?"), role-shift simulation (nurse ↔ *médecin référent* ↔ *surveillant*), peer-explanation *Teach-Back* rubric. | Captures conceptual conflict, argumentation evaluation, and empathetic communication framing safely offline (`E2`). | Runs inside existing `scenario_branch` and `mcq`/contrast cards. Zero personal data or networking. | **`Implement P1`** |
| **Tier 2 (Optional Zero-Backend Local Human Interaction):** 5-minute *Ward Huddle Cards* / *Reciprocal Teaching Pair-Share Prompts* ("Discuss with a colleague on break using this 3-question script, then log reflection privately or on paper facilitator checklist"). | Enables authentic in-service near-peer mentorship and `Tlili (2022)` ward safety culture dialogue without servers (`E1`/`E2`). | Pure static prompt cards optional to open; zero telemetry/identity saved; preserves Option A privacy completely. | **`Implement P2/P3`** (Optional Educator/Huddle Pack) |
| **Tier 3 (Optional Local P2P / Exported Classroom Mode):** QR-code quiz sharing, Bluetooth/Wi-Fi Direct shared room leaderboard or teacher export. | Moderate utility in ISSI classroom settings. | Introduces Android runtime permissions (`BLUETOOTH`, `NEARBY_WIFI_DEVICES`), cross-device state bugs, PFE data leak vectors, and leaderboard competition risks. | **`Defer / Out of Scope`** (unnecessary complexity vs Tier 2 tabletop) |
| **Tier 4 (Requires External Infrastructure):** Live discussion forums, asynchronous peer grading servers, cohort chat rooms, mentor matching clouds. | Strong social connection if moderated, toxic/misinformation risk if unmoderated clinically! | Requires `@supabase/supabase-js` backend activation, Tunisian Law `2004-63` Art. 50–52 / INPDP authorization, medical content moderation, continuous hosting budget. | **`Defer Post-PFE / Reject for Offline Core`** |

---

## Family H: Reflective and Metacognitive Learning

*Evidence anchor: Nursing metacognitive accuracy and confidence calibration prevent premature clinical assumptions; structured self-regulation improves learning efficiency (`Metcalfe 2017`; `Bisra et al. 2018`; simulation debriefing reviews).*

| Method | Mechanism & Evidence | Best-Fit Healthcare Knowledge | Guardrails & Implementation | Disposition |
|---|---|---|---|---|
| **Confidence Calibration Prompts (Pre/Post Answer)** | Asking *"How sure are you?"* (`Unsure / Fairly sure / Very sure`) paired with 2×2 **Calibration Quadrant Feedback** (Well-Calibrated Know / Lucky Guess / Uncalibrated Blind Spot [Hypercorrection target] / Under-confident). `E2` | Eliminating dangerous false certainty on prohibited gestures, excluded fluids, and reporting timelines (`Metcalfe 2017`). | Keep concise (1 quick optional tap inside selected activities, never bloating every trivial question); frame misses gently as valuable insight ("Spot caught safely here!"). | `OF-1` — **`Implement P2`** |
| **Reflective Prompts (`reflection_prompt`)** | Structured self-check pausing before/after scenario or topic (`AcademyContentSection` kind already exists in `types.ts`!). `E2` | Examining local ward pressures, fear of blame, why follow-up stops (`Baraketi 2026`). | Never store identifiable sensitive personal reflections in persistent DB (`Law 2004-63` Art. 14/63 risk); keep purely ephemeral like `constructed_recall`. | `OF-1` — **`Implement P1`** (expand across modules) |
| **Error Reflection & Knowledge-Gap Dashboard** | Visually organizing *"What looks solid now vs What tripped me up vs What needs revisiting"* by objective/category (`CircleProgress` + plain status badges). `E2` | Self-directed continuing nursing development across M1–M5. | **Strictly honest labels:** use `"Not checked yet"`, `"Practiced"`, `"Needs another look"`, `"Verified recently"` — NEVER claim `"100% Competent"`! | `OF-1` — **`Implement P1`** |
| **Self-Regulated Learning (SRL) Micro-Cycle & Goal Setting** | Optional learner intention setting ("Pick today's focus: 3-min quick check / 10-min module / weak-spot tune-up") + strategy hint selector (`Zimmerman` forethought-performance-reflection). `E2` | Busy nurses choosing fitting session budgets between shifts or during ISSI study blocks. | Zero daily obligation or streak punishment if a chosen goal slips! | `OF-1` — **`Implement P2`** |
| **Ephemeral Scratchpad / Clinical Learning Journal** | Private zero-save thinking box (`constructed_recall` clears on blur/background). `E2` | Formulating questions to ask an OH supervisor or instructor privately. | Must guarantee zero background screenshot capture or persistent AES-incident cross-leakage. | `OF-1` — **`Implement P1`** |

---

## Family I: Adaptive and Personalized Learning (Evaluated for Offline Explainability)

*Detailed mathematical & policy architecture appears in Deliverable 6.*

| Method | Scientific Grounding | Computational & Small-Sample Reality Offline | Explainability & Determinism | SANAD Disposition |
|---|---|---|---|---|
| **Rule-Based & Prerequisite-Aware Routing** | Strong practical foundation (`Spiro`; `Khan Academy`; `AMBOSS`). | `O(1)` TypeScript graph lookup; works on 1st attempt with zero historical dataset. | **100% deterministic & transparent** ("Recommended next: Route Distinction before Cutaneous Wash"). | `OF-1` — **`Implement P0/P1`** |
| **Error-Responsive Micro-Remediation** | High effect (`Shute 2008`; `Van der Kleij 2015`; `Duolingo`/Qbank error loops). | Deterministic error-tag mapping (`err_blood_visible_rule`, `err_mucosal_wash`). | **100% explainable**: learner sees exact rule that triggered follow-up contrast item. | `OF-1` — **`Implement P1`** |
| **Diagnostic Pre-Check (Expertise Reversal Mitigation)** | Grounded in `Kalyuga (2007)` expertise reversal & `Cook (2013)` mastery skip. | 3–5 item quick check unlocks compressed "Key Boundaries Summary" mode for experienced nurses while routing gaps directly. | Completely transparent; never hides safety-critical warnings or mandatory clinical disclaimers. | `OF-1` — **`Implement P2`** |
| **Performance Factors Analysis (PFA) / Elo / Bayesian Beta-Binomial** | Grounded psychometric tracking (`Cen et al. 2006`). | Runs in microseconds in pure TS; handles small cohorts cleanly without training data via informed priors (`Beta(α, β)`). | High: weights on successes vs failures + difficulty modifier directly inspectable. | `OF-1` — **`Implement P2`** |
| **Deterministic Expanding Spaced Schedule (`[1, 3, 7, 21]`) + FSRS-lite (DSR)** | `Cepeda 2006`; `Rawson & Dunlosky 2011`; `Ye et al.` (`srs-benchmark` ~20–30% gain). | Pure TS algebraic update (`Stability`, `Difficulty`, `Retrievability`) with zero backend ML needed if parameters use calibrated fixed FSRS clinical priors; requires opt-in persistence across days. | High when surfacing human-readable `"Retention estimated to fade — quick check due"` instead of black-box scores. | `OF-1` — **`Implement P1` (Enhanced Rules) / `P2` (Opt-in DSR)** |
| **Bayesian Knowledge Tracing (BKT)** | `Corbett & Anderson (1995)` HMM. | Unstable/degenerate parameters ($P(T)$, $P(G)$, $P(S)$) on small corpora without large calibration datasets; overkill for 15–40 concepts. | Moderate, prone to non-identifiability confusion. | **`Defer / Outrank by PFA+Beta`** |
| **2PL/3PL Item Response Theory (CAT)** | High-stakes psychometric calibration. | Requires pre-calibrated item banks on hundreds of participants (`N≥200–500`) to estimate `a/b/c` parameters stably—unavailable before PFE scale! | Good in testing, excessive for low-stakes learning; use **1PL/Rasch item analytics offline post-PFE** to audit test health instead. | **`P3` (Post-PFE Calibration)** |
| **Deep Knowledge Tracing / Neural Nets / LLM Tutors** | High data requirement, opaque embeddings. | Impossible/harmful offline (APK size, battery, non-determinism, clinical hallucination liability, privacy rules). | Zero clinical auditability. | **`Reject`** |

---

## Family J: Game-Based and Motivational Learning (Non-Punitive Compliance)

*Frozen rules obeyed strictly: **NO XP/points, NO levels, NO streaks/missed-day penalties, NO countdown timers in quizzes, NO leaderboards/competition, NO certification badges.** Grounded in Self-Determination Theory (Autonomy, Competence, Relatedness), **Gentry et al. (2019)**, **Sailer & Homner (2020)** ($g=0.49$ cognitive / $0.36$ motivational), **Almeida et al. (2023)**, **Rodrigues et al. (2022)**.*

| Non-Violating Engaging Mechanism | Psychological Basis | Healthcare Educational Application | Safeguard Against Forbidden Mechanics | Disposition |
|---|---|---|---|---|
| **Coherent Problem Missions (Clinical Quest Framing)** | Intrinsic purpose & relatedness (`SDT`). | Existing [missions.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/missions.ts) evolved into *Shift Readiness Checkpoints* ("Prepare for First-Hour AES Orientation"). | Zero points, zero locks (`AcademyMissionsScreen`), non-completion carries zero penalty. | `OF-1` — **`Implement P1`** |
| **Interactive Case Mystery / Hazard Hunt ("Ward Detective")** | Curiosity & agency (`Malone & Lepper`; `Lee 2023` Room of Errors). | Uncovering 5 hidden biosafety risks on a ward tray or reconstructing what went wrong in an anonymous case report. | Untimed! Focus is careful observation and safety insight, never speed racing. | `OF-1` — **`Implement P2`** |
| **Safe Failure Narrative Choice ("What Happens Next?")** | Competence via consequential discovery (`Sim 2022`). | Multi-step shift narrative showing how reporting hesitation or friend-to-friend bad advice unfolds, with safe recovery branch. | Neutral tone; zero health bars, hearts, or "You failed / patient harmed!" guilt framing. | `OF-1` — **`Implement P1`** |
| **Non-Comparative Mastery & Retention Maps** | Perceived competence & self-efficacy (`SDT`; `Bandura`). | Visual topic constellation (`CircleProgress` + `4` honest stages) showing factual coverage + long-term stability cleanly. | Strictly personal/session-local, zero global averages or rankings. | `OF-1` — **`Implement P1`** |
| **XP, Streaks, Hearts, Countdown Quizzes, Badges, Leaderboards** | Extrinsic reward/punishment (`Almeida 2023`; `Rodrigues 2022` decay). | None—harmful under clinical fatigue and P0 freezes. | Permanently barred from Academy UI and schemas (`A24`). | **`Reject Permanently`** |

---

## Family K: Professional Language & Bilingual Terminology Acquisition (Tunisian Context)

*Grounded in Tunisia diglossia/bilingual medical education research (French instruction/records vs Arabic MSA clinical governance vs spoken *Darja* bedside communication) + [Clinical Validation Register](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md).*

| Method | Mechanism | Application in SANAD | Disposition |
|---|---|---|---|
| **Dual-Register Term Bridges (FR ↔ AR ↔ Lay/Bedside Gloss)** | Reduces translation extraneous load by anchoring clinical French terms directly to vetted Arabic equivalents + context examples (`normalizeAcademySearchText` + `Glossary`). | Populating `glossaryTerms` in [modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) (currently `[]`!) with verified FR/AR/EN clinical + administrative distinctions (*peau lésée*, *garrot*, *déclaration* vs *compte rendu*). | `OF-1` — **`Implement P1`** |
| **False-Friend / Semantic-Trap Discrimination** | Exposes dangerous bilingual mistranslations explicitly (e.g., `"هذه المتابعة"` vs `"هذا التمييز"`, `"sérologie"`, `"percutanée"` bugs). | Targeted terminology discrimination activities post-bilingual review sign-off. | `OF-1` — **`Implement P1`** |
| **Contextualized Inline Term Peek (AMBOSS-Style Drawer)** | Tap underlined/badge glossary term inside a scenario or feedback sheet to peek at its FR/AR/EN definition *without leaving activity state*! | Eliminates page-switching extraneous load while studying in Arabic or French. | `OF-1` — **`Implement P2`** |

---

## Family L: Additional High-Leverage Learning Frameworks

| Method / Theory | Citation & Core Insight | How SANAD Operationalizes It | Disposition |
|---|---|---|---|
| **Productive Failure (`PS-I`)** | **Sinha & Kapur (2021)** *Rev Educ Res*: grappling with a novel problem *before* explicit instruction beats *I-PS* for conceptual transfer when mental models are surfaced and contrasted. | Present a realistic borderline AES dilemma first (let learner generate/pick intuition privately), then contrast flawed intuitions against the Guide rule before consolidation. | `OF-1` — **`Implement P1/P2`** |
| **Refutational Texts & Conceptual Change** | Explicit schema: *"Common belief X → Why X fails clinically/legally → Verified rule Y"* (cognitive psychology misconception repair). | Direct treatment of `faire saigner` (wound bleeding myth), squeezing myths (within clinical review boundaries), and *"reporting = blame/punishment"* stigma (`Tlili 2022`). | `OF-1` — **`Implement P1`** |
| **Cognitive Flexibility Criss-Crossing** | **Spiro et al.**: revisiting identical core AES principles across diverse shifts, wards, devices, and stressors. | Multi-tag objective linking across Scenarios + Case Variations + Concept Maps. | `OF-1` — **`Implement P2`** |
| **Desirable Difficulties** | **Bjork & Bjork**: introducing bounded spacing, interleaving, and generation difficulty boosts long-term transfer even when short-term perceived fluency drops. | Warn learners transparently in onboarding why spacing & recall feel harder than rereading yet retain better (`lesson-active-retrieval` principle expanded). | `OF-1` — **`Implement P1`** |
| **Micro-Learning Ergonomics** | Cognitive load segmenting (`Mayer 2020`) tuned for 3–6 minute shift breaks. | Lesson card budget caps + explicit `estimatedMinutes` + seamless resume position within session. | `OF-1` — **`Implement P0/P1`** |

---

# SANAD Academy — Deliverable 3: Complete Activity and Interaction Library
## Activity Types, Cognitive Variants, Compound Sequences & Accessibility Specifications

This catalogue inventories:
1. **Part I — The 7 Implemented Live Activity Renderers** in [src/features/academy/activities/](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/) (with verified defects and targeted upgrades).
2. **Part II — 24 High-Value New & Variant Activity Families** across retrieval, reasoning, visual hazard hunting, simulation, bilingual mastery, and metacognition.
3. **Part III — Compound & Multi-Stage Activity Sequences** combining interactions into cohesive micro-learning flows.
4. **Part IV — Rejected Activity Patterns** (unsafe, inaccessible, or scientifically low-yield).

Every entry specifies all **9 commissioned fields**: **(1) Educational Purpose**, **(2) Supporting Science**, **(3) Cognitive Levels**, **(4) AES Nursing Example**, **(5) UI / Interaction Design**, **(6) Feedback Design**, **(7) Assessment Implications**, **(8) Adaptive & Revision Implications**, **(9) Accessibility, Complexity, Failure Modes & Disposition**.

---

## Part I — Audit & Evolution of Live Implemented Activity Types (7 Renderers)

> [!WARNING]
> **Verified Live-Code Defects Requiring P0/P1 Remediation:**
> 1. [ConstructedRecallActivityRenderer.tsx:174](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ConstructedRecallActivityRenderer.tsx#L174): `button: { minHeight: 44 }` violates SANAD's mandatory **48dp** touch target floor.
> 2. [OrderingActivityRenderer.tsx:21](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/OrderingActivityRenderer.tsx#L21): Initializes `orderedIds` directly from `activity.items.map(...)` without deterministic scrambling—any author who enters `items` in canonical sequence creates an already-solved exercise!
> 3. [AcademyLessonReaderScreen.tsx:235-237](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx#L235-L237): All `scenario_branch` and `constructed_recall` completions invoke `onCompleted()` as `'ungraded'`, discarding decision-quality signals inside scenarios.

### 1. Multiple-Choice Question (`mcq` — Upgraded Clinical Discrimination / Extended Stem)
- **Purpose:** Discriminate subtle factual, conceptual, procedural, or boundary distinctions among plausible real-world alternatives.
- **Science:** Retrieval with elaborative feedback (`Rowland 2014` $g=0.73$; `Van der Kleij 2015`); Transfer-Appropriate Processing when scenario-anchored.
- **Cognitive Levels:** `Remember`, `Understand`, `Apply`, `Analyze` (vignette-based 2-step items).
- **AES Example:** *"After urine from a catheter splashes onto broken eczematous skin on your forearm with no visible blood, what boundary applies according to Guide & DSSB guidance?"*
- **Interaction:** Single-select radio cards (`ActivityChoice.tsx`, `minHeight: 48dp`), explicit *"Submit answer"* via `ActivityShell`, optional randomized option order (via deterministic seed, never randomizing `"All of the above"`!).
- **Feedback:** Mandatory `optionFeedback` for *every* distractor explaining the specific misconception (`ActivityOptionFeedback.tsx`), `correctiveTakeaway`, `clinicalBoundary`, and `sourceReferenceIds`.
- **Assessment:** Emits `firstAttemptOutcome` (immutable) + retry outcome; drives objective observation evidence (`assessmentActivityIds`).
- **Adaptive / Revision:** Misses log specific `errorCategory` tags (`fluid_exception`, `role_boundary`), triggering variant re-queue in revision.
- **A11y / Complexity / Failure Modes / Disposition:** Low dev effort (Live). Risk: naive options testable via surface length cues. **Disposition: `Retain & Upgrade P0` (require distractor-specific rationale & option shuffling policy).**

### 2. Two-Option Discrimination / True-False (`true_false` — Context-Bound Verification)
- **Purpose:** Rapidly test binary safety boundaries, myths, or legal exclusions without fluff.
- **Science:** Fast spaced recall, high-frequency myth refutation (`Metcalfe 2017`).
- **Cognitive Levels:** `Remember`, `Understand`.
- **AES Example:** *"Recording a clean factual description of exposure circumstances in SANAD satisfies Tunisia's formal CNAM/HR occupational-accident declaration (`AT`)."* (`False`)
- **Interaction:** Live `TrueFalseActivityRenderer.tsx` (`ActivityChoice` radiogroup + `ActivityShell`).
- **Feedback:** Explicit refutational correction explaining *what is actually required instead* + scope boundary.
- **Assessment:** Higher guess floor (**50%**) than 4-option MCQ; treat as **supporting warm-up/revision probe**, never sole evidence for high-priority clinical safety objectives!
- **Adaptive / Revision:** Pair two complementary statements (one true, one inverse foil) across spaced sessions to neutralize 50% guessing.
- **A11y / Complexity / Failure Modes / Disposition:** Live. Risk: ambiguity around absolute words (`"always"`/`"never"`). **Disposition: `Retain P1` (supplement with pair-rule & optional Confidence toggle).**

### 3. Multi-Select Checklist (`multi_select` — Exhaustive Hazard & Exclusion Identification)
- **Purpose:** Verify complete recognition of multiple co-occurring precautions, excluded fluids, or prohibited gestures (where guessing a single answer fails).
- **Science:** Retrieval + signal detection; prevents partial-rule blindness.
- **Cognitive Levels:** `Remember`, `Understand`, `Apply`, `Analyze`.
- **AES Example:** *"Which gestures are explicitly prohibited by Guide National AES p.13 §7.1? (Select all that apply)"* (`module-react-immediately-lesson-04` live pattern).
- **Interaction:** Checkbox cards (`ActivityChoice` `accessibilityRole="checkbox"`). Upgrade needed: show partial-accuracy diagnostic summary (*"Missed 1 important exclusion; selected 1 unsupported gesture"*) without awarding partial "points" to mastery!
- **Feedback:** `ActivityOptionFeedback` per chosen item + missed-item highlight post-submit + rule takeaway.
- **Assessment:** Strict all-or-nothing boolean (`selectedSet === correctSet`) for objective observation, alongside structured miss metadata (`omission` vs `commission` error!).
- **Adaptive / Revision:** `commission` error (picking unsafe gesture) triggers high-priority myth refutation card; `omission` triggers cued recall drill.
- **A11y / Complexity / Failure Modes / Disposition:** Live. Risk: overwhelming >6 checkboxes on mobile; cap options at 4–6. **Disposition: `Retain & Enhance P1` (omission/commission diagnostic breakdown).**

### 4. Accessible Ordering (`ordering` — Priority Sequence & Care Pathway Reconstruction)
- **Purpose:** Reconstruct mandatory temporal sequences, urgency tiers, or workflow boundaries without drag-and-drop barriers.
- **Science:** Procedural memory reconstruction, stepwise schema building (`F` & `E`).
- **Cognitive Levels:** `Remember`, `Understand`, `Apply`.
- **AES Example:** Ordering the high-level AES orientation sequence (Immediate site action → Referent physician assessment → Separate institutional AT filing awareness & confidential follow-up) — once clinical sequencing is sign-off approved!
- **Interaction:** Live `OrderingActivityRenderer.tsx` Move Up / Move Down buttons (`minHeight: 48`). **P0 Upgrades:** (a) deterministic non-identity initial permutation (`initialShuffleSeed` + guard rejecting accidental pre-solved order), (b) display exact position index (`Step 1 of 4`) cleanly for TalkBack/RTL.
- **Feedback:** Step-by-step position comparison highlighting *which first pair became inverted* and explaining *why* A precedes B.
- **Assessment:** Graded sequence match (`firstAttemptOutcome`); avoid binary-only frustration by identifying the exact transition error in feedback.
- **Adaptive / Revision:** Inverted transition triggers a worked sequence diagram before spaced retry.
- **A11y / Complexity / Failure Modes / Disposition:** Live (bug at `L21`!). Risk: strict total order fails if two sub-steps are clinically simultaneous—validation must permit either pure canonical chains OR equivalence sets (`rankGroups`). **Disposition: `Upgrade P0/P1`.**

### 5. Policy-Controlled Matching (`matching` — Concept, Role, Fluid & Bilingual Alignment)
- **Purpose:** Bind concepts across two dimensions (Exposure Route ↔ First-Aid Scope Boundary; Actor ↔ Statutory Responsibility; FR Term ↔ Verified AR Term; Fluid ↔ Risk Category). Currently **zero core lessons use `matching`**!
- **Science:** Associative relational encoding, contrastive comparison (`Mayer` contiguity).
- **Cognitive Levels:** `Understand`, `Apply`.
- **AES Example:** Matching institutional actors (*Infirmier exposé*, *Médecin référent*, *Médecin du Travail*, *Administration/RH*) with their verified AES boundary (`Guide §7.2–7.3` + `Code du travail Art. 153–155`).
- **Interaction:** Live tap-to-assign `MatchingActivityRenderer.tsx` (`pairingPolicy: 'one_to_one' | 'right_reuse_allowed'`, no drag-and-drop). Upgrade: color-independent numbered pill chips (`[A] → [2]`) + visual connector card clarity in RTL.
- **Feedback:** Per-pair verification showing why mismatched role attribution violates confidentiality or clinical scope.
- **Assessment:** Strict exact map match (`firstAttemptOutcome`), tracking *confused pair* IDs.
- **Adaptive / Revision:** Frequently swapped pair becomes a targeted binary **Minimal Pair Contrast** drill in revision!
- **A11y / Complexity / Failure Modes / Disposition:** Live, underutilized. Cap at 3–5 left pairs to avoid scroll fatigue. **Disposition: `Deploy Immediately Across M1–M5 (P1)`.**

### 6. Private Ephemeral Constructed Recall (`constructed_recall` — Aided Self-Comparison)
- **Purpose:** Force genuine semantic generation without multiple-choice hints before revealing the model principle or options (`lesson-active-retrieval-v1-3`).
- **Science:** Pure free/cued retrieval (`Rowland 2014`; `Rawson & Dunlosky 2011`); avoids guessing illusions.
- **Cognitive Levels:** `Understand`, `Apply`, `Analyze` (rationale formulation).
- **AES Example:** *"In 1–2 sentences, explain why SANAD's confidential exposure summary does not replace official HR/CNAM declaration in Tunisia."*
- **Interaction:** Multi-line privacy-hardened `TextInput` (`clearOnBlur`, `clearOnBackground`, autocomplete disabled; **FIX P0 `minHeight: 44 → 48dp` at L174**). **P1 Upgrade:** Add optional **Key-Concept Self-Check Toggle Chips** alongside revealed model answer (*"Did your answer cover: [x] Factual record ≠ legal AT [x] 24–48h statutory distinction?"*)—zero text saved, purely guiding accurate self-evaluation!
- **Feedback:** Reveals concise `modelAnswer`, `comparisonGuidance`, and key-point self-audit prompts.
- **Assessment:** Remains **strictly ungraded / private** (`text` never persisted or sent). Self-check taps remain optional metacognitive cues rather than falsifiable "grades".
- **Adaptive / Revision:** If learner marks *"Missed key idea"* on self-check rubric, queue follow-up discrimination MCQ immediately or in revision!
- **A11y / Complexity / Failure Modes / Disposition:** Live (`v1.3.1`). Risk: typing length on phone frustrates tired nurses—prompts must explicitly request *"brief bullet points or mental answer"* (zero mandatory minimum character count!). **Disposition: `Fix 48dp P0 + Enhance Rubric Check P1`.**

### 7. Graph-Contract Branching Scenario (`scenario_branch` — Non-Punitive Decision Simulation)
- **Purpose:** Practice sequential, context-sensitive judgment under ward constraints (`ScenarioNode` DAG, `fictionalCase: true`).
- **Science:** Situated cognition, virtual patients (`Cook 2010` $ES=0.80$), 2D clinical reasoning (`Sim et al. 2022`).
- **Cognitive Levels:** `Apply`, `Analyze`.
- **AES Example:** *"Night shift in dialysis: needle-stick through single glove; charge nurse urges finishing 3 more patients first and squeezing finger."*
- **Interaction:** Live `ScenarioBranchActivityRenderer.tsx` (single-tap choice guard, traversed-path-only review, terminal debrief). **P1 Upgrades:** (a) Semantic node outcomes (`optimal | acceptable_with_caution | unsafe_detour_recoverable | critical_misstep`) for **branch diagnostic telemetry** alongside neutral humane prose, (b) structured 3-step terminal Debrief + optional 1-item **Transfer Check** (`Scenario → Rule`).
- **Feedback:** Immediate realistic narrative consequence + step rationale (`FeedbackDetails`) + safe recovery branch if an unsafe turn is taken!
- **Assessment:** Optionally links *scenario milestone decisions* to transfer-evidence tier (distinct from `'ungraded'` exploratory play) without labeling the nurse "incompetent."
- **Adaptive / Revision:** Critical detour inside scenario tags affected objective as `'needs_targeted_contrast'` in revision queue.
- **A11y / Complexity / Failure Modes / Disposition:** Live, underutilized in core modules. **Disposition: `Upgrade Graph Semantics & Deploy Across M2–M5 (P1)`.**

---

## Part II — 24 New & Variant Activity Types / Families (P1–P3 Expansion)

Organized across pedagogical function, all designed for **React Native `0.76.9` offline-first accessibility (zero drag-only, ≥48dp, full RTL/FR/AR/EN)**:

### Group II.A — Retrieval, Discrimination & Pretesting Variants

| # | Activity Name & Kind ID | Purpose & Science | Cognitive Level | AES Nursing Example | UI / Interaction & Accessibility | Feedback, Assessment & Adaptation | Feasibility & Disposition |
|---|---|---|---|---|---|---|---|
| **8** | **Minimal-Pair Rule Contrast** (`minimal_pair`) | Isolate the *exact threshold/condition* dividing two near-identical situations (`Brunmair & Richter 2019` $g=0.67$). | `Understand`, `Analyze` | Case A: Saliva splash on intact skin vs Case B: Blood-streaked saliva splash on open cut. Which changes care/orientation priority and why? | Stacked dual cards (`Case A` / `Case B` highlighting only differing cue) + 3-choice rule selector (`A differs`, `B differs`, `Both equivalent`). Tap-only ≥48dp. | Explains exact boundary feature; tracks **lookalike confusion pairs**; feeds interleaving queue. | Existing `ActivityShell` variant — **`Implement P1`** |
| **9** | **Contextual Cloze / Structured Recall Fill** (`structured_cloze`) | Cued retrieval targeting exact safety terms/exclusions without free-typing burden (`Dunlosky 2013`). | `Remember`, `Understand` | *"Per Guide p.13 §7.1, the three listed prohibited gestures are: making the wound bleed, ________, and ________."* | Inline sentence card with tappable blank chips populated from a 5–6 item word/phrase bank (plus optional *"Type mental check"* toggle). No keyboard fight in AR/FR. | Reveals filled complete sentence + highlights why decoy terms fail (`"squeezing"` absent from Guide passage). Gradeable via `firstAttemptOutcome`. | Targeted RN wrapper over `ActivityChoice` — **`Implement P1`** |
| **10** | **Multi-Feature Matrix Classification** (`classification_matrix`) | Sort 4–6 items across 2–3 mutually exclusive buckets (`CBL` + `Schema assembly`). | `Understand`, `Apply` | Sort 6 biological fluids (Blood, Unstained sweat, Visibly blood-tinged CSF, Unstained saliva, Tears, Blood-stained urine) into `[PEP-Priority Biological Fluid]` vs `[Excluded Absent Visible Blood]`. | Select item card → tap category bucket button (`≥48dp`, zero drag!). Visual chip badge displays assigned bucket. | Color-coded + text icon review per item; captures exact matrix confusion cells (`false inclusion` vs `false omission`). | Moderate targeted UI — **`Implement P1`** |
| **11** | **Pretesting Prediction Hook** (`pretest_hook`) | Activate prior beliefs before lesson instruction (`Kornell et al. 2009`; `St. Hilaire 2024` $g=0.54$). | `Remember`, `Understand` | Placed *above* lesson text: *"Before reading: True or False — washing with soap then applying strong alcohol immediately stops viral transmission? Predict first!"* | Non-scored card with `Submit Prediction` → immediately transitions into lesson principle card highlighting reality. | Explicitly validates curiosity without red "Wrong!" banner (`"Common assumption — here is what the verified guideline establishes..."`); NOT counted against accuracy metrics! | Lightweight `ActivityShell` mode — **`Implement P1`** |
| **12** | **Rapid Bilingual Terminology Card** (`flashcard_drill`) | Build effortless bidirectional FR ↔ AR ↔ EN clinical vocabulary retrieval (`Anki FSRS` / `Paivio`). | `Remember` | Prompt: *"Accident d'Exposition au Sang (AES) / حادثة التعرض للدم"* → Tap to reveal definition + context note → Rate honest ease (`Need review` / `Recalled with effort` / `Clear`). | Large bilingual flip card (`useReducedMotion()` crossfade fallback); 3 simple bottom buttons ≥48dp (never 4 confusing SM-2 buttons). | Displays verified glossary definition & usage context; drives `DSR` revision scheduling smoothly without punishing `Need review`. | Lightweight new component — **`Implement P2`** |

### Group II.B — Understanding, Elaboration & Concept Construction Variants

| # | Activity Name & Kind ID | Purpose & Science | Cognitive Level | AES Nursing Example | UI / Interaction & Accessibility | Feedback, Assessment & Adaptation | Feasibility & Disposition |
|---|---|---|---|---|---|---|---|
| **13** | **Menu-Based Self-Explanation** (`self_explanation_picker`) | Reap `g=0.55` self-explanation benefits (`Bisra et al. 2018`; `Renkl 2014`) on mobile without grading free text! | `Understand`, `Analyze` | Right after solving or viewing a worked action: *"Why is Step 2 essential *before* notifying HR?"* → Choose best conceptual rationale from 4 nuanced arguments. | Stacked 2-step flow: Step 1 (Answer action) → Step 2 (Explain reasoning mechanism). | Distinguishes **correct answer by luck/rote** vs **correct answer with valid conceptual rationale** (`Assessment` gold mine!). | Additive step inside `ActivityShell` — **`Implement P1`** |
| **14** | **Faded Worked-Example Completion** (`faded_example`) | Step-by-step scaffolding withdrawal (`Renkl 2014`) bridging novices to autonomous problem solving. | `Apply`, `Analyze` | 4-step AES case solution: Steps 1 & 2 shown completed; learner fills missing decision in Step 3 (`[Choose cue]`) and Step 4 (`[Choose boundary]`). | Vertical `AesEventTimeline`-like card stack locking revealed steps and highlighting current faded step. | Reveals step rationale immediately before unlocking remaining faded step (`Temporal/Spatial Contiguity`). Tracks where cognitive breakdown happens! | New lightweight stepper component — **`Implement P1/P2`** |
| **15** | **Concept Map / Link Repair** (`concept_link_repair`) | Build relational schemas (`Spiro CFT`, `AMBOSS` graph thinking). | `Understand`, `Analyze` | Clean 5-node SVG diagram (`Incident Note` — `[?]` — `Official AT Declaration`) where learner taps the missing relationship edge (*"Complements without replacing"* vs *"Automatically triggers"*). | Interactive SVG nodes + accessible bottom selector list (TalkBack fallback). | Explains systemic relationship; connects node to Glossary Drawer. | Targeted `react-native-svg` extension — **`Implement P2`** |
| **16** | **Refutational Myth Buster** (`myth_critique`) | Explicitly contrast a dangerous ward myth against factual clinical/legal reality (`Conceptual Change`). | `Understand`, `Evaluate` | Colleague quote card: *"Don't declare if it was a tiny scratch with clean gloves—it only puts blame on your record."* → Learner identifies *both* factual error and non-punitive safety principle. | Speech-bubble vignette card + structured critique options (`Identify the misconception` + `Select accurate reply`). | Validates assertive, non-confrontational peer-communication scripting. | Variation on `MCQ` / `MultiSelect` — **`Implement P1`** |
| **17** | **Peer Teach-Back Clarity Check** (`teach_back_check`) | Practice translating jargon-heavy clinical/legal boundaries into clear lay/student explanation (`Family B` / `K`). | `Apply`, `Evaluate` | *"A 1st-year nursing trainee asks what 'prophylaxie post-exposition' means after a spill. Select the clearest, accurate explanation free of false guarantees."* | Side-by-side 3 scripted verbal explanations varying in jargon, accuracy, and reassurance realism. | Evaluates clinical accuracy + non-overclaiming tone + jargon clarity. | Styling variant on `MCQ` — **`Implement P2`** |

### Group II.C — Error Identification, Simulation & Visual Assessment Variants

| # | Activity Name & Kind ID | Purpose & Science | Cognitive Level | AES Nursing Example | UI / Interaction & Accessibility | Feedback, Assessment & Adaptation | Feasibility & Disposition |
|---|---|---|---|---|---|---|---|
| **18** | **2D Visual Hazard Hunt ("Ward Room of Errors")** (`visual_hazard_hunt`) | Train situational vigilance & prevention awareness safely (`Lee et al. 2023`; `Mayer` Dual Coding). | `Apply`, `Analyze` | Illustrated vector SVG patient-room/treatment trolley with **3 planted hazards** (uncapped syringe on tray, sharps box above fill line, absent gloves at bedside) + **2 safe distractions**. Learner taps hazards to flag them! | Clean `react-native-svg` interactive scene + **100% accessible parallel zone-list toggle** (`Inspect Item List` mode for screen-reader users / fine-motor precision!). Zero tiny hitboxes (`≥48dp`). | Flags found hazards, reveals missed hazards in calm amber highlight + explains preventive system barrier (`Tlili 2022`). Tracks hit/false-alarm rates! | New component via existing `react-native-svg` — **`Implement P2`** |
| **19** | **Factual Documentation Audit (Highlight-the-Leak / Missing Cue)** (`text_error_audit`) | Audit realistic AES exposure notes for **confidentiality breaches (PII)** or **missing factual context** (`Guide p.13/24`, `Law 2004-63`). | `Analyze`, `Evaluate` | A 5-line fictional draft `nurse_incidents` note containing patient initials, ward room number, and unclear fluid state. Learner selects each flawed segment to flag & fix! | Tappable segmented phrase pills inside note card (`ActivityChoice`-styled highlighted spans). | Explains exact privacy risk (`Art. 4` indirect re-identification) + shows anonymized clean rewrite! Bridges Academy to safe `NurseIncidentCaptureScreen` usage. | Lightweight segment-selector RN UI — **`Implement P1`** |
| **20** | **Progressive Disclosure Micro-Case** (`progressive_case`) | Train disciplined cue gathering & dynamic re-evaluation before premature closure (`Cook 2010` virtual patients). | `Apply`, `Analyze`, `Evaluate` | **Card 1:** Splash during airway suction → Initial choice? **Card 2:** Reveal *patient secretions had no visible blood, nurse had intact dermatitis* → Does your interpretation stay identical? What info is needed next? | Multi-stage `ProgressIndicator`-backed card deck locking Card N+1 until Card N reasoning is committed! | Shows how new clinical cues legitimately shift orientation urgency without estimating diagnostic serology. Tracks **premature closure vs responsive updating**! | Combines `ProgressIndicator` + `ActivityShell` — **`Implement P1`** |
| **21** | **Decision-Tree Flowchart Navigator** (`decision_tree_walk`) | Practice tracing multi-condition classification rules transparently (`Concept → Condition → Boundary`). | `Apply`, `Analyze` | Interactive educational tree: `[Exposure occurred?]` → `[Mucosa or Percutaneous?]` → `[Visible blood/high-risk fluid?]` → Displays verified *Orientation Boundary Card* (no PEP prescription!). | Interactive SVG/node card stepper lighting traversed rule path. Mandatory top banner: *"Educational conceptual map — not a live patient/exposure calculator."* | Reviews rule branch choice against clinical guideline locus. | Reuses `ScenarioBranch` + flowchart UI — **`Implement P2`** |
| **22** | **Interactive Timeline Reconstruction & Window Audit** (`timeline_audit`) | Master urgency vs long-horizon monitoring distinctions (`AesEventTimeline` reuse!). | `Understand`, `Apply` | Given an exposure timestamp (`02:15 AM night shift`) and conflicting ward statements (*"Wait until Monday clinic"*, *"Complete lab baseline now, follow-up per referent physician"*), learner places/audits key events along timeline. | Modified interactive [AesEventTimeline.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesEventTimeline.tsx) cards with slot-assignment buttons. | Clarifies time-critical orientation (`H-1` pending sign-off) vs long-term follow-up reasons (`Baraketi 2026`). | Reuses `AesEventTimeline` — **`Implement P2`** |
| **23** | **Two-Step Error Recovery Challenge** (`error_recovery_sim`) | Teach *what to do after an initial suboptimal gesture* (realistic bedside mitigation without panic or guilt). | `Analyze`, `Apply` | *"A colleague already pressed the puncture wound briefly to make it bleed before realizing Guide forbids it. What is the safest immediate corrective orientation now?"* | Short narrative prompt + recovery-action ranking/choice. | Emphasizes realistic damage control, calm referent physician reporting, and zero peer shaming. | Lightweight `MCQ` / `ScenarioBranch` pattern — **`Implement P1`** |

### Group II.D — Metacognitive, Calibration, Transfer & Bilingual Variants

| # | Activity Name & Kind ID | Purpose & Science | Cognitive Level | AES Nursing Example | UI / Interaction & Accessibility | Feedback, Assessment & Adaptation | Feasibility & Disposition |
|---|---|---|---|---|---|---|---|
| **24** | **Confidence-Weighted Judgment Check** (`confidence_check` modifier) | Measure & calibrate **epistemic confidence** (`Metcalfe 2017` hypercorrection; nursing calibration). | Metacognition + any content level | Before submitting a critical MCQ/matrix: *"How confident are you?"* (`Still guessing` \| `Moderately sure` \| `Very sure`). | Compact 3-segment accessible bar integrated optionally into `ActivityShell` via `enableConfidencePrompt?: boolean`. | Feedback pairs answer truth with calibration message (*"High confidence + miss: this trap catches many experienced nurses — anchor the rule carefully!"*). Triggers high-priority spaced re-check for **confident errors**! | Ultra-light `ActivityShell` prop — **`Implement P2`** |
| **25** | **Prioritization / Triage Tapped Ranking** (`priority_triage`) | Evaluate *relative urgency* across simultaneous ward demands (`Apply`/`Evaluate`). | `Apply`, `Evaluate` | *"Immediately after a deep hollow-bore puncture during routine IV care, rank these 3 steps by immediate order: (A) Calm safe sharps isolation/hand wash boundary, (B) Seek prompt clinical evaluation per protocol, (C) Log factual notes for your memory."* | Uses upgraded `OrderingActivityRenderer` with urgency badge labels (`Immediate #1`, `Urgent #2`, `Subsequent #3`). | Clarifies *clinical urgency precedes documentation* while neither is skipped (`H-1` alignment once signed off). | Reuses upgraded `Ordering` — **`Implement P1`** |
| **26** | **Mixed Interleaved Review Sprint** (`interleaved_sprint`) | Combat blocking illusions across 3–5 confusable objectives (`Brunmair & Richter 2019`; `Rawson & Dunlosky 2011`). | `Understand`, `Apply` | 4-item session pulling: 1 fluid discrimination + 1 reporting privacy boundary + 1 prohibited gesture check + 1 consultation role check. | Unified revision runner (`AcademyRevisionScreen` evolution) cycling heterogenous activity shells smoothly (`ProgressIndicator` step dots). | Post-sprint synthesis compares error clusters across concepts rather than giving a raw percentage score! | Orchestrator over existing renderers — **`Implement P1`** |
| **27** | **Perspective-Shift Role Critique** (`role_perspective_sim`) | Foster Tier-1 solo social understanding of interprofessional workflows (`WHO 2022` Collaboration domain). | `Analyze`, `Evaluate` | Switch lens between *Exposed Nurse*, *Charge Nurse / Surveillant*, and *Médecin du Travail*: identify what information each actor **legitimately needs** vs what violates `Art. 63` / `Décret 2000-1985` secrecy (`fitness opinion only` to HR!). | 3-tab role persona switcher cards + access-permission classification selector. | Reinforces exact legal & ethical boundaries (`Program III B5`). | Clean RN tab + choice combo — **`Implement P2`** |
| **28** | **Contextual Code-Switching & Bedside Communication Drill** (`bilingual_communication`) | Bridge academic French protocols and respectful Arabic patient/peer phrasing (`Family K`). | `Apply` | Given an anxious colleague speaking Tunisian context Arabic after a splash, pick the accurate, calm, jargon-light response avoiding diagnostic promises. | Bilingual toggle peek + 3 dialogue reply cards. | Critiques fear-inducing or clinically overreaching phrases. | Variant on `MCQ` — **`Implement P2`** |
| **29** | **Post-Scenario Transfer Synthesis Check** (`scenario_transfer_check`) | Extract generalized principle *out of* a specific scenario context (`Barnett & Ceci 2002` far transfer; `Cook 2010`). | `Analyze`, `Evaluate` | Immediately after finishing a pediatric ward splash scenario: *"If the identical splash happened in outpatient dialysis without the pediatric charge nurse present, which underlying principle stays unchanged?"* | Single follow-up discrimination card embedded inside terminal scenario `debrief`. | Prevents contextual anchoring; provides formal transfer-level assessment evidence for scenarios (`Deliverable 8`)! | Additive field on `ScenarioBranchActivity.debriefTransferActivityId` — **`Implement P1`** |
| **30** | **Guided Strategy Selection Reflection** (`metacog_strategy_prompt`) | Build self-regulated study habits (`Dunlosky 2013`; `SRL` Cycle). | Metacognition | Shown occasionally post-session: *"Notice how today's pre-check + contrastive errors revealed fluid-exception gaps. Choose next focus mode."* | 2–3 calm non-binding action chips (no mandatory block). | Tunes local session queue preference gently. | Pure UI card — **`Implement P2`** |
| **31** | **Offline Ward Huddle Facilitator Card** (`ward_huddle_guide`) | Unlock Tier-2 peer dialogue benefits (`Choi 2021` `ES=0.50`; `Tlili 2022`) with **zero backend/network**. | `Apply`, `Evaluate`, Collaborative | Printable/sharable screen card for a 5-minute nursing break discussion: 1 non-punitive case dilemma + 3 facilitator questions + verified Guide reference locator. | Clean read/step card outside graded learner metrics (optional *"Mark discussed in group"* local reflection toggle). | Self-guided discussion key revealed on tap; never captures colleague PII! | Zero-risk static content mode — **`Implement P3`** |

---

## Part III — High-Yield Compound Activity Sequences (Micro-Lesson Recipes)

1. **Sequence S1 — "Myth Dismantling + Transfer" (5–6 min):**
   `Pretesting Prediction Hook (#11)` → `Refutational Principle + SVG Schema (#16/E)` → `Constructed Recall (#6)` → `Minimal-Pair Contrast (#8)` → `Scenario Transfer Check (#29)`.
2. **Sequence S2 — "Scaffolded Reasoning Progression" (6–8 min):**
   `Worked Example (Full)` → `Faded Worked-Example Step 1 (#14)` → `Menu-Based Self-Explanation (#13)` → `Progressive Disclosure Case (#20)` → `Debrief`.
3. **Sequence S3 — "Vigilance & Workspace Safety" (4–5 min):**
   `Ward Room-of-Errors SVG Hunt (#18)` → `Multi-Select Checklist (#3)` → `Error-Recovery Scenario (#23)` → `Offline Ward Huddle Optional Prompt (#31)`.
4. **Sequence S4 — "Privacy & Documentation Integrity" (4 min):**
   `Actor-Boundary Matching (#5)` → `Factual Documentation PII Audit (#19)` → `True/False Pair (#2)`.
5. **Sequence S5 — "Diagnostic Fast-Track for Experienced Clinicians" (3 min):**
   `3-Item Diagnostic Pre-Check (w/ Confidence #24)` → if calibrated & accurate: `High-Yield Boundary Summary + Novel Edge Transfer (#29)`; if miscalibrated/gap: routes into `Target Contrast Loop (#8 + #13)`.
6. **Sequence S6 — "Spaced Cumulative Maintenance Sprint" (3–4 min):**
   `3–5 Interleaved Items (#26)` mixing lapsed concepts + lookalike contrasts + 1 Bilingual Terminology Card (`#12`), logged into DSR revision stability.

---

## Part IV — Explicitly Rejected Activity Mechanics

| Mechanic | Reason for Rejection |
|---|---|
| **Timed Speed-Tap / Countdown Quiz Bombs** | Induces cognitive overload (`CLT`), penalizes careful clinical reading and Arabic/French bilingual decoding, increases guessing, violates SANAD's calm non-punitive safety ergonomics (`A24` / `Master Audits`). |
| **Drag-and-Drop-Only Ordering/Matching** | Fails TalkBack/keyboard/motor accessibility on mobile (`RESEARCH_TO_PRODUCT §3.2 F34`); `Tap-to-Assign` + `Move Up/Down` achieves 100% educational parity cleanly. |
| **Raw Free-Text NLP Auto-Grading** | Unreliable across FR/AR/Tunisia code-switching and clinical synonyms; misgrading valid nurse phrasing destroys trust (`ConstructedRecall` remains private + rubric self-checked). |
| **Spin-Wheels, Loot Boxes, Lives/Hearts, Leaderboards** | Scientifically counter-productive (`Almeida 2023`, `Rodrigues 2022` novelty cliff) and violates SANAD frozen P0/A24 rules. |
| **Live Clinical PEP/Risk Dose Input Quizzes on Personal Real Incidents** | Blurred boundary risks turning Academy exercises into unauthorized self-diagnosis or CDSS. Keep cases strictly `fictionalCase: true`. |

---

# SANAD Academy — Deliverable 4: Learning Engine Architecture Blueprint
## Modular, Offline-First Educational Ecosystem Architecture for SANAD

This blueprint specifies how SANAD Academy evolves from its current MVP module-and-activity shell (`src/features/academy/`) into a cohesive, modular, 100% offline-first, deterministic learning engine built strictly within React Native `0.76.9`, TypeScript `^5.7.0`, Zustand `^4.5.5`, `react-native-svg 15.12.1`, `react-native-reanimated 3.18.2`, and optional consent-isolated `@op-engineering/op-sqlite ^11.4.9`.

---

## 1. Architectural Principles & Non-Negotiable Constraints

1. **Emergency & Clinical Isolation Boundary:** Academy state, revision queues, and learning analytics remain **structurally severed** from Pillar 1 (`nurse_incidents`), Pillar 2 (`care_plans`, `follow_up_milestones`), and PFE study instruments (`SND-XXX` / T0–T1). [UrgentFirstAidScreen](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseJourneyScreens.tsx) never blocks emergency action with quizzes, XP, or educational modals.
2. **Fail-Closed Publication Integrity:** Only `status: 'published'` packs, modules, lessons, objectives, and activities passing semantic + SHA-256 baseline validation (`loader.ts` + `validation.ts`) reach learners; drafts remain isolated inside [preview.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/preview.ts).
3. **Offline Determinism & Explainability:** Zero cloud dependency, zero LLM calls, zero dormant network activation (`@supabase/supabase-js` stays unused/removed). Every adaptive nudge and spaced interval computes deterministically on device with an inspectable explanation string.
4. **Honest Persistence Default vs Consent-Gated Profile:** Anonymous volatile Zustand session mode ([learner-progress.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts)) remains the zero-footprint default on shared ward devices. Cross-session spaced repetition requires an **explicit opt-in local learner profile** stored in strictly isolated tables (proposed SQLite Migration `13+`, *pending user governance approval*).

---

## 2. Subsystem Architecture & Data Flow

```mermaid
flowchart TD
  Pack["Bundled Content Pack (FR/AR/EN + SVG Registry + Concept DAG)"] --> Validator["Governance & Integrity Validator"]
  Validator -->|"published only"| Loader["Published Academy Loader"]
  Validator -->|"preview flag"| PreviewLoader["Isolated Author Preview"]

  Loader --> SeqEngine["Pedagogical Sequencing Engine"]
  Loader --> SearchGloss["Offline Search & Inline Glossary Service"]

  SeqEngine -->|"Serves cards & faded examples"| ReaderUI["Lesson & Simulation Runtime UI"]
  ReaderUI -->|"Emits typed telemetry (immutable first-attempt + calibration)"| AssessEngine["Assessment & Evidence Engine"]

  AssessEngine --> FeedbackEngine["4-Layer Feedback & Remediation Engine"]
  AssessEngine --> LearnerState["Learner State Store (Session RAM default OR Opt-In SQLite)"]

  LearnerState --> AdaptEngine["Deterministic Adaptive Policy Engine (DAG + PFA + Error Rules)"]
  LearnerState --> RetentionEngine["Spaced Retention & Interleaving Engine (DSR / FSRS-lite)"]

  AdaptEngine --> SeqEngine
  RetentionEngine --> SeqEngine
  FeedbackEngine -->|"Remediation micro-loop"| SeqEngine

  ClinicalDB["Clinical SQLite v12 (nurse_incidents, care_plans)"] -. "STRICTLY ISOLATED" .- LearnerState
  PfeExternal["External PFE Research (SND-XXX Paper T0/T1)"] -. "STRICTLY SEPARATED" .- LearnerState
```

---

## 3. Detailed Subsystem Contracts

### 3.1 Subsystem 1: Content Pack, Visual Asset Registry & Concept Graph (`ContentLayer`)

Replaces broken `imageUnavailable` placeholders and flat lesson lists with a rich, statically bundled knowledge model:
- **Typed SVG Visual Registry (`visualAssets.ts`):** Local TypeScript registry exporting pure React Native `react-native-svg` components (`DiagramComponent`) mapped by immutable `assetId` (`diag-exposure-routes-v1`, `diag-sharps-safety-v1`, `scene-ward-room-errors-m5-v1`). Every visual asset enforces mandatory `altDescription: LocalizedText`, `supportsRtlMirroring`, and `reducedMotionFallback: true`.
- **Concept Node Graph (`concepts[]` + `edges[]`):** Decouples fine-grained domain **Concepts** (`concept-skin-barrier`, `concept-blood-visible-fluid`, `concept-law23-confidentiality`) from individual **Lessons**, enabling AMBOSS-style inline term drawers, prerequisite checks (`requiresConceptIds`), and lookalike pairing (`confusableWithConceptIds`) for interleaved drills.
- **Claim-Source Provenance (`claimSourceMappings`):** Preserves existing SHA-256 PDF provenance + classification mismatch guards (e.g., `verified_primary_artifact` vs `verified_secondary_record`), ensuring clinical boundaries render inside feedback and source cards accurately.

### 3.2 Subsystem 2: Pedagogical Sequencing & Lesson Engine (`SequencingLayer`)

Supersedes fixed linear lists while maintaining backward compatibility with [AcademyLesson.learningSequence](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts#L196-L202):
- **Adaptive Instructional Patterns (`lessonPattern`):** Supports `standard_micro`, `retrieval_first`, `faded_worked_example`, `productive_failure`, `progressive_case`, and `cumulative_sprint`.
- **Pre-Check Compression Rule:** Optional 3-item `diagnosticPreCheckActivityIds` evaluates prior knowledge before full reading; if answered accurately *and* with calibrated confidence, compresses non-safety explanatory prose into concise *"Key Verification Cards"* (mitigating Expertise Reversal, Kalyuga 2007) while preserving all mandatory safety boundaries.

### 3.3 Subsystem 3: Multi-Modal Activity & 2D Simulation Runtime (`RuntimeLayer`)

Extends [AcademyActivityRenderer.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/AcademyActivityRenderer.tsx) and [ActivityShell.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ActivityShell.tsx):
- **Unified `ActivityShell` Upgrades:**
  - Optional pre-submit **Confidence Toggle** (`enableConfidencePrompt?: boolean`: `'guessing' | 'moderately_sure' | 'very_sure'`).
  - Optional **Inline Hint Drawer** (`hintSteps?: LocalizedText[]`) emitting `usedHint: true` (separating unassisted vs hint-assisted achievement).
  - Normalized **Telemetry Payload** emitted on every interaction (never capturing raw `constructed_recall` free text):

```typescript
export interface ActivityInteractionEvent {
  activityId: string;
  activityType: AcademyActivity['type'];
  lessonId: string;
  objectiveIds: string[];
  conceptIds: string[];
  sessionAttemptNumber: number;        // 1 = immutable first attempt
  usedHint: boolean;
  confidenceLevel?: 'guessing' | 'moderately_sure' | 'very_sure';
  outcome: 'correct' | 'incorrect' | 'ungraded' | 'scenario_optimal' | 'scenario_recoverable' | 'scenario_critical_detour';
  errorTag?: string;                   // e.g., 'fluid_non_hematic_confusion', 'route_mucosal_wash'
  confusedPair?: [string, string];     // e.g., ['doc_factual', 'doc_cnam_at']
  responseLatencyMs: number;           // Used ONLY against speed-spam/overload heuristics, never displayed as timer
  timestampIso: string;
}
```

### 3.4 Subsystem 4: Evidence, Assessment & Calibration Engine (`AssessmentLayer`)

Implements the Kane-grounded **8-State Evidence Separation** (Deliverable 8):
- Maintains **strictly separate stores** per concept/objective:
  1. `firstAttemptStats` (immutable per presentation cycle — never overwritten by in-session `"Try again"` retries!)
  2. `retryResolvedStats` (records persistence and correction *with feedback*)
  3. `scenarioTransferStats` (tracks multi-step branching decisions and post-scenario `debriefTransfer` accuracy)
  4. `calibrationStats` (aggregates `High Confidence + Incorrect` blind spots vs `Well-Calibrated` checks)
  5. `delayedStabilityStats` (records DSR recall `>24h` after initial encoding when persistence is enabled)
- Prevents single-MCQ luck or ungraded clicks from promoting an objective to stable retention status.

### 3.5 Subsystem 5: Deterministic Adaptive Policy Engine (`AdaptationLayer`)

Pure TypeScript functional core (`adaptEngine.ts`) executing `computeNextRecommendation(learnerSnapshot, contentPack, nowIso)`:
- Evaluates: (1) unresolved safety-critical error tags (`error_priority` trigger), (2) missing prerequisite concept edges in Concept DAG, (3) high-confidence error alerts (Metcalfe hypercorrection immediate anchor + 2-item delayed verification), (4) lookalike confusion pairs (`MinimalPair` drill injection), and (5) DSR retrievability drop (`< 0.85`).
- Returns transparent, bilingual-localized **`RecommendationReason`** objects so learners understand *why* every module or review card appears.

### 3.6 Subsystem 6: Feedback & Remediation Orchestrator (`FeedbackLayer`)

Transforms static [FeedbackDetails.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/FeedbackDetails.tsx) into a 4-layer adaptive engine:
- Inspects `outcome`, chosen `distractorId`/`errorTag`, `confidenceLevel`, and repeated miss count (`streakOfErrors >= 2`).
- Escalates gracefully: Attempt 1 distractor → **Option-Specific Rationale + Clinical Boundary**; Attempt 2 miss or high-confidence miss → **Refutational Anchor + Minimal-Pair Worked Contrast Card** before allowing re-verification.

### 3.7 Subsystem 7: Spaced Retention & Interleaving Scheduler (`RetentionLayer`)

Evolves [learning-engine.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learning-engine.ts):
- Supports dual backend compatibility:
  - **Session Mode:** Tracks within-session interleaved delayed re-checks (`N+3` / end-of-module verification + preview of provisional intervals).
  - **Opt-In Persistent Mode:** Deterministic **DSR / FSRS-lite** (`Difficulty D ∈ [1,10]`, `Stability S in days`, `Retrievability R(t)`) computing optimal review priority while grouping **confusable concepts together** (`interleavingGroup`) rather than stale blocking.

### 3.8 Subsystem 8: Governance, Lifecycle & SHA-256 Provenance Layer (`GovernanceLayer`)

Builds directly upon [validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts) and A40:
- Enforces **5-state content lifecycle** (`draft → under_clinical_review → approved → published`, terminal `withdrawn`).
- Tracks `contentVersion` changes via semantic **MAJOR / MINOR / PATCH** compatibility rules so curriculum updates never silently falsify prior progress (Deliverable 9).
- Validates **Category-Gated Evidence Rules**: any `clinical_sensitive` object requires named clinical + bilingual + editorial records matching exact frozen hashes before transitioning to `published`.

### 3.9 Subsystem 9: Dual-Mode Progress Persistence & Opt-In SQLite Boundary (`PersistenceLayer`)

```mermaid
stateDiagram-v2
  [*] --> AnonymousSession: "Default Launch (Zero Disk Write)"
  AnonymousSession --> SessionEnd: "App Close / Reset / Timeout"
  SessionEnd --> AnonymousSession: "Volatile RAM Cleared Cleanly"

  AnonymousSession --> ConsentPrompt: "User Opts In for Spaced Revision Across Days"
  ConsentPrompt --> LocalProfileDB: "Explicit Consent Recorded (Pseudonymous Local Key)"
  LocalProfileDB --> SpacedActive: "AES-Isolated Tables Only (Never Touches nurse_incidents)"
  SpacedActive --> LocalProfileDB: "Manual Instant Wipe / Switch Profile Clears Academy Tables Only"
```

- **Key Privacy Rule (`Loi organique n° 2004-63` compliance):** If a future build unlocks SQLite Migration 13+ (`academy_local_profiles`, `academy_objective_state`, `academy_immutable_events`, `academy_review_schedule`), those tables store **zero names, zero ward IDs, zero incident IDs, zero `constructed_recall` text, and zero clinical biomarkers**, carry an instant one-tap `"Erase Learning History"` reset button, and accept an optional 4-digit privacy lock / auto-clear rule for ward-shared phones.

---

## 4. Target Directory Layout Inside `src/features/academy/`

Backward-compatible modular expansion cleanly coexisting with current live modules:

- `src/features/academy/core/` — Pure deterministic domain logic (`concept-graph.ts`, `evidence-model.ts`, `adaptive-policy.ts`, `dsr-scheduler.ts`, `version-compat.ts`, `feedback-resolver.ts`). *(Zero React Native imports — 100% pure unit-testable in Jest!)*
- `src/features/academy/visuals/` — Pure `react-native-svg` vector diagrams, room-of-errors scenes, flowchart components (`VisualAssetRegistry.ts`, SVG scene components with mandatory accessible text equivalents).
- `src/features/academy/activities/` — Existing 7 renderers (with 48dp + ordering shuffle fixes) + generalized extensions (`ClassificationMatrixRenderer.tsx`, `StructuredClozeRenderer.tsx`, `FadedExampleRenderer.tsx`, `VisualHazardHuntRenderer.tsx`, `TextAuditRenderer.tsx`).
- `src/features/academy/storage/` — Clean adapter interface `AcademyStorageAdapter` with default `MemorySessionAdapter` and optional opt-in `IsolatedSqliteAcademyAdapter`.
- `src/features/academy/content/` — Versioned core/supplementary content packs, `conceptGraph`, `glossaryTerms` (bilingual FR/AR/EN), verified `sourceReferences`.
- `src/features/academy/screens/` — Upgraded [AcademyLessonReaderScreen](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx), [AcademyRevisionScreen](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyRevisionScreen.tsx), [AcademyProgressScreen](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyProgressScreen.tsx) (wiring [CircleProgress.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/CircleProgress.tsx) + [AnimatedProgressCard.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AnimatedProgressCard.tsx)), and Concept Graph Explorer.

---

# SANAD Academy — Deliverable 5: Comprehensive Instructional Design Specification
## Multi-Pattern Micro-Lesson Architecture, Cognitive Load Governance & Bilingual Ergonomics

---

## 1. Anti-Rigidity Principle: Six Pedagogical Lesson Patterns

SANAD MUST NOT squeeze every topic into a single rigid template (e.g., *"read 4 text blocks → answer 1 MCQ"*). **Transfer-Appropriate Processing (Morris et al., 1977)**, **Productive Failure (Sinha & Kapur, 2021)**, and **Worked-Example Fading (Renkl, 2014)** show that optimal instructional sequencing depends directly on **knowledge type** and **learner prior exposure**.

The engine therefore defines **6 validated lesson patterns** encoded via `lesson.lessonPattern` + `lesson.learningSequence`:

### Pattern A: Enhanced Retrieval-Anchored Micro-Lesson (`standard_micro` — Evolution of `v1.3.1`)
- **Best for:** Core conceptual distinctions & non-clinical literacy (`lesson-active-retrieval-v1-3`, `lesson-aes-definition`, `lesson-aes-routes-categories`).
- **Sequence (`~5–6 min`):**
  1. **Pretesting / Private Reflection Hook (`30s`):** Brief unaided prompt before revealing definitions (`St. Hilaire 2024` specific $g=0.54$).
  2. **Bounded Objective + Scope Card (`20s`):** States precisely what is and *is not* taught.
  3. **Core Principle + Dual-Coded SVG Schema (`60s`):** Explains boundary rule with spatial contiguity.
  4. **Contrastive Worked Example / Counterexample (`45s`):** Shows exact boundary separation.
  5. **Ephemeral Constructed Recall (`60s`):** Private unaided formulation + self-check key concepts.
  6. **Minimal-Pair / Discrimination MCQ (`45s`):** Verified objective evidence (`assessmentActivityIds`).
  7. **Applied Vignette / Transfer Step (`60s`):** Short situational application + debrief.
  8. **Source & Limitations Card (`15s`).**

### Pattern B: Productive Failure & Myth-Dismantling (`productive_failure` — `PS-I` Sequence)
- **Best for:** Entrenched workplace myths and intuitive misconceptions (*making the wound bleed*, *squeezing puncture*, *recapping carefully*, *negative J0 = cured*). Grounded in **Sinha & Kapur (2021)** and **Metcalfe (2017)**.
- **Sequence (`~5 min`):**
  1. **Authentic Dilemma Exploration (`60s`):** Learner predicts or critiques a colleague's plausible intuitive reaction *before* seeing rules (confidence tagged optionally).
  2. **Peer Mental-Model Contrast (`45s`):** Engine surfaces two contrasting faulty intuitions vs reality without shaming.
  3. **Explicit Refutational Consolidation (`60s`):** Explains *what misconception misleads clinicians → what verified guideline establishes instead*.
  4. **Verification + Transfer Foil (`90s`):** Immediate re-test across two different settings (`cutaneous` vs `mucosal`).

### Pattern C: Scaffolded Worked-Example → Faded Progression (`faded_worked_example`)
- **Best for:** Procedural orientation chains, factual incident documentation without PII, and multi-condition fluid triage reasoning (`Renkl 2014`; `Sweller`).
- **Sequence (`~6 min`):**
  1. **Complete Worked Example + Self-Explanation Cue (`60s`):** 4 steps shown solved; learner answers *"Why was Step 3 necessary before Step 4?"* (`Bisra 2018` $g=0.55$).
  2. **Partially Faded Example (`60s`):** Steps 1–2 shown; learner fills Decision Step 3 (`faded_example`).
  3. **Independent Reconstruction (`60s`):** Scrambled `ordering` or `text_error_audit` solved unaided.
  4. **Source & Limitations.**

### Pattern D: Progressive Disclosure Case & Recovery Simulation (`progressive_case`)
- **Best for:** High-ambiguity clinical judgment, shift stress, interpersonal hierarchy pressure, and follow-up continuity barriers (`Cook 2010`; `Sim 2022`).
- **Sequence (`~6–8 min`):**
  1. **Setting Anchor (`15s`):** Explicit `Fictional Case` badge + clinical shift role.
  2. **Multi-Stage Branching Vignette (`3–4 min`):** Sequential cue reveals (`scenario_branch`) including at least one *non-punitive error-recovery arc*.
  3. **3-Step Structured Debrief (`60s`):** *What happened → Critical rule violated/upheld → Principle across wards*.
  4. **Principle Extraction Transfer Check (`45s`):** Decontextualized check verifying rule survives ward change (`Barnett & Ceci 2002`).

### Pattern E: Visual Vigilance & Spatial Comparison (`visual_vigilance`)
- **Best for:** Workspace sharps ergonomics, PPE activity matching, anatomical route barriers (`Lee 2023` Room of Errors; `Mayer 2020`).
- **Sequence (`~4–5 min`):**
  1. **2D SVG "Ward Room of Errors" Hunt (`90s`)** *(with accessible item-list switch)*.
  2. **Annotated Reference Comparison Diagram (`45s`):** Side-by-side unsafe vs compliant workspace (`Spatial Contiguity`).
  3. **Targeted Multi-Select / Classification Matrix (`60s`).**
  4. **Optional Peer Huddle Card (`Tier 2` — collapsible).**

### Pattern F: Adaptive Diagnostic Fast-Track / Cumulative Review (`diagnostic_sprint`)
- **Best for:** Returning staff nurses, module synthesis, and anti-expertise-reversal checks (`Kalyuga 2007`; `Brunmair & Richter 2019`).
- **Sequence (`~3–4 min`):**
  1. **3-Item Cross-Concept Pre-Check (`90s`, w/ optional Confidence):** Tests subtle boundaries immediately.
  2. **Dynamic Compression Branch:**
     - *Calibrated & Accurate (`3/3`):* Surfaces concise **High-Yield Boundary Reference Card** + 1 edge transfer case (`saves ~60% reading load!`).
     - *Missed or Overconfident:* Routes *only* to the exact missed objective's Refutational Card + Contrast Drill.

---

## 2. Cognitive Load Engineering & Screen Density Budgets

Nursing learners access SANAD on mid-range smartphones during fatigued breaks or evening study (`Programme III B3`). Working memory bandwidth is further taxed by bilingual French–Arabic medical decoding.

| UI Element | Hard Ergonomic / Cognitive Budget | Scientific Grounding |
|---|---|---|
| **Explanatory prose card** | Max **65 words** (FR/EN) or **55 words** (AR); max **3 short sentences** per card; progressive disclosure via `"Expand detail / Voir la nuance"` if deeper context exists. | Mayer *Segmenting* & *Coherence* Principles |
| **Worked example / vignette stem** | Max **80–95 words**; lead with focal role + anatomical/fluid cues bolded cleanly (no decorative backstory). | Sweller extraneous load minimization |
| **Activity prompt stem** | Max **35 words** for recall/MCQ stems; clear explicit question stem free of double negatives (`NOT ... EXCEPT`). | Psychometric item-writing hygiene |
| **Option labels (`MCQ` / `MultiSelect`)** | **3–5 options** max; parallel grammatical structure and equal length across key and distractors (eliminate `"longest option = right answer"` test-wiseness bug!). | Item validity + screen readability at **200% font scale** |
| **Feedback overlay** | Layered accordion: Lead 2-line `Outcome + Takeaway` visible immediately; deeper `Clinical Boundary + Source Locator` 1-tap expandable (`FeedbackDetails.tsx` refinement). | Shute (2008) chunked feedback |
| **Lesson duration ceiling** | Target **3–6 minutes** (`estimatedMinutes: 3..6`); max **10 learningSequence blocks** per micro-lesson. | Nursing shift micro-learning fit |

---

## 3. Multimedia, Visual Design & Bilingual RTL / Bidi Rules

### 3.1 Cognitive Theory of Multimedia Learning (Mayer, 2020) Operationalized
1. **Coherence (Strict Exclusion of Visual Fluff):** ZERO decorative stock photos, celebratory confetti animations, or irrelevant nurse-holding-clipboard graphics. Every graphic must represent *structure*, *sequence*, *spatial risk*, or *boundary contrast*.
2. **Spatial & Temporal Contiguity:** Labels, short French/Arabic cues, and hazard callouts sit *directly on* SVG elements with callout leaders—never in separate scrolling legends below the graphic.
3. **Signaling:** Use numbered steps (`1, 2, 3`), contrasting stroke patterns (*solid safe vs dashed warning* + explicit icon markers, never color-only!), and visual arrows indicating causal direction.
4. **Motion Accessibility:** Any micro-animation (SVG arrow pulse, `CircleProgress`, `ProgressIndicator`) MUST bind `useReducedMotion()` from `react-native-reanimated`, snapping immediately to terminal static frames when reduced motion is active.

### 3.2 Bilingual Equivalence & Arabic RTL Architecture
Addressing verified findings from [Clinical Register](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md) and `A40`:
1. **Zero Silent Machine Translation & Zero French Fallback:** All content packs remain blocked from publication unless independent `bilingual_linguistic` review certifies semantic equivalence across **FR, EN, and AR** (`R1–R12`). Missing keys fail closed (`validation.ts`), never falling back silently to French inside an Arabic session.
2. **RTL & Mixed-Direction (`bidi`) Protection:**
   - Latin acronyms (`AES`, `TPE`, `PEP`, `HIV`, `HBV`, `HCV`, `J0`, `M1.5`, `4h`), citation IDs (`p. 13 §7.1`), and numeric durations embedded in Arabic RTL copy MUST wrap or isolate cleanly with Unicode bidirectional isolation or LTR inline styling + `fontVariant: ['tabular-nums']` (matching live pattern in [AesEventTimeline.tsx:78](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesEventTimeline.tsx#L78)), preventing `"4 ساعات"` or `"p. 13"` from inverting.
   - Process diagrams depicting temporal steps `1 → 2 → 3` either render mirrored RTL flow (`3 ← 2 ← 1`) or strictly top-to-bottom vertical flow (`AesEventTimeline`)—vertical flow is **preferred** because timeline top-to-bottom chronology stays universally intuitive across FR, EN, and AR!
3. **Bilingual Term Peek (`Family K`):** Every highlighted medical noun (`peau lésée`, `sérologie`, `garrot`, `AT/MP`) can display an optional non-intrusive gloss chip (`[FR / AR]` cross-anchor), slashing cognitive translation friction for Tunisian nursing students transitioning from French lectures to Arabic care dialogue.

---

## 4. Mandatory Clinical & Governance Editorial Rules Per Lesson

Every authored lesson passing through SANAD's pipeline MUST enforce:
1. **Role & Scope Disclaimer:** Clinical lessons explicitly distinguish **educational conceptual rules** from **individual medical triage / emergency self-treatment** and include direct cross-links (`reference_card` / `warning`) noting that SANAD never prescribes PEP or replaces hospital referent physicians.
2. **Evidence Precision:** If a source supports *only* one clause (e.g., Guide §7.1 lists 3 prohibited actions without listing `"press"` or giving pathophysiological reasons; Law `2004-63 Art. 23` covers confidentiality, *not* statutory reporting timelines), feedback and copy MUST preserve those exact bounds rather than extrapolating plausible clinical lore (`A17`, `A21`, `A40`).
3. **Tone Standards:** Strictly calm, collegial, empowering, and non-punitive (`Tlili 2022` safety culture). Never frame errors as negligence, incompetence, or personal failure.

---

# SANAD Academy — Deliverable 6: Adaptive Learning Specification
## Explainable, Deterministic, Offline-First Personalization Architecture

---

## 1. Design Philosophy: Transparent Adaptation Without Cloud AI

Conventional "adaptive EdTech" often relies on opaque neural networks or server-side collaborative filtering. In professional healthcare education—especially on an offline, privacy-sensitive mobile platform—opaque black boxes are **architecturally unsuitable** and **educationally dangerous**:

1. **Explainability Requirement:** If SANAD tells a nurse *"Review excluded biological fluids before taking the scenario"*, the clinician must see **why** (*"2 misses on visible-blood conditionalities"*), never an inscrutable AI score.
2. **Cold-Start & Small-Corpus Reality:** SANAD begins with ~19–35 core nursing concepts (`Module 1–5`) and zero pre-existing psychometric cloud logs. Classical **Bayesian Knowledge Tracing (BKT)** (`Corbett & Anderson, 1995`) suffers parameter non-identifiability and degenerate EM convergence on sparse small-sample logs, and **2PL/3PL IRT** requires `N≥200–500` calibrated pre-runs per item.
3. **Safety Boundary Constraint:** Adaptation alters **pedagogical pacing, contrast selection, scaffolding depth, and revision queue order**. Adaptation MUST NEVER suppress mandatory safety warnings, conceal unresolved clinical-disclaimer banners, or lock emergency reference lessons behind rigid pass gates (`ADR-02` open navigation preserved!).

---

## 2. Classification of Learner Evidence Signals

| Category | Signals & Sources | Permissible Adaptive Use |
|---|---|---|
| **Legitimate Automated Signals** | • **Immutable first-attempt outcomes** per objective & concept (`firstAttemptOutcome`)<br>• **Distractor error category tags** (`err_fluid_exception`, `err_at_vs_medical`, `err_mucosal_antiseptic`)<br>• **Minimal-pair confusion matrix** (`confusedWithConceptId`)<br>• **Hint usage flag** (`usedHint`) & **Retry trajectory** (`attemptsUntilCorrect`)<br>• **Optional self-reported confidence** (`guessing`, `moderately_sure`, `very_sure`)<br>• **Scenario decision node tiers** (`optimal`, `recoverable_detour`, `critical_misstep`)<br>• **Delayed verification outcomes** across sessions (`lagDays > 0`)<br>• **Explicit learner goal/mode toggle** (`quick_review`, `full_lesson`, `fast_track_precheck`) | Prioritizing revision items, selecting contrasting minimal pairs, triggering diagnostic fast-tracks (pre-check), adding/fading worked examples, adjusting DSR spaced stability. |
| **Noisy / Weak / Ambiguous Signals** *(Use with extreme caution or cap as soft heuristics only!)* | • **Raw screen dwell time** (a nurse may be called to a patient bedside while the app sits open!)<br>• **Same-item immediate retry correctness** (reflects working-memory button switching 5s later, NOT concept retention)<br>• **Tapping "Reveal model answer" on `constructed_recall`** (proves engagement only)<br>• **Raw lesson open counts** (`viewedModuleIds`) | Screen time > 5 min treated strictly as `"paused/interrupted"`, never failure. Very fast incorrect taps (`<1.8s`) gently prompt `"Take a moment — read the cue carefully"` without penalty. Immediate retry excluded from stability inflation. |
| **Prohibited / Invalid Signals** *(Must NEVER drive adaptation or tracking!)* | • **Parsing private `constructed_recall` free text** via keyword heuristics or regex<br>• **Data from Pillar 1/2 (`nurse_incidents`, `care_plans`)**<br>• **Time-pressured accuracy ratios** | Text stays strictly uncaptured (`ConstructedRecallActivityRenderer`). Incident capture stays completely blind to Academy. |
| **Human-Only Decisions** | • **Real ward competency certification** (`Miller Does`)<br>• **Resolution of clinical protocol conflicts** (`C-1`, `CR-Q02`, `G-1`, `F-1`, `H-1`)<br>• **Remediation of recurrent psychological/safety-culture trauma** | Handled exclusively by ISSI instructors, supervising clinicians, and *Médecins du Travail*. |

---

## 3. Offline Learner-State Model (`PFA + Beta-Binomial + DSR`)

Rather than unidentifiable 4-parameter BKT or heavy neural networks, SANAD computes an ultra-lightweight, transparent **Per-Concept & Per-Objective State Vector** in pure TypeScript:

```typescript
export interface ConceptAdaptiveState {
  conceptId: string;
  // Beta-Binomial Empirical Mastery Estimate (interpretable, zero-sample safe)
  priorAlpha: number;           // Default 1.0 (uninformative neutral prior)
  priorBeta: number;            // Default 1.0
  weightedSuccesses: number;    // Unassisted first-attempts weighted > hint/retry successes
  weightedFailures: number;     // High-confidence misses weighted > guessing misses
  // Discrimination & Error Footprint
  activeErrorTags: Record<string, number>;      // Error tag -> recent count
  confusedPairs: Record<string, number>;        // Partner conceptId -> swaps count
  highConfidenceMissCount: number;              // Metcalfe hypercorrection trigger
  // Spaced Retention Dynamics (DSR / FSRS-lite)
  stabilityDays: number;        // Expected time for retrievability to decay to 90%
  difficulty: number;           // Bounded [1.0 .. 10.0], adjusted by local item outcomes
  lastVerifiedAtIso: string | null;
  lastVerificationKind: 'immediate' | 'delayed' | 'transfer_scenario' | null;
}
```

### Why Beta-Binomial + Weighted PFA Excels Offline
1. **Zero Cold-Start Instability:** From interaction `0`, empirical competence probability is cleanly $\hat{p} = \frac{\alpha_0 + S}{\alpha_0 + \beta_0 + S + F}$, accompanied by explicit **epistemic uncertainty** (`width` of Beta credible interval)—distinguishing *"50% after 1 trial"* from *"50% after 6 inconsistent checks"*!
2. **Differential Signal Weighting (Aligned with PFA, Cen et al. 2006):**
   - First-attempt unassisted correct (`no hint`): `S += 1.0` (`+1.25` on delayed/transfer check!).
   - Correct *with* hint (`usedHint`): `S += 0.4` (prevents inflating unassisted competence).
   - Retried same-item immediate success: `S += 0.1` (`retryResolved` logged, stability NOT boosted).
   - Incorrect (`guessing`): `F += 0.8`.
   - **High-Confidence Error (`very_sure` + `incorrect`)**: `F += 1.5` AND sets `hypercorrectionFlag = true` (`Metcalfe 2017`) → elevates item to highest gentle contrast priority!
3. **100% Explainable UI Projection:** Translates math directly into human-honest status:
   - Never displays fake decimals like `"78.4% Mastered"`. Instead projects discrete, defensible evidence tags (`Untested`, `Needs Review`, `Emerging Consistency`, `Verified Across Contexts`, `Due for Refresh`).

---

## 4. Concept Dependency Graph (Prerequisite-Aware Without Rigid Lockouts)

Modules remain **freely browseable** (`ADR-02` public access), yet the **Concept Dependency DAG** lets the adaptive router recommend prerequisites cleanly when breakdown occurs:

```mermaid
flowchart LR
  C1["AES Definition & Exposure vs Disease"] --> C2["Exposure Routes (Percutaneous / Mucosal / Damaged Skin)"]
  C1 --> C3["Biological Fluids & Visible-Blood Rule"]
  C2 --> C4["Immediate Response Route Separation (Cutaneous vs Mucosal Boundary)"]
  C2 --> C5["Prohibited Gestures Exclusion (Guide §7.1)"]
  C1 --> C6["Factual Reporting vs Official Legal AT/CNAM Separation"]
  C3 --> C7["Referent Physician Risk Assessment Boundary"]
  C4 --> C7
  C6 --> C7
  C7 --> C8["Risk-Dependent Follow-Up Continuity (Non-Universal Schedules)"]
  C5 --> C9["Workspace Sharps Safety & Recapping Prevention"]
  C2 --> C9
```

**Soft-Prerequisite Remediation Rule:** If a learner attempts `C4` (`Immediate Response Route Separation`) or `C7` (`Referent Physician Boundary`) and fails an item tagged with underlying misconception `C2` (`confuses damaged skin vs intact skin`), the router does **not lock them out**—it dynamically offers a **60-second "Quick Anchor Bridge" card** from `C2` right inside their flow, explaining *"Because route distinction shapes next care boundaries, reviewing this 1-minute comparison first will clarify Step 2."*

---

## 5. Deterministic Adaptation Rules & Routing Flows

The policy engine evaluates five ordered, pure deterministic rules (`adaptEngine.ts`):

1. **Rule 1 — Pre-Check Compression (Anti-Expertise Reversal, Kalyuga 2007):**
   - *Trigger:* Learner chooses *"Experienced / Quick Check"* OR scores `3/3` calibrated correct on optional module diagnostic pre-check.
   - *Action:* Compresses basic narrative prose cards into a crisp 1-screen **Verification Summary** + advances learner straight to higher-order `Analyze` / `Scenario Transfer` cases (`Pattern F`). Mandatory clinical-boundary & disclaimer cards stay **unskippable**.
2. **Rule 2 — Misconception-Driven Contrast Injection (Error-Responsive Teaching):**
   - *Trigger:* Learner submits an incorrect response carrying `errorTag` (e.g., `err_mucosal_antiseptic` or `err_bleed_myth`) OR selects two swapped concepts in `matching`/`minimal_pair`.
   - *Action:* (a) Displays distractor-specific elaborative explanation immediately; (b) schedules an isomorphic **Minimal-Pair Contrast (`#8`)** or **Refutational Anchor (`#16`)** 2–3 steps ahead in the current session so correction consolidates beyond passive reading.
3. **Rule 3 — High-Confidence Error Recovery (Metcalfe Hypercorrection Priority):**
   - *Trigger:* `confidence === 'very_sure'` AND `outcome === 'incorrect'`.
   - *Action:* Surfaces non-judgmental calibration reflection prompt + pins the underlying concept at **Priority Rank #1** in spaced/end-of-session verification queue (`targetLag: next break / +1 day`).
4. **Rule 4 — Scaffolding Insertion After Sequential Failure (`Progressive Scaffolding`):**
   - *Trigger:* ≥2 consecutive misses on independent `Apply`/`Analyze` items linked to the same objective.
   - *Action:* Temporarily lowers demand from independent testing to a **Faded Worked Example (`#14`)** or **Menu-Based Self-Explanation (`#13`)** ("Step back and inspect one solved example first"), preventing frustration spiral (`CLT`).
5. **Rule 5 — Spaced Interleaved Maintenance & Retrieval Balance:**
   - *Trigger:* Cross-session return (in Opt-In Persistence) OR end-of-module review when `>= 2` concepts share a `confusableGroupId` and have aged past target `Retrievability`.
   - *Action:* Builds a 3–5 item mixed sprint alternating confusable concepts (`Brunmair & Richter 2019`), prioritizing overdue safety-critical concepts (`severityWeight = critical`).

---

## 6. Adaptive Transparency Card (Learner-Facing UX Rule)

Every adaptive suggestion renders an explicit, single-line plain-language **Transparency Caption** in FR/AR/EN:
- *Example (FR):* `« Suggéré car une confusion fréquente existe entre compte rendu factuel et déclaration AT/MP lors de l'exercice précédent. »`
- *Example (AR):* `« مقترح لأن التمرين السابق أظهر التباسًا شائعًا بين التوثيق الوقائعي والتصريح الإداري لحادثة شغل. »`
- Learners can always dismiss or override any adaptive suggestion ("Browse all modules freely"), preserving **SDT Autonomy**.

---

# SANAD Academy — Deliverable 7: Feedback and Remediation Specification
## 4-Layer Elaborative Feedback Architecture & Error-Responsive Remediation

---

## 1. Theoretical Foundations & Empirical Mandate

Simple *"Correct / Incorrect"* (**Knowledge of Results — KR**) or bare *"The answer is B"* (**Knowledge of Correct Response — KCR**) leaves substantial clinical learning on the table. Synthesizing **Hattie & Timperley (2007)** ($d=0.79$ overall vs $d \approx 0.12$ for self-level praise), **Van der Kleij et al. (2015)** ($k=40$ studies: elaborative feedback $ES \approx 0.49$ beats KR/KCR on higher-order reasoning), **Shute (2008)**, and **Metcalfe (2017)** yields four binding engineering mandates for SANAD:

1. **Zero Self-Praise / Zero Shame:** Omit empty cheers (*"Awesome job, rockstar nurse!"*) and punitive red error alarms. Live [ActivityShell.tsx:105](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ActivityShell.tsx#L105) rightly uses calm `palette.banners.info.border` on incorrect answers; extend this calm tone across every activity type.
2. **Operate Across Task, Process, and Self-Regulation Levels (`Hattie & Timperley, 2007`):**
   - **Feed Up (*Where am I going?*):** Anchor every answer check back to its bounded Learning Objective.
   - **Feed Back (*How am I going?*):** Diagnose *which reasoning step or conditionality clause* succeeded or misfired (`Process Level`), not merely which button was pressed.
   - **Feed Forward (*Where to next?*):** Offer a single concrete remediation move (`Self-Regulation Level`) or contrasting mini-drill.
3. **Hypercorrection Awareness (`Metcalfe, 2017`):** When a learner answers incorrectly after signaling high confidence (`very_sure`), deliver heightened **gentle explanatory anchoring**—clearly explaining *why* the common misconception feels convincing and what boundary overrides it.
4. **Chunked Cognitive Load (`Shute, 2008`):** Never dump a 250-word wall of explanation immediately upon error; structure feedback into **scannable, progressive layers**.

---

## 2. The 4-Layer Structured Feedback Contract

Extending existing `FeedbackSpec` in [types.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts) and [FeedbackDetails.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/FeedbackDetails.tsx):

| Layer | Visibility Default | Purpose & Exact Fields | Word Budget |
|---|---|---|---|
| **Layer 1: Immediate Diagnostic Observation** | **Always expanded post-submit** | • Outcome label (`Observed Match` / `Needs Re-examination` — calm neutral copy)<br>• Optional **Calibration Notice** (if `confidenceLevel` recorded)<br>• Selected **Distractor/Option Rationale** (`ActivityOptionFeedback.tsx`) explaining *why the chosen path misleads or applies* | `15–30 words` |
| **Layer 2: Core Rule & Process Takeaway** | **Always expanded post-submit** | • `correctiveTakeaway` (`What rule/process governs this situation?`)<br>• Concise contrast distinguishing the target boundary from its closest lookalike | `20–40 words` |
| **Layer 3: Clinical Boundary & Evidence Anchor** | **Collapsible 1-tap drawer** (`Expanded` by default on `critical_misstep` or high-confidence miss!) | • `clinicalBoundary` (`What this educational check does NOT prescribe or diagnose`)<br>• Interactive `glossaryTermIds` pills (AMBOSS-style inline preview)<br>• Verified `sourceReferenceIds` + exact section locator (`Guide p. 13 §7.1`) | `20–45 words` |
| **Layer 4: Adaptive Feed-Forward Action** | **Dynamic CTA footer** | • `retryGuidance` (e.g., *"Try another context"* vs *"Step back to 1-min comparison"* vs *"Re-verify in tomorrow's review queue"*) | `1–2 crisp action buttons` |

---

## 3. Timing Strategy by Task Complexity (`Shute, 2008`)

| Learning Situation | Timing Policy | Rationale |
|---|---|---|
| **Fact, exclusion, fluid, privacy boundary (`MCQ`, `True/False`, `Cloze`)** | **Immediate post-submit** (never before explicit `"Submit"` tap!) | Prevents early encoding of unsafe myths (`Shute 2008`: immediate corrective feedback helps procedural/factual grounding and novice clarity). |
| **Pretesting Prediction Hook (`#11`)** | **Immediate transition into principle revelation** | Exploits `Kornell et al. (2009)` curiosity window while immediately stabilizing the true concept. |
| **Multi-Step Scenario (`scenario_branch`, `progressive_case`)** | **Dual-timing:** Natural narrative consequence immediately at each node; **rule consolidation & principle extraction delayed until terminal Debrief** | Preserves productive reasoning during the case (`Shute`: delayed explanation on complex problem-solving prevents spoon-feeding prematurely) while consolidating principle across nodes at the end! |
| **Constructed Recall (`constructed_recall`)** | **Self-paced reveal** (`"Reveal model answer"` after learner attempts free generation) | Preserves genuine unaided generation before exposing answer structure (`construct-then-compare`). |
| **Cumulative Interleaved Assessment (`#26`)** | **Configurable:** Default **Delayed End-of-Sprint Review (`3–5 items`)** with optional immediate toggle for novices | Mimics authentic decision-making flow without disrupting cross-item discrimination, then delivers holistic summary comparison across all 3–5 items (`Process + Self-Regulation`). |

---

## 4. Progressive Hint Escalation (Pre-Submission Scaffolding)

Instead of allowing unguided guessing ("tap A, retry, tap B, retry" — explicitly warned against by **Shute, 2008**):

1. **Hint Level 0 (Default):** Clean item stem + context cues.
2. **Hint Level 1 (*Process Cue*, optional 1st tap on `"Need a hint?"`):** Asks a focusing Socratic pointer without revealing answer text (*"Ask first: Is the biological fluid visibly stained with blood, and is the exposed skin barrier intact?"*). Marks `usedHint = true` transparently.
3. **Hint Level 2 (*Principle Anchor*, optional 2nd tap):** Displays the relevant compressed rule diagram or 1-sentence guideline rule (*"Guide p.10 & DSSB p.35 distinguish blood-free urine/saliva unless visibly blood-contaminated"*), allowing the learner to apply that rule to the specific scenario stem themselves!
4. **Never auto-solve:** Even at Level 2, the learner must execute the final discrimination step before feedback confirms.

---

## 5. Distractor-Specific vs Rule-Derived Feedback Patterns

- **Hand-Authored Distractor Rationales (`optionFeedback`):** Mandatory on all high-stakes MCQs/Multi-Select items (especially `clinical_sensitive` and legal-boundary items). Every distractor maps to a **real documented nursing misconception** (`Belgacem`, `Kacem`, `Baraketi`) and prints why that specific belief breaks down cleanly (`"Squeezing or making the puncture bleed is cited among prohibited gestures on p.13 §7.1; selecting it shows how intuitive 'flushing' assumptions conflict with the Guide"`).
- **Rule-Derived Structured Diagnostics:** For `ordering`, `matching`, `classification_matrix`, and `visual_hazard_hunt`, the runtime computes deterministic diagnostics automatically:
  - **`Ordering` Inversion Detector:** Highlights the exact pair placed out of order (*"Notice you placed documentation before clinical orientation..."*) rather than saying `"Order incorrect"`.
  - **`MultiSelect` / `HazardHunt` Split:** Separates **Omissions** (*"Missed 1 critical boundary"*) from **Commissions** (*"Flagged 1 safe practice as unsafe"*).
  - **`Matching` Swap Detector:** Names confused roles directly (*"You assigned 'Formal AT/MP filing' to SANAD exposure capture"*).

---

## 6. Post-Error Remediation Micro-Loops

When a learner fails an item (`firstAttemptOutcome === 'incorrect'`):

```mermaid
flowchart TD
  Miss["Incorrect Attempt"] --> CheckType{"Severe or Repeated Error?"}
  CheckType -->|"1st Miss, Low/Mod Confidence"| LayerLoop["Show 4-Layer Distractor Rationale -> Allow Non-Punitive Retry OR Continue"]
  CheckType -->|"Very Sure Miss (Hypercorrection) OR 2nd Miss on Same Concept"| DeepLoop["Deliver Refutational Contrast Anchor + Minimal-Pair Re-check"]
  DeepLoop --> NextStep["Queue Variant Isomorphic Item 2–3 Steps Later + Elevation in Spaced Queue"]
  LayerLoop --> VariantCheck["Never Count Identical Immediate Retry as Long-Term Retention"]
```

---

## 7. Non-Negotiable Clinical Safety & Source-Attribution Rules in Feedback

1. **Zero Extrapolated Mechanisms:** Feedback MUST NOT invent biological mechanisms or unverified numeric minutes (e.g., never explain *why* tourniquet harms tissue unless an approved Tunisian clinical reference states it; never state `5 min` vs `15 min` ocular irrigation prior to `CR-Q02` physician sign-off!).
2. **Persistent Scope Guard:** Whenever a feedback drawer touches care timing, antiseptics, serology (`anti-HBs`), or legal reporting, display the invariant `clinicalBoundary` badge linking to institutional/referent physician confirmation.
3. **Calm Dignity Preserved:** Replace red `X` blame symbols with amber/cobalt informative markers (`palette.banners.info`) and collegial wording in FR, EN, and AR.

---

# SANAD Academy — Deliverable 8: Assessment and Mastery Specification
## Kane-Validated Evidence Separation, Non-Overclaiming Progress & Psychometric Integrity

---

## 1. Foundational Principle: Interpretive Restraint (`Kane, 2013`; `Miller, 1990`; `Moore, 2009`)

Following **Kane's (2013) Argument-Based Approach to Validity**, test validity is **NOT** a property of a quiz question—it is the soundness of the **Interpretive and Use Argument (IUA)** linking an observed mobile response to the real-world claim being made. The validation burden scales proportionally with claim ambition.

In live SANAD ([learning-engine.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learning-engine.ts), A29/A39/A40), earlier overclaims (`demonstrated`, `mastered`) were rightly eliminated in favor of `'correct_response_observed'` and `'ungraded'`. Yet current live code still mixes *retry-resolved* and *first-attempt* outcomes in `attemptCount`/`correctCount`, keeps scenarios wholly ungraded, and tests each core objective with **only 1 single item**.

To solve this scientifically across **Miller's (1990) Pyramid** and **Moore's (2009) 7-Level Outcomes**:

- SANAD operates strictly within **Knows** (factual/conceptual recall) and **Knows How** (vignette discrimination, sequencing, boundary application, contextual reasoning).
- SANAD **CANNOT and MUST NEVER claim** **Shows How** (physical psychomotor dexterity/PPE donning/sharps disposal skill — requires supervised OSCE/skill lab) or **Does** (actual ward practice adherence — *Moore Level 5–7*).

---

## 2. The 8-Tier Learning Evidence Ladder (Replacing Ambiguous "Completion/Mastery")

SANAD MUST separate eight epistemically distinct evidence levels internally and surface honest, plain-language labels to learners:

| Tier | State Label (Internal / UI) | Exact Observational Evidence Required | What It Warrants Claiming | What It Strictly DOES NOT Warrant |
|---|---|---|---|---|
| **0. Unseen** | `unseen` (`"Not opened yet"`) | Zero views or attempts on content/objective. | None. | Ignorance (nurse may already know rule clinically). |
| **1. Exposure / Read** | `content_viewed` (`"Reviewed material"`) | Learner scrolled/read lesson prose, diagrams, or worked examples without submitting checks (`openedLessonIds`). | Learner *encountered* the resource (`Moore Level 1 Participation`). | Understanding, recall, or agreement. |
| **2. Ungraded Active Participation** | `ungraded_participated` (`"Practiced privately"`) | Learner revealed model answer in private `constructed_recall`, completed pretesting hook, or walked scenario without graded check (`ungraded`). | Active mental engagement occurred (`completed` in A29/A40). | Accuracy, retention, or correct reasoning. |
| **3. Hint/Retry-Assisted Response** | `assisted_correction` (`"Corrected with guidance"`) | Learner reached expected answer *only after* 1+ incorrect attempts or hint reveal inside the current session. | Learner successfully processed corrective feedback during practice. | Unassisted recall or future retention. |
| **4. Immediate First-Attempt Match** | `first_attempt_observed` (`"Answered correctly in session"`) | First unassisted attempt (`sessionAttemptNumber === 1 && !usedHint`) matched expected answer immediately post-reading. | Correct **immediate discrimination** (`Knows` baseline under low lag). | Multi-day durability or transfer outside cue. |
| **5. Multi-Format / Context Consistency** | `multi_context_consistent` (`"Consistent across formats"`) | First-attempt unassisted match observed across **≥2 distinct formats/settings** (e.g., MCQ discrimination + Case/Classification/Audit) for the same concept. | Robust conceptual rule schema beyond single-question memorization (`Knows → Knows How`). | Long-term forgetting immunity (`>7 days`). |
| **6. Delayed Retention Stability** | `retained_after_delay` (`"Recalled after delay"`) | Unassisted first-attempt correct recall on a **fresh or interleaved variant item ≥24h–7+ days** after prior verification (requires Opt-In persistence). | Empirical **durable retention** resisting short-term decay (`Rawson & Dunlosky 2011`). | Autonomous real-ward psychomotor compliance. |
| **7. Scenario Transfer** | `scenario_transfer_verified` (`"Applied in case transfer"`) | Optimal/safe branching navigation across `scenario_branch` + correct **Cross-Context Principle Extraction Check (`#29`)** (`Barnett & Ceci 2002`). | Transfer-ready **educational reasoning** (`Knows How`) across ambiguous ward pressures. | **NEVER clinical competence (`Shows How` / `Does`)**! |
| *(Boundary)* **8. External Clinical / Professional Competence** | *OUT OF ENGINE SCOPE* | Observed physical practice, ISSI OSCEs, hospital occupational-health audits (*Moore Level 4–7*). | Clinical certification / real-world competence. | **Permanent hard ceiling outside SANAD.** |

> [!CAUTION]
> **Critical Regression Prevention:** Completing a lesson in [learner-progress.ts:204-219](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts#L204-L219) currently marks `'completed'` whenever ALL lesson activities exist in `completedActivityIds`, **even if every single MCQ was answered wrong** (if `allowRetry: false`) or merely `'ungraded'`! Under this upgraded specification, UI badges must cleanly distinguish **"Sections & Practice Completed"** (`Participation`) from **"Checks Verified Unassisted"** (`Assessment Evidence`).

---

## 3. Immutable `firstAttemptOutcome` Contract (Reconciling Batch 15 & Live Code)

Resolving the historical conflict documented in Batch 15 Master Audits vs Batch 8/A2–A39:
- Inside any single lesson or drill encounter (`encounterId`), the **very first unassisted submission (`sessionAttemptNumber === 1`)** writes an **immutable record** into `firstAttemptHistory[]`.
- Subsequent immediate retries (`"Try again"` in `ActivityShell`) remain welcome and encouraged for learning with feedback (`retryPolicy: { allowRetry: true }`), updating `retryResolved` status for learner encouragement **without mutating or overwriting the first-attempt diagnostic record** used for adaptation and delayed spacing.
- When an item returns days later in spaced revision, a **new `encounterId`** opens—Ideally serving an **isomorphic variant item (`variantGroupId`)** targeting the *same underlying concept with fresh surface context*, eliminating memorized option-letter recall (`"Wait, was the right answer C?"`).

---

## 4. Five Purpose-Built Assessment Modes

1. **Diagnostic Pre-Check (Low-Stakes Adaptive Routing):** Short 3-item optional check before a module (`Pattern F`) detecting prior knowledge (for experienced clinicians) and latent dangerous myths (`Pretesting`). Results guide pathway compression/routing without penalizing profile aesthetics.
2. **Formative Embedded Checks:** In-lesson checks paired with immediate 4-layer elaborative feedback (`Deliverable 7`) and optional pre-answer Confidence toggle.
3. **Criterion-Referenced Objective Verification (`assessmentActivityIds`):** Carefully reviewed high-discrimination items linked explicitly per `LearningObjective`. Core objectives must move from **1 item per objective** (live `modules.ts`) to **≥2 varied items + 1 isomorphic revision variant** so passing isn't confounded by single-item quirks.
4. **Cumulative & Interleaved Retention Reviews:** Mixed 3–5 item cross-module checkouts probing confusable boundaries (`routes`, `fluids`, `legal vs clinical`).
5. **Contextual Case Transfer Assessments (`scenario_branch` + `#29`):** Evaluates whether a learner handles multi-factor ward pressures AND extracts the invariant safety rule afterward.

---

## 5. Evaluating Open / Constructed Responses Safely Offline

Why automated free-text scoring fails SANAD: Tunisian nurses mix **French medical terms (`AES`, `peau lésée`), Modern Standard Arabic (`التعرض المهني`), abbreviations, and spontaneous spelling variants**. Deterministic keyword matching creates systematic false negatives and misgrades fluent reasoning.

**The Safe Offline Solution (Evolution of `v1.3.1`):**
1. Keep free-text `constructed_recall` strictly **private, ungraded, cleared on blur/background** ([ConstructedRecallActivityRenderer.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ConstructedRecallActivityRenderer.tsx)).
2. Enhance the post-reveal view with **2–3 Neutral Self-Comparison Concept Checkboxes** (*"Did your response mention: [ ] Factual description of event, [ ] No patient identifiers, [ ] Distinction from statutory HR declaration?"*).
3. Pair immediately with an objective **Menu-Based Discrimination or Self-Explanation Check (`#13`)** (`v1.3.1` pattern refined), letting the learner capture free generation benefits *and* capturing clean diagnostic assessment data objectively without NLP fragility.

---

## 6. Item Quality & Psychometric Governance Boundaries

Even well-reviewed items fail in real populations (ambiguous distractors, accidentally obvious longest option, misread Arabic modifiers). **During authorized opt-in PFE/pilot evaluations (using external `SND-XXX` evaluation datasets — NEVER silently profiling real ward users in production without ethics approval!)**, assessment designers evaluate:
- **Item Facility ($p$-value):** Ideal formative target `0.35–0.85`; flag >`0.95` items on pre-tests (ceiling effect / too trivial) and <`0.20` items (ambiguous wording or trick stem).
- **Item Discrimination (Point-Biserial $r_{pb}$ or Upper/Lower 27% Index):** Flag any item with negative discrimination ($r_{pb} < 0.15$), which indicates high-knowledge nurses are systematically misinterpreting wording!
- **Distractor Efficiency:** Inspect selection frequency across options; non-selected distractors (`<5%` chosen) carry zero diagnostic value and inflate reading load (`Cognitive Load`), flagging them for rewrite.
- **Locale Differential Item Functioning (DIF) Check:** Compare **French vs Arabic** accuracy per item during PFE cognitive debriefing (`N=5–10`) and pilot (`N=10–15`) (`APPROVED_SCOPE §5.2`)—a sharp drop in Arabic score on the exact same concept exposes **translation ambiguity or RTL bug** cleanly!

---

# SANAD Academy — Deliverable 9: Retention and Revision Specification
## Forgetting Mitigation, Algorithmic Spaced Scheduling, Interleaving & Versioning Integrity

---

## 1. Scientific Diagnosis of Current SANAD Retention Architecture

Inspecting live [learning-engine.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learning-engine.ts) and [learner-progress.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts) reveals **five critical structural limitations** preventing durable retention:

1. **Volatile Session Trap (A38):** Pure in-memory Zustand drops all progress when the app process is killed/restarted (`byContentVersion`). Consequently, `DEFAULT_ACADEMY_REVISION_CONFIG = { intervalsDays: [1, 3, 7, 21] }` **cannot execute Day +1, +3, +7, or +21 checks in real life** unless progress survives across sessions!
2. **Same-Day Revision Rejection (`learner-progress.ts:176`):** `if (dueTime > attemptTime) return state;` silently ignores revisions attempted *before* `+1 day` (`Revision` calls fail if user proactively reviews early), and [AcademyLessonReaderScreen.tsx:142-147](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx#L142-L147) routes completions to `recordMeaningfulRevision` *only* when opened specifically via `params.revision && params.objectiveId`—meaning recalling the same concept later inside another scenario fails to credit revision stability!
3. **Single-Check Premature Spacing:** One accidental `'correct'` guess promotes an objective straight onto `[1, 3, 7, 21]`-day growth (`recordObjectiveAssessment`) without requiring **successive relearning criterion** (**Rawson & Dunlosky, 2011**: ~3 initial criterion retrievals + spaced re-retrievals optimize long-term 1–4 month durability).
4. **Identical Item Recycling:** Current `AcademyRevisionScreen` routes right back to the exact same `lessonId` & same 1 MCQ—creating **item-position familiarity** rather than genuine concept retrieval (**Transfer-Appropriate Processing**).
5. **Uninterleaved Review Queue:** `getRevisionRecommendations` outputs flat buckets (`incorrect` → `weak_objective` → `scheduled`) without grouping **confusable lookalikes** (**Brunmair & Richter, 2019**: discriminative interleaving yields $g=0.67$).

---

## 2. Spaced Repetition Algorithm Evaluation (SANAD Constraints)

Evaluating algorithms across SANAD's offline constraint, compact nursing curriculum (`15–40` core concepts, *NOT* 10,000 Anki anatomy cards!), and small cold-start history:

| Algorithm | Mathematical Behavior | Pros for SANAD | Cons / Limitations for SANAD | Verdict |
|---|---|---|---|---|
| **1. Fixed Expanding Intervals (`[1, 3, 7, 21]` live baseline)** | Rigid step ladder advancing on `'correct'`, resetting `count = 0` (`+1d`) on `'incorrect'`. | Zero-state simplicity; completely predictable; zero floating-point drift; matches `Cepeda 2006` expanding principle. | Ignores actual **delay elapsed** (`reviewing at day 18` resets or leaps blindly identically to day 3), ignores item difficulty or confidence, drops back completely to zero (`1d`) on a single slip ("lapse cliff"). | **Keep as P1 fallback** (fix early-review handling & step-down rule!) |
| **2. Leitner Boxes (Deterministic)** | Discrete boxes (`1d`, `3d`, `7d`, `14d`, `30d`), promotes +1 box on correct, drops 1–2 boxes on miss. | Very easy to visualize calmly (*"Box 1–4"*). | Same time-elapsed blindness as fixed intervals; coarse steps. | Superseded by DSR-lite |
| **3. Classic SM-2 (1987)** | Ease Factor `EF` initialized at `2.5`, modulated by `0–5` subjective rating; multiplies interval exponentially. | Decades of historical field use. | Known **"ease hell"** bug (repeated misses lock `EF` at `1.3` permanently); weaker recall probability calibration (`srs-benchmark`); confusing 0–5 UI grading scale. | **Do NOT adopt SM-2** |
| **4. FSRS-lite / DSR Memory Model (Ye et al., `Open Spaced Repetition`)** | Explicit 3-variable state: **Difficulty ($D \in [1,10]$)**, **Stability ($S$ days for $90\%$ recall)**, **Retrievability ($R(t) = (1 + F \cdot t / S)^C$)**. | Outperforms SM-2 significantly on **RMSE & Log Loss** in `srs-benchmark` (**~20–30% fewer reviews** at identical retention!); gracefully handles **early or late reviews** naturally because $S$ updates from actual elapsed $t$ & current $R(t)$; uses simple **3-grade/outcome mapping** (`Miss/Guessed`, `With Effort/Hint`, `Clear Unassisted`)! | Full ML weight optimization needs longitudinal logs—**solved cleanly offline** by shipping validated **default FSRS parameter priors** (`P2`) instead of per-user gradient descent until large anonymous datasets exist! | **`Recommend P2 Target Engine`** (paired with opt-in local storage) |

### Hybrid Calibration Inside DSR-Lite for Healthcare Safety
- **Clinical Severity Floor Weighting:** Safety-critical concepts (`prohibited gestures`, `mucosal vs cutaneous route`, `factual vs AT separation`, `sharps recapping ban`) carry `targetRetentionThreshold = 0.92` (`vs 0.85` general background), scheduling maintenance checks slightly earlier without anxiety.
- **High-Confidence Error Override:** A `very_sure + incorrect` slip (`Metcalfe 2017`) drops Stability sharply ($S \leftarrow \max(1.0, 0.35 S)$) and tags the item immediately, whereas a gentle minor slip after a long 21-day success softens lapse penalty ($S \leftarrow 0.5 S$ rather than wiping to Day 0).
- **In-Session Provisional Verification (`Rawson & Dunlosky 2011`):** Within any initial lesson/module session, a concept only enters spaced stability `$S \ge 1\text{ day}$` after **2 distinct unassisted observations** (e.g., lesson discrimination item + end-of-lesson/transfer foil) rather than 1 lucky tap!

---

## 3. Cumulative Interleaved Revision Queue Policy

When generating a **3–5 item Revision Sprint** (replacing single-lesson link jumps in `AcademyRevisionScreen`):

```
Priority Score(concept) =
    40 * safetyCriticalFlag
  + 35 * hypercorrectionMissFlag
  + 25 * (1 - Retrievability(t))      // Decayed / overdue stability
  + 15 * activeConfusionPairBonus     // Pulls confusable partner alongside weak item!
```

1. **Contrastive Pairing Guarantee (Brunmair & Richter, 2019):** Whenever a concept from a `confusableGroup` (e.g., `urine_non_hematic`) enters the top 3 revision slots, the queue **automatically includes 1 fresh variant from its confusable twin** (`urine_visible_blood` or `saliva_vs_blood`) inside the *same* 4-item sprint, forcing active discrimination rather than passive yes/no guessing!
2. **Surface Variant Rotation:** Scheduler cycles through `variantActivityIds[]` mapped to that objective (`MCQ → Minimal Pair Contrast → Ordering/Cloze → Case Vignette`), never repeating the identical memorized question consecutively unless no variant exists.
3. **Calm Workload Budget:** Caps daily recommended revision sprints at **4–5 items (`~3 min`)** with zero guilt/overdue red badges (`"3 concepts ready for a quick 3-minute refresh"`). Never accumulates terrifying "147 overdue cards!" backlogs that drive nursing burnout and abandonment.

---

## 4. Lesson & Content Version Compatibility Semantics

When bundled content packs advance (`v1.0.0 → v1.1.0 → v2.0.0` or clinical guidance updates, as verified across `v1.0.0` vs `v1.1.0`–`v1.3.1` in `modules.ts`):

| Change Classification | Triggers & Examples | Impact on Learner Progress & Spaced State |
|---|---|---|
| **`PATCH` (e.g., `1.0.0 → 1.0.1`)** | Typos, Arabic RTL punctuation fix, accessibility label improvement, added source URL metadata—zero clinical rule or objective meaning shift. | **100% Preserved.** Carry forward `stabilityDays`, `firstAttemptHistory`, and timestamps seamlessly. |
| **`MINOR` (e.g., `1.0.0 → 1.1.0`)** | Added non-contradictory worked example, new SVG diagram, supplementary practice activity, or non-clinical elaboration (`v1.3.1` pattern). | **Preserved with Soft Check Notice.** Prior objective stability remains valid; new practice items flagged subtly as `"New scenario added"` (`contentAddedBadge`). |
| **`MAJOR` (Clinical / Rule Change, e.g., `1.0.0 → 2.0.0`)** | Physician approval resolves `C-1`, `CR-Q02`, `F-1`, `G-1`, or `H-1` conflict, changing care durations, antiseptics, serology cutoffs, or role boundaries! | **Targeted Re-Verification Reset (`Clinical Safety Priority`).** ONLY affected objective IDs drop `lastVerificationValid = false` and move to top of queue with explicit neutral message: *"Guideline detail updated — take a 1-minute check on this updated rule."* Unchanged objectives preserve full history! |
| **`WITHDRAWN` (`status: 'withdrawn'`)** | Content retracted for clinical contradiction, legal change, or safety defect. | Immediately hidden from navigation/revision/search; associated historical state archived/superseded cleanly without displaying orphaned labels. |

---

## 5. Honest Trade-Off Analysis: Session-Only vs Opt-In Persistent Storage

Per programme rules and A38 verification, this specification **does NOT silently override** SANAD's current session-only posture ([learner-progress.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts)). Instead, it formalizes the architectural options for explicit user decision:

| Architecture Option | Scientific Retention Capability | Shared-Device / Tunisian Law `2004-63` Risk | Recommended Role |
|---|---|---|---|
| **Option A (Current Live Baseline): Volatile RAM Session-Only** | Supports **within-session** pretesting, progressive scaffolding, minimal-pair injection, interleaved review, and *previewing* provisional next-review dates (`A37/A38`). **Cannot track multi-day DSR decay across app close.** | **Minimal Risk:** Zero traces persist on ward tablet/phone after app restart; zero consent overhead. | **Keep as Default Zero-Friction Launch Mode (`P0/P1`).** |
| **Option B (Recommended Evolution): Dual-Mode — Anonymous Session Default + Explicit Opt-In Local Profile (SQLite Migration `13+`)** | Unlocks **full DSR spaced repetition (`+1d..+90d`), multi-day successive relearning, calibration history, and `MAJOR`-version safety re-check alerts** offline on personal phones. | **Managed Privacy Risk:** Requires explicit neutral explanation banner (*"Save spaced revision timing on this device only — never shared with employers or AES incident logs"*), strict SQL table isolation from `nurse_incidents`/`care_plans`, zero names/PIN option for shared devices, and instant **"Delete My Learning Data"** button (`Art. 32`/`45` hygiene). | **Recommend for Explicit User Decision Approval (`P2`).** |
| **Option C (Cloud Synced Learner Profile)** | Multi-device portability. | Triggers Law `2004-63` Art. 50–52 / INPDP authorization & backend maintenance outside PFE scope. | **`Defer Post-PFE (Scenario 5)`**. |

---

# SANAD Academy — Deliverable 10: Curriculum Gap Analysis
## Empirical Audit of Current Content, Coverage Deficits & Competency Expansion Blueprint

---

## 1. Current Production & Bundled State Verification ([modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts))

Direct structural audit of `BUNDLED_ACADEMY_CONTENT` (`sanad-academy@1.0.0`, `status: 'published'` at [modules.ts:4411](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L4411)) establishes a stark contrast between infrastructural richness and learner-visible reality:

- **Visible in Production (`loadBundledAcademy()`):** **0 core modules, 0 core lessons, 0 core activities, 0 glossary terms.** Only **1 supplementary lesson** (`lesson-active-retrieval` v1.0.0, 1 MCQ, `cognitiveLevel: 'understand'`) is live.
- **Bundled Supplementary Candidates (`draft`):** `v1.1.0` (`lesson-active-retrieval-v1-1`), `v1.2.0` (`lesson-active-retrieval-v1-2`), and `v1.3.1` (`lesson-active-retrieval-v1-3` — frozen SHA-256 baseline in [A40](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md)).
- **Core Curriculum (`5 modules`, `19 planned slots`):** All 5 modules remain `draft`: **12 substantive lessons** (`6` `under_clinical_review`, `6` `draft`; `10` `clinical_sensitive`, `2` `non_clinical`) and **7 unresolved placeholder slots**.

---

## 2. Granular Module-by-Module Structural & Pedagogical Audit

| Module | Slot / Lesson ID | Lifecycle & Sensitivity | Objective Cognitive Level | Current Activities | Pedagogical & Clinical Gaps Diagnosed |
|---|---|---|---|---|---|
| **M1: Understand AES** (`4/4` filled) | `lesson-aes-definition` | `under_clinical_review` / `clinical_sensitive` | `understand` | `1 MCQ` | No pre-check myth hook; no visual exposure-barrier diagram; only 1 recognition check. |
| | `lesson-aes-routes-categories` | `under_clinical_review` / `clinical_sensitive` | `understand` | `1 True/False` | **50% guess floor**; lacks `minimal_pair` contrasting *intact skin* vs *micro-lesion* vs *mucosa*; open `CR-22/CR-Q08` terminology gate. |
| | `lesson-aes-fluids-and-risk` | `under_clinical_review` / `clinical_sensitive` | `understand` | `1 MCQ` | Complex fluid exception rules (`DSSB p.35`) need a **Classification Matrix (`#10`)** across 6 fluids rather than 1 MCQ! Open `CR-12/17` & `F-1`. |
| | `lesson-aes-exposure-and-reporting` | `draft` / **`non_clinical`** | `apply` | `2 MCQs` | **Ready for unblocked P1 pedagogical upgrade!** Needs `text_error_audit` (`#19` scrubbing patient IDs/MRNs from factual log) & `matching` separating SANAD factual notes vs official AT/CNAM (`Loi 94-28` / `95-56`). |
| **M2: React Immediately** (`3/4` filled, `1` placeholder) | `lesson-immediate-response-boundary` | `under_clinical_review` / `clinical_sensitive` | `understand` | `1 True/False` | Verified Arabic mismatch bug (`هذه المتابعة` vs `cette distinction`); 50% guess floor; needs contrastive case vignettes separating routes without violating `CR-Q02`. |
| | `module-react-immediately-lesson-02` | `draft` / `clinical_sensitive` | `understand` | `1 MCQ` | Restricted solely to Guide *water + soap* phrasing; blocked on **`C-1/CR-01/CR-04`** (antiseptic choice, duration, sequence). Missing worked sequence + timeline after clinical approval. |
| | `module-react-immediately-lesson-03` | **UNRESOLVED PLACEHOLDER** | *None* | *None* | Ocular & mucosal irrigation blocked on **`CR-Q02/CR-03`** (`5` vs `10` vs `15` min conflict + ANSI 403 + OSHA omitting numeric duration in A18). Must prepare dual pedagogical template (`#11 Pretest` + `#16 Myth-critique` banning ocular antiseptics once signed off). |
| | `module-react-immediately-lesson-04` | `draft` / `clinical_sensitive` | `remember` | `1 Multi-Select` | Only `remember`-level recall of 3 Guide-prohibited gestures; zero error-recovery simulation (`"Colleague started pressing wound — what next?"`) and open `CR-02/CR-Q03` equivalence review. |
| **M3: Consult Promptly** (`1/4` filled, `3` placeholders) | `lesson-professional-consultation-boundary` | `under_clinical_review` / `clinical_sensitive` | `understand` | `1 True/False` | Tested solely via 50%-guess T/F. Missing actor-boundary `matching` (`#5`). |
| | `lesson-02`..`-04` | **3 UNRESOLVED PLACEHOLDERS** | *None* | *None* | Completely missing: consultation urgency window (`H-1` `4h` vs `24–48h` conflict), preparing factual exposure answers *without* diagnosing source patient (`Guide §7.3`), night-shift/weekend hospital orientation dilemmas, and **interpersonal communication under ward pressure** (`scenario_branch` needed!). |
| **M4: Understand Follow-Up** (`1/4` filled, `3` placeholders) | `lesson-professional-follow-up-boundary` | `under_clinical_review` / `clinical_sensitive` | `understand` | `1 True/False` | Tested via single T/F; no visual `AesEventTimeline` showing why baseline J0 differs from later follow-up. |
| | `lesson-02`..`-04` | **3 UNRESOLVED PLACEHOLDERS** | *None* | *None* | Completely missing: serological window rationale (`F-1/G-1/G-2` pending physician alignment), **overcoming follow-up discontinuation** (`Baraketi 2026` barriers: anxiety, stigma, shift conflict), and confidentiality safeguards (`Art. 63`, employer receives `fiche d'aptitude` only under `Décret 2000-1985`). |
| **M5: Prevent AES** (`3/3` filled) | `lesson-prevention-system-safety` | `draft` / **`non_clinical`** | `apply` | `2 MCQs` | Broad learner claims downgraded in `A21` (secondary studies `Braiki`/`Tlili` without full text). Opportunity: **unblocked P1 priority!** Can add `role_perspective_sim` (`#27`), `Ward Huddle` (`#31`), and narrative vignettes without waiting on clinical conflict arbitration! |
| | `lesson-prevention-standard-precautions` | `draft` / `clinical_sensitive` | `understand` | `1 MCQ` | Lacks **Activity-Matched PPE Classification Matrix (`#10`)** and visual comparison (`Mayer Dual Coding`). |
| | `lesson-prevention-sharps-workspace` | `draft` / `clinical_sensitive` | `understand` | `1 MCQ` | Prime candidate for **2D SVG "Room of Errors" Hazard Hunt (`#18`, Lee 2023)**! Currently 1 passive text block + 1 MCQ; `CR-21` (one-hand scoop) pending. |

---

## 3. Systemic Pedagogical & Cognitive Gaps Across the Curriculum

1. **Severe Cognitive-Level Skew (Lower-Order Bottleneck):**
   - Out of **12** core objectives: **1 `remember`**, **9 `understand`**, **2 `apply`**, and **ZERO `analyze`**, **ZERO `evaluate`**, **ZERO `create`**. Real AES management fails under stress, fatigue, and conflicting social cues—demanding `Analyze` and `Scenario Transfer` exercises, not 75% `understand` definitions!
2. **Severe Activity Monoculture in Core Modules:**
   - **9 `mcq`**, **4 `true_false`**, **1 `multi_select`**, and **0 `matching`**, **0 `ordering`**, **0 `constructed_recall`**, **0 `scenario_branch`**, **0 visual diagrams (`'image'` renders unavailable!)**. Learners never practice ordering urgent steps, matching actors, scrubbing PII from incident reports, inspecting visual sharps hazards, or navigating supervisor pushback!
3. **Zero Core Glossary & Term Bridges (`glossaryTerms: []`):**
   - `AcademyGlossaryScreen` is built cleanly offline yet holds **0 items** in `modules.ts`, while `HelpGlossaryScreen.tsx:123` restricts `nurseMode` users solely to `'exposure'` terms (hiding `declaration`, `oh`, `admin`, and `quality` vocabulary!). Nurses lack an inline FR ↔ AR clinical-vs-administrative term bridge inside Academy.
4. **Under-Tested Objectives (`1 Item = 1 Objective`):**
   - Testing an objective via a single MCQ (`50%` guessing on `T/F`!) violates **Kane (2013)** generalization inference and **Rawson & Dunlosky (2011)** successive relearning—offering zero fresh variant for delayed revision.

---

## 4. Missing Competencies & Curriculum Expansion Opportunities (Beyond Core 19 Slots)

Cross-referencing **WHO (2022) Global Competency Framework (6 Domains)**, **Tunisian legal/occupational realities (`Programme III B5`)**, and nursing fieldwork (`Baraketi`, `Braiki`, `Tlili`):

| Gap Domain | Specific Missing Learning Objectives / Modules | Clinical Dependency Gate? | Recommended Expansion & Placement |
|---|---|---|---|
| **1. Hepatitis B Immunization & Serological Concept Literacy** | Understanding vaccination check vs non-responder awareness vs anti-HBs protection boundary (*explicitly deferred from M5 in `A15`*). | **YES — Blocked on `F-1/CR-11` (`≥10` vs `>100` UI/L) & `G-2/CR-09`.** | Dedicated **Module 5 Slot 4** (or M4-03) post-physician resolution. |
| **2. Psychological Shock & Acute Post-Exposure Calm ("First 10 Minutes Regulation")** | Non-clinical psychological first response: countering panic/guilt/secrecy impulse immediately after puncture so nurse follows clear sequence cleanly; destigmatizing seeking help (*no clinical GAD-7 screening!*). | **NO — Non-clinical behavioral & safety-culture scope!** | High-yield **P1 addition** to M2/M3 transition or M6 (*Emotional Regulation & Safety Culture*). |
| **3. Bilingual Bedside & Peer Communication / Teach-Back** | Explaining AES risk calmly to patients (when blood source consent/context arises clinically in hospital without nurse overstepping), refuting colleague myths verbally, and translating French documentation vs Arabic expression. | Partial linguistic review (`bilingual_linguistic`). | **M1/M5 expansion** using `teach_back_check (#17)` + `bilingual_communication (#28)`. |
| **4. Device-Specific Ergonomics & Shift Hazard Anticipation** | Distinguishing solid suture needles vs hollow-bore vascular needles vs IV stylets vs disposal trays across **ICU, Dialysis, ER, Obstetrics, and Primary Care clinics** (`Spiro CFT` criss-crossing). | Low (non-protocol ergonomic awareness once `CR-21` clarified). | **`visual_hazard_hunt (#18)` + `progressive_case (#20)`** variations in M5 & M6 transfer pack. |
| **5. Privacy, Confidentiality & Tunisian Legal Boundaries Module** | Deepening `Law 2004-63 Art. 4/23/63` & `Code du travail Art. 153–155` & `Décret 2000-1985`: what an OH physician can tell HR (`aptitude` ONLY, never diagnosis/serology!), scrubbing indirect ward/shift identifiers from personal SANAD logs, distinguishing CNAM/AT statutory timelines (`Loi 94-28` / `95-56`) from personal SANAD logs. | **NO — Legal/privacy literacy (`Programme III B5` verified statutes)!** | Dedicated **Non-Clinical Track / M1-04 + M3 role-perspective expansion** — **deliverable IMMEDIATELY in P1** alongside supplementary learning-strategy lessons! |
| **6. Multi-Condition Cross-Module Transfer Synthesis ("Capstone Scenarios")** | End-to-end 6–8 minute multi-stage simulations weaving Prevention lapse → Immediate boundary → Consultation preparation → Legal vs medical distinction → Follow-up continuation (`Baraketi 2026`). | Partially gated on `C-1/CR-Q02/H-1`; non-protocol version feasible sooner around verified boundaries! | **Capstone Scenarios Layer (`P2`)** unifying Modules 1–5 (`Miller Knows How`). |

---

## 5. Strategic Takeaway: Unblocked vs Clinically Blocked Curriculum Paths

**SANAD does NOT have to stall engine innovation waiting for unresolved physician approvals (`C-1`, `CR-Q02`, `F-1`, `G-1`, `H-1`).**  
Two complete, high-impact curriculum tracks are **clinically non-conflicted or non-clinical today**:
1. **Track A (Immediate Unblock — Non-Clinical & Learning-Science Modules):** `lesson-active-retrieval-v1-3` (`A40`), Spaced & Interleaved Learning Mastery (`Supplementary`), `lesson-aes-exposure-and-reporting` (`M1-04` Privacy/PII Scrubbing + AT Boundary), `lesson-prevention-system-safety` (`M5-01` Safety Culture + Ward Huddle), Psychological De-escalation & Peer Myth Refutation, and FR/AR/EN Bilingual Glossary Foundations.
2. **Track B (Gated Ready-Templates Awaiting Named Sign-Off):** Modular engine schemas, SVG diagrams, Room-of-Errors templates, and branching scenario shells built cleanly around `clinicalProtocolConfig.ts`, snapping verified parameters into place as soon as Stage 1 physician & Arabic reviewers sign frozen baselines.

---

# SANAD Academy — Deliverable 11: Technical Feasibility Matrix
## Live-Code Grounded Engineering Feasibility Assessment

**Verified Stack Anchor ([package.json](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/package.json)):** React Native `0.76.9` | React `18.3.1` | TypeScript `^5.7.0` | Zustand `^4.5.5` | `@op-engineering/op-sqlite ^11.4.9` (`CURRENT_SCHEMA_VERSION = 12` in [AesGuardianDatabase.ts:110](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L110)) | `react-native-svg 15.12.1` | `react-native-reanimated 3.18.2` | `@ui-kitten/components 6.2.1` | Dormant unused `@supabase/supabase-js ^2.49.1` & `@tanstack/react-query ^5.66.0` (`zero callers in src/`).

---

## 1. Seven-Category Technical Feasibility Classification

### Category 1: Already Implemented in Live Codebase
- **Public Guest Access & Route Isolation:** [academy-access.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/navigation/academy-access.ts) & fail-closed navigation routes (`academy`, `academyModule`, `academyLesson`, `academyRevision`, `academyProgress`, `academyGlossary`, `academyMissions`, `academySearch`).
- **Fail-Closed Bundled Pack Loader & Governance Validator:** [loader.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/loader.ts), [validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts) (enforces 5-state lifecycle, localized completeness, claim-source provenance hashes, review-domain checks, `fictionalCase: true` & DAG validity on approved/published scenarios).
- **7 Interactive Activity Renderers + Shared `ActivityShell`:** `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `constructed_recall`, `scenario_branch` ([activities.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities.ts), [AcademyActivityRenderer.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/AcademyActivityRenderer.tsx)).
- **Ephemeral Privacy-Hardened Constructed Recall:** [ConstructedRecallActivityRenderer.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ConstructedRecallActivityRenderer.tsx) auto-clearing free text on route blur, app background, and reset.
- **Offline Multilingual Accent/Tatweel-Normalized Search & Glossary Engine:** [search-utils.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/search-utils.ts), [search-index.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/search-index.ts), [AcademyGlossaryScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyGlossaryScreen.tsx).
- **Non-Punitive Session Learning State & Revision Recommendations:** [learning-engine.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learning-engine.ts), [learner-progress.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts), [AcademyRevisionScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyRevisionScreen.tsx), [missions.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/missions.ts).
- **Isolated Author Preview Fixture (`sanad-academy-preview`):** [preview.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/preview.ts).

### Category 2: Partially Implemented (NeedsTargeted Repair / Extension)
- **Structured 4-Layer Feedback & Option Diagnostics:** `FeedbackDetails.tsx` & `ActivityOptionFeedback.tsx` exist, but lack collapsible Clinical Boundary drawers, hypercorrection awareness messages, multi-step hint drawers, and algorithmic inversion/omission breakdowns for `ordering`/`multi_select`/`matching`.
- **Objective Assessment Evidence (`firstAttemptOutcome`):** `learning-engine.ts` counts `attemptCount`/`correctCount` cleanly per objective, yet lacks immutable `firstAttemptOutcome` preservation across in-session retries (`ActivityShell` keeps retries component-local) and discards all `scenario_branch` decisions as `'ungraded'` (`AcademyLessonReaderScreen.tsx:235-237`).
- **Accessibility & UI Ergonomics (Verified Bugs Present!):**
  - `ConstructedRecallActivityRenderer.tsx:174`: `minHeight: 44` violates 48dp floor.
  - `OrderingActivityRenderer.tsx:21`: Does not scramble initial `orderedIds`, rendering authored items pre-solved!
  - `AppButton` small (`minHeight: 36`), `BreathingAnimation` (missing `useReducedMotion()`), `AndroidManifest.xml` (missing `android:supportsRtl="true"`, contains `usesCleartextTraffic="true"`).
- **Early/Proactive Revision & Cross-Context Credit:** `learner-progress.ts:176` ignores revisions attempted before `dueTime`, and `AcademyLessonReaderScreen.tsx:142-147` restricts revision updates exclusively to `params.revision && params.objectiveId` routes.
- **Visual Media (`'image'` section kind):** Type exists in `types.ts`, yet `AcademyLessonReaderScreen.tsx:326-344` prints `'imageUnavailable'` placeholder everywhere!
- **Education Tab Cross-Role Visibility:** Nurse tab bar links `AcademyLandingScreen` & `HelpGlossaryScreen` ([AesGuardianTabNavigator.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/navigation/AesGuardianTabNavigator.tsx)), whereas `oh_professional` and other modes only see public Academy from unauthenticated `AccessScreen` (`HelpGlossaryScreen.tsx:123` also narrows `nurseMode` to `exposure`-category glossary terms only).

### Category 3: Feasible Directly Using Existing Infrastructure (Zero New Dependencies!)
- **Wiring Ready `src/components/saved/` Components:**
  - [CircleProgress.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/CircleProgress.tsx) (`useReducedMotion()` + SVG gradient/rings already implemented!) → Objective/Module calm coverage ring in `AcademyProgressScreen` & `AcademyLandingScreen`.
  - [AnimatedProgressCard.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AnimatedProgressCard.tsx) → Shift-goal & revision progress card.
  - [AesEventTimeline.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesEventTimeline.tsx) (`RTL` + `writingDirection: 'ltr'` numeric protection already implemented!) → Exposure & follow-up sequence diagrams (`Timeline Audit #22`).
  - [ProgressIndicator.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/ProgressIndicator.tsx) → Multi-step `Progressive Disclosure Cases (#20)` and `Faded Examples (#14)`.
  - [Questionnaire.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/Questionnaire.tsx) → SUS/AIM survey or structured multi-item diagnostic pre-check runner.
- **6 Instructional Lesson Patterns (`Pattern A–F`), Pretesting Hooks (`#11`), Minimal-Pair Contrasts (`#8`), Myth Critiques (`#16`), Refutational Cards, Menu Self-Explanation (`#13`), Confidence Toggle (`#24`), Prioritized Triage Ordering (`#25`), Bilingual Flashcards (`#12`), Populating `glossaryTerms`:** All build directly over existing TypeScript + `ActivityShell` + `ActivityChoice` + `Text` primitives with zero new npm packages.
- **Offline Vector Diagrams & Flowcharts (`react-native-svg 15.12.1`):** Pure TSX SVG scene/diagram registry replacing `'imageUnavailable'` (`< 100 KB` total bundle footprint).

### Category 4: Requires Targeted New Architecture (Clean Modular TS Work Inside `src/features/academy/`)
- **Pure-TS Concept Graph, Adaptation & DSR Scheduler (`core/`):** Concept DAG (`concept-graph.ts`), `Beta-Binomial + PFA` state tracker, deterministic 5-rule adaptive policy router (`adaptEngine.ts`), semantic `PATCH/MINOR/MAJOR/withdrawn` version migrator, and **FSRS-lite / DSR decay calculator** + interleaved sprint builder.
- **3 New Interactive Renderers (`activities/`):**
  - `ClassificationMatrixRenderer.tsx` (`#10` two/three-bucket tap sorting).
  - `StructuredClozeRenderer.tsx` (`#9` chip-bank sentence completion).
  - `VisualHazardHuntRenderer.tsx` (`#18` dual-mode SVG Ward Room of Errors + accessible TalkBack item list).
  - `TextErrorAuditRenderer.tsx` (`#19` tappable phrase-span PII/error highlighter).
- **Context-Preserving Inline Glossary Peek Modal:** Lightweight bottom-sheet/overlay reading `glossaryTerms` without unmounting active `ScenarioBranch` or `ConstructedRecall` state!
- **Optional Consent-Gated Local SQLite Adapter (Proposed Migration `13+`):** Strictly isolated Academy tables (`academy_local_profiles`, `academy_objective_state`, `academy_immutable_events`, `academy_review_schedule`) implementing `Art. 32/45` instant `"Erase My Learning Data"` wipe & optional PIN/shared-device guard. *(Note: Jest `op-sqlite` mock needs `ON CONFLICT DO UPDATE` / UPSERT compatibility fix documented in Repo Reality Audit!)*

### Category 5: Requires Significant New Architecture (Long-Term `P3` / Scenario 4+)
- **Authorized Remote Content Delta Sync / Verified Signed Content Updates (`OTA JSON Packs`):** Requires cryptographic bundle signature verification (`SHA-256` + pinned manifest), schema compatibility checks, rollback resilience, and institutional clinical governance endpoints.
- **Authenticated Multi-User / Multi-Hospital Synchronization (`Scenario 4–5`):** Real SSO/OIDC institutional login, Tunisian sovereign backend hosting (`Loi 2004-63 Art. 50–52`, ANCS `Décret-loi 2023-17`), and INPDP Art. 15/63 prior authorizations.
- **Tier-2 Educator Mode Dashboards / Classroom QR Export (`P3`):** Local educator-facilitated aggregate score export *(only under ethics-approved institutional format, zero employee performance surveillance)*.

### Category 6: Not Feasible Within Current Constraints (Reject / Hard Out-of-Scope)
- **3D / VR / Unity / WebGL / Heavy Simulation Engines:** Rejected (`SANAD_APPROVED_SCOPE §1.2`: zero new native/3D dependencies, entry Android phone compatibility, bundle limits).
- **Local On-Device LLM / AI Grading of Open French–Arabic Text:** Multi-gigabyte quantized models fail APK size, battery, determinism, Arabic/French medical accuracy, and clinical auditability.
- **Real-Time Multi-Device P2P Social Sync Over Bluetooth/Wi-Fi Direct:** High Android permission complexity and privacy leak risks on clinical phones without proportional gain over Tier-2 Facilitator Huddle cards.
- **Large Bundled Video / Audio Narration Packs:** Offline bundle explosion, ward acoustic infeasibility without headphones, heavy bilingual maintenance tax.

### Category 7: Technically Possible Yet Scientifically / Clinically / Ethically NOT Recommended
- **XP, Points, Competitive Leaderboards, Hearts, Confetti Praise Badges, Coercive Streaks:** Scientifically counterproductive (`Almeida 2023`, `Rodrigues 2022`, `Hattie & Timperley 2007` self-level praise `d ≈ 0.12`) and barred by SANAD frozen rules.
- **Countdown Quiz Timers:** Harm reflective clinical discrimination and bilingual processing (`cognitive overload`).
- **Automated Clinical Risk / PEP Prescription Calculators Inside Scenarios or Care Flow:** Violates `Option A`, `Décret 93-1155`, and safety liability freezes.
- **Silent SQLite Progress Writing Without Explicit Shared-Device Consent:** Violates A38 privacy ethics and `Loi organique n° 2004-63` indirect re-identification caution.
- **Equating Automated Jest Passes or In-App Participation with Clinical Competence:** Violates Kane (2013) & Miller (1990) integrity rules.

---

## 2. Verification & Bundle Footprint Summary

Executing **Categories 1–4** cleanly requires **zero new npm packages**, adds **< 250 KB** of bundled TypeScript packs + lightweight vector SVGs, keeps 100% logic offline-executable at `60fps` across `Hermes`, and preserves all `v1–v12` database migrations completely intact.

---

# SANAD Academy — Deliverable 12: Research Evidence Register
## Verified Multidisciplinary Bibliography, Effect Sizes, Limitations & SANAD Traceability

> [!NOTE]
> **Scientific Honesty Audit:** Only sources verified directly in primary repository files, inspected batch evidence registers, and verified peer-reviewed literature lookups in this research session are recorded here. Unavailable records (**Research Programme I**) and unresolved repository discrepancies (**Baraketi 2026 DOI variants**, **Roediger–Butler metadata tension**, **uninspected full texts of Braiki/Tlili/Baraketi**) are flagged explicitly.

---

## Part I — Learning Science, Cognitive Psychology & Health-Professions Education Evidence

### 1. Memory, Retrieval Practice, Pretesting & Spacing

| Ref ID | Citation | Design & Sample | Verified Quantitative / Core Findings | Evidence Tier | Limitations & SANAD Applicability Constraints | Mapped Engine Decision |
|---|---|---|---|---|---|---|
| **LS-01** | Roediger, H. L. III, & Butler, A. C. (2011). *Trends in Cognitive Sciences*, 15(1), 20–27. DOI `10.1016/j.tics.2010.09.003`. | Conceptual/empirical narrative synthesis. | Retrieval practice substantially improves long-term retention & transfer compared to repeated passive restudying. | `E1` (anchor review) | Does **not** itself establish clinical competence (`A40`). Bundled metadata in `modules.ts:3814-3818` lists both `'primary_study'` and `'verified_secondary_record'` (unresolved). | Foundational anchor for `lesson-active-retrieval` & all retrieval tasks (`P0`). |
| **LS-02** | Rowland, C. A. (2014). *Psychological Bulletin*. | Meta-analysis: $k=61$ studies, 159 ES. | Testing effect Hedges' $g=0.50$ overall; **$g=0.73$ WITH feedback** vs $g=0.39$ without feedback. | `E1` (Strong) | General memory paradigms; proves feedback doubles practical retrieval impact. | Retrieval items NEVER ship without elaborative feedback (`P0`). |
| **LS-03** | Adesope, O. O., Trevisan, D. A., & Sundararajan, N. (2017). *Review of Educational Research*. | Meta-analysis: $k=118$ articles, 272 ES. | Practice testing outperforms non-testing controls ($g=0.61$ overall; $g=0.51$ vs restudy). | `E1` (Strong) | Broad educational domains; underscores superiority over rereading. | Core justification for retrieval-first & varied-check micro-lessons (`P1`). |
| **LS-04** | Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). *Psychological Science in the Public Interest*. | Comprehensive 10-technique utility evaluation. | **High utility:** Practice testing & distributed practice. **Moderate:** Elaborative interrogation, self-explanation, interleaved practice. **Low:** Summarization, highlighting, rereading. | `E1` (Strong) | Evaluates study techniques broadly rather than healthcare procedures. | Rejects passive reading-only modules; anchors `Pattern A–F` (`P0–P1`). |
| **LS-05** | Pan, S. C., & Rickard, T. C. (2018). *Psychological Bulletin*, 144(7), 710–756. | Meta-analytic review of retrieval transfer. | Test-enhanced learning reliably transfers across varied contexts/formats when practiced appropriately. | `E1` (Strong) | Requires structural alignment between initial testing and transfer target. | Use isomorphic variant items across formats (`MCQ → Case`), not cloning (`P1`). |
| **LS-06** | Kornell, N., Hays, M. J., & Bjork, R. A. (2009). *J. Exp. Psychol.: Learn. Mem. Cogn.* + Pan & Carpenter (2023) *Educ. Psychol. Rev.* 35:97 + Sana & Carpenter (2023) *Psychon. Bull. Rev.* 30(5):1908–1916. | Experimental studies & comprehensive review. | Unsuccessful pretest retrieval attempts enhance encoding of subsequent instruction once feedback appears (**pretesting effect**). | `E1/E2` | Benefits depend closely on placement and direct coupling to target text. | Justifies `pretest_hook (#11)` directly preceding key distinction cards (`P1`). |
| **LS-07** | St. Hilaire, K. J., Chan, J. C. K., & Ahn, D. (2024). *Psychonomic Bulletin & Review*, 31(2), 411–441. | Preregistered meta-analysis on prequestion effect. | Moderate-to-large **specific benefit ($g=0.54$)** for pretested items; **minimal general benefit ($g=0.04$)** for untested surrounding text. | `E1` (Strong w/ strict boundary!) | Crucial warning: prequestions do NOT magically improve memory for unrelated paragraphs! | Restrict pretesting strictly to high-priority target rules taught immediately next (`P1`). |
| **LS-08** | Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). *Psychological Bulletin*. | Meta-analysis: 184 articles / 839 assessments. | Spaced practice reliably beats massed study; optimal inter-study interval scales with desired retention horizon. | `E1` (Strong) | Primarily laboratory recall; informs spacing ratios, not fixed single magic number. | Expanding intervals & DSR scheduling (`P1–P2`). |
| **LS-09** | Rawson, K. A., & Dunlosky, J. (2011). *Journal of Experimental Psychology: General*. | Multi-session optimization experiments. | **Successive relearning** (practice to ~3 initial recalls + 3 spaced relearning sessions) produces massive 1–4 month durability efficiently. | `E1` (Strong) | Word/concept-pair learning; highlights SANAD's risk of trusting 1 single immediate pass. | Require multi-context verification (`≥2` distinct checks + delayed refresh) (`P1–P2`). |
| **LS-10** | Brunmair, M., & Richter, T. (2019). *Psychological Bulletin*. | Meta-analysis: $k=59$ studies, 238 ES. | Interleaving yields $g=0.42$ overall, peaking on **visual/confusable discrimination ($g=0.67$)**, while hurting isolated unrelated word lists ($g=-0.39$). | `E1` (Strong Conditional) | **Essential boundary:** only interleave confusable categories, not random facts! | `interleaved_sprint (#26)` pairs lookalikes (`routes`, `fluids`, `legal vs medical`) (`P1`). |
| **LS-11** | Phillips, J. L., et al. (2019). *Medical Education*. | Systematic review: 23 studies (87% practising clinicians). | Online/mobile spaced education reliably supports healthcare CPD knowledge retention. | `E1/E2` | Heterogeneous outcome measures; supports clinician feasibility when sessions stay brief. | Supports `3–4 min` spaced nursing refresh sprints (`P2`). |
| **LS-12** | Ye, J., et al. (*Open Spaced Repetition` / `srs-benchmark`, SIGKDD & IEEE MaiMemo papers). | Large-scale computational benchmark against hundreds of millions of review logs. | **FSRS (DSR model)** achieves much lower Log Loss & binned RMSE than SM-2, cutting required reviews **~20–30%** at target retention. | `E1` (Algorithmic benchmark) | Requires careful prior initialization when per-user review logs are tiny (<50). | Adopt calibrated fixed-prior **DSR/FSRS-lite** in Opt-In Persistence (`P2`). |

### 2. Feedback, Self-Explanation, Cognitive Load, Multimedia & Transfer

| Ref ID | Citation | Design & Sample | Verified Findings | Tier | Limitations & Notes | SANAD Decision |
|---|---|---|---|---|---|---|
| **LS-13** | Hattie, J., & Timperley, H. (2007). *Review of Educational Research*. | Synthesis of 12 meta-analyses (196 studies, ~7,000 ES). | Mean feedback $d=0.79$; effective across **Task, Process & Self-Regulation** (`Feed Up / Back / Forward`); **Self/Praise feedback $d \approx 0.12$**. | `E1` | Broad synthesis of meta-analyses across diverse classrooms. | Mandates 4-layer informative feedback & excludes XP cheerleading (`P0/P1`). |
| **LS-14** | Shute, V. J. (2008). *Review of Educational Research*. | Comprehensive formative feedback review. | Elaborated, specific, non-evaluative, chunked feedback works; avoid unguided answer-until-correct, overload, and premature reveals on complex tasks. | `E1` | Narrative guidelines synthesized from experimental evidence. | Drives hint escalation, chunked `FeedbackDetails`, & dual scenario timing (`P1`). |
| **LS-15** | Van der Kleij, F. M., Feskens, R. C. W., & Eggen, T. J. H. M. (2015). *Review of Educational Research*. | Meta-analysis: $k=40$ studies, 70 ES. | **Elaborated feedback ($ES \approx 0.49$)** significantly outperforms KR and KCR, particularly on higher-order cognitive tasks. | `E1` | Computer-based instruction; proves `"Correct/Wrong"` alone fails higher reasoning. | Every `Apply/Analyze` item ships distractor + rule elaboration (`P0/P1`). |
| **LS-16** | Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F., & Winne, P. H. (2018). *Educational Psychology Review*. | Meta-analysis: $k=64$ reports, 69 ES. | Prompted **self-explanation** produces $g=0.55$ gain in understanding & transfer. | `E1` | Unstructured open essays face mobile completion dropoff. | Build `self_explanation_picker (#13)` (menu-based rationale offline) (`P1`). |
| **LS-17** | Metcalfe, J. (2017). *Annual Review of Psychology*. | Review of error-based learning & hypercorrection. | High-confidence errors + gentle informative correction elicit heightened reconsolidation attention (**hypercorrection effect**) in low-stakes environments. | `E1/E2` | Requires non-punitive climate; shame reverses learning focus. | Trigger `confidence_check (#24)` + hypercorrection priority queue (`P2`). |
| **LS-18** | Sinha, T., & Kapur, M. (2021). *Review of Educational Research*. | Meta-analysis comparing **PS-I** (Problem-Solving first) vs **I-PS**. | **Productive Failure (PS-I)** improves conceptual understanding & transfer over Instruction-first when activation and flawed-model contrast fidelity are maintained. | `E1/E2` | Weak if learners merely sit stuck with zero structured comparison consolidation afterward. | Supports `Pattern B (Productive Failure)` myth-dismantling lessons (`P1/P2`). |
| **LS-19** | Renkl, A. (2014). *Cognitive Science*. | Theoretical & empirical synthesis of example-based learning. | Progression **Full Worked Examples → Faded Examples → Problem Solving** paired with self-explanation balances working memory as schemas build. | `E1` | Strongest for well-structured multi-step acquisition in novices. | Anchors `Pattern C` & `faded_example (#14)` (`P1/P2`). |
| **LS-20** | Sweller, J., Ayres, P., Kalyuga, S., & Chandler, P. (2003) *Educ. Psychol.* 38(1):23–31; Kalyuga, S. (2007) *Educ. Psychol. Rev.* 19(4):509–539. | Cognitive Load Theory & **Expertise Reversal Effect**. | Heavy novice scaffolding/worked examples hurt experienced learners once schemas exist (redundant extraneous load). | `E1` | Requires diagnosing learner baseline safely before removing explanations. | `Pattern F` optional **Diagnostic Pre-Check** skips basic prose while guarding safety warnings (`P2`). |
| **LS-21** | Mayer, R. E. (2020). *Multimedia Learning* (3rd ed.) + Paivio (1986/1990) Dual Coding. | Experimental program & synthesis of 15+ multimedia principles. | Coherence (ban decorative fluff), Spatial Contiguity (labels on diagram), Signaling, and Segmenting powerfully reduce extraneous load. | `E1` | Visual bloat harms more than helps if audio/images distract. | Replace `'imageUnavailable'` strictly with crisp in-SVG labeled schemas (`P1`). |
| **LS-22** | Morris, C. D., Bransford, J. D., & Franks, J. J. (1977) + Barnett, S. M., & Ceci, S. M. (2002). | Experimental TAP & Far-Transfer Taxonomy. | Learning performance reflects alignment between cognitive practice and transfer task (**TAP**); **Far Transfer** across context/modality requires explicit principle abstraction. | `E1/E2` | Explains why reading facts fails under ward shift pressure. | Embed `scenario_transfer_check (#29)` & diverse shift vignettes (`P1/P2`). |
| **LS-23** | Spiro, R. J., et al. (**Cognitive Flexibility Theory**). | Constructivist theory for ill-structured medical domains. | "Criss-crossing" concepts across varied non-prototypical clinical contexts counters brittle textbook oversimplification. | `E2/E3` | Hypertext must remain focused (`CLT`), not chaotic rabbit holes. | Compact Concept Graph + varied ward scenarios (`P2`). |

### 3. Clinical Simulation, Serious Games, Peer Learning & Competence Governance

| Ref ID | Citation | Design & Sample | Verified Findings | Tier | Limitations & Notes | SANAD Decision |
|---|---|---|---|---|---|---|
| **LS-24** | Cook, D. A., et al. (2010 *Acad. Med.*; 2011 *JAMA* $k=609$; 2013 *Acad. Med.*). | Landmark medical simulation & virtual-patient meta-analyses. | **Virtual patients:** knowledge $ES=0.94$, clinical reasoning $ES=0.80$. **Simulation vs none:** knowledge $1.20$, skills $1.15$, behaviors $1.01$, patient $0.52$. **Mastery sim > non-mastery.** | `E1` (Strong) | Outcomes vary by feedback/debrief quality; digital sims support cognitive reasoning, not motor dexterity. | Invest deeply in lightweight 2D `scenario_branch` + debriefs (`P1–P2`), skip 3D/VR. |
| **LS-25** | Sim, J. J. M., et al. (2022). | Systematic review: 12 nursing RCTs. | **Non-immersive 2D multi-scenario simulations + structured post-scenario feedback** effectively improve nursing clinical reasoning. | `E1` | Validates that heavy VR/video is unnecessary for mobile clinical reasoning! | Confirms RN 2D scenario architecture matches top evidence (`P1`). |
| **LS-26** | Thistlethwaite, J. E., et al. (2012). *Medical Teacher* (BEME Guide No. 23). | BEME systematic review of Case-Based Learning (CBL). | Strong learner engagement and inquiry; objective comparative advantage heterogeneous across weak study designs. | `E2` | Requires disciplined case structure to prove measurable gains. | Anchor cases around explicit objective & debrief (`P1`). |
| **LS-27** | Lee, et al. (2023). *Nurse Education Today*. | Systematic mapping/review of **"Room of Horrors / Errors"** simulations. | Brief (`4–35 min`) offline low-cost error hunts reliably raise hazard vigilance, safety attitudes & confidence across nursing students/staff. | `E2` | Mostly quasi-experimental/pre-post trials; needs structured debrief. | `visual_hazard_hunt (#18)` SVG Ward Room of Errors (`P2`). |
| **LS-28** | Gentry, S. V., et al. (2019 *JMIR*, 30 RCTs); Lee et al. (2024); Demircan et al. (2024); Leung et al. (2025 *JMIR Serious Games*). | Healthcare serious-gaming reviews, nursing meta-analyses & PPE cluster RCT. | Gentry: low/very-low certainty. Lee 2024: knowledge $g=0.75$, skills $g=0.49$. Demircan 2024: $g=0.492$, CI **crossed zero** `[-0.094, 1.078]`, $I^2=92\%$. Leung 2025: observed PPE improved ($\beta=.195$), self-reported KAP null. | `E2` (Mixed / Heterogeneous) | **Crucial warning:** Benefits vanish or confound when gamification relies on superficial badges rather than authentic practice! | Reject isolated badges; focus on real interactive scenarios & Room-of-Errors (`P1–P2`). |
| **LS-29** | Sailer, M., & Homner, L. (2020) *Educ. Psychol. Rev.*; Almeida et al. (2023, 87 papers); Rodrigues et al. (2022). | Gamification meta-analysis & negative-effects / decay reviews. | Sailer & Homner: cognitive $g=0.49$, motivational $g=0.36$, behavioral $g=0.25$. Almeida: **leaderboards/points create anxiety & gaming**. Rodrigues: **novelty decays ~4 weeks**. | `E1/E2` | Empirical proof backing SANAD's rejection of XP, streaks & leaderboards! | Enforce zero XP/streaks/competition (`P0`) while supporting coherent missions. |
| **LS-30** | Choi, E., et al. (2021) *Clin. Simul. Nurs.*; Brierley et al. / Bristol (2022) *Med. Educ.*; Li, Wang, & Wu (2025) *PLoS One* (81 RCTs). | Peer-assisted & cooperative learning meta-analyses in nursing & medicine. | Choi (nursing): affective $ES=0.50$, cognitive/psychomotor $0.27$ (near-peer $0.33 >$ same-level $0.28$). Bristol (medicine): $SMD=0.52$ overall ($0.69$ practical). Li (81 RCTs): positive theoretical/practical gain. | `E1` | Tutor training drives effect size; SANAD cannot rely on network servers. | `Tier 1` single-device role critiques (`P1`) + `Tier 2` optional Ward Huddle Cards (`P3`). |
| **LS-31** | Corbett, A. T., & Anderson, J. R. (1995) vs Cen, Koedinger, & Junker (2006) PFA. | Cognitive modeling architectures. | BKT 4-parameter HMM suffers non-identifiability & EM collapse on sparse small datasets; PFA logistic tracking & Beta priors remain stable & inspectable from trial 1. | `E1` | Guides lightweight offline learner modeling without overfitting. | Select **Beta-Binomial + Weighted PFA** over raw BKT/DKT (`P2`). |
| **LS-32** | Miller, G. E. (1990); Kane, M. T. (2013) *J. Educ. Meas.*; Moore, D. E., Green, J. S., & Gallis, H. A. (2009) *J. Contin. Educ. Health Prof.*; WHO (2022) *Global Competency & Outcomes Framework for UHC*. | Normative assessment, validity & competency architectures. | **Kane:** Validate score interpretations proportional to claim scope. **Miller:** Knows → Knows How → Shows How → Does. **Moore:** 7 levels (Participation → Community Health). **WHO 2022:** 6 domains (People-centredness, Decision-making, Communication, Collaboration, Evidence, Conduct). | Normative Standards | Prevents overclaiming mobile quiz completions as real-ward safety competence. | Shapes 8-Tier Evidence Ladder & 8-Gate Excellence Framework (`P0–P1`). |

---

## Part II — SANAD Primary Clinical, Legal & Tunisian Nursing Context Evidence

*(Directly verified in [modules.ts:3808-4006](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L3808-L4006) and [Programme III Batch 5](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md).)*

1. **National Clinical Anchor (`verified_primary_artifact`):** Ministère de la Santé Publique / DSSB / PNLS (2025). *Guide National sur la Prévention et la Prise en Charge des AES* (`guide-national-aes-tunisie-2025.pdf`, SHA-256 `0458291F3EAF...`, 28 pp.). **Active clinical blocks preserved (`CR-01`–`CR-22`):** generic antiseptic without named agent/duration (`C-1`), ocular irrigation duration (`CR-Q02`), conflicting HIV S12 statements (`G-1`), anti-HBs cutoff (`F-1` `≥10` vs `>100`), 4h vs 24–48h declaration conflation (`H-1`), unverified squeezing prose (`A17`).
2. **DSSB ARV Guidelines (`verified_primary_artifact`):** DSSB / PNLS (2020 edition / 2022 PDF, `dssb-pnls-arv-tunisie-2020-server-2022.pdf`, SHA-256 `1B073E6509...`, p. 35 excluded non-hematic fluids). Scoped strictly to PEP-indication guidance (`secondary_record` in M1 fluid mapping).
3. **Tunisian Privacy, Confidentiality, Occupational Health & Research Law (`verified` Statutory Register):**
   - *Loi organique n° 2004-63* (27 Jul 2004, `tunisia-organic-law-2004-63-ins-official-copy.pdf`, INS SHA-256 `398B4B34...`; note not JORT facsimile): Art. 4 indirect identifiability, Art. 7/15/62/63 health processing secrecy (`Médecin du Travail` / bound secrecy only), Art. 23 confidentiality persistence, Art. 27–32 consent & erasure, Art. 50–52 foreign transfer INPDP gate, Art. 66–68 research separation. Reform bill **Proposition de loi n° 095/2025** (14 Jul 2025) tracked as pending.
   - *Code pénal* Art. 254 (medical/professional secrecy), *Code du travail* Art. 153–155 & *Décret n° 2000-1985* (`fiche d'aptitude` only to employer; 10+ yr OH retention), *Loi n° 94-28* & *Loi n° 95-56* (formal AT/MP boundaries outside Option A), *Loi n° 88-95* (100-yr public hospital archive rule), *Décret-loi n° 2023-17* (ANCS).
   - Ethical standards: **WMA Declaration of Helsinki (Oct 2024 revision)**, **CIOMS/WHO (2016)** non-coercion, Tunisian **CNEM** / **CEI** (`CEFMM`, `CEBM`), ISSI *Comité PFE* & Hospital DG/DRS circuit (explicitly rejecting non-Tunisian `CPP` wording!).
4. **Tunisian Nursing Field Studies (`verified_secondary_record` — Abstract/Bibliographic Scope Preserved):**
   - **Baraketi et al. (2026)** (*Am. J. Infect. Control*, PMID `42962767` — DOI discrepancy `10.1016/j.ajic.2025.09.020` vs `2026.10.021` unresolved, full text uninspected): follow-up discontinuation factors in Tunisian HCWs.
   - **Braiki et al. (2019)** (*Santé publique* 31(4):553–559, PMID `31959256`, DOI `10.3917/spub.194.0553`, abstract only): Tunisian hospital adverse-event reporting barriers.
   - **Tlili et al. (2020 *EMHJ* 26(11):1347–1354, PMID `33226102`) & Tlili et al. (2022 *J. Patient Saf.* 18(5):e872–e876, PMID `35044996`)**: Tunisian primary-care patient-safety culture and non-punitive ICU reporting intervention (downgraded to `secondary_record` in `A21` pending full text).
   - **Tunisian Bilingual Diglossia Research:** French clinical instruction (`ISSIs`) vs Arabic MSA governance vs bedside Tunisian *Darja* increases extraneous translation load unless tri-lingual clinical–lay term bridges and clear RTL/bidi typography reduce lexical search cost.
5. **Explicit Absent / Unresolved Corpus Records:** **Research Programme I** unavailable across filesystem; primary full texts missing for Braiki/Tlili/Baraketi & ANSI Z358.1 (`403`) / INRS AA 775 (`404`); OSHA `29 CFR §1910.1030(d)(2)(vi)` confirmed silent on numeric ocular-rinse minutes (`A18`).

---

# SANAD Academy — Deliverable 13: Prioritized Development Programme
## Governance-Aligned Phased Engineering & Curriculum Roadmap (`P0`–`P3` + Exclusions)

> [!IMPORTANT]
> **Critical Execution Principle:** This programme cleanly separates **unblocked engine & non-clinical progress** (`P0` repairs + `P1 Track A` non-clinical lessons & cognitive architecture) from **clinically gated core curriculum publication** (`P1 Track B` — blocked cleanly behind named Tunisian physician & Arabic sign-offs on `C-1`, `CR-Q02`, `F-1`, `G-1`, `G-2`, `H-1`, and `UrgentFirstAidScreen`). Zero clinical copy or emergency sequence may bypass governance gates.

---

## P0 — Foundational Safety, Accessibility, Truth & Pipeline Fixes

### Batch P0.1 — Accessibility, Touch Target, Ordering & Reduced-Motion Repairs
- **Objective:** Eliminate live UI accessibility, item-validity, and motion bugs verified in the codebase before exposing new learning experiences.
- **Scope:** Fix [ConstructedRecallActivityRenderer.tsx:174](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ConstructedRecallActivityRenderer.tsx#L174) (`minHeight: 44 → 48dp`); fix [OrderingActivityRenderer.tsx:21](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/OrderingActivityRenderer.tsx#L21) deterministic non-solved initial shuffle + step index labels; audit/fix `AppButton` (`36dp → 48dp`), `BreathingAnimation` (`useReducedMotion()`), and `AndroidManifest.xml` (`android:supportsRtl="true"`, inspect `usesCleartextTraffic="true"` policy).
- **Educational Justification:** Unshuffled ordering items produce 100% false-positive mastery (`validity threat`, Kane 2013); sub-48dp controls impair fatigued nurses on small screens (`Programme III B3`).
- **Dependencies:** None (pure technical fixes, zero clinical wording change).
- **Clinical/Academic Research Needed:** None; post-edit physical Android TalkBack + 200% font-scale + RTL screenshot verification required.
- **Technical Implications:** Additive prop guards (`initialShuffleSeed` + Jest unit check asserting initial ordering ≠ canonical solution when `items.length >= 2`).
- **Risks:** Breaking brittle snapshot tests assuming array index `0..N` initial render; mitigate by updating unit tests intentionally.
- **Acceptance Criteria:** 100% interactive controls `≥48dp`; shuffled `ordering` never starts solved; `useReducedMotion()` disables animations uniformly; physical Android RTL audit signed off.
- **Regression & Safety Requirements:** Existing `ConstructedRecall` auto-clear-on-blur/background privacy guarantees preserved intact.
- **Expected Educational Benefit:** Eliminates spurious pre-solved `ordering` passes and opens equitable Arabic/screen-reader access.

### Batch P0.2 — Immutable First-Attempt Assessment Integrity & 8-Tier Status Labels
- **Objective:** Separate unassisted first-attempt observation from hint/retry-assisted completion and ungraded participation ([learning-engine.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learning-engine.ts), [learner-progress.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts)).
- **Scope:** Record immutable `firstAttemptOutcome`, add `usedHint` flag, stop counting unassisted immediate retries as objective first-attempt evidence, update `getAcademyLessonProgressStatus` UI badges to distinguish `"Sections & Practice Completed"` vs `"Checks Verified Unassisted"`, resolve `source-roediger-butler-2011` classification contradiction if author-approved, allow proactive early revision (`L176` guard relaxation).
- **Educational Justification:** Kane (2013) Interpretive & Use Argument + Master Audit immutable first-attempt contract; prevents learners thinking random clicking `"passed"` an objective.
- **Dependencies:** User agreement on neutral UI status labels in FR/AR/EN (`A29` baseline compatible).
- **Clinical/Academic Research Needed:** Bilingual review of new UI status strings.
- **Technical Implications:** Pure TS additions in `learning-engine.ts` / `learner-progress.ts`; zero SQLite migration needed yet.
- **Risks:** UI visual clutter if 8 internal states shown raw—mitigate by mapping 8 backend tiers cleanly into **4 calm learner labels**.
- **Acceptance Criteria:** Retrying an MCQ from wrong → right updates `retryResolved` cleanly while preserving `firstAttemptOutcome = 'incorrect'` in diagnostic/revision store.
- **Regression & Safety Requirements:** Zero XP, zero streak counters, zero `"certified/competent"` overclaims; anonymous session reset preserves full clean slate.
- **Expected Educational Benefit:** Honest metacognitive feedback empowering nurses to recognize genuine vs assisted recall.

### Batch P0.3 — Independent Review & Publication of `v1.3.1` Supplementary Lesson (`A40`)
- **Objective:** Advance the frozen SHA-256 `v1.3.1` candidate ([A40](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md)) through real independent educational/editorial & FR/EN/AR review and promote to `published` (replacing limited `v1.0.0` 1-MCQ lesson).
- **Scope:** External human review strictly using the A40 baseline hash (`1F4E99...`), fixing any flagged copy/translations in a versioned `v1.3.2` if edited, updating `review` records with named reviewers, promoting `lesson-active-retrieval-v1-3`.
- **Educational Justification:** Moves production live content from single-recognition MCQ to empirically supported `Pre-Reflection → Worked Example → Constructed Recall → Discrimination MCQ → Branching Scenario` sequence!
- **Dependencies:** External qualified editorial & FR/EN/AR reviewers (non-clinical scope — zero physician sign-off wait!).
- **Clinical/Academic Research Needed:** Complete A40 rubric inspection only.
- **Technical Implications:** Promote lifecycle flag once named evidence hashes verify cleanly; preserve `v1.0.0` ID compatibility or migrate active link smoothly.
- **Risks:** Hash mismatch from unrecorded edits; fail-closed CI hash check enforces parity.
- **Acceptance Criteria:** Signed `bilingual_linguistic`, `editorial`, and `nursing_educational` approvals attached to `lesson-active-retrieval` candidate.
- **Regression & Safety Requirements:** Strictly preserves non-clinical boundary (`lesson` teaches active retrieval method, not AES therapy).
- **Expected Educational Benefit:** Immediate production upgrade teaching *how to learn* via genuine active retrieval.

---

## P1 — Core Learning Engine Modernization & Unblocked Curriculum Track

### Batch P1.1 — Structured 4-Layer Feedback, Progressive Hints & Distractor Completeness
- **Objective:** Replace thin static feedback with **Hattie & Timperley / Shute / Van der Kleij** 4-layer elaborative feedback (`Deliverable 7`) and Socratic progressive hints (`Hint 1 Cue` → `Hint 2 Rule Anchor`).
- **Scope:** Extend `FeedbackSpec` & `FeedbackDetails.tsx` with collapsible Clinical Boundary + Source Locator drawer; enforce non-empty `optionFeedback` validation (`validation.ts`) for all approved/published `mcq`/`multi_select`; add rule-derived inversion/omission/swap diagnostics for `ordering`/`multi_select`/`matching`.
- **Educational Justification:** Feedback doubles retrieval practice efficacy ($g=0.73$ vs $0.39$, Rowland 2014) and enables transfer ($ES \approx 0.49$, Van der Kleij 2015).
- **Dependencies:** Batch P0.2 (`usedHint` state flag).
- **Clinical/Academic Research Needed:** Editorial/bilingual sign-off on standardized hint/diagnostic framing copy.
- **Technical Implications:** Pure RN additions inside [ActivityShell.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ActivityShell.tsx) and [FeedbackDetails.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/FeedbackDetails.tsx).
- **Risks:** Over-dense mobile sheets at 200% font scaling; enforce word caps (`Deliverable 5`) + collapsible Layer 3.
- **Acceptance Criteria:** Every `ordering`, `multi_select`, and `matching` error surfaces pinpointed transition/omission/swap diagnostics in FR/AR/EN; zero empty distractor rationales on published MCQs.
- **Regression & Safety Requirements:** Layer 3 clinical boundaries never auto-collapse when `severity === 'critical_misstep'`.
- **Expected Educational Benefit:** Eliminates blind trial-and-error clicking and deepens conceptual understanding.

### Batch P1.2 — Multi-Pattern Sequencing, Existing Component Wiring & Visual SVG Diagram Layer
- **Objective:** Eliminate `'imageUnavailable'` placeholders ([AcademyLessonReaderScreen.tsx:326](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx#L326)) via local SVG schemas (`react-native-svg`), support all **6 Instructional Patterns (`Pattern A–F`)**, and wire ready UI assets ([CircleProgress.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/CircleProgress.tsx), [AnimatedProgressCard.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AnimatedProgressCard.tsx), [AesEventTimeline.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesEventTimeline.tsx), [ProgressIndicator.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/ProgressIndicator.tsx)).
- **Scope:** Build `visualAssets.ts` SVG registry with localized labels, TalkBack `altDescription`, and `useReducedMotion()`; wire `CircleProgress`/`AesEventTimeline`/`ProgressIndicator` into Academy Progress, Reader timelines, and Progressive Cases; deploy non-scoreable `PretestHook (#11)`, `MinimalPairContrast (#8)`, `MenuSelfExplanation (#13)`, `ClassificationMatrix (#10)`, `TextErrorAudit (#19)`, and upgraded `ScenarioTransferCheck (#29)`.
- **Educational Justification:** Dual coding (`Paivio`; `Mayer 2020`), pretesting (`St. Hilaire 2024` $g=0.54$), self-explanation (`Bisra 2018` $g=0.55$), interleaving contrasts (`Brunmair & Richter 2019` $g=0.67$), progressive clinical vignettes (`Sim 2022`).
- **Dependencies:** P0.1 (a11y baseline).
- **Clinical/Academic Research Needed:** Bilingual visual review of SVG diagram text/RTL layout + clinical review of any anatomical/care diagram.
- **Technical Implications:** Zero new npm dependencies; `<120 KB` SVG/RN modules; RTL diagram check automated in Jest + human visual check.
- **Risks:** RTL layout clipping on SVG text labels—mitigate by vertical `AesEventTimeline` flow + isolated numeric tokens.
- **Acceptance Criteria:** Zero `imageUnavailable` placeholders in lessons; `MinimalPair`, `ClassificationMatrix`, `TextErrorAudit`, and `Debrief + Transfer` pass TalkBack + 200% scale + full Jest suite.
- **Regression & Safety Requirements:** Zero decorative imagery; all clinical workflow flowcharts carry persistent `Educational Concept Aid` label.
- **Expected Educational Benefit:** Transforms Academy from text-and-quiz screens into multi-modal visual and reasoning instruction.

### Batch P1.3 — Track A Unblocked Non-Clinical Content & Tri-Lingual Glossary Activation
- **Objective:** Populate live `glossaryTerms` (`FR/AR/EN` currently `[]`!) and elevate **non-clinical / non-conflicted lessons** (`lesson-aes-exposure-and-reporting` M1-04, `lesson-prevention-system-safety` M5-01, *Acute Psychological Shock & Non-Punitive Calm* new micro-lesson, *Pretesting/Spacing Strategy* supplementary lesson) through multi-activity sequences + human bilingual/editorial sign-off.
- **Scope:** Build 15+ verified FR/AR/EN glossary items separating factual vs statutory AT vocabulary (`Law 2004-63`, `Code du travail` boundaries) with inline modal peek (`AMBOSS`-lite); deploy `TextErrorAudit` (scrubbing patient initials/CIN from `nurse_incidents`), `Matching` (Role vs Actor), `Ward Perspective Critique`, and safety-culture vignettes (`Braiki 2019` / `Tlili 2020/2022` accurately scoped!). Fix `HelpGlossaryScreen.tsx:123` `nurseMode` filter or add explicit link from Academy to full verified Academy Glossary!
- **Educational Justification:** Solves real Tunisian nursing diglossia/cognitive translation overhead (`Family K`) and prepares authentic non-clinical competencies without waiting on physician clinical sign-offs (`C-1`..`H-1`).
- **Dependencies:** P1.1 & P1.2; full-text verification recommended before expanding claims from `Braiki`/`Tlili`.
- **Clinical/Academic Research Needed:** Independent FR/EN/AR bilingual reviewer + educational/editorial reviewer (no physician approval blocker required for strictly non-clinical confidentiality/learning lessons, though *Médecin du Travail* consultation strengthens workplace accuracy!).
- **Technical Implications:** Populate `glossaryTerms` + `conceptGraph` in `modules.ts`; enforce `validation.ts` non-clinical scope guards.
- **Risks:** Accidental drift of legal notes into statutory filing advice—enforce explicit disclaimer boundary checks.
- **Acceptance Criteria:** `≥1` non-clinical AES module/lessons + full bilingual Glossary reach `published` status cleanly via named human reviewers!
- **Regression & Safety Requirements:** Strictly preserves `Option A` boundary (SANAD never equals AT/CNAM declaration).
- **Expected Educational Benefit:** Delivers immediate, verified bilingual clinical-adjacent value to Tunisian nursing learners.

### Batch P1.4 — Track B Clinical Governance Clearing & Core Curriculum Completion (`M1–M5`)
- **Objective:** Resolve the **11 clinical/terminology blocks (`C-1`, `CR-Q02`, `G-1`, `G-2`, `F-1`, `H-1`, `CR-18`, `CR-12/17`, `CR-21`, `CR-22`, `CR-02` + `هذه المتابعة` & `localization/index.ts L3131/L3251/L3816`)**, replace the **7 placeholder lesson slots**, upgrade all 12+ substantive core lessons to include **≥2 varied checks + `Analyze/Scenario` tasks**, and ship verified `clinical_sensitive` Modules 1–5 (`under_clinical_review → approved → published`).
- **Scope:** Author structured multi-activity lessons across M1–M5 using `Pattern A–E`, including M2 Ocular/Mucosal template, M3 Prompt Consultation & Shift Scenarios, M4 Follow-Up & `Baraketi` Adherence Scenarios, M5 PPE Classification & Sharps Safety; resolve `UrgentFirstAidScreen GAP-02` simultaneously with verified physician parameters (`clinicalProtocolConfig.ts`).
- **Educational Justification:** Moves curriculum out of `100% draft core` and fixes severe lower-order skew (`0 Analyze/Evaluate` items!).
- **Dependencies:** **MANDATORY Named Tunisian Physician + Named Arabic Clinical Reviewer + Editorial Sign-Offs** + frozen SHA-256 baseline packets (`A32`–`A40` workflow).
- **Clinical/Academic Research Needed:** Tunisian Ministry/ISST/Hospital occupational-health resolution of Guide contradictions (`C-1`, `CR-Q02`, `F-1`, `G-1`, `H-1`) + inspection of full texts for `Baraketi (2026)` (resolving DOI dispute) & `ANSI/INRS` ocular references if cited.
- **Technical Implications:** Author content via existing `BUNDLED_ACADEMY_CONTENT` + automated baseline generator scripts.
- **Risks:** Clinical reviewer delays blocking PFE academic calendar (**highest project risk** per `SANAD_APPROVED_SCOPE §5`); mitigate by launching Track A + engine work cleanly in parallel while physician dossier circulates.
- **Acceptance Criteria:** 0 unresolved placeholder slots in published modules; every clinical claim traces via `claimSourceMappings` + SHA-256 signed baseline; `UrgentFirstAidScreen` branched cleanly (`GAP-02` closed).
- **Regression & Safety Requirements:** Zero unpublished drafts leak through `loadBundledAcademy()`; unchanged lessons retain verified hashes.
- **Expected Educational Benefit:** Complete, safe, authentic FR/AR/EN nursing AES core curriculum.

---

## P2 — Adaptive Engine, Opt-In DSR Retention & Visual Vigilance Upgrades

### Batch P2.1 — Explainable Deterministic Adaptive Router & Diagnostic Pre-Check (`core/`)
- **Objective:** Implement `Beta-Binomial + Weighted PFA` learner-state tracking, `Concept Dependency DAG`, error-responsive contrast injection, diagnostic pre-check fast-tracks (anti-expertise reversal), and optional confidence calibration (`#24` + hypercorrection flagging) (`Deliverables 6 & 8`).
- **Scope:** Pure TS `adaptEngine.ts` + `evidence-model.ts`; optional 3-item module Diagnostic Pre-Check (`Pattern F`); transparent `"Why this is recommended"` caption banner; `ActivityShell` confidence bar + calibration quadrant summary.
- **Educational Justification:** Avoids novices stalling & prevents experienced RNs suffering expertise reversal (`Kalyuga 2007`); exploits high-confidence error reconsolidation (`Metcalfe 2017`).
- **Dependencies:** P1.1, P1.2, and rich concept/variant metadata (`≥2` variants per objective).
- **Clinical/Academic Research Needed:** Define concept prerequisite edges & error-tag taxonomy validated by nursing educator (`nursing_educational`).
- **Technical Implications:** Pure functional TypeScript in `src/features/academy/core/` with comprehensive unit-test suite covering deterministic paths & edge cases.
- **Risks:** Learner confusion if route recommendations feel restrictive—always display `"Or browse all modules freely"` bypass.
- **Acceptance Criteria:** Deterministic adaptive unit tests verify all 5 routing rules, confidence-miss hypercorrection escalation, and zero silent PII use.
- **Regression & Safety Requirements:** Mandatory safety disclaimers and critical boundaries stay unskippable during Diagnostic Fast-Tracks.
- **Expected Educational Benefit:** Personalized offline guidance saving experienced nurses ~40–60% redundant reading while pinpointing individual gaps.

### Batch P2.2 — Consent-Gated Opt-In Local Persistence & Interleaved DSR Scheduler (`storage/` + `DSR`)
- **Objective:** Enable genuine multi-day spaced retrieval (`DSR/FSRS-lite` + **Rawson & Dunlosky** successive relearning criterion + **Brunmair & Richter** interleaved lookalike sprints) via an **explicitly consented, isolated local SQLite profile** (Migration `13+`), preserving **Anonymous Volatile Session Mode as default** (`Deliverable 9`).
- **Scope:** Fix Jest `op-sqlite` mock `UPSERT` deficiency; add isolated Migration `13+` Academy tables (`academy_local_profiles`, `academy_objective_state`, `academy_immutable_events`, `academy_review_schedule`); implement explicit opt-in consent modal, optional shared-device quick lock/auto-clear, instant `"Delete All Learning Progress"` button, `MAJOR/MINOR/PATCH/withdrawn` version compatibility engine, and `AcademyRevisionScreen` 3–5 item interleaved sprint runner.
- **Educational Justification:** Solves live SANAD's #1 retention gap (RAM wipe kills `[1, 3, 7, 21]` spacing completely) while bringing ~20–30% review-load reduction vs SM-2 (`FSRS / Ye et al.`).
- **Dependencies:** **Explicit User/Supervisor Privacy Approval** (amending/supplementing session-only default via Opt-In Consent Model under Tunisian `Loi organique n° 2004-63 Art. 27, 31, 32, 45`); P0.2, P2.1.
- **Clinical/Academic Research Needed:** Institutional legal/ethics confirmation (`Programme III B5`) verifying opt-in non-clinical Academy SQLite tables never merge with `nurse_incidents` or PFE `SND-XXX` records.
- **Technical Implications:** Isolated tables + `v1–v12` untouched + `resetDemoScenario` non-contaminating guard + Jest SQLite mock overhaul.
- **Risks:** Shared hospital device cross-user viewing if nurse forgets to sign out/wipe—mitigate by making **Session-Only Mode the one-tap default** and highlighting *"Best for personal phone"* on opt-in card + 1-tap wipe button in header.
- **Acceptance Criteria:** Zero SQLite writes occur in default anonymous mode; opt-in mode survives cold restart accurately, groups confusable items into interleaved sprints, handles `MAJOR` version resets cleanly, and wipes cleanly with zero residue on clinical tables.
- **Regression & Safety Requirements:** Hard integration assertion verifying zero FK/join links between Academy tables and `nurse_incidents`/`care_plans`.
- **Expected Educational Benefit:** Transforms short-term shift learning into durable multi-month practice retention.

### Batch P2.3 — Visual Vigilance Simulations ("Ward Room of Errors"), Faded Examples & Bilingual Teach-Back
- **Objective:** Ship high-leverage visual & communication renderers (`VisualHazardHuntRenderer #18`, `FadedExampleRenderer #14`, `StructuredClozeRenderer #9`, `FlashcardDrill #12`, `TeachBackCheck #17`, `RolePerspectiveSim #27`).
- **Scope:** Author 2D SVG Ward Room-of-Errors scenes (sharps station, bedside splash prep) with accessible dual-mode list toggle; build faded worked-example steppers for M2/M3/M4/M5; add M5/M6 cross-ward transfer scenarios (Dialysis, Night Shift ICU, Primary Care Clinic) + optional HBV vaccination module (once `F-1/G-2` signed off).
- **Educational Justification:** Room-of-Errors systematic review (`Lee 2023`), worked-example fading (`Renkl 2014`), Cognitive Flexibility (`Spiro`), clinical reasoning 2D sims (`Sim 2022`).
- **Dependencies:** P1.2 (SVG asset architecture), clinical & bilingual sign-off for ward scenes.
- **Clinical/Academic Research Needed:** Clinician + ward nurse validation of realistic Tunisian ward visual details (`no false hazards`).
- **Technical Implications:** Pure `react-native-svg` + `ActivityShell` wrappers; zero large bitmaps.
- **Risks:** Visual clutter or TalkBack confusion on SVG canvases—mitigate via mandatory `"Accessible Zone List"` toggle giving identical functionality cleanly.
- **Acceptance Criteria:** Both SVG canvas and accessible list pass full WCAG 2.1 AA + TalkBack keyboard navigation across FR/AR/EN.
- **Regression & Safety Requirements:** Non-punitive debriefing mandatory on all hunts/scenarios.
- **Expected Educational Benefit:** Trains real environmental hazard scanning and calm interprofessional communication offline.

---

## P3 — Optional Future Extensions (Post-PFE / Institutional Scale)

### Batch P3.1 — Tier-2 Offline Facilitator Huddle Kit & Educator Pack
- *Objective:* Static printable/in-app 5-minute *Ward Huddle Discussion Cards* (`#31`) enabling peer-assisted discussions (`Choi 2021` $ES=0.50$; `Tlili 2022`) with zero networking/backend or supervisor grading telemetry.
- *Dependencies:* Hospital *surveillant*/ISSI instructor co-design; Scenario 3+ institutional piloting.

### Batch P3.2 — Post-PFE Psychometric Item Calibration & Signed Institutional Content Bundles (`Scenario 4–5`)
- *Objective:* Use anonymized PFE/cohort data externally (1PL/Rasch facility & locale DIF diagnostics) to tune DSR priors & retire weak items; optionally support cryptographically signed offline/institutionally-approved bundle packs (`OTA`) once ANCS (`Décret-loi 2023-17`) and MoH/MESRS governance exist.
- *Dependencies:* Completion of Scenario 2 PFE; formal Tunisian sovereign hosting & legal approvals (never before!).

---

## Explicitly Excluded / Permanently Rejected Track

| Feature | Reason Preserved Across Programme |
|---|---|
| **XP, Levels, Leaderboards, Punitive Streaks, Hearts, Countdown Quiz Timers** | Scientifically ineffective/harmful (`Hattie & Timperley`, `Almeida 2023`, `Rodrigues 2022`), causes burnout & careless clicking, breaches frozen user/P0 governance (`A24`). |
| **Certification / "Clinically Competent" Language or In-App Badges** | Falsifies `Miller Shows How / Does` & `Kane (2013)` scope boundaries; mobile apps verify `Knows / Knows How` readiness only. |
| **Autonomous Clinical Risk Scoring, PEP Drug Choice/Dosage, Source-Patient Registry** | Crosses into illegal/unsafe CDSS (`Option A`, `Décret 93-1155`, `Law 2004-63`). |
| **Drag-and-Drop-Only Mechanics, Heavy Video/Audio Packs, 3D/VR Unity/WebGL, On-Device LLM Free-Text Graders** | Fails accessibility (`TalkBack`/`48dp`), APK offline sizing, ward ergonomics, battery, determinism, and French–Arabic clinical reliability. |
| **Storing PFE T0/T1/SUS Data Inside Clinical/Academy Tables or Linking Academy Logs to `nurse_incidents`** | Violates `Law 2004-63 Art. 63/66–68`, Helsinki 2024, CIOMS, and SANAD Option A isolation. |

---

# SANAD Academy — Deliverable 14: Academy Excellence Framework
## Multi-Gate Verification of Pedagogical Quality, Governance & Real Learning Effectiveness

> [!WARNING]
> **Anti-Illusion Core Principle:** Passing automated Jest/TypeScript suites (`100% green CI`) proves **code determinism**, NOT learning! Learner thumbs-up scores (`Moore Level 2 Satisfaction`) prove **acceptability**, NOT retention or transfer! Passing immediate in-app quizzes (`short-term fluency`) does NOT equal durable ward readiness (`Miller Knows How`) or clinical skill (`Shows How / Does`)!  
> Therefore, SANAD Excellence requires **8 non-substitutable gates**. Failing *any single gate* blocks claims belonging to that gate.

---

## Overview of the 8 Non-Substitutable Evaluation Gates

| Gate | Focus Domain | Evidence Method & Owner | What Passing Warrants |
|---|---|---|---|
| **Gate 1** | Technical, Schema & Security Verification | Jest unit/integration tests, `tsc`, ESLint, `validation.ts`, `git diff --check` *(Engineering)* | Structural schema compliance, fail-closed draft isolation, `firstAttemptOutcome` immutability, zero clinical DB leakage. **Never warrants content accuracy!** |
| **Gate 2** | Clinical Evidence & Legal Boundary Governance | Named Tunisian MD / OH Physician (`Décret 93-1155`) using SHA-256 baseline packets *(Clinical Authority)* | Source traceability, conflict resolution (`C-1`, `CR-Q02`, `G-1`, `F-1`, `H-1`), absence of diagnostic/PEP overreach. |
| **Gate 3** | Bilingual FR/AR/EN Linguistic Equivalence | Independent qualified FR/AR medical educator/translator reviewing baseline JSON/TS copy side-by-side *(Linguistic Reviewer)* | Semantic parity across all 3 locales, clinical-to-caregiver register fit, RTL/bidi numeral integrity (`writingDirection: 'ltr'`), zero `هذه المتابعة`-style drift. |
| **Gate 4** | Instructional Design & Cognitive Load Quality | Nursing educational specialist rubric review *(Instructional Auditor)* | Objectives aligned to cognitive tier (`Analyze`/`Apply` present), `CLT` word caps respected, distractor plausibility, zero decorative Mayer Coherence violations, zero XP/punitive language. |
| **Gate 5** | Physical Device Accessibility & Ergonomics | Hands-on physical Android device audit (Entry + Mid devices) *(QA + End-Users)* | TalkBack clean announcement order, `48dp` minimum targets, WCAG 2.1 AA contrast, `200%` OS font scaling without truncation, RTL visual layout, `useReducedMotion()` static fallback, 100% airplane-mode cold launch. |
| **Gate 6** | Psychometric & Kane Validity Audit | Opt-in PFE cognitive debrief (`N=5–10`) + pilot (`N=10–15`) item analytics (`p`, $r_{pb}$, distractor %, FR vs AR DIF) *(Research Team)* | Every core objective measured across `≥2` format variants without misleading wording, guessing illusions (`50% T/F`), or French–Arabic language bias (`DIF < 0.15`). |
| **Gate 7** | Cognitive Engagement, Efficiency & Calibration | Anonymous PFE/pilot telemetry *(only when ethics-approved)* | Improved confidence calibration (declining `very_sure + wrong` rate over drills), `3–6 min` median micro-session completion, low hint-dependency trajectory, absence of rapid-tap speed-gaming (`<1.5s` spam). |
| **Gate 8** | Empirical Learning, Delayed Retention & Transfer | Controlled Study (`PFE N=40–60`, T0 vs T1 `≥2w` + Scenario Transfer + SUS/AIM; post-PFE OSCE/ward audit externally) *(Academic / Hospital Investigators)* | Real pre/post knowledge gain (benchmark target Cohen's $d \ge 0.50$), **delayed unassisted recall retention (`≥2–4 weeks`)**, and non-overclaiming scenario transfer (`Moore Level 3/4`). |

---

## Detailed Evaluation Criteria by Gate

### Gate 2 & 3 — Evidence & Linguistic Verification Standards (Non-Negotiable)
1. **Hash Lock Rule (`A32`–`A40`):** Human clinical and bilingual sign-offs bind strictly to exact UTF-8 **SHA-256 baseline hashes**. Any character edit to clinical copy or feedback triggers invalidation requiring targeted re-review before `status → 'published'`.
2. **Evidence Tier Disclosure:** Primary guideline locators vs secondary study abstracts (`Baraketi`, `Braiki`, `Tlili`) vs statutory texts (`Law 2004-63`) stay distinguished transparently inside learner `reference_card` views. Silence never counts as approval.

### Gate 4 & 5 — Cognitive Load & Physical Ergonomics Checklist
- **Micro-Session Fluency:** Every lesson completes smoothly within its declared `estimatedMinutes` (`3–6 min`) in airplane mode under cold startup.
- **Typography & Bidi Verification:** No inverted timestamps, percentages, acronyms (`AES`, `TPE`, `p. 13 §7.1`), or overlapping Arabic diacritics across Android OEM WebViews/React Native Text engines.
- **No-Drag Universal Access:** `Ordering`, `Matching`, `ClassificationMatrix`, `VisualHazardHunt` (via Accessible Item List switch), and `TextErrorAudit` all complete cleanly using single-finger taps and TalkBack swipe traversal.

### Gate 6 & 7 — Psychometric & Calibration Health Thresholds
- **Balanced Coverage Index:** Target **≥40%** of graded objectives at `Apply` / `Analyze` (`Scenario Transfer` + `Minimal Pair` + `Audit` + `Matrix`), preventing pure definition quizzes (`currently 0% Analyze` in `modules.ts`).
- **Calibration Improvement Metric:** Measure **Calibration Bias** (`Mean Confidence - Empirical Accuracy`) & **High-Confidence Error Rate** across sequential practice blocks—demonstrating SANAD actively dismantles dangerous false certainty rather than merely feeding trivia.
- **Zero Abusive Burden:** Mean spaced-revision sprint respects **≤5 items / ≤4 minutes** ceiling; abandonment inside `scenario_branch` remains under `15%`.

### Gate 8 — Empirical Effectiveness Protocol (Expanding the PFE Study Safely)
Building safely atop SANAD's existing PFE research plan (`N=40–60` nurses, targeting `30–45` pairs, `25–30` identical French/Arabic-locked MCQs, physical `SND-XXX` cards outside SQLite, `SUS` + `AIM`):
1. **Separate Knowledge (`T0/T1`) vs Transfer (`Vignettes`) vs Retention (`T2 Delayed`):** Include at least 4–5 **novel unseen short clinical scenarios** inside the paper `T1` assessment (testing **far/near transfer** across unpracticed ward variations rather than memorized app phrasing alone!). If post-PFE institutional capacity allows a `T2` follow-up (`4–8 weeks`), quantify durability decay directly.
2. **Usability & Cognitive Load Triangulation:** Pair `SUS` & `AIM` with brief **Paas Cognitive Load 9-point subjective effort** rating + qualitative cognitive debriefing in Arabic/French to confirm bilingual UI imposes low extraneous burden (`Gate 3/5`).
3. **Strict Prohibition on App-Internal PFE Contamination:** Never write `T0`/`T1` scores or `SND-XXX` identity mappings into SANAD SQLite (`Law 2004-63 Art. 67`).
4. **Honest Reporting Rule (`Moore 2009`):** Even if `T1 - T0` shows $d \ge 0.50$, thesis and app materials report **improved AES knowledge and conceptual reasoning readiness (`Knows / Knows How`)**, explicitly acknowledging that physical skill performance (`Shows How`, e.g., lab PPE audit) and ward adherence (`Does`, *Moore Level 5+*) remain outside single-app attribution without companion institutional interventions (`Tlili 2022` safety rounds + hospital OH infrastructure).

---

## Lifecycle Maintenance & Withdrawal Audit Loop (Continuous Governance)

- Whenever new Tunisian Ministry guidelines publish or institutional protocols shift (`CR-*`), Governance audits active `claimSourceMappings`: impacted lessons move promptly via `MAJOR` update reset or `withdrawn` status so **outdated instructions never silently linger on nurses' phones**.

---

# SANAD Academy — Deliverable 15: Executive Master Synthesis
## Direct Answers, Architectural Vision & Strategic Action Plan

> **Audit Integrity Reminder:** Research ONLY — zero repository files modified (`c:/Users/User/Desktop/sure/AES-Guardian-phase0.2` verified clean relative to initial state). Research Programme I was confirmed absent across the corpus and never reconstructed. All live code, evidence limitations, and frozen boundaries were directly verified.

---

## 1. Foundational Question: What Should the Best Possible Learning Engine for SANAD Academy Be, and How Should It Work?

**The best possible learning engine for SANAD Academy is NOT a flashcard clone, NOT a video library, NOT a point/streak game, and NOT a black-box AI tutor.**  

It is a **deterministic, offline-first, cognitively engineered micro-learning and reasoning engine** built directly atop SANAD's verified React Native (`0.76.9`) / TypeScript architecture—purpose-built for busy, fatigued, bilingual (French/Arabic) Tunisian nurses and nursing students preparing to prevent, calmly navigate, document, and orient around **Accidents d’Exposition au Sang (AES)**.

It works as an integrated **5-stage closed loop**:
1. **Activate & Expose Mental Models (`Pretesting / Private Constructed Recall`):** Short 3–6 minute shift-friendly micro-lessons adapt across **6 pedagogical patterns** (never one rigid template), surfacing intuitive myths first (`St. Hilaire 2024`; `Sinha & Kapur 2021`) or compressing basics via diagnostic pre-checks for experienced RNs (`Kalyuga 2007`).
2. **Teach via Dual-Coded Clarity & Contrastive Worked Scaffolding (`SVG Diagrams + Fading`):** Compact offline `react-native-svg` schemas, timelines (`AesEventTimeline`), and **Full → Faded Worked Examples** (`Renkl 2014`) strip bilingual medical translation clutter while contrasting confusing lookalikes (*intact skin vs micro-lesion*, *non-hematic vs blood-stained fluids*, *factual SANAD log vs formal AT/CNAM declaration*).
3. **Practice Decision-Making Through 2D Vignettes & Hazard Vigilance (`Room of Errors + Branching Cases`):** Lightweight accessible 2D scenarios, progressive disclosure cases (`Cook 2010`; `Sim 2022`), PII documentation audits, and vector **"Ward Room of Errors"** hazard hunts (`Lee 2023`) build situated vigilance (`Knows How`) without pretending to assess bedside dexterity (`Shows How`).
4. **Respond With 4-Layer Elaborative Feedback & Confidence Calibration (`Hattie & Timperley`; `Metcalfe`):** Every check diagnoses the exact misconception or swapped rule, anchors clinical/legal scope boundaries transparently (`Layer 1–4`), flags **confident errors** gently for heightened reconsolidation, and routes learners through immediate minimal-pair remediation loops.
5. **Stabilize Through Deterministic Adaptive Sequencing & Spaced Interleaving (`PFA + DSR/FSRS-lite`):** An explainable Concept Dependency DAG + Beta-Binomial/PFA tracker distinguishes unassisted first-attempt understanding from assisted retries (`Kane 2013`), assembling **3–5 item interleaved contrast sprints** (`Brunmair & Richter 2019`)—operating strictly session-locally by default, and unlocking full multi-day spaced retention only when a learner explicitly opts into an isolated local profile (`Deliverable 9`).

---

## 2. Direct Answers to All 13 Commission Sub-Questions (Section 21)

### Q1. Which learning methods are best suited to SANAD?
Highest-utility, highest-feasibility methods backed by Level-1 meta-analyses (`Deliverable 2` & `12`):
- **Retrieval practice + elaborative feedback** ($g=0.73$, Rowland 2014) across `constructed_recall`, cued cloze, and high-discriminability MCQs.
- **Target-specific pretesting (`g=0.54`, St. Hilaire 2024) & Productive Failure (`Sinha & Kapur 2021`)** for entrenched AES myths (*bleeding wound*, *ocular antiseptics*, *reporting=punishment*).
- **Contrastive/Interleaved discrimination** ($g=0.67$ for confusable categories, Brunmair & Richter 2019).
- **Spaced retrieval & successive relearning** (Cepeda 2006; Rawson & Dunlosky 2011).
- **Worked examples with progressive fading & menu self-explanation** (Renkl 2014; Bisra 2018 $g=0.55$).
- **2D virtual clinical scenarios + structured post-case debrief + "Room of Errors" visual hazard hunts** (Cook 2010/2011; Sim 2022; Lee 2023).
- **Confidence calibration** (`Metcalfe 2017`) and **bilingual FR↔AR term bridging** (`Family K`).

### Q2. Which activity types should SANAD support?
Beyond the **7 existing live renderers** (fixing `ConstructedRecall` 44dp → 48dp and `Ordering` unshuffled bug first!), prioritize adding (`Deliverable 3`):
- **High-yield near-term (`P1–P2`):** `Minimal-Pair Contrast`, `Classification Matrix`, `Pretesting Hook`, `Menu Self-Explanation`, `Structured Cloze`, `Faded Worked Example`, `Factual Documentation PII Audit`, `Progressive Disclosure Case + Scenario Transfer Check`, `2D SVG Ward Room-of-Errors (w/ TalkBack list)`, `Interactive Timeline Audit`, `Bilingual Flashcard Drill`, and optional `Confidence-Weighted Toggle` across `ActivityShell`.
- **Defer/Exclude:** Drag-and-drop-only mechanics, countdown timers, raw NLP free-text grading, and game-show wheels/leaderboards.

### Q3. How should lessons and modules be organized and sequenced?
Abandon rigid 1-template-fits-all screens (`Deliverable 5`). Pair a **Concept Dependency DAG** (soft prerequisites allowing free navigation while inserting 60-sec anchor bridges upon confusion) with **6 Pedagogical Lesson Patterns** (`Standard Micro`, `Productive Failure`, `Faded Worked Example`, `Progressive Case`, `Visual Vigilance`, `Diagnostic Pre-Check Fast-Track`), capping sessions cleanly at **3–6 minutes / 65-word prose cards** for clinical shift usability and bilingual FR/AR/EN clarity.

### Q4. How should adaptive learning work without AI or cloud dependency?
Via a **100% deterministic pure-TypeScript policy engine** (`Deliverable 6`): combining a **Concept Dependency DAG + Weighted Beta-Binomial/PFA state vector** (cold-start immune, unlike 4-param BKT or deep neural nets) + **5 explicit adaptation rules** (diagnostic fast-track compression against expertise reversal; error-tag minimal-pair injection; high-confidence error recovery priority; scaffolding retreat after consecutive misses; and interleaved spaced sprint selection). Every nudge displays a plain-language **Transparency Caption** explaining *why* it appeared.

### Q5. How should feedback, hints, and error correction work?
Deploy a **4-Layer Elaborative Feedback Contract** (`Deliverable 7`) grounded in Hattie & Timperley (`Task + Process + Self-Regulation`, zero empty praise) and Shute (2008): (1) calm diagnostic observation + distractor/inversion/omission rationale, (2) core rule takeaway, (3) collapsible clinical boundary & verified source locator drawer, and (4) single concrete next-step CTA. Pair with **2-level Socratic progressive hints** before revealing answers, dual-timing on branching scenarios (narrative cue per choice; synthesized rule consolidation at Debrief), and zero clinical extrapolation.

### Q6. How should SANAD evaluate whether learning has genuinely occurred?
Implement the **Kane-grounded 8-Tier Evidence Separation** (`Deliverable 8`): cleanly splitting `Unseen → Exposure → Ungraded Participation → Assisted/Retried Correction → Immutable First-Attempt Discrimination → Multi-Format Consistency → Delayed Retention Stability (>24h+) → Scenario Transfer` while holding **External Clinical Competence (`Miller Shows How/Does`) permanently outside app scope**. Never equate button completion, ungraded reveals, immediate retries, or `1-MCQ` wins with durable competence; validate empirically via SANAD's 8-Gate Excellence Framework (`Deliverable 14`, PFE `T0/T1 ≥2w` + novel transfer vignettes + `SUS/AIM`).

### Q7. How should spaced revision and long-term retention work?
Fix live [learning-engine.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learning-engine.ts) early-revision rejection and single-pass spacing (`Deliverable 9`): require **2 distinct in-session contexts** before spacing eligibility, cycle **isomorphic variant items** across **3–5 item confusable interleaved sprints**, handle guideline updates selectively via `PATCH / MINOR / MAJOR / withdrawn` compatibility, and target calibrated **DSR / FSRS-lite** decay (`~20–30%` more efficient than SM-2). **Preserve volatile RAM session mode as the shared-device default**, presenting **Consent-Gated Isolated SQLite Migration `13+`** explicitly for user decision (`Art. 27/32/45` privacy compliance + instant wipe).

### Q8. How should visual, interactive, and simulation methods work offline without heavy dependencies?
Pure **`react-native-svg 15.12.1`** local component registry (`< 120 KB`) + **`react-native-reanimated 3.18.2`** gated strictly by `useReducedMotion()` + wired existing components in [src/components/saved/](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/) (`CircleProgress`, `AnimatedProgressCard`, `AesEventTimeline`, `ProgressIndicator`, `Questionnaire`), pairing every interactive SVG Room-of-Errors/diagram with localized **TalkBack-accessible item lists**, spatial contiguity callouts, and `0` bundled videos/3D engines (`Deliverable 11`).

### Q9. How can SANAD remain engaging and motivating without violating frozen constraints on XP, streaks, leaderboards, timers, and badges?
Follow Self-Determination Theory and `Sailer & Homner (2020)` / `Almeida (2023)` / `Rodrigues (2022)` (`Deliverable 2.J`): replace manipulative streaks/points with **meaningful agency and mastery clarity**—realistic ward dilemma missions (`Shift Readiness`), detective-style hazard hunts (`Ward Room of Errors`), non-punitive error-recovery arcs, diagnostic time-savers (`Pre-Check Fast-Track`), calm retention constellation visuals (`CircleProgress`), and empowering collegial feedback that respects nurse dignity.

### Q10. Which ideas should be implemented now (P0/P1), later (P2/P3), or rejected completely?

| Priority Tier | Core Scope |
|---|---|
| **P0 (Immediate Safety & Truth Fixes)** | Fix `ConstructedRecall` `44→48dp` & `Ordering` unshuffled start (`L21`) + `AppButton`/`BreathingAnimation`/`AndroidManifest`; implement immutable `firstAttemptOutcome` & honest status labels; advance frozen `v1.3.1` (`A40`) through independent non-clinical review. |
| **P1 (Core Engine & Track A/B Curriculum)** | 4-Layer feedback + progressive hints; SVG diagram registry replacing `'imageUnavailable'`; wire `saved/` UI components; deploy 6 Lesson Patterns + Pretesting / Minimal-Pair / Matrix / PII Audit / Scenario Transfer; activate Track A unblocked non-clinical lessons & FR/AR/EN Glossary; then resolve clinical blocks (`C-1`..`H-1`, `GAP-02`) to publish Modules 1–5 (`19/19` slots). |
| **P2 (Adaptive, DSR Retention & Vigilance)** | Pure-TS `Beta-Binomial + PFA` router + Diagnostic Fast-Track + Confidence Calibration; explicit user-approved Consent-Gated SQLite `DSR/FSRS-lite` + interleaved sprints + semantic versioning; 2D SVG Ward Room-of-Errors & Faded Worked Examples. |
| **P3 (Future Optional)** | Tier-2 Offline Ward Huddle Facilitator Cards; post-PFE Rasch item-health analytics & institutionally governed signed content packs (`Scenario 4–5`). |
| **Permanently Rejected** | XP, points, streaks, leaderboards, countdown timers, certification badges, drag-only controls, video/3D/VR/LLM bloat, clinical PEP/risk calculators, silent shared-device profiling, linking Academy data to `nurse_incidents` or PFE `SND-XXX` data. |

### Q11. What clinical, educational, technical, and governance work must happen before implementation?
1. **Named Clinical Sign-Offs (Stage 1 Blocker):** Resolution of `C-1`, `CR-Q02`, `G-1`, `G-2`, `F-1`, `H-1`, `CR-18`, `CR-12/17`, `CR-21`, `CR-22`, `CR-02` + `clinicalProtocolConfig.ts` + `UrgentFirstAidScreen` branching.
2. **Named Bilingual Arabic–French Clinical & Linguistic Reviewers:** Fixing `"هذه المتابعة"` (`M2`), `L3131`/`L3251`/`L3816` (`localization/index.ts`), and certifying all FR/AR/EN equivalence (`Gate 3`).
3. **Research & Legal Governance:** CEI / ISSI *Comité PFE* / Hospital DG-DRS approvals before field recruitment; explicit INPDP separation & Law `2004-63` decision on opt-in persistent Academy SQLite (`Deliverable 9`).
4. **Full-Text Evidence Verification (for M4/M5):** Inspect full texts of `Baraketi (2026)` (resolving DOI conflict), `Braiki (2019)`, `Tlili (2020/2022)` before expanding claims beyond abstracts.

### Q12. What curriculum areas are still missing or underdeveloped?
Audited directly in [Deliverable 10](./deliverable_10_curriculum_gap_analysis.md):
- **7/19 empty core placeholder slots** (`M2-03`, `M3-02..04`, `M4-02..04`) and **0/19 core lessons published**!
- **Zero** `analyze`/`evaluate` objectives (`9 understand`, `1 remember`, `2 apply`), **zero** core `scenario_branch`/`ordering`/`matching`/`constructed_recall`, **zero** glossary entries (`[]`).
- **Missing high-value domains:** (1) Acute post-exposure psychological calm & non-punitive self-advocacy, (2) Hepatitis B vaccination/anti-HBs literacy (pending `F-1/G-2`), (3) Deep Tunisian privacy/AT legal boundary practice (`Law 2004-63` / `94-28` / `95-56`), (4) Ward-varied ergonomic device contexts (dialysis, night shift ICU, obstetrics, primary care), (5) Bilingual peer/trainee teach-back communication, and (6) Cross-module capstone synthesis cases.

### Q13. Where is the greatest opportunity to make SANAD dramatically better than a normal quiz app?
Combining **four mutually reinforcing edges**:
1. **Safety-Critical Contrast & Pretesting Precision:** Teaching *confusable high-consequence boundaries* (bloodless vs blood-tinged secretions, medical care vs HR declaration, prohibited gestures) using proven `g=0.54–0.67` cognitive interleaving & myth refutation—where conventional apps test shallow definitions.
2. **Confidence-Calibrated Clinical Vigilance Offline:** Coupling 2D vector **"Ward Room of Errors"** hazard hunts + scenario recovery arcs + hypercorrection flags (`very_sure` misses) inside a 100% offline, instant-loading nursing break companion.
3. **Bilingual Tunisian Reality Fluency:** Zero-friction French ↔ Arabic ↔ bedside care terminology bridging (`glossaryTerms` peek + RTL-clean bidirectional typography), removing a hidden working-memory barrier conventional English/French apps ignore.
4. **Radical Epistemic Honesty:** Never inflating scores into fake clinical "mastery" or shaming nurses with streaks—earning rare clinician trust as a serene, evidence-anchored ally.

---

## 3. Unresolved Decisions Requiring Explicit User / Owner Confirmation

1. **Persistence Architecture (`Deliverable 9`):** Confirm keeping **Session-Only RAM as default** AND authorize whether to build **Opt-In Consent-Gated Local SQLite Migration `13+`** (`P2.2`) for nurses wanting durable multi-day spaced repetition on personal phones.
2. **A40 & Track A Immediate Execution Approval:** Confirm launching **P0 fixes** (`48dp`, ordering shuffle, `firstAttemptOutcome`) + **P1.3 Track A non-clinical content** + submitting A40 `v1.3.1` to external reviewers immediately while Physician/Arabic recruitment proceeds on Track B.
3. **Long-Term Relationship of `HelpGlossaryScreen` & `AcademyGlossaryScreen`:** Decide whether `HelpGlossaryScreen.tsx:123` (`nurseMode` filtering `'exposure'` only) merges into or cross-links cleanly with the enriched public `AcademyGlossaryScreen`.

---

## 4. Recommended Single Clearest Immediate Next Step

**Execute Batch P0 (Technical & Assessment Truth Foundation) + Initiate A40 Reviewer Packet Routing in parallel:**  
Fix the verified `44dp` target in `ConstructedRecallActivityRenderer.tsx:174`, add deterministic scrambling in `OrderingActivityRenderer.tsx:21`, add immutable `firstAttemptOutcome` + early-revision support in `learning-engine.ts` / `learner-progress.ts`, wire `CircleProgress` into `AcademyProgressScreen`, and transmit the already-frozen SHA-256 `v1.3.1` A40 package to independent FR/EN/AR and editorial reviewers—delivering the first measurable learning-engine upgrade to production cleanly without blocking on clinical conflict arbitration.

---
