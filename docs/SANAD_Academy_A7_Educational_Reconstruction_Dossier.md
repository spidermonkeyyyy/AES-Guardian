# SANAD ACADEMY — A7 MASTER EXECUTION DOSSIER
## Educational Reconstruction, Pedagogical Excellence, Bilingual/Visual Remediation & P15 Pilot Specification

**Programme:** SANAD Academy Excellence  
**Batch:** A7 — Educational Reconstruction & Excellence  
**Execution Agent:** Antigravity  
**Repository:** [`c:/Users/User/Desktop/sure/AES-Guardian-phase0.2`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2)  
**Verified Branch & HEAD:** `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Worktree Baseline & Preservation:** `538` pre-existing dirty entries preserved untouched before A7 (`0` prior user/owner files reverted, staged, committed, reset, cleaned, or deleted; `539` entries post-dossier with **this single new Markdown report added**)  
**Deliverable Rule Compliance:** Strictly **ONE** new Markdown report created for Batch A7 ([`docs/SANAD_Academy_A7_Educational_Reconstruction_Dossier.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A7_Educational_Reconstruction_Dossier.md)). Note that pre-existing [`docs/SANAD_A7_ACADEMY_VISUAL_ACTIVITY_REPAIR_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A7_ACADEMY_VISUAL_ACTIVITY_REPAIR_REPORT.md) (`2026-12-11`) belongs to an earlier visual-activity infrastructure repair batch and was preserved untouched.

---

## 1. Executive Summary & Live A7 Disposition

Batch A7 converted the findings of A0–A6 into targeted, verified educational, structural, bilingual, visual-legend, and governance improvements across SANAD Academy while leaving **all** clinical, legal, curriculum, offline, and publication boundaries intact:

1. **Full Educational Upgrade Across Authored Core Modules (`M1`, `M2`, `M3`, `M4`, `M5`) & `P14`:**
   - Replaced **all `4` remaining trivial core `true_false` activities** (`M1-02`, `M2-01`, `M3-01`, `M4-01`) with nuanced, scenario-grounded **4-option `mcq`s** featuring diagnostic distractors, FR/EN/AR hints, option-level explanations, and full 6-part `feedbackSpec` cards (`0` core `true_false` remain).
   - Strengthened **`M1-01`–`M1-04`**, **`M2-01`**, **`M2-02`**, **`M2-04`**, **`M3-01`**, **`M4-01`**, **`M5-02`**, **`M5-03`**, and supplementary **`P14`** (`46` total activities, up from `44`, after adding bedside `scenario_branch` transfer exercises to `M5-02` and `M5-03`; `37/46` hinted = `80.4%` up from `33/44`; `45/46` with `feedbackSpec` = `97.8%`; `clinicalBoundaryOnlyActivityIds` reduced from `5` to strictly the `3` quarantined P25 orphans).
   - Wired missing conceptual prerequisite links (`M2-01` -> `objective-aes-routes`; `M2-02` & `M2-04` -> `objective-exposure-route-boundary`) and kept **`M5-01 v1.2.1`** and **`A40 v1.3.3`** completely frozen for Track A (`OWN-TRACK-A-GATE`).
2. **Learner-Facing Cleanliness & Safe Bilingual Fixes Verified:**
   - Removed all leaked internal audit/blocker codes (`PEAU-SAINE-LESEE`, `BARAKETI-DOI-CONFLICT`, `TN-OCC-ROLE-TERMINOLOGY`, `M2-AR-SEMANTIC`, `CR-Q07`, `CR-Q08`, `CR-21`, `C-1`, `CR-Q02`, `H-1`, `G-1/CR-10`) and raw conflicting Baraketi AJIC DOIs (`10.1016/j.ajic.*`) from **every learner-facing section, activity, and SVG legend** ([`modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) + [`AcademyStaticImageView.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/components/AcademyStaticImageView.tsx)), replacing them with clear plain-language clinical/legal boundaries while retaining every blocker code inside internal governance registers, claim mappings, and review packages.
   - Fixed the verified non-clinical bilingual/typographical errors: [`pillarB.percutaneous`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts#L1719) (`'Pércutanée'` -> `'Percutanée'`), `M1-02` Arabic referent role drift (`'للطبيب المقيم'` -> `'للطبيب المرجعي'`), `M2-01` Salma/`سلمى` character parity across FR/EN/AR, `M3-01` French infinitive parallelism (`'Rassembler les...'`), and `M4-01` `'Se fühlen bien'` -> `'Se sentir bien'`.
   - **Strict Protection Preserved:** `M2-01` still retains **`"هذه المتابعة"` verbatim in live `body.ar`**, with the proposed `"هذا التمييز"` correction packaged strictly for signed clinical + FR/AR review (§7.2). All `3` Arabic terms for *percutaneous*, mixed `CR-Q07` terminology (`التصريح`/`البلاغ`), all `7` Category C placeholders (`M2-03`, `M3-02..04`, `M4-02..04`), and all `3` P25 orphaned `image_hotspot` activities remain untouched/blocked pending human authority.
3. **Preproduction Deliverables & Governance Readiness Completed:**
   - Authored the complete **`P6-OQ-022`** viral comparison decision brief (§4.2), post-ruling **`M2-02`** ordering+vignette spec (§5.2), full educational specifications for all **`7` Category C placeholders** (§5.3 & §6.2), **P15-V1 complete handrub pilot specification** + `P15-V2..V4` refinements (§9), and **`5` 7-field Owner Decision Packages** (§11).
   - Preserved the PFE evaluation primary endpoint **$\text{Total Knowledge Score}_{T1a} - \text{Total Knowledge Score}_{T0}$** and **`Rule R11`** quarantine (§12).
4. **Honest Publication & Media Truth:**
   - **`loadPublishedAcademyContent()` exposes `0` lessons, `0` modules, `0` glossary terms, and `0` animations to learners today.**
   - **`0` finished animated video files (`.mp4`, `.mov`, `.webm`) or caption tracks (`.srt`, `.vtt`) exist in the repository** (`ACADEMY_MEDIA_B17_SEAM.getAvailability()` returns `{ status: 'unavailable', reason: 'b17-not-ready' }`).
   - **Post-final-edit automated checks passed `100%`:** `inspect_academy.ts` (`validationIssues: []`, `readinessIssues: []`), Academy + Localization Jest **24/24 suites (`333/333` tests)**, Full-Repo Jest **117/117 suites (`1,784/1,784` tests)**, `tsc --noEmit` (`0` errors), targeted ESLint (`0` errors / `0` warnings), full-repo ESLint (`0` errors / `317` unchanged pre-existing warnings), and `git diff --check` (`0` errors). Automated checks verify structural integrity and regression locks; they **never** constitute clinical, bilingual, legal, or educational publication approval.

---

## 2. Mandatory Research Corpus, Reconciliations & External Evidence

### 2.1 Internal Governance & Historical Sources Inspected

| Source / Artifact | Path / Location | Verification Scope | Key Findings & Honest Limitations |
|---|---|---|---|
| **Software Blueprint (`v1`)** | [`SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`](file:///C:/Users/User/Desktop/WAZZAAAAA3333/SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md) | 100% read (`L1–9602`) | Freezes `5` categories, `19` core slots, offline SQLite exclusion for Academy (`no migration 18`), `P4-DEC-01..26`, `P5-DEC-01..23`, `P6-OQ-01..28`, `B13–B17`, and APK/Android deferral until Academy excellence finishes (`B22`). |
| **Academy Compendium (`v2`)** | [`SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`](file:///C:/Users/User/Desktop/WAZZAAAAA3333/SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md) | 100% read (`L1–7174`) | Maps conceptual Pillars I–IV curriculum (6 historical Pillar I units including HIV/HBV/HCV biology), Binôme quarantine (`BIN-AES-01..08`), PIV-01..11, and Programme IV pruning of uncalibrated telemetry/FSRS math. |
| **Programme I** | *Not present in repository or desktop bundle* | **ABSENT** | **Never reconstructed, guessed, or inferred.** Historical gaps prior to Programme II remain explicit unknowns. |
| **Academy A0–A6 Dossiers & Roadmaps** | [`Audit`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Comprehensive_Excellence_Audit.md), [`Roadmap`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Master_Completion_Roadmap.md), [`A4`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A4_Master_Execution_Dossier.md), [`A5`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A5_Master_Execution_Dossier.md), [`A6`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A6_Educational_Excellence_Dossier.md), [`A7 Visual Repair`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A7_ACADEMY_VISUAL_ACTIVITY_REPAIR_REPORT.md) | Inspected directly | Reconciled A6 live metrics (`44` activities, `33` hints, `4` core `true_false`, leaked blocker codes, `T1a − T0` primary endpoint & `Rule R11` quarantine) against live TypeScript bundle. |
| **P15 & P16 Preproduction / Visual Docs** | [`P15-A`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P15_A_VIDEO_PRODUCTION_FOUNDATION_REPORT.md), [`P15-B`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P15_B_PRODUCTION_TOOLCHAIN_QUALIFICATION_REPORT.md), [`P16-B`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P16_B_HAND_HYGIENE_EDUCATIONAL_ANIMATION_REPORT.md), [`P16-D`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P16_D_IMMEDIATE_EXPOSURE_RESPONSE_ANIMATION_REPORT.md) | 100% read | Confirms FFmpeg `9.0` + `IBM Plex Sans`/`Arabic` fonts exist locally; zero runnable 2D animation software (`Harmony`/`Blender`/`Krita`/`OpenToonz`/`Kdenlive`) is installed locally; P16 SVGs use static hand outlines with directional arrows and do not substitute for continuous P15 video. |
| **Programmes II–III & Registers** | `docs/research/master-synthesis/*`, `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_2*` | Reconciled via A5/A6 & live [`readiness.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts) | Governs `CR-*`, `H-1`, `G-1`, `C-1`, `PEAU-SAINE-LESEE`, `Rule R11`, and paper-only `SND-XXX` evaluation packets. |

### 2.2 External & Registry Evidence Audit (`12` Registered Sources)

Extracted directly from `BUNDLED_ACADEMY_CONTENT.sourceReferences` after final A7 edits:

| Source ID | Authority / Title | Date / Status | Verification Tier | Scope Supported & Critical Limitation |
|---|---|---|---|---|
| `source-guide-national-aes-2025` | Ministère de la Santé Publique / DSSB / PNLS — *Guide National sur la Prévention et la Prise en Charge des AES* | `2025` (`archived_local_artifact`) | **Tier 1 (`verified_primary_artifact`)** · SHA-256 `0458291F3EAF...` | Highest Tunisian national AES authority (def p. 6, immediate care/reporting pp. 13/24, follow-up §§7.4/7.6 pp. 17/19, prevention §§8/8.3/8.4 pp. 21–22, viral transmission risks pp. 10–11). Contains internal timeline contradictions (`H-1`, `G-1`) awaiting clinical adjudication. |
| `source-dssb-arv-2022` | DSSB / PNLS — *Recommandations d’utilisation des antirétroviraux* | `2020` internal / `2022` PDF (`archived_local_artifact`) | **Tier 1 (`verified_primary_artifact`)** · SHA-256 `1B073E6509F4...` | Supports HIV-PEP excluded fluid context (Ch. VI.2, p. 35); predates 2025 Guide and does not generalize to HBV/HCV without Tunisian clinical sign-off. |
| `source-tunisia-privacy-law-2004-63` | République tunisienne (INS copy) — *Loi organique n° 2004-63* | `2004-07-27` (`archived_local_artifact`) | **Tier 1 (`verified_primary_artifact` INS PDF; JORT facsimile unverified)** | Supports confidentiality duty of data controllers/agents (Art. 23, PDF p. 5); does **not** establish AES filing routes, CNAM deadlines, or standalone minimization mandates. |
| `source-who-handrub-poster-2009` | WHO — *How to handrub?* poster | `2009-05-04` (`verified_metadata_online`) | **Tier 2 (`verified_primary_artifact` online metadata)** | Supports strictly movements 2–7; SANAD intentionally excludes duration (20–30 s overall), dosing volume, handwashing, and drying until clinical review. |
| `source-who-post-exposure-prophylaxis-2024` | WHO — *Guidelines for HIV post-exposure prophylaxis* (`ISBN 978-92-4-009513-7`) | `2024-07-22` (`verified_metadata_online`) | **Tier 2 (`verified_primary_artifact` online metadata)** | Supports general prompt-evaluation context; not Tunisian policy and excluded from prescribing PEP drugs or regimens in SANAD. |
| `source-cdc-ppe-sequence` | US CDC — *Sequence for Putting On and Removing PPE* (`CS250672-E`) | **`undated_primary_artifact`** (`verified_metadata_online`) | **Tier 2 (undated PDF metadata 2014/2024)** | Supports CDC donning steps 1–4 & Example 1 removal (non-respirator); not Tunisian policy and excludes respirators / Example 2. |
| `source-roediger-butler-2011` | Roediger III & Butler — *Trends in Cognitive Sciences*, 15(1):20–27 | `2011` (`verified_metadata_online`) | **Tier 3 (`metadata_tension` / `verified_secondary_record`)** | General active retrieval-practice evidence; no local full-text PDF archived; proves neither SANAD retention nor clinical competence. |
| `source-baraketi-2026` | Baraketi E. et al. — *AJIC*, online `2026-10-30`, `PMID 42962767` | `2026` (`reported_url_only`) | **Tier 4 (`unresolved_conflict`: `BARAKETI-DOI-CONFLICT`)** | Supports Tunisian discontinuation context conceptually from abstract only; incompatible AJIC DOIs (`10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`) remain intentionally unasserted. |
| `source-manuel-pci-tunisie-2022` | MSP / OMS — *Manuel : Prévention et contrôle des infections associées aux soins en Tunisie* (`dv28-03-2022`) | `2022` (`verified_metadata_online`, `unlinked_reserve`) | **Tier 2 (`reserve`)** | Reserved; documents collegial local AES procedure (§2.2 p. 142) and Tableau 24 p. 145 (`HBV 30%`, `HCV 3%`), noting p. 136 printing erratum swapping HBV/HCV and obsolete p. 146 AZT box. |
| `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022` | Peer-reviewed Tunisian reporting/safety culture studies | `2019`, `2020`, `2022` (`unlinked_reserve`) | **Tier 3 (`verified_secondary_record`, abstract/metadata)** | Declared research reserve context only (`undeclaredUnlinkedSourceIds: []`). |

---

## 3. Quantitative & Structural Before/After Ledger (`baseline_a7.json` -> `post_a7_inspect.json`)

Measured programmatically on live `BUNDLED_ACADEMY_CONTENT` before edits (`baseline_a7.json`) and after final A7 edits (`post_a7_inspect.json`, `validationIssues: []`, `readinessIssues: []`):

| Metric | A6 / Pre-A7 Baseline | Post-A7 Live State | Live Published Learner Runtime | Delta & Verification Meaning |
|---|---|---|---|---|
| **Modules** | `5` (`all draft`) | **`5`** (`all draft`) | **`0`** | Strictly preserved 5-category curriculum (`M1`..`M5`). |
| **Core Curriculum Slots** | `19` (`12` authored, `7` placeholders) | **`19`** (`12` authored, `7` placeholders) | **`0`** | `4+4+4+4+3` (`category_a: 1`, `category_b: 11`, `category_c: 7`); zero 20th core slot added. |
| **Total Authored Lessons** | `20` (`15 draft`, `5 under_clinical_review`) | **`20`** (`15 draft`, `5 under_clinical_review`) | **`0`** | Zero auto-promotion (`published: 0`). Versions updated for reconstructed lessons only (`M5-01 v1.2.1` & `A40 v1.3.3` untouched). |
| **Objectives** | `20` (`15 draft`, `5 under_clinical_review`) | **`20`** (`15 draft`, `5 under_clinical_review`) | **`0`** | Added prerequisite chain links (`objective-aes-routes` -> `M2-01` -> `M2-02` & `M2-04`) and updated `M2-02`/`P14` objective metadata versions. |
| **Total Activities** | `44` (`39 draft`, `5 under_clinical_review`) | **`46`** (`41 draft`, `5 under_clinical_review`) | **`0`** | **`+2`** new ungraded `scenario_branch` activities (`M5-02` & `M5-03`). Types: `18 mcq`, `11 scenario_branch`, `9 matching`, `2 multi_select`, `2 constructed_recall`, `1 ordering` (archival `A40 v1.2.0`), `3 image_hotspot` (P25 orphans), **`0` `true_false`**. |
| **Core Binary `true_false` Count** | `4` (`M1-02`, `M2-01`, `M3-01`, `M4-01`) | **`0`** (`100%` eliminated) | N/A | All `4` upgraded to 4-option discriminating MCQs (`25%` chance floor, diagnostic distractors, full `feedbackSpec`). |
| **Hint Coverage (`activity.hint`)** | `33 / 44` (`75.0%`) | **`37 / 46`** (`80.4%`) | N/A | Added hints to `M2-02`, `P14`, and both new M5 scenarios. Remaining `9` unhinted = `3` P25 orphans + `6` archival `A40 v1.0–1.2` items (`100%` across all active core + `A40 v1.3.3` + `P14`!). |
| **`feedbackSpec` Coverage** | `43 / 44` (`5` boundary-only) | **`45 / 46`** (**`3` boundary-only**) | N/A | Upgraded `M2-02` and `P14` to full 6-part `feedbackSpec`; sole non-`feedbackSpec` item remains intentional legacy `activity-active-retrieval v1.0.0`; `clinicalBoundaryOnlyActivityIds` now holds strictly the `3` P25 orphans. |
| **SVG Visual Legends & Learner Prose** | Leaked internal blocker IDs & AJIC DOIs | **`0` leaked internal codes/DOIs** | **`0`** | Enforced by automated regex sweep in [`readiness-audit.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts) & [`ae3-image-assets.test.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/ae3-image-assets.test.tsx). |
| **Review Packages & Blocker Integrity** | `17` packages / `10` entries (`13` codes) | **`17` packages / `10` entries (`13` codes)** | N/A | `reviewPackagesWithVersionMismatch: []`, `reviewPackagesMissingLessonVersion: []`, `m104Consistent: true`. |
| **Glossary & P15 Video Assets** | `28` terms (`0` pub); `0` MP4/SRT/VTT | **`28` terms (`0` pub); `0` MP4/SRT/VTT** | **`0`** | `14 draft`, `14 under_clinical_review`, `17 MISSING_CLINICAL_GLOSSARY_SLOTS`; `b17-not-ready`. |

---

## 4. Workstream A — Module 1 Reconstruction (`M1-01..M1-04`) & `P6-OQ-022` Brief

### 4.1 Lesson-by-Lesson Educational Changes in Module 1

| Slot & Lesson ID | Version (Before -> After) | Concrete Educational, Structural & Terminology Improvements in A7 | Preserved Clinical/Legal Holds & Next Required Gate |
|---|---|---|---|
| **M1-01** `lesson-aes-definition` | `1.1.0 -> 1.2.0` (`6m`, `draft`) | Deepened the conceptual contrast between **Exposition ≠ Infection ≠ Maladie** across prose and comparison cards (`aes-concept-trio` SVG retained) so learners grasp why blood contact can justify immediate reporting without implying inevitable seroconversion or illness. | `PEAU-SAINE-LESEE` (Cat B); awaiting named Tunisian clinical + bilingual FR/AR + educational review. |
| **M1-02** `lesson-aes-routes-categories` | `1.1.0 -> 1.2.0` (`6m`, `draft`) | Converted lead `activity-aes-routes` from binary `true_false` to a **4-option discriminating MCQ** covering percutaneous, mucosal, damaged skin, and doubtful intact micro-lesion triage; fixed Arabic **`"للطبيب المقيم"` -> `"للطبيب المرجعي"`** (`activity-aes-routes-matching` & M1-02 feedback); removed `PEAU-SAINE-LESEE` / `CR-Q07` codes from learner warnings while keeping plain-language clinical adjudication caveat. | `PEAU-SAINE-LESEE`, `CR-Q07` (Cat B). |
| **M1-03** `lesson-aes-fluids-and-risk` | `1.1.1 -> 1.2.0` (`6m`, `draft`) | Added explicit conceptual boundary in explanation covering **other body fluids / visually ambiguous mixtures** (`sang visible`, `liquides biologiques spéciaux / aspect incertain`) alongside DSSB HIV-PEP nuance; upgraded `activity-aes-fluids-matching` from binary 2-bucket to **3 distinct target categories** (`Sang visible / contexte hématique` vs `Fluide clair non hématique` vs `Liquide spécial / aspect douteux -> documenter & avis`), cutting guessing odds and teaching uncertainty escalation. | `PEAU-SAINE-LESEE` (Cat B); secondary DSSB p. 35 scope requires Tunisian clinical sign-off before adding named CSF/amniotic/synovial rules. |
| **M1-04** `lesson-aes-exposure-and-reporting` | `1.2.1 -> 1.2.2` (`7m`, `draft`) | Deduplicated repeated boilerplate phrasing across `introduction`, `explanation`, and `lesson-aes-reporting-source` (reconciled `readiness.ts` entries to `v1.2.2`) while **strictly preserving `[Nom du patient]`, `[Numéro de chambre]`, `[Information médicale confidentielle]` placeholders** and non-identifying privacy modeling. | **`CR-Q07`**, **Organic Law 2004-63 Art. 23 *JORT* `legal_privacy`** review, and Module 1 clinical bundle dependency (**Category B**). |

### 4.2 Decision Brief for `P6-OQ-022` — Reconciling Module 1 Viral Risk Differentiation Without Expanding the 19 Core Slots Unilaterally

| Decision Element | Exact Specification for SANAD Product & Clinical Owner |
|---|---|
| **1. Educational Gap** | Compendium v2 Appendix A (`Pillar I`, Units 1–6) included viral transmission probability comparison (`HIV ~0.3%`, `HCV ~3%`, `HBV ~30%` percutaneous rates, citing *Guide National AES 2025 pp. 10–11*), explaining **why** immediate reporting, HBV vaccine immunity, and timely medical evaluation matter clinically. When Pillar I was compressed into `4` M1 core slots (`M1-01..M1-04`), viral pathogen comparison had no dedicated home, leaving a motivational blind spot before Module 3 (`Consulter`) and Module 4 (`Suivi / VHB`). |
| **2. Authoritative Evidence & Known Erratum** | **Verified primary sources available locally/in registry:** (i) *Guide National AES 2025* (`source-guide-national-aes-2025`, SHA-256 verified) pp. 10–11 documents Tunisian viral risk context; (ii) *Manuel PCI Tunisie 2022* (`source-manuel-pci-tunisie-2022`, reserve) **Tableau 24 p. 145** records standard average transmission figures (`HBV 30%`, `HCV 3%`, `HIV 0.3%`) while explicitly documenting a **printing erratum on printed p. 136** that accidentally swaps HBV and HCV! No clinical risk calculator or individual percentage prediction may be built from population averages. |
| **3. Proposed Options & Trade-Offs** | **Option A — Reorganize inside existing `4` M1 slots (Recommended if 19-slot freeze holds):** Integrate a short, bounded comparative table/visual inside `M1-03` (refactoring `M1-03` to *"Fluids & Comparative Pathogen Context"* without exceeding 8–9 sections) linking fluid presence directly to *why* HIV/HBV/HCV differ (preventable HBV vaccine barrier, treatable HCV surveillance, urgent HIV PEP evaluation) — preserves strictly `19` core slots, zero schema churn, modest added reading load (`+1 min`).<br>**Option B — Authorize a 5th core slot (`M1-05`) bringing Academy to `20` slots:** Highest conceptual breathing room cleanly separating fluids (`M1-03`) from viral biology (`M1-05`), **but requires formal Owner Exception to Blueprint `P4-OD-01` (`19` core slot ceiling)**.<br>**Option C — Add an ungraded supplementary Module 1 companion lesson:** Avoids changing the 19-slot count, yet risks making viral biology feel optional rather than foundational. |
| **4. Consequences & Safety Guardrails** | Under every option, SANAD must state explicitly that `~0.3% / ~3% / ~30%` are population epidemiological benchmarks for percutaneous exposure—**never** an automated personal risk calculator or diagnostic assurance (`Rule R11` & clinician-only evaluation). |
| **5. Exact Owner Decision Needed (`P6-OQ-022`)** | Written Owner authorization selecting **Option A (within 4 M1 slots)** vs **Option B (explicit `19 -> 20` slot exception)** + signed Tunisian clinical validation confirming exact FR/AR phrasing from *Guide 2025 pp. 10–11* (and guarding against *Manuel PCI 2022 p. 136* erratum). |

---

## 5. Workstream B — Module 2 Reconstruction (`M2-01..M2-04`) & `P25` Disposition

### 5.1 Live Changes Performed in Module 2 (`M2-01`, `M2-02`, `M2-04`)

- **`M2-01` (`lesson-immediate-response-boundary`, `v1.1.0 -> v1.2.0`):**
  - Linked `objective-exposure-route-boundary.prerequisiteObjectiveIds = ['objective-aes-routes']`, closing the missing pedagogical bridge from Module 1 (`M1-02`) to Module 2.
  - Replaced binary `activity-exposure-route-boundary` (`true_false`) with a **4-option scenario MCQ** testing portal-vs-self-medication boundaries; harmonized **`Salma` / `سلمى`** name visibility inside `m201-scenario-start` across FR, EN, and AR; removed `(C-1)` / `(CR-Q02)` / `M2-AR-SEMANTIC` raw codes from learner text & SVG legend while preserving clean plain-language clinical boundaries.
  - **CRITICAL:** **`"تساعد هذه المتابعة في التقييم المهني..."` in `body.ar` was preserved 100% verbatim** as required pending external clinical + FR/AR sign-off!
- **`M2-02` (`module-react-immediately-lesson-02`, `v1.0.0 -> v1.1.0`, `4m`):**
  - Linked `objective-skin-percutaneous-wash.prerequisiteObjectiveIds = ['objective-exposure-route-boundary']`.
  - Upgraded from a sparse 4-section skeleton into a coherent **6-section** bounded learning experience (`curiosity` -> clarified title *"Premiers gestes après piqûre ou peau lésée : périmètre encadré"* -> structured explanation -> `summary` -> `reference_card`) without inventing ANY unapproved wash timings, antiseptics, or `C-1`/`CR-Q02` parameters.
  - Rewrote `activity-skin-percutaneous-wash` from a trivial 2-option PDF-quoting MCQ (unhinted, `clinicalBoundary`-only) into a **4-option boundary MCQ** (`hint` + option explanations + full `feedbackSpec` with `rationale`, `correctiveTakeaway`, `retryGuidance`, `clinicalBoundary`), removing it cleanly from `clinicalBoundaryOnlyActivityIds`.
- **`M2-04` (`module-react-immediately-lesson-04`, `v1.1.0 -> v1.2.0`):**
  - Linked `objective-prohibited-gestures.prerequisiteObjectiveIds = ['objective-exposure-route-boundary']`.
  - Added an **explicit educational boundary note** in `lesson-react-immediately-lesson-04-source` referencing supplementary **`P16-D`** (`lesson-immediate-exposure-response`, `under_clinical_review`) for visual prohibited gestures + caustic agents without falsely asserting clinical approval or resolving **`C-1`** silently.
  - Replaced the unrealistic distractor `avoid-no-listed-actions` in `activity-prohibited-gestures` with **`avoid-calm-pause-report`** (testing learners against a plausible urgent action rather than a mechanical negation) and stripped raw `C-1`/`CR-Q02` codes from learner copy.

### 5.2 Proposed Review Artifacts & Category C / P25 Specifications (Dossier Only)

#### A. Proposed External Review Package Correction for `M2-AR-SEMANTIC` (`M2-01`)
*Not applied to live code (`body.ar` remains frozen on `"هذه المتابعة"` until signed off):*
- **Target Field:** `lesson-immediate-response-boundary-explanation.body.ar`
- **Live Frozen Defect:** `"تساعد هذه المتابعة في التقييم المهني، ولا تختار بحد ذاتها تقنية علاجية أو مدة أو دواء."` (*"this follow-up..."* — erroneously points to M4 follow-up).
- **Proposed Replacement Requiring Bilingual + Clinical Sign-Off:** `"يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاتها تقنية علاجية أو مدة أو دواء."` (`"هذا التمييز"` = *"this distinction"*, matching FR `"Cette distinction"` / EN `"This distinction"` verbatim in gender/grammar: *`تختار` -> confirm `'لا يختار بحد ذاته'` agrees grammatically with masculine `'التمييز'`!*).
- **Required Sign-Offs:** Named Tunisian clinical reviewer + qualified Arabic/French medical linguist under `lessonReviewPackages` (`contentVersion` bump upon application).

#### B. Post-Ruling `M2-02` Interactive Ordering + Clinical Vignette Activity Specification (Blocked Pending `C-1` & `CR-Q02`)
Once Tunisian clinical authority adjudicates `C-1` (exact soap/water/antiseptic sequence, contact duration, contraindicated caustics) and `CR-Q02`:
1. **Replaced Meta-Textual Objective -> Procedural Nursing Objective (`apply`):** Guide the nurse from exposure interruption through approved local cutaneous cleansing and handover.
2. **Shuffled `ordering` Activity (`OrderingActivityRenderer` — already shuffles deterministically via `ordering-utils.ts`):**
   - `4–5` source-approved sequential steps (e.g., *Interrupt sterile gesture / secure sharp safely -> Gentle washing with soap & clean running water -> Thorough clean-water rinse -> Gentle drying -> Approved non-caustic antisepsis `[Exact agent/duration filled strictly from C-1 sign-off]`*).
   - Item-level `feedbackSpec` explaining *why* skipping water rinsing or squeezing/scrubbing harshly undermines safe local decontamination.
3. **Transfer `scenario_branch` Vignette (`Salma` / Ward Draw):**
   - Presents realistic pressure during syringe recapping/venipuncture, testing whether the learner stops immediately, chooses approved running water/antiseptic steps rather than alcohol burn/squeeze myths, and notifies promptly.

#### C. `M2-03` (`module-react-immediately-lesson-03`) — Category C Placeholder Educational Specification
Preserved strictly as Category C placeholder (`planned_slot`, `0` authored sections/activities). Ready-to-author curriculum blueprint once blockers close:
- **Intended Learning Outcome:** Recognize immediate safe ocular/mucous-membrane exposure care (abundant gentle flushing with clean running water or physiological saline; strict prohibition of soap, Dakin/bleach, or dermal antiseptics on eye/mucosa; removal of contact lenses only per clinical guidance) and prompt specialist escalation.
- **Required Prerequisite:** `objective-exposure-route-boundary` (`M2-01`) + `objective-aes-routes` (`M1-02`).
- **Hard Clinical & Bilingual Blockers (`CR-Q02`, `C-1`, `M2-AR-SEMANTIC`):** Must resolve conflicting ocular irrigation duration (`>=5` vs `5–10` vs `10–15 min`), approved solution wording (`eau courante` vs `sérum physiologique` `'المحلول الملحي'`), and AR `'شطف'` vs `'غسل'`.
- **Planned Pedagogy & Exit Criterion:** Eye-direction lateral rinse SVG + 1 interactive 4-step `ordering` / `scenario_branch` (resolving splash during bronchial suctioning) + clinical, bilingual, and nursing-educational approvals.

#### D. Disposition Recommendation for `P25` 3 `image_hotspot` Activities
| P25 Activity ID (`under_clinical_review`, Excluded From All Lessons) | Candidate Parent Lesson(s) | Current Educational & Clinical Gaps | Concrete A7 Recommendation |
|---|---|---|---|
| `activity-p25-hand-rub-palm` | `lesson-hand-hygiene-rubbing-movements` (`P16-B`) / `M5-02` | Redundant static outline hotspot for movement 2 alone (`clinicalBoundary`-only `feedbackSpec`, `hint: false`, overlaps `P15-V1` video pilot & `P16-B` 6-scene SVG). | **Hold orphaned under `under_clinical_review` (`keep excluded`)** until `P16-B` passes clinical sign-off; then either expand into multi-step anatomy-spotter across all 6 WHO movements (`3–7` too!) or withdraw cleanly via editorial disposition. |
| `activity-p25-ppe-cuff` | `lesson-ppe-donning-doffing-cdc-example-1` (`P16-C`) / `M5-02` | Targets a single glove-cuff overlap check on simplified vector art while `P16-C` covers 10 full donning/doffing scenes with an animation-only review package (`clinicalBoundary`-only, `hint: false`). | **Hold orphaned pending `CR-Q05` & `P16-C` sign-off**; attach to `lesson-ppe-donning-doffing-cdc-example-1` (as a formative visual check after adding hints & diagnostic `feedbackSpec`) **only if** P16-C clinical & art-clarity review confirms cuff geometry cleanly. |
| `activity-p25-exposure-wash` | `module-react-immediately-lesson-02` (`M2-02`) **OR** `lesson-immediate-exposure-response` (`P16-D`) | Ambiguous duplicate ownership (`M2-02` core vs `P16-D` supp), primitive vector box outline, `hint: false`, `clinicalBoundary`-only feedback, blocked by `C-1` + `CR-Q02`. | **Hold orphaned until `C-1` & `CR-Q02` close**; once closed, consolidate ONE authoritative visual wash-zone check into rewritten **`M2-02`** (retiring duplicate P25 draft if `P16-D` transitions to `P15-V2`). |

---

## 6. Workstream C — Modules 3 & 4 (`M3-01`, `M4-01` & All `6` Category C Placeholders)

### 6.1 Educational Reconstruction Completed on `M3-01` & `M4-01`

| Lesson | Version (`Before -> After`) | Concrete Educational & Cleanliness Upgrades Verified in A7 | Preserved External Holds |
|---|---|---|---|
| **M3-01** `lesson-professional-consultation-boundary` | `1.1.0 -> 1.2.0` (`7m`, `draft`) | De-densified long `explanation` into clean **5 cues + 1 unknown** nurse prep vs Guide §7.3 physician duties (`m3-consultation-handover` SVG legend cleaned); converted `activity-professional-consultation-boundary` from `true_false` -> **4-option MCQ** testing confidentiality & source-chart access boundaries; fixed FR infinitive grammar (`'Rassemblement des...'` -> `'Rassembler les...'` in `m301-choice-prep-and-refer`); removed `H-1` & `TN-OCC-ROLE-TERMINOLOGY` acronyms from learner text/warnings/SVG legend. | `H-1` (`4h/48h/72h`), `TN-OCC-ROLE-TERMINOLOGY` (`médecin du travail` vs `médecin référent`), `CR-Q07` (`التصريح` vs `البلاغ`), Law 2004-63 `legal_privacy` (Cat B). |
| **M4-01** `lesson-professional-follow-up-boundary` | `1.1.0 -> 1.2.0` (`7m`, `draft`) | Converted `activity-professional-follow-up-boundary` from `true_false` -> **4-option MCQ** contrasting symptom absence with clinician-led 5-dimension follow-up (`m4-followup-continuity` SVG legend cleaned); fixed `'Se fühlen bien'` artifact -> `'Se sentir bien'` / lowercase `'se sentir bien'`; stripped `G-1 / CR-10 & G-2`, `BARAKETI-DOI-CONFLICT`, and raw AJIC DOIs (`10.1016/j.ajic.*`) from all learner strings while keeping accurate abstract-level context *(Baraketi et al., 2026, portée bibliographique)*. | `G-1 / CR-10 & G-2` timelines/thresholds, `BARAKETI-DOI-CONFLICT` canonical DOI resolution (Cat B). |

### 6.2 Complete Educational Specifications for Module 3 & Module 4 Category C Placeholders (`6` Slots Remaining Strictly Unauthored)

Zero placeholders were filled prematurely. Below is the complete ready-to-execute curriculum blueprint aligned with [`PLANNED_CORE_SLOT_READINESS_RECORDS`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L1595-L1707) and Compendium Pillars III/IV:

| Slot ID | Pedagogical Purpose & Mental Model | Required Prereqs | Safe Pre-Ruling Conceptual Scope | Hard Clinical / Legal / Bilingual Blockers | Planned Activities & Exit Criteria |
|---|---|---|---|---|---|
| **M3-02** `module-consult-promptly-lesson-02` | Teach *why* rapid medical assessment matters biologically & operationally ("connaître son circuit avant l’urgence") without self-triaging urgency away after `4h` or treating `48h` CNAM paperwork as PEP window. | `M3-01` + `M1-04` | Urgency mindset ("le plus tôt possible"), night/weekend shift pre-mapping, and non-futility beyond early hours (WHO 2024 context). | **`H-1`** (Guide p. 13 `4h/48h` conflation vs WHO `72h` PEP / HAS `48h`) + **`CR-Q07`** (`médecin du travail`/`référent` AR labels). | Conceptual dual-track timeline (`AesEventTimeline` wired **post-`H-1` only**): urgent PEP clinical clock vs administrative filing clock + night-duty `scenario_branch`. |
| **M3-03** `module-consult-promptly-lesson-03` | Prepare the exposed nurse for **J0 medical consultation** (depth/device/fluid history, known HBV vaccine status, source context assessment via authorized channels) while keeping risk grading & PEP prescribing strictly physician-owned. | `M3-01`..`M3-02` + `M1-03` | Difference between *J0 baseline status* vs post-exposure seroconversion; strict confidentiality & voluntary/authorized source screening principles (Compendium §2.2–2.3). | **`TN-OCC-ROLE-TERMINOLOGY`**, **`H-1`**, blocked clinical glossary (`term-pep`, `term-arv`, `term-referring-physician`), `CR-08`/`CR-19` exclusions. | Role-preparation `matching` + `4`-option J0 misconception MCQ (why J0 lab != infection diagnosis) + confidentiality boundary vignette. |
| **M3-04** `module-consult-promptly-lesson-04` | Demystify occupational accident protection (**Initial Medical Certificate / CMI**, employer/CNAM declaration) vs clinical medical record confidentiality and after-hours continuity. | `M3-01`..`M3-03` + `M1-04` | Conceptual distinction between confidential medical record vs statutory compensation certificate (Lois 94-28 / 95-56 frameworks, Compendium PIV). | **`CR-Q07`** (`التصريح` vs `البلاغ`), **`H-1`** (48h CNAM circular verification), **`TN-OCC-ROLE-TERMINOLOGY`**, blocked `term-initial-medical-certificate` (`CMI`), JORT primary statutory checks. | Document-routing `matching` (Clinical File vs CMI vs CNAM AT declaration) + night-shift escalation `scenario_branch` + `legal_privacy` gate. |
| **M4-02** `module-understand-followup-lesson-02` | Explain biological **window periods** conceptually (*"un test mesure une fenêtre dans le temps, jamais un futur définitif"*) so learners persist through repeat serologies. | `M4-01` | Window-period metaphor (*Compendium PIV L3: "un résultat négatif à J0 ne suffit pas à conclure"*); zero milestone numbers. | **`G-1 / CR-10 & G-2`** (*Guide 2025* internal contradictions: `M1/M3/M4` vs `S6/S12/M6` vs `J15/M1.5/M3`). | Conceptual window-curve SVG + chronological `ordering` (`post-G-1` only) + negative-J0 misconception `mcq`. |
| **M4-03** `module-understand-followup-lesson-03` | Teach why **pre-exposure & post-exposure HBV vaccination immunity** and HCV curated monitoring differ cleanly in protection logic and cure expectations. | `M4-01`..`M4-02` | Biological difference between vaccine-induced HBV protection, treatable acute HCV clearance pathways, and physician-monitored titers. | **`G-2 / F-1 / CR-11`** (`anti-HBs >= 10` vs `> 100 UI/L` for HCWs, *Circulaire 35/92* verification), **`CR-Q07`**, blocked glossary (`VHB`, `VHC`, `Anti-HBs`, `Vaccination`). | 3-virus protective/monitoring profile `matching` + vaccination history preparation `scenario_branch` (zero numeric thresholds until `G-2` signed). |
| **M4-04** `module-understand-followup-lesson-04` | Support **adherence, PEP tolerance escalation, and occupational medical confidentiality** (*fiche d’aptitude* vs private medical file) to reduce preventable drop-out highlighted by Baraketi et al. | `M4-01`..`M4-03` + `M1-04` | Boundary between HR fitness certificate (*fiche d’aptitude*) and protected occupational health dossier (Décret 2000-1985 / Labour Code privacy principles); non-judgmental adherence support. | **`BARAKETI-DOI-CONFLICT`** (full-text AJIC PDF + canonical DOI unverified), **`G-1`**, **`CR-Q07`**, primary Tunisian Labour Code Art. 153–155 JORT check. | Barriers-to-continuity `scenario_branch` (fatigue/stigma/side-effects -> consult referent MD vs silent stop) + privacy `mcq` + `legal_privacy` check. |

---

## 7. Workstream D & E — Module 5, Activity Inventory (`46`), Bilingual & Visual Audit

### 7.1 Module 5 & Supplementary Upgrades (`M5-01` & `A40 v1.3.3` Strictly Preserved)

- **`M5-01` (`lesson-prevention-system-safety`, `v1.2.1`, Category A):** Preserved **100% untouched** (`3` graded + `1` ungraded `scenario_branch` = `4` hinted activities, full `feedbackSpec`, ready for `OWN-TRACK-A-GATE`).
- **`A40` (`lesson-active-retrieval-v1-3`, `v1.3.3`, Category A):** Preserved **100% untouched** (`mcq` + `scenario_branch` + `constructed_recall`, all hinted + `feedbackSpec`-complete, ready for `OWN-TRACK-A-GATE` + `OWN-A40-LEGACY`).
- **`M5-02` (`lesson-prevention-standard-precautions`, `v1.1.0 -> v1.2.0`, `7m`):** Connected `explanation` explicitly back to `M5-01` organizational safety, added localized `summary` title, stripped `(CR-Q07)` code from learner text, and added **ungraded bedside `scenario_branch` `activity-prevention-standard-precautions-scenario`** (`Amine` anticipatory barrier selection under splash risk) registered in `activityIds` & `learningSequence` and excluded from `objective-standard-precautions.assessmentActivityIds`.
- **`M5-03` (`lesson-prevention-sharps-workspace`, `v1.1.0 -> v1.2.0`, `7m`):** Differentiated `activity-prevention-sharps-workspace` vs `activity-prevention-sharps-classification` focus, stripped `CR-21 / CR-Q08` code from learner text, and added **ungraded bedside `scenario_branch` `activity-prevention-sharps-workspace-scenario`** (`Leila` container anticipation + zero recapping under interruption pressure), registered in `activityIds` & `learningSequence` and excluded from `objective-sharps-workspace.assessmentActivityIds`.
- **`P14` (`lesson-p14-reporting-and-prevention-scenario`, `v0.1.0 -> v0.2.0`, `under_clinical_review`):** Added localization-complete `hint`, sharpened prompt, and complete 6-part `feedbackSpec` (`outcome`, `rationale`, `correctiveTakeaway`, `clinicalBoundary`, `retryGuidance`, `sourceReferenceIds`) — moving `P14` out of `clinicalBoundaryOnlyActivityIds`.
- **`span_audit_cloze` Deliberately Deferred:** Consistent with complexity boundaries, zero new activity renderers (`span_audit_cloze`) were implemented in TypeScript in A7 before statutory/legal (`Law 2004-63 Art. 23`, `CR-Q07`) approvals.

### 7.2 Complete Live `46`-Activity Quality & Reconstruction Inventory

Verified directly from [`post_a7_inspect.json`](file:///C:/Users/User/.gemini/antigravity/brain/4fbc2ac9-98a4-4dde-b549-31a2b37087b7/scratch/post_a7_inspect.json) & [`steps/4292/output.txt`](file:///C:/Users/User/.gemini/antigravity/brain/4fbc2ac9-98a4-4dde-b549-31a2b37087b7/.system_generated/steps/4292/output.txt):

| Lesson / Group | Activity ID(s) (`46` Total) | Type(s) | Ver. | Lifecycle | Hint | `feedbackSpec` | A7 Disposition / Notes |
|---|---|---|---|---|---|---|---|
| `M1-01` (`lesson-aes-definition`) | `activity-aes-definition`, `activity-aes-definition-triage-matching` | `mcq`, `matching` | `1.2.0` | `draft` | `2/2` | `2/2` full | Version synced with deeper Exposure ≠ Infection ≠ Disease contrast. |
| `M1-02` (`lesson-aes-routes-categories`) | `activity-aes-routes`, `activity-aes-routes-matching`, `activity-aes-routes-scenario` | **`mcq`**, `matching`, `scenario_branch` | `1.2.0` | `draft` | `3/3` | `3/3` full | **Upgraded:** `true_false -> 4-opt mcq`; fixed `للطبيب المرجعي`; stripped blocker codes. |
| `M1-03` (`lesson-aes-fluids-and-risk`) | `activity-aes-fluids`, `activity-aes-fluids-matching` | `mcq`, **`matching (3 cats)`** | `1.2.0` | `draft` | `2/2` | `2/2` full | **Upgraded:** matching expanded to 3 right categories incl. specialized/unclear fluids. |
| `M1-04` (`lesson-aes-exposure-and-reporting`) | `activity-aes-factual-reporting`, `activity-aes-reporting-register-matching`, `activity-aes-reporting-filing-boundary`, `activity-aes-reporting-constructed-recall` | `mcq`, `matching`, `mcq`, `constructed_recall` | `1.2.2` | `draft` | `4/4` | `4/4` full | Privacy placeholders `[Nom du patient]` / `[Numéro de chambre]` preserved verbatim; boilerplate trimmed. |
| `M2-01` (`lesson-immediate-response-boundary`) | `activity-exposure-route-boundary`, `activity-m201-route-role-matching`, `activity-m201-route-handover-scenario` | **`mcq`**, `matching`, `scenario_branch` | `1.2.0` | `draft` | `3/3` | `3/3` full | **Upgraded:** `true_false -> 4-opt mcq`; Salma/`سلمى` parity fixed; codes stripped; `"هذه المتابعة"` untouched in `lesson.sections`. |
| `M2-02` (`module-react-immediately-lesson-02`) | `activity-skin-percutaneous-wash` | **`mcq` (4-opt)** | `1.1.0` | `draft` | **`1/1`** | **`1/1` full** | **Upgraded:** 2-opt PDF recall -> 4-opt boundary MCQ + hint + full `feedbackSpec` (removed from boundary-only list). |
| `M2-04` (`module-react-immediately-lesson-04`) | `activity-prohibited-gestures`, `activity-prohibited-gestures-scenario` | `multi_select`, `scenario_branch` | `1.2.0` | `draft` | `2/2` | `2/2` full | **Upgraded:** weak distractor `avoid-no-listed-actions` -> `avoid-calm-pause-report`; codes stripped; P16-D caveat added. |
| `M3-01` (`lesson-professional-consultation-boundary`) | `activity-professional-consultation-boundary`, `activity-m301-role-separation-matching`, `activity-m301-consultation-prep-scenario` | **`mcq`**, `matching`, `scenario_branch` | `1.2.0` | `draft` | `3/3` | `3/3` full | **Upgraded:** `true_false -> 4-opt mcq`; FR `'Rassembler les...'`; codes stripped. |
| `M4-01` (`lesson-professional-follow-up-boundary`) | `activity-professional-follow-up-boundary`, `activity-m401-dimensions-matching`, `activity-m401-followup-discontinuation-scenario` | **`mcq`**, `matching`, `scenario_branch` | `1.2.0` | `draft` | `3/3` | `3/3` full | **Upgraded:** `true_false -> 4-opt mcq`; `'Se sentir bien'` fixed; AJIC DOIs/blocker codes stripped. |
| `M5-01` (`lesson-prevention-system-safety`) | `activity-prevention-system-safety`, `activity-prevention-role-collaboration-matching`, `activity-prevention-system-safety-application`, `activity-prevention-system-safety-scenario` | `mcq`, `matching`, `mcq`, `scenario_branch` | `1.2.1` | `draft` | `4/4` | `4/4` full | **Frozen intact** (`OWN-TRACK-A-GATE` candidate). |
| `M5-02` (`lesson-prevention-standard-precautions`) | `activity-prevention-standard-precautions`, `activity-prevention-standard-precautions-matching`, **`activity-prevention-standard-precautions-scenario`** | `mcq`, `matching`, **`scenario_branch`** | `1.2.0` | `draft` | `3/3` | `3/3` full | **Added ungraded scenario** (`Amine` bedside splash anticipation); codes stripped. |
| `M5-03` (`lesson-prevention-sharps-workspace`) | `activity-prevention-sharps-workspace`, `activity-prevention-sharps-classification`, **`activity-prevention-sharps-workspace-scenario`** | `mcq`, `multi_select`, **`scenario_branch`** | `1.2.0` | `draft` | `3/3` | `3/3` full | **Added ungraded scenario** (`Leila` near-point OPCT & no-recapping); codes stripped. |
| `A40` Active (`lesson-active-retrieval-v1-3`) | `activity-active-retrieval-discrimination-v1-3`, `activity-active-retrieval-application-v1-3`, `activity-active-retrieval-constructed-recall-v1-3` | `mcq`, `scenario_branch`, `constructed_recall` | `1.3.3` | `draft` | `3/3` | `3/3` full | **Frozen intact** (`OWN-TRACK-A-GATE` candidate). |
| `P14` (`lesson-p14-reporting-and-prevention-scenario`) | `activity-p14-workplace-exposure-scenario` | `scenario_branch` | `0.2.0` | `under_clinical_review` | **`1/1`** | **`1/1` full** | **Upgraded:** added hint & full `feedbackSpec` (`v0.1.0 -> v0.2.0`, removed from boundary-only list). |
| `P16-B`, `P16-C`, `P16-D` (3 supp lessons) | `0` activities directly attached (animations only) | N/A (`3` animations / `21` scenes) | `0.1.0` | `under_clinical_review` | N/A | N/A | Preserved `under_clinical_review`. |
| `A40` Archival (`v1.0.0`, `v1.1.0`, `v1.2.0`) | `6` activities (`activity-active-retrieval`, `-application-v1-1`, `-final-v1-1`, `-discrimination-v1-2`, `-application-v1-2`, `-final-order-v1-2`) | `4 mcq`, `1 scenario_branch`, `1 ordering` | `1.0–1.2` | `1 u_c_r`, `5 draft` | `0/6` | `5/6` (`v1.0` legacy exempt) | **Frozen intact** pending `OWN-A40-LEGACY` disposition. |
| `P25` Orphans (`VISUAL_ACTIVITY_ORPHAN_REGISTER`) | `activity-p25-hand-rub-palm`, `activity-p25-ppe-cuff`, `activity-p25-exposure-wash` | `3 image_hotspot` | `0.1.0` | `under_clinical_review` | `0/3` | `3/3` (`clinicalBoundary` only) | Intentionally excluded & retained in `under_clinical_review` (§5.2D). |

---

## 8. Bilingual & Static Visual Remediation Ledger

| Item / Key / Visual Asset | Pre-A7 State | Post-A7 State (Verified by Tests) | Boundary / Disposition |
|---|---|---|---|
| `src/localization/index.ts` `pillarB.percutaneous` (L1719) | `'Pércutanée'` | **`'Percutanée'`** (matches `incident.exposure.percutaneous`) | Non-clinical typo fixed; `t('pillarB.percutaneous', 'fr') === 'Percutanée'`. |
| `M1-02` Arabic referent physician wording | `'للطبيب المقيم'` (*resident physician*) | **`'للطبيب المرجعي'`** (aligned with M3-01 / M4-01) | Protected by `readiness-audit.test.ts`; still requires `CR-Q07` clinical/bilingual sign-off. |
| `M2-01` Salma parity (`m201-scenario-start`) | `"Salma"` in EN node, omitted in FR/AR node | **`Salma` (FR/EN) & `سلمى` (AR)** across prompt & start node | Pure narrative parity fix. |
| `M3-01` FR choice parallelism (`m301-choice-prep-and-refer`) | `'Rassemblement des « 5 repères...'` | **`'Rassembler les « 5 repères...'`** | Matches sibling infinitive verb syntax (`'Ouvrir...'`). |
| `M4-01` FR stray German word (`Se fühlen`) | `'Se fühlen bien'` | **`'Se sentir bien'`** across M4-01 summary/activities | Verified clean across all learner strings (`readiness-audit.test.ts`). |
| `M2-01` `M2-AR-SEMANTIC` (`body.ar`) | **`"تساعد هذه المتابعة"`** | **Preserved `"هذه المتابعة"` verbatim** | **Strict compliance:** proposed `"هذا التمييز"` packaged in §5.2A awaiting signed clinical + FR/AR approval. |
| `CR-Q07`, Arabic *percutaneous* variants (`اختراقي` / `عن طريق الجلد` / `التعرض الجلدي النافذ`), `Law 2004-63` *JORT* | Unresolved in register & UI | **Preserved untouched** | Blocked pending external Tunisian statutory, clinical & bilingual arbitration. |
| [`AcademyStaticImageView.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/components/AcademyStaticImageView.tsx) SVG Legends | `m2-route-boundary` leaked `(C-1)`/`(CR-Q02)`; `m3-consultation-handover` leaked `(H-1)`; `m4-followup-continuity` leaked `G-1/CR-10` | **Clean plain-language clinical boundary legends** (verified on rendered SVG trees in `ae3-image-assets.test.tsx`) | RTL layout preserves strict non-mirroring of anatomical/clinical SVGs and Unicode isolates `\u2066...\u2069`. |

---

## 9. Workstream F — Complete P15 Video Production Package (`P15-V1` Pilot + `P15-V2..V4` Refinements)

> [!CAUTION]
> **Media Truth & Technical Honesty:** Zero rendered `.mp4`, `.mov`, `.webm`, `.srt`, or `.vtt` files exist in the repository (`ACADEMY_MEDIA_B17_SEAM` reports `{ status: 'unavailable', reason: 'b17-not-ready' }`). Per [`P15-B`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P15_B_PRODUCTION_TOOLCHAIN_QUALIFICATION_REPORT.md), FFmpeg `9.0` (with `libx264`, `libass`, `FreeType`, `FriBidi`, `HarfBuzz`) and `IBM Plex Sans`/`IBM Plex Sans Arabic` font assets exist locally, while no runnable 2D animation/NLE suite (`Toon Boom Harmony`, `Blender`, `Krita`, `Inkscape`, `OpenToonz`, `Kdenlive`) is installed. Screen-capturing `P16-B/C/D` SVGs is prohibited; static diagrams never substitute for animated educational videos.

### 9.1 `P15-V1` Handrub Pilot Production Package (`M5-02` + `P16-B` Companion)

- **Pilot Strategy (Reconciling `P15-B` 25s Prototype -> `P15-V1` Full 45s Module):** Execute Stage 1 **25-second Movement 2 art/rig/subtitle validation prototype** (`P15-B`), pass clinical + bilingual + playback checks, then expand across all six WHO movements (`2–7`, `~45 s` silent loopable clip).
- **Authoritative Source Scope & Strict Exclusions:**
  - *Primary Source:* WHO *How to handrub?* (`2009-05-04`, `source-who-handrub-poster-2009`), specifically movements `2` through `7`.
  - *Excluded:* No alcohol gel/foam/rub brand, no mL dose pump, no `20–30 s` timer bar, no handwashing/drying steps, no assertion of Tunisian national procedure beyond *Guide National AES 2025 p. 22 §8.3* general standard-precaution reference.
- **Character Design & Generic Workplace Specification:**
  - Unbranded hospital corridor / hand-hygiene station background (muted warm neutral depth, zero institution logos, patient files, clocks, or faces in wall signage); neutral-toned generic nursing scrub sleeves cuffed above wrists (zero watch/jewelry — demonstrating bare-below-elbows implicitly without teaching an unlisted rule if clinician prefers sleeves rolled neatly).
  - Consistent 2D/2.5D articulated healthcare nurse character with anatomically accurate fingers, thumbs, nailbeds, knuckles, and soft skin contact compression shadows (`key/fill` lighting stable; **zero left/right mirroring between FR and AR**).
- **Technical Envelope & Size Governance:**
  - Master: `1920 × 1080` (`16:9`), `25 fps`, progressive; phone-safe center composition inside **`1080 × 864`** action box (`<= 80%` width, `<= 80%` height) so mobile landscape/portrait crop never hides thumbs/fingertips.
  - Delivery target: H.264/AVC silent MP4 (**`0` audio stream**, shift/ward friendly) at `1280 × 720`, `25 fps`, RF-tuned CRF (`P15-B` estimates `~10–30 MB` for a 25s pilot at `4–8 Mbps`; must be reconciled against SANAD's offline `<= 6.2 MB`/clip aspiration in `P6-OQ-025` through CRF bitrate-motion testing on hand detail rather than blind compression).
  - Typography & Subtitles: Local SIL OFL `IBM Plex Sans` (FR) and `IBM Plex Sans Arabic` (AR) inside a bottom `18%` dark scrim (`>= 4.5:1` contrast, `max 2` lines, separate `.srt` tracks — **never** burned-in single-language master).

#### Shot-by-Shot Storyboard Specification (`P15-V1` Full `45 s` Envelope; Shots `1`–`3` + `8` Constitute the `25 s` Movement-2 Pilot Test)

| Shot / Time | Camera & Articulated Continuous Performance | Motion Graphics & Highlight Layer (Shape + Position, Not Color-Only) | Draft FR Subtitle (`Unapproved Draft`) | Draft AR Subtitle (`Unapproved Draft`) |
|---|---|---|---|---|
| **1. Establish & Boundary** (`00:00–00:04`) | Medium shot of nurse standing cleanly before neutral sink/dispenser alcove, raising clean dry-cuff palms cleanly into camera plane. | Subtle bottom/top pill: *"OMS 2009 · Mouvements 2–7"* + *"Repère technique hors protocole local"*. | `Frotter avec soin les 6 surfaces clés (repère OMS, mouvements 2 à 7).` | `فرك الأسطح الستة الأساسية بعناية (مرجع منظمة الصحة العالمية، الحركات 2–7).` |
| **2. Movement 2 — Palms (`Pilot Focus`)** (`00:04–00:11`) | Close-up on palms meeting with genuine continuous wrist/finger articulation (approach -> surface compression -> opposing longitudinal glide -> visible release; NOT static pose swap). | Gentle dashed dual-palm contact halo beside wrists (`never occluding contact surface`). | `Mouvement 2 : frotter paume contre paume sur toute la surface.` | `الحركة 2: فرك راحة اليد براحة اليد الأخرى على كامل السطح.` |
| **3. Movement 3 — Dorsum + Reciprocal Switch (`Pilot/Full`)** (`00:11–00:18`) | Continuous transition rotating right palm over left dorsal metacarpals with fingers sliding into interdigital spaces, **explicitly flipping symmetrically to left palm over right dorsum** (closing `P16-B` reciprocal gap). | Alternating arrow glyph showing *1re main puis changement de main*. | `Mouvement 3 : paume droite sur dos gauche doigts entrelacés, puis l’inverse.` | `الحركة 3: راحة اليمين على ظهر اليسار مع تشابك الأصابع، ثم العكس.` |
| **4. Movement 4 — Palmar Interlaced** (`00:18–00:23`) | Rotate hands face-to-face into anterior plane with fingers fully sliding deep into opposing web spaces (`3D depth pass`). | Interdigital crossing-tick callout aligned beneath knuckles. | `Mouvement 4 : paumes jointes, doigts profondément entrelacés.` | `الحركة 4: الراحتان متقابلتان مع تشابك الأصابع جيداً.` |
| **5. Movement 5 — Interlocked Backs of Fingers** (`00:23–00:29`) | Curve fingers of both hands smoothly into opposing clasped hooks with lateral scrubbing articulation across PIP/DIP dorsa (closing `P16-B` highest visual ambiguity). | Side schematic inlay (`20%` corner frame) showing C-hook dorsal contact + **switching top/bottom hands**. | `Mouvement 5 : dos des doigts pliés contre la paume opposée, doigts emboîtés.` | `الحركة 5: ظهور الأصابع المثنية مقابل راحة اليد الأخرى مع تداخلها.` |
| **6. Movement 6 — Rotational Thumbs (Both Sides)** (`00:29–00:35`) | Left palm encloses right thumb cleanly and rotates along thumb axis + **clean symmetrical swap to opposite thumb**. | Smooth curved rotation loop around clasped thumb root. | `Mouvement 6 : rotation enveloppante autour de chaque pouce, tour à tour.` | `الحركة 6: فرك كل إبهام بحركة دائرية داخل راحة اليد المقابلة بالتبادل.` |
| **7. Movement 7 — Rotational Fingertips (Both Sides)** (`00:35–00:41`) | Clasp fingertips tightly on right hand and rub circularly into center of left palm + **clean symmetrical switch to opposite palm**. | Concentric fingertip-dot ring adjacent to contact palm. | `Mouvement 7 : bouts des doigts réunis en rotation dans chaque paume.` | `الحركة 7: فرك أطراف الأصابع مجتمعة بحركة دائرية في كل راحة بالتبادل.` |
| **8. Closing Attribution & Scope Card** (`00:41–00:45`) | Pull back cleanly to resting neutral frame -> crisp clean typography card. | Static attribution icon + zero lock/timer symbols. | `Source : OMS (2009), mouvements 2–7. Suivez le produit et la durée de votre service.` | `المصدر: منظمة الصحة العالمية (2009). اتّبع المنتج والمدة المعتمدين في مؤسستك.` |

#### Draft Editable SRT Templates (Pilot 25s Version — Ready for Translator/Linguist Verification, Unapproved)

```srt
1
00:00:00,400 --> 00:00:03,800
Mouvement 2 (OMS 2009) — Frotter paume contre paume

2
00:00:04,000 --> 00:00:14,500
Les deux paumes entrent en contact continu et glissent l’une contre l’autre.

3
00:00:15,000 --> 00:00:19,800
Les poignets restent souples ; toute la surface palmaire est couverte.

4
00:00:20,200 --> 00:00:24,800
Repère technique seul : suivez le produit et le temps validés localement.
```

```srt
1
00:00:00,400 --> 00:00:03,800
الحركة 2 (منظمة الصحة العالمية 2009) — فرك راحة اليد براحة اليد

2
00:00:04,000 --> 00:00:14,500
تتلامس راحتا اليدين تلامساً متواصلاً وتنزلق إحداهما على الأخرى.

3
00:00:15,000 --> 00:00:19,800
يبقى المعصمان مرنين مع تغطية كامل سطح راحتَي اليدين.

4
00:00:20,200 --> 00:00:24,800
مرجع تقني فقط: اتّبع المطهر والمدة المعتمدين في مؤسستك.
```

### 9.2 Refinements for `P15-V2`, `P15-V3`, `P15-V4` (Strictly Blocked Pre-Authoring)

- **`P15-V2` (Immediate Exposure Response & Contraindications, ~55s, `M2-01..04` + `P16-D`, BLOCKED on `C-1` + `CR-Q02`):** Must animate split-screen percutaneous running-water rinse + gentle lateral conjunctival irrigation **clearly showing crossed-out dermal antiseptics/soap away from eyes**, followed by all prohibited physical acts (`pas presser`, `pas sucer`, `pas garrot`, `pas d’eau de Javel/caustique`) once clinicians align `M2-04` and `P16-D`, ending on prompt medical referral.
- **`P15-V3` (CDC PPE Example 1 + Near-Point Sharps OPCT Safety, ~55s, `M5-02/03` + `P16-C`, BLOCKED on `CR-Q05`, `CR-21/CR-Q08`, `CR-Q07`):** Resolves `P16-C` static limitation by continuously animating **gloves pulled smoothly over gown wrists**, near-point bedside phlebotomy directly into an open rigid OPCT below its dashed fill mark, crossed-out recapping/manual disconnection, and safe inside-out Example 1 removal with constant *"CDC Example 1 — Vérifier la politique locale"* banner.
- **`P15-V4` (Confidential Consultation Handover & 5-Pillar Follow-Up Continuity, ~50s, `M1-04` + `M3-01` + `M4-01`, BLOCKED on `H-1`, `G-1`, `TN-OCC-ROLE-TERMINOLOGY`, `Law 2004-63`):** Motion graphic converting anonymized `[Nom du patient]`/`[Numéro de chambre]`/`[Information médicale confidentielle]` tags into `"5 repères + 1 vérité"`, showing nurse-to-referent-physician handover (blocking unauthorized source-chart lookup), and expanding into the 5-dimension follow-up ring explicitly rejecting *"Se sentir bien = suivi clos"* without fabricating lab dates before `G-1` closes.

---

## 10. Version-Matched Human Review Package Matrix (`17` Packages)

Extracted live from `BUNDLED_ACADEMY_CONTENT.lessonReviewPackages` (plus verified `0` mismatches & `0` signed approvals):

| # | Package `lessonId` | Live Ver. | Lifecycle | Clinical Sens. | Readiness Cat. | Required `reviewDomains` (All `'pending'`) | Key Open Blockers / Evidence Missing |
|---|---|---|---|---|---|---|---|
| 1 | `lesson-active-retrieval-v1-3` | `1.3.3` | `draft` | `non_clinical` | `category_a` | `bilingual_linguistic`, `editorial` | `OWN-TRACK-A-GATE`, `OWN-A40-LEGACY`, named editorial + FR/AR reviewers. |
| 2 | `lesson-aes-definition` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | `PEAU-SAINE-LESEE` clinical + bilingual + editorial sign-offs. |
| 3 | `lesson-aes-routes-categories` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | `PEAU-SAINE-LESEE`, `CR-Q07`, named Tunisian clinical/FR-AR/editorial sign-offs. |
| 4 | `lesson-aes-fluids-and-risk` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | `PEAU-SAINE-LESEE`, DSSB/2025 fluid verification, clinical/bilingual/editorial. |
| 5 | `lesson-aes-exposure-and-reporting` | `1.2.2` | `draft` | `non_clinical` | `category_b` | `bilingual_linguistic`, `editorial`, **`legal_privacy`** | `CR-Q07`, Law 2004-63 Art. 23 *JORT* check, editorial/FR-AR/legal sign-offs, Module 1 dependency. |
| 6 | `lesson-immediate-response-boundary` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | **`M2-AR-SEMANTIC` (`"هذه المتابعة"`)**, `C-1`, clinical/bilingual/editorial sign-offs. |
| 7 | `module-react-immediately-lesson-02` | `1.1.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | `C-1`, `CR-Q02`, clinical/bilingual/editorial sign-offs. |
| 8 | `module-react-immediately-lesson-04` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | `C-1` (and P16-D caustics harmony), clinical/bilingual/editorial sign-offs. |
| 9 | `lesson-professional-consultation-boundary` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial`, **`legal_privacy`** | `H-1`, `TN-OCC-ROLE-TERMINOLOGY`, `CR-Q07`, Art. 23 source confidentiality `legal_privacy`. |
| 10 | `lesson-professional-follow-up-boundary` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | `G-1 / CR-10 & G-2`, `BARAKETI-DOI-CONFLICT`, clinical/bilingual/editorial. |
| 11 | `lesson-prevention-system-safety` | `1.2.1` | `draft` | `non_clinical` | `category_a` | `bilingual_linguistic`, `editorial` | **`OWN-TRACK-A-GATE`**, named independent editorial + FR/AR reviewers, Module 5 dependency note. |
| 12 | `lesson-prevention-standard-precautions` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | `CR-Q07`, named Tunisian clinical/bilingual/editorial sign-offs. |
| 13 | `lesson-prevention-sharps-workspace` | `1.2.0` | `draft` | `clinical_sensitive` | `category_b` | `clinical`, `bilingual_linguistic`, `editorial` | `CR-21 / CR-Q08`, named Tunisian clinical/IPC, bilingual & editorial sign-offs. |
| 14 | `lesson-p14-reporting-and-prevention-scenario` | `0.2.0` | `u_c_r` | `clinical_sensitive` | N/A (`supp`) | `clinical`, `bilingual_linguistic`, `editorial` | `TN-OCC-ROLE-TERMINOLOGY` / clinical/bilingual/editorial review of branching scenario. |
| 15 | `lesson-hand-hygiene-rubbing-movements` | `0.1.0` | `u_c_r` | `clinical_sensitive` | N/A (`supp`) | `clinical`, `bilingual_linguistic`, `editorial` | `P16-B` 6-scene clinical, FR/AR, anatomical vector & phone-width visual sign-offs. |
| 16 | `lesson-immediate-exposure-response` | `0.1.0` | `u_c_r` | `clinical_sensitive` | N/A (`supp`) | `clinical`, `bilingual_linguistic`, `editorial` | `P16-D` `C-1`/`CR-Q02`/scene-by-scene clinical, bilingual & visual sign-offs. |
| 17 | `lesson-ppe-donning-doffing-cdc-example-1` | `0.1.0` | `u_c_r` | `clinical_sensitive` | N/A (`supp`) | `clinical`, `bilingual_linguistic`, `editorial` | `P16-C` (`CR-Q05`) 10-scene donning/doffing clinical, bilingual & hand-contact clarity sign-offs. |

*(The `3` archival supplementary A40 versions `lesson-active-retrieval v1.0.0`, `v1.1.0`, and `v1.2.0` remain intentionally outside `lessonReviewPackages` awaiting `OWN-A40-LEGACY` retirement/withdrawal.)*

---

## 11. Five Evidence-Backed Owner Decision Packages (7 Mandatory Fields Each)

| Package Field | 1. `OWN-TRACK-A-GATE` | 2. `OWN-META-GLOSSARY` | 3. `OWN-A40-LEGACY` | 4. `P6-OQ-022` | 5. `P6-OQ-025` |
|---|---|---|---|---|---|
| **Decision ID & Title** | **Authorize Independent Track A Review** (`A40 v1.3.3` & `M5-01 v1.2.1`) | **Disposition of `10` UI Meta-Glossary Terms** | **Reconcile Supplementary A40 Lineage & `supplementaryLessonIds`** | **Reconcile 6 Pillar I Units / Viral Risk into Module 1** | **Authorize P15 Video Strategy, Silent Specs, & APK Size Budget** |
| **Current Code/Curriculum State** | Both `lesson-active-retrieval-v1-3` (`v1.3.3`) and `lesson-prevention-system-safety` (`v1.2.1`) are `non_clinical` (`category_a`), `draft`, frozen intact in A7 with `0` human signatures. Module `module-prevent-aes` also contains `category_b` `M5-02`/`M5-03`. | `glossaryTerms` holds `14` educational terms (`1` genuine learning term `term-retrieval` + `9` unlinked UI meta terms `term-lesson`..`term-published` marked `withdrawal_candidate` in `META_GLOSSARY_TERM_DISPOSITIONS`, plus `4` overlap/draft items). `HelpGlossary` was already retired (`B03`). | `supplementaryLessonIds` registers `lesson-active-retrieval` (`v1.0.0`) while **`v1.1.0`, `v1.2.0`, AND active `v1.3.3` sit unlisted**. Thus `loadPublishedAcademyContent()` would omit `v1.3.3` even after publication! | Compendium Pillar I includes HIV (~0.3%)/HCV (~3%)/HBV (~30%) comparative risk (*Guide 2025 pp. 10–11*); live Module 1 stops at `4` slots (`definition`, `routes`, `fluids`, `reporting`) with zero viral comparison lesson. | `ACADEMY_MEDIA_B17_SEAM` returns `unavailable` (`b17-not-ready`); `0` MP4s or players exist; `P15-B` estimates `10–30 MB`/25s pilot or `30–360 MB` library (@4–8 Mbps) vs `<= 6.2 MB`/clip budget concern. |
| **Evidence & Constraints** | Blueprint requires named human editorial, educational & bilingual FR/AR approval (`publicationEvidence` version-locked). `readiness.ts` blocks publishing mixed modules or bypassing Track A authorization. | `readiness.ts:925–1000` (`META_GLOSSARY_TERM_DISPOSITIONS`); `glossaryAudit` flags all `9` UI terms as `termsMissingSources` + `termsUnlinkedFromLessons`. `0` meta-terms are published today. | `A40` archived `v1.3.1` SHA vs live `v1.3.3` evolution; `activity-active-retrieval` `v1.0.0` is the lone pack activity lacking `feedbackSpec`. | *Guide National AES 2025* pp. 10–11 (local SHA-verified PDF); *Manuel PCI 2022* Tableau 24 p. 145 (noting p. 136 erratum); Blueprint `P4-OD-01` freezes `19` core slots. | `SANAD_P15_A`, `SANAD_P15_B`, Programme IV bundle-size caution, offline-only constraint (zero streaming/cloud CDN). |
| **Concrete Options & Recommendation** | **A (Recommended):** Authorize external Track A editorial/FR-AR review of `A40 v1.3.3` (alone or with `M5-01` concept preview **only** if module-level gating allows standalone supp/M5-01 prep without releasing unreviewed `M5-02/03`). **B:** Hold Track A until full M5 clinical clearance (`M5-02/03`). | **A (Recommended):** Authorize moving all `9` UI meta-terms (`term-lesson`..`term-published`) from `draft` -> `withdrawn` (terminal cleanly preserving audit lineage), retaining `term-retrieval` under Track A review. **B:** Keep all 10 unlinked meta-terms indefinitely. | **A (Recommended):** Replace `lesson-active-retrieval` with `lesson-active-retrieval-v1-3` in `supplementaryLessonIds` and transition `v1.0.0`, `v1.1.0`, `v1.2.0` -> `withdrawn`. **B:** Retain `v1.0.0` legacy shell visibly. | **A (Recommended):** Authorize incorporating bounded comparative HIV/HBV/HCV risk table inside `M1-03` (`19` core slots unchanged). **B:** Explicit `19 -> 20` slot exception (`M1-05`). **C:** Add optional M1 supplementary lesson. | **A (Recommended):** Authorize silent `P15-V1` 25s Movement 2 pilot procurement (`Harmony Advanced` + external 2D animator) + establish exact APK MB ceiling (`e.g. <= 20 MB` pilot / bitrate test) before commissioning `V2..V4`. **B:** Defer P15 MP4s post-PFE and ship reviewed P16 SVGs first. |
| **Direct Downstream Consequences** | Unlocks external non-clinical reviewers to inspect & sign `A40 v1.3.3` (and stage `M5-01 v1.2.1`) without waiting for clinical M1–M4 clearance. | Eliminates UI bloat in Academy Glossary (`28 -> 19` active terms pending review) and prepares clean clinical slot expansion (`MISSING_CLINICAL_GLOSSARY_SLOTS`). | Fixes discovery bug so `v1.3.3` becomes cleanly routable under `supplementaryLessonIds` once signed; eliminates `6` archival unhinted activities from active triage noise. | Closes the #1 educational gap linking M1 fundamentals to M3 PEP urgency and M4 HBV vaccination/follow-up motivation. | Defines hard procurement/toolchain sign-off, resolves APK size tension before Metro bundling, and clears offline player evaluation (`b17`). |
| **Non-Goals (Does NOT Happen Automatically)** | **Zero auto-publication**; **`M5-02`/`M5-03` never ride along**; clinical approval of M5 prevention precautions remains mandatory. | **Zero deletion of historical IDs**; **zero promotion of the `17` blocked clinical glossary slots**. | Does **not** bypass editorial/FR-AR approval of `v1.3.3` or grant clinical status. | **Zero invented individual risk percentages or calculators**; still blocked on Tunisian clinical sign-off (`M1`). | Does **not** authorize voice/narration/TTS, streaming URLs, bundling unreviewed video, or launching full `V1..V4` library prematurely. |
| **Exact Sign-Off Criteria Required** | Written Owner directive + named external educational, editorial, and bilingual FR/AR reviewer signatures tied to exact `contentVersion`. | Written Owner + Editorial confirmation withdrawing the `9` UI terms cleanly and advancing `term-retrieval` alongside `v1.3.3`. | Written Owner + Editorial authorization amending `supplementaryLessonIds` & recording `withdrawn` status on `v1.0.0–v1.2.0`. | Written Owner choice (Option A vs B vs C) + named Tunisian ID/OH physician verifying *Guide 2025 pp. 10–11* bilingual risk wording. | Written Owner approval of animator procurement, APK payload cap, `P15-V1` 25s pilot scope, and mandatory clinical + FR/AR frame gates. |

---

## 12. PFE Evaluation Continuity (`Total Knowledge Score` & `Rule R11`)

Consistent with `Programme III Batch 2` (`L46`, `L60`, `L748–L868`) and the locked A6 §15 evaluation design, A7 preserves every psychometric, ethical, and anti-contamination boundary verbatim:

- **Single Primary Endpoint & Contrast:**
  $$\Delta_{\text{primary}} = \text{Total Knowledge Score}_{T1a} - \text{Total Knowledge Score}_{T0}$$
  *(Measured via offline paper-only `25–30`-item single-best-answer knowledge instrument using anonymous sealed **`SND-XXX`** codes mapped exclusively to Academy modules that have completed full clinical/bilingual/editorial review and reached **`published`** at field launch; zero telemetry, zero in-app scores, zero SQLite storage).*
- **Strict Separation of Secondary Outcomes:** Delayed retention (`T2 - T0` and `T2 - T1a` decay >= 2–4 weeks; never reducing retention to `T2 / T1a` ratio alone), unseen scenario transfer vignettes (`3–5` items scored separately from total rote knowledge), and descriptive usability/acceptability (`SUS` / `AIM`).
- **Mandatory `Rule R11` Quarantine:** Sample items from `Programme III Batch 2` touching unresolved holds remain **strictly barred from field administration** until both the clinical blocker and corresponding Academy lesson clear human approval and publication:
  - `Item B2` (*Leila* eye splash — cites unapproved `"au moins 5 minutes"` [`CR-Q02`] and `"Dakin"` [`C-1`]);
  - `Item D3` (HIV PEP S12 milestone [`G-1`]);
  - `Item E2` (anti-HBs `>= 10 UI/L` [`G-2 / F-1`]);
  - plus `Item B1` (`M2-02` [`C-1`]), `Items C1–C3` (`M3-02..04` [`H-1`]), and `Items D1–D2` (`M4-02..03` [`G-1`]).

---

## 13. Complete File-Change Inventory, Commands & Post-Edit Verification Results

### 13.1 Repository Preservation & Exact Modified / Created Files

All pre-existing `538` dirty entries (`migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35`) were preserved intact; **zero** dependencies added/upgraded, **zero** Git staging/commit/reset/clean/stash commands run, **zero** SQLite migrations touched, and **zero** Gradle/APK/emulator runs executed:

| Action | Path | Exact Scope of Batch A7 Changes |
|---|---|---|
| **Created *(Sole New File)*** | [`docs/SANAD_Academy_A7_Educational_Reconstruction_Dossier.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A7_Educational_Reconstruction_Dossier.md) | This consolidated Batch A7 Master Execution Dossier (`§1–§14`). |
| **Modified *(Pre-Existing `M`)*** | [`src/features/academy/modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) | Upgraded `M1-01..04`, `M2-01`, `M2-02`, `M2-04`, `M3-01`, `M4-01`, `M5-02`, `M5-03`, and `P14` (replaced `4` core `true_false` with 4-opt MCQs; added `M5-02`/`M5-03` bedside `scenario_branch` items; expanded `M1-03` matching to 3 buckets; fixed `M1-02` `"للطبيب المرجعي"`, `M2-01` `Salma`/`سلمى`, `M3-01` FR `"Rassembler"`, `M4-01` `"Se sentir bien"`; enriched `M2-02` + `P14` with hints & full `feedbackSpec`; added M2 prereqs; removed all leaked blocker codes & raw DOIs from learner UI while preserving `M2-01` `"هذه المتابعة"`, `M5-01 v1.2.1`, and `A40 v1.3.3`). |
| **Modified *(Pre-Existing `M`)*** | [`src/features/academy/readiness.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L555-L662) | Synced `NON_CLINICAL_CONTENT_READINESS_REGISTER` `M1-04` entries (`v1.2.1 -> v1.2.2`), updated `ACADEMY_19_CORE_SLOT_READINESS_RECORDS` blocker version references (`M1-01..04`, `M2-01`, `M3-01`, `M4-01`), and synced `M2-02` (`v1.1.0`) note in `VISUAL_ACTIVITY_ORPHAN_REGISTER` (`L2706`). |
| **Modified *(Pre-Existing `M`)*** | [`src/features/academy/components/AcademyStaticImageView.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/components/AcademyStaticImageView.tsx#L291-L343) | Replaced leaked `(C-1)`/`(CR-Q02)`/`(H-1)`/`G-1/CR-10` codes in SVG legends (`m2-route-boundary`, `m3-consultation-handover`, `m4-followup-continuity`) and 2 source comments with plain-language clinical caveats. |
| **Modified *(Pre-Existing `M`)*** | [`src/localization/index.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts#L1719) | Fixed `'pillarB.percutaneous'` FR typo `'Pércutanée'` -> `'Percutanée'`. |
| **Modified *(Pre-Existing `M`)*** | [`academy-content.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/academy-content.test.ts), [`b14-b15-readiness-renderers.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/b14-b15-readiness-renderers.test.ts), [`learning-engine.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/learning-engine.test.ts), [`ae3-image-assets.test.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/ae3-image-assets.test.tsx), [`readiness-audit.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts) | Updated expected activity counts (`44 -> 46`), types (`true_false -> mcq`), hint/feedback counts (`37/46`, `45/46`, `3` P25-only), versions (`P14 0.2.0`, `M1-01 1.2.0`, `M1-04 1.2.2`), and added explicit **A7 regression suites** verifying zero leaked internal codes/DOIs in learner text & rendered SVG legends, `"هذه المتابعة"` retention, `"للطبيب المرجعي"`, `Salma`/`سلمى`, `"Percutanée"`, M2 prereq chain, `0` core `true_false`, and frozen track invariants. |

### 13.2 Complete Post-Final-Edit Verification Ledger

Every verification command below executed **after the final TypeScript edit** (`readiness-audit.test.ts`) cleanly with **zero failures, zero skipped suites, and zero relaxed assertions**:

| Verification Check | Exact Command Executed | Exit Code | Exact Verified Output | Disclosed Scope & Limitations |
|---|---|---|---|---|
| **Pack & Readiness Validator** | `npx tsx C:\Users\User\.gemini\antigravity\brain\4fbc2ac9-98a4-4dde-b549-31a2b37087b7\scratch\inspect_academy.ts > ...\post_a7_inspect.json` | **`0`** | `validationIssues: []`, `readinessIssues: []`, `reviewPackagesWithVersionMismatch: []`, `20` lessons, `46` activities (`37` hinted, `45` `feedbackSpec`), `0` published learner items. | Node TSX execution of TS validators & live bundle; does not run Android native runtime. |
| **Academy & Localization Jest** | `npx jest src/features/academy src/localization --no-coverage --runInBand` | **`0`** | **`24 passed, 24 total` suites; `333 passed, 333 total` tests; `0` failed; `0` skipped; `0` snapshots** (`39.92 s`) | Mocked React Native / Reanimated test runtime (`act(...)` warnings emitted by pre-existing screen/animation specs). |
| **Full Repository Jest** | `npm test -- --watchAll=false --runInBand` | **`0`** | **`117 passed, 117 total` suites; `1,784 passed, 1,784 total` tests; `0` failed; `0` skipped; `0` snapshots** (`156.642 s`) | JS/TS domain & RNTL component test suite only; excludes Gradle/APK/emulator/device execution. |
| **TypeScript Static Check** | `npm run typecheck` | **`0`** | **`0` TypeScript errors** (`tsc --noEmit`) | Static type verification across full repository. |
| **Targeted ESLint** | `npx eslint src/features/academy src/localization` | **`0`** | **`0` errors, `0` warnings** | Zero lint defects introduced across Academy & Localization. |
| **Full Repository ESLint** | `npm run lint` | **`0`** | **`0` errors, `317` warnings** | Baseline warning count was `317`; A7 added **`0`** warnings. |
| **Patch Integrity Check** | `git diff --check` | **`0`** | **`0` whitespace errors or conflict markers** | Emits standard Windows LF->CRLF notices strictly on `9` pre-existing untouched tracked files. |

---

## 14. Remaining Blockers, Risks & Recommended Next Batch (`A8`)

1. **Unblocked Only by Human Authority (`0` Code Changes Remaining Before Review):** Technical refactoring of all `12` authored core drafts + `A40 v1.3.3` + `P14 v0.2.0` + `P16-B/C/D` visual drafts is complete. Remaining dependencies are strictly **human clinical, legal/privacy, bilingual FR/AR, nursing-educational, and Owner sign-offs** across:
   - The `5` Owner Decision Packages (`OWN-TRACK-A-GATE`, `OWN-META-GLOSSARY`, `OWN-A40-LEGACY`, `P6-OQ-022`, `P6-OQ-025`);
   - The `10` external blocker entries (`13` atomic codes: `C-1`, `CR-Q02`, `M2-AR-SEMANTIC` `"هذه المتابعة"`, `PEAU-SAINE-LESEE`, `CR-Q07`, `H-1`, `TN-OCC-ROLE-TERMINOLOGY`, `G-1/CR-10 & G-2`, `CR-21/CR-Q08`, `BARAKETI-DOI-CONFLICT`) + *Loi 2004-63 Art. 23 JORT* legal review;
   - Local full-text archival of the missing primary PDFs (`9/12` sources lacking archived PDFs) and P15 animator/workstation provisioning.
2. **Recommended Next Batch (`Batch A8 — External Review Packet Generation, Track A Preparation & Wave 3 Pre-Authoring Alignment`):**
   - **Step 1:** Present the `5` Owner Decision Packages (`§11`) and `10` Clinical/Bilingual/Legal Blocker Packets (`M2-AR-SEMANTIC`, `PEAU-SAINE-LESEE`, `C-1/CR-Q02`, `H-1/CR-Q07/TN-OCC-ROLE-TERMINOLOGY`, `G-1/G-2`, `CR-21`, `Law 2004-63`) for formal human signature (`docs/evidence/reviews/`).
   - **Step 2:** Upon `OWN-TRACK-A-GATE` + `OWN-META-GLOSSARY` + `OWN-A40-LEGACY` authorization, conduct external editorial/bilingual sign-off of `A40 v1.3.3` + `term-retrieval` (`M5-01 v1.2.1` subject to module-level readiness check) and retire `v1.0.0–v1.2.0` + `9` UI meta-terms cleanly.
   - **Step 3:** Immediately upon `C-1`/`CR-Q02` and `P6-OQ-022` closure, execute Wave 3 educational completion (`M2-02` shuffled `ordering` + `M2-03` ocular rinse + `M1` viral biology update + `P25-exposure-wash` consolidation), followed by `M3-02..04` (`post-H-1`) and `M4-02..04` (`post-G-1/G-2`) and `P15-V1` 25s Movement 2 pilot production. Native Android builds (`B22`), APK generation, and physical-device QA remain deferred until Academy content passes human review and upstream native `RNSVGPath` / `SanadKeystoreModule` issues are separately resolved.
