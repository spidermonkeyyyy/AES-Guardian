# SANAD A26 — M4-04 Research and Curriculum Foundation Report

**Mission:** Comprehensive, evidence-led research and curriculum-design investigation for Pillar IV Lesson 4: *M4-04 — Participer au suivi : dialogue, difficultés et continuité* (Participating in follow-up: dialogue, difficulties and continuity).

**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD commit:** `06701db26c743461c7356adff470b7b865f627b5` (verified, matches A24/A25 baseline)  
**Date:** 2026-12-19  
**Deliverable:** One comprehensive report under `docs/`.  
**Execution mode:** RESEARCH-ONLY — zero repository source files, schemas, migrations, lesson contents, readiness transitions, or publication eligibility were modified during A26. M4-04 remains a `placeholder_blocked` core slot awaiting product-owner adjudication.

---

## 1. Executive Summary

M4-04 is the fourth and final core lesson of Pillar IV (*Comprendre le suivi* / Understand follow-up). Its educational purpose is to help exposed workers participate constructively in professionally directed follow-up — communicating relevant changes/difficulties, preparing questions for consultations, recognizing and communicating barriers to continuity, and maintaining contact with the authorized professional — without assuming responsibility for clinical decisions, setting follow-up schedules, interpreting results, or modifying treatment.

This report establishes the educational foundation for M4-04 **before any production implementation**. No production files were modified. M4-04 remains a `placeholder_blocked` core slot (`module-understand-followup-lesson-04`, position 4, `readinessCategory: category_c`, `publicationEligible: false`) pending product-owner adjudication of the recommendations below and separate qualified human review.

### Key findings

| Area | Finding |
|------|---------|
| **Programme I** | Confirmed absent across the repository. Not reconstructed or inferred, per mandate. |
| **Two named master files** | `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` and `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` are not found anywhere in the repository. Equivalent master-synthesis records were consulted instead (see §3). |
| **M4-04 readiness record** | Exists as `placeholder_blocked`, `category_c`, `publicationEligible: false`, blockerIds `['BARAKETI-DOI-CONFLICT', 'G-1 / CR-10 & G-2', 'CR-Q07']`, knownSourceIds `['source-guide-national-aes-2025', 'source-baraketi-2026']`. |
| **Baraketi DOI conflict** | Resolved in A24: canonical DOI `10.1016/j.ajic.2026.10.021` established; superseded variant `10.1016/j.ajic.2025.09.020` deactivated. M4-04's `BARAKETI-DOI-CONFLICT` blocker should be re-evaluated by the owner (evidence limitation — abstract only, full text not retrieved — remains). |
| **Key evidence** | Baraketi 2026: 66.7% (315/472) abandoned follow-up on Day 0; 22.0% within 4 weeks; PEP recipients higher 4-week dropout (abstract only). Guide National AES 2025: psychological referral to Médecin du Travail (§7.5), follow-up milestones, 3 internal contradictions. |
| **CR-Q07** | Terminology `التصريح` vs `البلاغ` remains unresolved; blocks M4-04 if administrative OH declaration terminology is used. |
| **CR-18** | Physician-defined follow-up scope (no SANAD autonomy) — needs medical supervisor scope confirmation. |
| **Valid review domains** | `clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy`. `nursing_educational` is NOT a valid enum value in the codebase, but qualified nursing-educational review must be preserved as a requirement in the governance plan (not invented as an enum). |
| **Valid activity renderers** | `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `constructed_recall`, `scenario_branch`, `image_hotspot` (image_hotspot requires a registered `bundled://` asset). |
| **Governance constraints** | Session-only Zustand (no persistent learner identity); zero XP/streaks/leaderboards/timers/badges; no AI/LLM grading; no telemetry/backend; no clinical competence claims; no recording of private constructed-recall text; offline-first; 5-state lifecycle `draft → under_clinical_review → approved → published → withdrawn`. |

---

## 2. Actual Repository Baseline

| Property | Value |
|----------|-------|
| Branch | `migration/aes-guardian` |
| HEAD commit | `06701db26c743461c7356adff470b7b865f627b5` |
| HEAD message | `chore(sanad): consolidate accumulated project work` |
| Matches A24/A25-reported HEAD | Yes |
| Worktree state | Dirty (pre-existing ~21 tracked modifications, ~484 untracked files). All preserved. No files staged, committed, pushed, fetched, reset, cleaned, stashed, restored, rebased, or switched during A26. |

### M4-04 core slot readiness record (current, live)

Read directly from `src/features/academy/readiness.ts` (not inferred from historical reports):

| Field | Value |
|-------|-------|
| `slotId` | `module-understand-followup-lesson-04` |
| `moduleId` | `module-understand-followup` |
| `pillar` | `M4` |
| `position` | 4 |
| `existingLessonId` | `null` (no authored lesson — placeholder) |
| `existingObjectiveIds` | `[]` |
| `curriculumScope` | `core` |
| `lifecycleStatus` | `null` |
| `clinicalSensitivity` | `clinical_sensitive` |
| `bilingualReadiness` | `not_applicable_placeholder` |
| `publicationEligible` | `false` |
| `evidenceSourceIds` | `['source-guide-national-aes-2025', 'source-baraketi-2026']` |
| `claimMappingIds` | `[]` |
| `clinicalReviewStatus` | `not_applicable_placeholder` |
| `educationalReviewStatus` | `not_applicable_placeholder` |
| `disposition` | `placeholder_blocked` |
| `readinessCategory` | `category_c` |
| `blockerIds` | `['BARAKETI-DOI-CONFLICT', 'G-1 / CR-10 & G-2', 'CR-Q07']` |
| `remainingBlockers` | `['No lesson text or objective', 'Bibliographic conflict unresolved (BARAKETI-DOI-CONFLICT)', 'Follow-up participation scope awaits owner adjudication', 'Placeholder promotion requires owner adjudication and named reviewer authorization']` |

**Important observation:** A24 resolved the BARAKETI-DOI-CONFLICT (canonical DOI `10.1016/j.ajic.2026.10.021` established; superseded variant `10.1016/j.ajic.2025.09.020` deactivated; evidence limitation — abstract only, full text not retrieved — preserved). Because M4-04's readiness record still lists `BARAKETI-DOI-CONFLICT` as an active blocker, this blocker should be re-evaluated by the product owner as part of A26 adjudication. A26 is research-only and does not modify `readiness.ts`.

---

## 3. Research Documents Consulted and Inaccessible Artifacts

### 3.1 Documents consulted (all located in `docs/research/`)

| Document | Location | Status | Relevance to M4-04 |
|----------|----------|--------|-------------------|
| `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full | EDU-04/EDU-05/EDU-06 owner decisions; EDU-05 five-dimension scope authoritative; EDU-06 M4-03 draft authorization; Part C open approvals (clinical, bilingual, supervisor, legal) |
| `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full | EV-TN-C1-001 Guide National AES 2025; EV-TN-C2-001 Baraketi 2026; EV-TN-C2-002 Daoud 2026; EV-TN-C2-003 Bouhoula 2025; EV-TN-C2-004 Chelly 2025; EV-TN-C2-005 Belgacem 2023; EV-TN-C2-006 Kacem 2022; EV-TN-C2-007 Bannour 2024; EV-TN-C2-008 Hajjaji Darouiche 2014; EV-TN-C2-009 Ennigrou 2004; EV-TN-C2-010 Mahjoub 2021; EV-TN-L-001 Loi 2004-63; EV-TN-L-002 Loi 94-28/95-56; EV-TN-L-003 Décret 2000-1985; EV-INT-G-001 WHO PEP 2024; EV-INT-G-002 Kofman 2025; EV-INT-G-003 HAS 2024; EV-SR series; EV-S-003 Roediger & Butler 2011; EV-S-004 Tanner 2006; EV-G-007 WHO Academy/OpenWHO |
| `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full | Part 1 Tunisian baseline vs international guidelines; Part 2 clinical approval register (CR-01..CR-22 incl. CR-18 physician-defined follow-up scope, CR-20 psychological referral); Part 3 FR–AR terminology register (CR-Q07 disputed terms); Part 5 localization defects; Part 6 physician sign-off ledger; Part 7 5-state governance lifecycle |
| `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | `docs/research/master-synthesis/` | Consulted in full | Architecture baseline, GAP-01 (0 Academy modules), GAP-04 (Education tab hidden), activity renderer inventory (7 live renderers), 5-state lifecycle, session-only progress, published-only boundary |
| `SANAD_Academy_Master_Completion_Roadmap.md` | `docs/academy/` | Consulted in full | Phase 5 M4-04 completion requirements (occupational medical dossier confidentiality, psychosocial/PEP-tolerance adherence continuity, Baraketi abandonment drivers, scenario_branch); Phase 7 publication governance; Phase 9 publication gates |
| `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | `docs/research/` | Consulted in full | Deliverable 1 (19 pedagogical models — Case-Based Learning "Adopt as Core System Component", Constructed Recall "Adopt as High-Value Technique", Scenario-Based Learning "Adopt as Signature Application Engine", Simulation-Based Education "Adopt 2D Cognitive Simulation Only", guided discovery `d=0.50`, rejecting unassisted discovery `d=-0.38`); Deliverable 2 (metacognition — delayed JOL effect, self-explanation `g=0.55`, confidence calibration); Deliverable 3 (misconception architecture — refutation texts `g=0.41`, distractor-driven diagnosis, errorTag/affectedConceptId, epistemic restraint) |
| `SANAD_Programme_IV_Master_Research_Report.md` | `docs/research/` | Consulted in full | Session-only progress; 7 activity renderers; zero XP/streaks/leaderboards; 17 Part V governance rules; session-local adaptation vs cross-session continuity; unblocked infrastructure vs gated clinical content |
| `SANAD_A25_M4-03_Integration_Content_and_Governance_Audit_Report.md` | `docs/` | Consulted in full (authored by this session) | M4-03 authoritative state, review-package governance, visual/activity verification patterns, Baraketi canonical DOI resolution |

### 3.2 Explicitly absent or inaccessible documents

| Document | Status | Reason / Handling |
|----------|--------|-------------------|
| `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` | **Not found anywhere in repository** | Searched entire repo; not present. Listed as mandatory research document but unavailable. Equivalent governance content recovered from `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` and `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`. |
| `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` | **Not found anywhere in repository** | Searched entire repo; not present. Equivalent content recovered from `SANAD_Academy_Complete_Learning_Engine_Compendium.md` and `SANAD_Programme_IV_Master_Research_Report.md`. |
| `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Found and consulted | Fully read (1,731 lines, 15 deliverables unified). |
| `SANAD_Programme_IV_Master_Research_Report.md` | Found and consulted | Fully read. |
| `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Found and consulted | Fully read. |
| `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Found and consulted | Fully read. |
| `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Found and consulted | Fully read. |
| `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Found and consulted | Fully read. |
| `SANAD_Academy_Master_Completion_Roadmap.md` | Found and consulted | Fully read. |
| A-series reports A13–A25 | A24 and A25 found and consulted; A13–A23 referenced in master synthesis | A24 and A25 read in full; A13–A23 referenced via master synthesis (A13 Module 4 curriculum reconciliation, A14 M4-02 five dimensions, A22 M4-03 research foundation, A23 M4-03 evidence reconciliation). |

### 3.3 Programme I

Confirmed absent across the repository (verified in A15, A16, A19, A40, and direct `docs/` scan). **Not reconstructed, inferred, or fabricated**, per mandate.

### 3.4 Inaccessible external sources (from evidence register)

| Source | Reason inaccessible | Handling in A26 |
|--------|-------------------|-----------------|
| INEAS (2018) infectious-risk guide | Not found on `ineas.tn` | Not cited as verified; not used as evidence basis |
| ISST Dépliant D/04 | Paywalled / cart-only on `isst.nat.tn` | Not cited as verified |
| `santetunisie.rns.tn/ar/` Arabic AES PDFs | 0 Arabic AES PDFs found | Not cited as verified |
| `isst.nat.tn/ar/` | HTTP 500 error | Not cited as verified |
| STPI PDFs | Server unavailable | Not cited as verified |
| Baraketi 2026 full text | Abstract only; full text not retrieved or inspected | Cited as `verified_secondary_record` / `reported_url_only`; limitation explicitly preserved |
| ANSI Z358.1 | HTTP 403 in A18 | Not cited as verified |
| INRS AA 775 | 404 in A18 | Not cited as verified |

**Web search was attempted but is unavailable (payment required).** All evidence in this report is drawn from the repository's verified evidence register and master-synthesis documents. No external source was accessed or claimed as inspected.

---

## 4. Research Methodology and Source Hierarchy

A26 applies the repository's evidence classification system (10 classes, from `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`):

| Tag | Class | Description |
|-----|-------|-------------|
| C1 | `[EVIDENCE-TUNISIA-PRIMARY]` | Tunisian national clinical guidelines/PDFs directly read in full |
| C2 | `[EVIDENCE-TUNISIA-STUDY]` | Peer-reviewed Tunisian hospital/clinical studies (PMC full text or abstract) |
| C3 | `[EVIDENCE-TUNISIA-LEGAL]` | Tunisian legislation, decrees, circulars — verified against official portals |
| C4 | `[EVIDENCE-INTERNATIONAL-GUIDELINE]` | International clinical guidelines (WHO, CDC, HAS, INRS, EU) |
| C5 | `[EVIDENCE-SYSTEMATIC-REVIEW]` | Peer-reviewed systematic reviews and meta-analyses |
| C6 | `[EVIDENCE-PRIMARY-STUDY]` | Individual peer-reviewed clinical/educational studies (non-Tunisian) |
| C7 | `[EVIDENCE-GREY]` | Grey literature |
| C8 | `[EVIDENCE-CODEBASE]` | Direct forensic inspection of SANAD repository files |
| C9 | `[EVIDENCE-INACCESSIBLE]` | Sources cited but unavailable |
| C10 | `[UNVERIFIED]` | Cited without sufficient verification |

**Source hierarchy applied (descending authority for M4-04 educational content):**
1. Tunisian National AES Guide 2025 (EV-TN-C1-001, C1, read in full) — primary local clinical source; international sources must not be presented as Tunisian policy.
2. Tunisian legal texts: Loi organique 2004-63 (EV-TN-L-001, C3), Décret 2000-1985 art. 7 (EV-TN-L-003, C3), Loi 94-28/95-56 (EV-TN-L-002, C3).
3. International guidelines (WHO PEP 2024, EV-INT-G-001, C4; Kofman 2025, EV-INT-G-002, C4; HAS 2024, EV-INT-G-003, C4) — clearly labeled as international context, never presented as Tunisian policy.
4. Tunisian peer-reviewed studies (EV-TN-C2 series, C2) — Baraketi 2026 (abstract only), Daoud 2026, Bouhoula 2025, Chelly 2025, Belgacem 2023, Kacem 2022, Bannour 2024, Hajjaji Darouiche 2014, Ennigrou 2004, Mahjoub 2021.
5. Systematic reviews (EV-SR series, C5) and individual studies (EV-S series, C6) — pedagogical methods only (retrieval practice, self-explanation, misconception architecture), never clinical content.

**Evidence limitations explicitly preserved (not upgraded):**
- Baraketi 2026: abstract/bibliographic record only; full text not retrieved; retrieval status `reported_url_only`; verification status `verified_secondary_record`. Discontinuation factors context only; DOI conflict resolved in A24 but full-text gap remains.
- No claim is presented as verbatim Tunisian guideline statement unless directly supported by EV-TN-C1-001 (Guide National AES 2025, read in full).
- All educational propositions (result as information at one moment, additional examination not establishing diagnosis, reassuring result not authorizing stopping follow-up) are explicitly labeled as educational propositions requiring clinical confirmation.

---

## 5. Evidence Review with Traceable References

### 5.1 Evidence relevant to M4-04 themes

| Evidence ID | Title | Authors/Org | Date | Classification | Key relevance to M4-04 | Support level |
|-------------|-------|-------------|------|----------------|----------------------|---------------|
| EV-TN-C1-001 | Guide National sur la Prévention et la Prise en Charge des Accidents d'Exposition au Sang | Ministère de la Santé Publique / DSSB / PNLS; Dr Lamia Ammari (La Rabta) | PDF 2025-02-10; server 2025-06-12 | C1 (Tunisian primary, read in full) | Psychological referral (§7.5); follow-up milestones; 3 internal contradictions (incl. §7.4 vs Tableau III S12 HIV contradiction); first-aid protocol p.13 | Direct — primary Tunisian clinical source |
| EV-TN-C2-001 | Discontinuation of postexposure follow-up after occupational blood and body fluid exposure: Associated factors and reported reasons among HCWs in Tunisia | Baraketi E. et al. | Published online 2026-10-30 | C2 (abstract only) | **66.7% (315/472) abandoned follow-up on Day 0; 22.0% within 4 weeks; PEP recipients higher 4-week dropout** — core evidence for participation/continuity theme | Contextual — abstract only, full text not retrieved |
| EV-TN-C2-002 | AES characteristics and psychological impact (anxiety) among HCWs at Sfax Hédi Chaker Hospital | Daoud H., Sellami I. et al. | 2026 | C2 (PMC full text) | 11.0% clinically significant anxiety (GAD-7 ≥ 10) — supports psychosocial/PEP-tolerance adherence continuity theme | Contextual |
| EV-TN-C2-003 | Room of Errors AES simulation study (Sousse) | Bouhoula M., Kacem I. et al. | 2025 | C2 (PMC full text) | AES knowledge score rose 2→4–5; ~46.6% still missed Médecin du Travail consultation — supports follow-up participation gap | Contextual |
| EV-TN-C2-004 | AES KAP and eHealth literacy among Tunisian medical students | Chelly S. et al. | 2025 | C2 (PMC full text) | 70% zero AES training; 65.7% unaware of standard precautions — supports need for follow-up participation education | Contextual |
| EV-TN-C2-005 | AES KAP among OR nurses in Sousse | Belgacem A. et al. | Dec 2023 | C2 (PMC full text) | 63.1% exposed; 91.7% injuries involved recapping; 48.1% trained — supports sharps/reporting context | Contextual |
| EV-TN-C2-006 | Occupational blood/body fluid exposures and HCV seroconversion at Monastir CHU | Kacem M. et al. | 2022 | C2 (PMC full text) | 2 female HCWs seroconverted; neither had source testing nor completed follow-up — supports follow-up continuity importance | Contextual |
| EV-TN-C2-008 | AES management among HCPs and trainees at 2 Sfax CHUs | Hajjaji Darouiche M. et al. | 2014 | C2 (PMC full text) | Only 41.4% staff and 42.2% trainees saw physician ≤ 4h; 7.7% made wound bleed (prohibited) — supports first-aid + consultation pathway boundaries | Contextual |
| EV-TN-C2-009 | AES KAP in general surgery — Charles Nicolle Hospital | Ennigrou S. et al. | 2004 | C2 (abstract) | 75% underreporting; only 11.4% proper first-aid care — supports underreporting/under-follow-up theme | Contextual |
| EV-TN-C2-010 | AES hygiene practices among private-sector GPs in Sousse | Mahjoub M. et al. | 2021 | C2 (abstract) | 73.7% undeclared BEA — supports underreporting theme | Contextual |
| EV-TN-L-001 | Loi organique n° 2004-63 (data protection) | République tunisienne / INS host | 2004 | C3 (verified) | Art. 14 sensitive data prohibition requiring INPDP prior express authorisation; Art. 62 five legal bases; Art. 63 processing restricted to physicians — supports confidentiality and physician-defined scope boundaries | Direct — Tunisian legal text |
| EV-TN-L-003 | Décret n° 2000-1985 art. 7 | JORT | 2000 | C3 (verified) | Médecin du Travail responsibility in public healthcare for AES management, declaration, and follow-up — supports occupational-health professional role | Direct — Tunisian legal text |
| EV-INT-G-001 | Guidelines for HIV post-exposure prophylaxis | WHO | July 2024 | C4 (international) | PEP initiation < 24h ideal / ≤ 72h cutoff; soap-and-water first aid; avoids caustic agents — international context only | Contextual — international, not Tunisian policy |
| EV-SR-003 | Abdelmalik MA et al. | 2023 | C5 (systematic review) | Developing countries: 46.6% vs developed 30.5% career NSI prevalence — supports exposure prevalence context | Contextual |
| EV-S-003 | Roediger HL, Butler AC | 2011 | C6 (individual study) | Retrieval practice / testing effect — pedagogical method for constructed recall activity | Pedagogical — not clinical content |
| EV-S-004 | Tanner CA | 2006 | C6 (individual study) | Clinical Judgment Model for scenario-based learning — pedagogical method for scenario_branch activity | Pedagogical — not clinical content |
| EV-SR-009 | Leung AYM et al. | 2025 | C5 (systematic review) | Serious game: observed PPE improved; **KAP self-report: NO significant difference** — cautions against equating self-reported knowledge with behavior change | Pedagogical caution — not clinical content |

### 5.2 Evidence limitations explicitly preserved

- **Baraketi 2026 (EV-TN-C2-001):** Abstract/bibliographic metadata only. Full text not retrieved or inspected. The 66.7% Day-0 abandonment and 22.0% within-4-weeks figures come from the abstract/metadata record; no full-text verification of subgroup analyses, factors, or limitations. **Not upgraded to full-text verified.**
- **Guide National AES 2025 (EV-TN-C1-001):** Read in full (French only). Contains 3 documented internal contradictions (p.13 conflates 4h consultation with 48h declaration; S12 HIV: 3 mutually contradictory statements; anti-HBs threshold: p.15 ≥10 vs p.21 <10 vs STPI >100). These contradictions are documented in the clinical register (Decisions G-1, F-1, H-1) and remain **unresolved** pending named Tunisian physician adjudication. M4-04 must not present schedule-specific content as authoritative.
- **CR-Q07:** Arabic terminology `التصريح` vs `البلاغ` for "declaration" remains unresolved. M4-04 should avoid statutory OH declaration terminology where possible, or flag it as requiring CR-Q07 resolution.
- **No source is represented as clinical approval.** No international guidance is presented as Tunisian policy. All educational propositions (result as information at one moment, additional examination not establishing diagnosis, reassuring result not authorizing stopping follow-up — carried from M4-03; participation, barriers, dialogue, continuity for M4-04) are explicitly labeled as educational propositions requiring clinical confirmation.

---

## 6. M4-04 Educational Scope

### 6.1 Scope statement

**M4-04 — *Participer au suivi : dialogue, difficultés et continuité* (Participating in follow-up: dialogue, difficulties and continuity)** is the fourth and final core lesson of Pillar IV (*Comprendre le suivi* / Understand follow-up).

**Educational purpose:** Help exposed workers participate constructively in professionally directed follow-up — communicating relevant changes/difficulties, preparing questions for consultations, recognizing and communicating barriers to continuity, and maintaining contact with the authorized professional — **without** assuming responsibility for clinical decisions, setting follow-up schedules, interpreting results, interpreting individual laboratory results, modifying treatment, or making autonomous clinical judgments.

### 6.2 What M4-04 covers (in scope)

| Theme | Educational content | Boundary |
|-------|---------------------|----------|
| Participation in professionally directed follow-up | Understanding the purpose of planned consultations and examinations; communicating relevant changes or difficulties; preparing questions and information for consultations; seeking clarification when instructions are unclear; understanding whom to contact when a difficulty arises; maintaining communication with the appropriate professional | All communication and participation — no clinical decision-making, no treatment modification, no follow-up schedule setting |
| Barriers to continuity | Fear, anxiety and uncertainty; stigma and confidentiality concerns; work schedules and occupational constraints; transportation/access/appointment difficulties; financial or administrative obstacles; communication and language barriers; misunderstanding of professional instructions; difficulty reporting adverse effects or concerns when treatment prescribed | Recognize and communicate barriers; do not propose universal solutions or clinical interventions |
| Communication and professional dialogue | Preparing questions before a consultation; describing concerns clearly and without blame; communicating difficulties early; asking for clarification or repetition; reporting changes in circumstances; confirming instructions understood; respecting confidentiality | Communication skills within AES follow-up context; no clinical advice, no diagnosis, no treatment instructions |
| Continuity and escalation | Maintaining contact with the designated professional; reporting a new difficulty or concern; requesting clarification; seeking timely professional reassessment; following an existing professional plan | Worker communicates; professional decides — no autonomous escalation algorithms, no treatment instructions, no follow-up schedules, no emergency protocols |

### 6.3 What M4-04 does NOT cover (out of scope, per §9)

- Instructing learners to stop or modify follow-up
- Recommending starting, stopping, or modifying treatment
- Creating clinical schedules or testing windows
- Defining PEP decisions
- Establishing HBV/HBIG protocols
- Interpreting individual laboratory results
- Defining diagnostic or clearance criteria
- Presenting a colleague or charge nurse as independently authorized to decide clinical follow-up
- Inventing Tunisian institutional procedures
- Treating international recommendations as Tunisian policy

### 6.4 Distinction from M4-01, M4-02, M4-03

| Lesson | Core theme | M4-04 relationship |
|--------|-----------|-------------------|
| M4-01 | Why follow-up remains under professional oversight (professional boundary, result is information at one moment) | M4-04 builds on this: given professional oversight, how does the worker participate constructively? |
| M4-02 | Five complementary dimensions of follow-up (schedule-free, not five mandatory procedures) | M4-04 operationalizes participation within the five-dimension framework without repeating dimension definitions |
| M4-03 | Understanding results throughout follow-up (result at one moment, additional examination not establishing diagnosis, reassuring result not authorizing stopping follow-up, preparing non-blaming questions) | M4-04 extends M4-03's question-preparation into broader communication, barriers, and continuity; does not re-interpret results |

**Distinction is explicit:** M4-04 does not re-teach result interpretation (M4-03's domain), does not redefine follow-up dimensions (M4-02's domain), and does not re-establish professional oversight (M4-01's domain). M4-04 focuses on the worker's communicative and participatory role within professionally directed follow-up.

---

## 7. Proposed Learning Objectives (FR/EN/AR)

Seven objectives proposed. Each is meaningful, measurable, clinically bounded, distinguishable from M4-01/02/03, and expressible in all three languages. Arabic and French formulations are **drafts** pending qualified bilingual review (CR-Q07 and general bilingual review remain pending).

| # | French (draft) | English | Arabic (draft) | Intended learner understanding | Evidence basis | Clinical/governance boundary | Proposed activity |
|---|---|---|---|---|---|---|---|
| O1 | Expliquer pourquoi le suivi post-AES reste sous la responsabilité du professionnel habilité, et identifier ce que le travailleur exposé peut communiquer. | Explain why post-AES follow-up remains the responsibility of the authorized professional, and identify what the exposed worker can communicate. | شرح لماذا يظل متابعة ما بعد التعرض تحت مسؤولية المختص المخول، وتحديد ما يمكن للعامل المعرّض إبلاغه. | Worker understands follow-up is professionally directed; can list factual circumstances, sensations, and reporting as communicable items. | EV-TN-L-003 (Médecin du Travail responsibility); EV-TN-C1-001 (§7.5 psychological referral); EV-TN-C2-001 (abandonment drivers) | Physician-defined follow-up scope (CR-18); no clinical decision-making by worker | Constructed recall (questions for clinician) + matching (information to communicate vs professional decision) |
| O2 | Préparer une ou deux questions claires et sans blame à poser au clinicien lors de la consultation de suivi. | Prepare one or two clear, non-blaming questions to ask the clinician at the follow-up consultation. | تحضير سؤال واحد أو سؤالين واضحين وغير لومانيين لطرحهما على المختص خلال استشارة المتابعة. | Worker can formulate non-blaming, clinically relevant questions; understands questions are for professional interpretation, not self-diagnosis. | EV-TN-C1-001 (§7.3 consultation); EV-TN-C2-008 (physician ≤4h); CR-07 ("do not delay, see physician" framing) | No diagnosis by worker; no result interpretation by worker | Constructed recall (model answer = example questions) + reflection prompt |
| O3 | Identifier au moins trois obstacles à la continuité du suivi (ex. peur, stigmatisation, contraintes professionnelles, difficultés de transport) et décrire comment en informer le professionnel. | Identify at least three barriers to follow-up continuity (e.g., fear, stigma, work constraints, transport difficulties) and describe how to inform the professional. | تحديد ما لا يقل عن ثلاثة عقبات أمام استمرار المتابعة (مثل الخوف، الوصمة، القيود المهنية، صعوبات النقل) ووصف كيفية إبلاغ المختص بها. | Worker can name barriers and communicate them to the professional without proposing clinical solutions or changing follow-up independently. | EV-TN-C2-001 (abandonment drivers); EV-TN-C2-002 (anxiety); EV-TN-C2-004 (lack of training/awareness) | No universal solutions; no clinical intervention; worker communicates, professional decides | Matching (barrier → appropriate communication) + scenario_branch (communicating a barrier) |
| O4 | Décrire comment signaler un changement de circonstances ou un effet indésirable (ex. nausées sous TPE) sans modifier soi-même le suivi. | Describe how to report a change in circumstances or an adverse effect (e.g., nausea under PEP) without modifying follow-up independently. | وصف كيفية الإبلاغ عن تغيير في الظروف أو تأثير جانبي (مثل الغثيان تحت TPE) دون تعديل المتابعة ذاتياً. | Worker understands reporting ≠ deciding; knows to contact the professional and not alter follow-up on their own. | EV-TN-C2-006 (seroconverted workers had no source testing/completed follow-up); CR-18 (physician-defined scope); CR-20 (psychological referral) | No treatment modification by worker; no autonomous clinical decision | Scenario_branch (reporting adverse effect → professional reassessment) |
| O5 | Expliquer pourquoi le résultat d'un examen est une information à un instant T et pourquoi il ne faut pas arrêter le suivi seul après un résultat rassurant. | Explain why a test result is information at one point in time and why follow-up must not be stopped alone after a reassuring result. | شرح لماذا نتيجة الفحص هي معلومات في لحظة زمنية، ولماذا لا يجب إيقاف المتابعة بمفردك بعد نتيجة مطمئنة. | Worker understands result ≠ diagnosis, reassuring result ≠ follow-up complete; follow-up decision belongs to professional. | M4-03 objectives (carried forward); EV-TN-C2-001 (abandonment after reassuring results) | Result interpretation belongs to professional (CR-18); no autonomous stopping of follow-up | Constructed recall (key message recall) |
| O6 | Identifier la personne professionnelle à contacter et savoir quand demander un réexamen professionnel opportun. | Identify the appropriate professional to contact and know when to request timely professional reassessment. | تحديد المختص الذي يجب الاتصال به ومعرفة متى يطلب إعادة تقييم مهنية في الوقت المناسب. | Worker knows the designated professional (Médecin du Travail / referring physician) and when to seek reassessment without setting schedules. | EV-TN-L-003 (Médecin du Travail responsibility); EV-TN-C2-008 (physician ≤4h); CR-07 | No autonomous triage; no appointment scheduling by worker | Matching (situation → appropriate contact/timing) |
| O7 | Respecter la confidentialité de l'exposition et du suivi, y compris en ne partageant pas d'informations cliniques personnelles avec des collègues non autorisés. | Respect confidentiality of exposure and follow-up, including not sharing personal clinical information with unauthorized colleagues. | احترام سرية التعرض والمتابعة، بما في ذلك عدم مشاركة المعلومات السريرية الشخصية مع الزملاء غير المصرح لهم. | Worker understands confidentiality boundaries (Law 2004-63 Art. 23); knows not to disclose to unauthorized colleagues. | EV-TN-L-001 (Art. 23 confidentiality); EV-TN-C1-001 (confidentiality) | Confidentiality is legal boundary (Law 2004-63); worker complies, does not enforce | Matching (sharing scenario → authorized vs unauthorized recipient) |

**Objective count rationale:** 7 objectives provides coverage of the 7 sub-topics in §5 (participation, barriers, communication, continuity, Tunisian context, boundaries, distinction from M4-01/02/03) without overloading a 7–8 minute lesson. Each objective maps to at least one proposed activity (§8) and one source (≥1 evidence ID).

---

## 8. Proposed Lesson Architecture and Rationale

### 8.1 Recommended sequence (7 sections + 3 activities, ~7–8 minutes)

The recommended sequence follows the **Cognitive Apprenticeship** spine (Modeling → Coaching → Scaffolding → Fading → Articulation → Reflection → Exploration) with **Retrieval Practice + Elaborative Feedback** and **2D Scenario-Based Learning**, per Programme IV §4.1 primary architecture. Sequence avoids M4-02's five-dimension repetition and M4-03's result-interpretation overlap.

| # | Section type | Title (FR / EN / AR) | Purpose | Source traceability |
|---|---|---|---|---|
| 1 | `reflection_prompt` | Avant de commencer / Before you start / قبل أن تبدأ | Pre-test hook: learner recalls a past follow-up situation and what they communicated (or didn't) | Pre-testing (Kornell et al.); situated learning |
| 2 | `learning_objective` | — | Objective statement O1–O7 | EV-TN-C1-001, EV-TN-C2-001, EV-TN-L-001/003 |
| 3 | `explanatory_text` | Pourquoi participer au suivi / Why participate in follow-up / لماذا تشارك في المتابعة | Participation purpose; worker's communicative role vs professional decision authority | EV-TN-C2-001 (abandonment drivers); EV-TN-L-003 (Médecin du Travail role) |
| 4 | `explanatory_text` | Préparer vos questions / Preparing your questions / إعداد أسئلتك | Question preparation; non-blaming; professional interpretation boundary | EV-TN-C1-001 (§7.3); CR-07 framing |
| 5 | `comparison` | Ce que vous communiquez vs ce que décide le professionnel / What you communicate vs what the professional decides / ما تواصله vs ما يقرره المختص | Distinguishes worker-communicated facts from professional decisions | EV-TN-L-003; CR-18; CR-20 |
| 6 | `explanatory_text` | Les obstacles à la continuité / Barriers to continuity / العقبات أمام استمرار المتابعة | Fear, stigma, work constraints, transport, financial, communication barriers; communicate without solving clinically | EV-TN-C2-001 (abandonment drivers); EV-TN-C2-002 (anxiety) |
| 7 | `image` | Le dialogue professionnel / The professional dialogue / الحوار المهني | Visual: worker-reported card (facts, sensation, reporting) → arrow → professional assessment panel; bottom barrier "reassuring result ≠ stop follow-up" | EV-TN-C1-001; EV-TN-C2-001; no numeric axes/curves/diagnostic trajectories |
| 8 | `scenario_branch` | Cas fictif : infirmière avec nausées sous TPE / Fictional case: nurse with PEP nausea / حالة افتراضية: ممرضة مع غثيان تحت TPE | Nurse experiencing PEP nausea in week 2, tempted to stop; safe recovery branch; professional reassessment | EV-TN-C2-006 (seroconverted without follow-up); EV-TN-C2-001 (abandonment); CR-18/CR-20 |
| 9 | `constructed_recall` | Préparer vos questions / Preparing your questions / إعداد أسئلتك | Private, ephemeral question preparation; model answer + comparison guidance | Nelson & Dunlosky (delayed JOL); Bisra (self-explanation g=0.55) |
| 10 | `summary` | À retenir / Key takeaways / الخلاصة | Synthesis: participate, communicate, prepare questions, professional decides | All sources; summary does not introduce new claims |

**Learning sequence:** section 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 (activity) → 9 (activity) → 10. Two activities (scenario_branch + constructed_recall) embedded mid-lesson and near-end for spaced retrieval within session.

**Estimated minutes:** 7 (within 3–5 min shift-break pacing guideline with slight flexibility for 3 activities; justified by 3 distinct activity types and scenario depth).

### 8.2 Why this sequence (pedagogical rationale)

- **Retrieval-first:** Section 1 pre-test prompt activates prior experience before instruction (delayed JOL effect; Nelson & Dunlosky 1991).
- **Guided discovery, not unassisted:** Sections 3–6 provide bounded examples before activities (Alfieri 2011: guided discovery d=0.50, unassisted discovery d=−0.38).
- **Contrastive learning:** Section 5 comparison explicitly separates worker-communicated facts from professional decisions (Brunmair & Richter confusable-category interleaving).
- **Productive failure:** Section 8 scenario presents a realistic temptation (stopping after reassuring result) with safe recovery; remediation loop via corrected branch (Sinha & Kapur 2021 PS-I).
- **Ephemeral constructed recall:** Section 9 private question preparation with model answer + self-comparison; no text recorded (ConstructedRecallActivityRenderer contract).
- **No gamification:** No XP/streaks/leaderboards/timers/badges (EDU-02/EDU-03 confirmed; Programme IV constraints).
- **Session-only:** No learner identity persistence; progress resets on restart (RM-0.3 session-only governance).

### 8.3 Why NOT alternative structures

- **Traditional group PBL:** Excluded — requires synchronous multi-device/group exploration; poor fit for 3–6 min solo mobile micro-session (Programme IV Deliverable 1).
- **Heavy video/VR:** Excluded — P15 animated video is a separate initiative (RM-0.2 owner decision pending); M4-04 must not depend on it. Static SVG diagram suffices for Section 7.
- **Rigid mastery lockout:** Excluded — ADR-02 forbids locking emergency topics; non-blocking optional verification only.
- **M6 follow-up schedule:** Excluded — M6 absent from Guide 2025; rejected as universal rule (roadmap §1.2); G-1/CR-10 unresolved.
- **Diagnostic algorithms/result interpretation:** Excluded — CR-18 physician-defined scope; M4-03 owns result interpretation.

---

## 9. Activity Concepts and Renderer Compatibility

Three activities proposed, all using existing renderer contracts (no unsupported renderer properties):

### 9.1 Activity A: `activity-m404-questions-constructed-recall` (type: `constructed_recall`)

| Contract field | Value |
|----------------|-------|
| type | `constructed_recall` |
| prompt | "Avant votre prochaine consultation de suivi, formulez une ou deux questions claires et sans blame à poser au clinicien. Par exemple : « Que signifie ce résultat dans mon cas ? », « Pourquoi un nouvel examen est-il proposé ? », « Quand dois-je revenir ? »." |
| instructions | "Écrivez vos questions avec vos propres mots, puis comparez avec le modèle ci-dessous. Ce que vous écrivez ici n'est pas enregistré ni évalué." |
| modelAnswer | "1. Que signifie ce résultat dans ma situation personnelle ? 2. Pourquoi cet examen supplémentaire est-il proposé, et qu'apportera-t-il ? 3. Quand dois-je revenir pour la prochaine étape du suivi ?" |
| comparisonGuidance | "Vérifiez que vos questions sont claires, sans blame, et adressées au clinicien. Évitez d'interpréter vous-même le résultat ou de décider de modifier le suivi." |
| reflectionPrompt | "Pourquoi est-il préférable de poser des questions au clinicien plutôt que d'interpréter le résultat soi-même ?" |
| feedback | "Posez des questions claires et sans blame à votre clinicien. L'interprétation et la décision de suivi restent de sa responsabilité." |
| feedbackSpec.clinicalBoundary | "Cette activité est privée et non enregistrée. Elle ne constitue pas un avis médical ni une décision de suivi. Le clinicien interprète les résultats et décide du suivi." |
| objectiveIds | ['objective-followup-questions-02'] |
| status | 'draft' |
| contentCategory | 'clinical' |

**Renderer contract compliance:** `ConstructedRecallActivityRenderer` — component-local TextInput, cleared on blur/background; no score/timer/history; model answer + comparison guidance; `feedbackSpec.clinicalBoundary` rendered. Fully compatible.

### 9.2 Activity B: `activity-m404-barriers-matching` (type: `matching`)

| Contract field | Value |
|----------------|-------|
| type | `matching` |
| prompt | "Associez chaque obstacle à la continuité du suivi avec la manière appropriée de le communiquer au professionnel." |
| pairingPolicy | 'one_to_one' |
| leftItems (barriers) | [Peur/anxiété après l'exposition; Stigmatisation ou crainte du jugement; Contraintes de travail/horaires; Difficultés de transport ou d'accès; Incompréhension des consignes professionnelles] |
| rightItems (communication actions) | [Signaler son anxiété au médecin référent; Expliquer sa situation sans accuser; Demander un rendez-vous adapté à ses horaires; Demander qu'on lui explique à nouveau les consignes; Informer le professionnel de toute difficulté de déplacement] |
| correctPairs | [5 one-to-one pairs] |
| feedbackSpec | clinicalBoundary: "Cette activité ne prescrit aucune solution clinique ni ne modifie le suivi. Le travailleur communique l'obstacle ; le professionnel décide de la suite." |
| objectiveIds | ['objective-followup-barriers-03'] |
| status | 'draft' |

**Renderer contract compliance:** `MatchingActivityRenderer` — one_to_one pairing, leftItems/rightItems/correctPairs, option-level feedback, retryPolicy. Fully compatible. No drag-and-drop (TECH-02 confirmed: ordering uses tap + Up/Down; matching is tap-based).

### 9.3 Activity C: `activity-m404-scenario-nausea` (type: `scenario_branch`)

| Contract field | Value |
|----------------|-------|
| type | `scenario_branch` |
| scenarioLabel | "Cas fictif : infirmière avec nausées sous traitement préventif" |
| fictionalCase | true |
| initialNodeId | 'node-start' |
| nodes | [node-start (text + 2 choices), node-corrected (text + 1 choice → terminal), node-terminal (terminal, debrief)] |
| branches | Terminal branches via nodes |
| retryPolicy | { allowRetry: true } |
| feedbackSpec.clinicalBoundary | "Ce scénario est fictif et pédagogique. Il ne décide pas de la conduite clinique ni du suivi médical. La décision de réexamen appartient exclusivement au professionnel habilité." |
| objectiveIds | ['objective-followup-report-04'] |
| status | 'draft' |

**Node structure:**
- `node-start`: Nurse on week 2 of PEP, experiencing nausea, tempted to stop. Choices: (a) "Stop the follow-up since I feel unwell" → node-corrected; (b) "Keep the appointment and tell the professional about the nausea" → node-terminal.
- `node-corrected`: "A reassuring early result or feeling unwell does not mean follow-up is complete. Keep the appointment and discuss the nausea with the professional." One choice → node-terminal.
- `node-terminal`: Terminal debrief: "Follow-up continues regardless of how you feel or how reassuring an early result appears. The decision to adapt or stop follow-up belongs exclusively to the authorized professional, after evaluation. Keep your appointment and report any difficulties."

**Renderer contract compliance:** `ScenarioBranchActivityRenderer` — DAG traversal, traversed-path review, debrief, fictionalCase, `onCompleted` → `markScenarioCompleted` (ungraded participation). Fully compatible. No score, no punitive feedback.

---

## 10. Visual and Media Concepts

### 10.1 Proposed visual: `bundled://educational/m4-04-professional-dialogue` (NEW SVG asset)

**Visual concept:** Two coordinated cards on the left (worker-reported: factual circumstances, sensation, reporting) connected by a solid arrow to a right panel (professional assessment: "interpretation, decision, schedule — belongs to authorized professional"). Bottom dashed bar blocked: "Result reassuring ≠ follow-up complete."

| Asset property | Value |
|----------------|-------|
| kind | `m4-04-professional-dialogue` (new kind to add to `AcademyLocalVisualAssetKind`) |
| reference | `bundled://educational/m4-04-professional-dialogue` |
| viewBox | `0 0 320 180` (consistent with existing AcademyStaticImageView assets) |
| palette tokens | `stroke` (primaryAction), `accent` (accentGreen), `muted` (borderStrong), `cardFill` (surface), `softFill` (banners.info.bg), `subtleWarn` (banners.warning.bg) |

**Legend items (FR/EN/AR):**
- Marker '1' (primary): "Ce que vous observez ou rapportez" / "What you observe or report" / "ما تلاحظه أو تبلغ عنه"
- Marker 'Rx' (accent): "Interprétation et décision du professionnel" / "Professional interpretation and decision" / "تفسير المختص وقراره"
- Marker '≠' (muted): "Résultat rassurant ≠ suivi terminé" / "Reassuring result ≠ follow-up completed" / "نتيجة مطمئنة ≠ انتهاء المتابعة"

**Rationale:** Distinct from M4-03's `m4-03-result-interpretation` (which shows result-at-one-moment vs professional interpretation) and M4-02's `m4-followup-dimensions` (five coordinated dimensions). M4-04's visual focuses specifically on the **worker-professional communication boundary** — what the worker communicates vs what the professional decides — which is M4-04's unique educational territory.

### 10.2 Why static SVG, not P15 animation

- P15 animated video production is a separately governed initiative (RM-0.2 owner decision pending on APK budget and workstation/animator procurement).
- M4-04 must not depend on P15. A static SVG diagram is sufficient for the communication-boundary concept (no motion needed to show "worker reports → professional decides").
- Per roadmap §7.3 and Programme IV constraints: static P16 SVG diagrams never substitute for P15 continuous animated videos, but P16 static diagrams are appropriate for non-motion concepts. M4-04's diagram is a P16-style static diagram, not a P15 substitute.

**Asset registry implications:** Adding a new kind to `AcademyLocalVisualAssetKind` requires adding it to `AcademyStaticImageAssetKind` (Exclude image-hotspot) and registering in `LOCAL_VISUAL_ASSETS` in `visual-assets.ts`. The renderer (`AcademyStaticImageView.tsx`) already handles any registered kind via `renderArtworkPrimitives` switch; adding a `case 'm4-04-professional-dialogue'` follows existing conventions (see `m4-03-result-interpretation` case added in A25).

---

## 11. Clinical and Professional Boundaries

### 11.1 Prohibited content (M4-04 must NOT)

| Prohibited | Reason / Governing blocker |
|------------|---------------------------|
| Instructing learners to stop or modify follow-up | CR-18 (physician-defined scope); CR-17 (excluded fluids list); M4-03 objective 4 |
| Recommending starting/stopping/modifying treatment | CR-08 (PEP drug names withdrawn); CR-19 (PEP viral-load stop rule withdrawn); clinical liability |
| Creating clinical schedules or testing windows | G-1/CR-10 (S12 HIV contradiction); M6 absent from Guide 2025; rejected as universal rule (roadmap §1.2) |
| Defining PEP decisions | CR-08 withdrawn; clinical liability; Décret 93-1155 medical secrecy |
| Establishing HBV/HBIG protocols | F-1 (anti-HBs threshold dispute); G-2 unresolved; physician designation required |
| Interpreting individual laboratory results | M4-03 owns result interpretation; CR-18 physician-defined scope |
| Defining diagnostic/clearance criteria | Clinical liability; not in SANAD scope (Option A exclusion) |
| Presenting colleague/charge nurse as independently deciding clinical follow-up | CR-18; TN-OCC-ROLE-TERMINOLOGY unresolved |
| Inventing Tunisian institutional procedures | No Tunisian procedure invented; evidence limited to verified sources |
| Treating international recommendations as Tunisian policy | EV-INT-G series labeled international context only; Guide 2025 is primary Tunisian source |

### 11.2 Educational propositions requiring clinical confirmation (carried from M4-03, applicable to M4-04)

1. **A result is information at one point in time** — educational proposition, not verbatim Tunisian guideline statement
2. **An additional examination does not independently establish a diagnosis** — educational proposition
3. **A reassuring result does not independently authorize stopping follow-up** — educational proposition
4. **Follow-up participation is worker communication + professional decision** — educational proposition; CR-18 requires medical supervisor scope confirmation

### 11.3 Review domains (using valid `AcademyReviewDomain` enum only)

| Domain | Required for M4-04? | Reason |
|--------|---------------------|--------|
| `clinical` | Yes | Clinical content (follow-up scope, reassuring-result boundary, professional decision authority) |
| `bilingual_linguistic` | Yes | FR/AR learner-facing content; CR-Q07 terminology risk |
| `editorial` | Yes | Draft content needing editorial review |
| `legal_privacy` | Yes | M4-04 references Law 2004-63 Art. 23 (confidentiality) and Décret 2000-1985 art. 7 (Médecin du Travail responsibility) — statutory legal sources require dedicated legal_privacy domain |

**Note:** `nursing_educational` is **not** a valid `AcademyReviewDomain` enum value in the codebase (valid values: clinical, bilingual_linguistic, editorial, legal_privacy). I do **not** invent `nursing_educational` as an enum value. However, qualified nursing-educational review is explicitly required in the governance plan below (as `educational` review domain with nursing-educational reviewer, consistent with the readiness register's `nursing_educational` reviewerType used elsewhere).

### 11.4 CR-Q07 impact

CR-Q07 (التصريح vs البلاغ for "declaration") remains unresolved. M4-04's content focuses on communication/participation rather than statutory declaration terminology, so CR-Q07 has **minimal direct impact** — M4-04 avoids statutory declaration terminology where possible. If any declaration terminology is used, it must be flagged as requiring CR-Q07 resolution.

---

## 12. Tunisian-Context Findings and Limitations

### 12.1 Verified Tunisian evidence (from evidence register)

| Finding | Source | Application to M4-04 |
|---------|--------|---------------------|
| Follow-up abandonment: 66.7% (315/472) on Day 0; 22.0% within 4 weeks; PEP recipients higher 4-week dropout | Baraketi 2026 (EV-TN-C2-001, abstract only) | Core rationale for participation/continuity lesson; emphasizes why communication matters |
| Psychological referral to Médecin du Travail (§7.5) | Guide National AES 2025 p.18 (EV-TN-C1-001, read in full) | Supports psychological support dimension; CR-20 approved_by_guide |
| Only 41.4% staff / 42.2% trainees saw physician ≤ 4h | Hajjaji Darouiche 2014 (EV-TN-C2-008) | Supports timely consultation communication |
| 75% underreporting; only 11.4% proper first-aid care | Ennigrou 2004 (EV-TN-C2-009) | Supports underreporting/under-follow-up theme; communication gap |
| 73.7% undeclared BEA (private-sector GPs) | Mahjoub 2021 (EV-TN-C2-010) | Supports declaration/follow-up gap context |
| 91.7% injuries involved recapping | Belgacem 2023 (EV-TN-C2-005) | Supports sharps/reporting context (more M5-relevant, but relevant to follow-up context) |
| Médecin du Travail responsibility for AES management/declaration/follow-up | Décret 2000-1985 art. 7 (EV-TN-L-003) | Supports professional decision authority; occupational-health professional role |
| Art. 23 confidentiality (personal data protection) | Loi organique 2004-63 (EV-TN-L-001) | Supports confidentiality communication (objective O7) |
| Art. 62 five legal bases for health data; Art. 63 processing restricted to physicians | Loi organique 2004-63 (EV-TN-L-001) | Supports physician-defined scope (CR-18) |

### 12.2 Evidence limitations (explicitly stated)

- **Baraketi 2026:** Abstract/metadata only; full text not retrieved. Abandonment figures (66.7% Day 0, 22.0% within 4 weeks) come from abstract scope. No subgroup analysis, factor analysis, or full-text verification. **Not upgraded to full-text verified.**
- **Guide National AES 2025:** Read in full (French only, 28 pages). Contains 3 documented internal contradictions (documented in clinical register). M4-04 does not teach schedule-specific content (M6 absent; S12 HIV contradictory; J15 conditional).
- **CR-Q07:** `التصريح` vs `البلاغ` unresolved. M4-04 avoids statutory declaration terminology; if referenced, flagged as requiring CR-Q07 resolution.
- **No Tunisian institutional procedure invented:** All Tunisian references are to verified legal texts (Loi 2004-63, Décret 2000-1985) and the Guide National AES 2025 (read in full). No institutional procedure is fabricated.

---

## 13. Review and Publication Gates

### 13.1 M4-04 must remain `draft` with `publicationEligible: false`

M4-04 must **not** be promoted to `under_clinical_review`, `approved`, or `published` until qualified human reviews are completed. No reviewer identities are invented or assigned.

### 13.2 Required review domains (using valid enum values only)

| Domain | Status | Required evidence |
|--------|--------|------------------|
| `clinical` | Pending | Named Tunisian Médecin du Travail or infectious-disease specialist sign-off on clinical claims, boundaries, and the 4 educational propositions |
| `bilingual_linguistic` | Pending | Qualified Arabic/French bilingual clinical reviewer; CR-Q07 terminology if declaration terms used; FR/AR semantic equivalence |
| `editorial` | Pending | Editorial review of objective, activities, visual integration, evidence traceability |
| `legal_privacy` | Pending | M4-04 references Law 2004-63 Art. 23 (confidentiality) and Décret 2000-1985 art. 7 (Médecin du Travail responsibility) — statutory legal sources require dedicated legal_privacy domain |

**Note on nursing-educational review:** The `AcademyReviewDomain` enum does not include `nursing_educational` (valid values: clinical, bilingual_linguistic, editorial, legal_privacy). I do **not** invent `nursing_educational` as an enum value. However, qualified **nursing-educational review** is explicitly required as a reviewer type in the governance plan (consistent with `nursing_educational` reviewerType used elsewhere in readiness.ts), to be recorded within the `editorial` domain or as a separate reviewer qualification note, not as a new enum value.

### 13.3 Unresolved independent gates (block M4-04 promotion)

| Gate | ID | Status | Impact on M4-04 |
|------|------|--------|-----------------|
| Serological follow-up schedule contradiction | G-1 / CR-10 | Unresolved (pending named Tunisian physician + infectious disease specialist) | M4-04 does not teach schedules; gate blocks any schedule content if added later |
| Anti-HBs threshold | G-2 | Unresolved (pending named physician + hepatologist/ID specialist) | M4-04 does not teach HBV thresholds; not a direct blocker for participation content but remains an open clinical gate |
| Arabic/French terminology | CR-Q07 | Unresolved (pending qualified bilingual reviewer) | M4-04 avoids declaration terminology; minimal direct impact but flagged if used |
| Physician-defined follow-up scope | CR-18 | Needs medical supervisor scope confirmation | M4-04's "professional decides" framing depends on this; named physician sign-off required |

### 13.4 M4-04 cannot be promoted until

- Named Tunisian clinical reviewer signs off on clinical claims/boundaries
- Qualified Arabic/French bilingual reviewer signs off on all three locales
- Editorial review completes
- Legal/privacy review completes (Law 2004-63 Art. 23, Décret 2000-1985 art. 7 references)
- CR-Q07 terminology resolved (if declaration terminology used)
- G-1/CR-10 and G-2 remain open but do not block M4-04's schedule-free participation content (M4-04 does not teach schedules or thresholds)

---

## 14. Open Evidence Questions and Dependencies

| Question | Source needed | Status | Impact on M4-04 |
|----------|---------------|--------|-----------------|
| CR-Q07 terminology resolution (`التصريح` vs `البلاغ`) | Qualified bilingual clinical reviewer | Unresolved | Minimal — M4-04 avoids declaration terminology; flag if used |
| G-1/CR-10 S12 HIV contradiction | Named Tunisian physician + infectious disease specialist | Unresolved | No direct impact — M4-04 teaches no schedules |
| G-2 Anti-HBs threshold | Named physician + hepatologist/ID specialist | Unresolved | No direct impact — M4-04 teaches no HBV thresholds |
| CR-18 physician-defined follow-up scope | Medical supervisor scope confirmation | Unresolved | Direct impact — M4-04's "professional decides" framing depends on this |
| Baraketi 2026 full text | Full-text retrieval (not available in repo) | Not retrieved; abstract only | Contextual only; M4-04 cites abandonment drivers as context, not as clinical guidance |
| Tunisian institutional procedures (occupational-health circuits, declaration forms) | Verified Tunisian legal texts; hospital DG/DRS permission | Not available; Scenario 4+ institutional | M4-04 does not invent procedures; refers to "the authorized professional" generically |

---

## 15. Owner Adjudication Decision Package

### Decision 1: Curriculum scope
**Recommendation:** Approve M4-04 scope as defined in §6 (participation, barriers, communication, continuity; clinically bounded; schedule-free and threshold-free).  
**Rationale:** Aligns with EDU-05 five-dimension scope; complements M4-01/02/03 without repetition; addresses Baraketi abandonment drivers (66.7% Day 0 dropout) with educationally sound, clinically bounded content.  
**Consequences of approval:** M4-04 authoring may proceed to draft stage.  
**Consequences of rejection:** M4-04 remains placeholder_blocked; Pillar IV has only 3 of 4 core slots authored.

### Decision 2: Learning objectives (7 objectives, FR/EN/AR drafts)
**Recommendation:** Approve O1–O7 as proposed in §7.  
**Rationale:** Each objective is meaningful, measurable, clinically bounded, distinguishable from M4-01/02/03, and expressible in all three languages. Each maps to evidence and a proposed activity.  
**Consequences of approval:** Objectives can be authored into `modules.ts` as draft `LearningObjective` entries.  
**Consequences of rejection:** Objectives need revision; authoring blocked until scope clarified.

### Decision 3: Lesson sequence (10 sections: reflection_prompt → learning_objective → explanatory_text ×4 → comparison → explanatory_text → image → scenario_branch → constructed_recall → summary; ~7 minutes)
**Recommendation:** Approve the §8.1 sequence.  
**Rationale:** Follows Cognitive Apprenticeship spine with Retrieval Practice + Elaborative Feedback + 2D Scenario-Based Learning; avoids M4-02/M4-03 overlap; fits 7–8 minute shift-break pacing; uses only existing renderer contracts.  
**Consequences of approval:** Section structure can be authored into `modules.ts`.  
**Consequences of rejection:** Sequence needs redesign; authoring blocked.

### Decision 4: Activities (3 activities: constructed_recall, matching, scenario_branch)
**Recommendation:** Approve the 3 activities as specified in §9.  
**Rationale:** All use existing renderer contracts (no unsupported properties); all are ungraded, ephemeral (constructed_recall), non-punitive, clinically bounded; cover comparison, communication, and scenario application.  
**Consequences of approval:** Activities can be authored into `modules.ts` as draft `AcademyActivity` entries.  
**Consequences of rejection:** Activities need redesign; authoring blocked.

### Decision 5: Terminology (FR/EN/AR drafts; CR-Q07 impact)
**Recommendation:** Approve FR/EN/AR drafts as drafts pending qualified bilingual review; flag CR-Q07 if declaration terminology is used.  
**Rationale:** All Arabic/French formulations explicitly marked as drafts; CR-Q07 remains unresolved but M4-04 avoids declaration terminology where possible.  
**Consequences of approval:** Translations can be authored; bilingual review scheduled.  
**Consequences of rejection:** Translations need revision; bilingual review blocked.

### Decision 6: Visual concept (new `m4-04-professional-dialogue` static SVG asset)
**Recommendation:** Approve creating the new static diagram asset (not P15 video; not M4-02/M4-03 overlap).  
**Rationale:** M4-03's `m4-followup-continuity` is unsuitable (M4-02 overlap); M4-04 needs worker-vs-professional communication boundary visual. Static SVG is sufficient (no motion needed); P15 remains separate initiative.  
**Consequences of approval:** New asset kind + registry entry + renderer case can be added to `visual-assets.ts` and `AcademyStaticImageView.tsx`; M4-04 image section references it.  
**Consequences of rejection:** M4-04 image section has no suitable asset; visual concept needs redesign.

### Decision 7: Governance (review domains; publication eligibility)
**Recommendation:** Approve `draft` status with `publicationEligible: false`; review domains `clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy` all `pending`; nursing-educational reviewer required (not as enum value, as reviewer qualification).  
**Rationale:** Consistent with M4-03 governance; respects valid `AcademyReviewDomain` enum; legal_privacy required due to Law 2004-63 / Décret 2000-1985 references.  
**Consequences of approval:** Review package can be authored; M4-04 remains blocked from publication until qualified human reviews complete.  
**Consequences of rejection:** Governance model needs revision; publication eligibility cannot be properly bounded.

---

## 16. Confirmation: No Production Files Modified

A26 is **research-only**. The following were **not** modified, created, or staged:

- `src/features/academy/modules.ts` — NOT modified (no M4-04 lesson, objectives, activities, claim mappings, or review packages added)
- `src/features/academy/readiness.ts` — NOT modified (M4-04 slot remains `placeholder_blocked`; no status transitions)
- `src/features/academy/visual-assets.ts` — NOT modified (no new `m4-04-professional-dialogue` asset kind registered)
- `src/features/academy/components/AcademyStaticImageView.tsx` — NOT modified (no new renderer case)
- `src/features/academy/__tests__/*` — NOT modified (no test expectation changes for M4-04)
- Any other production source code — NOT modified

**No staging, committing, pushing, fetching, resetting, cleaning, stashing, restoring, rebasing, or branch switching was performed.** The worktree remains in its pre-A26 dirty state.

**M4-04 disposition:** Remains a `placeholder_blocked` core slot (`module-understand-followup-lesson-04`, position 4, `readinessCategory: category_c`, `publicationEligible: false`, blockerIds `['BARAKETI-DOI-CONFLICT', 'G-1 / CR-10 & G-2', 'CR-Q07']`). A26 provides the research foundation and owner adjudication package; the next authoring batch (post-owner adjudication and qualified human review) may implement M4-04 in production.

---

## 17. Owner Adjudication Summary — Decisions Ready for Product Owner

| # | Decision | Recommendation | Depends on |
|---|----------|---------------|------------|
| 1 | M4-04 curriculum scope | Approve 7-topic scope (§6) | None (within existing Pillar IV boundaries) |
| 2 | 7 learning objectives (FR/EN/AR drafts) | Approve O1–O7 (§7) | Qualified bilingual review (drafts only) |
| 3 | Lesson sequence (10 sections, ~7 min) | Approve §8.1 sequence | None (uses existing renderers) |
| 4 | 3 activities (constructed_recall, matching, scenario_branch) | Approve §9 specs | None (existing renderer contracts) |
| 5 | New static SVG asset `m4-04-professional-dialogue` | Approve §10 visual concept | None (static diagram; not P15) |
| 6 | Review domains (clinical, bilingual_linguistic, editorial, legal_privacy; nursing-educational reviewer qualification) | Approve §13.2 governance model | None (uses valid enum values only) |
| 7 | M4-04 remains `draft`, `publicationEligible: false` | Confirm (§13.1) | None (governance boundary) |

**M4-04 remains unpublished and ineligible for publication.** No M4-04 research has been translated into production code. The product owner may adjudicate the above decisions; upon approval and completion of qualified human reviews, a subsequent authoring batch may implement M4-04 in `modules.ts`, `readiness.ts`, `visual-assets.ts`, and `AcademyStaticImageView.tsx`.

---

*End of report — SANAD A26, 2026-12-19*
