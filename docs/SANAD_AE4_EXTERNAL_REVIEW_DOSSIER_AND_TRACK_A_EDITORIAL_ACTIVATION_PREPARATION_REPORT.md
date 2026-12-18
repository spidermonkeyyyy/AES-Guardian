# SANAD — AE4: External Review Dossier & Track A Editorial Activation Preparation Report

**Programme:** SANAD Academy Excellence  
**Batch:** AE4 — External Review Dossier & Track A Editorial Activation Preparation  
**Disposition:** **PREPARED FOR INDEPENDENT HUMAN REVIEW ONLY** — Zero independent review performed, zero clinical/editorial approval granted, zero lifecycle promotion, zero content published, zero application source files modified.  
**Repository:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Audit & Packaging Date:** `2026-12-11`  
**Native Android Validation:** Explicitly deferred to the final SANAD programme stage (note: the N6 fresh-APK `RNSVGPath` startup blocker documented in [`SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md) remains open and unresolved).

---

## Executive Summary & Disposition

AE4 reconciles the live SANAD Academy repository against Batches **A0–A7**, **AE1–AE3**, **A33**, **A40**, **N6**, and **Research Programmes II–IV** and produces two operational review instruments without modifying a single line of application source code, pack content, schema, URL, localization key, or publication status:

1. **Workstream A — Track A Independent Editorial-Review Dossier:** A complete, verbatim, trilingual (`FR / EN / AR`) review package covering all **`16`** live entities classified `ready_for_editorial_review` in [`src/features/academy/readiness.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts) (**A40 `v1.3.1`** active-retrieval chain [`5` items], **A33 `M1-L4`** factual reporting chain [`4` items], **A33 `M5-L1`** work-organization prevention chain [`4` items], and the **`3` editorial-ready glossary terms** [`term-housekeeping`, `term-prevention`, `term-retrieval`]), plus transparent tracking of the **`2` `needs_bilingual_review` glossary terms** (`term-reporting`, `term-hand-hygiene`) and explicit delta reconciliation against the historical `A33` and `A40` freezes.
2. **Workstream B — Ten Clinical & Evidence Blocker Decision Cards:** Structured, strictly neutral, page/table/line-traceable decision cards reconciling all **`10`** registered blockers in [`CLINICAL_BLOCKED_ITEMS_REGISTER`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L992-L1123) together with all overlapping clinical, serological, statutory, and bibliographic conflicts from the [`SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md), [`SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md), and Whole-App Research Batches `02`/`03` (`S12` HIV 3-way contradiction, `F-1` anti-HBs `≥ 10` vs `> 10` vs `> 100 UI/L` + `> 6 doses` note, `DEC-FU-03` unknown-source PEP conflict, `TN-PCI-2022` `p. 136` erratum & `p. 146` obsolete AZT box, `CR-02` Arabic squeezing defect, `CD-11/CD-18` nurse `j0_serology_status = 'not_applicable'` authority, and `DEC-LEG-01/02`).
3. **Workstream C — Reviewer Allocation, Operations Workflow & Lifecycle Prerequisites:** Clear role remits (Clinical, Bilingual FR/AR MSA, Nursing-Educational/Editorial, Evidence & Legal/Privacy), tailored evidence packets, mandatory finding quality bars, disagreement escalation rules, strict five-stage state separation (`prepared for review` != `review initiated` != `review completed` != `approved` != `published`), and technical/publication prerequisites (including how `filterActiveAcademyContent` interacts with `moduleId` vs `supplementaryLessonIds`).

**Critical Historical-vs-Live Reconciliations Established in AE4:**
- **Source registry live count is `12` (`8` active, `4` reserve)** rather than the historical `A6` count of `11`, because AE3 appended [`source-manuel-pci-tunisie-2022`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6148-L6167) (`registryUsageStatus: 'unlinked_reserve'`).
- **Live vs `A33`/`A40` frozen package drift identified cleanly (not hidden):** Subsequent to `A40` (Dec 5), **A5** added `glossaryTermIds: ['term-retrieval']` to `lesson-active-retrieval-v1-3` ([`modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L1372)) while `term-retrieval` itself remains `draft`. Subsequent to `A33`, **A4** enriched `lessonReviewPackages` and `claimSourceMappings` with `contentVersion`, `sourceIds`, and `sourceLocators`, **A5** populated `glossaryTermIds` on `M1-L4` and `M5-L1`, and the live `modules.ts` pack includes sections omitted from the `A33` extract (`lesson-aes-reporting-introduction`, `lesson-aes-reporting-objective`, `lesson-aes-reporting-summary` in `M1-L4`; `lesson-prevention-system-safety-objective` in `M5-L1`).

> [!IMPORTANT]
> **Governance & Publication Reality Today:** Production learner-facing loading (`loadBundledAcademy()`) exposes **`0` core modules, `0` core clinical lessons, `0` glossary terms, `0` educational animations, and `1` supplementary educational pilot (`lesson-active-retrieval` `v1.0.0`, 1 MCQ)** via pack-level `SANAD-A5-*` internal technical markers on [`modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L7062-L7095). Zero external human reviewers have been appointed, contacted, or recorded for any Track A or Track B item.

---

## 1. Documents & Live Repository Sources Consulted (and Unavailable Materials)

### 1.1 Workspace Governance, Research & Implementation Documents Inspected

- **Prompt standard & frozen product/clinical registers:**
  - [`.agents/skills/sanad-prompt-standard/SKILL.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/.agents/skills/sanad-prompt-standard/SKILL.md)
  - [`SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md)
  - [`SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md)
  - [`SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md)
  - [`SANAD_Academy_Complete_Learning_Engine_Compendium.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md)
  - [`SANAD_Programme_IV_Master_Research_Report.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Programme_IV_Master_Research_Report.md)
- **Research Programmes II, III & Whole-App Evidence Audits:**
  - [`SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md)
  - [`SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md)
  - [`SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md)
  - [`SANAD_WHOLE_APP_RESEARCH_BATCH_02_TUNISIAN_SOURCE_RECONCILIATION.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_WHOLE_APP_RESEARCH_BATCH_02_TUNISIAN_SOURCE_RECONCILIATION.md)
  - [`SANAD_WHOLE_APP_RESEARCH_BATCH_03_CLINICAL_GOVERNANCE_AND_BILINGUAL_VALIDATION.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_WHOLE_APP_RESEARCH_BATCH_03_CLINICAL_GOVERNANCE_AND_BILINGUAL_VALIDATION.md)
- **Academy Batches, Visual Reports & Review Packages:**
  - [`SANAD_A4_ACADEMY_SOURCE_REGISTRY_METADATA_SCHEMA_RECONCILIATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A4_ACADEMY_SOURCE_REGISTRY_METADATA_SCHEMA_RECONCILIATION_REPORT.md)
  - [`SANAD_A5_ACADEMY_GLOSSARY_BILINGUAL_TERMINOLOGY_STANDARDIZATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A5_ACADEMY_GLOSSARY_BILINGUAL_TERMINOLOGY_STANDARDIZATION_REPORT.md)
  - [`SANAD_A6_NONCLINICAL_ACADEMY_READINESS_AND_EDITORIAL_PREPARATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A6_NONCLINICAL_ACADEMY_READINESS_AND_EDITORIAL_PREPARATION_REPORT.md)
  - [`SANAD_A7_ACADEMY_VISUAL_ACTIVITY_REPAIR_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A7_ACADEMY_VISUAL_ACTIVITY_REPAIR_REPORT.md)
  - [`SANAD_AE2_ACADEMY_EXPERIENCE_FOUNDATION_AND_EVIDENCE_ROADMAP_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_AE2_ACADEMY_EXPERIENCE_FOUNDATION_AND_EVIDENCE_ROADMAP_REPORT.md)
  - [`SANAD_AE3_EVIDENCE_CENTRE_VISUAL_ASSETS_AND_PROGRESS_TRUTH_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_AE3_EVIDENCE_CENTRE_VISUAL_ASSETS_AND_PROGRESS_TRUTH_REPORT.md)
  - [`SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md)
  - [`SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md)
  - [`SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md)
  - [`SANAD_P16_E_ANIMATION_INTEGRATION_QUALITY_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P16_E_ANIMATION_INTEGRATION_QUALITY_REPORT.md)
  - [`SANAD_P25_IMAGE_BASED_INTERACTIVE_QUIZ_IMPLEMENTATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P25_IMAGE_BASED_INTERACTIVE_QUIZ_IMPLEMENTATION_REPORT.md)
- **Live Academy Source & Tests Audited Directly:**
  - [`src/features/academy/modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts)
  - [`src/features/academy/readiness.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts)
  - [`src/features/academy/validation.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts)
  - [`src/features/academy/screens/AcademyReferencesScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyReferencesScreen.tsx)
  - [`src/features/academy/screens/AcademyLessonReaderScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx)
  - [`src/features/academy/__tests__/readiness-audit.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts)

### 1.2 Explicitly Unavailable or Non-Local Materials (Never Reconstructed)

| Missing / Non-Local Material | Status in Live Workspace | Impact on AE4 |
|---|---|---|
| **Research Programme I (`programme-i`)** | Absent from `docs/` (confirmed across A0–A7, A40, Programme IV) | Excluded from citations; never inferred or reconstructed. |
| **External Human Reviewer Sign-Off Records** | `0` signed clinical, Arabic medical-linguistic, legal, or editorial records on disk | All Track A items remain unapproved (`draft`) and all Track B blockers remain unresolved. |
| **Standalone A40 Files (`_BASELINE.md`, `_RUBRIC_AND_RESPONSE.md`, `_MANIFEST.md`)** | Superseded per A41 reconciliation inside single-file [`SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md#L342-L389) | Verified via exact delimited-block SHA-256 hashes in Section 9. |
| **Local PDF Archives for Reserve/External Records** | Only `3` PDFs are archived locally under [`docs/evidence/sources/`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf) (`TN-AES-2025`, `TN-ARV-2020`, `Loi 2004-63` INS copy). Journal articles (`Roediger & Butler 2011`, `Braiki 2019`, `Tlili 2020/2022`, `Baraketi 2026`), WHO/CDC posters, and `manuel-dv28-03-2022.pdf` are not archived on disk inside `docs/evidence/` | Reflected transparently in Evidence Reviewer & Decision Card provenance classifications (`Batch 02` previously verified `manuel-dv28-03-2022.pdf` live on `santetunisie.rns.tn`). |
| **Independent JORT Gazetted Copy of `Loi 2004-63` & Statutory AT/CMI Circulars** | [`source-tunisia-privacy-law-2004-63`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6067-L6088) uses INS-hosted French copy; `Lois 94-28 / 95-56 / 88-95`, `Décret 2000-1985`, `Circulaire 35/92` are not archived in `docs/evidence/sources/` | Legal/Privacy reviewer must confirm JORT authenticity and CNAM/SST scope where cited. |

---

## 2. Pre-AE4 & Post-AE4 Repository Preservation Audit

Every rule protecting the working tree was respected strictly: zero staged files, zero commits, zero source/schema/package/Android/Gradle changes, preservation of pre-existing deletion `src/assets/images/welcome/sanad-welcome-illustration.png`, preservation of all `10` tracked `android/.gradle/` files, and addition of **only this single AE4 deliverable markdown report**.

| Metric / Path | Pre-AE4 Baseline | Post-AE4 Final | Delta Explained |
|---|---|---|---|
| **Active Branch** | `migration/aes-guardian` | `migration/aes-guardian` | Unchanged |
| **`HEAD` Commit** | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859de9978f0de6ad048cfd758fcd26a70a35` | Unchanged |
| **Total `git status --porcelain -uall` Entries** | `1,034` | `1,035` | `+1` untracked AE4 report only |
| **Staged Changes** | `0` | `0` | Unchanged |
| **Unstaged Tracked Modified (` M`)** | `154` | `154` | Unchanged (`0` source edits) |
| **Unstaged Tracked Deleted (` D`)** | `1` | `1` | Pre-existing `src/assets/images/welcome/sanad-welcome-illustration.png` preserved |
| **Untracked Files (`??`)** | `879` | `880` | `+1` (`docs/SANAD_AE4_EXTERNAL_REVIEW_DOSSIER_AND_TRACK_A_EDITORIAL_ACTIVATION_PREPARATION_REPORT.md`) |

*(Full pre/post cryptographic SHA-256 parity across key preserved source files, manifests, local evidence PDFs, A40 blocks, and all 10 tracked `android/.gradle/` files is recorded in Section 9.)*

---

## 3. Live Academy Content & Readiness Inventory Reconciliation

Direct AST inspection of [`src/features/academy/modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) and execution of [`readiness-audit.test.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts) establish the following exact live counts (`2026-12-11`), superseding any older historical report snapshot:

### 3.1 Live Content Pack Counts (`BUNDLED_ACADEMY_CONTENT`)

| Entity Type | Live Total | Published | Under Clinical Review | Draft | Historical Delta vs A6 / Earlier Snapshots |
|---|---|---|---|---|---|
| **Modules** | **`5`** | `0` | `0` | `5` | Unchanged (`0` published core modules; M2–M4 still hold `7` unauthored `plannedLessonIds`). |
| **Lessons** | **`20`** | **`1`** | **`10`** | **`9`** | `12 core`, `8 supplementary`; `9 educational`, `11 clinical`; `3 M1` core lessons (`aes-definition`, `aes-routes-categories`, `aes-fluids-and-risk`) remain `contentCategory: 'educational'` despite `clinical_sensitive` review packages. |
| **Planned Unauthored Core Slots** | **`7`** | — | — | — | `module-react-immediately-lesson-03`, `module-consult-promptly-lesson-02/03/04`, `module-understand-followup-lesson-02/03/04` (string IDs only; `0` authored lessons). |
| **Objectives** | **`20`** | **`1`** | **`10`** | **`9`** | `9 educational`, `11 clinical`. |
| **Activities** | **`27`** | **`1`** | **`10`** | **`16`** | Types: `mcq: 14`, `true_false: 4`, `scenario_branch: 3`, `image_hotspot: 3` (`VISUAL_ACTIVITY_ORPHAN_REGISTER` intentional orphans), `multi_select: 1`, `ordering: 1`, `constructed_recall: 1`, `matching: 0`. (`16 educational`, `11 clinical`). |
| **Glossary Terms** | **`28`** | **`0`** | **`14`** | **`14`** | `14 educational`, `14 clinical`; domains: `exposure_clinical: 9`, `prevention_ipc: 7`, `occupational_reporting: 2`, `educational_meta: 10`; A5 equivalence: `12 aligned`, `13 needs_expert_review`, `3 disputed_regional_variant`. |
| **Missing Clinical Glossary Slots** | **`17`** | — | — | — | Structurally registered in [`MISSING_CLINICAL_GLOSSARY_SLOTS`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L1125-L1373); **`0`** inserted into pack. |
| **Educational Animations (P16)** | **`3`** | **`0`** | **`3`** | `0` | `handHygieneAnimation` (6 scenes), `ppeDonningDoffingAnimation` (10 scenes), `immediateExposureResponseAnimation` (5 scenes). |
| **Source References** | **`12`** | — | — | — | **`+1` delta vs A6 (`11`):** AE3 added [`source-manuel-pci-tunisie-2022`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6148-L6167) (`unlinked_reserve`). Breakdown: `8 active_lesson_evidence`, `4 unlinked_reserve`, `1 unresolved_conflict` (`source-baraketi-2026`), `1 metadata_tension` (`source-roediger-butler-2011`). |
| **Claim-Source Mappings** | **`16`** | — | — | — | `15 verified`, `1 secondary_record` (`claim-aes-fluids-risk`); `14 clinical_sensitive`, `2 non_clinical` (`claim-aes-factual-reporting`, `claim-system-level-prevention`); `16/16` carry explicit A4 `sourceLocators`. |
| **Lesson Review Packages** | **`16`** | — | — | — | `14 clinical_sensitive`, `2 non_clinical`. The `4` active-retrieval lessons (`v1.0.0`, `v1.1.0`, `v1.2.0`, `v1.3.1`) sit outside `lessonReviewPackages` (`v1.3.1` uses [`SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md)). |

### 3.2 Readiness Classification of All `48` `contentCategory: 'educational'` Entities

Verified live against [`NON_CLINICAL_CONTENT_READINESS_REGISTER`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L204-L867) (`48/48` covered, `0` missing, `0` stale):

| Readiness Disposition | Count | Included Entity IDs & Statuses | Track A Disposition in AE4 |
|---|---|---|---|
| **`ready_for_editorial_review`** | **`16`** | **A40 v1.3.1 chain (`5` `draft`):** `lesson-active-retrieval-v1-3`, `objective-active-retrieval-v1-3`, `activity-active-retrieval-discrimination-v1-3`, `activity-active-retrieval-application-v1-3`, `activity-active-retrieval-constructed-recall-v1-3`<br>**A33 M1-L4 chain (`4` `draft`):** `lesson-aes-exposure-and-reporting`, `objective-aes-factual-reporting`, `activity-aes-factual-reporting`, `activity-aes-reporting-filing-boundary`<br>**A33 M5-L1 chain (`4` `draft`):** `lesson-prevention-system-safety`, `objective-system-level-prevention`, `activity-prevention-system-safety`, `activity-prevention-system-safety-application`<br>**Glossary (`3` `draft`):** `term-housekeeping`, `term-prevention`, `term-retrieval` | **Primary Dossier in Workstream A (§4.2–§4.5)** |
| **`needs_bilingual_review`** | **`2`** | `term-reporting` (`draft`), `term-hand-hygiene` (`draft`) | **Documented in Workstream A (§4.5)** for bilingual/WHO scope check |
| **`needs_revision`** | **`3`** | `lesson-active-retrieval`, `objective-active-retrieval`, `activity-active-retrieval` (sole live `published` `v1.0.0` pilot) | Keep temporarily published until A40 `v1.3.1` is approved & promoted separately |
| **`blocked`** | **`9`** | `M1-L1/L2/L3` chains (`lesson-aes-definition`, `objective-aes-definition`, `activity-aes-definition`; `lesson-aes-routes-categories`, `objective-aes-routes`, `activity-aes-routes`; `lesson-aes-fluids-and-risk`, `objective-aes-fluids`, `activity-aes-fluids` — all `under_clinical_review`) | Excluded from Track A: mis-tagged `'educational'` despite `clinical_sensitive` packages (`activity-aes-definition` and `activity-aes-fluids` lack `feedbackSpec.clinicalBoundary`) |
| **`withdrawal_candidate`** | **`18`** | **Superseded active-retrieval lineages (`9` `draft`):** `v1.1.0` (`lesson-active-retrieval-v1-1`, `objective-active-retrieval-v1-1`, `activity-active-retrieval-application-v1-1`, `activity-active-retrieval-final-v1-1`) + `v1.2.0` (`lesson-active-retrieval-v1-2`, `objective-active-retrieval-v1-2`, `activity-active-retrieval-discrimination-v1-2`, `activity-active-retrieval-application-v1-2`, `activity-active-retrieval-final-order-v1-2`)<br>**Pure meta-UI glossary (`9` `draft`):** `term-lesson`, `term-quiz`, `term-scenario`, `term-feedback`, `term-glossary`, `term-academy`, `term-module`, `term-alias`, `term-published` | Awaiting PO/editorial decision to retire cleanly without touching `term-retrieval` or `HelpGlossaryScreen` (`glossary.term1..14`) |

---

## 4. Workstream A — Track A Independent Editorial-Review Dossier

> [!CAUTION]
> **Verbatim Integrity Notice:** All French, English, and Arabic strings quoted inside Section 4 are reproduced **verbatim** from live [`src/features/academy/modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) as inspected on `2026-12-11`. Existing defects, phrasing choices, and `draft` statuses are preserved without silent polishing. Analyst notes and open questions are visually separated from quoted copy.

### 4.1 Reviewer-Specific Lenses & Permitted Review Outcomes

Each reviewer operates strictly inside their domain remit and selects one **proposed review outcome** (`accepted`, `accepted_with_changes`, `revise`, `blocked`, `out_of_scope`) — **not** an Academy publication lifecycle state:

1. **Clinical Reviewer (Mandatory Boundary Check Even on Track A):**
   - Verify no Track A item embeds clinical recommendations, hidden care sequences, dosage/antiseptic rules, serology timing, or triage directives.
   - Flag any item that should be reclassified `clinical_sensitive` (especially `M1-L4` factual AES examples touching gloves/sharps or `term-hand-hygiene`).
   - Do **not** sign off clinical protocols (`C-1`, `CR-Q02`, `G-1`, `H-1`, `F-1`) through a Track A rubric.
2. **Bilingual Reviewer (FR / AR MSA Semantic Equivalence & Register):**
   - Audit French and Modern Standard Arabic (`Fusha`, Western digits `0–9`, bidi isolation `\u2066...\u2069` on inline Latin tokens) side-by-side (`EN` audited as tertiary developer reference where supported).
   - Confirm Tunisian institutional clarity (e.g., `تقرير الواقعة` vs statutory `التصريح`, `تنظيم مساحة الرعاية`) without slipping into colloquial Darija or overriding open `CR-Q07` disputes.
3. **Nursing-Educational / Editorial Reviewer:**
   - Assess constructive alignment between `learning_objective`, instructional sections, distractors, and `feedbackSpec` (`rationale`, `retryGuidance`).
   - Verify non-punitive tone (no shame, timers, or implied clinical competence/mastery) and reading burden on mobile (`360`-char FR worked example in `A40` `v1.3.1`).
   - Confirm ephemeral `constructed_recall` and `scenario_branch` activities remain ungraded participation rather than objective mastery evidence (`A29`).
4. **Evidence Reviewer:**
   - Verify every educational claim against the cited source record and `sourceLocators`, separating **source existence** (`archive` vs `online metadata`) from **jurisdiction** (`Tunisian statute` vs `Tunisian Guide` vs `cognitive science`) and **claim-level support**.
   - Check that `source-roediger-butler-2011` (`primary_study` vs `verified_secondary_record` metadata tension) and `source-tunisia-privacy-law-2004-63` (`INS` copy, Art. 23 confidentiality only) are never overstated.

---

### 4.2 Group 1 — A40 `v1.3.1` Active Retrieval Learning Chain (`5` Track A Entities)

**Chain Identity & Relationship Map:**
- **Parent Lesson:** `lesson-active-retrieval-v1-3` (`status: 'draft'`, `contentCategory: 'educational'`, `curriculumScope: 'supplementary'`, `moduleId: 'module-understand-aes'` [note: parent core module is `draft`], `review.version: '1.3.1'`, `estimatedMinutes: 6`, `glossaryTermIds: ['term-retrieval']`)
- **Linked Objective:** `objective-active-retrieval-v1-3` (`cognitiveLevel: 'apply'`, `assessmentActivityIds: ['activity-active-retrieval-discrimination-v1-3']` **only**)
- **Linked Activities (`3`):**
  1. `activity-active-retrieval-constructed-recall-v1-3` (`type: 'constructed_recall'`, private/ephemeral/ungraded — practice only)
  2. `activity-active-retrieval-discrimination-v1-3` (`type: 'mcq'`, `retryPolicy: { allowRetry: true }` — sole mapped assessment)
  3. `activity-active-retrieval-application-v1-3` (`type: 'scenario_branch'`, `fictionalCase: true`, `retryPolicy: { allowRetry: true }` — ungraded practice)
- **Canonical Baseline Hash Reference:** [`SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md) Section 1 (`BASELINE` SHA-256 verified live: `1F4E995B7AD58DC5556DAEE484920D539FA64B5E91E514005541F8EB0C00F8AA`; `RUBRIC` SHA-256: `783ECD8CEA4C2EB5DCFB2D2D2CA96FBB35147B8C8101BD647A90C120801BCAD9`).
- **Critical Live Delta vs A40 Package (`2026-12-05` -> `2026-12-11`):** In [`modules.ts:1372`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L1372), Batch **A5** added `glossaryTermIds: ['term-retrieval']` to `lesson-active-retrieval-v1-3` (`glossaryTermIds` was absent when A40 froze its baseline hash; `term-retrieval` itself remains `draft`, so reviewers should review `v1.3.1` alongside `term-retrieval` in §4.5 and treat `glossaryTermIds` as a post-A40 structural link).

#### Verbatim Content & Sequence (`learningSequence` Order: `1 -> 8`)

**Lesson Title & Objective (`lesson-active-retrieval-v1-3`, `objective-active-retrieval-v1-3`):**
- **Title FR:** `Rappeler, vérifier, reformuler — brouillon`
- **Title EN:** `Retrieve, check, restate — draft`
- **Title AR:** `تذكّر، تحقّق، أعد الصياغة — مسودة`
- **Objective FR:** `Distinguer le rappel de la relecture, choisir une séquence de rappel-vérification dans un contexte fictif et en reconstruire les étapes avec ses propres mots.`
- **Objective EN:** `Distinguish retrieval from rereading, choose a recall-and-check sequence in a fictional context, and reconstruct its steps in your own words.`
- **Objective AR:** `ميّز الاستدعاء عن إعادة القراءة، واختر تسلسل التذكر والتحقق في سياق افتراضي، وأعد بناء خطواته بكلماتك الخاصة.`

**Step 1 — `lesson-active-retrieval-v1-3-initial-recall` (`reflection_prompt`, `draft`):**
- **FR:** `Avant de lire la suite, essayez de rappeler une idée étudiée récemment sans ouvrir votre ressource. Gardez cette tentative pour vous ; rien n’est enregistré.`
- **EN:** `Before reading on, try to recall a recently studied idea without opening your source. Keep this attempt to yourself; nothing is recorded.`
- **AR:** `قبل المتابعة، حاول تذكر فكرة درستها مؤخراً دون فتح المصدر. احتفظ بالمحاولة لنفسك؛ لا يتم تسجيل أي شيء.`

**Step 2 — `lesson-active-retrieval-v1-3-objective` (`learning_objective`):** Renders `objective-active-retrieval-v1-3`.

**Step 3 — `lesson-active-retrieval-v1-3-principle` (`explanatory_text`, `draft`):**
- **Title FR / EN / AR:** `Une tentative avant la vérification` / `An attempt before checking` / `محاولة قبل التحقق`
- **FR:** `La récupération active consiste à essayer de retrouver une idée en mémoire avant de consulter à nouveau la ressource. La comparaison avec la source permet ensuite de vérifier et de corriger la formulation. Cette leçon présente une stratégie d’étude ; elle ne garantit aucun résultat.`
- **EN:** `Active retrieval means trying to bring an idea to mind before consulting the source again. Comparing with the source afterward allows you to check and correct your wording. This lesson presents a study strategy; it does not guarantee an outcome.`
- **AR:** `يعني الاستدعاء النشط محاولة استحضار فكرة من الذاكرة قبل الرجوع إلى المصدر. وتتيح المقارنة بالمصدر بعد ذلك التحقق من الصياغة وتصحيحها. يعرض هذا الدرس استراتيجية للدراسة؛ ولا يضمن أي نتيجة.`

**Step 4 — `lesson-active-retrieval-v1-3-worked-example` (`explanatory_text`, `draft`):**
- **Title FR / EN / AR:** `Exemple guidé et non clinique` / `Worked, non-clinical example` / `مثال توضيحي غير سريري`
- **FR (`360` chars):** `Un programme fictif annonce qu’une exposition de photos ouvre à 10 h et que l’entrée se trouve rue des Jardins. Relire et recopier ces détails pendant que le programme reste ouvert ne demande pas de les retrouver sans aide. Pour essayer le rappel, on peut masquer le programme, tenter de retrouver l’heure et le lieu, puis le rouvrir pour comparer et corriger.`
- **EN:** `A fictional photo-exhibition program says it opens at 10 and the entrance is on Garden Street. Rereading and copying these details while the program stays open does not require recalling them without help. To try retrieval, hide the program, attempt to recall the time and place, then reopen it to compare and correct.`
- **AR:** `يذكر برنامج افتراضي لمعرض صور أنه يفتح الساعة 10 وأن المدخل في شارع الحدائق. لا تتطلب إعادة قراءة التفاصيل ونسخها أثناء بقاء البرنامج مفتوحاً تذكرها دون مساعدة. لتجربة الاستدعاء، أخفِ البرنامج وحاول تذكر الوقت والمكان ثم أعد فتحه للمقارنة والتصحيح.`

**Step 5 — Activity 1: `activity-active-retrieval-constructed-recall-v1-3` (`constructed_recall`, `draft`, ungraded private response):**
- **Prompt (FR/EN/AR):** `Sans revenir à l’explication, décrivez brièvement la séquence qui aide à essayer de retrouver une idée puis à vérifier votre formulation.` / `Without returning to the explanation, briefly describe the sequence for trying to recall an idea and then checking your wording.` / `دون الرجوع إلى الشرح، صِف بإيجاز التسلسل الذي يساعد على محاولة استحضار فكرة ثم التحقق من صياغتك.`
- **Instructions (FR/EN/AR):** `Écrivez avec vos propres mots, puis affichez la réponse modèle quand vous le souhaitez.` / `Write in your own words, then reveal the model answer whenever you are ready.` / `اكتب بكلماتك الخاصة، ثم اعرض الإجابة النموذجية عندما تكون مستعداً.`
- **Model Answer (`modelAnswer`, non-graded reference):** `Masquer ou fermer la ressource ; essayer de rappeler ou d’expliquer l’idée sans la regarder ; rouvrir la source, comparer sa formulation et corriger les écarts utiles.` / `Hide or close the source; try to recall or explain the idea without looking; reopen the source, compare your wording and correct useful gaps.` / `أخفِ المصدر أو أغلقه؛ وحاول تذكر الفكرة أو شرحها دون النظر؛ ثم أعد فتح المصدر وقارن صياغتك وصحح الفجوات المفيدة.`
- **Comparison Guidance (`comparisonGuidance`):** `La formulation peut varier. Les éléments essentiels sont l’essai sans consulter la ressource, puis la vérification avec celle-ci.` / `Wording can vary. The essential elements are an attempt without consulting the source, followed by checking against it.` / `يمكن أن تختلف الصياغة. والعناصر الأساسية هي المحاولة دون الرجوع إلى المصدر، ثم التحقق باستخدامه.`
- **General Feedback / Reflection Prompt:** General: `Comparez librement votre formulation aux éléments proposés ; elle n’est ni notée ni interprétée.` / `Compare your wording with the elements shown; it is neither graded nor interpreted.` / `قارن صياغتك بالعناصر المعروضة باختيارك؛ لا تُمنح درجة ولا تُفسر.` Reflection: `En silence, remarquez ce que vous aviez inclus ou oublié. Cette réflexion reste volontaire et n’est pas enregistrée.` / `Privately notice what you included or missed. This reflection is voluntary and is not recorded.` / `لاحظ لنفسك ما أدرجته أو أغفلته. هذا التأمل اختياري ولا يتم تسجيله.`

**Step 6 — Activity 2: `activity-active-retrieval-discrimination-v1-3` (`mcq`, `draft`, sole mapped assessment on `objective-active-retrieval-v1-3`):**
- **Prompt (FR/EN/AR):** `Quelle séquence distingue le mieux une tentative de récupération d’une relecture ?` / `Which sequence best distinguishes a retrieval attempt from rereading?` / `أي تسلسل يميّز أفضل بين محاولة الاستدعاء وإعادة القراءة؟`
- **Instructions (FR/EN/AR):** `Choisissez une réponse.` / `Choose one answer.` / `اختر إجابة واحدة.`
- **General Feedback (FR/EN/AR):** `Une tentative de rappel précède la consultation de la ressource ; la vérification vient ensuite.` / `A retrieval attempt comes before consulting the source; checking follows.` / `تسبق محاولة الاستدعاء الرجوع إلى المصدر؛ ويأتي التحقق بعدها.`
- **Options & Option Feedback:**
  - `retrieval-v1-3-reread-copy` (Incorrect): FR `Laisser la fiche visible, la relire puis recopier les phrases.` | EN `Keep the note visible, reread it, then copy the sentences.` | AR `أبقِ البطاقة ظاهرة، وأعد قراءتها ثم انسخ الجمل.` -> Feedback: FR `La ressource reste visible : la séquence ne commence pas par un essai de rappel sans aide.` | EN `The source stays visible: the sequence does not begin with an unsupported retrieval attempt.` | AR `يبقى المصدر ظاهراً؛ فلا يبدأ التسلسل بمحاولة استدعاء دون مساعدة.`
  - `retrieval-v1-3-recall-check` (**Correct `correctOptionId`**): FR `Masquer la fiche, essayer de rappeler l’idée, puis la rouvrir pour comparer et corriger.` | EN `Hide the note, try to recall the idea, then reopen it to compare and correct.` | AR `أخفِ البطاقة، وحاول تذكر الفكرة، ثم أعد فتحها للمقارنة والتصحيح.` -> Feedback: FR `La tentative a lieu sans consulter la fiche, puis la vérification permet de comparer et corriger.` | EN `The attempt happens without consulting the note, then checking allows comparison and correction.` | AR `تحدث المحاولة دون الرجوع إلى البطاقة، ثم يتيح التحقق المقارنة والتصحيح.`
  - `retrieval-v1-3-recall-stop` (Incorrect): FR `Masquer la fiche, essayer de rappeler l’idée, puis s’arrêter sans vérifier.` | EN `Hide the note, try to recall the idea, then stop without checking.` | AR `أخفِ البطاقة، وحاول تذكر الفكرة، ثم توقف دون التحقق.` -> Feedback: FR `Cette option comprend un essai de rappel, mais omet la vérification avec la ressource.` | EN `This option includes a retrieval attempt but omits checking against the source.` | AR `يتضمن هذا الخيار محاولة استدعاء لكنه يغفل التحقق بالرجوع إلى المصدر.`

**Step 7 — Activity 3: `activity-active-retrieval-application-v1-3` (`scenario_branch`, `draft`, `fictionalCase: true`, ungraded practice):**
- **Prompt (FR/EN/AR):** `Mina souhaite pouvoir retrouver demain deux détails d’un programme fictif de jardin communautaire. Quelle stratégie d’étude pourrait-elle essayer ?` / `Mina wants to recall two details from a fictional community-garden program tomorrow. Which study strategy could she try?` / `تريد مينا تذكر تفصيلين غداً من برنامج افتراضي لحديقة مجتمعية. ما استراتيجية الدراسة التي يمكنها تجربتها؟`
- **Instructions (FR/EN/AR):** `Choisissez une option et lisez le retour correspondant.` / `Choose an option and read its feedback.` / `اختر خياراً واقرأ ملاحظاته.`
- **Scenario Label (`scenarioLabel`):** `Mise en pratique fictive et non clinique` / `Fictional, non-clinical application` / `تطبيق افتراضي وغير سريري`
- **Initial Node (`retrieval-v1-3-application-start`):** `Le programme indique que les semis commencent à 9 h et que le matériel se récupère à la serre. Mina veut essayer de rappeler ces détails.` / `The program says seed planting starts at 9 and supplies are collected at the greenhouse. Mina wants to try recalling these details.` / `يذكر البرنامج أن زراعة البذور تبدأ الساعة 9 وأن الأدوات تؤخذ من البيت الزجاجي. تريد مينا محاولة تذكر هذه التفاصيل.`
- **Branches (`3` choices -> `3` terminal `'completed'` nodes):**
  1. `retrieval-v1-3-visible`: `Garder le programme ouvert, relire les détails et les recopier.` / `Keep the program open, reread the details and copy them.` / `أبقِ البرنامج مفتوحاً، وأعد قراءة التفاصيل وانسخها.` -> Rationale: `La source reste disponible pendant la lecture et la copie ; Mina ne tente pas de retrouver les détails avant de les revoir.` / `The source remains available during reading and copying; Mina does not try recalling the details before seeing them again.` / `يبقى المصدر متاحاً أثناء القراءة والنسخ؛ ولا تحاول مينا استحضار التفاصيل قبل رؤيتها مجدداً.` -> Terminal `retrieval-v1-3-visible-end` debrief: `Comparez cette lecture avec un essai de rappel effectué avant de consulter la ressource.` / `Compare this rereading with a retrieval attempt made before consulting the source.` / `قارن إعادة القراءة بمحاولة استدعاء تسبق الرجوع إلى المصدر.`
  2. `retrieval-v1-3-recall-check` (Principle-aligned choice): `Masquer le programme, essayer de rappeler l’heure et le lieu, puis le rouvrir pour comparer.` / `Hide the program, try to recall the time and place, then reopen it to compare.` / `أخفِ البرنامج، وحاول تذكر الوقت والمكان، ثم أعد فتحه للمقارنة.` -> Rationale: `Mina essaie de retrouver les détails sans la source, puis la consulte pour vérifier et corriger.` / `Mina tries to recall the details without the source, then consults it to check and correct.` / `تحاول مينا تذكر التفاصيل دون المصدر، ثم ترجع إليه للتحقق والتصحيح.` -> Terminal `retrieval-v1-3-check-end` debrief: `Le contexte change, mais l’ordre reste : masquer, essayer de rappeler, puis vérifier et corriger.` / `The context changes, but the order remains: hide, try to recall, then check and correct.` / `يتغير السياق لكن الترتيب يبقى: أخفِ، وحاول التذكر، ثم تحقق وصحح.`
  3. `retrieval-v1-3-no-check`: `Masquer le programme, deviner les détails et s’arrêter sans vérifier.` / `Hide the program, guess the details and stop without checking.` / `أخفِ البرنامج، وخمّن التفاصيل، وتوقف دون التحقق.` -> Rationale: `Masquer la source permet un essai, mais sans vérification Mina ne compare pas sa réponse au programme.` / `Hiding the source allows an attempt, but without checking Mina does not compare her response with the program.` / `يتيح إخفاء المصدر المحاولة، لكن دون التحقق لا تقارن مينا إجابتها بالبرنامج.` -> Terminal `retrieval-v1-3-no-check-end` debrief: `L’essai de rappel est présent ; la consultation finale permettrait de comparer et corriger.` / `A retrieval attempt is present; a final source check would allow comparison and correction.` / `توجد محاولة استدعاء؛ ويمكن للتحقق النهائي من المصدر إتاحة المقارنة والتصحيح.`
- **General Feedback:** `Le scénario illustre une stratégie d’étude possible ; il ne mesure ni mémoire durable ni compétence.` / `The scenario illustrates one possible study strategy; it measures neither lasting memory nor competence.` / `يوضح السيناريو استراتيجية دراسة ممكنة؛ ولا يقيس ذاكرة دائمة ولا كفاءة.`

**Step 8 — `lesson-active-retrieval-v1-3-source` (`reference_card`, `sourceReferenceIds: ['source-roediger-butler-2011']`):**
- **FR:** `La source étaye l’illustration d’une tentative de récupération avant la vérification. Elle ne justifie pas une promesse de résultat individuel, de transfert ou de compétence clinique.`
- **EN:** `The source supports illustrating a retrieval attempt before checking. It does not justify promising individual outcomes, transfer or clinical competence.`
- **AR:** `يدعم المصدر توضيح محاولة الاستدعاء قبل التحقق. ولا يبرر ضمان نتائج فردية أو انتقال التعلم أو الكفاءة السريرية.`

**Evidence, Editorial Notes & Reviewer Questions (`v1.3.1`):**
- **Source & Classification Tension:** `source-roediger-butler-2011` (`Trends in Cognitive Sciences`, 2011, 15(1):20–27, `https://doi.org/10.1016/j.tics.2010.09.003`) carries `evidenceClassification: 'primary_study'` alongside `verificationStatus: 'verified_secondary_record'` (`bibliographicDiscrepancy.status: 'metadata_tension'`) with no archived local PDF copy. Furthermore, `claimSourceMappings` contains only `claim-active-retrieval` (mapped to `v1.0.0` `lesson-active-retrieval`), not a separate `v1.3.1` claim mapping (`SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md` serves as the `v1.3.1` baseline).
- **Known Length / Localization Note:** FR `worked-example` body is `360` characters (slightly above A6's `350`-character mobile heuristic); `objective-active-retrieval-v1-3` AR opens with imperative `ميّز ... واختر ... وأعد بناء` whereas FR/EN use infinitives `Distinguer ... choisir ... reconstruire` — confirm Arabic register consistency across objectives. Also verify removing/replacing `"— brouillon"` / `"— draft"` / `"— مسودة"` from lesson titles **only** in a future post-approval release edit.
- **Reviewer Questions:** (1) Does `activity-active-retrieval-discrimination-v1-3` distinguish retrieval-then-checking cleanly without rewarding shallow cue matching? (2) Is the `360`-char FR worked example clear on small phones? (3) Does the `constructed_recall` model reveal avoid implying automated scoring? (4) Should `claimSourceMappings` add a dedicated `v1.3.1` mapping before replacing `v1.0.0`?

---

### 4.3 Group 2 — A33 `M1-L4` Factual Reporting Learning Chain (`4` Track A Entities)

**Chain Identity & Relationship Map:**
- **Parent Lesson:** `lesson-aes-exposure-and-reporting` (`status: 'draft'`, `contentCategory: 'educational'`, `curriculumScope: 'core'`, `moduleId: 'module-understand-aes'`, `review.version: '1.0.0'`, `estimatedMinutes: 4`, `glossaryTermIds: ['term-aes', 'term-reporting', 'term-declaration', 'term-source-patient']`)
- **Linked Objective:** `objective-aes-factual-reporting` (`cognitiveLevel: 'apply'`, `prerequisiteObjectiveIds: ['objective-aes-definition']`, `assessmentActivityIds: ['activity-aes-factual-reporting', 'activity-aes-reporting-filing-boundary']`)
- **Review Package & Claim Mapping:** [`lessonReviewPackages` `M1-L4`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6567-L6596) (`clinicalSensitivity: 'non_clinical'`, pending domains: `bilingual_linguistic`, `editorial`, plus Legal/Privacy check in `readiness.ts`); [`claim-aes-factual-reporting`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6257-L6275) (`clinicalSensitivity: 'non_clinical'`, `status: 'verified'`, `sourceLocators`: `source-tunisia-privacy-law-2004-63` -> `Organic Law 2004-63, Article 23 (INS-hosted copy, PDF p. 5)`; `source-guide-national-aes-2025` -> `Guide National AES 2025, pp. 13 and 24`).
- **Live vs A33 Baseline Delta Reconciled:** Live [`modules.ts:1554-1654`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L1554-L1654) contains **`7`** sections (`introduction`, `objective`, `explanation`, `worked-example`, `privacy`, `source`, `summary`), whereas [`SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md#L213-L266) extracted only `4` sections (`explanation`, `worked-example`, `privacy`, `source`) and predated A4 `sourceLocators`/`contentVersion` and A5 `glossaryTermIds`. **Reviewers must assess the live 7-section chain below.** Note also that all four linked glossary terms (`term-aes`, `term-reporting`, `term-declaration`, `term-source-patient`) remain `draft` or `under_clinical_review`.

#### Verbatim Content & Activities (`modules.ts:1545-1670`, `4366-4550`, `4852-4872`)

- **Title (FR/EN/AR):** `Décrire factuellement une AES` / `Describe a blood exposure factually` / `وصف التعرض للدم بعبارات واقعية`
- **Objective `objective-aes-factual-reporting` (FR/EN/AR):** `Choisir un compte rendu bref qui sépare les faits observables des interprétations non vérifiées et des démarches administratives.` / `Select a concise account that separates observable facts from unverified interpretations and administrative claims.` / `اختيار وصف موجز يفصل الوقائع الملحوظة عن التفسيرات غير المتحققة والإجراءات الإدارية.`

**Sections (`7` in live pack, all `draft`, `contentCategory: 'educational'`):**
1. `lesson-aes-reporting-introduction` (`explanatory_text`, `sourceReferenceIds: ['source-guide-national-aes-2025']`):
   - **Title (FR/EN/AR):** `Pourquoi décrire précisément?` / `Why describe accurately?` / `لماذا نوصِف بدقة؟`
   - **Body FR:** `Une description utile distingue les faits observés des suppositions et garde visibles les éléments inconnus. Cette compétence aide à transmettre les circonstances sans ajouter de cause, de jugement ou de démarche que le récit ne confirme pas.`
   - **Body EN:** `A useful description distinguishes observed facts from assumptions and keeps unknown elements visible. This skill helps communicate circumstances without adding a cause, judgement or process that the account does not confirm.`
   - **Body AR:** `يساعد الوصف المفيد على تمييز الوقائع الملحوظة عن الافتراضات وإبقاء العناصر المجهولة واضحة. وتنقل هذه المهارة الظروف دون إضافة سبب أو حكم أو إجراء لا يثبته الوصف.`
2. `lesson-aes-reporting-objective` (`learning_objective`): Title `Objectif` / `Objective` / `الهدف`; renders `objective-aes-factual-reporting`.
3. `lesson-aes-reporting-explanation` (`explanatory_text`, `sourceReferenceIds: ['source-guide-national-aes-2025']`):
   - **Title (FR/EN/AR):** `Faits observés et limites` / `Observed facts and limits` / `الوقائع الملحوظة وحدود الوصف`
   - **Body FR:** `Le Guide national prévoit le recueil de circonstances factuelles d’une AES (pp. 13 et 24). Pour décrire un événement, séparez ce qui a été observé de ce qui reste inconnu; ne déduisez ni cause ni conséquence que le récit n’établit pas.`
   - **Body EN:** `The national Guide supports recording factual AES circumstances (pp. 13 and 24). When describing an event, separate what was observed from what remains unknown; do not infer a cause or consequence that the account does not establish.`
   - **Body AR:** `يدعم الدليل الوطني تسجيل الوقائع والظروف المتعلقة بحادثة التعرض للدم (ص 13 و24). عند وصف الحدث، افصل بين ما لوحظ وما لا يزال مجهولاً، ولا تستنتج سبباً أو نتيجة لا يثبتها الوصف.`
4. `lesson-aes-reporting-worked-example` (`fictional_scenario`, `sourceReferenceIds: ['source-guide-national-aes-2025']`):
   - **Title (FR/EN/AR):** `Exemple fictif` / `Fictional example` / `مثال افتراضي`
   - **Body FR:** `« À 9 h 20, pendant la préparation du matériel, un objet tranchant a touché le gant. Le récit ne précise pas si la peau a été touchée. » Cette phrase rapporte les faits donnés et garde l’incertitude visible.`
   - **Body EN:** `“At 9:20, while equipment was being prepared, a sharp object touched the glove. The account does not say whether the skin was touched.” This sentence reports the given facts and keeps the uncertainty visible.`
   - **Body AR:** `«عند الساعة 9:20، أثناء إعداد المعدات، لامس جسم حاد القفاز. ولا يوضح الوصف ما إذا كان الجلد قد لُمس.» تنقل هذه العبارة الوقائع المذكورة وتُبقي ما هو غير مؤكد واضحاً.`
5. `lesson-aes-reporting-privacy` (`key_concept`, `sourceReferenceIds: ['source-tunisia-privacy-law-2004-63']`):
   - **Body FR:** `L’article 23 porte sur la confidentialité des données personnelles traitées. Il n’établit pas à lui seul une règle de minimisation des données. Dans cet exemple pédagogique fictif, aucun nom ni identifiant personnel n’est nécessaire.`
   - **Body EN:** `Article 23 concerns the confidentiality of personal data being processed. It does not by itself establish a data-minimization rule. This fictional teaching example needs no name or personal identifier.`
   - **Body AR:** `تتناول المادة 23 سرية البيانات الشخصية التي تتم معالجتها، ولا تقرر وحدها قاعدة لتقليل البيانات. ولا يحتاج هذا المثال التعليمي الافتراضي إلى اسم أو معرّف شخصي.`
6. `lesson-aes-reporting-source` (`reference_card`, `sourceReferenceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025']`):
   - **Body FR:** `Décrire les circonstances dans cette leçon ne revient pas à déposer une déclaration administrative, une demande liée à l’emploi, une demande d’assurance ou une demande d’indemnisation. Aucun circuit ni délai n’est défini. L’article 23 concerne la confidentialité; il ne crée pas une procédure AES.`
   - **Body EN:** `Describing circumstances in this lesson is not filing an administrative, employment, insurance or compensation claim. No route or deadline is defined. Article 23 concerns confidentiality; it does not create an AES procedure.`
   - **Body AR:** `إن وصف الظروف في هذا الدرس لا يعني تقديم تصريح إداري أو مطالبة متعلقة بالعمل أو التأمين أو التعويض. ولا يحدد الدرس مساراً أو مهلة. تتعلق المادة 23 بالسرية ولا تنشئ إجراءً لحوادث التعرض للدم.`
7. `lesson-aes-reporting-summary` (`summary`, `sourceReferenceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63']`):
   - **Title (FR/EN/AR):** `À retenir` / `Key takeaways` / `الخلاصة`
   - **Body FR:** `Gardez les faits observés, indiquez clairement ce qui reste inconnu et ne déduisez ni cause ni démarche administrative. Ce résumé distingue une description factuelle des conclusions et procédures non établies.`
   - **Body EN:** `Keep observed facts, state clearly what remains unknown, and do not infer a cause or administrative process. This summary distinguishes a factual account from conclusions and procedures that are not established.`
   - **Body AR:** `احتفظ بالوقائع الملحوظة، وبيّن بوضوح ما لا يزال مجهولاً، ولا تستنتج سبباً ولا إجراءً إدارياً. تميز هذه الخلاصة الوصف الواقعي عن الاستنتاجات والإجراءات غير المثبتة.`

**Activity 1 — `activity-aes-factual-reporting` (`mcq`, `draft`, `retryPolicy: { allowRetry: true }`):**
- **Prompt (FR/EN/AR):** `Dans l’exemple fictif, quel énoncé reste dans les faits rapportés?` / `In the fictional example, which statement stays within the reported facts?` / `في المثال الافتراضي، أي عبارة تلتزم بالوقائع المذكورة؟`
- **Instructions:** `Choisissez une seule réponse.` / `Choose one answer.` / `اختر إجابة واحدة.`
- **Feedback / Rationale / Retry Guidance:**
  - Feedback: `Comparez chaque énoncé avec le récit: gardez les faits observés et laissez visibles les inconnues.` / `Compare each statement with the account: keep observed facts and leave unknowns explicit.` / `قارن كل عبارة بالوصف: احتفظ بالوقائع الملحوظة وأبقِ ما هو مجهول واضحاً.`
  - Rationale: `L’exemple donne l’heure, l’activité et le contact avec le gant; il ne précise pas si la peau a été touchée et n’établit aucune cause.` / `The example gives the time, activity and glove contact; it does not say whether skin was touched or establish a cause.` / `يذكر المثال الوقت والنشاط وملامسة القفاز؛ ولا يوضح ما إذا كان الجلد قد لُمس ولا يثبت سبباً.`
  - Retry: `Séparez ce que le récit indique de toute interprétation ou conclusion ajoutée.` / `Separate what the account states from any added interpretation or conclusion.` / `افصل ما يذكره الوصف عن أي تفسير أو استنتاج مضاف.`
- **Options & Option Feedback (`correctOptionId: 'reporting-observed-facts'`):**
  - `reporting-observed-facts` (**Correct**): FR `À 9 h 20, pendant la préparation du matériel, un objet tranchant a touché le gant; le récit ne précise pas si la peau a été touchée.` | EN `At 9:20, while equipment was being prepared, a sharp object touched the glove; the account does not say whether the skin was touched.` | AR `عند الساعة 9:20، أثناء إعداد المعدات، لامس جسم حاد القفاز؛ ولا يوضح الوصف ما إذا كان الجلد قد لُمس.` -> Feedback: `Correct. L’énoncé reprend les informations données et signale ce qui reste inconnu.` / `Correct. This statement uses the information provided and marks what remains unknown.` / `صحيح. تعيد العبارة المعلومات الواردة وتوضح ما لا يزال مجهولاً.`
  - `reporting-assign-blame` (Distractor): `La personne a été négligente.` / `The person was careless.` / `كان الشخص مهملاً.` -> Feedback: `Le récit ne décrit pas le comportement de la personne; il ne permet donc pas cette attribution.` / `The account does not describe the person’s behaviour, so it does not support this attribution.` / `لا يصف النص سلوك الشخص، ولذلك لا يسند هذا الحكم.`
  - `reporting-infer-cause` (Distractor): `Le récit établit la cause de l’événement.` / `The account establishes the cause of the event.` / `يثبت الوصف سبب الحدث.` -> Feedback: `Le récit décrit des circonstances, mais n’établit pas la cause de l’événement.` / `The account describes circumstances but does not establish the event’s cause.` / `يصف النص الظروف، لكنه لا يثبت سبب الحدث.`
  - `reporting-infer-claim` (Distractor): `Cette description dépose une demande d’indemnisation.` / `This description files a compensation claim.` / `يقدم هذا الوصف مطالبة بالتعويض.` -> Feedback: `Un compte rendu factuel dans cet exercice n’est pas une demande d’indemnisation.` / `A factual account in this exercise is not a compensation claim.` / `الوصف الواقعي في هذا التمرين ليس مطالبة بالتعويض.`

**Activity 2 — `activity-aes-reporting-filing-boundary` (`mcq`, `draft`, `retryPolicy: { allowRetry: true }`):**
- **Prompt (FR/EN/AR):** `Que distingue correctement la description factuelle d’une démarche administrative ou d’indemnisation?` / `Which statement correctly distinguishes a factual account from an administrative or compensation claim?` / `أي عبارة تميز على نحو صحيح بين الوصف الواقعي والإجراء الإداري أو مطالبة التعويض؟`
- **Instructions:** Same as Activity 1 (`Choisissez une seule réponse.` / `Choose one answer.` / `اختر إجابة واحدة.`).
- **Feedback / Rationale / Retry Guidance:**
  - Feedback: `La leçon porte sur la description des circonstances; elle ne dépose ni déclaration ni demande et ne définit aucun circuit.` / `The lesson concerns describing circumstances; it files no declaration or claim and defines no route.` / `يتناول الدرس وصف الظروف؛ ولا يقدم تصريحاً أو مطالبة ولا يحدد مساراً.`
  - Rationale: `Le Guide étaye le recueil de circonstances factuelles; ni ce cours ni l’article 23 ne définissent un circuit de déclaration ou d’indemnisation.` / `The Guide supports recording factual circumstances; neither this lesson nor Article 23 defines a reporting or compensation route.` / `يدعم الدليل تسجيل الظروف الواقعية؛ ولا يحدد هذا الدرس ولا المادة 23 مساراً للتصريح أو التعويض.`
  - Retry: `Demandez-vous si l’énoncé décrit un fait ou prétend effectuer une démarche administrative.` / `Ask whether the statement describes a fact or claims to perform an administrative process.` / `اسأل نفسك هل تصف العبارة واقعة أم تدعي تنفيذ إجراء إداري.`
- **Options & Option Feedback (`correctOptionId: 'reporting-account-not-claim'`):**
  - `reporting-account-not-claim` (**Correct**): FR `Le récit décrit les circonstances; il ne constitue pas à lui seul une déclaration administrative ou une demande d’indemnisation.` | EN `The account describes circumstances; by itself, it is not an administrative declaration or compensation claim.` | AR `يصف السرد الظروف؛ ولا يشكل بمفرده تصريحاً إدارياً أو مطالبة بالتعويض.` -> Feedback: `Correct. La description factuelle et le dépôt d’une déclaration ou d’une demande sont des démarches distinctes.` / `Correct. Factual description and filing a declaration or claim are distinct actions.` / `صحيح. وصف الوقائع وتقديم تصريح أو مطالبة إجراءان مختلفان.`
  - `reporting-account-files-claim` (Distractor): `Tout récit factuel déclenche automatiquement une déclaration et une indemnisation.` / `Every factual account automatically files a declaration and compensation claim.` | AR `يؤدي كل وصف واقعي تلقائياً إلى تقديم تصريح ومطالبة بالتعويض.` -> Feedback: `Le contenu de cet exercice n’effectue aucune démarche administrative ou financière.` / `This exercise’s content performs no administrative or financial process.` / `لا ينفذ محتوى هذا التمرين أي إجراء إداري أو مالي.`
  - `reporting-law-sets-route` (Distractor): `L’article 23 fixe le circuit et le délai de déclaration d’une AES.` / `Article 23 sets the route and deadline for reporting an AES.` / `تحدد المادة 23 مسار وموعد التصريح بحادثة التعرض للدم.` -> Feedback: `L’article 23 porte sur la confidentialité des données traitées; il ne fixe pas de circuit AES.` / `Article 23 concerns confidentiality of processed data; it does not set an AES reporting route.` / `تتعلق المادة 23 بسرية البيانات المعالجة؛ ولا تحدد مساراً للتصريح بحوادث التعرض للدم.`
  - `reporting-no-facts-no-record` (Distractor): `Sans connaître la cause, aucune circonstance ne peut être décrite.` / `Without knowing the cause, no circumstances can be described.` / `من دون معرفة السبب، لا يمكن وصف أي ظروف.` -> Feedback: `Des circonstances observées peuvent être décrites sans connaître la cause.` / `Observed circumstances can be described without knowing the cause.` / `يمكن وصف الظروف الملحوظة دون معرفة السبب.`

**Evidence, Localization & Governance Notes (`M1-L4`):**
- **Bilingual Notice:** Notice [`lesson-aes-reporting-worked-example`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L1602) and [`lesson-aes-reporting-source`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L1631) render Arabic punctuation/numerals cleanly (`9:20`, `23`), while `lesson-aes-reporting-privacy` uses the exact legal disclaimer prohibiting minimization extrapolation from Article 23 alone. Note that in Arabic `glossaryTermIds`, `term-declaration` uses the `CR-Q07` disputed Arabic term `التصريح` while `lesson-aes-reporting-source` uses `تصريح إداري` — **Legal/Privacy + Bilingual reviewers** should confirm alignment and verify the INS-hosted Article 23 copy against JORT before publication.
- **Publishable-Module Constraint:** Even if `M1-L4` passes Track A review, it is a `core` lesson inside `module-understand-aes` (`M1-L1/L2/L3` are `blocked` clinical-sensitive drafts), and its `prerequisiteObjectiveIds: ['objective-aes-definition']` points to a blocked M1-L1 objective. `source-braiki-2019` remains intentionally `unlinked_reserve`.

---

### 4.4 Group 3 — A33 `M5-L1` System-Safety Prevention Learning Chain (`4` Track A Entities)

**Chain Identity & Relationship Map:**
- **Parent Lesson:** `lesson-prevention-system-safety` (`status: 'draft'`, `contentCategory: 'educational'`, `curriculumScope: 'core'`, `moduleId: 'module-prevent-aes'`, `review.version: '1.0.0'`, `estimatedMinutes: 4`, `glossaryTermIds: ['term-prevention', 'term-reporting', 'term-housekeeping']`)
- **Linked Objective:** `objective-system-level-prevention` (`cognitiveLevel: 'apply'`, `prerequisiteObjectiveIds: []`, `assessmentActivityIds: ['activity-prevention-system-safety', 'activity-prevention-system-safety-application']`)
- **Review Package & Claim Mapping:** [`lessonReviewPackages` `M5-L1`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6711-L6744) (`clinicalSensitivity: 'non_clinical'`, pending domains: `bilingual_linguistic`, `editorial`); [`claim-system-level-prevention`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6321-L6335) (`clinicalSensitivity: 'non_clinical'`, `status: 'verified'`, `sourceLocators`: `source-guide-national-aes-2025` -> `Guide National AES 2025, printed p. 21 §8; p. 22 §8.4`).
- **Live vs A33 Baseline Delta Reconciled:** Live [`modules.ts:2214-2294`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L2214-L2294) contains `5` sections (adding `lesson-prevention-system-safety-objective` before the `4` sections extracted in `A33`), A4 `contentVersion`/`sourceIds`/`sourceLocators`, and A5 `glossaryTermIds`. Secondary research studies (`source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022`) stay `unlinked_reserve` (full texts not archived/inspected).

#### Verbatim Content & Activities (`modules.ts:2205-2304`, `4053-4235`, `4873-4893`)

- **Title (FR/EN/AR):** `Prévenir grâce à l’organisation du travail` / `Prevent through work organization` / `الوقاية من خلال تنظيم العمل`
- **Objective `objective-system-level-prevention` (FR/EN/AR):** `Distinguer les repères de prévention du Guide des conclusions causales ou procédures locales non établies.` / `Distinguish the Guide’s prevention points from unsupported causal conclusions or local procedures.` / `التمييز بين مبادئ الوقاية الواردة في الدليل والاستنتاجات السببية أو الإجراءات المحلية غير المثبتة.`

**Sections (`5` in live pack, all `draft`, `contentCategory: 'educational'`):**
1. `lesson-prevention-system-safety-objective` (`learning_objective`): renders `objective-system-level-prevention`.
2. `lesson-prevention-system-safety-explanation` (`explanatory_text`, `sourceReferenceIds: ['source-guide-national-aes-2025']`):
   - **Title (FR/EN/AR):** `Deux repères de prévention` / `Two prevention points` / `نقطتان للوقاية`
   - **Body FR:** `Le Guide national indique que la prévention nécessite la collaboration entre plusieurs métiers d’un établissement de santé (p. 21). Il qualifie aussi la connaissance des circonstances d’une AES d’importante pour prévenir une récidive (p. 22, §8.4). Ces repères ne désignent ni une cause dans un cas précis ni une procédure locale.`
   - **Body EN:** `The national Guide states that prevention requires collaboration among different occupational groups in a health facility (p. 21). It also describes knowledge of AES circumstances as important for preventing recurrence (p. 22, §8.4). These points identify neither a cause in a particular case nor a local procedure.`
   - **Body AR:** `يذكر الدليل الوطني أن الوقاية تتطلب التعاون بين مختلف المهن في المؤسسة الصحية (ص 21). كما يصف معرفة ظروف حادثة التعرض للدم بأنها مهمة لمنع تكرارها (ص 22، §8.4). ولا تحدد هذه المبادئ سبباً لحالة بعينها أو إجراءً محلياً.`
3. `lesson-prevention-system-safety-example` (`comparison`, `sourceReferenceIds: ['source-guide-national-aes-2025']`):
   - `prevention-individual-vigilance`: Title FR/EN/AR `Lecture individuelle seule` / `Individual-only reading` / `تفسير فردي فقط` | Body: FR `Attribuer l’événement au comportement d’une personne sans examiner les circonstances décrites.` | EN `Attribute the event to one person’s behaviour without examining the described circumstances.` | AR `نسبة الحدث إلى سلوك شخص واحد دون فحص الظروف الموصوفة.`
   - `prevention-system-learning`: Title FR/EN/AR `Lecture étayée par le Guide` / `Guide-supported reading` / `قراءة يسندها الدليل` | Body: FR `Examiner les circonstances décrites et considérer la collaboration entre métiers, sans déduire une cause que le récit n’établit pas.` | EN `Examine the described circumstances and consider collaboration across roles, without inferring a cause the account does not establish.` | AR `فحص الظروف الموصوفة والنظر في التعاون بين المهن، دون استنتاج سبب لا يثبته الوصف.`
4. `lesson-prevention-system-safety-warning` (`warning`, `sourceReferenceIds: ['source-guide-national-aes-2025']`):
   - **Body FR/EN/AR:** `Cette leçon ne définit aucun canal de déclaration, aucune responsabilité institutionnelle locale ni aucun délai.` / `This lesson defines no reporting channel, local institutional responsibility or deadline.` / `لا يحدد هذا الدرس قناة للإبلاغ ولا مسؤولية مؤسسية محلية ولا مهلة.`
5. `lesson-prevention-system-safety-source` (`reference_card`, `sourceReferenceIds: ['source-guide-national-aes-2025']`):
   - **Body FR:** `Guide National AES 2025, pp. 21–22, §8.4: collaboration entre métiers et connaissance des circonstances. Le texte de la source est en français; cette leçon n’en déduit aucune procédure locale ni efficacité mesurée.`
   - **Body EN:** `National AES Guide 2025, pp. 21–22, §8.4: collaboration across roles and knowledge of circumstances. The source text is in French; this lesson infers no local procedure or measured effectiveness.`
   - **Body AR:** `الدليل الوطني لحوادث التعرض للدم 2025، الصفحتان 21 و22، §8.4: التعاون بين المهن ومعرفة الظروف. نص المصدر بالفرنسية؛ ولا يستنتج هذا الدرس إجراءً محلياً أو فعالية مقاسة.`

**Activity 1 — `activity-prevention-system-safety` (`mcq`, `draft`, `retryPolicy: { allowRetry: true }`):**
- **Prompt (FR/EN/AR):** `Quel énoncé reprend les deux repères de prévention cités par le Guide national?` / `Which statement reflects the two prevention points cited in the national Guide?` / `أي عبارة تعكس نقطتي الوقاية الواردتين في الدليل الوطني؟`
- **Instructions:** `Choisissez une seule réponse.` / `Choose one answer.` / `اختر إجابة واحدة.`
- **Feedback / Rationale / Retry Guidance:**
  - Feedback: `Le Guide associe la prévention à la collaboration entre métiers et à la connaissance des circonstances; il ne décrit pas une procédure locale.` / `The Guide links prevention with collaboration across roles and knowledge of circumstances; it does not describe a local procedure.` / `يربط الدليل الوقاية بالتعاون بين المهن ومعرفة الظروف؛ ولا يصف إجراءً محلياً.`
  - Rationale: `Le Guide énonce la collaboration entre plusieurs métiers (p. 21) et l’importance de connaître les circonstances d’une AES (p. 22, §8.4).` / `The Guide states the need for collaboration among occupational groups (p. 21) and the importance of knowing AES circumstances (p. 22, §8.4).` / `يذكر الدليل ضرورة التعاون بين المهن (ص 21) وأهمية معرفة ظروف حادثة التعرض للدم (ص 22، §8.4).`
  - Retry: `Vérifiez si l’énoncé mentionne les deux idées du Guide sans ajouter une cause ou une procédure.` / `Check whether the statement includes both Guide points without adding a cause or procedure.` / `تحقق مما إذا كانت العبارة تذكر نقطتي الدليل دون إضافة سبب أو إجراء.`
- **Options & Option Feedback (`correctOptionId: 'system-learning'`):**
  - `system-individual-only`: `La prévention repose uniquement sur la vigilance d’une personne.` / `Prevention depends only on one person’s vigilance.` / `تعتمد الوقاية على يقظة شخص واحد فقط.` -> Feedback: `Le Guide précise que la prévention nécessite aussi une collaboration entre différents métiers.` / `The Guide states that prevention requires collaboration among different occupational groups.` / `يذكر الدليل أن الوقاية تتطلب التعاون بين مختلف المهن.`
  - `system-learning` (**Correct**): `La prévention nécessite la collaboration entre métiers; connaître les circonstances d’une AES est important pour prévenir une récidive.` / `Prevention requires collaboration across occupational roles; knowing AES circumstances is important for preventing recurrence.` / `تتطلب الوقاية التعاون بين المهن؛ ومعرفة ظروف حادثة التعرض للدم مهمة لمنع تكرارها.` -> Feedback: `Correct. Ces deux éléments correspondent aux repères du Guide, sans attribuer une cause précise.` / `Correct. These two elements match the Guide’s points without assigning a specific cause.` / `صحيح. يتوافق هذان العنصران مع ما يورده الدليل دون نسبة سبب محدد.`
  - `system-single-cause`: `Une fiche d’événement établit à elle seule une cause et la mesure locale à appliquer.` / `An event record alone establishes a cause and the local measure to apply.` / `يثبت سجل الحدث وحده السبب والتدبير المحلي الواجب تطبيقه.` -> Feedback: `Le Guide souligne l’importance des circonstances, mais ce choix ajoute une cause et une mesure que la fiche ne prouve pas.` / `The Guide emphasizes circumstances, but this choice adds a cause and measure that the record does not establish.` / `يؤكد الدليل أهمية الظروف، لكن هذا الخيار يضيف سبباً وتدبيراً لا يثبتهما السجل.`
  - `system-universal-procedure`: `Le Guide fixe une procédure unique pour chaque établissement.` / `The Guide sets one procedure for every facility.` / `يحدد الدليل إجراءً واحداً لكل مؤسسة.` -> Feedback: `Le passage cité ne fixe pas une procédure applicable à chaque établissement.` / `The cited passage does not set a procedure for every facility.` / `لا يحدد المقطع المذكور إجراءً ينطبق على كل مؤسسة.`

**Activity 2 — `activity-prevention-system-safety-application` (`mcq`, `draft`, `retryPolicy: { allowRetry: true }`):**
- **Prompt (FR/EN/AR):** `Mise en situation fictive : une note indique quand et pendant quelle activité un événement s’est produit, sans en préciser la cause. Quelle lecture respecte les limites du Guide?` / `Fictional situation: a note gives when and during which activity an event occurred, but not its cause. Which interpretation respects the Guide’s limits?` / `موقف افتراضي: يذكر سجل متى وأثناء أي نشاط وقع حدث ما، دون تحديد سببه. أي تفسير يراعي حدود الدليل؟`
- **Instructions:** Same (`Choisissez une seule réponse.` / `Choose one answer.` / `اختر إجابة واحدة.`).
- **Feedback / Rationale / Retry Guidance:**
  - Feedback: `La note peut être examinée à la lumière des circonstances et de la collaboration entre métiers; elle ne prouve ni cause ni procédure locale.` / `The note can be considered in light of its circumstances and collaboration across roles; it proves neither a cause nor a local procedure.` / `يمكن النظر في السجل في ضوء الظروف والتعاون بين المهن؛ لكنه لا يثبت سبباً ولا إجراءً محلياً.`
  - Rationale: `Le Guide relie la connaissance des circonstances à la prévention d’une récidive, sans établir la cause de cette mise en situation fictive.` / `The Guide relates knowledge of circumstances to preventing recurrence, without establishing the cause in this fictional situation.` / `يربط الدليل معرفة الظروف بمنع تكرار الحوادث، لكنه لا يثبت سبب هذا الموقف الافتراضي.`
  - Retry: `Choisissez ce que le texte permet de dire; ne complétez pas la note par une cause ou une règle locale.` / `Choose what the text supports; do not add a cause or local rule to the note.` / `اختر ما يسنده النص؛ ولا تضف إلى السجل سبباً أو قاعدة محلية.`
- **Options & Option Feedback (`correctOptionId: 'system-application-bounded'`):**
  - `system-application-bounded` (**Correct**): `Examiner les circonstances décrites et considérer la collaboration entre métiers, sans déduire une cause ou une règle locale absente.` / `Examine the described circumstances and consider collaboration across roles; do not infer an unstated cause or local rule.` / `فحص الظروف الموصوفة والنظر في التعاون بين المهن؛ وعدم استنتاج سبب أو قاعدة محلية غير مذكورة.` -> Feedback: `Correct. Le Guide soutient l’attention portée aux circonstances et à la collaboration; la vignette n’ajoute aucune preuve de cause.` / `Correct. The Guide supports attention to circumstances and collaboration; the vignette adds no evidence of cause.` / `صحيح. يدعم الدليل الاهتمام بالظروف والتعاون؛ ولا يقدم الموقف دليلاً إضافياً على السبب.`
  - `system-application-individual`: `Conclure que la personne a manqué de vigilance.` / `Conclude that the person lacked vigilance.` / `استنتاج أن الشخص لم يكن يقظاً.` -> Feedback: `La note ne décrit pas le comportement de la personne et ne permet pas cette conclusion.` / `The note does not describe the person’s behaviour and does not support this conclusion.` / `لا يصف السجل سلوك الشخص ولا يسند هذا الاستنتاج.`
  - `system-application-equipment`: `Conclure qu’un équipement précis a causé l’événement.` / `Conclude that a specific piece of equipment caused the event.` / `استنتاج أن معدة محددة تسببت في الحدث.` -> Feedback: `La note mentionne une activité, mais n’identifie aucun équipement comme cause.` / `The note mentions an activity but does not identify any equipment as the cause.` / `يذكر السجل نشاطاً، لكنه لا يحدد أي معدة بوصفها السبب.`
  - `system-application-local-rule`: `Imposer une nouvelle procédure à l’établissement.` / `Require the facility to adopt a new procedure.` / `فرض إجراء جديد على المؤسسة.` -> Feedback: `Le Guide cité ne définit pas la procédure propre à un établissement.` / `The cited Guide does not define a facility-specific procedure.` / `لا يحدد الدليل المذكور إجراءً خاصاً بمؤسسة بعينها.`

**Note on M5-L1 Publishability & Reviewer Focus:** Like `M1-L4`, `M5-L1` sits inside a `draft` core module (`module-prevent-aes`) whose sibling lessons (`lesson-prevention-standard-precautions`, `lesson-prevention-sharps-workspace`) are `clinical_sensitive` drafts; editorial/bilingual approval of `M5-L1` prepares it for inclusion once Module 5 clears clinical review (or would require explicit curriculum-scope policy review to unlock individually). Note also `lesson-prevention-system-safety` FR `worked`/`comparison` wording uses `"comportement d’une personne"` accurately without introducing blame.

---

### 4.5 Group 4 — Track A Glossary Terms Ready for Editorial Review (`3` Terms) + Adjacent `needs_bilingual_review` (`2` Terms)

All **`5`** terms below are currently `status: 'draft'` and `contentCategory: 'educational'` in [`modules.ts:5597-5817`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L5597-L5817):

| Term ID & Disposition | Term (`FR` / `EN` / `AR`) | Definition (`FR` / `EN` / `AR`) | Aliases & Domain Metadata | Linked Content, Sources & Reviewer Assessment Questions |
|---|---|---|---|---|
| **`term-housekeeping`**<br>`ready_for_editorial_review` | `Organisation de l’espace de soins` / `Care-space organization` / `تنظيم مساحة الرعاية` | FR: `Organisation matérielle et procédurale d’un lieu de soins afin de soutenir des pratiques sûres.`<br>EN: `Material and procedural organization of a care area to support safer practices.`<br>AR: `تنظيم مادي وإجرائي لمساحة رعاية لدعم ممارسات آمنة.` | Aliases FR `['Aménagement de l’espace de soins', 'Poste de soins']`; EN `['Workspace organization', 'Point-of-care setup']`; AR `['تهيئة مساحة الرعاية', 'تنظيم بيئة العمل']`. Domain: `prevention_ipc`, `non_clinical`, `equivalenceStatus: 'aligned'`. | Linked: `M5-L1` (`lesson-prevention-system-safety`), `M5-L3` (`lesson-prevention-sharps-workspace`). Unsourced general concept. **Ask reviewers:** Does `"Organisation de l’espace de soins"` / `"تنظيم مساحة الرعاية"` fit Tunisian nursing wards cleanly without implying facility waste SOPs (`M5-L3` remains clinical)? |
| **`term-prevention`**<br>`ready_for_editorial_review` | `Prévention` / `Prevention` / `الوقاية` | FR: `Ensemble de mesures visant à réduire la survenue ou les conséquences d’un risque.`<br>EN: `Measures aimed at reducing the occurrence or consequences of a risk.`<br>AR: `مجموعة تدابير تهدف إلى تقليل وقوع الخطر أو آثاره.` | Aliases FR `['Mesures préventives', 'Prévention des AES']`; EN `['Preventive measures']`; AR `['الإجراءات الوقائية', 'الوقاية من المخاطر']`. Domain: `prevention_ipc`, `non_clinical`, `equivalenceStatus: 'aligned'`. | Linked: `M5-L1`, `M5-L2`, `M5-L3`. Unsourced general concept. **Ask reviewers:** Confirm semantic accuracy across primary (`survenue`) and secondary/mitigation (`conséquences`) risk prevention in FR and AR. |
| **`term-retrieval`**<br>`ready_for_editorial_review` | `Rappel de connaissances` / `Knowledge retrieval` / `استدعاء المعرفة` | FR: `Activité consistant à retrouver une information déjà abordée sans consulter immédiatement sa réponse.`<br>EN: `An activity that involves recalling previously encountered information before consulting its answer.`<br>AR: `نشاط يتضمن تذكر معلومات سبق تناولها قبل الاطلاع على إجابتها.` | Aliases FR `['Rappel actif', 'Récupération en mémoire']`; EN `['Active retrieval', 'Retrieval practice']`; AR `['الاسترجاع النشط', 'الاستذكار النشط']`. Domain: `educational_meta`, `non_clinical`, `equivalenceStatus: 'aligned'`. | Linked: `lesson-active-retrieval` (`v1.0`..`v1.3.1`). Source: `source-roediger-butler-2011` (`metadata_tension`). **Note:** Only `educational_meta` term recommended for **retention** (`META_GLOSSARY_TERM_DISPOSITIONS`); note `v1.0.0` `glossaryTermIds` is `[]` whereas `v1.3.1` links `term-retrieval`. |
| **`term-reporting`**<br>`needs_bilingual_review` | `Compte rendu` / `Incident report` / `تقرير الواقعة` | FR: `Document descriptif destiné à consigner les faits connus d’un événement professionnel.`<br>EN: `A descriptive record intended to document the known facts of a workplace event.`<br>AR: `سجل وصفي يهدف إلى توثيق الحقائق المعروفة لواقعة مهنية.` | Aliases FR `['Compte rendu factuel', 'Récit des faits']`; EN `['Factual record', 'Event summary']`; AR `['التقرير الوصفي', 'توثيق الوقائع']`. Domain: `occupational_reporting`, `non_clinical`, `equivalenceStatus: 'needs_expert_review'`. | Linked: `M1-L4`, `M5-L1`. Unsourced. **Ask bilingual & legal reviewers:** Does `تقرير الواقعة` cleanly distinguish informal/factual incident logging from statutory `التصريح` (`CR-Q07` / `term-declaration`) and EN `"Incident report"`? |
| **`term-hand-hygiene`**<br>`needs_bilingual_review` | `Hygiène des mains` / `Hand hygiene` / `نظافة اليدين` | FR: `Pratique visant à limiter la présence d’agents biologiques sur les mains.`<br>EN: `Practice aimed at limiting biological agents on the hands.`<br>AR: `ممارسة تهدف إلى تقليل وجود عوامل بيولوجية على اليدين.` | Aliases FR `['Lavage des mains', 'Friction hydro-alcoolique']`; EN `['Handwashing', 'Handrub']`; AR `['غسل اليدين', 'نظافة الأيدي']`. Domain: `prevention_ipc`, `non_clinical`, `equivalenceStatus: 'needs_expert_review'`. | Linked: `M5-L2`, `P16-B`, `P16-C`. Sources: `source-guide-national-aes-2025`, `source-who-handrub-poster-2009`. **Ask reviewers:** Should `term-hand-hygiene` stay `non_clinical` as a general definition or move to `clinical_sensitive` given its WHO handrub poster linkage and clinical lesson cross-links? |

*(Companion Governance Note on `withdrawal_candidate` Meta-UI Terms: All `9` remaining `educational_meta` terms — `term-lesson`, `term-quiz`, `term-scenario`, `term-feedback`, `term-glossary`, `term-academy`, `term-module`, `term-alias`, `term-published` — remain in `modules.ts` untouched as `withdrawal_candidate` awaiting Product Owner/Editorial confirmation rather than unilateral deletion, and `HelpGlossaryScreen` [`glossary.term1..14`] remains completely separate.)*

---

## 5. Workstream B — Ten Clinical & Evidence Blocker Decision Cards

### 5.1 Live Register Structure & Cross-Walk Reconciliation

[`CLINICAL_BLOCKED_ITEMS_REGISTER`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L992-L1123) defines **exactly `10` registered blockers**. Rather than inventing extra duplicate cards, AE4 anchors **10 Decision Cards 1:1 on the 10 live register IDs** and explicitly maps inside Cards 2, 5, 6, 9, and 10 all compound sub-conflicts from [`SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md) and Whole-App Research Batches `02`/`03`:

| Live Register Card | Mapped Master / Whole-App Research Sub-Items Covered Inside Card |
|---|---|
| **Card 1 (`CR-Q07`)** | `CD-20 (OH)`, `DEFECT-LOC-004` (`التصريح` vs `البلاغ`), `طبيب الشغل` vs `طبيب العمل`, `الاحتياطات القياسية` vs `المعيارية`, `HelpGlossaryScreen` separation |
| **Card 2 (`C-1`)** | `REQ-P0-01` (`clinicalProtocolConfig.ts` 300s timer & `['wash','rinse','antiseptic']` sequence), `CR-01`, `CR-02`/`DEFECT-LOC-001` (`L3131` squeezing `لا تعصر`), `CR-04`, `DEC-INST-01` (`TN-PCI-2022 §2.2 p. 142` local CAT) |
| **Card 3 (`CR-Q02`)** | `CR-03`, `GAP-02` (`NurseJourneyScreens.tsx` / `AesGuardianDatabase.ts:948` unbranched `antiseptic` & timer on ocular/mucosal exposures), `DEC-FA-09 / 08`, M2-03 planned slot |
| **Card 4 (`CR-21 / CR-Q08`)** | `CR-15` (OPCT `¾` vs max fill line), `CR-16` (2-hand recapping prohibition), `CR-21` (1-hand scoop), M5-L3 `lesson-prevention-sharps-workspace`, `activity-p25-hand-rub-palm` / `ppe-cuff` P25 governance note |
| **Card 5 (`G-1 / CR-10 & G-2`)** | `REQ-P0-02`, **`S12` HIV 3-way contradiction** (`p. 17` vs `Tableau III p. 18` vs `Annexe 1 p. 26`), **`G-2`** (S6 HIV), **`F-1 / CR-11`** (anti-HBs `≥ 10` vs `> 10` vs `> 100 UI/L` + `> 6 doses` typo), **`DEC-FU-05/06/08/10`** (HCV/HBV schedules, `J15`/`45d`/`90d`, `M6` absence), `DEFECT-LOC-003` (`L3816` `Sérologie`) |
| **Card 6 (`H-1`)** | `REQ-P0-02` (`4h` vs `48h` / `72h`), `CR-07`, `CR-13`, `CR-14`, `CD-09 / CD-22` (24/7 emergency referral + weekend kit), `DEC-LEG-02` (CNAM/CNRPS `Lois 94-28 / 95-56` vs SANAD Option A disclaimer) |
| **Card 7 (`M2-AR-SEMANTIC`)** | Live Arabic wording defect `هذه المتابعة` inside [`modules.ts:1697`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L1697) (`lesson-immediate-response-boundary-explanation`) + adjacent M1 boundary mis-tag `M1-L1/L2/L3` note |
| **Card 8 (`PEAU-SAINE-LESEE`)** | `CD-04` (`peau lésée` protocol alignment: wash+antiseptic vs abundant rinse), `CR-22` (intact-skin micro-lesion boundary), `DEFECT-LOC-002` (`L3251` `حادث جلدي` vs `عن طريق الجلد`), `term-damaged-skin` (`جلد متضرر` vs `الجلد غير السليم`) |
| **Card 9 (`TN-OCC-ROLE-TERMINOLOGY`)** | `CD-11 / CD-18` (nurse self-selection of `j0_serology_status = 'not_applicable'`), **`DEC-FU-03`** (`TN-AES-2025 Tableau II p. 16` vs `TN-ARV-2020 Tableau 13 p. 36` unknown-source PEP), **`TN-PCI-2022 p. 146` obsolete AZT box & `p. 136` HBV/HCV typo**, `DEC-LEG-01` (`Loi 2004-63` privacy boundary on `nurse_incidents`), `CMI` physician issuance |
| **Card 10 (`BARAKETI-DOI-CONFLICT`)** | `source-baraketi-2026` (`PMID 42962767`: `10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`), `claim-professional-follow-up-boundary`, secondary abstract vs full-text limitation (`Baraketi`, `Braiki`, `Tlili`), plus cross-reference to `source-roediger-butler-2011` `metadata_tension` |

---

### Card 1 — `CR-Q07`: Statutory & Tunisian Institutional FR/AR Terminology Harmonization

1. **Blocker ID & Title:** `CR-Q07` — Statutory & Tunisian institutional Arabic/French terminology harmonization (including `CD-20` & `DEFECT-LOC-004`).
2. **Affected IDs:** Lessons `lesson-professional-consultation-boundary`, `lesson-aes-exposure-and-reporting`, `lesson-prevention-standard-precautions`, `lesson-p14-reporting-and-prevention-scenario`; Planned slots `M3-02`, `M3-04`, `M4-03`, `M4-04`; Glossary/Slots `term-declaration`, `term-standard-precautions`, `term-consultation`, `term-ppe`, `term-reporting`, `term-occupational-physician`, `term-referring-physician`, `term-initial-medical-certificate`; Code `src/localization/index.ts` (`L3244`, `L3807`, `L3813`, `L3996`, `L1796` / `DASRI` vs `OPCT`).
3. **Unresolved Question (Neutral):** Which Arabic forms represent the canonical Tunisian statutory and clinical terminology in SANAD without losing comprehension: `التصريح` vs `البلاغ`/`الإبلاغ` (administrative OH declaration), `طبيب الشغل` vs `طبيب العمل` (*Médecin du Travail*), `الاحتياطات القياسية` vs `الاحتياطات المعيارية` (*Précautions standard*), and `معدات الحماية الشخصية (EPI)` vs `معدات الوقاية`, plus whether `HelpGlossaryScreen` (`glossary.term5` = `البلاغ (Déclaration)`) should be harmonized or left untouched until clinical-linguistic closure?
4. **Conflicting Source Statements & Locators:**
   - `Décret n° 2000-1985` art. 7 (cited in Evidence Register `EV-TN-L-003` & Clinical Register `#16`): establishes statutory Tunisian framing *Médecin du travail* (`طبيب الشغل`) / *Médecine du travail* (`طب الشغل`).
   - Tunisian French clinical sources (`TN-AES-2025` `p. 13, 18–19, 22`, `TN-PCI-2022 p. 139`): French-only (`0` official Arabic MoH AES PDFs found on `santetunisie.rns.tn/ar/` per Batch `02`/`Master Evidence Register EV-INAC-003`).
   - Live repo [`src/localization/index.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts#L199-L200) mixes `التصريح` (`L3244`, `L3996`) with `البلاغ` (`L3807`, Help Glossary `glossary.term5.term` = `'البلاغ (Déclaration)'`) and uses `طبيب العمل` (`L3813`).
5. **Jurisdiction & Authority Class:** `Décret 2000-1985` & `Lois 94-28 / 95-56` = `[EVIDENCE-TUNISIA-LEGAL]` (cited metadata; official JORT Arabic originals unarchived locally); WHO EMRO UMD (`Clinical Register §3`) = `[EVIDENCE-INTERNATIONAL-GUIDELINE]` reference lexicon; `modules.ts` / `localization/index.ts` = `[EVIDENCE-CODEBASE]`.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Live app localization and Academy glossary vs Help Glossary diverge; searchable A5 aliases already allow learners to match both Arabic variants.
   - *Uncertain:* Which canonical term pair Tunisian OH physicians, Ministry/CNAM forms, and nursing schools consider clearest and legally exact.
   - *Cannot Conclude:* Developers cannot select statutory Arabic canonical labels unilaterally from French-only MoH guidelines (`REQ-P0-05`).
7. **Precise Decision Required:** Arbitrate canonical Arabic labels across all 4 pairs (`التصريح` vs `البلاغ`, `طبيب الشغل` vs `طبيب العمل`, `الاحتياطات القياسية` vs `الاحتياطات المعيارية`, `معدات الحماية الشخصية` vs `معدات الوقاية`), `OPCT` vs `DASRI`, and confirm `term-reporting` (`تقرير الواقعة`) separation.
8. **Required Authority:** `tunisian_clinical` (Médecin du Travail) + `bilingual_fr_ar` (Arabic medical linguist) + `legal_privacy` (for statutory terms `التصريح` / `CMI`).
9. **Plausible Resolution Paths:**
   - **Path A:** Adopt statutory Tunisian OH terms (`طبيب الشغل`, `التصريح` for OH/CNAM declaration, `الاحتياطات القياسية`) as canonical, while preserving pan-Arab terms (`طبيب العمل`, `البلاغ`) as searchable aliases and reserving `تقرير الواقعة` strictly for informal descriptive accounts (`term-reporting`).
   - **Path B:** Adopt clearer pan-Arab clinical terms (`طبيب العمل`) in primary labels with Tunisian statutory parentheses (`(طبيب الشغل)`).
10. **Consequences:** Unblocks `REQ-P0-05`, finalizes `MISSING_CLINICAL_GLOSSARY_SLOTS` Arabic titles (`term-occupational-physician`, `term-initial-medical-certificate`), resolves `term-reporting` vs `term-declaration`, and governs `M3-02`, `M3-04`, `M4-03`, `M4-04`.
11. **Safe Pre-Resolution Work:** Retain both forms as searchable A5 `aliases` in [`modules.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts), keep `HelpGlossaryScreen` untouched (`A2` boundary), keep `term-occupational-physician` unauthored.
12. **Prohibited Actions:** Do NOT overwrite `HelpGlossaryScreen` (`glossary.term1..14`) or declare `التصريح` / `طبيب الشغل` canonical in clinical/UI screens without written bilingual + clinical sign-off.

---

### Card 2 — `C-1`: Antiseptic Agent, Concentration, Contact Duration & First-Aid Sequence Scope

1. **Blocker ID & Title:** `C-1` — Antiseptic agent, concentration, and first-aid sequence scope (encompassing `CR-01`, `CR-02`/`DEFECT-LOC-001`, `CR-04`, `DEC-INST-01`, `REQ-P0-01`).
2. **Affected IDs:** Lessons `module-react-immediately-lesson-02`, `lesson-immediate-exposure-response`; Planned slot `module-react-immediately-lesson-03`; Activity `activity-p25-exposure-wash`; Glossary slot `term-antiseptic`, `term-first-aid`; Clinical Code [`clinicalProtocolConfig.ts:2,10,14`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/config/clinicalProtocolConfig.ts), `NurseJourneyScreens.tsx:399-405, 476-480`, `AesGuardianDatabase.ts:946-953`, `src/localization/index.ts:L3131` (`DEFECT-LOC-001` omitting `لا تعصر`).
3. **Unresolved Question (Neutral):** For percutaneous injuries (and damaged skin — see Card 8), should SANAD teach strictly soap-and-running-water cleansing followed by facility-validated antisepsis *without naming a product or soak timer*, or approve a specific antiseptic class (Dakin / 1:5 Javel / povidone-iodine / alcohol 70% / chlorhexidine) and contact duration (`300s` / 5 min vs none), and approve the complete Arabic prohibited-actions string (`لا تعصر الجرح ولا تحاول إدماءه`)?
4. **Conflicting Source Statements & Locators:**
   - **`TN-AES-2025` `§7.1 p. 13` & `Annexe 1 p. 24`:** *"Nettoyage à l'eau courante avec du savon. Rinçage et séchage de la lésion en appliquant localement des antiseptiques."* Names **no antiseptic agent, concentration, or soak time**; explicitly prohibits *"Faire saigner. Sucer la lésion. Mettre un garrot en amont de la lésion."*
   - **`TN-PCI-2022` `§2.2 p. 142` & `p. 146` box:** Prose states *"toute plaie doit être nettoyée doucement avec du savon et de l'eau"* (`p. 142`, omitting any antiseptic soaking duration in prose while requiring establishment-validated collegial CATs); `p. 146` kit lists generic *"Disposer d'un antiseptique"*.
   - **International (`WHO Jul 2024`, `CDC Sep 2025`):** Soap and water only; explicitly cautions **against caustic/bleach agents** and aggressive scrubbing.
   - **French (`INRS AA 775` / `GERES`):** Soap + water, then **5-minute** soak with Dakin / diluted Javel / Betadine / 70% alcohol (also echoed by `TN-CGES-2022 Fig 1 p. 26` which misattributes a 5-min graphic to `TN-PCI-2022`).
   - **Live App Repo (`clinicalProtocolConfig.ts`, `NurseJourneyScreens.tsx`, `index.ts:L3131`):** Hardcodes `['wash', 'rinse', 'antiseptic']` + **300-second countdown** (`pending_physician_approval`), while `L3131` writes `'تنبيه: لا تجعل الجرح ينزف.'` omitting squeezing (`لا تعصر`).
5. **Jurisdiction & Authority Class:** `TN-AES-2025` & `TN-PCI-2022` = `[EVIDENCE-TUNISIA-PRIMARY]` (National); `WHO 2024` / `CDC 2025` / `INRS AA 775` = `[EVIDENCE-INTERNATIONAL-GUIDELINE]` (Comparators only); `TN-CGES-2022` = Project ESMF `[EVIDENCE-GREY]`.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Neither Tunisian national primary guideline (`TN-AES-2025` or `TN-PCI-2022`) endorses a 5-minute bleach/Dakin timer; `TN-PCI-2022 §2.2 p. 142` assigns local CAT validation to each establishment.
   - *Uncertain:* Whether Tunisian clinicians want SANAD to retain generic protocol-neutral antiseptic wording (`selon le protocole validé de votre établissement`) vs name specific cutaneous antiseptics/durations, and whether squeezing (`لا تعصر`) is authorized alongside Guide's three named prohibitions.
   - *Cannot Conclude:* Unilateral selection of Dakin/Javel/Betadine or keeping/removing the 300s countdown cannot be justified from existing sources.
7. **Precise Decision Required:** Approve exact percutaneous/broken-skin wording (agent-free generic vs named agents + removal/retention of `300s` countdown) AND approve complete Arabic prohibition string (`DEFECT-LOC-001` `L3131`).
8. **Required Authority:** `tunisian_clinical` (Médecin Référent AES + Hospital IPC Committee `CLIN/CHH` under `DEC-INST-01`) + `nursing_educational` + `bilingual_fr_ar` (for `L3131`).
9. **Plausible Resolution Paths:**
   - **Path A (National Neutral Anchor):** Teach immediate running-water + soap wash (no bleeding/squeezing/sucking/tourniquet), remove the `300s` timer and unapproved agent names, and frame cutaneous antisepsis as *"application locale d'un antiseptique selon le protocole validé de votre établissement"*.
   - **Path B (CHU Protocol Specification):** A named Tunisian hospital/CLIN specifies approved agent(s), concentration, and contact duration in writing for its institutional pilot.
10. **Consequences:** Gates `REQ-P0-01` / `PV-5` / `PV-7` / `PV-C1`, `module-react-immediately-lesson-02`, `M2-03`, `lesson-immediate-exposure-response` (`P16-D`), `activity-p25-exposure-wash`, and `term-antiseptic`.
11. **Safe Pre-Resolution Work:** Keep M2 lessons protocol-neutral citing `p. 13 §7.1` explicitly as bounded; keep `UrgentFirstAidScreen` blocked by prototype synthetic safeguards (`is_synthetic = 1`).
12. **Prohibited Actions:** Do NOT name Dakin, bleach, Betadine, chlorhexidine, or any soak duration (e.g., 5 min) in educational lessons or activate unapproved clinical timers for real users.

---

### Card 3 — `CR-Q02`: Ocular and Mucosal Rinse Duration Discrepancy & Site-Branching Safety Defect

1. **Blocker ID & Title:** `CR-Q02` — Ocular and mucosal rinse duration discrepancy (incorporating `CR-03`, `GAP-02`, `DEC-FA-09 / 08`, planned slot `M2-03`).
2. **Affected IDs:** Planned slot `module-react-immediately-lesson-03`; Animation lesson `lesson-immediate-exposure-response` (`P16-D`); Activity `activity-p25-exposure-wash`; Glossary slots `term-mucosal-ocular-rinsing`, `term-saline`, `term-first-aid`; Critical live safety defect `UrgentFirstAidScreen` (`NurseJourneyScreens.tsx:394-484`) / `AesGuardianDatabase.ts:948`.
3. **Unresolved Question (Neutral):** First, which ocular/mucosal irrigation duration should SANAD teach (`au moins 5 minutes` vs `5 à 10 minutes` vs `10 à 15 minutes` vs duration-free abundant rinsing), second, how must SANAD handle contact lenses and eye-specific urgency without delaying care, and third, should any on-screen countdown timer be retained or removed once `UrgentFirstAidScreen` branches cleanly away from skin antiseptics?
4. **Conflicting Source Statements & Locators:**
   - **`TN-AES-2025` `§7.1 p. 13`:** *"Rinçage abondant au sérum physiologique ou à l'eau pendant **au moins 5 minutes**."* (`Tableau II p. 16` & `TN-ARV-2020 Tableau 13 p. 36` separately list `> 15 min` exposure contact time as a splash risk factor — **contact** duration, not rinse duration).
   - **`TN-PCI-2022` `§2.2 p. 142`:** *"rincer la peau lésée, les muqueuses des yeux, du nez et de la bouche sous l'eau courante"* — specifies **no numeric minute count**.
   - **CHU Monastir Emergency Sheet (`urgencemonastir.com`, `EV-G-011`):** **`5–10 minutes`** ocular irrigation.
   - **International (`INRS AA 775` vs `OSHA 29 CFR 1910.1030` / `ANSI Z358.1`):** `INRS AA 775` specifies **≥ 5 min**; `OSHA`/`ANSI` specify **10–15 min** (ANSI Z358.1 emergency eyewash standard `15 min`; note Programme IV clarified OSHA `§1910.1030` itself omits numeric minutes, referencing flush immediately).
   - **Unanimous Consensus on Antiseptics:** **Zero** Tunisian or international guideline authorizes antiseptic solutions inside eyes, mouth, or nasal mucosa; yet live `UrgentFirstAidScreen` unbranchedly displays `['wash', 'rinse', 'antiseptic'] + 300s` for ALL exposure types (`GAP-02` / `EV-CODE-006`).
5. **Jurisdiction & Authority Class:** `TN-AES-2025` & `TN-PCI-2022` = `[EVIDENCE-TUNISIA-PRIMARY]`; `urgencemonastir.com` = `[EVIDENCE-GREY]`; `INRS` / `OSHA` / `ANSI` = `[EVIDENCE-INTERNATIONAL-GUIDELINE]`.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Applying skin antiseptics to eye/mucosal exposures in `UrgentFirstAidScreen` is an active patient-safety defect (`GAP-02`). `TN-AES-2025 p. 13` requires at least 5 minutes of abundant saline/water rinsing.
   - *Uncertain:* Whether Tunisian clinicians endorse *"au moins 5 minutes (jusqu'à 10–15 minutes selon protocole local)"*, whether contact lenses are removed during rinsing, and whether an interactive countdown timer (`DEC-FA-09`) helps or delays irrigation.
   - *Cannot Conclude:* Developers cannot select between 5, 5–10, or 10–15 minutes or ship mucosal branching copy without written MD adjudication.
7. **Precise Decision Required:** Confirm (a) strict removal of `antiseptic` for eye/oral/nasal pathways, (b) approved ocular/mucosal irrigation time phrasing & contact-lens note, and (c) removal or non-blocking design of the timer (`DEC-FA-09`).
8. **Required Authority:** `tunisian_clinical` (Médecin Référent AES + Emergency Physician `DEC-FA-09`) + `nursing_educational` + `bilingual_fr_ar`.
9. **Plausible Resolution Paths:**
   - **Path A:** Anchor directly on `TN-AES-2025 §7.1 p. 13` (*"Rinçage abondant immédiat à l'eau courante ou au sérum physiologique pendant au moins 5 minutes — sans antiseptique"*) with explicit institutional variation allowance.
   - **Path B:** Adopt *"au moins 5 minutes (5 à 10 minutes ou 15 minutes selon le protocole de l'établissement)"* alongside emergency-care urgency if vision/deep wound trauma coexists (`DEC-FA-08`).
10. **Consequences:** Unblocks `GAP-02` / `REQ-P0-01` / `PV-C3`, authoring of `module-react-immediately-lesson-03`, `lesson-immediate-exposure-response` (`P16-D`), `activity-p25-exposure-wash`, and `term-mucosal-ocular-rinsing` / `term-saline`.
11. **Safe Pre-Resolution Work:** Keep `module-react-immediately-lesson-03` unauthored in `plannedLessonIds` and keep `P16-D` Scene 3 duration-free (`under_clinical_review`).
12. **Prohibited Actions:** Do NOT author `M2-03` content or insert `5`, `10`, or `15` minute durations into Academy copy, and do NOT lift the clinical review block on `UrgentFirstAidScreen`.

---

### Card 4 — `CR-21 / CR-Q08`: Needle Recapping Exception vs One-Handed Scoop & Sharps Boundaries

1. **Blocker ID & Title:** `CR-21 / CR-Q08` — Needle recapping exception vs one-handed scoop technique & sharps disposal boundaries (including `CR-15`, `CR-16`).
2. **Affected IDs:** Lesson `lesson-prevention-sharps-workspace` (`M5-L3`); Activity `activity-prevention-sharps-workspace`; Terminology `term-recap` (not yet authored cleanly), `term-sharps-container`; Clinical CAPA taxonomy `ContributingFactorCategory`; related P25 orphans `activity-p25-hand-rub-palm` / `activity-p25-ppe-cuff` (curriculum governance separation).
3. **Unresolved Question (Neutral):** Does Tunisian IPC governance permit *any* exception to the no-recapping rule (specifically the single-handed "scoop" technique when immediate sharps disposal is genuinely impossible), and how should OPCT fill-limit phrasing (`ligne max` vs `¾`) be taught alongside two-handed recapping prohibition (`CR-16`)?
4. **Conflicting Source Statements & Locators:**
   - **`TN-AES-2025` `§4.1.j p. 8` & `§8.3 p. 22`:** Prohibits recapping and manual needle disconnection (*"ne pas recapuchonner les aiguilles, ne pas désadapter à la main"*), specifies no-touch techniques and suitable nearby sharps containers (*"à portée de main, non débordant"*). Does not teach one-handed scoop exceptions.
   - **`TN-PCI-2022` `pp. 132–133 Fig 25–28`, `pp. 140–141`:** Enforces zero recapping (`TN-PGP-2021 pp. 38–39`), distinguishes active vs passive safety devices (`pp. 140–141`), and uses visual `"ligne max"` indicator (`Fig 26–28`).
   - **`TN-CGES-2022` `p. 67`:** Uses **`¾` (`75%`) fill line** wording; international OSHA `29 CFR 1910.1030` permits one-handed scoop *only* where the employer proves no feasible alternative exists.
5. **Jurisdiction & Authority Class:** `TN-AES-2025` & `TN-PCI-2022` = `[EVIDENCE-TUNISIA-PRIMARY]`; `TN-PGP-2021` & `TN-CGES-2022` = Project safeguard `[EVIDENCE-GREY]`; `OSHA` = `[EVIDENCE-INTERNATIONAL-GUIDELINE]`.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Belgacem et al. (`2023`, Sousse, `EV-TN-C2-005`) reported **91.7%** of OR injuries involved recapping; avoiding two-handed recapping is unanimous (`CR-16`).
   - *Uncertain:* Whether Tunisian CLIN/CHH committees forbid mentioning one-handed scoop altogether (fear of rationalizing recapping) or allow teaching it as a strict emergency last resort, and whether `¾` fill line (`CR-15`) needs explicit numeric wording beyond *"non débordant"*.
   - *Cannot Conclude:* Local device-handling instructions or facility disposal routes cannot be authored from `Guide p. 22` alone.
7. **Precise Decision Required:** Confirm zero-exception no-recapping rule vs bounded one-handed scoop exception note, and approve `¾` fill-line wording and AR equivalents (`إعادة تغطية الإبرة`, `حاوية الأدوات الحادة OPCT`).
8. **Required Authority:** `tunisian_clinical` (CLIN / Hospital Hygiene Committee + Médecin du Travail) + `nursing_educational` + `bilingual_fr_ar`.
9. **Plausible Resolution Paths:**
   - **Path A (Strict Zero-Recapping Parity with Guide 2025):** Freeze strict *"ne jamais recapuchonner / ne pas désadapter"* with explicit OPCT `¾` max-fill limit and zero scoop exception taught in Academy.
   - **Path B:** Teach strict zero-recapping as the primary rule while adding a clinically reviewed footnote on single-handed scoop *only* under facility IPC exception.
10. **Consequences:** Gates promotion of `M5-L3` (`lesson-prevention-sharps-workspace`), `activity-prevention-sharps-workspace`, `term-sharps-container`, and CAPA root-cause wording.
11. **Safe Pre-Resolution Work:** Preserve frozen descriptive `p. 22 §8.3` wording on `lesson-prevention-sharps-workspace` (`A33` package) and preserve `VISUAL_ACTIVITY_ORPHAN_REGISTER` orphan state (`A7`).
12. **Prohibited Actions:** Do NOT author handling/disposal step sequences, fill-line mandates, or scoop exceptions without CLIN/clinical sign-off.

---

### Card 5 — `G-1 / CR-10 & G-2`: Serological Follow-Up Schedule (`S12` HIV, `S6`, `M6`, HCV, & `F-1` Anti-HBs)

1. **Blocker ID & Title:** `G-1 / CR-10 & G-2` — Serological follow-up schedule & HBV immunity (`F-1` / `CR-11`, `S12` HIV 3-way contradiction, `DEC-FU-05/06/08/10`, `DEFECT-LOC-003`).
2. **Affected IDs:** Lesson `lesson-professional-follow-up-boundary` (`M4-L1`); Planned slots `M4-02`, `M4-03`, `M4-04`; Activity `activity-professional-follow-up-boundary`; Glossary & Slots `term-medical-follow-up`, `term-serology`, `term-vih`, `term-vhb`, `term-hbv-vaccination`, `term-anti-hbs`, `term-vhc`; Code `clinicalProtocolConfig.ts:10,14` (`J15`, `M1_5`, `M3`), `ClinicianCarePlanScreens.tsx`, `care-follow-up-reminders.ts:38`, `src/localization/index.ts:L3816` (`DEFECT-LOC-003` `'المتابعة المصلية'` vs `'الفحص المصلي'`).
3. **Unresolved Question (Neutral):** How should SANAD reconcile: **(a) `S12` HIV 3-way internal contradiction in `TN-AES-2025`**, **(b) `F-1` anti-HBs protective threshold (`≥ 10` vs `> 10` vs `> 100 UI/L`) and the `> 6 doses` typo**, **(c) conditional `S6`/`J15` milestones vs `clinicalProtocolConfig.ts` fixed offsets**, **(d) complete absence of routine `M6` in Tunisian & 2024–2025 international guidelines**, and **(e) HCV schedules & `DEFECT-LOC-003`?**
4. **Conflicting Source Statements & Locators:**
   - **`S12` HIV (`TN-AES-2025` 3-way conflict):** `p. 17` prose specifies HIV serology at *"6e et 12e semaines en cas de TPE"* (if detectable/unknown source) **vs** `Tableau III p. 18` states *"Sérologie VIH demandée à S12 **sauf en cas de TPE**"* **vs** `Annexe 1 p. 26` writes *"S12: Sérologie VIH (**si TPE**)"*. (Meanwhile `WHO Jul 2024` omits routine S6; `CDC Sep 2025` uses 12-week 4th-gen closure and dropped routine asymptomatic PEP toxicity labs; routine **`M6` is ABSENT** across `TN-AES-2025`, `TN-ARV-2020`, `WHO 2024`, and `CDC 2025`).
   - **`F-1 / G-2` Anti-HBs (`TN-AES-2025` vs `TN-HBV-2019`):** `TN-AES-2025 p. 14` uses `> 10 UI/L` vs `Tableau I p. 15` & `p. 21` `≥ 10 UI/L` (`mUI/ml`) vs `TN-AES-2025 p. 14, 21` & **`TN-HBV-2019` (`STPI/STGE`) `p. 51`** stating **`> 100 UI/L` strongly recommended for HCWs** (`≥ 10 UI/L` minimum general protection). `Tableau I p. 15` (and `TN-HBV-2019 p. 53`) also contains an anomalous *"1 dose de vaccin (> 6 doses)"* wording contradicting the `≤ 6` total doses non-responder ceiling.
   - **HCV (`TN-AES-2025 §7.4 p. 17`):** Viremic source -> ALAT `W2`, ARN-VHC + ALAT `W6`, anti-VHC `W12`; unknown source -> anti-VHC `W12`.
   - **Repo Code (`clinicalProtocolConfig.ts`, `index.ts:L3816`):** Fixed `J15`, `M1_5 (45d)`, `M3 (90d)` flags are at `pending_physician_approval` (`PV-5`/`PV-7`), and `L3816` mistranslates `Sérologie` as process `'المتابعة المصلية'` instead of test `'الفحص المصلي (السيرولوجيا)'`.
5. **Jurisdiction & Authority Class:** `TN-AES-2025`, `TN-ARV-2020` = `[EVIDENCE-TUNISIA-PRIMARY]`; `TN-HBV-2019` (`STPI/STGE`) = `[EVIDENCE-TUNISIA-PRIMARY]` (learned society consensus); `WHO 2024` / `CDC 2025` = `[EVIDENCE-INTERNATIONAL-GUIDELINE]`.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Routine 6-month (`M6`) follow-up has zero support in `TN-AES-2025` (`CLIN-03` confirmed); `Baraketi 2026` shows 66.7% follow-up discontinuation at Day 0; follow-up schedules belong strictly to the physician (`M4-L1`).
   - *Uncertain:* Exact clinical closure rule for `S12` HIV (`avec/sans TPE`), `J15`/`S6` conditionality, anti-HBs cutoff (`≥ 10` vs `> 100 UI/L`) for HCW triage/PFE Item E2, and deferred-appointment handling (`DEC-FU-06/10`).
   - *Cannot Conclude:* Developers cannot auto-generate testing calendars or resolve Guide 2025's mutual S12 contradiction.
7. **Precise Decision Required:** Resolve **`G-1`** (`S12` with vs without PEP + `S6` conditionality + `M6` exclusion confirmation), **`F-1 / G-2`** (`≥ 10` vs `> 100 UI/L` threshold + `≤ 6` doses correction + `S2/S6/S12` HCV confirmation), and **`DEFECT-LOC-003`** (`L3816`).
8. **Required Authority:** `tunisian_clinical` (Infectious-Disease Specialist + Médecin du Travail) + `bilingual_fr_ar`.
9. **Plausible Resolution Paths:**
   - **Path A (Conceptual Follow-Up Only in Academy + Clinician-Defined App Reminders):** Teach why follow-up continuity matters (`J0` baseline -> physician-set follow-up visits, explicitly excluding universal `M6`), reserving exact `S6`/`S12` testing protocols until Dr Ammari/CHU ID panel issues written clarification.
   - **Path B (Explicit National Schedule Once Adjudicated):** After written ID + OH physician sign-off clarifies `p. 17` vs `Tableau III p. 18` vs `Annexe p. 26` and `≥ 10` vs `> 100 UI/L`, author `M4-02`, `M4-03`, `M4-04` and align `clinicalProtocolConfig.ts`.
10. **Consequences:** Blocks `REQ-P0-02`, `PV-G1`, `PV-G2`, `PV-F1`, `CLIN-06/07`, authoring of `M4-02/03/04`, glossary slots `term-vih`, `term-vhb`, `term-hbv-vaccination`, `term-anti-hbs`, `term-vhc`, and PFE Items `D3` / `E2`.
11. **Safe Pre-Resolution Work:** Maintain schedule-free professional boundary framing in `M4-L1` (`lesson-professional-follow-up-boundary`), keep `M4-02/03/04` unauthored, never generate automatic follow-up dates.
12. **Prohibited Actions:** Do NOT author `M4-02/03/04`, pick an S12 HIV interpretation, hardcode `≥ 10` or `> 100 UI/L` immunity rules, or fix `L3816` in shipped copy without clinician/Arabic reviewer sign-off.

---

### Card 6 — `H-1`: Urgent Clinical Consultation (`≤ 4h` Optimal / `≤ 72h` Max) vs `24–48h` OH Declaration

1. **Blocker ID & Title:** `H-1` — Urgent clinical consultation (`≤ 4h` PEP window) vs `24–48h` statutory OH declaration timing (incorporating `CR-07`, `CR-13`, `CR-14`, `CD-09 / CD-22`, `DEC-LEG-02`).
2. **Affected IDs:** Lesson `lesson-professional-consultation-boundary` (`M3-L1`); Planned slots `M3-02`, `M3-03`, `M3-04`; Activity `activity-professional-consultation-boundary`; Glossary slots `term-consultation`, `term-declaration`, `term-initial-medical-certificate`; Code `SubmissionConfirmationScreen`, `PersonalCareScreen`, `care-pathway` banners.
3. **Unresolved Question (Neutral):** How should SANAD separate and phrase: **(1)** immediate clinical medical consultation for HIV PEP evaluation (optimal `≤ 4h`, ceiling `≤ 72h`, **without implying consultation is useless beyond `4h` or `72h`** given HBIG, HCV early monitoring, baseline serology, psychological care, and AT rights), **(2)** internal Occupational Health declaration (`24–48h`), **(3)** out-of-hours/night emergency referent availability (`24h/24` kit, urgentiste/infectiologue), and **(4)** statutory CNAM/AT filing (`Lois 94-28 / 95-56`) which differs (`48h` / `5d` worker vs `72h` / `3 working days` employer) and sits outside Option A?
4. **Conflicting Source Statements & Locators:**
   - **`TN-AES-2025` `§7.2 p. 13` vs `Tableau III p. 18` & `Fig 1 p. 19` / `Fig 2 p. 23`:** `p. 13` prose writes *"la déclaration doit se faire dans les 4 heures et le délai ne doit pas dépasser les 48 heures"* (editorial conflation of consultation and declaration), whereas `Tableau III p. 18` and `Fig 1 p. 19` use `24–48h` for OH declaration and `§7.3.4 p. 15` / `§7.6 pp. 18–19` specify optimal PEP `≤ 4h`, max `≤ 72h`, 24/7 `"kit d'urgence"`.
   - **International (`WHO Jul 2024` vs `HAS/ANRS Jul 2024`):** `WHO` gives `< 24h` ideal / `≤ 72h` cutoff; `HAS Jul 2024` states `≤ 4h` ideal / `> 48h` futile for HIV PEP.
   - **Statutory AT/CNAM (`TN-PCI-2022 p. 139`, `TN-PGP-2020 pp. 11, 18`, `Lois 94-28 / 95-56`):** Worker notice `48h ouvrables` (`PGP 2020`) or `5 jours` to CNAM (`TN-PCI p. 139`); employer declaration `≤ 72h` / `3 jours ouvrables` + `CMI`. (Note: statutory JORT texts of `Lois 94-28`, `95-56`, `88-95` are cited but not archived locally).
5. **Jurisdiction & Authority Class:** `TN-AES-2025` & `TN-PCI-2022` = `[EVIDENCE-TUNISIA-PRIMARY]`; `Lois 94-28 / 95-56` = `[EVIDENCE-TUNISIA-LEGAL]`; `TN-PGP-2020` = `[EVIDENCE-GREY]`; `WHO 2024` / `HAS 2024` = `[EVIDENCE-INTERNATIONAL-GUIDELINE]`.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Presenting `"4h"` or `"48h"` without separating clinical PEP urgency from OH declaration causes dangerous delay/fatalism; Option A explicitly does not execute CNAM/AT filings (`ARCH-02`).
   - *Uncertain:* Exact validated FR/AR wording separating consultation urgency, 24/7 emergency urgentiste/kit fallback (`CD-09/CD-22`), OH 24–48h declaration, and CNAM/AT statutory banner text (`DEC-LEG-02`).
   - *Cannot Conclude:* Developers cannot choose between `48h` / `72h` / `5d` legal phrasing or display facility-specific referral circuits (`TN-AES-2025 p. 23 Fig 2` requires facility-personalized circuits) without clinical + legal sign-off.
7. **Precise Decision Required:** Approve clear 3-tier wording separating (a) immediate clinical consult (`≤ 4h` ideal / `≤ 72h` PEP ceiling, never futile afterwards), (b) internal OH declaration (`24–48h`), and (c) external CNAM/AT CMI disclaimer, plus 24/7 emergency fallback text (`CD-09/22`).
8. **Required Authority:** `tunisian_clinical` (Médecin du Travail + Emergency Physician + Infectious Disease) + `legal_privacy` (CNAM/AT statutory text `DEC-LEG-02`).
9. **Plausible Resolution Paths:**
   - **Path A:** Teach strict functional separation (*consulter un médecin sans délai — idéalement dans les premières heures et jusqu'à 72h pour évaluer un TPE, sans jamais renoncer au-delà — distinct de la déclaration SST à 24–48h et du circuit légal CNAM/CMI*) using physician-verified disclaimers on `M3-02` and `M3-04`.
10. **Consequences:** Unblocks `PV-H1`, Pillar 2 care pathway copy, authoring of `M3-02` and `M3-04`, `term-consultation`, `term-declaration`, and `term-initial-medical-certificate`.
11. **Safe Pre-Resolution Work:** Keep `M3-L1` timeline-free (`lesson-professional-consultation-boundary`) and keep `M3-02/03/04` unauthored.
12. **Prohibited Actions:** Do NOT place countdown timers on consultation windows, claim Option A fulfills AT/CMI filing, or invent hospital referral phone numbers.

---

### Card 7 — `M2-AR-SEMANTIC`: Arabic Semantic Defect in `lesson-immediate-response-boundary` (`"هذه المتابعة"`)

1. **Blocker ID & Title:** `M2-AR-SEMANTIC` — Arabic semantic defect in `lesson-immediate-response-boundary-explanation` (`"هذه المتابعة"`).
2. **Affected IDs:** Lesson `lesson-immediate-response-boundary` (`M2-L1`); Section `lesson-immediate-response-boundary-explanation` ([`modules.ts:1697`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L1697)); Review package [`modules.ts:6613-6621`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6613-L6621); Audited by `inspectM2ArabicDefect()` in [`readiness.ts:1567-1594`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L1567-L1594).
3. **Unresolved Question (Neutral):** Should the defective Arabic noun phrase `"تساعد هذه المتابعة في التقييم المهني"` (*"this follow-up helps in professional evaluation"*) be replaced by `"يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاته تقنية علاجية أو مدة أو دواء."` to restore semantic parity with French/English *"This distinction prepares professional evaluation"*?
4. **Conflicting Source Statements & Locators:**
   - **Live French/English (`modules.ts:1695-1696`):** FR `"Cette distinction sert à préparer une évaluation professionnelle; elle ne choisit pas elle-même une technique de soins, une durée ou un traitement."` / EN `"This distinction prepares professional evaluation; it does not itself select a care technique, duration or treatment."`
   - **Live Arabic (`modules.ts:1697`):** `"تساعد هذه المتابعة في التقييم المهني، ولا تختار بحد ذاتها تقنية علاجية أو مدة أو دواء."` — translates *"distinction"* erroneously as **`المتابعة`** (*"follow-up"*), conflating Module 2 immediate exposure-route differentiation with Module 4 longitudinal clinical follow-up (`term-medical-follow-up`).
   - **Recorded Unapplied Candidate (`modules.ts:6614`):** `'يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاته تقنية علاجية أو مدة أو دواء.'` (explicitly marked *non validée* / *unvalidated and unapplied*).
5. **Jurisdiction & Authority Class:** `[EVIDENCE-CODEBASE]` verified directly in `modules.ts` + `readiness-audit.test.ts` against Clinical Validation Register bilingual rule `R1` (FR–AR semantic parity).
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* `المتابعة` is a genuine mistranslation of *distinction* inside an `under_clinical_review` lesson; `readiness-audit.test.ts:131-136` asserts both `defectDetected: true` and `unappliedCandidateRecordedInReviewPackage: true`.
   - *Uncertain:* Exact stylistic preference between `هذا التمييز` vs `هذه التفرقة` and whether `تساعد` -> `يساعد` masculine verb agreement requires any nuance alongside Module 2 wording review.
   - *Cannot Conclude:* Developers cannot mutate `under_clinical_review` clinical lesson text without clinician + Arabic reviewer sign-off (`A6` / `AE4` freeze).
7. **Precise Decision Required:** Formally approve replacing `"تساعد هذه المتابعة"` with `"يساعد هذا التمييز"` (or reviewer-edited MSA equivalent) and authorize applying it in the subsequent clinical-review remediation batch.
8. **Required Authority:** `tunisian_clinical` + `bilingual_fr_ar` + `editorial`.
9. **Plausible Resolution Paths:**
   - **Path A (Direct Replacement):** Clinical & bilingual reviewers sign off on replacing `"تساعد هذه المتابعة في التقييم المهني..."` with `"يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاته تقنية علاجية أو مدة أو دواء."` (using the candidate already preserved in `lessonReviewPackages`).
   - **Path B (Holistic M2 Rewrite):** Reviewer requests revised FR + AR wording for `M2-L1` alongside `C-1` and `CR-Q02` alignment.
10. **Consequences:** Blocks transition of `lesson-immediate-response-boundary` (`M2-L1`, prerequisite entry to Module 2) from `under_clinical_review` to `approved`/`published`.
11. **Safe Pre-Resolution Work:** Keep the unapplied candidate inside `lessonReviewPackages` (`modules.ts:6613-6621`) and detect it automatically via `inspectM2ArabicDefect`.
12. **Prohibited Actions:** Do NOT silently edit `lesson-immediate-response-boundary-explanation` Arabic copy or clear the `under_clinical_review` status before written clinical/bilingual sign-off.

---

### Card 8 — `PEAU-SAINE-LESEE`: Clinical Boundary Between Intact Skin, Micro-Lesion & Damaged Skin

1. **Blocker ID & Title:** `PEAU-SAINE-LESEE` — Clinical boundary between intact skin, micro-lesion, and damaged skin (including `CD-04`, `CR-22`, `DEFECT-LOC-002` `L3251`).
2. **Affected IDs:** Lessons `lesson-aes-definition` (`M1-L1`), `lesson-aes-routes-categories` (`M1-L2`); M1 activities `activity-aes-definition`, `activity-aes-routes`; Glossary & Slots `term-percutaneous`, `term-mucocutaneous`, `term-intact-skin`, `term-damaged-skin`; Clinical routing `NURSE_EXPOSURE_TYPES` / `UrgentFirstAidScreen`; Localization `src/localization/index.ts:L3251` (`DEFECT-LOC-002`: `'حادث جلدي'` vs `'عن طريق الجلد'`).
3. **Unresolved Question (Neutral):** Two linked clinical/terminology questions remain open: **(a)** How should uncertain micro-lesions vs intact skin be framed so nurses never inappropriately self-exclude a genuine AES? **(b)** For confirmed damaged skin (`peau lésée`: eczema, wound, excoriation), should first aid follow percutaneous soap-and-water + cutaneous antiseptic (`TN-AES-2025 p. 13`) or abundant running-water rinsing (`TN-PCI-2022 p. 142`) — plus which Arabic term (`جلد متضرر` vs `الجلد غير السليم`) and percutaneous phrase (`إصابة عن طريق الجلد` vs `حادث جلدي`) are canonical?
4. **Conflicting Source Statements & Locators:**
   - **`TN-AES-2025` `§1 p. 6` & `§7.1 p. 13`:** Defines AES as including broken skin/wounds/mucosa/peau lésée (*"eczéma, plaie, excoriation..."*) and groups *"contact direct sur peau lésée"* under washing with running water + soap + rinsing + drying + local antiseptic (`p. 13`).
   - **`TN-PCI-2022` `§2.2 p. 142`:** Groups *"rincer la peau lésée, les muqueuses des yeux, du nez et de la bouche sous l'eau courante"* (running-water abundant rinse, **no** antiseptic soak) separately from punctures.
   - **Live Repo Divergences (`modules.ts:1966-1968`, `modules.ts:1463`, `readiness.ts:1280`, `index.ts:L3251`):**
     - `modules.ts:1940-1968` (`M1-L2`) uses `جلد متضرر` (*damaged skin*) vs Help Glossary `glossary.term4` (`الجلد غير السليم`).
     - `index.ts:L3251` renders percutaneous as `'حادث جلدي'` ("skin incident") vs `L3154` `'عن طريق الجلد'` (`DEFECT-LOC-002`).
     - Meanwhile `M1-L1` (`lesson-aes-definition`) and `M1-L2` (`lesson-aes-routes-categories`) are tagged `contentCategory: 'educational'` despite `clinical_sensitive` review packages (`findM1BoundaryMismatches`), and `activity-aes-definition` lacks `feedbackSpec.clinicalBoundary`.
5. **Jurisdiction & Authority Class:** `TN-AES-2025` & `TN-PCI-2022` = `[EVIDENCE-TUNISIA-PRIMARY]`; `index.ts` / `modules.ts` = `[EVIDENCE-CODEBASE]`.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Contact on genuinely intact skin falls outside high-risk percutaneous/mucosal transmission, whereas doubtful/micro-lesional skin requires clinical evaluation rather than self-exclusion; `TN-AES-2025` and `TN-PCI-2022` classify *peau lésée* care differently.
   - *Uncertain:* Exact nurse triage grouping (`CD-04`), micro-lesion safety threshold (`CR-22`), and canonical Arabic phrasing (`جلد متضرر` vs `غير سليم`; `عن طريق الجلد`).
   - *Cannot Conclude:* Developers cannot promote M1-L1/M1-L2 or author `term-intact-skin` / `term-damaged-skin` definitions independently.
7. **Precise Decision Required:** Decide `CD-04` (broken skin follows wash vs abundant rinse pathway), `CR-22` (uncertain micro-lesion rule -> default to professional check), canonical Arabic terms (`جلد متضرر`/`عن طريق الجلد`), and authorize `clinical` recategorization + `feedbackSpec.clinicalBoundary` authoring on M1-L1.
8. **Required Authority:** `tunisian_clinical` (Médecin Référent AES + Médecin du Travail) + `bilingual_fr_ar` + `editorial`.
9. **Plausible Resolution Paths:**
   - **Path A (Precautionary Escalation Alignment):** Define *peau saine* vs *peau lésée* strictly with an explicit warning that any doubtful/micro-lesional contact warrants professional evaluation (`M1-L1/L2`), and align *peau lésée* care routing (`CD-04`) to whichever first-aid rule clinicians sign off in Card 2/3.
10. **Consequences:** Blocks `lesson-aes-definition`, `lesson-aes-routes-categories`, `9` blocked M1 entries, `UrgentFirstAidScreen` branching on `NURSE_EXPOSURE_TYPES`, `DEFECT-LOC-002`, `term-intact-skin`, and `term-damaged-skin`.
11. **Safe Pre-Resolution Work:** Maintain structural glossary slots (`MISSING_CLINICAL_GLOSSARY_SLOTS`) with empty pack definitions; enforce `findM1BoundaryMismatches` fail-closed gate.
12. **Prohibited Actions:** Do NOT author clinical exclusion rules for intact skin, re-tag M1 lessons to unblock Track A prematurely, or alter `index.ts:L3251` without bilingual/clinical sign-off.

---

### Card 9 — `TN-OCC-ROLE-TERMINOLOGY`: Tunisian Occupational-Health Roles, Nurse vs MD Authority, `DEC-FU-03` & `TN-PCI-2022` Errata

1. **Blocker ID & Title:** `TN-OCC-ROLE-TERMINOLOGY` — Tunisian occupational-health roles & nurse vs physician J0/PEP authority (incorporating `CD-11 / CD-18`, **`DEC-FU-03`** unknown-source PEP, **`TN-PCI-2022` `p. 136` / `p. 146` caveats**, `DEC-LEG-01`, `CMI`).
2. **Affected IDs:** Lessons `lesson-p14-reporting-and-prevention-scenario`, `lesson-professional-consultation-boundary` (`M3-L1`), `lesson-aes-fluids-and-risk` (`M1-L3`); Planned slots `M3-03`, `M3-04`; Sources `source-guide-national-aes-2025`, `source-dssb-arv-2022`, `source-manuel-pci-tunisie-2022` (AE3 unlinked reserve), `source-tunisia-privacy-law-2004-63`; Glossary slots `term-pep`, `term-arv`, `term-referring-physician`, `term-occupational-physician`, `term-initial-medical-certificate`, `term-confidentiality`, `term-law-2004-63`; Code [`PersonalCareScreen.tsx:127-142,250-254`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_WHOLE_APP_RESEARCH_BATCH_03_CLINICAL_GOVERNANCE_AND_BILINGUAL_VALIDATION.md#L297) & `AesGuardianDatabase.ts:1388-1429` (nurse self-asserting `j0_serology_status = 'not_applicable'`).
3. **Unresolved Question (Neutral):** What exact division of authority must SANAD teach and enforce between the exposed nurse, the emergency physician (`urgentiste`), the AES referent physician (`médecin référent`), and the Occupational Health physician (`médecin du travail`) regarding **(a)** J0 serology eligibility/exemptions (`CD-11/18` — nurse `not_applicable` button), **(b)** unknown-source PEP indication (`DEC-FU-03` contradiction between `TN-AES-2025 Tableau II` vs `TN-ARV-2020 Tableau 13`), **(c)** formal quarantine of obsolete single-agent AZT text (`TN-PCI-2022 p. 146`) and `p. 136` HBV/HCV erratum, and **(d)** CMI issuance & `Loi 2004-63` privacy scope (`DEC-LEG-01`: keeping `source_context_ref = null` vs aggregate source status)?
4. **Conflicting Source Statements & Locators:**
   - **Unknown-Source HIV PEP (`DEC-FU-03`):** `TN-AES-2025 Tableau II p. 16` indicates PEP unconditionally for high-risk exposures when source status is unknown **vs** `TN-ARV-2020 Tableau 13 p. 36` conditions PEP on epidemiological high-risk arguments for the source.
   - **Obsolete / Typographical Material in `TN-PCI-2022` (`modules.ts:6156-6161`):** `p. 136` swaps HBV (`30%`) and HCV (`3%`) average transmission risks (corrected in `Tableau 24 p. 145`), and `p. 146` contains an obsolete single-agent zidovudine (`AZT`) box superseded by 28-day multi-drug `TDF+3TC+DTG` (`TN-ARV-2020 pp. 35, 41`, `TN-AES-2025 p. 16`).
   - **Nurse vs MD J0 Scope (`PersonalCareScreen.tsx` vs `TN-AES-2025 §§7.3–7.4 p. 13`):** `Guide §7.3` assigns risk evaluation, source assessment, initial labs (`J0`), PEP prescription, and CMI solely to the physician; yet live `PersonalCareScreen` lets a nurse self-assert `j0_serology_status = 'not_applicable'`.
   - **Privacy & Source Identity (`Loi 2004-63 Arts. 4, 14, 18, 23, 62–65` vs `TN-AES-2025 Annexe 1 p. 24`):** Paper `Annexe 1 p. 24` records source identity on medical charts; digital `nurse_incidents` hard-blocks `source_context_ref = NULL` (`AesGuardianDatabase.ts:936-938`) — pending legal review (`DEC-LEG-01`).
5. **Jurisdiction & Authority Class:** `TN-AES-2025`, `TN-ARV-2020`, `TN-PCI-2022` = `[EVIDENCE-TUNISIA-PRIMARY]`; `Loi 2004-63` & `Décret 2000-1985` = `[EVIDENCE-TUNISIA-LEGAL]`.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Nurses and software cannot diagnose, prescribe/stop ARVs, issue CMI, or override MD `J0` serology decisions; `TN-PCI-2022 p. 136` is a confirmed printing erratum (`Tableau 24 p. 145` gives `30%` HBV / `3%` HCV / `0.3%` HIV) and `p. 146` AZT is clinically obsolete; `M3-L1` correctly teaches boundary without prescription (`CLIN-01`).
   - *Uncertain:* How `M3-03` should frame unknown-source PEP referral (`DEC-FU-03`), whether `PersonalCareScreen` should disable `'not_applicable'` for non-clinicians (`CD-11/18`), and how `Loi 2004-63` minimization applies to `nurse_incidents`.
   - *Cannot Conclude:* Developers cannot resolve `TN-AES-2025` vs `TN-ARV-2020` on unknown-source PEP or decide statutory medical secrecy vs occupational filing rules.
7. **Precise Decision Required:** Confirm role matrix (`nurse` vs `urgentiste` vs `médecin référent` vs `médecin du travail` + `CD-11/18`), adjudicate `DEC-FU-03` educational framing (without naming ARV drugs under `CLIN-01`), endorse explicit exclusion of `TN-PCI-2022 p. 146` AZT / `p. 136` erratum, and issue legal opinion on `DEC-LEG-01` / `CMI`.
8. **Required Authority:** `tunisian_clinical` (Infectious Disease + Médecin du Travail) + `legal_privacy` (DPO / INPDP-qualified counsel) + `nursing_educational`.
9. **Plausible Resolution Paths:**
   - **Path A (Strict Role & Referral Framing):** Keep all ARV regimen names and calculators out (`CLIN-01`), explain in `M3-03` that **even for an unknown source, prompt physician assessment determines PEP need (`≤ 72h`)**, restrict `j0_serology_status = 'not_applicable'` or label it purely `"Confirmé comme non indiqué par le médecin"`, keep `source-manuel-pci-tunisie-2022` caveats explicit, and restrict `source_context_ref` to `NULL` until legal clearance.
10. **Consequences:** Gates `M3-03`, `M3-04`, `lesson-p14-reporting-and-prevention-scenario`, `PersonalCareScreen` `CD-11/18` fix, `7` glossary slots (`term-pep`, `term-arv`, `term-referring-physician`, `term-occupational-physician`, `term-initial-medical-certificate`, `term-confidentiality`, `term-law-2004-63`), and future clinical activation of `source-manuel-pci-tunisie-2022`.
11. **Safe Pre-Resolution Work:** Preserve structural slots only; retain explicit caveat text on [`source-manuel-pci-tunisie-2022`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6161) and [`source-tunisia-privacy-law-2004-63`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6079).
12. **Prohibited Actions:** Do NOT imply nurse prescriptive authority, name PEP drug regimens (`CLIN-01`), cite `TN-PCI-2022 p. 136` or `p. 146` uncritically, or collect identifiable source-patient data.

---

### Card 10 — `BARAKETI-DOI-CONFLICT`: Unresolved AJIC DOI Conflict on `source-baraketi-2026` (`PMID 42962767`) & Evidence-Tier Constraints

1. **Blocker ID & Title:** `BARAKETI-DOI-CONFLICT` — Unresolved AJIC DOI conflict on `source-baraketi-2026` (`PMID 42962767`), plus secondary/unarchived full-text evidence boundaries (`Braiki`, `Tlili`, `Roediger & Butler`).
2. **Affected IDs:** Source [`source-baraketi-2026`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6168-L6197); Claim [`claim-professional-follow-up-boundary`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6449-L6469); Lesson `lesson-professional-follow-up-boundary` (`M4-L1`); Planned slot `M4-04`; Review package [`modules.ts:7032,7054`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L7054). *(Adjacent secondary-record tension: `source-roediger-butler-2011` [`modules.ts:5995-6001`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L5995-L6001) and reserve records `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022` [`modules.ts:6089-6146`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6089-L6146)).*
3. **Unresolved Question (Neutral):** Which AJIC DOI is canonically bound to **Baraketi E. et al. (`PMID 42962767`, `2026`)** — `10.1016/j.ajic.2025.09.020` or `10.1016/j.ajic.2026.10.021` — against authoritative Elsevier/PubMed primary records, and pending full-text acquisition, should `M4-L1` / `M4-04` treat Baraketi solely as bibliographic/abstract background context?
4. **Conflicting Source Statements & Locators:**
   - **`SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` `EV-TN-C2-001` (`L80`) & `BIB-14` (`L466`):** Lists `PMID: 42962767` with **`DOI: 10.1016/j.ajic.2025.09.020`** (*"also listed as `10.1016/j.ajic.2026.10.021` in later record"*), explicitly recording duplicate in-press DOI records (`Programme III B1` vs `B4`).
   - **Live `src/features/academy/modules.ts:6181-6196`:** Canonical `doi` property intentionally omitted and protected by `validation.ts` (`unresolved_conflict` guard), canonical URL anchored to `https://pubmed.ncbi.nlm.nih.gov/42962767/`, `retrievalStatus: 'reported_url_only'`, `verificationStatus: 'verified_secondary_record'`.
   - **Adjacent Evidence Ceiling (`source-roediger-butler-2011`):** Classified `'primary_study'` while `verificationStatus` = `'verified_secondary_record'` (`metadata_tension`) because no local PDF full text is archived on disk (`modules.ts:5995-6001`).
5. **Jurisdiction & Authority Class:** `Baraketi E. et al.` = `[EVIDENCE-TUNISIA-STUDY]` (Abstract / Secondary bibliographic access only); `Braiki 2019` / `Tlili 2020, 2022` / `Roediger & Butler 2011` = Secondary bibliographic records without local archived full text.
6. **Known vs Uncertain vs Cannot Conclude:**
   - *Known:* Live `validation.ts` blocks asserting a `doi` field on any source marked `bibliographicDiscrepancy.status: 'unresolved_conflict'`; `Baraketi` supports only follow-up discontinuation epidemiology at abstract level (`66.7%` Day-0 abandonment), **never** a follow-up lab/serology schedule.
   - *Uncertain:* Which of the two Elsevier PII/DOI suffixes reflects the published AJIC version of record vs a typographical error during online ahead-of-print indexing.
   - *Cannot Conclude:* Offline inspection cannot adjudicate the canonical AJIC DOI without live publisher/PubMed E-utilities XML lookup.
7. **Precise Decision Required:** Verify `PMID 42962767` against live PubMed/Elsevier metadata (or confirm keeping canonical DOI omitted / dropping secondary DOI reliance), and confirm `M4-04` can cite discontinuation epidemiology solely within abstract/full-text boundaries once verified.
8. **Required Authority:** `editorial` / `technical` (bibliographic primary verification) + `tunisian_clinical` (clinical suitability of `M4-04` adherence framing).
9. **Plausible Resolution Paths:**
   - **Path A (Verify Online & Update Metadata):** Authorized evidence/editorial verifier checks `PubMed 42962767` + ScienceDirect landing page, records exact screenshot/API provenance, and either updates canonical `doi` (clearing `unresolved_conflict`) or formally retires the erroneous string.
   - **Path B (Decouple from `M4-L1` / Keep Reserve Only):** Retain `Baraketi` purely as bibliographic context (`PMID 42962767` URL, omitted `doi`) and ensure `M4-L1` / `M4-04` claims rely strictly on `TN-AES-2025` for clinical follow-up continuity.
10. **Consequences:** Keeps `M4-L1` (`lesson-professional-follow-up-boundary`) and planned slot `M4-04` blocked on bibliography/evidence traceability alongside `G-1` schedule reconciliation; protects Track A against overstated primary-verification claims.
11. **Safe Pre-Resolution Work:** Keep canonical `doi` omitted in [`modules.ts:6168-6197`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L6168-L6197), preserve A4 validation guard (`unresolvedConflictSourceIds`), and keep `M4-04` in `plannedLessonIds`.
12. **Prohibited Actions:** Do NOT guess either DOI (`2025.09.020` vs `2026.10.021`), upgrade `claim-professional-follow-up-boundary` `sourceLocators[1]` beyond `secondary_record`, or upgrade `source-braiki-2019` / `tlili-*` / `roediger-butler-2011` without full-text verification.

---

## 6. Workstream C — External Review Allocation, Operations Workflow & Lifecycle Prerequisites

### 6.1 Reviewer Role Allocation Matrix

| Reviewer Role | Target Items Assigned | Evidence Packet Handed Over | Authority Boundary |
|---|---|---|---|
| **1. Nursing-Educational & Editorial Reviewer** *(Teaching Fellow / ISSI Nursing Educator)* | All **`16` Track A items** (`A40 v1.3.1`, `M1-L4`, `M5-L1`, `3` glossary terms) + `3` `needs_revision` (`v1.0.0` contrast) + `9` meta-UI glossary retirement recs | Track A Dossier (§4.2–§4.5), `A40` Section 1–2 (`1F4E995B...` / `783ECD8C...`), `modules.ts` `M1-L4`/`M5-L1` live text, `claimSourceMappings` (`non_clinical`), blank template (§6.5) | Evaluates pedagogy, cognitive load, non-punitive feedback, objective-activity alignment, and domain glossary relevance. **Zero clinical or legal approval authority.** |
| **2. Independent FR/AR Bilingual Medical-Linguistic Reviewer** *(Medical Linguist / Bilingual Nursing Academic)* | All **`16` Track A items** + **`2` `needs_bilingual_review` glossary terms** (`term-reporting`, `term-hand-hygiene`) + **Bilingual Blocker Cards (`CR-Q07`, `M2-AR-SEMANTIC`, `PEAU-SAINE-LESEE`)** | Side-by-side FR/AR/EN verbatim tables (§4), `Clinical Register §3–5` (Rules `R1–R12`, `DEFECT-LOC-001..004`), Cards 1, 5 (`L3816`), 7, 8, blank template (§6.5) | Evaluates MSA register, FR–AR semantic parity, bidi readability, and regional clarity. Cannot resolve clinical thresholds (`C-1`, `CR-Q02`, `G-1`, `F-1`). |
| **3. Tunisian Clinical Authorities** *(Sub-routed per `Batch 03 §9` & Register `C.1`)* | **Track A safety boundary screen** (lightweight check on `M1-L4` & `M5-L1` & `term-hand-hygiene`) + **Clinical Decision Cards `C-1`, `CR-Q02`, `CR-21/CR-Q08`, `G-1/CR-10 & G-2`, `H-1`, `M2-AR-SEMANTIC`, `PEAU-SAINE-LESEE`, `TN-OCC-ROLE-TERMINOLOGY`** | **Group 1 (Médecin Référent AES):** Cards 2 (`C-1`), 3 (`CR-Q02`), 8 (`PEAU-SAINE-LESEE`)<br>**Group 2 (Médecin du Travail):** Cards 1 (`CR-Q07`), 6 (`H-1`), 9 (`TN-OCC-ROLE`, `CD-11/18`)<br>**Group 3 (Infectiologue):** Cards 5 (`G-1/F-1`), 9 (`DEC-FU-03`), 10<br>**Group 4 (Urgentiste):** Cards 3 (`DEC-FA-09`), 6 (`CD-09/22`)<br>**Group 5 (CLIN/CHH):** Cards 2 (`DEC-INST-01`), 4 (`CR-21`) | Only named Tunisian MDs (+ CLIN/CHH where institutional) can authorize clinical wording, schedules, cutoffs, first-aid steps, or `CLINICAL` content transitions. |
| **4. Evidence Reviewer & Tunisian Legal/Privacy Reviewer** *(Librarian/Evidence Methodologist + Legal Counsel / DPO)* | `12` source records, `claimSourceMappings` (`article 23`, `roediger-butler-2011` `metadata_tension`, `manuel-pci-tunisie-2022`), **Card 6 (`DEC-LEG-02` AT/CMI)**, **Card 9 (`DEC-LEG-01` `Loi 2004-63`)**, **Card 10 (`BARAKETI-DOI-CONFLICT`)** | Evidence Summary (§7), `modules.ts` `sourceReferences` + `claimSourceMappings`, archived PDFs (`docs/evidence/sources/`), Cards 1, 6, 9, 10, `Clinical Validation Register`, `Master Evidence Register` | Evidence reviewer audits locator fidelity & DOI verification (`PMID 42962767`); Legal counsel audits JORT statutory text (`Lois 2004-63`, `94-28`, `95-56`), INPDP boundaries, and CEI/ISSI clearances. |

### 6.2 Quality Criteria for Actionable Reviewer Responses

To prevent vague approvals ("OK" / "LGTM"), reviewers must be instructed that a response is **valid only if it supplies all 6 elements** per finding or clearance:
1. Exact **Entity ID** + **Section/Option/Card ID** + **Locale (`FR` / `AR` / `EN`)** (and baseline hash `1F4E995B...` when reviewing `A40` `v1.3.1`).
2. **Exact verbatim quote** of the affected phrase or conflicted source locator.
3. Explicit **Proposed Outcome** from the allowed set: `accepted` | `accepted_with_changes` | `revise` | `blocked` | `out_of_scope`.
4. Substantive **rationale** referencing educational fit, linguistic equivalence, primary source text, or legal authority.
5. **Exact proposed replacement wording** (if `accepted_with_changes` or `revise`), preserving MSA Fusha + `\u2066...\u2069` rules.
6. Explicit **Reviewer Identity, Credentials/CNOM or Academic Role, Affiliation, Conflict-of-Interest Statement, and Date** (no unsigned or anonymized approvals can satisfy `validation.ts`).

### 6.3 Disagreement & Escalation Protocol

1. **Clinical Overrules Editorial/UX:** If the Clinical Reviewer identifies any hidden clinical claim, unsafe implication, or protocol ambiguity inside a Track A item, the item immediately leaves Track A (`blocked` / `clinical_sensitive`) regardless of editorial or linguistic approval.
2. **Strict Linguistic Split (`FR` vs `AR`):** Under [`Clinical Validation Register` Rule `R10`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md#L220), a French-only physician cannot unilaterally sign off Arabic copy, and a non-clinical translator cannot authorize clinical terminology fixes (`DEFECT-LOC-001..004`, `M2-AR-SEMANTIC`). Both must converge cleanly, or the bilingual disagreement escalates to a bilingual Tunisian senior clinician / nursing educator.
3. **Unresolved Source Contradictions (`S12`, `C-1`, `CR-Q02`, `F-1`, `DEC-FU-03`):** When Tunisian national texts (`TN-AES-2025`, `TN-ARV-2020`, `TN-PCI-2022`) disagree internally, no external guideline (`WHO`/`CDC`/`INRS`) or coding-agent inference may break the tie. Only a signed adjudication record in Groups 1–5 above resolves the card; otherwise affected slots stay `blocked` (`plannedLessonIds`).
4. **Partial Module/Chain Approvals:** If `A40 v1.3.1` is `accepted` while `M1-L4` is `revise` (or vice versa), Track A packages progress independently per learning chain.

### 6.4 Governance State Separation & Technical Publication Prerequisites

AE4 strictly enforces five non-collapsible milestones:

```text
[1. Prepared for Review (AE4 NOW)]
   ──(External distribution with frozen hash/card pack)──▶
[2. Review Initiated (0/16 started)]
   ──(Signed rubrics & Blocker Decisions returned by real reviewers)──▶
[3. Review Completed (Proposed outcomes recorded)]
   ──(Controlled remediation batch for any 'accepted_with_changes'/'revise' edits + re-review + validation.ts evidence populated)──▶
[4. Approved (`status: 'approved'` — ZERO items today; only the 1 v1.0.0 supplementary pilot is at `status: 'published'` via internal markers)]
   ──(Explicit Product-Owner release batch + supersession plan for v1.0.0)──▶
[5. Published (`status: 'published'` — visible via loadBundledAcademy())]
```

**Technical & Architectural Prerequisites Before Future `under_clinical_review / draft -> approved -> published` Transitions (Directly Verified in [`validation.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts#L237-L338) and [`validation.ts:1842-1918`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts#L1842-L1918)):**
1. **`validation.ts` Evidence Matrix (`requiredEvidenceCategories`):**
   - Content marked `contentCategory: 'educational'` requires `publicationEvidence` entries matching current `review.version` and `status: 'approved'` for categories: **`technical`**, **`bilingual_linguistic`** (if localized), **`editorial`**, and **`nursing_educational`**.
   - Content marked `contentCategory: 'clinical'` requires all four **plus `clinical`**, at least one `review.sourceReferences` ID, and localized `feedbackSpec.clinicalBoundary` on activities (`validateFeedback`).
   - **Rule:** Reconcile `review.version` (`v1.3.1` vs `v1.0.0`) cleanly before populating any approved record; **any wording edit after review invalidates the frozen hash and requires targeted re-review**.
2. **`filterActiveAcademyContent` Module vs Supplementary Publishing Trap (Critical Engineering Finding):**
   - In [`validation.ts:1846-1906`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts#L1846-L1906), `lesson-active-retrieval-v1-3` is `curriculumScope: 'supplementary'`, so promoting it (while keeping or superseding `lesson-active-retrieval` `v1.0.0` in `supplementaryLessonIds` and adding a dedicated `v1.3.1` `claimSourceMappings` entry + publishing `term-retrieval` if desired in `glossaryTermIds`) does **not** require publishing `module-understand-aes`.
   - **By contrast**, `lesson-aes-exposure-and-reporting` (`M1-L4`) and `lesson-prevention-system-safety` (`M5-L1`) are **`curriculumScope: 'core'`** lessons inside `module-understand-aes` and `module-prevent-aes`. While those parent modules remain `status: 'draft'` (blocked by `M1-L1/L2/L3` clinical mismatches and `M5-L2/L3` clinical review), `filterActiveAcademyContent` omits draft parent modules (`pack.modules.filter(m => m.status === 'published')`). Therefore, **Track A review completion of `M1-L4` and `M5-L1` makes them review-ready `approved` building blocks**, **NOT independently visible core learners' modules** until their parent modules clear Module-level clinical blockers or Product Owner authorizes an explicit supplementary/preview curriculum decision.
3. **Resolving `M1` Metadata Mismatches & `M2` Arabic Defect Before Track B Promotion:**
   - Before any `M1` core lesson (`M1-L1/L2/L3`) can advance beyond `under_clinical_review`, clinical reviewers must authorize switching `contentCategory` from `'educational'` -> `'clinical'` alongside authoring `feedbackSpec.clinicalBoundary` on `activity-aes-definition` and `activity-aes-fluids` (`findM1BoundaryMismatches`).
   - `lesson-immediate-response-boundary` (`M2-L1`) requires signed resolution of Card 7 (`M2-AR-SEMANTIC` `"هذه المتابعة"`).
4. **Native Android Verification Still Deferred:** Independent source-level editorial/clinical review does not clear `N6` `RNSVGPath` startup crash — native APK verification occurs at final programme stage.

---

### 6.5 Blank External Reviewer Response & Blocker Adjudication Template

> [!NOTE]
> All identity, credential, date, outcome, finding, and signature fields below are intentionally blank. Do **not** pre-fill or fabricate any reviewer identity or sign-off.

```markdown
# SANAD Academy — Independent Reviewer Response & Blocker Sign-Off Record

## A. Reviewer Metadata & Baseline Integrity
- Full Name (or Institutional Signatory): ______________________________________
- Professional Title / Specialty / CNOM or Academic ID: ________________________
- Institution / Service: _______________________________________________________
- Conflict-of-Interest Disclosure: _____________________________________________
- Review Role Domain (tick): [ ] Tunisian Clinical  [ ] FR/AR Bilingual  [ ] Nursing-Educational/Editorial  [ ] Evidence  [ ] Legal/Privacy
- Date Review Completed (YYYY-MM-DD): __________________________________________
- AE4 Dossier Version & Commit Verified: `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35`
- If Reviewing A40 v1.3.1, Verified Section-1 Baseline SHA-256 (`1F4E995B...`): _____________________

## B. Track A Entity Disposition Table
(Permitted outcomes ONLY: `accepted` | `accepted_with_changes` | `revise` | `blocked` | `out_of_scope`)

| Entity / Group Reviewed | Languages Checked | Proposed Outcome | Clinical Sensitivity Reclassification Needed? (Y/N) | Summary Rationale & Conditions |
|---|---|---|---|---|
| A40 v1.3.1 Chain (`5` items) | FR / EN / AR | | | |
| A33 M1-L4 Chain (`4` items) | FR / EN / AR | | | |
| A33 M5-L1 Chain (`4` items) | FR / EN / AR | | | |
| Track A Glossary (`term-housekeeping`, `term-prevention`, `term-retrieval`) | FR / EN / AR | | | |
| Bilingual Queue (`term-reporting`, `term-hand-hygiene`) | FR / EN / AR | | | |

## C. Itemized Findings & Replacement Wording
| # | Entity & Section/Option ID | Locale | Exact Source Text Quoted | Proposed Outcome | Rationale (Pedagogical / Linguistic / Clinical / Legal) | Exact Replacement Wording Proposed | Re-Review Required? (Y/N) |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |

## D. Blocker Decision Card Adjudication (Complete Only for Assigned Cards 1–10)
| Card ID | Sub-Decision ID(s) | Final Written Determination (Quote Approved Parameter / Wording) | Scope Constraint / Local Facility Caveat | Required Follow-Up Reviewer (if split) |
|---|---|---|---|---|
| | | | | |

## E. Reviewer Confirmation
- Overall Conclusion (in reviewer's own words): _________________________________
- Unresolved Reservations / Exclusions: ________________________________________
- Signature / Institutional Stamp / Traceable Reference: _______________________
- Date: ________________________________________________________________________
```

---

## 7. Source Provenance, Jurisdiction, Locator & Confidence Audit (`12` Live Sources)

Live inspection of [`modules.ts:5937-6197`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L5937-L6197) confirms **`12`** registered `sourceReferences` (`8` active, `4` unlinked reserve):

| # | `sourceId` | Provenance Class & Jurisdiction | Verification & Retrieval Status | Archived Local Artifact & SHA-256 | Usage Status & Confidence / Limitations |
|---|---|---|---|---|---|
| 1 | `source-who-handrub-poster-2009` | `international_official_guidance` (International) | `verified_primary_artifact` / `verified_metadata_online` (`2026-12-07`) | None on disk (`https://www.who.int/publications/m/item/how-to-handrub`) | `active_lesson_evidence` — Movements 2–7 only; does not set Tunisian policy, product, or duration. |
| 2 | `source-cdc-ppe-sequence` | `international_official_guidance` (US — `CS250672-E`) | `verified_primary_artifact` / `verified_metadata_online` (`undated_primary_artifact`) | None on disk (`https://www.cdc.gov/healthcare-associated-infections/media/pdfs/ppe-sequence-p.pdf`) | `active_lesson_evidence` — Donning & removal Example 1 only; excludes respirators & Tunisian facility SOPs. |
| 3 | `source-roediger-butler-2011` | `peer_reviewed_research` (International) | `verified_secondary_record` / `verified_metadata_online` (**`metadata_tension`**) | None on disk (`https://doi.org/10.1016/j.tics.2010.09.003`) | `active_lesson_evidence` — `primary_study` tag vs `verified_secondary_record`; supports learning strategy only, not clinical competence. |
| 4 | `source-guide-national-aes-2025` | `tunisian_official_guidance` (Tunisia — MSP/DSSB/PNLS) | `verified_primary_artifact` / `archived_local_artifact` (`2026-12-03`) | [`guide-national-aes-tunisie-2025.pdf`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf) (`0458291F...09F`) | `active_lesson_evidence` — Highest Tunisian AES clinical guide (28 pp., FR-only); internal contradictions require MD review (`C-1`, `CR-Q02`, `G-1`, `F-1`, `H-1`). |
| 5 | `source-who-post-exposure-prophylaxis-2024` | `international_official_guidance` (International, 2024-07-22) | `verified_primary_artifact` / `verified_metadata_online` (`2026-12-08`) | None on disk (`https://www.who.int/publications/i/item/9789240095137`) | `active_lesson_evidence` — General prompt-evaluation / first-aid framing only; does not authorize PEP regimens or schedules. |
| 6 | `source-dssb-arv-2022` | `tunisian_official_guidance` (Tunisia — DSSB/PNLS 2020/2022) | `verified_primary_artifact` / `archived_local_artifact` (`2026-12-03`) | [`dssb-pnls-arv-tunisie-2020-server-2022.pdf`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a8/dssb-pnls-arv-tunisie-2020-server-2022.pdf) (`1B073E65...C11`) | `active_lesson_evidence` — Ch. VI.2 `p. 35` fluid exclusions; predates 2025 Guide & diverges on unknown-source PEP (`DEC-FU-03`). |
| 7 | `source-tunisia-privacy-law-2004-63` | `tunisian_law` (Tunisia — INS-hosted FR copy) | `verified_primary_artifact` / `archived_local_artifact` (`2026-12-04`) | [`tunisia-organic-law-2004-63-ins-official-copy.pdf`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf) (`398B4B34...D77`) | `active_lesson_evidence` — Art. 23 confidentiality only; not verified as JORT facsimile; sets no minimization rule or AES route. |
| 8 | `source-baraketi-2026` | `peer_reviewed_research` (Tunisia — AJIC `PMID 42962767`) | `verified_secondary_record` / `reported_url_only` (**`unresolved_conflict`**) | None on disk (`https://pubmed.ncbi.nlm.nih.gov/42962767/`) | `active_lesson_evidence` — Canonical `doi` intentionally omitted; conflicts `2025.09.020` vs `2026.10.021`; abstract/bibliography only (`Card 10`). |
| 9 | `source-braiki-2019` | `peer_reviewed_research` (Tunisia — *Santé publique* 31(4):553–559) | `verified_secondary_record` / `verified_metadata_online` | None on disk (`https://doi.org/10.3917/spub.194.0553`) | **`unlinked_reserve`** — Full article not archived/inspected; excluded from active lesson claims. |
| 10 | `source-tlili-aouicha-2020` | `peer_reviewed_research` (Tunisia — *EMHJ* 26(11):1347–1354) | `verified_secondary_record` / `verified_metadata_online` | None on disk (`https://doi.org/10.26719/emhj.20.026`) | **`unlinked_reserve`** — Secondary bibliographic record only; does not establish AES procedure. |
| 11 | `source-tlili-aouicha-2022` | `peer_reviewed_research` (Tunisia — *J Patient Saf* 18(5):e872–e876) | `verified_secondary_record` / `verified_metadata_online` | None on disk (`https://doi.org/10.1097/PTS.0000000000000961`) | **`unlinked_reserve`** — Secondary ICU safety-culture context only; unlinked to active lessons. |
| 12 | `source-manuel-pci-tunisie-2022` *(Added in AE3)* | `tunisian_official_guidance` (Tunisia — MoH & OMS `dv28-03-2022`, 173 pp.) | `verified_primary_artifact` / `verified_metadata_online` | Not archived inside `docs/evidence/` (inspected full text via apex host in `Batch 02`: `52BE4A87...2D7`, `www.` fails DNS) | **`unlinked_reserve`** — Explicitly documents local CAT (`§2.2 p. 142`), `Tableau 24 p. 145` risks, `p. 136` HBV/HCV erratum, and obsolete `p. 146` AZT box (`Card 9`). |

---

## 8. Explicit Lifecycle & Publication Safeguards

Throughout AE4, every SANAD governance guardrail was preserved verbatim without bypass or relaxation:

1. **Zero Unauthorized Lifecycle Transitions:** `loadBundledAcademy()` continues to return only `lesson-active-retrieval` (`v1.0.0`); `A40 v1.3.1`, `M1-L4`, `M5-L1`, all `14` `clinical_sensitive` lessons, all `28` glossary terms, all `3` P16 animations, and all `3` P25 orphan hotspot activities stay excluded from learners.
2. **Zero Clinical Wording or Answer-Key Edits:** Neither clinical copy (`M1-L1/L2/L3`, `M2`, `M3`, `M4`, `M5-L2/L3`), Arabic defect strings (`M2-AR-SEMANTIC` in `modules.ts:1697`; `index.ts:L3131`, `L3251`, `L3816`), nor Help Glossary copy (`glossary.term1..14`) was touched.
3. **Zero Fabricated Reviewers or Claims:** No reviewer identity, qualification, endorsement, date, or clinical approval was manufactured; AE4 internal reconciliation passes are explicitly classified as preparation for human review, never external sign-off.
4. **Offline-First & PFE Scope Preservation:** No cloud dependency, CMS, participant identifier storage, XP, streaks, timers, or clinical decision engine was introduced; native Android build/device acceptance remains deferred to the end of the programme.

---

## 9. Verification Results & Cryptographic Preservation Evidence

### 9.1 Live Read-Only Verification Executed During AE4

1. **Readiness & Audit Suite Verification (Pre-Report Write, Zero Source Edits After AE3 Baseline):**
   - Command: `npx jest src/features/academy/__tests__/readiness-audit.test.ts --no-cache`
   - Outcome: **`PASS`** — `1 passed, 1 total` suite; **`6 passed, 6 total`** tests (`44.504 s`), confirming `0` pack validation issues, `0` readiness-register validation issues, exact `48` educational disposition distribution (`16 / 2 / 0 / 3 / 9 / 18`), `10` meta-glossary dispositions, `10` clinical blockers, `17` missing glossary stubs (`0` inserted), `7` planned core slots, M1/M2 mismatch/defect detection, `filterActiveAcademyContent` integrity, `12` sources (`4` reserve: `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022`, `source-manuel-pci-tunisie-2022`), and `Help Glossary` separation.
2. **AST Live Pack Integrity Verification (`src/features/academy/modules.ts`):** Verified exact array and property counts via TypeScript AST (`5` modules, `20` lessons, `20` objectives, `27` activities, `28` glossary terms, `3` animations, `12` sources, `16` claim mappings, `16` review packages).
3. **Frozen Baseline & Archived Evidence Cryptographic Verification (`2026-12-11`):**
   - `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`:
     - `BASELINE` delimited block SHA-256: `1F4E995B7AD58DC5556DAEE484920D539FA64B5E91E514005541F8EB0C00F8AA` (**Exact Match**)
     - `RUBRIC` delimited block SHA-256: `783ECD8CEA4C2EB5DCFB2D2D2CA96FBB35147B8C8101BD647A90C120801BCAD9` (**Exact Match**)
   - Local Evidence PDFs under `docs/evidence/sources/`:
     - `guide-national-aes-tunisie-2025.pdf`: `0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F` (**Exact Match**)
     - `dssb-pnls-arv-tunisie-2020-server-2022.pdf`: `1B073E6509F4B28BB2A58FD78B9CD5DECF75A3D1F4B6A1893319B66E1AA09C11` (**Exact Match**)
     - `tunisia-organic-law-2004-63-ins-official-copy.pdf`: `398B4B3499FF0449F86CF4A86EAC84421121E1701689C5D395557111EECA5D77` (**Exact Match**)
4. **Post-Write Git & SHA-256 Preservation Check:**
   - Command: `git status --porcelain -uall`, `git diff --check`, and Node SHA-256 reconciliation after writing this report: **100% byte-for-byte identity confirmed across all preserved application files and all 10 `android/.gradle/` files.**

### 9.2 Pre-AE4 vs Post-AE4 SHA-256 Preservation Table

| Preserved File | Pre-AE4 SHA-256 | Post-AE4 SHA-256 | Match? |
|---|---|---|---|
| `package.json` | `132420632F89D9CEFC0CE4FA73489AF7B7676DE79F3C97F41030BC480354FFD1` | `132420632F89D9CEFC0CE4FA73489AF7B7676DE79F3C97F41030BC480354FFD1` | Exact Match |
| `package-lock.json` | `D28E0653422A282D77518B5C9714F6AE3C5550B2B3B5C6AD87F93FE5F59C0C31` | `D28E0653422A282D77518B5C9714F6AE3C5550B2B3B5C6AD87F93FE5F59C0C31` | Exact Match |
| `src/core/database/AesGuardianDatabase.ts` | `5CD40F500D9107FAC11989C1A127F50D2954E51BCC6A3443C1A65BA11DAA1145` | `5CD40F500D9107FAC11989C1A127F50D2954E51BCC6A3443C1A65BA11DAA1145` | Exact Match |
| `src/features/aes-guardian/config/clinicalProtocolConfig.ts` | `A2C1B5D4FC45A31FE2809FCE0D196F342A186591AC1CABD009A2E16206B2482F` | `A2C1B5D4FC45A31FE2809FCE0D196F342A186591AC1CABD009A2E16206B2482F` | Exact Match |
| `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx` | `5FFF6CC9E7434A622380BEB7F3A9F7C01D19A07643B16E33AFA7F580A4ABD6F3` | `5FFF6CC9E7434A622380BEB7F3A9F7C01D19A07643B16E33AFA7F580A4ABD6F3` | Exact Match |
| `src/features/aes-guardian/screens/AccessScreen.tsx` | `A7B019036444456B3016123F9EAE03300782CCF346211CFD8CF2A12CCEBF89F0` | `A7B019036444456B3016123F9EAE03300782CCF346211CFD8CF2A12CCEBF89F0` | Exact Match |
| `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` | `8650A8BE4C3C307D56FE62DD3AC5AD23CC4D0EA586F864DFE2AE8247391FA76D` | `8650A8BE4C3C307D56FE62DD3AC5AD23CC4D0EA586F864DFE2AE8247391FA76D` | Exact Match |
| `src/features/academy/modules.ts` | `968ED11BFAFDC5D4ED12D35C4181E17838FD3A533A5C465D3488B0B442B4DCA6` | `968ED11BFAFDC5D4ED12D35C4181E17838FD3A533A5C465D3488B0B442B4DCA6` | Exact Match |
| `src/features/academy/readiness.ts` | `B0CCBC9A98E89664ED5237B9DDC435E1D9B154BC1618741D92BE038F0ACF76FA` | `B0CCBC9A98E89664ED5237B9DDC435E1D9B154BC1618741D92BE038F0ACF76FA` | Exact Match |
| `src/features/academy/validation.ts` | `573560C3732C449D285550D0342402C3C8BC9F4704BEDE03DD16DD49029FCD66` | `573560C3732C449D285550D0342402C3C8BC9F4704BEDE03DD16DD49029FCD66` | Exact Match |
| `android/.gradle/` (`10` tracked files) | All `10` tracked files captured (`checksums.lock`, `executionHistory.{bin,lock}`, `fileHashes.{bin,lock}`, `resourceHashesCache.bin`, `buildOutputCleanup.lock`, `outputFiles.bin`, `file-system.probe`, `noVersion/buildLogic.lock`) | Identical post-AE4 | Exact Match (`10/10`) |

---

## 10. Unresolved Product-Owner, Legal & Governance Decisions

1. **Retirement vs Archival Disposition (`18` `withdrawal_candidate` items):** Product Owner must confirm withdrawing archival `v1.1.0` & `v1.2.0` active-retrieval chains (once `v1.3.1` advances) and moving the `9` pure meta-UI glossary terms (`term-lesson`..`term-published`, excluding `term-retrieval`) to UI localization only.
2. **Core Module Release Boundary (`M1-L4` & `M5-L1`):** Decide whether reviewed non-clinical core lessons (`M1-L4`, `M5-L1`) wait for full parent module (`M1` / `M5`) clinical review, or if `v1.3.1` supplementary promotion should proceed first (`filterActiveAcademyContent`).
3. **A40 v1.3.1 Post-Freeze `glossaryTermIds` Delta:** Decide whether to retain `glossaryTermIds: ['term-retrieval']` on `lesson-active-retrieval-v1-3` (requiring simultaneous approval/publication of `term-retrieval` alongside `v1.3.1`) or cut an updated A40 package hash incorporating A5's glossary linkage.
4. **PFE Study Legal, Ethics & Accessibility Gates (`REQ-P0-06`, `REQ-P0-07`, `ADR-07`, `PFE-02`):** Outstanding CEI clearance, ISSI *note d'appui*, Hospital DG/DRS authorization, `SND-XXX` code-card retention rules, INPDP Scenario 2 confirmation, dormant `@supabase/supabase-js` & `@tanstack/react-query` gating (`REQ-P1-03`), `test-repo.js` quarantine (`REQ-P1-08`), and post-AE4 native Android `RNSVGPath` remediation & device testing.

---

## 11. Handoff to Next Authorized Action

- **Human External Review Handoff (No Code Batch Required Yet):**
  - Distribute **Workstream A (§4)** + `SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md` + the **Blank Response Template (§6.5)** to the independent **Nursing-Educational/Editorial** and **FR/AR Bilingual** reviewers (with lightweight clinical-boundary screen and Evidence/Legal Art. 23 check on `M1-L4`).
  - Distribute the **Ten Clinical/Evidence Blocker Decision Cards (§5)** by medical specialty and legal/evidence role using the Group 1–7 routing in `SANAD_WHOLE_APP_RESEARCH_BATCH_03` (§6.1).
- **Next Technical Implementation Batch (`A8 — Clinical Review Closure & Publication Governance`):**
  - Remains **gated** until signed external reviewer response records (and written Blocker Card resolutions) are placed on disk. No clinical wording, lifecycle promotion, `M1` recategorization, `M2-AR-SEMANTIC` mutation, or `v1.3.1` switch may occur before those external decisions are returned.
