# SANAD ACADEMY — A1 MASTER EXECUTION DOSSIER
## Foundation Integrity, Lifecycle Corrections, Educational Production & Consolidated Roadmap

**Programme:** SANAD Academy Excellence  
**Batch:** A1 — Foundation Integrity, Lifecycle Corrections and Educational Production  
**Priority:** Critical  
**Agent:** Antigravity  
**Date:** 2026-12-17  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35` *(unchanged; no Git mutations performed)*  
**Disposition:** **A1 SOURCE & EDUCATIONAL WORK COMPLETE — ALL AUTHORED CONTENT REMAINS NON-PUBLISHED PENDING HUMAN EDITORIAL, BILINGUAL & CLINICAL REVIEW**

> **Single-Report Path Governance Notice:** User instruction #5 (`all reports from now on be put in C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\docs`) overrides the nominal subfolder prefix in prompt §2 (`docs/academy/reports/...`). In strict compliance with prompt §2 and prompt #5 together, this file (`docs/SANAD_Academy_A1_Master_Execution_Dossier.md`) is the **sole** Markdown report produced for Batch A1. Both Batch A0 historical files ([SANAD_Academy_Comprehensive_Excellence_Audit.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Comprehensive_Excellence_Audit.md) and [SANAD_Academy_Master_Completion_Roadmap.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Master_Completion_Roadmap.md)) are preserved untouched as historical baselines.

---

## 1. Executive Summary & Epistemic Boundary Ledger

Batch A0 demonstrated that SANAD Academy possesses a mature software and session-engine shell (`draft → under_clinical_review → approved → published`, with `withdrawn` terminal, published-only runtime gating, ephemeral session state, zero learner PII/XP/telemetry) paired with severely underdeveloped learner-facing educational content and several lifecycle, readiness, revision-navigation, and localization integrity defects.

Batch A1 moved SANAD Academy out of pure auditing into verified code repairs, register reconciliation, localization cleanup, substantive non-clinical educational authoring, and structured 19-slot curriculum sequencing while strictly respecting all frozen project constraints.

### 1.1 Strict Epistemic Classification (Prompt §15)

| Category | Verified Status in Batch A1 |
|---|---|
| **Verified Facts** | Measured live manifest counts (`5` modules, `20` lessons, `31` activities post-A1 vs `27` pre-A1, `102` sections post-A1 vs `94` pre-A1, `28` glossary terms, `12` sources, `17` claim mappings, `17` review packages); `loadBundledAcademy()` returns `{ modules: 0, lessons: 0, activities: 0, objectives: 0, glossaryTerms: 0, educationalAnimations: 0, sourceReferences: 0, supplementaryLessonIds: 0 }`; all automated Jest, TypeScript, and ESLint checks executed after the final source edit passed (`0` failures, `0` errors). |
| **Research Findings** | Mandatory blueprints, Master Synthesis, Programmes II–IV (with Programme I confirmed absent), A-series/B-series/P-series reports, Tunisian Guide National AES 2025 (`pp. 13, 21–22 §§8 & 8.4, p. 24`), Tunisian Loi organique n° 2004-63 (`Art. 23`, INS PDF verified `70,303` bytes), Roediger & Butler (2011), WHO 2009 / CDC PPE sources, and `CLINICAL_BLOCKED_ITEMS_REGISTER` (`10` active blockers). |
| **Implemented Corrections** | **Workstream A:** Demoted `6` orphaned `'published'` children of unpublished `lesson-active-retrieval` to `'under_clinical_review'`, synchronized `readiness.ts`, hardened `validateAcademyContent()` against parent-child lifecycle inversions, removed unused `moduleIds` variable in [validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts). **Workstream B:** Reconciled `M1-04` and `M5-01` Track A `non_clinical` sensitivity and `not_required_non_clinical` review status, repaired 7 lesson-to-claim mappings, added register cross-validation in [readiness.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts). **Workstream C:** Fixed `upcomingRecommendations` leakage and missing revision route params in [AcademyRevisionScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyRevisionScreen.tsx). **Workstream D:** Cleaned retired `"missions"` wording in `academy.search.prompt` (FR/EN/AR) and EN `nurse.urgent.doNotSqueeze` in [src/localization/index.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts). |
| **New Educational Content (Authored Drafts Only)** | **Workstream E:** Upgraded supplementary `lesson-active-retrieval-v1-3` (`1.3.1 → 1.3.2`, `draft`) with nursing ward-orientation context, cycle diagram, passive-vs-active comparison, hints and 5-field `feedbackSpec` across all 3 activities, claim mapping, and review-package registration (invalidating prior A40 v1.3.1 freeze digest). **Workstream F:** Substantively authored core `M1-04` (`lesson-aes-exposure-and-reporting`, `v1.1.0`, `draft`, `7 min`, `10` sections, `4` activities) and `M5-01` (`lesson-prevention-system-safety`, `v1.1.0`, `draft`, `7 min`, `8` sections, `4` activities) using existing multi-format renderers (`mcq`, `matching`, `constructed_recall`, `scenario_branch`). |
| **Tests Actually Executed** | Post-final-edit full Jest (`npm test -- --watchAll=false --runInBand`: `117/117` suites, `1778/1778` tests passed); post-final-edit focused Academy + Localization Jest (`npx jest src/features/academy src/localization --no-coverage --runInBand`: `24/24` suites, `327/327` tests passed); post-final-edit full ESLint (`npm run lint`: exit `0`, `0` errors, `317` pre-existing repo-wide warnings); post-final-edit TypeScript + scoped ESLint (`npm run typecheck && npx eslint src/features/academy src/localization`: exit `0`, `0` errors, `0` warnings). |
| **Clinical & Legal Drafts Awaiting Review** | Zero Academy modules, lessons, objectives, sections, activities, animations, or glossary terms are `'approved'` or `'published'`. Track A content (`M1-04`, `M5-01`, `lesson-active-retrieval-v1-3`) remains `'draft'` pending editorial, nursing-educational, FR/AR bilingual, and (for `M1-04`) Tunisian privacy/legal alignment. All Track B/C clinical content remains `'draft'` or `'under_clinical_review'`. |
| **Unresolved Decisions** | `10` registered clinical/terminological/bibliographic blockers (`CR-Q07`, `C-1`, `CR-Q02`, `CR-21 / CR-Q08`, `G-1 / CR-10 & G-2`, `H-1`, `M2-AR-SEMANTIC`, `PEAU-SAINE-LESEE`, `TN-OCC-ROLE-TERMINOLOGY`, `BARAKETI-DOI-CONFLICT`) + `4` engineering/product governance decisions (`10` meta-glossary `withdrawal_candidate` terms, legacy retrieval versions `v1.0.0`/`v1.1.0`/`v1.2.0` disposition, `span_audit_cloze` renderer & custom visual SVG/animation authorization, named reviewer panel assignment). |
| **Assumptions & Limitations** | Jest tests execute in React Native Jest mocks under Node, not on a physical Android device or emulator. Native Android runtime, APK bundle asset resolution, Gradle build, RTL device layout, and offline cold-start execution were **not** verified in Batch A1 per frozen instructions. |

---

## 2. Initial Repository Audit & Baseline Verification

### 2.1 Git Baseline & Pre-Existing Worktree Protection

Before making any edit in Batch A1, repository identity and pre-existing dirty worktree state were recorded and preserved:

- **Workspace path:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- **Branch:** `migration/aes-guardian`
- **HEAD commit:** `6613859de9978f0de6ad048cfd758fcd26a70a35` *(invariant throughout A1)*
- **Pre-existing dirty state:** The workspace already held an extensive uncommitted worktree (`532` entries in `git status --short` prior to creating this dossier; `159` modified tracked files under `src/` plus numerous untracked Academy/Wave/Open-Source/research files and build/docs artifacts).
- **Protection discipline:** Zero `git add`, `git commit`, `git push`, `git fetch`, `git reset`, `git clean`, or `git stash` commands were executed. No packages were installed or upgraded. The frozen welcome screen, Pillar B urgent first-aid protocols, SQLite schema/migrations (no migration `18`), and unrelated Pillar A/B files remained untouched. No Gradle/APK builds or emulator sessions were launched.

### 2.2 Baseline-to-Post-A1 Measurements

| Metric | Pre-A1 Baseline | Post-A1 Measured State | Delta / Verification Basis |
|---|---:|---:|---|
| **Curriculum Pillars (`modules`)** | `5` (all `draft`) | `5` (all `draft`) | Preserved (`0` structural regressions) |
| **Core Curriculum Slots (`M1-01..M5-03`)** | `19` (`12` authored, `7` placeholders) | `19` (`12` authored, `7` placeholders) | Preserved; `M1-04` & `M5-01` upgraded in place to `v1.1.0` |
| **Total `lessons` in Manifest** | `20` (`12` core, `8` supp entries) | `20` (`12` core, `8` supp entries) | Sup `lesson-active-retrieval-v1-3` bumped `1.3.1 → 1.3.2` |
| **Published `lessons` / Live Loaded Pack** | `0` / `0` across all pack arrays | `0` / `0` across all pack arrays | Verified via `loadBundledAcademy()` |
| **Orphaned `'published'` Children under Unpublished Parent** | **`6`** (`1` obj, `4` sec, `1` act under `lesson-active-retrieval`) | **`0`** | Workstream A repaired + regression-guarded |
| **Published `objectives` / `sections` / `activities`** | `1` / `4` / `1` *(orphaned)* | `0` / `0` / `0` | Parent-child lifecycle invariants now enforced |
| **Total `sections` in Manifest** | `94` | `102` | **+8** sections (`M1-04` `7→10`, `M5-01` `6→8`, `A40` `5→7`, +`reflection_prompt`, `image`, `comparison`) |
| **Total `activities` in Manifest** | `27` | `31` | **+4** activities (`M1-04` `+2`, `M5-01` `+2`) |
| **Activity Renderers Exercised in Bundle** | `mcq: 14`, `true_false: 4`, `scenario_branch: 3`, `image_hotspot: 3`, `ordering: 1`, `constructed_recall: 1`, `multi_select: 1`, `matching: 0` | `mcq: 14`, `true_false: 4`, `scenario_branch: 4`, `image_hotspot: 3`, `ordering: 1`, `constructed_recall: 2`, `multi_select: 1`, `matching: 2` | First live curriculum usage of `matching` (`+2`), `+1` `constructed_recall`, `+1` `scenario_branch` |
| **Orphaned `image_hotspot` Activities (P25)** | `3` (`under_clinical_review`) | `3` (`under_clinical_review`) | Intentionally retained orphaned pending clinical/alignment gates |
| **Glossary Terms (`FR`/`AR`)** | `28` (`14` `draft`, `14` `under_clinical_review`, `0` `published`) | `28` (`14` `draft`, `14` `under_clinical_review`, `0` `published`) | Alignment: `12 aligned`, `13 needs_expert_review`, `3 disputed_regional_variant` |
| **Claim Source Mappings / Review Packages** | `16` / `16` | `17` / `17` | **+1** (`claim-active-retrieval-v1-3` + `lesson-active-retrieval-v1-3` package) |
| **`NON_CLINICAL_CONTENT_READINESS_REGISTER`** | `48` entries | `52` entries | **+4** (`20 ready_for_editorial_review`, `2 needs_bilingual_review`, `0 needs_source_verification`, `3 needs_revision`, `9 blocked`, `18 withdrawal_candidate`) |
| **`CLINICAL_BLOCKED_ITEMS_REGISTER`** | `10` active blockers | `10` active blockers | Track A `M5-01` cleared (`blockers: []`); `M1-04` keeps `CR-Q07` terminology caution |
| **Full Jest Suite (`npm test -- --watchAll=false --runInBand`)** | `117` suites, `1774` tests (`exit 0`, `173.087 s`) | `117` suites, `1778` tests (`exit 0`, `216.206 s`) | **+4 net tests**, `0` failures, `0` skipped |
| **Academy (+ Localization) Jest Suite** | `23` suites, `315` tests (`src/features/academy`, `29.289 s`, `exit 0`) | `24` suites, `327` tests (`src/features/academy src/localization`, `54.152 s`, `exit 0`) | Verified post-final-edit (`0` failures) |
| **TypeScript (`npm run typecheck`)** | `exit 0` | `exit 0` | Verified after final edit (`tsc --noEmit`) |
| **Full ESLint (`npm run lint`)** | `0` errors, `317` warnings (`exit 0`) | `0` errors, `317` warnings (`exit 0`) | **0** new lint warnings introduced (`0/0` in `src/features/academy` & `src/localization`) |

---

## 3. Mandatory Research-First Documentation Consulted

All mandatory specifications and repository research artifacts available on disk were read before and during Batch A1:

1. **External Software Engineering Blueprint (Mandatory):**
   - `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
2. **External Academy Master Compendium (Mandatory):**
   - `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`
3. **Explicit Note on Absent Programme I:** **Programme I is absent from both the workspace and `C:\Users\User\Desktop\WAZZAAAAA3333\`.** Per mandatory project rules, Programme I was **never reconstructed, paraphrased from assumption, or invented**.
4. **Batch A0 Deliverables (Historical Baselines):**
   - [docs/academy/SANAD_Academy_Comprehensive_Excellence_Audit.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Comprehensive_Excellence_Audit.md)
   - [docs/academy/SANAD_Academy_Master_Completion_Roadmap.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Master_Completion_Roadmap.md)
5. **Master Synthesis & Governance Registers ([docs/research/master-synthesis/](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/)):**
   - [SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md)
   - [SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md)
   - [SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md)
   - [SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md)
   - [SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md)
   - [SANAD_MASTER_RESEARCH_FILE_INVENTORY.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md)
   - [SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md)
   - [SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md)
6. **Research Programmes II, III & IV:**
   - Programme II ([docs/research/research-programme-ii/](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-ii/)): `Batch1.md`, `Batch2.md`, `Batch_3_Gamification_Serious_Games.md`, `Batch4_NSI_Epidemiology_Tunisia.md`, `Batch_4_React_Native_Architecture_Offline_Implementation.md`, `Batch_5_Final_Integrated_Specification.md`.
   - Programme III ([docs/research/research-programme-iii/](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/)): `Batch_1_Tunisian_Clinical_Validation.md`, `Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md`, `Batch_3_Nursing_Needs_UCD.md`, `Batch_4_Bilingual_Medical_Content_Validation.md`, `Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`, `Batch_6_Integrated_Technical_and_Product_Audit.md`.
   - Programme IV & Learning Engine: [SANAD_Programme_IV_Master_Research_Report.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Programme_IV_Master_Research_Report.md), [SANAD_Academy_Complete_Learning_Engine_Compendium.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md).
7. **Evidence Texts & Legal Sources on Disk:**
   - [guide-national-aes-tunisie-2025.txt](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a8/guide-national-aes-tunisie-2025.txt) (`pp. 13, 21–22 §§8 & 8.4, p. 24`, plus full PDF)
   - [dssb-pnls-arv-tunisie-2020-server-2022.txt](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a8/dssb-pnls-arv-tunisie-2020-server-2022.txt)
   - [tunisia-organic-law-2004-63-ins-official-copy.pdf](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf) (`70,303` bytes verified present)
8. **Relevant Academy Batch History & Architecture Tests:**
   - `SANAD_ACADEMY_BATCH_A30_*`, `A31` ([Module 5 Evidence Reconciliation](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A31_MODULE_5_EVIDENCE_RECONCILIATION.md)), `A33` ([Reviewer Baseline Freeze](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md)), `A37`, `A38`, `A39`, `A40` ([v1.3.1 Review Package](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md)), `B03`, `B04/B13`, `B14+B15`, `B16`, `B20`, `B21`, `P1-B`, `P1-C`, plus all `24` Academy & localization test suites.

---

## 4. Relevant Scientific, Legal & Educational Research Findings

| Domain / Source ID | Bibliographic Anchor & Verification State | Educational Scope & Boundary Established for A1 |
|---|---|---|
| **Active Retrieval Pedagogy** (`source-roediger-butler-2011`) | Roediger & Butler (2011), *The critical role of retrieval practice in long-term retention*, *Trends in Cognitive Sciences*, 15(1): 20–27. Register flag: `metadata_tension`. | Supports why low-stakes recall (`constructed_recall`, spaced review, discrimination before re-reading) beats passive rereading fluency illusions in nursing study routines. Strictly excluded from clinical decision-making or clinical competence claims; pedagogical justification only. |
| **Tunisian Occupational AES Governance & Prevention** (`source-guide-national-aes-2025`) | *Guide National de Prise en Charge des AES*, Tunisie 2025 (verified `.txt` on disk: `pp. 13, 21–22 §§8 & 8.4, p. 24`). | **M1-04 boundary:** Limits non-clinical teaching strictly to factual circumstance capture (date, time, ward/act context, source-status availability if known without medical interpretation) and the separation between incident notification, clinical evaluation/follow-up, and epidemiology/CAPA surveillance (`pp. 13, 24`).<br>**M5-01 boundary:** Grounds the multi-actor collective prevention framework (`pp. 21–22 §§8 & 8.4`): administrators, ward supervisors, physicians, nurses, cleaning/support staff, continuing training, act/workflow reorganization, and safety-engineered material selection—explicitly excluding individual antiseptic/PEP or scoop-technique prescriptions. |
| **Tunisian Personal Data Protection** (`source-tunisia-privacy-law-2004-63`) | *Loi organique n° 2004-63 du 27 juillet 2004 relative à la protection des données à caractère personnel*, **Article 23** (INS official PDF verified on disk, `70,303` bytes). | Supports necessity/proportionality minimization in **M1-04**: learners should record factual work circumstances rather than patient names, source serology gossip, or colleague blame in non-clinical workflow logs. Explicitly flagged for qualified Tunisian legal/institutional DPO validation before publication; does **not** constitute legal advice or statutory reporting decree coverage. |
| **Tunisian Secondary Nursing AES Context (`unlinked_reserve`)** | `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022`, `source-manuel-pci-tunisie-2022`. | Verified as **declared unlinked reserve sources** in `modules.ts`. Referenced in audit planning for workplace realism only; **never** converted into normative clinical protocols or unreviewed institutional rules. |
| **WHO / CDC Hygiene & PPE References** | `source-who-handrub-poster-2009`, `source-cdc-ppe-sequence` *(undated)*, `source-who-post-exposure-prophylaxis-2024`, `source-dssb-arv-2022`. | Grounding supplementary animations/hotspots (`P16-B`, `P16-C`, `P16-D`, `P25`) and `M1/M2` boundaries. All remain `under_clinical_review` due to upstream `C-1`, `CR-Q02`, `G-1/CR-10`, and `PEAU-SAINE-LESEE` clinical blockers. |
| **Post-Exposure Discontinuation Literature** (`source-baraketi-2026`) | Baraketi et al. (2026), *AJIC*, DOI/PMID mismatch (`PMID 42962767` / `10.1016/j.ajic.2026.10.021`). | Explicitly quarantined under **`BARAKETI-DOI-CONFLICT`** until full-text bibliographic resolution; blocks `M4-01` and `M4-04` approval. |

---

## 5. Confirmed Defects, Root-Cause Analysis & Workstream Corrections (A–D)

### 5.1 Workstream A — Lifecycle Integrity & Published-Only Loader Verification

- **Confirmed Defect:** Historical reports suggested one supplementary lesson was published; live inspection of [modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) showed `lesson-active-retrieval` was already demoted to `'under_clinical_review'`, **but 6 child entities** remained `'published'` (`objective-active-retrieval`, `activity-active-retrieval`, and 4 sections: `lesson-active-retrieval-objective`, `lesson-active-retrieval-explanation`, `lesson-active-retrieval-example`, `lesson-active-retrieval-source`), with matching `'published'` metadata inside [readiness.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts) and no parent-lifecycle rejection inside [validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts). As a secondary defect in `validation.ts`, `moduleIds` at line 879 triggered an unused-variable warning once refactored.
- **Root Cause:** B13 demoted `lesson-active-retrieval` at the lesson level without cascading lifecycle demotion to its children or adding structural parent-status validation in `validateAcademyContent()`. Moreover, existing Jest tests mutated/cloned only `lesson.status = 'published'` and assumed the children were already `'published'`.
- **Implementation Decision & Corrections:**
  1. Conservatively demoted all `6` orphaned children (`lesson-active-retrieval-objective`, `-explanation`, `-example`, `-source`, `activity-active-retrieval`, `objective-active-retrieval`) from `'published'` to `'under_clinical_review'` in [modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) *(preserving valid draft content rather than withdrawing or deleting)*.
  2. Synchronized `objective-active-retrieval` and `activity-active-retrieval` `lifecycleStatus` to `'under_clinical_review'` in [readiness.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts).
  3. Hardened `validateAcademyContent()` in [validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts) to reject: `'published'` sections inside non-`'published'` parent lessons; `'published'` objectives whose parent module or lesson is not `'published'`; and `'published'` activities linked to non-`'published'` lessons. Removed unused `moduleIds` variable.
  4. Updated published-simulation clones in `academy-content.test.ts`, `b13-infrastructure.test.ts`, `readiness-audit.test.ts`, `practice-mode.test.ts`, `favorites.test.tsx`, `ae1-journey-continuity.test.tsx`, `academy-screens.test.tsx`, `ae3-progress-truth.test.tsx`, and `ae3-references-centre.test.tsx`, and added a dedicated regression test in [b13-infrastructure.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/b13-infrastructure.test.ts) confirming `validateAcademyContent()` rejects published children under unpublished parents.
  5. Verified `loadBundledAcademy()` returns zero records across all collections (`modules: 0`, `lessons: 0`, `activities: 0`, `objectives: 0`, `glossaryTerms: 0`, `educationalAnimations: 0`, `sourceReferences: 0`, `supplementaryLessonIds: 0`).

### 5.2 Workstream B — Readiness & Evidence Register Reconciliation

- **Confirmed Defects:** `readiness.ts` misclassified `M1-04` and `M5-01` as `'clinical_sensitive'` (`clinicalReviewStatus: 'pending'`) and mapped `M1-02`, `M2-02`, `M2-04`, `M5-01`, `M5-02`, and `M5-03` to inaccurate or missing `claimMappingIds` (e.g., `M5-01` carrying a generic `CR-Q07` clinical blocker instead of `claim-system-level-prevention`; `M2-02`/`M2-04` misaligned relative to [modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts)). `validateAcademyReadinessRegisters()` did not cross-verify `evidenceSourceIds`, `claimMappingIds`, `clinicalSensitivity` consistency, or complete Track A educational coverage.
- **Root Cause:** Readiness tables in B14 were hand-maintained independently of A31/A33 claim mappings and actual `modules.ts` metadata.
- **Implementation Decision & Corrections ([readiness.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts)):**
  1. Extended `CoreSlotReadinessRecord['clinicalReviewStatus']` union with `'not_required_non_clinical'` without lowering review gates on clinical slots.
  2. Reclassified **`M1-04` (`lesson-aes-exposure-and-reporting`)** to `clinicalSensitivity: 'non_clinical'`, `claimMappingIds: ['claim-aes-factual-reporting']`, `clinicalReviewStatus: 'not_required_non_clinical'`, while **preserving** `blockerIds: ['CR-Q07']` because Tunisian institutional terminology (`التصريح` / `البلاغ`) remains unresolved and requires legal/bilingual review before publication.
  3. Reclassified **`M5-01` (`lesson-prevention-system-safety`)** to `clinicalSensitivity: 'non_clinical'`, `claimMappingIds: ['claim-system-level-prevention']`, `clinicalReviewStatus: 'not_required_non_clinical'`, `blockerIds: []` (now solely subject to editorial, nursing-educational, and FR/AR bilingual gates).
  4. Corrected 5 clinical claim mappings without altering clinical status or blockers: `M1-02 → claim-aes-routes`, `M2-02 → claim-skin-percutaneous-wash`, `M2-04 → claim-prohibited-gestures`, `M5-02 → claim-standard-precautions`, `M5-03 → claim-sharps-workspace`.
  5. Preserved all **`3` `M1-01..03` `m1BoundaryMismatches`** (`lesson-aes-definition`, `lesson-aes-routes-categories`, `lesson-aes-fluids-and-risk`—as `activity-aes-definition` and `activity-aes-fluids` lack `feedbackSpec.clinicalBoundary`). Never concealed real mismatches.
  6. Strengthened `validateAcademyReadinessRegisters(pack)` to validate `evidenceSourceIds`, `claimMappingIds`, `clinicalSensitivity` alignment across claims/packages, `clinicalReviewStatus`, and educational register completeness; added regression test coverage in [readiness-audit.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts).

### 5.3 Workstream C — Revision Recommendation Integrity

- **Confirmed Defect:** In [AcademyRevisionScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyRevisionScreen.tsx), `upcomingRecommendations` mapped over session recommendations without enforcing published-lesson/published-objective visibility, risking exposure of raw internal `objectiveId` labels or navigation into unpublished targets, and navigated to `AcademyLessonReader` **without** passing `{ revision: true, objectiveId }` — breaking back-to-revision continuity and deterministic objective identification on early revision.
- **Root Cause:** `dueRecommendations` filtered partially against visible objectives, whereas `upcomingRecommendations` rendered directly from raw session tracker recommendations and reused generic lesson params.
- **Implementation Decision & Corrections ([AcademyRevisionScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyRevisionScreen.tsx)):**
  1. Introduced `resolveRevisionTarget(objectiveId)` backed by `getPublishedEligibleAcademyLessons(pack)` + strict `objective.status === 'published'` + `localizedAcademyText` guard.
  2. Applied `resolveRevisionTarget()` uniformly to both `dueRecommendations` and `upcomingRecommendations`, filtering out any recommendation referencing unpublished lessons/objectives or raw IDs.
  3. Updated `upcomingRecommendations` press handler to pass `{ moduleId: objective.moduleId, lessonId: lesson.id, preview: previewMode, revision: true, objectiveId: upcoming.objectiveId }`, matching `dueRecommendations` while leaving `learner-progress.ts`, `learning-engine.ts`, and `learning-orchestrator.ts` session-only deterministic spacing untouched (zero XP, streak, lock, or SQLite side effects).
  4. Added regression tests in [ae3-progress-truth.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/ae3-progress-truth.test.tsx) proving back-to-revision CTA continuity, preserved `revisionDueAt` scheduling timestamp, and non-exposure of unpublished `objective-aes-definition`.

### 5.4 Workstream D — Localization Cleanup & Terminology Protection

- **Audit Results in [src/localization/index.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts):**
  1. **`academy.search.prompt`:** Retained retired `"missions"` / `"المهام"` references from removed A2 mission architecture. **Fixed** across all three locales:
     - `fr`: `'Recherchez dans les modules, leçons, termes et références publiés.'`
     - `en`: `'Search published modules, lessons, terms, and references.'`
     - `ar`: `'ابحث في الوحدات والدروس والمصطلحات والمراجع المنشورة.'`
  2. **`nurse.urgent.doNotSqueeze`:** EN wording lagged behind FR wording. **Fixed** EN to `'Warning: do not squeeze or make the wound bleed.'`, preserving FR (`'Attention : ne pas faire saigner la plaie.'`) and leaving AR unchanged pending clinical bilingual review.
  3. **`glossary.term1..14.*` Help Centre Keys:** Audited references across B05, Phase 2D1, and Help Centre UI suites — keys remain actively asserted by existing Help Centre and localization tests. **Preserved intentionally** rather than deleting while active contracts depend on them; Academy's `28` `glossaryTerms` remain strictly independent inside `modules.ts`.
  4. **Disputed & Unresolved Copy Preserved:** Kept `CR-Q07` (`التصريح` vs `البلاغ`, `canonicalForm: null` in `terminology.ts`) and M2 Arabic defect `'هذه المتابعة'` (`M2-AR-SEMANTIC`) untouched pending qualified human clinical/bilingual adjudication.
  5. Updated assertions in [b05-localization-integrity.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/__tests__/b05-localization-integrity.test.ts) confirming key parity across FR/EN/AR.

---

## 6. Educational Production & Capabilities Analysis (Workstreams E & F)

All educational enhancements in A1 preserve `'draft'` status and never self-promote or bypass 4-gate review. Prior SHA-256 freeze expectations (`A33` / `A40` v1.3.1 review package digests) are explicitly invalidated in [readiness.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts) because content versions advanced.

### 6.1 Workstream E — Supplementary Lesson Upgrade: `lesson-active-retrieval-v1-3` (`1.3.1 → 1.3.2`)

- **Purpose & Framing Fix:** Shifted away from abstract textbook cognitive science toward a realistic Tunisian nursing duty-room and ward-orientation study routine (`non_clinical`, `supplementary`, `7 min`, **`draft`**), highlighting why rereading a protocol sheet creates fluency illusions compared with self-testing before checking notes.
- **Structural Sequence (`7` sections):**
  1. `reflection_prompt`: Duty-room fluency-illusion hook asking how often passive protocol re-reading feels fluent yet fades during shift recall.
  2. `learning_objective`: Clear behavioral objective grounded in workplace retention (`objective-active-retrieval-v1-3`).
  3. `explanatory_text`: Plain-language nursing-grounded explanation of effortful recall vs passive recognition.
  4. `image`: Visual learning cycle (`bundled://educational/active-retrieval-cycle`).
  5. `comparison`: Side-by-side table contrasting passive rereading/highlighting vs active self-testing + delayed spacing.
  6. `explanatory_text`: Short end-of-shift / study-session implementation habits (without clinical prescribing).
  7. `reference_card`: Traceable to `source-roediger-butler-2011` with `metadata_tension` boundary explicit.
- **Multi-Format Activities (`3` activities, each now carrying contextual `hint` + structured `feedbackSpec`):**
  1. `activity-active-retrieval-discrimination-v1-3` (`mcq`, 4 options): Discriminates true active recall from passive rereading under ward-study constraints.
  2. `activity-active-retrieval-application-v1-3` (`scenario_branch`): Ward-orientation study-planning decision with explanatory branch consequences.
  3. `activity-active-retrieval-constructed-recall-v1-3` (`constructed_recall`, **unrecorded / zero telemetry / no AI grading**): Prompts the nurse to articulate a personal spaced-recall check plan and compare against a structured rubric.
- **Registry Integration:** Added `claim-active-retrieval-v1-3` (`claimSourceMappings`) and matching pending `lessonReviewPackages` record in `modules.ts`; updated A40 freeze invalidation notice in `readiness.ts`; updated tests in [academy-content.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/academy-content.test.ts) and [b14-b15-readiness-renderers.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/b14-b15-readiness-renderers.test.ts). Note: `isRenderableActivity(draftActivity, 'fr')` intentionally returns `false` until promoted `'published'` (verified across FR/AR/EN when simulated as `'published'`).

### 6.2 Workstream F — First Core Lesson Production: `M1-04` & `M5-01` (`v1.1.0`, `'draft'`)

Both lessons verified Track A `non_clinical` eligibility cleanly under Workstream B before authoring. Clinical exposure management, antiseptic selection, PEP windows, and statutory decrees outside factual traceability were strictly excluded.

#### A. Core Slot `M1-04` — `lesson-aes-exposure-and-reporting` (`v1.1.0`, `draft`, `7 min`)

- **Educational Purpose & Gap Closed:** Replaces vague confusion between administrative exposure logging, confidential medical care, and hospital surveillance with concrete situational mastery: what factual circumstances belong in an institutional AES log, what personal/clinical judgements to keep out (Tunisian Law 2004-63 Art. 23 minimization), and how the three institutional registers interact without blame.
- **Coherent `10`-Section Architecture:** `reflection_prompt` (opening curiosity hook after an unexpected shift exposure) → `learning_objective` → `explanatory_text` (Guide National AES 2025 pp. 13, 24 factual circumstances) → `image` (`bundled://educational-diagram`, illustrating the 3 separate registers) → `explanatory_text` (data minimization & confidentiality separation) → `comparison` (3-row comparison across Incident Notification vs Occupational-Medicine File vs Epidemiological Surveillance/CAPA) → `fictional_scenario` (`09:20` IV cannula withdrawal vignette in a medical ward) → `key_concept` (Art. 23 proportionality & non-self-diagnostic facts boundary) → `reference_card` (`source-guide-national-aes-2025`, `source-tunisia-privacy-law-2004-63`) → `summary`.
- **4 Multi-Format Activities (`hint` + 5-field `feedbackSpec` on all 4):**
  1. `activity-aes-factual-reporting` (`mcq`, 4 options): Distinguishes objective work-circumstance entries from PII/blame/clinical interpretation.
  2. `activity-aes-reporting-register-matching` (`matching`, `right_reuse_allowed`): Maps workplace items to the 3 institutional registers *(first live core `matching` usage)*.
  3. `activity-aes-reporting-filing-boundary` (`mcq`, 4 options): Clarifies reporting boundary vs clinical urgency and privacy safeguards.
  4. `activity-aes-reporting-constructed-recall` (`constructed_recall`, unrecorded): Prompts learners to rewrite a noisy, PII-heavy, blame-laden note into a factual circumstance log and compare with key elements.
- **Publication Gate Caution:** Retained `CR-Q07` (`التصريح` vs `البلاغ`) and Tunisian legal Art. 23 verification flags in `blockerIds` / review questions; requires FR/AR bilingual harmonization, editorial check, and legal/DPO alignment before promotion.

#### B. Core Slot `M5-01` — `lesson-prevention-system-safety` (`v1.1.0`, `draft`, `7 min`)

- **Educational Purpose & Gap Closed:** Shifts AES prevention away from individual blame ("be more careful") to the multi-actor organizational safety architecture established in Tunisian Guide National AES 2025 (`pp. 21–22 §§8 & 8.4`), linking nurse gestures with institutional procurement, scheduling, physician/supervisor roles, cleaning/waste support, and continuing education.
- **Coherent `8`-Section Architecture:** `reflection_prompt` (ward-huddle hook on recurring sharps/care-cart incidents) → `learning_objective` → `image` (`bundled://educational-diagram`, collective safety layers) → `explanatory_text` (Guide pp. 21–22 §§8 & 8.4 six-actor collective prevention system, continuing training, act & equipment conditions) → `comparison` (Individual Vigilance Myth vs Shared System Prevention Model) → `fictional_scenario` (multi-actor ward huddle reviewing recurring overflow/workflow friction without blaming individuals) → `warning` (explicit boundary excluding individual clinical first-aid or PEP recommendations and noting Tunisian institutional variance until human review) → `reference_card` (`source-guide-national-aes-2025`).
- **4 Multi-Format Activities (`hint` + 5-field `feedbackSpec` on all 4):**
  1. `activity-prevention-system-safety` (`mcq`, 4 options): Core multi-actor prevention principle vs individualized blame.
  2. `activity-prevention-role-collaboration-matching` (`matching`, 1-to-1): Aligns prevention responsibilities across administrators, supervisors/physicians, nurses, and cleaning/support teams.
  3. `activity-prevention-system-safety-application` (`mcq`, 4 options): Applied workplace act/equipment bottleneck diagnosis.
  4. `activity-prevention-system-safety-scenario` (`scenario_branch`, `fictionalCase: true`): Collective team huddle branching exercise demonstrating system redesign reasoning.

### 6.3 Verified Renderer & Visual Capability Gaps (Documented, Not Over-Built)

Per Workstream F §11, no speculative new renderers were rushed into production; however, two genuine pedagogical capability gaps were identified and precisely specified for a future engineering batch:

1. **Missing Interactive Renderer — `span_audit_cloze`:** `activities.ts` currently supports `'mcq' | 'true_false' | 'multi_select' | 'ordering' | 'matching' | 'constructed_recall' | 'scenario_branch' | 'image_hotspot'`. Teaching learners to *spot and redact* inappropriate patient identifiers, gossip, or clinical conjectures inside a realistic AES draft note (`M1-04`, plus future `M3`/`M5` chart-audit exercises) is materially better served by inline token/span tapping (`span_audit_cloze`) than multi-choice approximations. In A1, `M1-04` bridges this cleanly via `constructed_recall` + `matching`; future Batch A2+ should build `span_audit_cloze` once Arabic RTL inline word-boundary tokenization is specified.
2. **Generic Shared Static Visual (`bundled://educational-diagram`):** `visual-assets.ts` only registers generic `bundled://educational-diagram`, `bundled://educational/active-retrieval-cycle`, `bundled://ppe-components`, `bundled://sharps-container`, `bundled://exposure-routes`, `bundled://hand-hygiene`, and 3 P25 `image-hotspot` variants. Both `M1-04` and `M5-01` currently reuse the generic 3-step `bundled://educational-diagram` vector card. Bespoke offline SVG diagrams (3-Register Institutional Flow for `M1-04`; Multi-Actor Safety Onion/Layers for `M5-01`) remain needed alongside animated video production (`P15`/`P16`).

---

## 7. Workstream G — Complete 19-Slot Curriculum Production Sequence & Partitioning

Per prompt §12, all **19 core slots** are audited individually below and strictly partitioned into:
- **Group A — Independent Track (No Clinical Blocker Blocking Production / Tooling):** Ready for editorial/bilingual review or engineering tooling without waiting on clinical consensus.
- **Group B — Draftable With Available Evidence (Awaits Clinical, Educational & Bilingual Approval):** Safe to research, expand pedagogically, and add FR/AR drafts using verified repository sources, **strictly labeled `'draft'` / `'under_clinical_review'` and NEVER presented as clinically approved**.
- **Group C — Blocked Until Unresolved External Clinical / Legal / Bibliographic Decision Is Obtained:** Cannot finalize clinical thresholds, dosing/timing rules, disputed terminology, or placeholder lessons until SANAD owner / medical committee / DPO decisions arrive.

### 7.1 Complete 19-Core-Slot Inventory & Readiness Matrix

| Slot | Module (`Pillar`) | Lesson ID (`Live State`) | Clinical Sensitivity | Blocker IDs | Workstream G Partition | Current Activities / Gaps / Next Completion Requirement |
|---|---|---|---|---|---|---|
| **M1-01** | `module-understand-aes` | `lesson-aes-definition` (`under_clinical_review`) | `clinical_sensitive` | `PEAU-SAINE-LESEE` | **Group B** (authorship) + **Group C** (`PEAU-SAINE-LESEE` sign-off) | 1 MCQ (`activity-aes-definition` missing `feedbackSpec.clinicalBoundary`, `m1BoundaryMismatches`). Complete `feedbackSpec`, add practical workplace triage scenarios + micro-lesion distinction sign-off; 4-gate review. |
| **M1-02** | `module-understand-aes` | `lesson-aes-routes-categories` (`under_clinical_review`) | `clinical_sensitive` | `PEAU-SAINE-LESEE`, `CR-Q07` | **Group B** (authorship) + **Group C** (blockers) | 1 `true_false` (`activity-aes-routes`). Expand beyond 1 T/F with route-classification `matching` / visual (`bundled://exposure-routes`), resolve `PEAU-SAINE-LESEE` & `CR-Q07`; 4-gate review. |
| **M1-03** | `module-understand-aes` | `lesson-aes-fluids-and-risk` (`under_clinical_review`) | `clinical_sensitive` | `PEAU-SAINE-LESEE` | **Group B** (authorship) + **Group C** (`PEAU-SAINE-LESEE`) | 1 MCQ (`activity-aes-fluids` missing `feedbackSpec.clinicalBoundary`, `m1BoundaryMismatches`). Add fluid risk classification table & high-vs-low risk activity; fix `feedbackSpec.clinicalBoundary`; 4-gate review. |
| **M1-04** | `module-understand-aes` | `lesson-aes-exposure-and-reporting` (`draft`, **`v1.1.0` A1**) | **`non_clinical`** *(A1 Track A)* | `CR-Q07` *(terminology only)* | **Group A** (upgraded in A1; awaits FR/AR + Art. 23 legal check) | **Upgraded in A1:** `10` sections, `4` activities (`2 mcq`, `1 matching`, `1 constructed_recall`), `7` min. Needs custom 3-register SVG, optional `span_audit_cloze`, Tunisian `التصريح`/`البلاغ` (`CR-Q07`) & Art. 23 legal/editorial/bilingual review. |
| **M2-01** | `module-react-immediately` | `lesson-immediate-response-boundary` (`under_clinical_review`) | `clinical_sensitive` | `M2-AR-SEMANTIC`, `C-1` | **Group B** (pedagogical expansion) + **Group C** (`M2-AR-SEMANTIC`, `C-1`) | 1 `true_false`. Preserve M2 semantic defect (`"هذه المتابعة"`) untouched until qualified AR clinical reviewer fixes it; align with `C-1`; add `ordering`/`scenario_branch` reflex exercise; 4-gate review. |
| **M2-02** | `module-react-immediately` | `module-react-immediately-lesson-02` (`draft`) | `clinical_sensitive` | `C-1`, `CR-Q02` | **Group C** (deeply clinical first-aid) | 1 `mcq` (`activity-skin-percutaneous-wash`). Depends on `C-1` (antiseptic agent/concentration & sequence) and `CR-Q02`; resolve P25 `activity-p25-exposure-wash` overlap with P16-D; add step `ordering` + bespoke wash animation/visual. |
| **M2-03** | `module-react-immediately` | *Placeholder (`module-react-immediately-lesson-03` = null)* | `clinical_sensitive` | `CR-Q02`, `C-1` | **Group C** (blocked placeholder) | **Unauthored.** Mucosal & ocular exposure rinsing lesson. Blocked until `CR-Q02` (5 vs 10 vs 15 min rinse discrepancy & AR `شطف`/`غسل`) and `C-1` antiseptic contraindications are adjudicated by clinical committee. |
| **M2-04** | `module-react-immediately` | `module-react-immediately-lesson-04` (`draft`) | `clinical_sensitive` | `C-1` | **Group B** (draft expansion) + **Group C** (`C-1`) | 1 `multi_select` (`activity-prohibited-gestures`). Fix EN/AR clinical consistency (aligned with A1 EN `nurse.urgent.doNotSqueeze` work), explain *why* squeezing/bleaching/bleeding harms tissue, add scenario judgment; await `C-1` & 4-gate review. |
| **M3-01** | `module-consult-promptly` | `lesson-professional-consultation-boundary` (`under_clinical_review`) | `clinical_sensitive` | `H-1`, `TN-OCC-ROLE-TERMINOLOGY` | **Group B** (pedagogical expansion) + **Group C** (blockers) | 1 `true_false`. Clarifies urgent medical consultation vs administrative steps; blocked on `H-1` (<4 h vs 48 h messaging framing) & `TN-OCC-ROLE-TERMINOLOGY` (nurse vs referring/occupational physician roles). |
| **M3-02** | `module-consult-promptly` | *Placeholder (`module-consult-promptly-lesson-02` = null)* | `clinical_sensitive` | `H-1`, `CR-Q07` | **Group C** (blocked placeholder) | **Unauthored.** Early PEP/consultation urgency window (`<4 h` ideal / `<=48 h` limit). Requires signed-off `H-1` clinical guidance + `CR-Q07` Arabic statutory phrasing before authoring for review. |
| **M3-03** | `module-consult-promptly` | *Placeholder (`module-consult-promptly-lesson-03` = null)* | `clinical_sensitive` | `TN-OCC-ROLE-TERMINOLOGY`, `H-1` | **Group C** (blocked placeholder) | **Unauthored.** Triage/referral roles (occupational health vs emergency physician vs referring physician) and source-patient assessment authority. Blocked on Tunisian institutional role clarification. |
| **M3-04** | `module-consult-promptly` | *Placeholder (`module-consult-promptly-lesson-04` = null)* | `clinical_sensitive` | `CR-Q07`, `H-1` | **Group C** (blocked placeholder) | **Unauthored.** Initial J0 consultation preparation, baseline documentation & practical logistics. Blocked on `H-1` & `CR-Q07`. |
| **M4-01** | `module-understand-followup` | `lesson-professional-follow-up-boundary` (`under_clinical_review`) | `clinical_sensitive` | `BARAKETI-DOI-CONFLICT`, `G-1 / CR-10 & G-2` | **Group B** (pedagogical draft) + **Group C** (blockers) | 1 `true_false`. Explains SANAD milestone tracking vs medical follow-up authority. Quarantined by `BARAKETI-DOI-CONFLICT` and `G-1 / CR-10 & G-2`. |
| **M4-02** | `module-understand-followup` | *Placeholder (`module-understand-followup-lesson-02` = null)* | `clinical_sensitive` | `G-1 / CR-10 & G-2` | **Group C** (blocked placeholder) | **Unauthored.** Serological follow-up schedule (M1/M3/M4 vs S6/S12/M6 discrepancy between Guide 2025 / DSSB 2020–2022 / international guidelines). Hard-blocked on clinical decision. |
| **M4-03** | `module-understand-followup` | *Placeholder (`module-understand-followup-lesson-03` = null)* | `clinical_sensitive` | `G-1 / CR-10 & G-2` | **Group C** (blocked placeholder) | **Unauthored.** HBV vaccination, anti-HBs titer interpretation (`>10 UI/L` threshold), and HBV monitoring (`G-2`). Hard-blocked until clinical protocol adjudication. |
| **M4-04** | `module-understand-followup` | *Placeholder (`module-understand-followup-lesson-04` = null)* | `clinical_sensitive` | `BARAKETI-DOI-CONFLICT`, `G-1 / CR-10 & G-2` | **Group C** (blocked placeholder) | **Unauthored.** Preventing follow-up discontinuation / adherence barriers in Tunisian nurses. Blocked on resolving `source-baraketi-2026` DOI/full text & follow-up schedule harmonization. |
| **M5-01** | `module-prevent-aes` | `lesson-prevention-system-safety` (`draft`, **`v1.1.0` A1**) | **`non_clinical`** *(A1 Track A)* | **`[]` *(Cleared in A1)*** | **Group A** (upgraded in A1; zero blockers; ready for 3 non-clinical gates) | **Upgraded in A1:** `8` sections, `4` activities (`2 mcq`, `1 matching`, `1 scenario_branch`), `7` min. Needs custom multi-actor SVG diagram + editorial, nursing-educational & FR/AR bilingual approval (still cannot appear in runtime until `module-prevent-aes` or independent publishing container is resolved). |
| **M5-02** | `module-prevent-aes` | `lesson-prevention-standard-precautions` (`draft`) | `clinical_sensitive` | `CR-Q07` | **Group B** (authorship) + **Group C** (`CR-Q07` + PPE alignment) | 1 MCQ (`3` options, missing `hint`). Needs curiosity hook, explicit `ordering` or `scenario_branch` PPE doffing/hand-hygiene application, P16-B/P16-C animation alignment + P25 `activity-p25-hand-rub-palm` / `ppe-cuff` attachment decision, `source-cdc-ppe-sequence` dating, FR/AR & clinical review. |
| **M5-03** | `module-prevent-aes` | `lesson-prevention-sharps-workspace` (`draft`) | `clinical_sensitive` | `CR-21 / CR-Q08` | **Group B** (pedagogical expansion) + **Group C** (`CR-21 / CR-Q08`) | 1 MCQ (`3` options, missing `hint`). Must explicitly teach Tunisian/WHO **absolute non-recapping** rule vs rare one-handed scoop exception adjudication (`CR-21 / CR-Q08`), add `bundled://sharps-container` hotspot/ordering exercise + ward point-of-care setup scenario. |

### 7.2 Cross-Cutting Assets & Supplementary Backlog Partition

- **Animated Educational Videos (`P15` / `P16-B`, `P16-C`, `P16-D`, `3` manifests in `modules.ts`):** All `3` remain `'under_clinical_review'` with every scene review status `'pending'` (`6` hand-rub scenes, `10` CDC PPE scenes, `P16-D` immediate exposure scenes). Static vector placeholders **cannot** satisfy `P15` animated video specifications. Full asset production requires: finalized clinical scripts → character/ward-uniform cultural localization → FR + AR dual narration/subtitles → lightweight offline bundled MP4/Lottie runtime packaging & licensing/provenance ledger → synchronized review against P25 orphaned `image_hotspot` activities.
- **Clinical Glossary (`28` live terms + `17` `MISSING_CLINICAL_GLOSSARY_SLOTS` + `10` `META_GLOSSARY_TERM_DISPOSITIONS`):**
  - `10` meta-UI terms (`term-lesson`, `term-quiz`, `term-scenario`, `term-feedback`, `term-glossary`, `term-academy`, `term-module`, `term-alias`, etc.) flagged `withdrawal_candidate` for owner disposition (`Group A` governance decision).
  - `17` clinical glossary slots (e.g., `term-pep`, `term-arv`, `term-vih`, `term-vhb`, `term-anti-hbs`, `term-occupational-physician`, `term-damaged-skin`, `term-mucosal-ocular-rinsing`, `term-antiseptic`) remain **Group C** blocked on clinical/AR harmonization (`CR-Q07`, `C-1`, `CR-Q02`, `PEAU-SAINE-LESEE`).

---

## 8. Updated Consolidated Execution Roadmap & Recommended Batch A2

This consolidated roadmap supersedes the pre-A1 baseline state in [SANAD_Academy_Master_Completion_Roadmap.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Master_Completion_Roadmap.md) while keeping that historical document intact.

| Phase | Scope & Focus | Key Actions | Explicit Completion Condition |
|---|---|---|---|
| **Phase R0 (DONE in A1)** | Foundation Integrity, Lifecycle Repair, Revision Safety, Localization & Track A Start | 6 orphaned `'published'` children demoted; parent-child lifecycle checks enforced; `readiness.ts` Track A + claim mappings fixed; `AcademyRevisionScreen.tsx` fixed; `academy.search.prompt` & EN `doNotSqueeze` fixed; `A40 v1.3.2`, `M1-04 v1.1.0`, `M5-01 v1.1.0` produced. | **COMPLETE in A1.** All `117/117` (`1778/1778`) Jest suites, `tsc --noEmit`, and `eslint` pass after final edit (`exit 0`). |
| **Phase R1 (Recommended Batch A2)** | **Educational Authoring Wave 1 (Track B Safe Drafts) + Track A Engineering & Artwork** | 1. Author `span_audit_cloze` activity renderer + bilingual unit tests (enabling interactive note redaction for `M1-04` and future chart exercises).<br>2. Commission/create domain-bespoke offline SVGs for `M1-04` (3-Register Flow), `M5-01` (Multi-Actor Safety Layers), and `M1-01..03` exposure routes.<br>3. Upgrade existing authored drafts **`M1-01`, `M1-02`, `M1-03`** (`m1BoundaryMismatches` `feedbackSpec.clinicalBoundary` repairs + multi-format activities + curiosity hooks), **`M2-04`**, **`M5-02`**, and **`M5-03`** strictly as `'draft'` using verified sources.<br>4. Owner triage of `10` meta-glossary `withdrawal_candidate` items and archival retrieval drafts (`v1-0/1/2`). | All authored Group B lessons upgraded to multi-activity, hint- & `feedbackSpec`-complete drafts with verified source traces and explicit unresolved blocker flags; `span_audit_cloze` renderer + RTL tests pass `tsc`/Jest; custom SVG assets load offline cleanly; zero self-promoted `'published'` states. |
| **Phase R2** | **Clinical, Legal & Bilingual Adjudication Gate (External Decisions)** | Obtain written signed dispositions from SANAD clinical advisor(s), Tunisian bilingual nursing educator(s), and institutional privacy/DPO advisor covering all `10` `CLINICAL_BLOCKED_ITEMS_REGISTER` items (`CR-Q07`, `C-1`, `CR-Q02`, `CR-21/Q08`, `G-1/CR-10/G-2`, `H-1`, `M2-AR-SEMANTIC`, `PEAU-SAINE-LESEE`, `TN-OCC-ROLE-TERMINOLOGY`, `BARAKETI-DOI-CONFLICT`) plus `CR-Q07` / Art. 23 sign-off for `M1-04` and decision on independent publishing visibility for Track A lessons (`M5-01`, `M1-04`, `A40 v1.3.2`). | Signed decision ledger maps every blocker ID to an explicit canonical FR/AR wording and clinical/legal parameter, updating `terminology.ts`, `modules.ts`, and `readiness.ts` blocker arrays without remaining `pending` ambiguities on targeted slots. |
| **Phase R3** | **Clinical Placeholders & Core Curriculum Completion (`7` Remaining Slots)** | Author **`M2-02` (upgrade)**, **`M2-03`** (mucosal/ocular rinse), **`M3-01` (upgrade)**, **`M3-02`**, **`M3-03`**, **`M3-04`**, **`M4-01` (upgrade)**, **`M4-02`**, **`M4-03`**, **`M4-04`** strictly from R2-approved protocols; resolve P25 `3` orphaned `image_hotspot` placements (`hand-rub-palm`, `ppe-cuff`, `exposure-wash`) and complete all `17` missing clinical glossary terms. | All `19/19` core slots + `28+` final clinical glossary terms hold full multi-section, multi-activity, FR/AR-paired manuscripts with `validateAcademyContent()` and `validateAcademyReadinessRegisters()` zero-error pass. |
| **Phase R4** | **Animated Educational Video Production (`P15`/`P16`)** | Finalize clinical storyboards, Tunisian healthcare-worker character art, FR & AR voiceover/subtitles, licensing/provenance ledger, and offline lightweight media bundles for `P16-B`, `P16-C`, `P16-D`, plus core visual aids where video replaces static substitutes. | Every `EducationalAnimation` scene holds verified clinical, bilingual, technical, and educational approvals, offline playback works without network access, and asset size budgets stay within Android APK thresholds. |
| **Phase R5** | **4-Gate Review Packages & Selective Publication Promotion** | Populate named reviewer sign-offs (`technical`, `bilingual_linguistic`, `editorial`, `nursing_educational`, plus `clinical` where `clinical_sensitive`) in `lessonReviewPackages`, advance approved items `draft → under_clinical_review → approved → published` module-by-module (or Track A independent release once parent module gating is satisfied), verify zero unpublished leaks in `loadBundledAcademy()`, `search`, and `revision`. | `validateAcademyContent()` approves every target published module, `loadBundledAcademy()` populates live Academy screens cleanly, and published FR/AR terminology parity + RTL tests pass 100%. |
| **Phase R6** | **Offline Android APK Build, Emulator/Device & Field Acceptance** | Run Gradle Android release/debug build, install APK onto physical/emulated Android device, execute **Airplane Mode cold-start** verification across all 5 pillars, verify Arabic RTL layout, custom SVG/animation rendering, back/forward navigation history cleanup, background/resume state clearing, zero SQLite/PII contamination, and PFE nursing evaluation protocol readiness. | Documented Android runtime screenshots/logs pass every item on the Academy offline acceptance checklist with zero P0/P1 defects. |

### 8.1 Dependencies & Unresolved Owner Decisions Register

| ID | Category | Blocking Question / Owner Decision Required | Affected Entities |
|---|---|---|---|
| **CR-Q07** | Clinical / Legal / Bilingual | Canonical Tunisian institutional terms (`التصريح` vs `البلاغ`, `طب الشغل` vs `طب العمل`, employer/occupational health naming). | `M1-02`, `M1-04`, `M3-02`, `M3-04`, `M5-02`, `term-occupational-physician`, localization |
| **C-1** | Clinical Protocol | Exact antiseptic agent(s), concentration (e.g., Dakin / sodium hypochlorite / chlorhexidine / povidone-iodine nuances), and puncture vs damaged-skin wash steps. | `M2-01`, `M2-02`, `M2-03`, `M2-04`, `P16-D`, `activity-p25-exposure-wash`, `term-antiseptic` |
| **CR-Q02** | Clinical Protocol | Mucosal and ocular rinse duration discrepancy (`5` vs `10` vs `15` min) & AR verb (`شطف` vs `غسل`). | `M2-02`, `M2-03`, `P16-D`, `activity-p25-exposure-wash`, `term-mucosal-ocular-rinsing` |
| **CR-21 / CR-Q08** | Clinical / Safety Policy | Absolute prohibition on needle recapping vs exceptional one-handed scoop phrasing across Tunisian acute care. | `M5-03` (`lesson-prevention-sharps-workspace`) |
| **G-1 / CR-10 & G-2** | Clinical Protocol | Serological follow-up timeline (`M1/M3/M4` vs `S6/S12/M6`) & HBV monitoring / anti-HBs protective threshold (`>10 UI/L`). | `M4-01`, `M4-02`, `M4-03`, `M4-04`, `term-anti-hbs` |
| **H-1** | Clinical / Statutory | Communication of urgent PEP initiation window (`ideal <4 h`, `max <=48 h`) alongside `48 h` administrative reporting window without causing delay. | `M3-01`, `M3-02`, `M3-03`, `M3-04` |
| **M2-AR-SEMANTIC** | Bilingual Clinical | Certified clinical Arabic replacement for `"هذه المتابعة"` defect in `lesson-immediate-response-boundary-explanation`. | `M2-01` |
| **PEAU-SAINE-LESEE** | Clinical Definition | Clinical scope boundary separating intact skin, micro-lesion, and damaged skin (`الجلد غير السليم` vs `جلد متضرر`). | `M1-01`, `M1-02`, `M1-03`, `term-intact-skin`, `term-damaged-skin` |
| **TN-OCC-ROLE-TERMINOLOGY** | Institutional Role | Nurse vs physician J0 clinical assessment & PEP initiation authority boundaries in Tunisian hospitals (`médecin référent`, `médecin du travail`, urgences). | `M3-01`, `M3-03`, `P14`, `term-referring-physician` |
| **BARAKETI-DOI-CONFLICT** | Bibliographic Evidence | Full-text resolution of `source-baraketi-2026` DOI/PMID mismatch (`10.1016/j.ajic.2026.10.021` / `PMID 42962767`). | `M4-01`, `M4-04`, `source-baraketi-2026` |
| **OWN-META-GLOSSARY** | Product Governance | Authorize withdrawal (`withdrawal_candidate`) of the `10` platform/UI meta-glossary entries (`term-lesson`, `term-quiz`, etc.). | `modules.ts`, `readiness.ts` |
| **OWN-A40-LEGACY** | Curriculum Hygiene | Authorize `withdrawn` transition for superseded `lesson-active-retrieval` (`1.0.0`) and archival drafts (`v1-1`, `v1-2`) while advancing `v1-3` (`1.3.2`). | `modules.ts`, `supplementaryLessonIds` |
| **OWN-TRACK-A-GATE** | Architecture / Release | Decide whether Track A `non_clinical` lessons (`M1-04`, `M5-01`, `A40 v1.3.2`) may unlock independently in UI (via standalone non-clinical access) before sibling clinical lessons in `Module 1` / `Module 5` gain approval. | `modules.ts`, loader / UI |
| **OWN-MEDIA-RENDERER** | Engineering & Media | Authorize Batch A2 implementation of `span_audit_cloze`, bespoke SVG diagrams for `M1-04` / `M5-01`, P15 video budget, and named reviewer pool assignment. | `activities.ts`, `visual-assets.ts`, `lessonReviewPackages` |

---

## 9. Complete File-Change Inventory & Exact Verification Ledger

### 9.1 File-Change Inventory (A1 Scope Only — Pre-Existing Owner Work Preserved)

- **Pre-existing Tracked Files Modified by A1 (`5`):**
  1. [src/features/academy/modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) — Demoted `6` orphaned `'published'` children under `lesson-active-retrieval` to `'under_clinical_review'`; upgraded `lesson-active-retrieval-v1-3` (`1.3.1 → 1.3.2`) with `claim-active-retrieval-v1-3` + `lessonReviewPackages` entry; authored `M1-04` (`v1.1.0`, `10` sections, `4` activities) and `M5-01` (`v1.1.0`, `8` sections, `4` activities) in `'draft'`.
  2. [src/features/academy/validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts) — Enforced parent-child published lifecycle invariants on sections, objectives, and activities; removed unused `moduleIds` variable (`0` lint warnings).
  3. [src/localization/index.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts) — Replaced retired `"missions"` wording in `academy.search.prompt` (FR/EN/AR) and repaired EN `nurse.urgent.doNotSqueeze` wording; preserved disputed AR terminology (`CR-Q07`, `M2-AR-SEMANTIC`) and Help Centre keys cleanly.
  4. [src/features/academy/\_\_tests\_\_/academy-content.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/academy-content.test.ts) — Updated activity/section/A40/M1-04/M5-01 assertions and published simulation clone expectations.
  5. [src/features/academy/screens/\_\_tests\_\_/academy-screens.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/academy-screens.test.tsx) — Updated published-lesson simulation clones so section/objective/activity statuses match parent lifecycle invariants.

- **Pre-existing Untracked Files Modified by A1 (`12`):**
  6. [src/features/academy/readiness.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts) — Synced `lesson-active-retrieval` children, `M1-04`/`M5-01` `non_clinical` sensitivity & `not_required_non_clinical` status, 7 `claimMappingIds`, A40 v1.3.1 freeze invalidation, and `validateAcademyReadinessRegisters(pack)` cross-checks; updated `NON_CLINICAL_CONTENT_READINESS_REGISTER` to `52` entries.
  7. [src/features/academy/screens/AcademyRevisionScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyRevisionScreen.tsx) — Fixed `upcomingRecommendations` via `resolveRevisionTarget()` + `getPublishedEligibleAcademyLessons()` + `{ revision: true, objectiveId }` route params.
  8. [src/localization/\_\_tests\_\_/b05-localization-integrity.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/__tests__/b05-localization-integrity.test.ts) — Verified `academy.search.prompt` removal of `"missions"` across locales and EN `doNotSqueeze` fix.
  9. [src/features/academy/\_\_tests\_\_/b13-infrastructure.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/b13-infrastructure.test.ts) — Added regression test asserting `validateAcademyContent()` rejects published child entities under unpublished parents.
  10. [src/features/academy/\_\_tests\_\_/readiness-audit.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts) — Updated assertions for `0` published entities, Track A reclassifications, `52`-entry non-clinical register, and added register validation tests.
  11. [src/features/academy/\_\_tests\_\_/b14-b15-readiness-renderers.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/b14-b15-readiness-renderers.test.ts) — Verified A40 `v1.3.2` + `M1-04`/`M5-01` renderers (`draft` returns `isRenderableActivity === false`; simulated `published` returns `true` across FR/AR/EN).
  12. [src/features/academy/\_\_tests\_\_/ae3-progress-truth.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/ae3-progress-truth.test.tsx) — Added regression tests for upcoming/due revision navigation (`revision: true`, back-to-revision CTA, unchanged `revisionDueAt`) and unpublished target suppression.
  13. [src/features/academy/\_\_tests\_\_/learning-engine.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/learning-engine.test.ts) — Updated simulated published clones and `M1-04`/`M5-01` learning-engine coverage.
  14. [src/features/academy/\_\_tests\_\_/ae3-references-centre.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/ae3-references-centre.test.tsx) — Updated published-pack mock helper to promote child lifecycle status explicitly alongside parent lessons.
  15. [src/features/academy/\_\_tests\_\_/favorites.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/favorites.test.tsx) — Updated simulated published clone helper consistently with Workstream A lifecycle invariants.
  16. [src/features/academy/\_\_tests\_\_/practice-mode.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/practice-mode.test.ts) — Updated simulated published clone helper consistently with Workstream A lifecycle invariants.
  17. [src/features/academy/screens/\_\_tests\_\_/ae1-journey-continuity.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx) — Updated simulated published clone helper consistently with Workstream A lifecycle invariants.

- **New Deliverable File Created by A1 (`1` ONLY):**
  18. [docs/SANAD_Academy_A1_Master_Execution_Dossier.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A1_Master_Execution_Dossier.md)

### 9.2 Exact Post-Final-Edit Commands & Results

All four verification runs below completed **after** the final source/test edit (`validation.ts` cleanup) with zero skipped assertions and zero workarounds:

1. **Full Repository Jest Test Suite**
   - Command: `npm test -- --watchAll=false --runInBand`
   - Exit code: `0` | Duration: `216.206 s`
   - Output: `Test Suites: 117 passed, 117 total` | `Tests: 1778 passed, 1778 total` | `Snapshots: 0 total`
   - Baseline delta: `1774 → 1778` (`+4` net regression tests), `0` failures.
2. **Focused Academy & Localization Jest Suite**
   - Command: `npx jest src/features/academy src/localization --no-coverage --runInBand`
   - Exit code: `0` | Duration: `54.152 s`
   - Output: `Test Suites: 24 passed, 24 total` | `Tests: 327 passed, 327 total` | `Snapshots: 0 total`
   - Suites passed (`24`): `academy-screens.test.tsx`, `educational-animation.test.tsx`, `ae1-journey-continuity.test.tsx`, `ImageHotspotActivity.test.tsx`, `ae3-progress-truth.test.tsx`, `favorites.test.tsx`, `academy-content.test.ts`, `ConstructedRecallActivityRenderer.test.tsx`, `ae3-references-centre.test.tsx`, `OrderingActivityRenderer.test.tsx`, `ae3-search-filters.test.tsx`, `ae3-image-assets.test.tsx`, `readiness-audit.test.ts`, `b14-b15-readiness-renderers.test.ts`, `b13-infrastructure.test.ts`, `practice-mode.test.ts`, `learning-engine.test.ts`, `glossary-foundation.test.ts`, `academy-progress-tracker.test.ts`, `search-index.test.ts`, `b16-session-learning.test.ts`, `b05-localization-integrity.test.ts`, `learner-progress.test.ts`, `learning-orchestrator.test.ts`.
3. **Full Repository ESLint**
   - Command: `npm run lint`
   - Exit code: `0`
   - Output: `0` errors, `317` pre-existing repo-wide warnings *(identical count to pre-A1 baseline; zero new warnings added)*.
4. **TypeScript Typecheck & Scoped Academy/Localization ESLint**
   - Command: `npm run typecheck && npx eslint src/features/academy src/localization`
   - Exit code: `0` | Duration: `45 s`
   - Output: `tsc --noEmit` passed with `0` errors; ESLint across `src/features/academy` and `src/localization` passed with `0` errors and `0` warnings.

### 9.3 Verification Boundaries & Limitations

- **Jest React Native Environment:** Tests use React Native Jest mocks and synthetic pack clones for published-state simulation; runtime SQLite isolation holds at unit/integration test level across `117` suites.
- **Native Android Runtime Not Verified in A1:** Per frozen constraints (`Do not generate APKs or execute Gradle, emulator or physical-device acceptance`), Gradle compilation, release APK packaging, Android Airplane Mode cold-start playback, physical-device RTL typography rendering, and offline touch-target manual acceptance remain **pending Phase R6** and are explicitly **not** claimed verified here.
