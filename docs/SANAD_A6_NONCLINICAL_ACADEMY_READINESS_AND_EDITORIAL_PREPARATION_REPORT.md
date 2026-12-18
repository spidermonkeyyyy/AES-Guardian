# SANAD — A6: Non-Clinical Academy Readiness & Editorial Preparation Report

**Batch:** A6 (Non-Clinical Academy Readiness & Editorial Preparation)  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Execution Date:** 2026-12-11  
**Final Disposition:** **ACCEPTED (Source & Readiness Preparation Level)** — Complete live inventory, explicit non-clinical readiness dispositions across all `48` `contentCategory: 'educational'` items, full `10`-term educational-metadata disposition audit, independent FR/AR/editorial review preparation without fabricated reviewers, `10`-entry clinical blocked-items register, structural preparation for all `17` missing clinical glossary concepts (zero clinical definitions inserted), structural readiness records for all `7` unresolved core lesson slots, M1 clinical-boundary and M2 Arabic semantic investigations, read-only structural readiness audit module (`readiness.ts`), and passing verification suites (`107/107` Jest suites, `1,968/1,968` tests, `typecheck`, `eslint`, `git diff --check`) are complete. Zero content was clinically approved or published, and Android APK builds / native runtime validation remain deferred to the end of the SANAD programme.

---

## 1. Executive Summary and Disposition

Batch **A6** audited and structurally prepared SANAD Academy's non-clinical educational content, terminology, and governance boundaries on top of the completed **A0, A1, A2, A4, and A5** foundation so independent French, Arabic, educational/editorial, privacy/legal, and clinical reviewers can act on unambiguous evidence without conflating readiness preparation with approval or publication.

### Key Outcomes

1. **Exact Non-Clinical Separation (`48` Live `contentCategory: 'educational'` Items Classified):**
   - **`16` `ready_for_editorial_review`:** The frozen `A40` supplementary candidate chain (`lesson-active-retrieval-v1-3` v`1.3.1`, objective, and `3` activities = `5` items), the frozen `A33` M1-L4 factual reporting chain (`lesson-aes-exposure-and-reporting` v`1.0.0`, objective, and `2` activities = `4` items; explicitly flagging Tunisian Loi organique n° 2004-63 Article 23 legal/privacy verification), the frozen `A33` M5-L1 work-organization chain (`lesson-prevention-system-safety` v`1.0.0`, objective, and `2` activities = `4` items), plus `3` bilingual-aligned non-clinical glossary terms (`term-housekeeping`, `term-prevention`, `term-retrieval`).
   - **`2` `needs_bilingual_review`:** `term-reporting` (must confirm distinction between factual `Compte rendu / تقرير الواقعة` and statutory `Déclaration / التصريح` under `CR-Q07`) and `term-hand-hygiene` (WHO terminology scope + nursing-educational check alongside clinical animation links).
   - **`3` `needs_revision`:** Live published pilot `lesson-active-retrieval` (`v1.0.0`) + its `objective-active-retrieval` and `activity-active-retrieval` (2-option binary MCQ, no `initial_recall` prompt, secondary source `metadata_tension`; retained temporarily per A39 until `v1.3.1` finishes human review).
   - **`9` `blocked` (Misclassified M1 Clinical-Boundary Items):** `lesson-aes-definition`, `lesson-aes-routes-categories`, `lesson-aes-fluids-and-risk`, plus their `3` objectives and `3` activities (`9` items total) carry `contentCategory: 'educational'` in code while their `lessonReviewPackages` and `claimSourceMappings` are strictly `clinical_sensitive`. They are **explicitly blocked** pending Tunisian clinical review and `feedbackSpec.clinicalBoundary` authoring on `activity-aes-definition` and `activity-aes-fluids`.
   - **`18` `withdrawal_candidate`:** `9` superseded archival retrieval items (`lesson-active-retrieval-v1-1` [`4` items; FR `9 h / 17 h` vs AR `9 / 5` mismatch] and `lesson-active-retrieval-v1-2` [`5` items; 368-char FR paragraph]), plus `9` pure platform/UI meta-terms (`term-lesson`, `term-quiz`, `term-scenario`, `term-feedback`, `term-glossary`, `term-academy`, `term-module`, `term-alias`, `term-published`).
2. **All `10` `educational_meta` Glossary Terms Evaluated Without Deletion:** Recommend retaining **`term-retrieval`** (substantive cognitive-learning strategy backed by `source-roediger-butler-2011` and published/draft active-retrieval lessons, `0` UI key duplication) and flagging the remaining `9` meta-UI terms as `withdrawal_candidate` / `ui_only_localization` for Product Owner & editorial disposition. Zero terms were deleted or withdrawn automatically in A6.
3. **Clinical Governance, Missing Slots, and Defect Registers Verified Against Live Code:**
   - Documented `10` clinical/evidence blockers (`CR-Q07`, `C-1`, `CR-Q02`, `CR-21 / CR-Q08`, `G-1 / CR-10 & G-2`, `H-1`, `M2-AR-SEMANTIC`, `PEAU-SAINE-LESEE`, `TN-OCC-ROLE-TERMINOLOGY`, `BARAKETI-DOI-CONFLICT`).
   - Structurally inventoried all `17` missing clinical glossary concepts (`PEP/TPE`, `ARV`, `VIH`, `VHB`, `Vaccination contre l'hépatite B`, `Anticorps anti-HBs`, `VHC`, `Médecin du travail`, `Médecin référent`, `Peau saine`, `Peau lésée`, `Rinçage oculaire ou muqueux`, `Antiseptique`, `CMI`, `Sérum physiologique`, `Confidentialité`, `Loi 2004-63`) with zero clinical definitions authored and zero additions to `BUNDLED_ACADEMY_CONTENT.glossaryTerms`.
   - Built readiness records for all `7` unresolved core slots (`M2-03`, `M3-02/03/04`, `M4-02/03/04`) matching `plannedLessonIds` `1:1`.
   - Re-confirmed M1 `contentCategory`/`clinicalSensitivity` validator constraint (`validateFeedback` blocks naive clinical reclassification) and M2 `هذه المتابعة` Arabic defect in `lesson-immediate-response-boundary-explanation`.
4. **Executable Structural Verification (`readiness.ts` & `readiness-audit.test.ts`):** Added a read-only audit and register validation module ([readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts), `1,843` lines) exported through [index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/index.ts) without mutating frozen `modules.ts` copy, clinical statuses, or Help Glossary strings.

---

## 2. Documents Consulted and Unavailable Materials

### Consulted Repository Documents and Source Files

- [SKILL.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/.agents/skills/sanad-prompt-standard/SKILL.md) (SANAD Master Prompt Engineering Standard)
- [SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md)
- [SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md)
- [SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md)
- [SANAD_A4_ACADEMY_SOURCE_REGISTRY_METADATA_SCHEMA_RECONCILIATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A4_ACADEMY_SOURCE_REGISTRY_METADATA_SCHEMA_RECONCILIATION_REPORT.md)
- [SANAD_A5_ACADEMY_GLOSSARY_BILINGUAL_TERMINOLOGY_STANDARDIZATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A5_ACADEMY_GLOSSARY_BILINGUAL_TERMINOLOGY_STANDARDIZATION_REPORT.md)
- Master Research & Decision Registers:
  - [SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md)
  - [SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md)
  - [SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md)
  - [SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md)
  - [SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md)
  - [SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md)
- [SANAD_Academy_Complete_Learning_Engine_Compendium.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md)
- Academy batch records consulted: `A5`, `A6`, `A7`, `A8`, `A19`, `A24`, `A29`, `A30`, `A31`, `A32`, `A33`, `A34`, `A39`, `A40`
- Live source files inspected: [types.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts), [validation.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts), [modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts), [activities.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities.ts), [glossary.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/glossary.ts), [loader.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/loader.ts), [usePublishedAcademy.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/usePublishedAcademy.ts), [index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/index.ts), [preview.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/preview.ts), [AcademyGlossaryScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyGlossaryScreen.tsx), [AcademyModuleScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyModuleScreen.tsx), [AcademyFavoritesEntryScreens.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyFavoritesEntryScreens.tsx), [AcademyLandingScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AcademyLandingScreen.tsx), [HelpGlossaryScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/HelpGlossaryScreen.tsx), [src/localization/index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts), [academy-access.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/navigation/academy-access.ts), [academy-content.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/academy-content.test.ts), and [glossary-foundation.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/glossary-foundation.test.ts).

### Unavailable Materials (Not Reconstructed or Inferred)

- **Research Programme I (`programme-i`):** Remains absent from `docs/`, consistent with A0–A5. No contents were invented or reconstructed.
- **Completed Independent Human Review Records:** No external French editorial, Arabic medical-linguistic, nursing-educational, legal/privacy, or Tunisian clinical reviewer has supplied a signed, dated adjudication record for the A33 or A40 baseline packages.
- **Unarchived Primary Source Artifacts & Statutes:** Full-text PDFs for journal articles (`source-roediger-butler-2011`, `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022`, `source-baraketi-2026`), Official Gazette (JORT) statutory copy for Law 2004-63 / CNAM 48 h declaration circulars, and PubMed/Crossref primary resolution for `source-baraketi-2026` remain external to the repository.

---

## 3. Repository Baseline and Final Status

Verified via `git status --porcelain=v1 -uall`, `git rev-parse`, and `git diff --numstat` on branch `migration/aes-guardian` at `HEAD` `6613859de9978f0de6ad048cfd758fcd26a70a35`:

| Metric | Pre-A6 Baseline (Post-A5) | Post-A6 Code/Test State | Final State (Including This Report) | Delta Explained |
| --- | --- | --- | --- | --- |
| Active Branch | `migration/aes-guardian` | `migration/aes-guardian` | `migration/aes-guardian` | Unchanged |
| `HEAD` Commit | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859de9978f0de6ad048cfd758fcd26a70a35` | Unchanged (`0` git mutations) |
| Total Porcelain Entries | `1,019` | `1,021` | `1,022` | `+2` code/test (`readiness.ts`, `readiness-audit.test.ts`) + `+1` A6 report (`??`) |
| Staged Entries | `0` | `0` | `0` | Zero staged changes |
| Unstaged Tracked Modified (` M`) | `154` | `154` | `154` | Only `src/features/academy/index.ts` (already ` M` pre-A6: `9` ins -> `10` ins, `+1/-0`) touched |
| Unstaged Tracked Deleted (` D`) | `1` | `1` | `1` | Pre-existing `sanad-welcome-illustration.png` deletion preserved |
| Untracked (`??`) | `864` | `866` | `867` | `+3` A6-created files total (`readiness.ts`, `readiness-audit.test.ts`, this report) |
| Tracked `android/.gradle/` Cache Files | `10` | `10` | `10` | Exact `10` `.gradle/` files preserved untouched (` M android/app/build.gradle` is separate pre-existing entry) |

---

## 4. Live Academy Baseline Inventory

Inspected directly from `BUNDLED_ACADEMY_CONTENT` in [modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) via live TS execution and `getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT)`:

| Inventory Collection | Live Total | Lifecycle Breakdown (`draft` / `under_clinical_review` / `approved` / `published` / `withdrawn`) | Category / Scope Breakdown & Verified Notes |
| --- | --- | --- | --- |
| `modules` | `5` | `5 / 0 / 0 / 0 / 0` | `0` published; `contentCategory` omitted (`undefined`) at module level; M2 (`1` slot), M3 (`3` slots), M4 (`3` slots) hold `7` `plannedLessonIds` |
| `lessons` (authored) | `20` | `9 / 10 / 0 / 1 / 0` | `12` core + `8` supplementary (`5` in `supplementaryLessonIds`: `v1.0.0` + `4` clinical; `3` archival `v1-1/2/3` omitted from `supplementaryLessonIds`); `9` tagged `educational`, `11` tagged `clinical` |
| Missing Core Slots (`plannedLessonIds`) | `7` | N/A (absent from `lessons`) | `module-react-immediately-lesson-03`, `module-consult-promptly-lesson-02/03/04`, `module-understand-followup-lesson-02/03/04` |
| `objectives` | `20` | `9 / 10 / 0 / 1 / 0` | `9` tagged `educational`, `11` tagged `clinical`; sole published: `objective-active-retrieval` |
| `activities` | `27` | `16 / 10 / 0 / 1 / 0` | By type: `14` `mcq`, `4` `true_false`, `3` `scenario_branch`, `3` `image_hotspot` (orphaned P25), `1` `multi_select`, `1` `ordering`, `1` `constructed_recall`, `0` `matching`; `16` tagged `educational`, `11` `clinical`; sole published: `activity-active-retrieval` |
| `glossaryTerms` | `28` | `14 / 14 / 0 / 0 / 0` | `14` `clinical` (`clinical_sensitive`) + `14` `educational` (`non_clinical`); **live-vs-A5-report reconciliation:** `terminologyReview.equivalenceStatus` counts in live `modules.ts` are **`12` `aligned`, `13` `needs_expert_review`, `3` `disputed_regional_variant`** (only `term-standard-precautions`, `term-consultation`, `term-declaration` carry `disputed_regional_variant`, whereas A5 report §5 table listed `4` due to `term-ppe` actually storing `needs_expert_review` in code). Domains: `9` `exposure_clinical`, `7` `prevention_ipc`, `2` `occupational_reporting`, `10` `educational_meta`. `0` visual assets (`P23`). |
| `educationalAnimations` | `3` | `0 / 3 / 0 / 0 / 0` | `21` total scenes (`6 + 5 + 10`), all `clinical`, all `pending` |
| `sourceReferences` | `11` | N/A (`validateAcademyContent` `0` issues) | `8` `active_lesson_evidence`, `3` `unlinked_reserve` (`braiki-2019`, `tlili-2020`, `tlili-2022`); `1` `unresolved_conflict` (`source-baraketi-2026`); `1` `metadata_tension` (`roediger-butler-2011`); `1` `undated_primary_artifact` (`cdc-ppe-sequence`); `3` SHA-256 archived local PDFs |
| `claimSourceMappings` | `16` | N/A | `2` `non_clinical` (`claim-aes-factual-reporting`, `claim-system-level-prevention`), `14` `clinical_sensitive`; `15` `verified`, `1` `secondary_record` |
| `lessonReviewPackages` | `16` | N/A | `2` `non_clinical` (`M1-L4`, `M5-L1`), `14` `clinical_sensitive` (`12` core + `4` clinical supplementary); the `4` active-retrieval lessons intentionally use inline `lesson.review` + A40 Markdown package |
| Published-only learner output | `1` lesson / `0` modules / `0` glossary / `0` animations | `loadBundledAcademy()` | Exposes `lesson-active-retrieval` (`v1.0.0`) only across `fr`/`en`/`ar` |

---

## 5. Non-Clinical Content Readiness Matrix (`48` Live `contentCategory: 'educational'` Entities)

All `48` entities in `BUNDLED_ACADEMY_CONTENT` tagged `contentCategory: 'educational'` (`9` lessons, `9` objectives, `16` activities, `14` glossary terms) were evaluated individually across all `12` required A6 §4 dimensions inside `NON_CLINICAL_CONTENT_READINESS_REGISTER` in [readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L198-L901). Wait: parent `modules` (`5`) do not declare `contentCategory` (`undefined`) and are excluded from individual publication (`blocked` at module level because `M1–M5` all contain clinical-sensitive or unauthored core lessons).

### Summary Counts by Readiness Disposition

| Readiness Disposition | Lessons | Objectives | Activities | Educational Glossary Terms | Total | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `ready_for_editorial_review` | `3` (`v1-3`, `M1-L4`, `M5-L1`) | `3` | `7` | `3` (`housekeeping`, `prevention`, `retrieval`) | **`16`** | Prepared packages awaiting independent human review (`0` clinical approval implied) |
| `needs_bilingual_review` | `0` | `0` | `0` | `2` (`term-reporting`, `term-hand-hygiene`) | **`2`** | Open `needs_expert_review` linguistic/WHO/statutory boundary checks |
| `needs_source_verification` | `0` | `0` | `0` | `0` | **`0`** | Source caveats (`Article 23` INS copy, `roediger-butler-2011` `metadata_tension`) recorded on `ready_for_editorial_review` review rubrics |
| `needs_revision` | `1` (`v1-0` published pilot) | `1` | `1` | `0` | **`3`** | Active temporary pilot slated for replacement by `v1.3.1` |
| `blocked` | `3` (`M1-L1`, `M1-L2`, `M1-L3`) | `3` | `3` | `0` | **`9`** | Clinical-sensitive content mis-tagged `educational`; blocked pending clinical review & `clinicalBoundary` authoring |
| `withdrawal_candidate` | `2` (`v1-1`, `v1-2`) | `2` | `5` | `9` (pure meta-UI glossary) | **`18`** | Superseded active-retrieval lineages + pure platform-UI metadata glossary entries |
| **Total `educational`-tagged** | **`9`** | **`9`** | **`16`** | **`14`** | **`48`** | **`100%` covered (`0` missing, `0` extra)** |

### Complete Itemized Readiness Matrix

| Content ID | Kind | Status | Ver | Locales | Sources | Educational Purpose | Editorial Clarity & FR/AR Equivalence | Ambiguity / Unsupported Risk | Required Reviewers | Disposition | Remaining Blockers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `lesson-active-retrieval-v1-3` | `lesson` | `draft` | `1.3.1` | `fr,en,ar` | `roediger-butler-2011` | Attempt-then-verify retrieval strategy | 8-step A40 flow; FR worked-example is `360` chars (`>350`); FR/EN/AR complete | `roediger-butler-2011` `metadata_tension` (no local PDF); no retention/mastery promise | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A40 independent review (`v1.3.1` SHA-256 frozen baseline) |
| `objective-active-retrieval-v1-3` | `learning_objective` | `draft` | `1.3.1` | `fr,en,ar` | `roediger-butler-2011` | Apply-level retrieval objective | Links discrimination MCQ only; practice stays ungraded (`A29`/`A40`); FR/EN/AR | Same as `lesson-active-retrieval-v1-3` | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A40 independent review |
| `activity-active-retrieval-discrimination-v1-3` | `activity` (`mcq`) | `draft` | `1.3.1` | `fr,en,ar` | `roediger-butler-2011` | 3-option retrieval vs rereading check | Option feedback complete; FR/EN/AR aligned | None | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A40 independent review |
| `activity-active-retrieval-application-v1-3` | `activity` (`scenario_branch`) | `draft` | `1.3.1` | `fr,en,ar` | `roediger-butler-2011` | Ungraded scenario applying strategy | Fictional community garden case; FR/EN/AR | Non-clinical application scenario only | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A40 independent review |
| `activity-active-retrieval-constructed-recall-v1-3` | `activity` (`constructed_recall`) | `draft` | `1.3.1` | `fr,en,ar` | `roediger-butler-2011` | Private unaided generation prompt | Preserves unrecorded ephemeral input + model reveal | None | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A40 independent review |
| `lesson-aes-exposure-and-reporting` | `lesson` (`M1-L4`) | `draft` | `1.0.0` | `fr,en,ar` | `tunisia-privacy-law-2004-63`, `guide-national-aes-2025` | Factual event description vs inference/declaration | 6 short mobile sections (`207–297` FR, `158–190` AR); FR/EN/AR complete | Art. 23 Loi 2004-63 INS copy (not JORT); explicitly avoids minimization/circuit claims; `braiki-2019` reserve unlinked | `editorial`, `bilingual_fr_ar`, `educational_design`, `legal_privacy` | `ready_for_editorial_review` | Signed A33 review + Art. 23 legal check + M1 module clinical gate |
| `objective-aes-factual-reporting` | `learning_objective` | `draft` | `1.0.0` | `fr,en,ar` | `tunisia-privacy-law-2004-63`, `guide-national-aes-2025` | Apply-level M1-L4 objective | Aligned to 2 MCQs; FR/EN/AR | Tied to Art. 23 check | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A33 independent review |
| `activity-aes-factual-reporting` | `activity` (`mcq`) | `draft` | `1.0.0` | `fr,en,ar` | `tunisia-privacy-law-2004-63`, `guide-national-aes-2025` | Selects observed facts only | 4 options + `feedbackSpec`; FR/EN/AR | None | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A33 independent review |
| `activity-aes-reporting-filing-boundary` | `activity` (`mcq`) | `draft` | `1.0.0` | `fr,en,ar` | `tunisia-privacy-law-2004-63`, `guide-national-aes-2025` | Distinguishes note from statutory claim | 4 options + `feedbackSpec`; FR/EN/AR | Art. 23 scope check | `editorial`, `bilingual_fr_ar`, `legal_privacy` | `ready_for_editorial_review` | Signed A33 independent + privacy review |
| `lesson-prevention-system-safety` | `lesson` (`M5-L1`) | `draft` | `1.0.0` | `fr,en,ar` | `guide-national-aes-2025` | Work organization & cross-role collaboration (`pp. 21–22`) | Short sections (`112–330` FR, `65–218` AR); A31 removed unsupported non-punitive wording | Secondary studies (`braiki-2019`, `tlili-2020`, `tlili-2022`) reserve-unlinked; no local causation inferred | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A33 review + M5 module clinical gate (`M5-L2/L3`) |
| `objective-system-level-prevention` | `learning_objective` | `draft` | `1.0.0` | `fr,en,ar` | `guide-national-aes-2025` | Apply-level M5-L1 objective | Aligned to 2 MCQs; FR/EN/AR | None | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A33 independent review |
| `activity-prevention-system-safety` | `activity` (`mcq`) | `draft` | `1.0.0` | `fr,en,ar` | `guide-national-aes-2025` | Recalls 2 Guide 2025 prevention cues | 4 options + `feedbackSpec`; FR/EN/AR | None | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A33 independent review |
| `activity-prevention-system-safety-application` | `activity` (`mcq`) | `draft` | `1.0.0` | `fr,en,ar` | `guide-national-aes-2025` | Bounded reading of fictional event note | 4 options + `feedbackSpec`; FR/EN/AR | None | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Signed A33 independent review |
| `term-housekeeping` | `glossary_term` | `draft` (`non_clinical`) | `A5` | `fr,en,ar` | None (general concept) | Care-space organization definition | Concise; A5 `aligned` | Unsourced general term | `editorial`, `bilingual_fr_ar` | `ready_for_editorial_review` | Independent editorial/bilingual sign-off |
| `term-prevention` | `glossary_term` | `draft` (`non_clinical`) | `A5` | `fr,en,ar` | None (general concept) | Risk-reduction prevention definition | Concise; A5 `aligned` | Unsourced general term | `editorial`, `bilingual_fr_ar` | `ready_for_editorial_review` | Independent editorial/bilingual sign-off |
| `term-retrieval` | `glossary_term` | `draft` (`non_clinical`) | `A5` | `fr,en,ar` | `roediger-butler-2011` | Active knowledge retrieval definition | Concise; A5 `aligned` | Linked to `v1-0`..`v1-3`; retains `roediger-butler-2011` `metadata_tension` | `editorial`, `bilingual_fr_ar`, `educational_design` | `ready_for_editorial_review` | Independent editorial/bilingual pass (retain per §6) |
| `term-reporting` | `glossary_term` | `draft` (`non_clinical`) | `A5` | `fr,en,ar` | None (general concept) | Descriptive `Compte rendu` distinct from `Déclaration` | Clear separation in FR/AR | Tagged `needs_expert_review` vs statutory `CR-Q07` | `bilingual_fr_ar`, `editorial` | `needs_bilingual_review` | Bilingual confirmation of `تقرير الواقعة` vs `التصريح` |
| `term-hand-hygiene` | `glossary_term` | `draft` (`non_clinical`) | `A5` | `fr,en,ar` | `guide-national-aes-2025`, `who-handrub-poster-2009` | General hand hygiene definition | Product-neutral FR/EN/AR | Tagged `needs_expert_review`; cross-links clinical lessons (`M5-L2`, `P16`) | `bilingual_fr_ar`, `nursing_educational`, `editorial` | `needs_bilingual_review` | Nursing-educational WHO scope & FR/AR alignment |
| `lesson-active-retrieval` | `lesson` | `published` | `1.0.0` | `fr,en,ar` | `roediger-butler-2011` | Temporary sole learner-visible pilot | Short (`102–164` FR), lacks recall prompt & glossary links; FR/EN/AR | Legacy 2-option pilot; `metadata_tension` | `editorial`, `bilingual_fr_ar`, `educational_design` | `needs_revision` | Keep live temporarily until `v1.3.1` approved to supersede (`A39`) |
| `objective-active-retrieval` | `learning_objective` | `published` | `1.0.0` | `fr,en,ar` | `roediger-butler-2011` | Legacy pilot objective | Paired with 2-option MCQ | Replaced by `objective-active-retrieval-v1-3` once reviewed | `editorial`, `bilingual_fr_ar`, `educational_design` | `needs_revision` | Pending `v1.3.1` transition |
| `activity-active-retrieval` | `activity` (`mcq`) | `published` | `1.0.0` | `fr,en,ar` | `roediger-butler-2011` | Legacy 2-option MCQ | Binary format; lacks `feedbackSpec` | Replaced by `v1.3.1` activities once reviewed | `editorial`, `bilingual_fr_ar`, `educational_design` | `needs_revision` | Pending `v1.3.1` transition |
| `lesson-active-retrieval-v1-1` (+ `objective-active-retrieval-v1-1` + `2` MCQs = `4` items) | `lesson`, `learning_objective`, `activity` | `draft` | `1.1.0` | `fr,en,ar` | `roediger-butler-2011` | Superseded archival v1.1.0 retrieval draft | Worked example mixes FR `9 h / 17 h` (24h) vs AR `9 / 5` (12h) | Obsolete lineage superseded by `v1.2.0` and `v1.3.1` | `editorial` | `withdrawal_candidate` | PO confirmation to retire archival lineage after `v1.3.1` review |
| `lesson-active-retrieval-v1-2` (+ `objective-active-retrieval-v1-2` + `3` activities = `5` items) | `lesson`, `learning_objective`, `activity` | `draft` | `1.2.0` | `fr,en,ar` | `roediger-butler-2011` | Superseded A26 model retrieval draft | Principle FR `368` chars (`>350`); uses ordering activity | Obsolete lineage superseded by frozen `A40` `v1.3.1` | `editorial` | `withdrawal_candidate` | PO confirmation to retire archival lineage after `v1.3.1` review |
| `lesson-aes-definition`, `objective-aes-definition`, `activity-aes-definition` (`3` items) | `lesson`, `learning_objective`, `activity` | `under_clinical_review` | `1.0.0` | `fr,en,ar` | `guide-national-aes-2025`, `dssb-arv-2022` | Defines AES vs infection/disease | `contentCategory: 'educational'` mismatches `clinical_sensitive` package; MCQ missing `feedbackSpec` | Clinical terms (`brèche cutanée`, `peau lésée`); switching to `'clinical'` fails `validateFeedback` | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` | `blocked` | Tunisian clinical review + author `feedbackSpec.clinicalBoundary` |
| `lesson-aes-routes-categories`, `objective-aes-routes`, `activity-aes-routes` (`3` items) | `lesson`, `learning_objective`, `activity` | `under_clinical_review` | `1.0.0` | `fr,en,ar` | `guide-national-aes-2025`, `dssb-arv-2022` | Percutaneous, mucosal, damaged vs intact skin routes | `contentCategory: 'educational'` mismatches `clinical_sensitive` package (activity already has `clinicalBoundary`) | Micro-lesion / self-triage clinical boundary; AR `التعرض عبر الجلد` vs `جلد متضرر` | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` | `blocked` | Tunisian clinical review + aligned clinical recategorization |
| `lesson-aes-fluids-and-risk`, `objective-aes-fluids`, `activity-aes-fluids` (`3` items) | `lesson`, `learning_objective`, `activity` | `under_clinical_review` | `1.0.0` | `fr,en,ar` | `guide-national-aes-2025`, `dssb-arv-2022` | Biological fluids vs non-hematic fluids lacking visible blood | `contentCategory: 'educational'` mismatches `clinical_sensitive` package; MCQ missing `feedbackSpec` | Claim `claim-aes-fluids-risk` is `secondary_record` | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` | `blocked` | Tunisian clinical review + author `feedbackSpec.clinicalBoundary` |
| `term-lesson`, `term-quiz`, `term-scenario`, `term-feedback`, `term-glossary`, `term-academy`, `term-module`, `term-alias`, `term-published` (`9` items) | `glossary_term` | `draft` (`non_clinical`) | `A5` | `fr,en,ar` | None | Platform / UI / workflow meta-vocabulary | Linguistically `aligned` in A5; overlaps UI strings except `term-quiz` | Explains UI/workflow mechanics rather than AES health learning | `editorial` | `withdrawal_candidate` | Product owner / editorial sign-off (see Section 6) |

---

## 6. Ten Educational Metadata Term Dispositions (`term-lesson`..`term-published`)

Audited against healthcare-professional utility, actual UI strings in [src/localization/index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts), definition clarity, and FR/AR consistency without removing or modifying any bundled glossary entry:

| Term ID | FR / AR Term | Belongs in Health Glossary? | Platform / UI Label? | Learner Value | Live UI Localization Overlap | Definition Clarity & FR/AR Consistency | Recommended Option & Readiness Disposition | Rationale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `term-retrieval` | `Rappel de connaissances` / `استدعاء المعرفة` | **Yes** (pedagogical concept) | No | **High** | `0` duplicate keys (`retrieval` absent from UI strings) | Clear, cites `source-roediger-butler-2011`; links to `v1-0..v1-3` | **`retain`** (`ready_for_editorial_review`) | Substantive cognitive-learning strategy directly taught by the published lesson; not UI chrome |
| `term-lesson` | `Leçon` / `الدرس` | No | Yes | Low | `13` `lesson` keys (`academy.lesson.*`) | Clear; `aligned` | `withdrawal_candidate` | App structural navigation label already clear from UI context |
| `term-quiz` | `Quiz` / `اختبار قصير` | No | Yes | Low | `0` `quiz` keys (SANAD UI uses `Activité`) | Non-punitive A5 wording; `aligned`, yet introduces `"Quiz"` jargon not used in SANAD UI | `withdrawal_candidate` | Unnecessary assessment label misaligned with non-punitive SANAD `"Activité"` naming |
| `term-scenario` | `Scénario pédagogique` / `سيناريو تعليمي` | No | Yes (instructional format) | Moderate | `10` keys (`academy.scenario.*`, `academy.mission.scenario.*`) | Clear; A5 fixed `منهج تعليمي` -> `مسار تعليمي` | `ui_only_localization` / `withdrawal_candidate` | Scenario guidance belongs inside `academy.scenario.instructions` rather than a health glossary |
| `term-feedback` | `Rétroaction` / `التغذية الراجعة` | No | Yes | Low | `7` `academy.feedback.*` keys (UI uses `Pourquoi` / `À retenir`) | Clear; `aligned`, explains UX feedback | `withdrawal_candidate` | UI interaction concept already surfaced with clearer headings (`Explication`, `À retenir`) |
| `term-glossary` | `Glossaire` / `المسرد` | No | Yes | Low | `85` keys (`academy.glossary.*`, `helpGlossary.*`) | Clear; disambiguated from `HelpGlossary` in A2/A5 | `ui_only_localization` / `withdrawal_candidate` | Navigation header/subtitle (`A2`) makes a standalone self-referential glossary entry redundant |
| `term-academy` | `Académie` / `الأكاديمية` | No | Yes | Low | `236` keys (`academy.*`, `nurse.education.academyTitle`) | Clear; A5 bidi-isolated alias `أكاديمية ⁦SANAD⁩` | `ui_only_localization` / `withdrawal_candidate` | Feature area introduction belongs in onboarding/landing copy, not domain terminology |
| `term-module` | `Module` / `الوحدة` | No | Yes | Low | `37` keys (`academy.module.*`, `workspace.module.*`) | Clear; `aligned` | `withdrawal_candidate` | Curriculum container label self-evident in catalog headings |
| `term-alias` | `Alias` / `الاسم البديل` | No | Yes | Low | `1` key (`academy.glossary.aliases`) | Clear; `aligned`, describes search internals | `withdrawal_candidate` | Technical search-indexing concept confusing for learners (`Autres termes` is clearer inline) |
| `term-published` | `Contenu publié` / `محتوى منشور` | No | Yes (workflow state) | Low | `2` keys (`academy.module.published`, `noPublishedContent`) | Exposes internal governance phrasing (`cycle de publication prévu`) | `withdrawal_candidate` | Internal publication-pipeline jargon unhelpful in healthcare glossary |

---

## 7. Independent Editorial and Bilingual Review Preparation

Independent human review remains **uncompleted (`0` human sign-off records on disk)**; automated checks and A6 readiness preparation do not constitute human review.

### Review Domain Separation & Current Frozen Packages

| Target Package / Cohort | Frozen Baseline Artifact | Required Review Domains | Specific Review Focus & Caveats |
| --- | --- | --- | --- |
| `lesson-active-retrieval-v1-3` (`v1.3.1`, `+` objective + `3` activities) | [SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md) | 1. French editorial<br>2. Arabic linguistic<br>3. Educational design | Evaluate reading burden of `worked-example` (`360` FR chars, slightly above `350`-char mobile target), non-punitive feedback neutrality, `constructed_recall` unaided prompt quality, and `source-roediger-butler-2011` `metadata_tension` / ungraded activity boundary (`A29`/`A40`) |
| `lesson-aes-exposure-and-reporting` (`M1-L4` v`1.0.0`, `+` objective + `2` activities) | [SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md) (`Baseline 283890CF...`) | 1. French editorial<br>2. Arabic linguistic<br>3. Educational design<br>4. **Tunisian Legal / Privacy** | Verify separation of observable facts vs unverified causal/administrative claims, confirm Loi organique n° 2004-63 Article 23 confidentiality boundary (`INS` archived copy vs JORT statutory text), and validate unlinked status of `source-braiki-2019` |
| `lesson-prevention-system-safety` (`M5-L1` v`1.0.0`, `+` objective + `2` activities) | [SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md) | 1. French editorial<br>2. Arabic linguistic<br>3. Educational design | Confirm `collaboration entre métiers`, `circonstances`, and `récidive` fidelity to Guide 2025 `pp. 21–22 §8.4` (`A31` already removed unsupported non-punitive wording); keep `braiki-2019`, `tlili-2020`, `tlili-2022` unlinked |
| Non-clinical Glossary (`5` domain/learning entries: `housekeeping`, `prevention`, `retrieval`, `reporting`, `hand-hygiene`) | [modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) (post-A5) | 1. French editorial<br>2. Arabic medical-linguistic<br>3. Nursing-educational (`hand-hygiene`) | Confirm `term-reporting` (`تقرير الواقعة`) vs `CR-Q07` `term-declaration` (`التصريح`/`البلاغ`), confirm `term-hand-hygiene` WHO terminology alignment without implicating unapproved products, and review `10`-term `educational_meta` PO disposition recommendation |

All reviewer fields (identity, qualification, signature, date, verdict) in both A33 and A40 response templates remain blank for independent human completion.

---

## 8. Clinical Blocked-Items Register

Carried forward from A0, A4, A5, and [SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md) inside `CLINICAL_BLOCKED_ITEMS_REGISTER`:

| Blocker ID | Affected Content & Terminology IDs | Unresolved Question | External Authority Justification & Expertise | Sources & Lifecycle Status | Safe Pre-Resolution Work | Prohibited Work |
| --- | --- | --- | --- | --- | --- | --- |
| `CR-Q07` | `lesson-professional-consultation-boundary`, `M1-L4`, `M5-L2`; `term-declaration`, `term-standard-precautions`, `term-consultation`, `term-ppe` | Statutory AR reconciliation: `التصريح` vs `البلاغ/الإبلاغ`; `الاحتياطات القياسية` vs `المعيارية`; `طبيب الشغل` vs `العمل`; `الحماية` vs `الوقاية` | Official Tunisian labor/health statutory terminology; `tunisian_clinical`, `bilingual_fr_ar` | `guide-national-aes-2025`; `draft` / `under_clinical_review` | Retain canonicals + A5 search aliases; keep `HelpGlossary` untouched | No unilateral `glossary.term1..14` overwrite |
| `C-1` | `module-react-immediately-lesson-02`, `M2-03`, `lesson-immediate-exposure-response`; `term-first-aid` | Approved antiseptic class/agent, concentration, and washing/application sequence | Guide 2025 `p. 13 §7.1` names antiseptics generically without agent/duration; `tunisian_clinical`, `nursing_educational` | `guide-national-aes-2025`; `draft` / `under_clinical_review` | Keep protocol-neutral bounded wording | No naming specific antiseptics, concentrations, or soak times |
| `CR-Q02` | `M2-03`, `lesson-immediate-exposure-response`, `activity-p25-exposure-wash`; `term-first-aid`, `term-mucocutaneous` | Ocular & mucosal rinse duration conflict (`5` vs `5–10` vs `10–15` min) | Clinically consequential first-aid duration; `tunisian_clinical`, `nursing_educational` | `guide-national-aes-2025`, `who-pep-2024`; `under_clinical_review` | Keep `M2-03` planned; duration-free wording | No authoring `M2-03` or numeric rinse times |
| `CR-21 / CR-Q08` | `lesson-prevention-sharps-workspace`, `activity-prevention-sharps-workspace`; `term-recap`, `term-sharps-container` | Whether Guide 2025 `p. 22` no-recapping permits any clinical scoop exception | Clinical IPC policy outside software scope; `tunisian_clinical`, `nursing_educational` | `guide-national-aes-2025`; `draft` | Keep `M5-L3` frozen per A33 | No local disposal routes, fill-lines, or exceptions |
| `G-1 / CR-10 & G-2` | `M4-L1`, `M4-02`, `M4-03`, `M4-04`; `term-medical-follow-up`, `term-serology` | Conflicting serology schedules (`M1/M3/M4` vs `S6/S12/M6`) and HBV vaccination / anti-HBs follow-up parameters | Contradictory clinical protocols; `tunisian_clinical`, `bilingual_fr_ar` | `guide-2025`, `dssb-arv-2022`, `who-pep-2024`, `baraketi-2026`; `under_clinical_review` | Keep `M4-L1` schedule-free; keep `M4-02/03/04` planned | No follow-up timetables or automated calendar logic |
| `H-1` | `M3-L1`, `M3-02`, `M3-03`, `M3-04`; `term-consultation`, `term-declaration` | Communication of `<4 h` clinical PEP urgency vs `48 h` statutory CNAM declaration | Clinical emergency triage + legal circular scope; `tunisian_clinical`, `legal_privacy` | `guide-2025`, `who-pep-2024`, `dssb-arv-2022`; `under_clinical_review` | Keep `M3-L1` timeline-free | No PEP cutoff timers or hospital triage rules |
| `M2-AR-SEMANTIC` | `lesson-immediate-response-boundary` / `-explanation`; `term-first-aid`, `term-medical-follow-up` | Arabic `"هذه المتابعة"` ("this follow-up") vs `"هذا التمييز"` ("this distinction") | `under_clinical_review` clinical lesson wording edit; `tunisian_clinical`, `bilingual_fr_ar`, `editorial` | `guide-2025`; `under_clinical_review` | Track unapplied candidate in review package | No unreviewed silent edit to clinical lesson Arabic text |
| `PEAU-SAINE-LESEE` | `lesson-aes-definition`, `lesson-aes-routes-categories`; `term-mucocutaneous`, `term-percutaneous` | Intact skin, micro-lesion triage, and damaged skin (`جلد متضرر` vs `غير سليم`) | Self-triage safety boundary; `tunisian_clinical`, `bilingual_fr_ar` | `guide-2025`; `under_clinical_review` | Slot structural preparation only | No autonomous exposure risk rules or clinical glossary defs |
| `TN-OCC-ROLE-TERMINOLOGY` | `lesson-p14`, `M3-L1`, `M3-03`, `M3-04`; `term-consultation`, `term-declaration` | Nurse vs `médecin référent` vs `médecin du travail` authorities at J0 / CMI / PEP | Statutory medical-legal scope; `tunisian_clinical`, `legal_privacy`, `nursing_educational` | `guide-2025`, `dssb-arv-2022`; `under_clinical_review` | Structural inventory only | No nurse prescription implication or CMI workflow authoring |
| `BARAKETI-DOI-CONFLICT` | `lesson-professional-follow-up-boundary`, `claim-professional-follow-up-boundary`, `M4-04`; `term-medical-follow-up` | Conflicting DOIs `10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021` (`PMID 42962767`) | Primary Elsevier/PubMed bibliographic adjudication; `technical`, `tunisian_clinical`, `editorial` | `source-baraketi-2026`; `under_clinical_review` | Keep `doi` omitted & conflict enforced via A4 validator | No guessing canonical DOI or upgrading secondary evidence |

---

## 9. Missing Clinical Glossary Structural Inventory (`17` Concepts — No Definitions Authored)

Checked programmatically against live `BUNDLED_ACADEMY_CONTENT.glossaryTerms` (`0` inserted; `audit.missingClinicalGlossaryIdsPresentInPack === []`). Where `CR-Q07` / `CR-Q02` / `C-1` or `M2` packaging flags unresolved Arabic terms, Arabic candidate labels are explicitly **withheld (`undefined`)** rather than guessed (`MISSING_CLINICAL_GLOSSARY_SLOTS` in [readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L1052-L1275)):

| Proposed Future ID | Concept | Absence Status & Overlap | Uncontroversial Candidate Labels (`FR` / `AR`) | Unresolved Label / Clinical Question | Required Sources & Authority | Required Reviewers |
| --- | --- | --- | --- | --- | --- | --- |
| `term-pep` | PEP / TPE | Absent | `Prophylaxie post-exposition (PEP / TPE)` / `الوقاية بعد التعرض (⁦PEP / TPE⁩)` | None at label level (eligibility/timing clinical) | `guide-2025`, `who-pep-2024`, `dssb-arv-2022`; Tunisian OH/ID authority | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-arv` | ARV | Absent | `Antirétroviraux (ARV)` / `مضادات الفيروسات القهقرية (⁦ARV⁩)` | Drug class neutrality | `dssb-arv-2022`, `who-pep-2024`; DSSB/PNLS | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-vih` | VIH | Absent | `Virus de l’immunodéficience humaine (VIH)` / `فيروس نقص المناعة البشرية (⁦VIH⁩)` | Standard bilingual confirmation | `guide-2025`, `dssb-arv-2022`; clinical + linguist | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-vhb` | VHB | Absent | `Virus de l’hépatite B (VHB)` / `فيروس التهاب الكبد ب (⁦VHB⁩)` | Confirm Arabic letter convention (`ب` vs `B`) | `guide-2025`; clinical + linguist | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-hbv-vaccination` | Vaccination contre l'hépatite B | Absent | `Vaccination contre l’hépatite B` / `التلقيح ضد التهاب الكبد ب` | Confirm `التلقيح` vs `التطعيم` (`G-2`) | `guide-2025`; Tunisian OH authority | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-anti-hbs` | Anticorps anti-HBs | Absent | `Anticorps anti-HBs` / `الأجسام المضادة السطحية لالتهاب الكبد ب (⁦Anti-HBs⁩)` | Lab protection cutoff approval (`G-2`) | `guide-2025`; clinical lab / OH authority | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-vhc` | VHC | Absent | `Virus de l’hépatite C (VHC)` / `فيروس التهاب الكبد ج (⁦VHC⁩)` | Confirm Arabic letter convention (`ج` vs `C`) | `guide-2025`; clinical + linguist | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-occupational-physician` | Médecin du travail | Absent (`term-consultation` general text only) | `Médecin du travail` / **AR withheld** | **`CR-Q07`:** `طبيب الشغل` vs `طبيب العمل` | `guide-2025`; statutory OH + `CR-Q07` reviewer | `tunisian_clinical`, `legal_privacy`, `bilingual_fr_ar` |
| `term-referring-physician` | Médecin référent | `partial_overlap_in_existing_term` (`term-consultation` def/alias) | `Médecin référent` / `الطبيب المرجع` | Confirm role boundary vs occupational/emergency MD | `guide-2025`; Tunisian governance reviewer | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-intact-skin` | Peau saine | Absent | `Peau saine` / `الجلد السليم` | Clinical exclusion boundary needs sign-off | `guide-2025`; Tunisian clinician | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-damaged-skin` | Peau lésée | `partial_overlap_in_existing_term` (`term-mucocutaneous` + `Help glossary.term4`) | `Peau lésée` / **AR withheld pending split** | Harmonize `جلد متضرر` (Academy) vs `الجلد غير السليم` (Help) | `guide-2025`; Tunisian clinician + linguist | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-mucosal-ocular-rinsing` | Rinçage oculaire ou muqueux | Absent | `Rinçage oculaire ou muqueux` / **AR withheld** | `CR-Q02` duration + `شطف` vs `غسل` wording | `guide-2025`, `who-pep-2024`; clinical (`CR-Q02`) | `tunisian_clinical`, `nursing_educational`, `bilingual_fr_ar` |
| `term-antiseptic` | Antiseptique | Absent | `Antiseptique` / `مطهر` | `C-1` agent/concentration/mucosal contraindication | `guide-2025`; clinical IPC (`C-1`) | `tunisian_clinical`, `nursing_educational`, `bilingual_fr_ar` |
| `term-initial-medical-certificate` | CMI | Absent | `Certificat médical initial (CMI)` / `الشهادة الطبية الأولية (⁦CMI⁩)` | Tunisian CNAM / labor legal issuance rules | `guide-2025`; Tunisian OH & legal reviewer | `tunisian_clinical`, `legal_privacy`, `bilingual_fr_ar` |
| `term-saline` | Sérum physiologique | Absent | `Sérum physiologique` / **AR withheld pending M2 review** | M2 animation flagged `المحلول الملحي` + `CR-Q02` | `guide-2025`; clinical + linguist | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` |
| `term-confidentiality` | Confidentialité | Absent (referenced in M1-L4 text only) | `Confidentialité` / `السرية` | Statutory vs clinical confidentiality scope | `tunisia-privacy-law-2004-63`, `guide-2025`; privacy + clinical | `legal_privacy`, `tunisian_clinical`, `bilingual_fr_ar` |
| `term-law-2004-63` | Loi 2004-63 | Absent (`source-tunisia-privacy-law-2004-63` exists) | `Loi organique n° 2004-63` / **AR official JORT withheld** | Official Arabic JORT statute title & Art. 23 scope | `tunisia-privacy-law-2004-63`; INPDP / legal reviewer | `legal_privacy`, `bilingual_fr_ar`, `editorial` |

---

## 10. Seven Core Lesson Readiness Records (`plannedLessonIds` — No Authoring Performed)

Verified `1:1` alignment between `BUNDLED_ACADEMY_CONTENT.modules[*].plannedLessonIds` (`7` IDs) and `PLANNED_CORE_SLOT_READINESS_RECORDS` (`0` authored in `lessons`; all strictly `blocked` per [readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L1277-L1383)):

| Slot ID | Module & Position | Expected Curriculum Focus (from Roadmap/Register — Structural Only) | Known Sources | Blocking Clinical Questions | Required Expertise | Dependencies & Authoring Conditions |
| --- | --- | --- | --- | --- | --- | --- |
| `module-react-immediately-lesson-03` | `module-react-immediately` (`M2-03`, 3/4) | Immediate ocular & mucosal rinsing / intact skin boundary | `guide-2025`, `who-pep-2024` | `CR-Q02`, `C-1`, `M2-01` AR clarification | `tunisian_clinical`, `nursing_educational`, `bilingual_fr_ar`, `editorial` | Written `CR-Q02` & `C-1` closure; dedicated objective, activity w/ `clinicalBoundary`, claim & review package |
| `module-consult-promptly-lesson-02` | `module-consult-promptly` (`M3-02`, 2/4) | Consultation urgency window & source-person context | `guide-2025`, `who-pep-2024`, `dssb-arv-2022` | `H-1`, `CR-Q07` | `tunisian_clinical`, `nursing_educational`, `bilingual_fr_ar`, `editorial` | Written `H-1` & `CR-Q07` closure + clinical authority boundary |
| `module-consult-promptly-lesson-03` | `module-consult-promptly` (`M3-03`, 3/4) | J0 baseline assessment & physician-led PEP decision framework | `guide-2025`, `dssb-arv-2022`, `who-pep-2024` | J0 physician vs nurse role boundary, PEP/ARV wording, `H-1` | `tunisian_clinical`, `nursing_educational`, `bilingual_fr_ar`, `editorial` | Written J0/PEP protocol closure + missing `PEP`/`ARV`/`VIH`/`VHB`/`VHC` glossary terms |
| `module-consult-promptly-lesson-04` | `module-consult-promptly` (`M3-04`, 4/4) | Statutory declaration, CMI & occupational pathway | `guide-2025`, `tunisia-privacy-law-2004-63` | `CR-Q07`, `H-1` 48 h CNAM statutory timing, CMI authority | `tunisian_clinical`, `legal_privacy`, `bilingual_fr_ar`, `editorial` | Verified Tunisian CNAM circulars + `CR-Q07` sign-off + legal review |
| `module-understand-followup-lesson-02` | `module-understand-followup` (`M4-02`, 2/4) | Post-exposure biological/serological follow-up schedule | `guide-2025`, `dssb-arv-2022`, `who-pep-2024` | `G-1 / CR-10` (`M1/M3/M4` vs `S6/S12/M6`) | `tunisian_clinical`, `bilingual_fr_ar`, `editorial` | Written `G-1 / CR-10` schedule closure |
| `module-understand-followup-lesson-03` | `module-understand-followup` (`M4-03`, 3/4) | Hepatitis B vaccination, anti-HBs monitoring & OH continuity | `guide-2025` | `G-2`, `CR-Q07` | `tunisian_clinical`, `nursing_educational`, `bilingual_fr_ar`, `editorial` | Written `G-2` closure + `VHB`/`Vaccination`/`Anti-HBs` glossary terms |
| `module-understand-followup-lesson-04` | `module-understand-followup` (`M4-04`, 4/4) | Follow-up adherence, discontinuation factors & OH support | `guide-2025`, `baraketi-2026` | `BARAKETI-DOI-CONFLICT`, secondary abstract scope, `CR-Q07` | `tunisian_clinical`, `editorial`, `bilingual_fr_ar` | Adjudication/scoping of `source-baraketi-2026` + `G-1` baseline closure |

---

## 11. M1 Clinical-Boundary Metadata Investigation

Live audit of `modules.ts` + `validation.ts` verified the exact structural mechanism behind the `3` M1 mismatches surfaced in A4:

1. **Affected M1 Families (`9` Entities):**
   - `lesson-aes-definition` (`under_clinical_review`, `contentCategory: 'educational'`) + child sections (`educational`) + `objective-aes-definition` (`educational`) + `activity-aes-definition` (`mcq`, `educational`) vs `lessonReviewPackages` & `claim-aes-definition` (`clinicalSensitivity: 'clinical_sensitive'`). **Paired `activity-aes-definition` has NO `feedbackSpec` (`clinicalBoundary` missing).**
   - `lesson-aes-routes-categories` (`under_clinical_review`, `contentCategory: 'educational'`) + child sections + `objective-aes-routes` (`educational`) + `activity-aes-routes` (`true_false`, `educational`) vs `clinical_sensitive` package/claim. (`activity-aes-routes` ALREADY defines `feedbackSpec.clinicalBoundary`).
   - `lesson-aes-fluids-and-risk` (`under_clinical_review`, `contentCategory: 'educational'`) + child sections + `objective-aes-fluids` (`educational`) + `activity-aes-fluids` (`mcq`, `educational`) vs `clinical_sensitive` package/claim. **Paired `activity-aes-fluids` has NO `feedbackSpec` (`clinicalBoundary` missing).**
2. **Why Naive Flip Breaks Validation (`validation.ts` `validateFeedback`):**
   `validateAcademyContent` validates `feedbackSpec.clinicalBoundary` for ALL `contentCategory === 'clinical'` activities regardless of lifecycle status (`draft` and `under_clinical_review` included). As verified directly by unit test `flags premature clinical glossary insertion and M1 clinical categorization without boundary copy` in [readiness-audit.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts#L223-L236), flipping `activity-aes-definition.contentCategory = 'clinical'` immediately causes `validateAcademyContent` to reject the pack. Moreover, changing only the parent lesson without sections/objectives/activities would cause `validateReviewEvidence` to skip the `'clinical'` reviewer category on children at publication time.
3. **A6 Safe Action & Prerequisite:** Retained `modules.ts` untouched (preserving current safe state where `under_clinical_review` keeps all 3 lessons excluded from `loadBundledAcademy`) and explicitly locked all `9` M1 entities as **`blocked`** in `NON_CLINICAL_CONTENT_READINESS_REGISTER`, recording the exact future clinical-authoring prerequisite (`feedbackSpec.clinicalBoundary` authoring on `activity-aes-definition` and `activity-aes-fluids` + synchronized `'clinical'` recategorization across lessons, sections, objectives, and activities).

---

## 12. M2 Arabic Semantic Issue Investigation (`هذه المتابعة`)

Verified live in `modules.ts` (`lesson-immediate-response-boundary`, `status: 'under_clinical_review'`, `contentCategory: 'clinical'`, v`1.0.0`, section `lesson-immediate-response-boundary-explanation`):

- **French source:** `« Une description professionnelle distingue une atteinte cutanée ou percutanée d’une projection sur une muqueuse. Cette distinction sert à préparer une évaluation professionnelle; elle ne choisit pas elle-même une technique de soins, une durée ou un traitement. »`
- **English source:** `"A professional description distinguishes skin or percutaneous injury from a splash to mucosa. This distinction prepares professional evaluation; it does not itself select a care technique, duration or treatment."`
- **Current Arabic text:** `« يميّز الوصف المهني إصابة جلدية أو عبر الجلد عن رشاشات تصل إلى غشاء مخاطي. تساعد هذه المتابعة في التقييم المهني، ولا تختار بحد ذاتها تقنية علاجية أو مدة أو دواء. »`
- **Exact Defect & Risk:** The Arabic subject **`هذه المتابعة`** means *"this follow-up"*, whereas FR/EN specify *"cette distinction / this distinction"*. In SANAD Academy, *"follow-up / المتابعة"* belongs strictly to Module 4 (`Comprendre le suivi` / `فهم المتابعة`), so `"هذه المتابعة"` introduces cross-module conceptual ambiguity and risks implying that route triage itself constitutes post-exposure follow-up.
- **Unapplied Candidate Already Logged in Code:** `lessonReviewPackages` for `lesson-immediate-response-boundary` explicitly records the unapplied candidate `"يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاتها تقنية علاجية أو مدة أو دواء."` as unvalidated (`تغيير قيد المراجعة` / awaiting qualified FR/AR + Tunisian clinical reviewer sign-off; note grammatical gender agreement `تختار` -> `يختار` on masculine `هذا التمييز` must also be checked by the Arabic medical linguist before adoption).
- **A6 Compliance:** Untouched in `modules.ts`; flagged dynamically by `inspectM2ArabicDefect(pack)` (`defectDetected: true`, `unappliedCandidateRecordedInReviewPackage: true`).

---

## 13. Technical and Architecture Changes

Designed cleanly to preserve **A1/A2/A4/A5** guarantees, offline-first operation, published-only learner isolation, and zero side effects on SHA-256 frozen artifacts:

- **New Read-Only Module — [readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts) (`1,843` lines):**
  - Exports `ACADEMY_READINESS_DISPOSITIONS` / `AcademyReadinessDisposition`, `NonClinicalReadinessRecord`, `MetaGlossaryTermDispositionRecord`, `ClinicalBlockerRegisterRecord`, `MissingClinicalGlossarySlotRecord`, `PlannedCoreSlotReadinessRecord`, `M1BoundaryMismatchEntry`, `M2ArabicDefectObservation`, and `AcademyReadinessAudit`.
  - Exports static structural registers (`NON_CLINICAL_CONTENT_READINESS_REGISTER` [`48` items], `META_GLOSSARY_TERM_DISPOSITIONS` [`10` items], `CLINICAL_BLOCKED_ITEMS_REGISTER` [`10` blockers], `MISSING_CLINICAL_GLOSSARY_SLOTS` [`17` stubs], `PLANNED_CORE_SLOT_READINESS_RECORDS` [`7` slots]).
  - Exports `getAcademyReadinessAudit(pack)` and `validateAcademyReadinessRegisters(pack)` reusing existing `validateAcademyContent`, `getAcademySourceRegistryAudit`, and `getAcademyGlossaryAudit` without duplicating validation rules or mutating any pack state.
- **Barrel Export — [index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/index.ts):** Added `export * from './readiness';` (`+1/-0` lines).
- **Regression Tests — [readiness-audit.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts) (`238` lines, `6` `it(...)` tests):** Verifies live register integrity (`0` issues), `48/48` educational coverage, `10` meta-term audit, `10` clinical blockers, `17` missing glossary slots absent from pack + premature insertion rejection, `7` planned slots parity, M1 clinical boundary failure behavior, M2 Arabic defect awareness, untouched Help Glossary strings (`glossary.term5`, `glossary.term8`, `academy.glossary.title`), and A1/A4/A5 invariants (`isValidHttpsUrl`, `filterActiveAcademyContent`, `loadBundledAcademy`, `ROUTE_ACCESS_INVENTORY`).

---

## 14. Exact Files Changed and Reasons

| File Path | Git Status Before A6 | Change Scope | Exact Reason |
| --- | --- | --- | --- |
| [readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts) | New (`??`) | `1,843` lines created | Typed A6 readiness dispositions, registers, `getAcademyReadinessAudit`, `validateAcademyReadinessRegisters` |
| [index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/index.ts) | Pre-existing ` M` (`9` ins) | `+1 / -0` lines (`10` ins total vs `HEAD`) | Export A6 readiness types, constants, and functions from `@/features/academy` barrel |
| [readiness-audit.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts) | New (`??`) | `238` lines created (`6` tests) | Verify readiness validity, non-publication, zero clinical edits, Help Glossary isolation, A1/A4/A5 preservation |
| [SANAD_A6_NONCLINICAL_ACADEMY_READINESS_AND_EDITORIAL_PREPARATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A6_NONCLINICAL_ACADEMY_READINESS_AND_EDITORIAL_PREPARATION_REPORT.md) | New (`??`) | Single consolidated report | Document A6 evidence, matrices, blockers, verification, and handoff |

Verified **untouched** in A6: `src/features/academy/modules.ts` (`7,021 ins, 25 del` vs `HEAD` unchanged from pre-A6), `types.ts`, `validation.ts`, `src/localization/index.ts`, `HelpGlossaryScreen.tsx`, `package.json`, `package-lock.json`, and all A33/A40 frozen text baselines.

---

## 15. Exact Verification Results

All automated checks below executed **after the final code and test edit** (`edit_file` on [readiness-audit.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts)):

| Check | Exact Command | Exit Code | Observed Output & Scope |
| --- | --- | --- | --- |
| Focused Academy Jest | `npx jest src/features/academy --runInBand` | `0` | **`16/16` suites passed, `266/266` tests passed**, `0` skipped (`58.508 s`), including `6` new tests in `readiness-audit.test.ts` |
| Full Repository Jest | `npx jest --runInBand` | `0` | **`107/107` suites passed, `1,968/1,968` tests passed**, `0` skipped (`246.202 s`) |
| TypeScript Check | `npm run typecheck` (`tsc --noEmit`) | `0` | **`0` errors** across project (`47 s`) |
| Targeted ESLint (A6 files) | `npx eslint src/features/academy/readiness.ts src/features/academy/index.ts src/features/academy/__tests__/readiness-audit.test.ts` | `0` | **`0` errors, `0` warnings** (`12 s`) |
| Full Repository ESLint | `npm run lint` (`eslint .`) | `0` | **`0` errors**, `379` pre-existing warnings in unrelated non-A6 files (`28 s`; identical warning baseline to A4/A5) |
| Git Diff Whitespace Check | `git diff --check` | `0` | **`0` errors** (pre-existing LF/CRLF warnings on unrelated `android/*` and non-A6 `.tsx` files only) |

### Warnings & Limitations

- Legacy React test suites emit pre-existing `console.error` React `act(...)` warnings (`AcademyProgressScreen`, `ThemeProvider`, `AnimatedProps`); all `1,968` assertions pass cleanly.
- Jest, TypeScript, and ESLint confirm source-level correctness and data/contract invariants only; they do not substitute for independent human editorial/bilingual/clinical review or deferred final native Android rendering/APK testing.

---

## 16. Unresolved Questions and External Dependencies

1. **Independent Human Reviewers (`0` Signed Records):** Needs qualified French editorial, Arabic medical-linguistic, educational-design, Tunisian legal/privacy (`Loi 2004-63 Art. 23` + JORT circulars), and Tunisian clinical reviewers.
2. **Product Owner Decision on `10` Meta-Glossary Terms & Archival `v1-1`/`v1-2`:** Formal decision needed to retire the `9` pure UI meta-terms and superseded `v1-1`/`v1-2` retrieval lineages while retaining `term-retrieval`.
3. **Clinical Disputes (`CR-Q07`, `C-1`, `CR-Q02`, `CR-21`/`CR-Q08`, `G-1`/`CR-10`, `G-2`, `H-1`):** Required in writing before authoring `M2-03`, `M3-02/03/04`, `M4-02/03/04`, authoring the `17` missing clinical glossary terms, or completing M1 clinical boundary feedback / M2 `هذه المتابعة` correction.
4. **Source Registry Verification (`source-baraketi-2026`, Primary Article PDFs):** Publisher/PubMed resolution needed for `PMID 42962767` DOIs (`2025.09.020` vs `2026.10.021`), plus JORT statutory copies if statutory declaration lessons (`M3-04`) are authored.

---

## 17. Repository Preservation Confirmation

Verified directly before report completion:
- **`10` tracked `android/.gradle/` cache files:** Exact `10` files intact (`checksums.lock`, `executionHistory.bin/lock`, `fileHashes.bin/lock`, `resourceHashesCache.bin`, `buildOutputCleanup.lock`, `outputFiles.bin`, `file-system.probe`, `buildLogic.lock`); zero Gradle tasks run.
- **Pre-existing deletion (` D src/assets/images/welcome/sanad-welcome-illustration.png`):** Preserved intact.
- **`package.json` (`1` ins) and `package-lock.json` (`15` ins):** Untouched; zero packages installed or modified.
- **No Git or Android Side Effects:** Zero `git add/commit/push/fetch/pull/reset/clean/stash/checkout/switch`, zero Gradle builds, zero APKs, zero ADB or emulator runs executed.
- **Prior Batch Protections Intact:** A1 Hermes URL validation & async loading/revision retry & `academyRevision` allowlist, A2 landing hierarchy & glossary disambiguation & Arabic header layout, A4 source/locator/DOI-conflict enforcement, and A5 28-term bilingual glossary & multilingual search all pass without regression.

---

## 18. A6 Acceptance Checklist

1. Non-clinical content inventory complete (`48/48` `educational`-categorized live entities covered) — **PASS**
2. Explicit readiness disposition assigned to every non-clinical candidate (`ready_for_editorial_review`, `needs_bilingual_review`, `needs_revision`, `blocked`, `withdrawal_candidate`) — **PASS**
3. All `10` educational metadata terms audited with reasoned disposition (`term-retrieval` retain vs `9` withdrawal candidates; none deleted) — **PASS**
4. Independent reviewer requirements documented honestly with zero fabricated reviewers — **PASS**
5. Clinical blockers (`10` registers) separated strictly from editorial work — **PASS**
6. Missing clinical glossary concepts (`17`) structurally inventoried without clinical definitions or insertion into live pack — **PASS**
7. Seven unresolved core lesson slots (`M2-03`, `M3-02/03/04`, `M4-02/03/04`) documented cleanly without clinical authoring — **PASS**
8. M1 clinical-boundary metadata mismatches (`lesson-aes-definition`, `routes-categories`, `fluids-and-risk`) investigated and preserved blocked without unsafe edits — **PASS**
9. M2 Arabic semantic defect (`هذه المتابعة`) documented accurately without unsupported clinical rewriting — **PASS**
10. Zero clinical or publication statuses altered (`1` published pilot, `10` under review, `9` draft; `0` published glossary terms) — **PASS**
11. Published-only learner access and `HelpGlossaryScreen` / `glossary.term1..14` completely intact — **PASS**
12. All A1/A2/A4/A5 guarantees verified preserved — **PASS**
13. Focused Academy Jest (`16/16`, `266/266`), full Jest (`107/107`, `1,968/1,968`), `typecheck`, targeted ESLint, full `npm run lint`, and `git diff --check` all exit `0` — **PASS**
14. Repository preservation verified (`1,019` -> `1,022`, `.gradle/*` `10`, deleted welcome illustration & `package*.json` intact) — **PASS**
15. Single consolidated A6 report delivered (`docs/SANAD_A6_NONCLINICAL_ACADEMY_READINESS_AND_EDITORIAL_PREPARATION_REPORT.md`) — **PASS**

---

## 19. Recommended Next Batch and Explicit Prerequisites

- **Completed:** **Batch A6 — Non-Clinical Academy Readiness & Editorial Preparation** is **ACCEPTED at source level**. Execution stops cleanly here; A7, clinical authoring, publication, and Android confirmation remain untouched.
- **Recommended Next Step Options & Prerequisites:**
  1. **Product Owner & Independent Non-Clinical Review Execution:** Route [SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md) (`v1.3.1`), [SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md) (`M1-L4` & `M5-L1`), and the `10` meta-glossary disposition recommendations (`term-retrieval` vs `9` UI meta-terms) to independent FR/AR/editorial/legal reviewers.
  2. **Pre-requisite Gate Before Clinical Authoring Batches (`A7+`):** Obtain written clinical/statutory sign-off for `CR-Q07`, `C-1`, `CR-Q02`, `CR-21 / CR-Q08`, `G-1 / CR-10 & G-2`, `H-1`, M2 `هذه المتابعة`, and `source-baraketi-2026` DOI verification before authorizing clinical authoring on the `7` core slots, `17` clinical glossary concepts, M1 `feedbackSpec.clinicalBoundary` remediation, or `P16`/`P25` clinical asset completion.
