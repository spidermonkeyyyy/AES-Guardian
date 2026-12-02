# SANAD — Master Research Synthesis and Project Reference

**Document type:** Consolidated synthesis — flagship project reference  
**Status:** Final (post-consolidation)  
**Session:** Master Research File Consolidation, Evidence Audit & Project Synthesis  
**Date produced:** 2026-11-29  
**Sources:** Research Programmes II (B1–B5) and III (B1–B6), functional-enhancement waves 1–7, open-source integration series, transition/acceptance reports, live repository audit (HEAD `490a302`, branch `migration/aes-guardian`)  
**Cross-references:** `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`, `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`, `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`, `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`

> [!IMPORTANT]
> Research Programme I is **unavailable**. Zero files were found anywhere in the accessible filesystem. Its content was not reconstructed, inferred or invented. All Programme I references in earlier working documents are unverifiable.

---

## 1. SANAD — Mission and Identity

SANAD is an academic mobile application developed as a *Projet de Fin d'Études* (PFE) in Tunisia, targeting healthcare workers exposed to blood and biological fluid hazards — referred to under the French acronym **AES** (*Accidents d'Exposition au Sang*).

### 1.1 PFE Authoritative Title (verbatim)

> *"SANAD : Conception et évaluation d'une application numérique éducative pour la prévention et la gestion des accidents d'exposition au sang chez les professionnels de santé en Tunisie"*

This title must appear verbatim in all academic submissions, jury presentations and institutional communications. It must not be abbreviated, paraphrased or translated in formal contexts.

### 1.2 PFE Primary Objective

Evaluate the contribution of SANAD Academy (Pillar 3) to nurses' AES-related knowledge, using a single-group pre/post knowledge assessment design conducted in a Tunisian hospital.

### 1.3 PFE Research Question

> Does structured engagement with SANAD Academy statistically improve AES knowledge scores among Tunisian nursing staff (pre-intervention vs post-intervention, same measurement instrument)?

This is a knowledge-effect study. It does **not** claim, test or imply: reduced AES incidence, behaviour change, long-term retention, causal effectiveness or generalisability beyond the study population.

---

## 2. Three-Pillar Product Definition

SANAD's product identity rests on three complementary and interdependent pillars. These pillars are preserved in full across all scopes, including the PFE. The PFE's educational evaluation (Pillar 3) does not eliminate or demote Pillars 1 and 2.

| Pillar | Label | Core purpose | Option A scope |
|--------|-------|--------------|---------------|
| 1 | AES Exposure Documentation | Structured capture of an exposure incident — type, date, circumstances, PPE status, source-patient known status | Personal nurse-side documentation only. No HR filing, no CNAM submission, no AT/CMI administrative routing. |
| 2 | Care Orientation and Clinician Follow-up | Immediate first-aid guidance, medical orientation, clinician care plan, follow-up milestones (D0 → M6 optional) | Orientation only — no remote clinical decisions, no teleconsultation, no PEP drug names, no automated risk calculators. |
| 3 | Independent Educational Academy | Standalone FR/AR microlearning modules covering AES epidemiology, prevention, standard precautions, first aid, follow-up | Open to all roles, unlocked — not gated behind AES declaration completion. |

### 2.1 Option A Confirmed Scope

Option A (confirmed, non-negotiable) covers:

- Personal nurse-side AES exposure documentation.
- Immediate care orientation.
- Clinician-defined follow-up support.
- Independent FR/AR educational Academy.

**Explicitly outside Option A scope (rejected/deferred):**

- Administrative HR declaration (AT).
- CMI workplace injury management.
- CNAM indemnity filing.
- Source-patient registry.
- Multi-role institutional administration (Scenario 5).
- Real-time institutional reporting to hospital occupational health.

---

## 3. Architecture Recommendation — Architecture D

Based on consolidated research across all programmes, **Architecture D — Hybrid Offline-First Academic Prototype** is recommended for the PFE stage.

### 3.1 Architecture D Definition

| Dimension | Architecture D specification |
|-----------|------------------------------|
| Pillars | All three preserved |
| Data | Local SQLite only; `is_synthetic = 1` flag on all seeded records |
| Connectivity | Offline-first; no Supabase, no cloud database, no remote auth |
| Clinical data | Synthetic demonstration records only during PFE |
| Encryption | Standard SQLite (no SQLCipher required at PFE stage; deferred to Stage 5+) |
| Authentication | Local role simulation (no SSO, no LDAP, no institutional auth) |
| Academy | Bundled static FR/AR JSON/TS content packs; no remote CMS; no OTA fetch |
| Academic evaluation | Scenario 2 — educational study with pseudonymous `SND-XXX` code cards |
| Repository | `migration/aes-guardian` branch; HEAD `490a302` |

### 3.2 Why Not Architecture A, B or C

| Architecture | Reason not recommended for PFE |
|---|---|
| A (Education-only) | Eliminates Pillars 1 and 2; contradicts PFE title's "gestion des AES"; reduces academic relevance |
| B (Integrated three-pillar) | Identical to D but without the prototype boundary — insufficient for PFE stage without full clinical sign-off, institutional auth and production SQLCipher |
| C (Institutional platform) | Requires multi-role admin, multi-CHU deployment, institutional reporting — far beyond PFE capacity; serious privacy burden; Scenario 4–5 territory |

### 3.3 Non-Transitivity of Five Governance Scenarios

The SANAD governance framework defines five progressively broader deployment scenarios. These are **non-transitive**: each scenario requires its own independent legal, institutional and ethical authorisation. Completing Scenario 2 (PFE educational study) does not authorise, imply permission for, or constitute a stepping stone toward Scenarios 3–5.

| Scenario | Scope | Additional authorisations required |
|---|---|---|
| 1 | Solo developer/owner use with synthetic data | None beyond repository access |
| 2 | PFE educational study — pseudonymous, paper T0/T1, N = 40–60 nurses | CEI clearance, hospital DG/DRS written permission, ISSI *note d'appui*, supervisor sign-off |
| 3 | Pilot study — real nurse AES records, Scenario 2 participants | INPDP prior authorisation under Art. 15/63 Loi 2004-63; CEI amendment; full IRB-equivalent; hospital agreement |
| 4 | Institutional deployment — real AES records, multiple users, one CHU | INPDP registration; Art. 15 authorisation; ANCS audit (Décret-loi 2023-17); clinical governance board approval |
| 5 | Multi-CHU production deployment | As Scenario 4, plus multi-institutional data-processing agreements; potential national health authority notification |

---

## 4. Pedagogical Model — Hybrid Model B with Model A Restraint

### 4.1 Recommended Pedagogical Approach

SANAD Academy implements **Hybrid Model B**: microlearning units combined with 2D branching scenario sequences and retrieval-practice knowledge checks with explanatory feedback.

| Element | Specification |
|---|---|
| Unit length | 3–7 minutes effective engagement per module |
| Activity types | MCQ, true/false, multi-select, ordering (tap-to-reorder + Up/Down accessible fallback), matching, scenario_branch |
| Feedback | Explanatory feedback on every activity item — immediate, non-punitive |
| Retrieval practice | Spaced review queue based on `firstAttemptCorrect` outcomes |
| Branching scenarios | 2D (consequence reveal on choice) — not 3D (resource-intensive) |
| Language | FR primary; AR secondary; language-locked per session |
| Progress | Per-lesson completion indicator and overall Academy progress circle |

### 4.2 Model A Restraint — P0 Gamification Freeze

**P0 confirmation (non-negotiable):** Zero gamification elements at PFE launch.

- Zero XP points, zero badges, zero achievement rewards.
- Zero competitive leaderboards.
- Zero punitive streak counters.
- Zero gamification elements inside `UrgentFirstAidScreen` (critical safety screen).

This freeze is evidence-based: gamification in clinical education without outcome validation risks trivialising life-critical content and introducing bias into the PFE knowledge-effect study. Neutral optional milestones (ADR-11) may be introduced post-PFE pending supervisor and owner approval.

### 4.3 Content Governance Gate

Academy modules are only surfaced to learners when all three conditions are met:

1. `status === 'published'`
2. `clinicalReviewerName` is non-null (named physician sign-off recorded)
3. `arabicReviewerName` is non-null (named Arabic clinical reviewer sign-off recorded)

Modules failing any condition remain in `draft` state and are excluded from the learner view by `getPublishableModules()`.

---

## 5. Technical Architecture — Approach B Bundled Static

### 5.1 Core Technical Stack (verified from live repository)

| Component | Version / Specification |
|---|---|
| Framework | React Native 0.76.9 |
| Navigation | React Navigation 7.x |
| Database | `@op-engineering/op-sqlite` (SQLite, WAL mode) |
| Schema version | CURRENT_SCHEMA_VERSION = 12 |
| New Architecture | Disabled (`newArchEnabled=false`) |
| Hermes | Enabled |
| Android minSdk | 24 |
| Android targetSdk | 35 |
| Arch | arm64-v8a + x86_64 |

### 5.2 Content Architecture (Approach B)

All Academy content is delivered as **bundled static FR/AR JSON/TS packs** under `src/features/academy/content/`. This means:

- Zero network requests at runtime for Academy content.
- Content updates require an app release (acceptable for PFE).
- No remote CMS, no OTA content fetch.
- Zero new npm packages at P0 — all implementation uses existing dependencies.

### 5.3 Migration 13 — Academy Database Schema

Migration 13 adds five isolated SQLite tables:

| Table | Purpose |
|---|---|
| `academy_lesson_progress` | Per-lesson completion state and percentage |
| `academy_activity_outcomes` | Individual activity attempt outcomes (immutable `firstAttemptCorrect`) |
| `academy_review_queue` | Spaced review queue entries |
| `academy_milestones` | Optional milestone records (gated by ADR-11 approval) |
| `research_study_attempts` | PFE pre/post study attempt metadata (flags only — no T0/T1 scores) |

T0/T1 raw knowledge scores are **never stored in SANAD SQLite**. They are recorded on paper-based instruments only.

### 5.4 Six-Type ActivityRenderer

The Academy engine supports exactly these six activity types (closed, no extension at P0):

1. `mcq` — single correct answer, 4 options
2. `true_false` — binary statement evaluation
3. `multi_select` — one or more correct answers
4. `ordering` — tap-to-reorder sequence with Up/Down accessible fallback (no drag-and-drop)
5. `matching` — pair matching (tap-based)
6. `scenario_branch` — 2D branching with consequence reveal

No drag-and-drop gestures. No Unity/WebGL/Rive/Skia. No generic DSL engine.

### 5.5 Dormant Dependencies (confirmed from `package.json` + `src/` grep)

Two dependencies are declared in `package.json` but have zero active callers in `src/`:

- `@supabase/supabase-js` — dormant (0 hits in `src/`)
- `@tanstack/react-query` — dormant (0 hits in `src/`)

These must be removed or formally gated before any public or institutional deployment. Deferred to Stage 2 hygiene batch.

---

## 6. PFE Evaluation Methodology

### 6.1 Study Design

| Parameter | Specification |
|---|---|
| Design | Single-group pre/post (no control group at PFE) |
| Instrument | 25–30 item MCQ, same form used at T0 and T1 |
| Timing | T0 before Academy access; T1 ≥ 2 weeks after T0 |
| Language | Same language at T0 and T1 (language-lock) |
| Anonymisation | Pseudonymous `SND-XXX` sealed code cards (not self-generated codes) |
| Sample size | N = 40–60 recruited → 30–45 complete pairs expected |
| Effect size | d = 0.50 (target) |
| Item validity | I-CVI ≥ 0.78; S-CVI/Ave ≥ 0.90; κ* ≥ 0.74 |
| Usability | SUS (10 items) + AIM (4 items) = 14 items |
| Setting | One Tunisian hospital (CHU or regional equivalent) |

### 6.2 Why Not Parallel Forms A/B

Parallel Forms A/B design was considered and rejected. Psychometric equivalence between parallel forms requires independent validation (item analysis, factor structure, difficulty comparability). Without that validation, pre/post score differences would be uninterpretable. Single-instrument T0/T1 (≥ 2 weeks apart) eliminates this confound.

### 6.3 Pseudonymisation — SND-XXX Code Cards

Under Article 4 of Loi organique 2004-63, self-generated codes (e.g. `FA15IB`) are classified as **pseudonymous** (not anonymous) because the participant holds the generative key. This classification places the data under full personal data protection obligations.

`SND-XXX` sealed code cards (pre-assigned sequential codes, sealed at enrolment by the researcher, participant retains card) achieve equivalent pseudonymisation under the same legal framework while eliminating any perception of self-identifiability through generative patterns.

### 6.4 T0/T1 Data Separation from SANAD App

T0 and T1 knowledge scores are recorded on **paper-based instruments only**. They are:

- Never stored in SANAD SQLite.
- Never transmitted to any server.
- Processed only in the researcher's statistical dataset (CSV/SPSS — separated from app data).
- Identified only by `SND-XXX` code.

The `research_study_attempts` table stores only enrolment metadata flags (participation status, `academy_exposure_at_baseline`), not scores.

### 6.5 Ethics and Authorisation Requirements

| Authorisation | Body | Status |
|---|---|---|
| Research ethics clearance | CEI (Comité d'Éthique Institutionnel) or CEBM/CNEM | Required before recruitment |
| Institutional note of support | ISSI (*note d'appui*) | Required |
| Hospital written permission | DG and/or DRS | Required |
| Supervisor sign-off | University supervisor | Required |
| Informed consent | Each participant (written) | Required |

Tunisia uses CEI/CEBM/CNEM — **not** French CPP (Comité de Protection des Personnes). This distinction is mandatory in all research documentation.

---

## 7. Contradiction Resolution Register

The following major contradictions were identified across research programmes and resolved by cross-referencing authoritative sources.

### 7.1 First-Aid Step Order (Critical Patient Safety)

**Conflict:** Multiple Programme II and III reports placed immediate first aid as "Step 6" or after documentation steps.

**Resolution (confirmed):** The correct AES management sequence is:

> **1. Exposure → 2. Immediate First Aid → 3. Medical Orientation → 4. Documentation**

Immediate first aid (wound wash, antisepsis) must precede all documentation, declaration and administrative steps. Any UI or content placing documentation before first aid is clinically incorrect and must be remediated.

**Repository status:** `UrgentFirstAidScreen` has a critical defect (GAP-02): step order is inverted in the conditional branch. See §8.2.

### 7.2 Antiseptic Agent and Protocol (Decision C-1 — Open)

**Conflict:** Multiple sources cited different antiseptic agents, concentrations, durations and applicable sites:
- WHO/CDC: soap and water (no antiseptic mandate for initial wash)
- INRS AA 775 / GERES: 5-minute Dakin (sodium hypochlorite) or 70% ethanol
- Guide de Prévention 2025: generic formulation without specifying agent

**Resolution:** Decision C-1 is **not resolved** — it requires named physician sign-off. The app must not implement a specific antiseptic agent or duration without that sign-off. `UrgentFirstAidScreen` currently applies a 300-second countdown unconditionally with no skin/ocular branching — this is both a step-order and a clinical content defect.

**Confirmed source correction:** "INRS ED 6035" cited in earlier reports is incorrect — the correct INRS reference is **INRS AA 775**.

### 7.3 Bibliographic Author Corrections (All Verified via PMC/DOI/JATS XML)

| Incorrect citation in research reports | Correct citation (verified) |
|---|---|
| "CDC 2024" needlestick prevention | Kofman et al., *Infect Control Hosp Epidemiol*, Sep 2025, DOI 10.1017/ice.2025.10254 |
| "INRS ED 6035" | INRS **AA 775** |
| "Chelly H." | **Chelly S.** (PMC11895171) |
| "Bouhoula A." | **Bouhoula M.** (PMC12428640); co-author **Kacem I.** (Imene Kacem) |
| "Kacem I." (PMC9469978) | **Kacem M.** |
| "Belgacem N." | **Belgacem A.** (PMC11261495; submission year 2019, PubMed indexed 2023) |
| "Daoud S." | **Daoud H.** (PMC13444711) |
| "Ben Fredj 2024" | **Bannour R. et al. 2024** (PMC11465694) |

Additional corrections:
- Zarshenas 2022 is a single interventional study, not a systematic review or meta-analysis.
- Jeon & Kim 2020 (91:104481) → verified as **Jeon & Jeong 2025**.
- Bressington 2018 and Kumar & Al Eraky 2021 are unverified stubs — excluded from the evidence register.

### 7.4 PFE Methodology Contradictions

| Contradiction | Resolution |
|---|---|
| Parallel Forms A/B vs single instrument | Single instrument T0/T1 (≥ 2 weeks apart) — see §6.2 |
| Self-generated codes vs SND-XXX | SND-XXX sealed cards — see §6.3 |
| French CPP ethics clearance | CEI/CEBM/CNEM (Tunisian) — not French CPP |
| Helsinki 2013 vs Helsinki 2024 | WMA Declaration of Helsinki — 2024 revision applies |

### 7.5 Architecture Selection

**Conflict:** Programme II recommended integrated Architecture B; Programme III Batch 6 recommended Architecture D for PFE.

**Resolution:** Architecture D is confirmed for PFE stage. Architecture B remains the long-term product vision but requires production-level clinical governance, institutional auth, real patient data handling and SQLCipher encryption — all deferred to Stage 5+.

### 7.6 Component Library Status

**Conflict:** Master Inventory reports listed components as "planned" or "in development"; Closure Audit revealed all 10 components are present in `saved/`.

**Resolution:** All 10 saved components are confirmed present in `saved/` directory. The Closure Audit is authoritative. The earlier master inventory was produced before the closure audit and is superseded.

### 7.7 Tunisian Legal Classification of Encryption

**Conflict:** Research Programme III Batch 5 initial reading suggested Article 14 of Loi 2004-63 mandates SQLite/AES-256 encryption.

**Resolution (verified against full legal text):** Article 14 does **not** textually name SQLite, AES-256 or any specific encryption technology. Encryption obligations derive from Articles 18–20 (security obligations of controllers) and Article 65 (security measures). SQLCipher is recommended as a production-stage measure under these articles but is not mandated for a PFE educational prototype within Scenario 2.

Article 62 provides **five legal bases** for processing health data — it is not consent-only. The five bases include: explicit consent, vital interest, non-profit body legitimate purpose, manifestly public data, legal proceedings.

---

## 8. Critical Gaps and Patient Safety Findings

### 8.1 GAP-01 — Academy Has Zero Published Modules

`NurseEducationHomeScreen` renders zero Academy modules at current state. Only one content card routes to a 4-term glossary. The Questionnaire.tsx component (502 lines, RTL-ready, fully tested) has zero live callers. Academy implementation is the primary PFE deliverable gap.

### 8.2 GAP-02 — UrgentFirstAidScreen Patient Safety Defect (P0 Critical)

Lines 399–405 and 476–480 of `UrgentFirstAidScreen.tsx`:

- Apply a 300-second countdown **unconditionally**, regardless of exposure type.
- Do not branch between cutaneous/percutaneous (wound wash) and ocular/mucosal (eye rinse) pathways.
- Apply antiseptic step without skin/ocular differentiation — antiseptics are **contraindicated for ocular exposure**.
- Step order places documentation before first aid in the branching logic.

This is a **patient safety defect**. It must not be deployed to any user population (even synthetic/demo) until physician sign-off resolves Decision C-1 and the ocular branching is implemented.

### 8.3 GAP-03 — `clinicalProtocolConfig.ts` Pending Physician Approval

Lines 2, 10, 14 of `clinicalProtocolConfig.ts` contain `validationStatus: 'pending_physician_approval'`. Protocol values PV-5 (antiseptic agent), PV-7 (ocular rinse duration) and multiple sub-parameters are not clinically signed off. No clinical content in Pillars 1–2 is approved for use with real patient data.

### 8.4 GAP-04 — Education Tab Hidden from Core Roles

`AesGuardianTabNavigator.tsx` lines 81–82 hide the Education tab for `oh_professional` and restricted modes. Academy is inaccessible to the primary target professional role. This directly contradicts the confirmed requirement for an open, unlocked Academy (ADR-02).

### 8.5 GAP-05 — Arabic Localization Bugs (Clinical Content)

Three confirmed bugs in `src/localization/index.ts`:

| Line | Bug | Clinical impact |
|---|---|---|
| L3131 | Squeezing/milking instruction omitted from Arabic | First-aid instruction incomplete — patient safety |
| L3251 | Percutaneous mistranslation | Incorrect clinical category label |
| L3816 | "Sérologie" mistranslation | Incorrect clinical term |

Additional: `التصريح` vs `البلاغ` terminology inconsistency for "declaration" across the Arabic UI.

All Arabic bug fixes require named Arabic clinical reviewer sign-off before deployment.

### 8.6 GAP-06 — Device Accessibility Not Verified

`AppButton` small variant uses `minHeight: 36` — below the 48dp accessibility minimum for touchable targets. `BreathingAnimation.tsx` lacks `useReducedMotion()` hook. `AndroidManifest.xml` is missing `android:supportsRtl="true"`. Physical device TalkBack, 200% font scaling and contrast testing have not been conducted.

---

## 9. Unresolved Questions Requiring Approval

### 9.1 Unresolved Clinical Decisions

| Decision ID | Topic | Required approver |
|---|---|---|
| C-1 | Antiseptic agent, concentration, duration | Named physician |
| CR-Q02 | Ocular rinse duration (5 min vs 15 min vs 20 min) | Named physician |
| G-1 | S12 HIV contradiction (PV-5 vs PV-7 at schema v12) | Named physician |
| G-2 | Anti-HBs threshold interpretation | Named physician |
| F-1 | Anti-HBs numerical threshold | Named physician |
| H-1 | Consultation vs declaration priority in care pathway | Named physician + supervisor |
| CR-Q07 | Arabic terminology: `التصريح` vs `البلاغ` | Named Arabic clinical reviewer |
| CR-Q08 | Consistency of AES category labels FR/AR | Named Arabic clinical reviewer |

### 9.2 Unresolved Legal and Institutional Questions

Eight open questions from Research Programme III Batch 5:

1. Whether the specific PFE study design falls within INPDP Scenario 2 without prior authorisation (Art. 15/63 boundary).
2. Whether `research_study_attempts` metadata alone triggers personal data filing obligations.
3. ANCS audit timeline and cost for Décret-loi 2023-17 compliance.
4. Hospital DG/DRS specific written authorisation form and content.
5. ISSI *note d'appui* process timeline.
6. Whether Proposition de loi n° 095/2025 (14 Jul 2025, ARP review pending) will modify Art. 62 health-data bases before PFE submission.
7. Obligation to register the study with a clinical trial registry (irrelevant for educational studies but sometimes required by Tunisian CEI).
8. Data retention and destruction timeline for `SND-XXX` code cards and paper T0/T1 instruments post-study.

---

## 10. What SANAD Is Not

The following are definitively out of scope for SANAD at any stage of the PFE:

| Excluded feature | Reason |
|---|---|
| Remote clinical decision-making or teleconsultation | Clinical liability; Scenario 4+ |
| PEP drug names or dosages | Pharmaceutical liability; requires real-time clinical assessment |
| Automated risk calculators (HIV transmission probability, etc.) | Clinical liability; regulatory risk |
| GAD-7 or any mental health screening instrument | Out of scope; requires validated clinical governance |
| AT/CMI/CNAM administrative filing | Institutional system integration; Option A exclusion |
| Source-patient registry | Privacy; Scenario 3+ |
| Multi-CHU deployment | Scenario 5; institutional data-processing agreements required |
| M6 follow-up as universal rule | Not all AES exposures mandate 6-month follow-up; physician discretion required |
| Competitive leaderboards or punitive streaks | Gamification freeze (P0); clinical content trivialisation risk |
| Drag-and-drop gestures | Accessibility; architecture constraint |
| MMKV v4, Rive v0.5+, Reanimated 4, Skia, Lottie v7 | Breaking changes; zero new npm packages at P0 |
| Unity/WebGL game engine integration | Complexity; no native bridge |
| Generic dynamic DSL/CMS engine for Academy content | Over-engineering; bundled static packs are sufficient |
| Academy gated behind AES declaration | Contradicts ADR-02 open Academy requirement |

---

## 11. Summary of Repository State vs Research Vision

| Dimension | Research vision | Current repository state | Gap |
|---|---|---|---|
| Academy | 5+ modules, FR/AR, retrieval practice | 0 published modules; 1 glossary card; Questionnaire.tsx unwired | Critical — GAP-01 |
| First-aid screen | Branched ocular/cutaneous, physician-approved | Unconditional 300s countdown; no branching; inverted step order | Critical — GAP-02 |
| Clinical protocol | Physician-approved values | `pending_physician_approval` at lines 2, 10, 14 | Critical — GAP-03 |
| Education tab | Open to all roles | Hidden for `oh_professional` and restricted modes | P0 — GAP-04 |
| Arabic localization | Clinically validated FR/AR | 3 confirmed clinical bugs + terminology inconsistency | P0 — GAP-05 |
| Device accessibility | 48dp, TalkBack, 200% font, RTL | AppButton 36dp; no `supportsRtl`; no `useReducedMotion()` | P0 — GAP-06 |
| Schema version | v13 (Academy tables) | v12 (Academy tables absent) | Required for delivery |
| Dormant deps | Clean package.json | Supabase + React Query dormant but declared | P1 hygiene |
| Option B routes | Unmounted | Legacy routes still mounted | P1 hygiene |
| Notification resolver | `clinicianCarePlanDetail` | Routes to incorrect screen | P1 — ADR-04 |

---

*This document synthesises the entire research corpus as of the consolidation session. For the evidence register with source citations, see `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`. For clinical content details, see `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`. For repository technical audit, see `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`. For actionable requirements, see `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`. For the implementation roadmap, see `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`.*
