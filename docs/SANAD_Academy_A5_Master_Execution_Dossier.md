# SANAD ACADEMY — A5 MASTER EXECUTION DOSSIER
## Governance Reconciliation, Evidence Integrity & External Review Readiness

**Programme:** SANAD Academy Excellence  
**Batch:** A5 — Governance Reconciliation, Evidence Integrity & External Review Readiness  
**Priority:** Critical — Central Educational Pillar of SANAD PFE  
**Execution Agent:** Antigravity  
**Execution Date:** `2026-12-17` to `2026-12-18` (session verified against live workspace)  
**Mode:** Research-first, repository audit, reconciliation, targeted non-clinical governance implementation, regression testing, and consolidated reporting  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Git Branch:** `migration/aes-guardian`  
**HEAD Commit:** `6613859de9978f0de6ad048cfd758fcd26a70a35` *(invariant; zero Git mutations executed)*  
**Mandatory Single Deliverable:** [`docs/SANAD_Academy_A5_Master_Execution_Dossier.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A5_Master_Execution_Dossier.md)  
**Final Batch Disposition (§19):** **Completed with limitations**

> [!IMPORTANT]
> **Strict One-Report Rule Honored:** [`docs/SANAD_Academy_A5_Master_Execution_Dossier.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A5_Master_Execution_Dossier.md) is the **sole** new Markdown report, audit, or roadmap deliverable created in Batch A5. All A0, A1, A2, A3, A4, P15, AE4, and research deliverables remain intact as historical records.

---

## 1. Execution Metadata

| Property | Verified Value |
|---|---|
| **Programme & Batch** | SANAD Academy Excellence — **Batch A5** |
| **Strategic Mandate** | Reconcile A3/A4 audit discrepancies; harden review-package, legal/privacy, blocker-crosswalk, and evidence-traceability integrity; re-audit the 7 `category_c` placeholders; critically refine PFE evaluation methodology |
| **Repository & Branch** | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` · `migration/aes-guardian` |
| **HEAD Commit** | `6613859de9978f0de6ad048cfd758fcd26a70a35` |
| **Preserved Core Scope** | `5` established categories, strictly `19` core slots (`M1:4 + M2:4 + M3:4 + M4:4 + M5:3`), separate supplementary lessons (`8`), offline bundled pack (`loadBundledAcademy()` fails closed to `0` published items), volatile RAM progress only, zero SQLite Academy tables / no migration `18`, zero backend/telemetry/AI grading/XP/streaks/badges/timers/locks/competence claims, welcome screen & Pillar B untouched |
| **Toolchain & Safety Compliance** | Zero `git add/commit/push/fetch/reset/clean/checkout/stash`; zero `package.json`/lockfile edits; zero Gradle/APK/emulator/device executions; zero clinical wording edits; zero synthetic reviewer signatures; zero Programme I reconstruction |

### Executive Summary of A5 Workstreams

1. **A3/A4 Discrepancies Reconciled Cleanly (§4–§6):** Proved mathematically from live TypeScript pack evaluation how **`33/44` hinted activities** map across **`12` fully hinted lessons** (`11` upgraded core lessons = `30` activities + `lesson-active-retrieval-v1-3` `v1.3.3` = `3` activities), exposing the exact wording slip in A3 (`"11"` vs `8 + 1 + 3 = 12`) and listing all **`11` unhinted activities** plus **`3` zero-activity P16 lessons**. Audited all **`44` activities** for feedback completeness (`43/44` `feedbackSpec` with `activity-active-retrieval` justified as legacy `v1.0.0` exception + **`5` `clinicalBoundary`-only** activities identified explicitly). Mapped the **`10` blocker records (`13` atomic codes)** in code via `CANONICAL_BLOCKER_CROSSWALK` and reconciled historical `CR-*` / `F-1` / `DEFECT-LOC-*` / owner decision IDs (`NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS`), repairing **`4` live slot-blocker omissions** (`M3-01`, `M3-04`, `M4-03`, `M4-04`) and **`4` stale blocker lifecycle mismatches** (`G-1 / CR-10 & G-2`, `H-1`, `M2-AR-SEMANTIC`, `BARAKETI-DOI-CONFLICT`).
2. **Review Architecture & `legal_privacy` Gap Closed Safely (§7–§9):** Added `'legal_privacy'` as a first-class category in both [`ReviewEvidenceCategory`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts#L12-L18) and [`AcademyReviewDomain`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts#L164-L169) without breaking backward compatibility on non-statutory lessons (`M5-01`, `A40`). Wired `legal_privacy` into `lessonReviewPackages` for statutory-law lessons [`lesson-aes-exposure-and-reporting` (`M1-04`)](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L10312-L10316) and [`lesson-professional-consultation-boundary` (`M3-01`)](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L10750-L10756), and hardened [`validation.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts#L946-L1078) to enforce `contentVersion` matching, claim-source superset inclusion, pending-domain publication blocking, and explicit automated-evidence visibility (`automatedPublicationEvidenceIds`). Confirmed **zero** human reviewer approvals exist and exposed the `8` internal `SANAD-A5-*` validation tags cleanly. Analyzed **Track A (`OWN-TRACK-A-GATE`, `OWN-META-GLOSSARY`, `OWN-A40-LEGACY`)**, identifying the frozen **`A40 v1.3.1` SHA-256 package vs live `v1.3.3` version drift** before external signing.
3. **7-Tier Source Audit, Placeholder Curriculum Check & PFE Methodological Critique (§10–§12):** Audited all `12` `sourceReferences`, `17` `claimSourceMappings`, and A4 educational citations across `7` verification tiers (`9/12` sources lack locally archived PDFs; `BARAKETI-DOI-CONFLICT` stays intentionally unresolved despite search evidence suggesting `10.1016/j.ajic.2025.09.020` belongs to Keating et al. rather than Baraketi). Reconciled the conceptual Compendium curriculum against protocol-heavy `PLANNED_CORE_SLOT_READINESS_RECORDS` for the `7` `category_c` placeholders without expanding `19` core slots. Delivered an academic-supervisor-grade critique and refinement of the offline paper-based PFE evaluation design (`Rule R11` anti-contamination, sample-size feasibility vs power limits, DIF, attrition sensitivity, and `Programme III B2 Item B2` hold catch).

---

## 2. Fresh Repository and Worktree Baseline

Measured directly in [`C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2) before edits and re-verified after all Batch A5 changes:

| Baseline Indicator | Pre-A5 State (Observed Live) | Post-A5 State (Verified Live) |
|---|---|---|
| **Git Branch & HEAD** | `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35` | Invariant (`0` Git index/commit/history commands) |
| **Worktree Status (`git status --porcelain`)** | `536` total entries (`M=161`, `D=30`, `??=345`), including all pre-existing user changes and the A4 dossier | `537` total entries (`M=161`, `D=30`, `??=346`: **+1 new untracked file only**, this sole A5 dossier; all `6` A5-edited code/test files were already pre-existing `M`/`??` entries) |
| **Bundled Pack (`BUNDLED_ACADEMY_CONTENT`)** | `5` modules (`draft`), `19` core slots (`12` authored, `7` placeholders), `20` lessons (`15 draft`, `5 under_clinical_review`, `0 published`), `135` sections, `44` activities (`39 draft`, `5 under_clinical_review`), `20` objectives (`15 draft`, `5 under_clinical_review`), `28` glossary terms (`14 draft`, `14 under_clinical_review`), `3` P16 animations (`under_clinical_review`), `12` sources, `17` claims, `17` review packages | Same entity counts preserved; `M1-04` and `M3-01` review packages gained distinct pending `legal_privacy` domains; `M3-01`, `M3-04`, `M4-03`, `M4-04` core-slot blockers + `4` blocker lifecycle arrays reconciled to `0` readiness/validation issues |
| **Published Learner Loader (`loadBundledAcademy()`)** | `0` modules, `0` lessons, `0` activities, `0` glossary terms, `0` animations | **`0` across every collection** *(strictly fail-closed)* |
| **Baseline Check Snapshot** | ESLint `0` errors / **`317`** pre-existing warnings; `readiness-audit.test.ts` `8/8`; `academy-content` + `b13` `63/63` | **Focused Academy+Localization Jest:** `24/24` suites (`331/331` tests); **Full Jest:** `117/117` suites (`1,782/1,782` tests); **Typecheck:** `0` errors; **Scoped ESLint:** `0` errors / `0` warnings; **Full ESLint:** `0` errors / **`317`** warnings (`0` added); `git diff --check` exit `0` |

> [!NOTE]
> The pre-existing workspace contains `536` modified/untracked/deleted paths across the broader `AES-Guardian-phase0.2` app (`30` `D`, `161` `M`, `345` `??`). Every pre-existing modification was preserved intact; Batch A5 touched only `6` Academy code/test files plus this single report.

---

## 3. Mandatory Documentation and Sources Consulted

### 3.1 Inspected Master Documents, Project Governance Registers & Codebase Files

1. **Mandatory External Master Specifications:**
   - `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (`9,602` lines; offline-first engineering architecture, zero-telemetry / zero-SQLite-Academy boundaries).
   - `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` (`7,174` lines; conceptual Pillars I–IV recovery, Binôme sources, M3 `"5 repères + 1 vérité"`, M4 5-dimension model).
2. **Master Synthesis & Clinical/Legal Registers (`docs/research/master-synthesis/`):**
   - [`SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md) (`452` lines).
   - [`SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md) (`454` lines; `CLIN-*`, `REQ-P0..P3`, `OWN-*`, `TECH-*`).
   - [`SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md) (`316` lines; `C-1..H-1`, `F-1`, `CR-01..CR-22` [`CR-08`/`CR-19` withdrawn], 30 FR–AR terms, Rules `R1–R12`, `DEFECT-LOC-001..004`, `PV-*`).
   - [`SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md) (`470` lines; `EV-*`, `BIB-01..14`, `EV-INAC-001..005`).
3. **Programmes II, III & IV Reports:**
   - [`SANAD_Programme_IV_Master_Research_Report.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Programme_IV_Master_Research_Report.md) (`747` lines).
   - [`SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md) (`571` lines).
   - [`SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md) (`1,509` lines) & [`SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md) (`878` lines).
4. **Academy Execution History, Review Packages & Media Reports:**
   - [`SANAD_Academy_Comprehensive_Excellence_Audit.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Comprehensive_Excellence_Audit.md) (A0) & `SANAD_Academy_Master_Completion_Roadmap.md` (A0 Roadmap).
   - [`SANAD_Academy_A1_Master_Execution_Dossier.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A1_Master_Execution_Dossier.md), `A2`, [`A3`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A3_Master_Execution_Dossier.md), and [`A4`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A4_Master_Execution_Dossier.md).
   - [`SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md) (`428` lines), [`SANAD_AE4_EXTERNAL_REVIEW_DOSSIER_AND_TRACK_A_EDITORIAL_ACTIVATION_PREPARATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_AE4_EXTERNAL_REVIEW_DOSSIER_AND_TRACK_A_EDITORIAL_ACTIVATION_PREPARATION_REPORT.md) (`858` lines), [`SANAD_P15_A_VIDEO_PRODUCTION_FOUNDATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P15_A_VIDEO_PRODUCTION_FOUNDATION_REPORT.md) (`221` lines), and [`SANAD_P15_B_PRODUCTION_TOOLCHAIN_QUALIFICATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P15_B_PRODUCTION_TOOLCHAIN_QUALIFICATION_REPORT.md) (`186` lines).
5. **Local Archived Evidence Artifacts (`docs/evidence/sources/`):**
   - [`guide-national-aes-tunisie-2025.pdf`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf) (`SHA-256: 0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F`) + `.txt` (`892` lines; verified contradictory passages `p. 13 §7.1` vs `p. 13 §7.2`, `p. 17–18 Tableau III S6/S12`, `p. 19 §7.6`, `p. 21 §8`, `p. 22 §8.3–8.4`, `p. 24`).
   - [`dssb-pnls-arv-tunisie-2020-server-2022.pdf`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a8/dssb-pnls-arv-tunisie-2020-server-2022.pdf) (`SHA-256: 1B073E6509F4B28BB2A58FD78B9CD5DECF75A3D1F4B6A1893319B66E1AA09C11`) + `.txt` (`1,818` lines).
   - [`tunisia-organic-law-2004-63-ins-official-copy.pdf`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf) (`SHA-256: 398B4B3499FF0449F86CF4A86EAC84421121E1701689C5D395557111EECA5D77`).

### 3.2 Explicitly Unavailable Sources & Impact on Audit

1. **Programme I (Absent):** Absent across both workspace and `C:\Users\User\Desktop\WAZZAAAAA3333\`. Never reconstructed, inferred, or cited as historical truth. Early P1–P2 product assumptions not corroborated in Programme II–IV or live code cannot be relied upon.
2. **`9/12` Bundled `sourceReferences` Lack Local Full-Text Archives (§10):** Only the 3 Tunisian primary documents above are locally archived. Neither `source-who-handrub-poster-2009`, `source-cdc-ppe-sequence`, `source-who-post-exposure-prophylaxis-2024`, `source-manuel-pci-tunisie-2022`, `source-roediger-butler-2011`, `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022`, nor `source-baraketi-2026` has a locally archived PDF binary/text in `docs/evidence/sources/`.
3. **Unreachable External Legal/Institutional Sources:** Official *JORT* printed facsimile for *Loi organique 2004-63* (we rely on the INS-hosted copy only), *Lois 94-28 / 95-56 / Code du travail Arts. 153–155*, *Circulaire 35/92*, and CNAM `48h` declaration circulars remain unarchived locally (`EV-INAC-001..005` also previously flagged inaccessible).
4. **Zero Human Reviewer Signatures & Zero Motion Video Assets:** No signed clinical, bilingual, legal/privacy, editorial, or nursing-educational review forms exist; zero `.mp4`/`.srt` files exist (`ACADEMY_MEDIA_B17_SEAM.getAvailability` returns `{ status: 'unavailable', reason: 'b17-not-ready' }`).

---

## 4. A3 / A4 Discrepancy Reconciliation

### 4.1 Hint Coverage Discrepancy (`11` vs `12` Upgraded Lessons & `33/44` Activities)

Live inspection of `BUNDLED_ACADEMY_CONTENT` in [`modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) reconciles the A3 prose error (`"11 upgraded lessons"`) against A4's live counts (`12` lessons / `33/44` hinted activities):
- **Why A3 Wrote `"11"`:** In A3, Wave 1 (`8` core lessons: `M1-01..04`, `M2-04`, `M5-01..03` + `1` supplementary lesson `A40 v1.3.3` = `9` evaluated lessons) was supplemented by `3` Wave 2 core lessons (`M2-01`, `M3-01`, `M4-01`). `8 + 1 + 3 = 12`, not `11` (`A3 §5` accidentally undercounted by 1 in prose).
- **Exact Partition Across All `20` Lessons (`44` Activities Total):**
  - **`12` Upgraded Lessons (`100%` hinted = `33/44` activities, `75.0%`):** `11` core (`30` hinted activities) + `1` supplementary (`lesson-active-retrieval-v1-3` `v1.3.3`, `3` hinted activities).
  - **`1` Unupgraded Authored Core Lesson (`1` unhinted activity):** `module-react-immediately-lesson-02` (`M2-02`, `v1.0.0`, `draft`) containing `activity-skin-percutaneous-wash` — deliberately frozen pending `C-1`/`CR-Q02`.
  - **`4` Unupgraded Supplementary Lessons with Activities (`7` unhinted activities):** `lesson-p14-reporting-and-prevention-scenario` (`1`), `lesson-active-retrieval` `v1.0.0` (`1`), `lesson-active-retrieval-v1-1` (`2`), `lesson-active-retrieval-v1-2` (`3`).
  - **`3` Orphaned `image_hotspot` Activities (`P25` = `3` unhinted activities):** Not attached to any `lesson.activityIds` (`activity-p25-hand-rub-palm`, `activity-p25-ppe-cuff`, `activity-p25-exposure-wash`).
  - **`3` Animation-Only Supplementary Lessons (`0` activities each):** `lesson-immediate-exposure-response`, `lesson-hand-hygiene-rubbing-movements`, `lesson-ppe-donning-doffing-cdc-example-1` contribute `0` to the `44`-activity denominator.
  - **Check:** `33 + 1 + 7 + 3 = 44`. Zero convenient exclusions; denominator is complete (`100%` of `pack.activities`).

### 4.2 Feedback Specification Coverage (`43/44`, `activity-active-retrieval`, and `5` `clinicalBoundary`-Only Activities)

- **`activity-active-retrieval` (`modules.ts`, `mcq`, `v1.0.0`, `under_clinical_review`)** is the **sole** activity (`1/44`) without a structured `feedbackSpec` object (`43/44 = 97.7%`).
- **Justification & Educational Adequacy:** Its omission is **not** justified by its `mcq` interaction type (binary 2-option MCQs fully support `feedbackSpec`, as seen in upgraded lessons), but by historical versioning freeze pending `OWN-A40-LEGACY`. Importantly, it **still supplies explanatory feedback** via top-level `feedback` plus explicit per-option `optionFeedback` for both `retrieval-passive` and `retrieval-active`. No mechanical `feedbackSpec` patch was applied because frozen archival `v1.0.0` awaits retirement in favor of `v1.3.3` (`A40`).
- **Five `clinicalBoundary`-Only Activities Verified Live (`audit.activityQualitySummary.clinicalBoundaryOnlyActivityIds`):**
  1. `activity-p14-workplace-exposure-scenario` (`scenario_branch`, `under_clinical_review`): Top-level `feedbackSpec` has `clinicalBoundary` + `sourceReferenceIds` only, **but is educationally adequate** because all branch decisions supply detailed node-level `choices[*].feedback` explanations (`rationale` / `correctiveTakeaway` / `clinicalBoundary`).
  2. `activity-skin-percutaneous-wash` (`mcq`, `M2-02` `draft`): Top-level `feedbackSpec` has `clinicalBoundary` only; provides brief top-level `feedback` + 2 `optionFeedback` messages, but lacks `rationale`/`correctiveTakeaway`/`retryGuidance` — intentionally held behind `C-1`/`CR-Q02` until clinical rewrite.
  3–5. `activity-p25-hand-rub-palm`, `activity-p25-ppe-cuff`, `activity-p25-exposure-wash` (`image_hotspot`, `under_clinical_review`, orphaned): Each carries `clinicalBoundary`-only `feedbackSpec` alongside hotspot `target.correctFeedback`/`incorrectFeedback`; educationally incomplete as standalone assessments until curriculum homes and missing `rationale`/`retryGuidance` fields are authored post-adjudication.

---

## 5. Canonical Blocker Register and Arithmetic

[`readiness.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts) tracks **`10` register entries** containing **`13` atomic blocker codes** (`8` single-code records + `2` compound records: `CR-21 / CR-Q08` [`2` codes] and `G-1 / CR-10 & G-2` [`3` codes]). Earlier reports also cited individual clinical register codes (`CR-*`, `F-1`), localization defects (`DEFECT-LOC-*`), owner governance gates (`OWN-*`), or media/native issues. Rather than flattening counts artificially, Batch A5 implemented `CANONICAL_BLOCKER_CROSSWALK` and `NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS` inside `readiness.ts` and fixed **`4` reverse slot-blocker omissions** + **`4` stale blocker lifecycle mismatches**:

### 5.1 Canonical Mapping of All `10` Registered Blockers (`13` Atomic Codes)

| # | Register Entry (`CLINICAL_BLOCKED_ITEMS_REGISTER`) | Atomic Codes (`13`) | Aliases / Historical Refs Reconciled | Affected Live & Planned Content IDs *(Synchronized Bidirectionally)* | Affected Terminology (`glossary` / stubs) | Live Status & A5 Fix Applied |
|---|---|---|---|---|---|---|
| **1** | `CR-Q07` | `CR-Q07` | `CLIN-09`, `CR-Q03`, `DEFECT-LOC-004` | `lesson-aes-routes-categories`, `lesson-aes-exposure-and-reporting`, `lesson-professional-consultation-boundary`, `module-consult-promptly-lesson-02`, `module-consult-promptly-lesson-04`, `module-understand-followup-lesson-03`, `module-understand-followup-lesson-04`, `lesson-prevention-standard-precautions` | `term-declaration`, `term-standard-precautions`, `term-consultation`, `term-ppe` | **Open (`['draft', 'under_clinical_review']`)** · *A5:* Added reverse `CR-Q07` on `M3-01` & `M4-03`/`M4-04` and symmetric IDs on `CR-Q07` |
| **2** | `C-1` | `C-1` | `CR-01`, `CR-02`, `CR-04`, `CLIN-04` | `lesson-immediate-response-boundary`, `module-react-immediately-lesson-02`, `module-react-immediately-lesson-03`, `module-react-immediately-lesson-04`, `lesson-immediate-exposure-response` | `term-first-aid` | **Open (`['draft', 'under_clinical_review']`)** |
| **3** | `CR-Q02` | `CR-Q02` | `CR-03`, `CLIN-05` | `module-react-immediately-lesson-02`, `module-react-immediately-lesson-03`, `lesson-immediate-exposure-response`, `activity-p25-exposure-wash` | `term-first-aid`, `term-mucocutaneous` | **Open (`['draft', 'under_clinical_review']`)** |
| **4** | `CR-21 / CR-Q08` | `CR-21`, `CR-Q08` | `CR-15`, `CR-16` | `lesson-prevention-sharps-workspace`, `activity-prevention-sharps-workspace` | `term-recap`, `term-sharps-container` | **Open (`['draft', 'under_clinical_review']`)** |
| **5** | `G-1 / CR-10 & G-2` | `G-1`, `CR-10`, `G-2` | `F-1`, `CR-09`, `CR-11`, `CR-18`, `CLIN-06`, `CLIN-07` | `lesson-professional-follow-up-boundary`, `module-understand-followup-lesson-02`, `module-understand-followup-lesson-03`, `module-understand-followup-lesson-04` | `term-medical-follow-up`, `term-serology` | **Open (`['draft', 'under_clinical_review']`)** · *A5:* Added `'under_clinical_review'` matching glossary terms |
| **6** | `H-1` | `H-1` | `CR-13`, `CR-14`, `CLIN-08` | `lesson-professional-consultation-boundary`, `module-consult-promptly-lesson-02`, `module-consult-promptly-lesson-03`, `module-consult-promptly-lesson-04` | `term-consultation`, `term-declaration` | **Open (`['draft', 'under_clinical_review']`)** · *A5:* Added `'under_clinical_review'` matching glossary terms |
| **7** | `M2-AR-SEMANTIC` | `M2-AR-SEMANTIC` | `"هذه المتابعة"` defect | `lesson-immediate-response-boundary`, `lesson-immediate-response-boundary-explanation` | `term-first-aid`, `term-medical-follow-up` | **Open (`['draft', 'under_clinical_review']`)** · *A5:* Added `'under_clinical_review'` matching terminology targets |
| **8** | `PEAU-SAINE-LESEE` | `PEAU-SAINE-LESEE` | `CR-22`, `CR-12`, `CR-17`, `P6-OQ-022` | `lesson-aes-definition`, `lesson-aes-routes-categories`, `lesson-aes-fluids-and-risk` | `term-mucocutaneous`, `term-percutaneous` | **Open (`['draft', 'under_clinical_review']`)** |
| **9** | `TN-OCC-ROLE-TERMINOLOGY` | `TN-OCC-ROLE-TERMINOLOGY` | `CR-18`, `CR-20` | `lesson-p14-reporting-and-prevention-scenario`, `lesson-professional-consultation-boundary`, `module-consult-promptly-lesson-03`, `module-consult-promptly-lesson-04` | `term-consultation`, `term-declaration` | **Open (`['draft', 'under_clinical_review']`)** · *A5:* Added reverse link on `M3-04` |
| **10** | `BARAKETI-DOI-CONFLICT` | `BARAKETI-DOI-CONFLICT` | `source-baraketi-2026`, `PMID 42962767` | `lesson-professional-follow-up-boundary`, `claim-professional-follow-up-boundary`, `module-understand-followup-lesson-04` | `term-medical-follow-up` | **Open (`['draft', 'under_clinical_review']`)** · *A5:* Added `'under_clinical_review'` matching `term-medical-follow-up` |

### 5.2 Non-Register Governance, Withdrawn, App-Localization & Build Identifiers (`NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS`)

- **Owner Decisions (`3`):** `OWN-TRACK-A-GATE`, `OWN-META-GLOSSARY`, `OWN-A40-LEGACY`.
- **Withdrawn Clinical Rules (`2`):** `CR-08` (PEP drug regimens), `CR-19` (viral-load `<50 copies/ml` stop rule) — permanently outside SANAD Academy scope.
- **Urgent/Help App-Screen Localization Checks Outside `modules.ts` (`3`):** `DEFECT-LOC-001` (`localization/index.ts L1478/L4712` *nurse.urgent.doNotSqueeze*, noting A1/earlier remediations vs signed AR clinical sign-off ledger), `DEFECT-LOC-002` (`L1976/L4889` vs `L4631`), `DEFECT-LOC-003` (`L2229/L5142` vs `L5485` — historical dossier lines `L3131/L3251/L3816` shifted slightly as A4 keys grew `localization/index.ts`).
- **Media & Native Build Gates (`3`):** `CR-Q05` (P16-C visual-clarity alignment), `RM-0.4 / b17-not-ready` (P15 offline video player & APK size cap), `RNSVGPath / SanadKeystoreModule` (upstream Android native build defects outside Academy TS scope).

---

## 6. Complete Hint and Feedback Coverage Matrices

### 6.1 All `20` Bundled Lessons (`modules.ts`)

| Lesson ID | Scope (`curriculumScope` / Status) | Ver | Cat (`contentCategory` / `readiness`) | Min | Sec | Act | Hinted | Review Pkg? |
|---|---|---|---|---|---|---|---|---|
| `lesson-aes-definition` (`M1-01`) | core *(in M1)* · `draft` | `1.1.0` | `clinical` / `category_b` | `6` | `8` | `2` | `2` (`100%`) | Yes |
| `lesson-aes-routes-categories` (`M1-02`) | core *(in M1)* · `draft` | `1.1.0` | `clinical` / `category_b` | `6` | `8` | `3` | `3` (`100%`) | Yes |
| `lesson-aes-fluids-and-risk` (`M1-03`) | core *(in M1)* · `draft` | `1.1.1` | `clinical` / `category_b` | `6` | `8` | `2` | `2` (`100%`) | Yes |
| `lesson-aes-exposure-and-reporting` (`M1-04`) | core *(in M1)* · `draft` | `1.2.1` | `educational` / `category_b` | `7` | `10` | `4` | `4` (`100%`) | Yes (+`legal_privacy`) |
| `lesson-immediate-response-boundary` (`M2-01`) | core *(in M2)* · `draft` | `1.1.0` | `clinical` / `category_b` | `6` | `8` | `3` | `3` (`100%`) | Yes |
| `module-react-immediately-lesson-02` (`M2-02`) | core *(in M2)* · `draft` | `1.0.0` | `clinical` / `category_b` | `3` | `4` | `1` | `0` (`0%`) | Yes |
| `module-react-immediately-lesson-04` (`M2-04`) | core *(in M2)* · `draft` | `1.1.0` | `clinical` / `category_b` | `6` | `7` | `2` | `2` (`100%`) | Yes |
| `lesson-professional-consultation-boundary` (`M3-01`) | core *(in M3)* · `draft` | `1.1.0` | `clinical` / `category_b` | `7` | `8` | `3` | `3` (`100%`) | Yes (+`legal_privacy`) |
| `lesson-professional-follow-up-boundary` (`M4-01`) | core *(in M4)* · `draft` | `1.1.0` | `clinical` / `category_b` | `7` | `8` | `3` | `3` (`100%`) | Yes |
| `lesson-prevention-system-safety` (`M5-01`) | core *(in M5)* · `draft` | `1.2.1` | `educational` / `category_a` | `7` | `9` | `4` | `4` (`100%`) | Yes |
| `lesson-prevention-standard-precautions` (`M5-02`) | core *(in M5)* · `draft` | `1.1.0` | `clinical` / `category_b` | `6` | `8` | `2` | `2` (`100%`) | Yes |
| `lesson-prevention-sharps-workspace` (`M5-03`) | core *(in M5)* · `draft` | `1.1.0` | `clinical` / `category_b` | `6` | `8` | `2` | `2` (`100%`) | Yes |
| `lesson-active-retrieval-v1-3` (`A40` active candidate) | supp *(unlisted)* · `draft` | `1.3.3` | `educational` / `category_a` | `7` | `8` | `3` | `3` (`100%`) | Yes |
| `lesson-active-retrieval` (legacy pilot) | `supplementary` · `under_clinical_review` | `1.0.0` | `educational` / `—` | `3` | `4` | `1` | `0` (`0%`) | **No** *(archival)* |
| `lesson-active-retrieval-v1-1` (archival) | supp *(unlisted)* · `draft` | `1.1.0` | `educational` / `—` | `5` | `5` | `2` | `0` (`0%`) | **No** *(archival)* |
| `lesson-active-retrieval-v1-2` (archival) | supp *(unlisted)* · `draft` | `1.2.0` | `educational` / `—` | `7` | `7` | `3` | `0` (`0%`) | **No** *(archival)* |
| `lesson-p14-reporting-and-prevention-scenario` (`P14`) | `supplementary` · `under_clinical_review` | `0.1.0` | `clinical` / `—` | `4` | `3` | `1` | `0` (`0%`) | Yes |
| `lesson-immediate-exposure-response` (`P16-D`) | `supplementary` · `under_clinical_review` | `0.1.0` | `clinical` / `—` | `3` | `4` | `0` | `—` (`0` act) | Yes |
| `lesson-hand-hygiene-rubbing-movements` (`P16-B`) | `supplementary` · `under_clinical_review` | `0.1.0` | `clinical` / `—` | `3` | `5` | `0` | `—` (`0` act) | Yes |
| `lesson-ppe-donning-doffing-cdc-example-1` (`P16-C`) | `supplementary` · `under_clinical_review` | `0.1.0` | `clinical` / `—` | `5` | `5` | `0` | `—` (`0` act) | Yes |

### 6.2 All `44` Bundled Activities (`33` Hinted, `11` Unhinted, `43/44` `feedbackSpec`, `5` `clinicalBoundary`-Only)

| # | Activity ID | Type | Status | Hint | `feedbackSpec` Fields Populated | Assessment / Governance Note |
|---|---|---|---|---|---|---|
| 1 | `activity-p14-workplace-exposure-scenario` | `scenario_branch` | `under_clinical_review` | No | `clinicalBoundary+sourceReferenceIds` *(cb-only)* | Adequate via per-choice node feedback |
| 2 | `activity-p25-hand-rub-palm` | `image_hotspot` | `under_clinical_review` | No | `clinicalBoundary` *(cb-only)* | Orphaned `P25` awaiting P16-B/M5 decision |
| 3 | `activity-p25-ppe-cuff` | `image_hotspot` | `under_clinical_review` | No | `clinicalBoundary` *(cb-only)* | Orphaned `P25` awaiting P16-C/M5 decision |
| 4 | `activity-p25-exposure-wash` | `image_hotspot` | `under_clinical_review` | No | `clinicalBoundary` *(cb-only)* | Orphaned `P25` awaiting `C-1`/`CR-Q02` + home |
| 5 | `activity-active-retrieval` | `mcq` | `under_clinical_review` | No | **None (`false`)** | Legacy `v1.0.0` exception (`feedback`+`optionFeedback` ok) |
| 6 | `activity-active-retrieval-application-v1-1` | `mcq` | `draft` | No | `rationale+correctiveTakeaway+retryGuidance` | Archival `v1.1.0` (`withdrawal_candidate`) |
| 7 | `activity-active-retrieval-final-v1-1` | `mcq` | `draft` | No | `rationale+correctiveTakeaway+retryGuidance` | Archival `v1.1.0` (`withdrawal_candidate`) |
| 8 | `activity-active-retrieval-discrimination-v1-2` | `mcq` | `draft` | No | `rationale+correctiveTakeaway+retryGuidance` | Archival `v1.2.0` (`withdrawal_candidate`) |
| 9 | `activity-active-retrieval-application-v1-2` | `scenario_branch` | `draft` | No | `rationale+correctiveTakeaway+retryGuidance` | Archival `v1.2.0` (`withdrawal_candidate`) |
| 10 | `activity-active-retrieval-final-order-v1-2` | `ordering` | `draft` | No | `rationale+correctiveTakeaway+retryGuidance` | Archival `v1.2.0` (`withdrawal_candidate`) |
| 11–13 | `activity-active-retrieval-{discrimination,application,constructed-recall}-v1-3` | `mcq` / `scenario_branch` / `constructed_recall` | `draft` | Yes (`3/3`) | Full (`5` / `4` / `3` non-clinical keys) | Active `A40 v1.3.3` candidate chain |
| 14–15 | `activity-aes-definition`, `activity-aes-definition-triage-matching` | `mcq` / `matching` | `draft` | Yes (`2/2`) | Full (`6` / `5` keys incl. `clinicalBoundary`) | `M1-01` upgraded (`PEAU-SAINE-LESEE`) |
| 16–18 | `activity-aes-routes`, `activity-aes-routes-matching`, `activity-aes-routes-scenario` | `true_false` / `matching` / `scenario_branch` | `draft` | Yes (`3/3`) | Full (`6` / `5` / `5` keys) | `M1-02` upgraded |
| 19–20 | `activity-aes-fluids`, `activity-aes-fluids-matching` | `mcq` / `matching` | `draft` | Yes (`2/2`) | Full (`6` / `5` keys) | `M1-03` upgraded |
| 21–24 | `activity-aes-factual-reporting`, `...-register-matching`, `...-filing-boundary`, `...-constructed-recall` | `mcq` / `matching` / `mcq` / `constructed_recall` | `draft` | Yes (`4/4`) | Full (`5` / `4` / `5` / `3` non-clinical keys) | `M1-04 v1.2.1` upgraded (placeholders verified) |
| 25–27 | `activity-exposure-route-boundary`, `activity-m201-route-role-matching`, `activity-m201-route-handover-scenario` | `true_false` / `matching` / `scenario_branch` | `draft` | Yes (`3/3`) | Full (`6` / `5` / `5` keys) | `M2-01` upgraded |
| 28 | `activity-skin-percutaneous-wash` | `mcq` | `draft` | No | `clinicalBoundary` *(cb-only)* | **`M2-02 v1.0.0` stub held on `C-1`/`CR-Q02`** |
| 29–30 | `activity-prohibited-gestures`, `activity-prohibited-gestures-scenario` | `multi_select` / `scenario_branch` | `draft` | Yes (`2/2`) | Full (`6` / `5` keys) | `M2-04` upgraded |
| 31–33 | `activity-professional-consultation-boundary`, `activity-m301-role-separation-matching`, `activity-m301-consultation-prep-scenario` | `true_false` / `matching` / `scenario_branch` | `draft` | Yes (`3/3`) | Full (`6` / `5` / `5` keys) | `M3-01` upgraded |
| 34–36 | `activity-professional-follow-up-boundary`, `activity-m401-dimensions-matching`, `activity-m401-followup-discontinuation-scenario` | `true_false` / `matching` / `scenario_branch` | `draft` | Yes (`3/3`) | Full (`6` / `5` / `5` keys) | `M4-01` upgraded |
| 37–40 | `activity-prevention-system-safety`, `...-role-collaboration-matching`, `...-application`, `...-scenario` | `mcq` / `matching` / `mcq` / `scenario_branch` | `draft` | Yes (`4/4`) | Full (`5` / `4` / `5` / `5` non-clinical keys) | `M5-01 v1.2.1` upgraded (`category_a`) |
| 41–42 | `activity-prevention-standard-precautions`, `activity-prevention-standard-precautions-matching` | `mcq` / `matching` | `draft` | Yes (`2/2`) | Full (`6` / `5` keys) | `M5-02` upgraded |
| 43–44 | `activity-prevention-sharps-workspace`, `activity-prevention-sharps-classification` | `mcq` / `multi_select` | `draft` | Yes (`2/2`) | Full (`6` / `6` keys) | `M5-03` upgraded |

---

## 7. Governance-Dimension Audit (`4` Orthogonal Axes)

Verified across [`types.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts), [`validation.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts), [`readiness.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts), [`loader.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/loader.ts), and live pack entities:

| Axis | Types / Enforcing Symbols | Runtime & Validation Guarantees | Non-Bypass Invariants Verified |
|---|---|---|---|
| **1. Content Category & Clinical Sensitivity** | `AcademyContentCategory` (`clinical \| educational \| editorial \| technical`) + `clinicalSensitivity` (`non_clinical \| clinical_sensitive`) | `validation.ts:261-285` requires `clinical` evidence, clinical sources, and `feedbackSpec.clinicalBoundary` for clinical lessons; enforces exact match with `lessonReviewPackages.clinicalSensitivity`. | `non_clinical` NEVER blocks `'legal_privacy'` requirement; `M1-04` is `educational` + `non_clinical` + `legal_privacy`. |
| **2. Readiness Category** | `CurriculumReadinessCategory` (`category_a \| category_b \| category_c`) | `1` `category_a` + `11` `category_b` + `7` `category_c` core slots, plus `A40 v1.3.3` (`category_a`). Audited across lesson, slot, claim, register, and package (`M1-04` locked to `category_b` in `readiness.ts:2130-2132`). | `category_a` (`M5-01`, `A40 v1.3.3`) NEVER skips human `editorial`, `nursing_educational`, or `bilingual_linguistic` review or grants auto-publication. |
| **3. Publication Lifecycle & Visibility** | `ContentLifecycle` (`draft \| under_clinical_review \| approved \| published \| withdrawn`) | `loader.ts` invokes `filterActiveAcademyContent()` admitting strictly `'published'` items with `'published'` parents; `withdrawn` is terminal (`validateLifecycleTransition` rejects any outgoing edge). | `0/20` lessons and `0/28` glossary terms are `'published'`; publishing a parent module cannot expose `'draft'`/`'under_clinical_review'` children (`validation.ts:1251-1253`). |
| **4. Review Domains & Reviewer Disciplines** | `AcademyReviewDomain` (`clinical \| bilingual_linguistic \| editorial \| legal_privacy`) vs `AcademyReviewerType` | **`legal_privacy` added cleanly in A5** in both `ReviewEvidenceCategory` and `AcademyReviewDomain`; required automatically whenever any referenced source carries `provenanceClass: 'tunisian_law'`. Pending `reviewDomains` explicitly block `'approved'`/`'published'` lesson transitions. | Legal review (`M1-04`, `M3-01`) can no longer be conflated with `'editorial'` approval. |

---

## 8. Review-Package and Evidence-Category Audit

### 8.1 All `17` `lessonReviewPackages` (`modules.ts:10154–10791`) & `3` Unpackaged Archival Lessons

Every bundled review package matches its target `lesson.review.version` (`0` mismatches, `0` missing `sourceIds`, `0` missing `contentVersion`) and maintains `status: 'pending'` on all domains:

| # | `lessonId` (Parent Slot / Scope) | Exact `contentVersion` | Lesson Status | `clinicalSensitivity` | `readinessCategory` | Pending `reviewDomains` | `sourceIds` |
|---|---|---|---|---|---|---|---|
| 1 | `lesson-active-retrieval-v1-3` (`A40` Supp) | `1.3.3` | `draft` | `non_clinical` | `category_a` | `bilingual_linguistic, editorial` | `1` (`roediger-2011`) |
| 2 | `lesson-aes-definition` (`M1-01`) | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `2` |
| 3 | `lesson-aes-routes-categories` (`M1-02`) | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `2` |
| 4 | `lesson-aes-fluids-and-risk` (`M1-03`) | `1.1.1` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `2` |
| 5 | `lesson-aes-exposure-and-reporting` (`M1-04`) | `1.2.1` | `draft` | `non_clinical` | `category_b` | `bilingual_linguistic, editorial, legal_privacy` *(A5)* | `2` (`2004-63, guide`) |
| 6 | `lesson-immediate-response-boundary` (`M2-01`) | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `1` |
| 7 | `module-react-immediately-lesson-02` (`M2-02`) | `1.0.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `1` |
| 8 | `module-react-immediately-lesson-04` (`M2-04`) | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `1` |
| 9 | `lesson-prevention-system-safety` (`M5-01`) | `1.2.1` | `draft` | `non_clinical` | `category_a` | `bilingual_linguistic, editorial` | `1` (`guide`) |
| 10 | `lesson-prevention-standard-precautions` (`M5-02`) | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `1` |
| 11 | `lesson-prevention-sharps-workspace` (`M5-03`) | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `1` |
| 12 | `lesson-p14-reporting-and-prevention-scenario` (`P14`) | `0.1.0` | `under_clinical_review` | `clinical_sensitive` | `—` *(supp)* | `clinical, bilingual_linguistic, editorial` | `1` |
| 13 | `lesson-hand-hygiene-rubbing-movements` (`P16-B`) | `0.1.0` | `under_clinical_review` | `clinical_sensitive` | `—` *(supp)* | `clinical, bilingual_linguistic, editorial` | `2` |
| 14 | `lesson-immediate-exposure-response` (`P16-D`) | `0.1.0` | `under_clinical_review` | `clinical_sensitive` | `—` *(supp)* | `clinical, bilingual_linguistic, editorial` | `2` |
| 15 | `lesson-ppe-donning-doffing-cdc-example-1` (`P16-C`) | `0.1.0` | `under_clinical_review` | `clinical_sensitive` | `—` *(supp)* | `clinical, bilingual_linguistic, editorial` | `2` |
| 16 | `lesson-professional-consultation-boundary` (`M3-01`) | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial, legal_privacy` *(A5)* | `3` (`+2004-63`) |
| 17 | `lesson-professional-follow-up-boundary` (`M4-01`) | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical, bilingual_linguistic, editorial` | `2` (`+baraketi`) |

**Unpackaged Lessons (`3/20`):** `lesson-active-retrieval` (`v1.0.0`, `under_clinical_review`), `lesson-active-retrieval-v1-1` (`v1.1.0`, `draft`), and `lesson-active-retrieval-v1-2` (`v1.2.0`, `draft`) are archival `A40` lineage versions excluded from `lessonReviewPackages` and tracked under `OWN-A40-LEGACY`.  
*(Note: The `7` unauthored `category_c` placeholders naturally have no `lessonReviewPackages` until authored after R3.)*

### 8.2 `legal_privacy` Representation & `SANAD-A5-*` Automated Evidence Audit

1. **Solving Workstream B.1 (`legal_privacy`):** Evaluated three options — reusing `'editorial'` prose (insufficient: cannot prevent accidental editorial bypass), separate sidecar map (fragments single source of truth), vs extending both `ReviewEvidenceCategory` and `AcademyReviewDomain` with optional statutory gating. Chose adding `'legal_privacy'` cleanly to both unions AND conditionally triggering its requirement inside `validation.ts` via `LEGAL_PRIVACY_PROVENANCE_CLASSES` (`'tunisian_law'`). Non-statutory lessons (`M5-01`, `A40`, clinical-only lessons) stay 100% backward compatible, while statutory lessons (`M1-04`, `M3-01`) cannot reach `approved`/`published` without named `legal_privacy` evidence distinct from `'editorial'`.
2. **Workstream B.2 Reviewer Identity & `SANAD-A5-*` Findings:**
   - **Zero invented human signatures:** Confirmed zero named external clinicians, bilingual linguists, nursing educators, or legal reviewers exist in `modules.ts`.
   - **`8` Automated `SANAD-A5-*` Evidence Records (`audit.automatedPublicationEvidenceIds`):** `pack:sanad-academy` (`status: 'published'`, version `1.0.0`), `lesson-active-retrieval` (`v1.0.0` `under_clinical_review`), its `4` child sections (`lesson-active-retrieval-{objective,explanation,example,source}`), `objective-active-retrieval`, and `activity-active-retrieval` carry synthetic pipeline entries `SANAD-A5-automated-pack-validation` / `content-localization` / `source-and-editorial` / `nursing-learning-fit` dated `2026-12-03`. Because `b13-infrastructure.test.ts:165-187` explicitly tests in-memory promotion of `lesson-active-retrieval v1.0.0`, those historical fixtures were **left untouched** while [`getAcademySourceRegistryAudit()`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts#L2298-L2317) now explicitly flags and inventories all `8` automated IDs so no audit can misread automated validation tags as human clinical/editorial signatures.
   - **Gate Integrity Verified by Regression Tests:** `validation.ts` & `readiness.ts` enforce that `withdrawn` is terminal, parent `'published'` modules fail validation if referencing unpublished children/objectives, and pending `reviewDomains` fail validation if a lesson is promoted to `'approved'` or `'published'`.

---

## 9. Track A Authorization Analysis (`A40 v1.3.3` & `M5-01 v1.2.1`)

Preparing the architecture for Track A independent non-clinical review without bypassing any gate exposes **one concrete artifact delta** and **three mandatory owner decisions**:

1. **Frozen Baseline Version Drift (`v1.3.1` vs `v1.3.3`):** [`SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md) locks `A40` at version **`1.3.1`** (`BASELINE` SHA-256 `1F4E995B7AD58DC5556DAEE484920D539FA64B5E91E514005541F8EB0C00F8AA`), whereas live `modules.ts` advanced `lesson-active-retrieval-v1-3` through A1/A3/A4 to **`v1.3.3`** (de-densified bullet principle, closing summary, `glossaryTermIds: ['term-retrieval']`, refined 2-node Amine scenario). External Track A reviewers **must review live `v1.3.3`** (and receive a re-hashed v1.3.3 export) — existing `v1.3.1` hashes cannot be applied silently to `v1.3.3`.
2. **Three Owner Decisions Required (`OWN-TRACK-A-GATE`, `OWN-META-GLOSSARY`, `OWN-A40-LEGACY`):**
   - **`OWN-TRACK-A-GATE`:** Authorize whether `lesson-active-retrieval-v1-3` (`supplementary`, `category_a` — *does not require an active published core module* once registered inside `supplementaryLessonIds` or module-level handling, though note `validation.ts` currently requires parent `module-understand-aes` `status: 'published'` in `filterActiveAcademyContent` [`L2090`]!) and `lesson-prevention-system-safety` (`M5-01 v1.2.1`, `category_a`, inside `module-prevent-aes`) may enter learner view ahead of blocked clinical lessons. **Critical code boundary:** Under current [`filterActiveAcademyContent`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts#L2088-L2095), **no lesson** (`core` OR `supplementary`) is exposed to learners while its parent module (`module-understand-aes` / `module-prevent-aes`) stays `'draft'`. Thus even after external reviewers approve `A40 v1.3.3` and `M5-01 v1.2.1`, launching them without unlocking M1/M5 clinical lessons would require an explicit owner-approved architectural/curriculum scope change (e.g., dedicated published educational module or supplementary detachment), which A5 refuses to bypass unilaterally.
   - **`OWN-META-GLOSSARY`:** Confirm moving the `9` pure UI meta-glossary terms (`term-lesson`..`term-published`, flagged `withdrawal_candidate` in `META_GLOSSARY_TERM_DISPOSITIONS`) to terminal `'withdrawn'`, while retaining `term-retrieval`, `term-prevention`, and `term-housekeeping` (`ready_for_editorial_review`).
   - **`OWN-A40-LEGACY`:** Confirm transitioning legacy `lesson-active-retrieval` `v1.0.0` (and archival `v1.1.0`/`v1.2.0` drafts) to `'withdrawn'` once `v1.3.3` receives signed approval.

---

## 10. Source-Reference and Claim-Traceability Audit (`7` Tiers)

### 10.1 All `12` Bundled `sourceReferences` (`modules.ts:9585–9844`)

| Source ID | Title / Authority | T1 Bibliographic Verified | T2 Publisher / Inst. Record Located | T3 Abstract / Snippet | T4 Full Text Exists | T5 Locally Archived PDF/TXT | T6 Claim Mappings Verified | T7 Clinical Approval Still Required? |
|---|---|---|---|---|---|---|---|---|
| `source-guide-national-aes-2025` | Ministère Santé/DSSB/PNLS *Guide National AES 2025* (`28` pp.) | Yes | Yes (`santetunisie.rns.tn`) | Yes | Yes | **Yes** (`045829...F`, `.txt` `892`L) | `12` core/supp claims (`verified`) + `1` secondary (`M1-03`) | **Yes** (internal `§7.1/S12/4h-48h` contradictions open) |
| `source-dssb-arv-2022` | DSSB/PNLS *Recommandations ARV* (`2020/2022`, `48` pp.) | Yes | Yes (`santetunisie.rns.tn`) | Yes | Yes | **Yes** (`1B073E...11`, `.txt` `1,818`L) | `claim-aes-fluids-risk` (`secondary_record` on `p. 35`) | **Yes** (`2020` predates `2025` Guide) |
| `source-tunisia-privacy-law-2004-63` | *Loi organique n° 2004-63* (`27/07/2004`, INS copy) | Yes | Yes (`ins.tn`, non-*JORT*) | Yes | Yes | **Yes** (`398B4B...77`, Art. 23 PDF p. 5) | `M1-04`, `M3-01` (`verified` Art. 23 only) | **Legal/DPO JORT Check Required** |
| `source-who-handrub-poster-2009` | WHO *How to handrub?* (`2009-05-04`) | Yes | Yes (`who.int`) | Yes | Yes | **No** *(online metadata only)* | `P16-B` movements `2–7` (`verified`) | **Yes** (clinical + FR/AR anatomy) |
| `source-cdc-ppe-sequence` | CDC *Sequence PPE* (`CS250672-E`, undated; PDF 2014/2024) | Yes | Yes (`cdc.gov`) | Yes | Yes | **No** *(undated_primary_artifact)* | `P16-C` donning `1–4` / rem. `Ex.1` (`verified`) | **Yes** (not TN policy; `CR-Q05` open) |
| `source-who-post-exposure-prophylaxis-2024` | WHO *Guidelines for HIV PEP* (`2024-07-22`, `978-92-4-009513-7`) | Yes | Yes (`who.int`) | Yes | Yes | **No** *(online metadata only)* | `P16-D` prompt-eval (`verified`) | **Yes** (does not override `C-1`/`H-1`/`G-1`) |
| `source-manuel-pci-tunisie-2022` | MoH Tunisia & OMS *Manuel PCI* (`dv28-03-2022`, `173` pp.) | Yes | Yes (`santetunisie.rns.tn` apex) | Yes | Yes | **No** (`unlinked_reserve`) | `0` active (`0` claims) | **Yes** (`p. 136` erratum, obsolete `p. 146` AZT) |
| `source-roediger-butler-2011` | Roediger & Butler (`2011`), *Trends Cogn Sci* `15(1):20-27` | Yes (`DOI 10.1016/j.tics.2010.09.003`, `PMID 20951630`) | Yes | Yes | Unknown/Paywalled | **No** (`metadata_tension`) | `A40 v1.3.3` (`secondary_record`) | Editorial/bilingual sign-off only (non-clinical) |
| `source-baraketi-2026` | Baraketi et al. (`2026`), *AJIC*, `PMID 42962767` | **Conflict (`BARAKETI-DOI-CONFLICT`)** | Web snippet only | Snippet | **No** *(unobtained)* | **No** | `M4-01` (`secondary_record`, limited scope) | **Yes + Publisher Landing Page Verification** |
| `source-braiki-2019` | Braiki R. et al. (`2019`), *Santé publique* `31(4):553-559` | Yes (`10.3917/spub.194.0553`) | Yes | Partial | **No** *(unobtained)* | **No** (`unlinked_reserve`) | `0` active | N/A until unlinked reserve lifted & PDF archived |
| `source-tlili-aouicha-2020` | Tlili MA et al. (`2020`), *EMHJ* `26(11):1347-1354` | Yes (`10.26719/emhj.20.026`) | Yes | Yes | Partial | **No** (`unlinked_reserve`) | `0` active | N/A until full text archived |
| `source-tlili-aouicha-2022` | Tlili MA et al. (`2022`), *J Patient Saf* `18(5):e872-e876` | Yes (`10.1097/PTS.0000000000000961`) | Yes | Yes | Unknown/Paywalled | **No** (`unlinked_reserve`) | `0` active | N/A until full text archived |

### 10.2 `BARAKETI-DOI-CONFLICT` Investigation Result & A4 Educational Citation Tiers

- **`BARAKETI-DOI-CONFLICT` Check (Non-Speculative):** Live search lookup (`search_web`) returned evidence that DOI `10.1016/j.ajic.2025.09.020` points to *Keating et al.* (*Healthcare Worker Experiences with a Universal Gloving Intervention...*, *AJIC*), whereas `10.1016/j.ajic.2026.10.021` appeared attached to *Baraketi, Belghith et al.* (*Discontinuation of Post-Exposure Follow-Up...*, La Rabta Tunis). Because search snippets alone are NOT direct Elsevier publisher API / PubMed XML landing-page proofs and full-text PDF remains unobtained, **A5 preserves canonical `doi` omitted in `modules.ts` and `BARAKETI-DOI-CONFLICT` open** pending manual publisher/PubMed XML verification (`§6 Workstream C`).
- **A4 Educational Research Citations Audit (`7`-Tier Check):**
  - *T1–T4+ Verified Open/PubMed Educational Sources:* **Rey et al. (2019)** (*Educ Psychol Rev*, `10.1007/s10648-018-9456-4` — Segmenting meta-analysis), **Dunlosky et al. (2013)** (`10.1177/1529100612453266`), **Trumble et al. (2024)** (*Adv Health Sci Educ*, `PMC11078833`, open full text), **Van Hoof et al. (2023)** (*Nurs Educ Perspect*, `10.1097/01.NEP.0000000000001115`), **Green et al. (2018)** (`10.1080/0142159X.2018.1430354`), **Sim et al. (2022)** (`PMC9212904`), **van Gaalen et al. (2021)** (`PMC8041684`), **Weiner et al. (2017)** (`10.1186/s13012-017-0634-4`, `PMID 28715955`), **Beaton et al. (2000)** (`PMID 11124735`). *(Caveat: only those with `PMC*` URLs have OA full text verified; others rely on publisher/PubMed metadata and are never archived in `docs/evidence/sources/`, and none authorize clinical claims.)*

---

## 11. Seven-Placeholder Curriculum Assessment & Conceptual vs Protocol Alignment

### 11.1 Audit of the `7` `category_c` Placeholders (`PLANNED_CORE_SLOT_READINESS_RECORDS`)

| Slot ID | Intended Module Position | Authored Prereqs | Primary External Clinical/Legal Blockers | Safe Non-Clinical Conceptual Boundary Today | Recommended Post-R3 Production Order |
|---|---|---|---|---|---|
| `module-react-immediately-lesson-03` (`M2-03`) | Module 2, Pos `3` | `M2-01` | `CR-Q02` (`>=5` vs `5–10` vs `10–15` min flush), `C-1`, `M2-AR-SEMANTIC` | Contraindication against applying skin antiseptics inside eyes; water/saline flush concept | **1st** *(paired directly with `M2-02` rewrite)* |
| `module-consult-promptly-lesson-02` (`M3-02`) | Module 3, Pos `2` | `M3-01`, `M1-04` | `H-1` (`4h` vs `48h` conflation vs WHO `72h`), `CR-Q07` | Non-numeric *"Connaître son circuit avant l'urgence"* & non-futility beyond early hours | **2nd** |
| `module-consult-promptly-lesson-03` (`M3-03`) | Module 3, Pos `3` | `M3-01..02` | `TN-OCC-ROLE-TERMINOLOGY`, `H-1`, missing `PEP/ARV/VIH/VHB/VHC` glossary | Conceptual meaning of J0 baseline status vs post-exposure seroconversion + source privacy | **3rd** |
| `module-consult-promptly-lesson-04` (`M3-04`) | Module 3, Pos `4` | `M3-01..03`, `M1-04` | `CR-Q07`, `H-1` (`48h` CNAM circular), `TN-OCC-ROLE-TERMINOLOGY`, *JORT* `Lois 94-28 / 95-56` | Separation between clinical care privacy vs statutory `CMI`/work-injury record protection | **4th** |
| `module-understand-followup-lesson-02` (`M4-02`) | Module 4, Pos `2` | `M4-01` | `G-1 / CR-10 & G-2` (`S12` internal contradictions, `M1/M3/M4` vs `S6/S12/M6`) | Conceptual window-period reason why J0 negative does not end follow-up | **5th** |
| `module-understand-followup-lesson-03` (`M4-03`) | Module 4, Pos `3` | `M4-01..02` | `G-1 / CR-10 & G-2` (`F-1/CR-11` `>=10` vs `>100 UI/L`), `CR-Q07` | Why HBV vaccine immunity differs conceptually from curable HCV RNA monitoring | **6th** |
| `module-understand-followup-lesson-04` (`M4-04`) | Module 4, Pos `4` | `M4-01..03`, `M1-04` | `BARAKETI-DOI-CONFLICT`, `G-1 / CR-10 & G-2`, `CR-Q07` | Non-blaming adherence dialogue & medical secrecy (`Décret 2000-1985` / *Code du travail*) | **7th** |

### 11.2 Reconciling Compendium Conceptual Curriculum vs Protocol-Heavy `readiness.ts` Targets

Direct comparison reveals a structural tension between [`SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`](file:///c:/Users/User/Desktop/WAZZAAAAA3333/SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md) and `PLANNED_CORE_SLOT_READINESS_RECORDS`:
- **Authored Core Lessons (`M3-01`, `M4-01`) vs Planned Slots (`M3-02..04`, `M4-02..04`):** `M3-01` already successfully absorbed the Compendium's conceptual `"5 repères + 1 vérité"`, and `M4-01` already absorbed the Compendium's 5-dimension follow-up framework + Week-1 drop-out reasoning. Meanwhile, `readiness.ts` assigned all protocol-heavy numerical cutoffs (`4h/48h/72h`, J0/PEP physician roles, CMI, `S6/S12/M6`, `anti-HBs >100`) to `M3-02..04` and `M4-02..04`, while Compendium Pillar I's 6 units were compacted into 4 M1 slots (`P6-OQ-022` virus comparison unplaced).
- **Defensible Architectural Recommendation (§7):** Preserve strictly `19` core slots without adding a 20th core slot and without prematurely writing protocol numbers into `M3-02..04`/`M4-02..04`. When `R3` adjudications close each blocker card cleanly, author `M3-02..04` and `M4-02..04` as **conceptual mental-model lessons anchored to ratified Tunisian rules** (e.g., *why* timing/circuit preparation, *why* J0 evaluation separates nurse preparation from MD PEP decision, *why* seroconversion windows necessitate longitudinal follow-up, and *why* OHS confidentiality protects workers) rather than rote regulatory tables — keeping any detailed institutional directory or dynamic regimen tables explicitly outside Academy (`supplementary` or clinical Pillar A/B checklists as approved).

---

## 12. PFE Evaluation Methodology Critique & Refinement

Critical appraisal of [`SANAD_Research_Programme_III_Batch_2`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md), [`Batch_5`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md), and A4 §13 identifies specific methodological safeguards and corrections required for academic supervisor and CEI/ISSI defense:

1. **Governance & Zero-App-Data Separation (Preserved Non-Negotiably):**
   - Ignore/reject early superseded code drafts inside `III-B2` (`FA15IB`, proposed in-app SQLite research tables). Field evaluation must execute **strictly on offline sealed paper instruments (`SND-XXX` pseudonymous cards)** outside app storage, keeping `SANAD` SQLite untouched, zero telemetry, zero T0/T1 scores in RAM/disk, and full compliance with Tunisian *Loi organique 2004-63* + CEI + ISSI PFE + hospital DG/DRS authorizations.
2. **Sample-Size Reality Check (`N = 40–60` Is a Provisional Feasibility Target Only):**
   - Under `III-B2` G\*Power assumptions (`two-tailed α = 0.05`, `1−β = 0.80`, medium `d = 0.50`), `34` **complete matched pairs** are needed; recruiting `N = 40–60` anticipates `20–30%` T0→T2 attrition. Because no validated Tunisian SANAD pre-pilot variance (`SD_diff`) exists yet, **`N = 40–60` is a provisional operational feasibility target — NOT a confirmed powered sample size** — and exploratory subgroup analyses (`N < 60` total) carry low statistical power and high Type I inflation risk.
3. **Specific Methodological Weaknesses Corrected for Academic Defense:**
   - **Direct `Rule R11` Contradiction Caught Inside `III-B2` Draft Items:** `III-B2 L1153–1164` (*Item B2*) contains an example MCQ citing `"au moins 5 minutes"` and `"Dakin"` — directly violating current `CR-Q02` & `C-1` holds. **Mandatory Pre-Field Rule:** Zero T0/T1 items may test unsettled clinical cutoffs (`C-1`, `CR-Q02`, `G-1`, `F-1`, `H-1`), nor copy exact vignettes/names (`Amine`, `09h20`, `Salma`) from [`modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts), and **must be locked strictly to the subset of Academy lessons actually approved and published at field launch**.
   - **Primary vs Secondary Outcomes:** Define a single **Primary Outcome** — paired change in total knowledge/transfer score (`T1a − T0` and `T2 − T0` on reviewed `25–30` items) — to prevent multiplicity inflation; pre-specify **Secondary Outcomes** (`SUS >= 68`, `AIM` 1–5 acceptability, `T2/T1a` delayed retention index, unseen transfer-vignette accuracy).
   - **Statistical Analysis, Missing Data & Attrition Sensitivity:** Use paired $t$-test (if normality of differences passes Shapiro-Wilk/Q-Q inspection) OR Wilcoxon signed-rank (`W`, Hodges-Lehmann median difference, rank-biserial $r$) **always alongside exact effect sizes + `95%` confidence intervals (`p`-values alone rejected)**. Pre-specify missing-data handling: run **Complete-Case (`paired`) primary analysis PLUS Baseline-Completer vs Non-Completer sensitivity comparison** (`attrition bias` check); avoid single-mean imputation on small `N`.
   - **Ceiling Effects, Baseline Familiarity & Contamination:** Check pre-test score distribution (`mean > 80%` or item $p > 0.90$ = ceiling; `<= 20%` or $p < 0.20$ = floor) during Stage 1 cognitive pilot (`N = 5–10` + `4–6` experts, `I-CVI >= 0.78`, `κ* >= 0.74`). Capture **baseline prior AES/IPC workshop attendance** in Stage 2 baseline demographics (`T0` covariate check) to distinguish SANAD effect from prior hospital training (`familiarity bias`).
   - **French / Arabic Bilingual Comparability & Construct Equivalence:** Apply WHO / Beaton (2000) cross-cultural adaptation to T0/T1/T2 items, **record participant test-language choice (`FR` vs `AR`)**, report stratified `FR` vs `AR` baseline/delta descriptively, and perform exploratory Mantel-Haenszel / logistic **Differential Item Functioning (DIF)** checks if subgroup counts permit — flagging items whose Arabic translation alters difficulty independently of knowledge.
   - **Epistemic Inference Boundaries of Single-Group Quasi-Experimental Design:** Single-group `T0 → App → T1a → T2` (`>= 2–4` weeks) **cannot eliminate history, maturation, testing effect, or Hawthorne bias** without a randomized or waitlist control arm. Findings strictly support cognitive knowledge acquisition & interface acceptability (`Miller's Knows / Knows How`); **PFE conclusions must NEVER claim psychomotor glove/washing competence (`Shows How`), ward compliance change (`Does`), or reduced clinical AES incidence**.

---

## 13. Complete File Inventory (Inspected, Modified, Created, Deleted)

**Strict Preservation Confirmed:** `0` files deleted; `0` files outside `src/features/academy/` and `docs/` edited; `0` Git or dependency mutations.

| Status | Workspace File Path | Summary of A5 Inspection / Change |
|---|---|---|
| **Created *(Sole New File)*** | [`docs/SANAD_Academy_A5_Master_Execution_Dossier.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A5_Master_Execution_Dossier.md) | Complete Batch A5 Master Execution Dossier (`§1–§19`, sole A5 Markdown deliverable). |
| **Modified *(Pre-Existing `M`)*** | [`src/features/academy/types.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts#L12-L18) | Added `'legal_privacy'` to `ReviewEvidenceCategory` and [`AcademyReviewDomain`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts#L164-L169). |
| **Modified *(Pre-Existing `M`)*** | [`src/features/academy/modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L10312-L10316) | Added pending `'legal_privacy'` domain to [`M1-04` (`L10315`)](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L10315) and [`M3-01` (`L10755`)](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L10755) review packages (`Organic Law 2004-63 Art. 23`). |
| **Modified *(Pre-Existing `M`)*** | [`src/features/academy/validation.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts#L946-L1078) | Added `legal_privacy` conditional gate (`LEGAL_PRIVACY_PROVENANCE_CLASSES`), `contentVersion` requirement when `lesson.review.version` exists, claim-source superset check, pending-domain block on `approved`/`published`, `getAcademySourceRegistryAudit` extensions (`reviewPackagesMissingContentVersion`, `reviewPackagesMissingLegalPrivacyDomain`, `automatedPublicationEvidenceIds`). |
| **Modified *(Pre-Existing `??`)*** | [`src/features/academy/readiness.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L1163-L1295) | Reconciled reverse slot blockers (`M3-01`, `M3-04`, `M4-03`, `M4-04`) and `4` blocker `currentLifecycleStatuses` arrays (`G-1`, `H-1`, `M2-AR-SEMANTIC`, `BARAKETI`); exported `CANONICAL_BLOCKER_CROSSWALK`, `NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS`, and `getCanonicalBlockerCrosswalk()`; extended `validateAcademyReadinessRegisters()` with reverse slot-blocker check, live lifecycle check, authored review-package completeness, and `legal_privacy` alignment. |
| **Modified *(Pre-Existing `M`)*** | [`src/features/academy/__tests__/academy-content.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/academy-content.test.ts#L2441-L2560) | Updated `reviewDomains` expectations (`M1-04`, `M3-01`) and added `A5` regression test covering `legal_privacy`, omitted claim sources, missing `contentVersion`, non-clinical clinical-domain block, pending-domain promotion block, and `automatedPublicationEvidenceIds`. |
| **Modified *(Pre-Existing `??`)*** | [`src/features/academy/__tests__/readiness-audit.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts#L328-L390) | Added `A5` test verifying `CANONICAL_BLOCKER_CROSSWALK`, `NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS`, reverse slot-blocker enforcement, live lifecycle detection, register-vs-package `legal_privacy` alignment, and non-bypass of `A40 v1.3.3` / `M5-01 v1.2.1`. |
| **Inspected Only** | `docs/research/*`, `docs/SANAD_Academy_A0..A4*`, `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`, `docs/SANAD_AE4*`, `docs/SANAD_P15*`, `docs/evidence/sources/*`, `src/localization/index.ts`, `loader.ts`, `b13-infrastructure.test.ts`, `educational-animation.test.tsx`, `src/features/academy/screens/*` | Read-only forensic and evidence inspection supporting reconciliation tables. |

---

## 14. Exact Implementation Decisions and Rationale

1. **Native `'legal_privacy'` Domain Over Editorial Overloading:** Adding `'legal_privacy'` to both `ReviewEvidenceCategory` and `AcademyReviewDomain` (`types.ts`) guarantees that statutory Tunisian law lessons (`M1-04`, `M3-01` — detected programmatically via `provenanceClass === 'tunisian_law'`) cannot slip through publication gates with editorial-only sign-off. Passing `{ legalPrivacy }` conditionally keeps all purely educational or clinical-only content 100% backward compatible.
2. **Additive `CANONICAL_BLOCKER_CROSSWALK` Without Mutating `blockerRegisterSummary`:** Existing downstream contract tests assert exact equality on `audit.blockerRegisterSummary` (`10` records, `13` atomic codes, `2` grouped IDs). Exporting `CANONICAL_BLOCKER_CROSSWALK` and `NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS` separately preserves schema stability while eliminating any ambiguity across `CR-*`, `F-1`, `OWN-*`, and `DEFECT-LOC-*`.
3. **Read-Only Surface of `SANAD-A5-*` Evidence Rather Than Test-Breaking Deletion:** Historical fixture test `b13-infrastructure.test.ts:165-187` explicitly verifies state transitions against `lesson-active-retrieval` `v1.0.0`'s existing `SANAD-A5-*` array. Surfacing those exact `8` entries inside `audit.automatedPublicationEvidenceIds` prevents silent misrepresentation without breaking existing test contracts.
4. **Hardening Reverse Slot-Blocker & Blocker-Lifecycle Validation (`readiness.ts`):** Making `validateAcademyReadinessRegisters()` enforce both `slot → blocker` and `blocker → slot` plus matching live statuses across authored lessons, sections, objectives, activities, animations, and glossary terms eliminates silent register drift in all future batches.

---

## 15. Exact Verification Commands and Results

All implementation verification commands below were executed **after the final `.ts` / `.tsx` edit** (`readiness-audit.test.ts`), followed by worktree & patch integrity verification after authoring this dossier:

| Verification Check | Exact Command Executed | Exit Code | Measured Output & Scope | Explicit Limitations Disclosed |
|---|---|---|---|---|
| **Focused Academy & Localization Jest** | `npx jest src/features/academy src/localization --no-coverage --runInBand` | **`0`** | **`24 passed, 24 total` suites; `331 passed, 331 total` tests; `0` failed; `0` skipped; `0` snapshots (`39.024 s`)** | Mocked RN/Node JS runtime (`react-native-reanimated` mocked); emits pre-existing `act(...)` console warnings in `AcademyProgressScreen` / `Animated` tests. |
| **Full Repository Jest Suite** | `npm test -- --watchAll=false --runInBand` | **`0`** | **`117 passed, 117 total` suites; `1,782 passed, 1,782 total` tests; `0` failed; `0` skipped; `0` snapshots (`141.297 s`)** | Node/Jest unit & component mocks only; **does NOT execute Gradle, APK builds, Android runtime, SQLite native bindings, TalkBack, or learner comprehension**. |
| **TypeScript Typecheck** | `npm run typecheck` | **`0`** | **`0` TypeScript errors** (`tsc --noEmit`) | Static type checking only. |
| **Scoped Academy & Localization ESLint** | `npx eslint src/features/academy src/localization` | **`0`** | **`0` errors, `0` warnings** | Scoped to touched directories. |
| **Full Repository ESLint** | `npm run lint` | **`0`** | **`0` errors, `317` warnings** | Baseline pre-A5 was **`317`** warnings; Batch A5 added **`0`** warnings (`eslint .`). |
| **Git Patch Whitespace & Conflict Check** | `git diff --check` | **`0`** | **`0` whitespace errors or conflict markers** | Emits Windows LF→CRLF notices on `9` pre-existing tracked files (`android/compat*`, `AppText*`, `wave3-*`). |

---

## 16. Facts, Interpretations, Assumptions and Uncertainties

- **Directly Verified Facts:** Branch `migration/aes-guardian`, HEAD `6613859...`, `537` post-dossier worktree entries (`+1` new report only); `20` lessons (`15 draft`, `5 under_clinical_review`, `0 published`), `44` activities (`33` hinted, `11` unhinted; `43` `feedbackSpec`, `5` `clinicalBoundary`-only; `1` `activity-active-retrieval` without `feedbackSpec`), `17` review packages + `3` archival `v1.0–1.2` unpackaged lessons, `12` sources (`3` archived locally, `4` `unlinked_reserve`, `1` `unresolved_conflict`, `1` `metadata_tension`, `1` undated), `10` clinical blockers covering `13` atomic codes, `8` `SANAD-A5-*` automated evidence tags, `0` validation/readiness issues, `24/24` (`331/331`) Academy+Localization Jest, `117/117` (`1,782/1,782`) full Jest, `0` TS errors, and `317` baseline lint warnings.
- **Reasoned Interpretations:** Separating `legal_privacy` structurally from `editorial`, locking `A40 v1.3.1` vs `v1.3.3` version transparency, and auditing `Rule R11` against `III-B2` prevent both premature legal/clinical promotion and contaminated PFE field measurement.
- **Explicit Assumptions:** Human Tunisian reviewers, DPO/legal counsel, institutional CEI/ISSI, and Product Owner will supply independent written adjudications before any content promotion; future PFE evaluation will deploy only published lessons and paper `SND-XXX` packets.
- **Open Uncertainties:** Exact publisher landing-page resolution of `BARAKETI-DOI-CONFLICT`, availability of `9/12` unarchived full texts and official *JORT* copies, institutional adjudication outcomes on `C-1..H-1`/`CR-Q07`/`M2-AR-SEMANTIC`/`PEAU-SAINE-LESEE`, and native Android build blockers (`RNSVGPath`, `SanadKeystoreModule`).

---

## 17. Remaining Human Decisions and External Dependencies

1. **Owner Decisions (`3`):** Ratify `OWN-TRACK-A-GATE` (including whether Track A independent educational lessons remain held behind `'draft'` core parent modules or get an explicit published curriculum container), `OWN-META-GLOSSARY` (withdrawing `9` pure UI meta terms), and `OWN-A40-LEGACY` (retiring `v1.0.0–v1.2.0` once `v1.3.3` is signed).
2. **Written Clinical, Legal & Bilingual Adjudications (`10` Blocker Entries + `DEFECT-LOC-001..003` + `P16-C CR-Q05`):** Named Tunisian OHS/ID/ED/Ophthalmology physicians, legal/DPO counsel (*Loi 2004-63 Art. 23* *JORT*, *Lois 94-28 / 95-56*, CNAM `48h`), FR/AR medical linguists (`CR-Q07`, `M2-AR-SEMANTIC`, `L3816` `الفحص المصلي`, `PEAU-SAINE-LESEE`), and nursing educators.
3. **Bibliographic & Media Prerequisites:** Archive `9/12` missing primary PDFs (especially `Baraketi 2026` DOI/PDF landing page, `Manuel PCI 2022`, `WHO PEP 2024`, `CDC PPE`, `WHO 2009`); resolve `RM-0.4` (`P15` video artist/animator + APK budget).
4. **PFE Field Clearances:** Approved supervisor protocol + CEI + ISSI Comité PFE + Hospital DG/DRS access + verified non-contaminated French/Arabic `25–30` item test bank.

---

## 18. Risks and Next-Phase Recommendations

| Priority | Risk Addressed | Concrete Recommended Next Step | Objective Exit Criterion |
|---|---|---|---|
| **P0 — Immediate** | Track A Baseline Freeze Drift (`v1.3.1` vs `v1.3.3`) | Refresh `A40` frozen baseline export to exact `v1.3.3` SHA-256 + circulate Track A (`A40 v1.3.3` + `M5-01 v1.2.1` + `term-retrieval`) and legal (`M1-04 v1.2.1` `legal_privacy`) packets to named external reviewers. | Signed `editorial`, `nursing_educational`, `bilingual_linguistic`, and (`M1-04`) `legal_privacy` approvals + written `OWN-*` rulings. |
| **P1 — Next** | Clinical & Terminological Bottleneck (`11` core `category_b` + `7` `category_c`) | Adjudicate `10` blocker decision cards + archive remaining `9/12` full-text PDFs (`Baraketi 2026`, *JORT* `2004-63`) under `docs/evidence/sources/`. | Signed written clinical/legal/linguistic rulings stored under `docs/evidence/reviews/`; `0` unresolved `BARAKETI` or `Loi 2004-63` ambiguities. |
| **P2 — Wave 3 Authoring** | Empty `7` Placeholders, `M2-02` Stub & `17` Missing Glossary Terms | Only **after** P1 written sign-offs: replace `"هذه المتابعة"` (`M2-01`), rewrite `M2-02`, author `M2-03` → `M3-02..04` → `M4-02..04` as conceptual mental models bound to ratified rules, resolve `3` `P25` orphans, author approved `17` glossary stubs. | `19/19` core slots + clinical glossary pass `validateAcademyContent()` + `validateAcademyReadinessRegisters()` (`0` issues). |
| **P3 — Pre-Field & Media** | PFE Contamination (`III-B2` hold items) & Offline Media Gate | Construct finalized `Rule R11`-isolated T0/T1/T2 + transfer vignettes aligned strictly to published modules; obtain CEI/ISSI/DG-DRS sign-off + Stage 1 Think-Aloud (`N=5–10`). Separately pursue `RM-0.4` / `P15` video production & Android native acceptance (`RNSVGPath`). | Validated Stage 1 `I-CVI >= 0.78` instrument + clean physical Android build prior to Stage 2 PFE data collection (`N=40–60`). |

---

## 19. Final Disposition

**Batch A5 — Governance Reconciliation, Evidence Integrity & External Review Readiness is `Completed with limitations`.**

All technical, validation, readiness, evidence-crosswalk, and test obligations within authorized non-clinical scope succeeded cleanly after the final edit (`24/24` focused suites / `331/331` tests; `117/117` full Jest suites / `1,782/1,782` tests; `0` TypeScript errors; `0` ESLint errors / `317` unchanged repo warnings; `0` readiness/validation issues; `loadBundledAcademy()` strictly fail-closed at `0` published lessons). Publication, clinical approval, bibliographic resolution of `BARAKETI-DOI-CONFLICT`, `9/12` full-text archival, `P15` video rendering, and physical Android/PFE field evaluations remain **honestly open** pending external human authorities and institutional approvals.
