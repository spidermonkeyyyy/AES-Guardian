# SANAD Academy — A8 Master Execution Dossier
## Educational Validation, Curriculum Coherence, Bilingual/Evidence Audit & Targeted Safe Remediation

**Programme:** SANAD Academy Excellence  
**Batch:** A8 — Educational Validation, Curriculum Coherence & Excellence Audit  
**Date:** 2026-12-18  
**Execution Agent:** Antigravity  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Deliverable Rule Compliance:** Single comprehensive A8 Markdown report (`docs/SANAD_Academy_A8_Master_Execution_Dossier.md`). Zero auxiliary Markdown reports, roadmaps, or appendices created.

---

## 1. Execution Metadata & Live Repository Baseline

### 1.1 Workspace & Preservation Discipline

The repository was heavily modified prior to Batch A8. In strict compliance with repository preservation rules, all pre-existing user changes were preserved untouched and never staged, committed, pushed, fetched, reset, cleaned, checked out, or stashed. Zero packages were installed or upgraded, zero SQLite migrations (including migration 18) were touched, zero frozen welcome or Pillar B first-aid logic was edited, and zero Gradle, APK, emulator, or device runs were executed.

| Baseline Dimension | Pre-A8 Live Value | Post-A8 Value | Delta / Notes |
|---|---|---|---|
| Branch & `HEAD` | `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35` | Same | Unchanged (zero Git history mutations) |
| Dirty worktree entries (baseline) | `539` total (`0` staged, `161` modified, `30` deleted, `348` untracked; `45` Academy files modified) | Baseline preserved + `7` A8-edited files + `1` new Markdown report (`docs/SANAD_Academy_A8_Master_Execution_Dossier.md`) | Only A8-scoped Academy/localization source and tests touched |
| `validateAcademyContent()` issues | `0` | `0` | Intact |
| `validateAcademyReadinessRegisters()` issues | `0` | `0` | Intact |
| Modules (`modulesByStatus`) | `5` (`5 draft`, `0 published`) | `5` (`5 draft`, `0 published`) | 5 established pillars preserved |
| Core Curriculum Slots (`ACADEMY_19_CORE_SLOT_READINESS_RECORDS`) | `19` (`12` authored, `7` Category C placeholders; `category_a: 1`, `category_b: 11`, `category_c: 7`) | `19` (`12` authored, `7` Category C placeholders; `category_a: 1`, `category_b: 11`, `category_c: 7`) | Zero core slot additions or placeholder mutations |
| Authored Lessons (`lessonsByStatus`) | `20` (`15 draft`, `5 under_clinical_review`, `0 approved`, `0 published`, `0 withdrawn`) | `20` (`15 draft`, `5 under_clinical_review`, `0 approved`, `0 published`, `0 withdrawn`) | No unauthorized promotions or withdrawals |
| Activities (`activitiesByStatus`) | `46` (`41 draft`, `5 under_clinical_review`, `0 published`) | `46` (`41 draft`, `5 under_clinical_review`, `0 published`) | `2` M5 scenarios deepened (`3 -> 5` nodes), counts unchanged |
| Activity Quality Audit (`activityQualitySummary`) | `withHintCount: 37`, `withoutHintIds: 9`; `withFeedbackSpecCount: 45`, `withoutFeedbackSpecIds: ['activity-active-retrieval']`; `clinicalBoundaryOnlyActivityIds: 3` (`activity-p25-*`) | Same (`37/46` hinted, `45/46` `feedbackSpec`, `3` P25 boundary-only) | Constructed-recall runtime bug fixed so existing `feedback`/`feedbackSpec` actually render |
| Objectives (`objectivesByStatus`) | `20` (`15 draft`, `5 under_clinical_review`, `0 published`) | Same | Intact |
| Glossary Terms (`glossaryByStatus`) | `28` (`14 draft`, `14 under_clinical_review`, `0 published`; `aligned: 12`, `needs_expert_review: 13`, `disputed_regional_variant: 3`) | Same | Intact (`17` `MISSING_CLINICAL_GLOSSARY_SLOTS` remain excluded) |
| Animations (`animationsByStatus`) | `3` (`under_clinical_review`) | Same | Intact (`P16-B`, `P16-C`, `P16-D`) |
| Sources / Claims / Review Packages | `12` sources (`4` reserve, `1` conflict `source-baraketi-2026`, `1` metadata tension `source-roediger-butler-2011`, `1` undated `source-cdc-ppe-sequence`); `17` claims; `17` review packages (`0` version mismatches) | Same | Intact |
| Automated Publication Evidence IDs | `8` (`pack:sanad-academy`, `lesson-active-retrieval` + 4 sections, `objective-active-retrieval`, `activity-active-retrieval`) | Same | Non-human automation records kept isolated; never used to bypass clinical gates |
| Unregistered Supplementary Lessons | `3` (`lesson-active-retrieval-v1-1`, `lesson-active-retrieval-v1-2`, `lesson-active-retrieval-v1-3`) — not programmatically flagged | `3` — now exposed via read-only `AcademyReadinessAudit.unregisteredSupplementaryLessonIds` | Registration not altered without owner authorization (`OWN-A40-LEGACY`) |
| `loadBundledAcademy()` Learner-Facing Output | `fr`: `0` modules/lessons/activities/glossary/animations/supp; `ar`: `0`; `en`: `0` (`localeDeferred: true`) | Same (`0` learner-facing items published in `fr`, `ar`, `en`) | Published-only fail-closed boundary verified intact |

---

## 2. Mandatory Documents Consulted & Unavailable / Conflicting Sources

### 2.1 Primary & Historical Sources Completely Read / Reconciled

1. **Master Engineering Blueprint:** `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (`9,602` lines) — read completely.
2. **Master Academy Compendium:** `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` (`7,174` lines) — read completely.
3. **Master Synthesis & Governance Registers (under `docs/master-synthesis/`):**
   - `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
   - `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
   - `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
   - `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
   - `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`
   - `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
4. **Academy Historical Audit & Execution Dossiers (under `docs/academy/` & `docs/`):**
   - [SANAD_Academy_Comprehensive_Excellence_Audit.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Comprehensive_Excellence_Audit.md) (A0 Audit)
   - [SANAD_Academy_Master_Completion_Roadmap.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/academy/SANAD_Academy_Master_Completion_Roadmap.md) (A0 Roadmap)
   - [SANAD_Academy_A1_Master_Execution_Dossier.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A1_Master_Execution_Dossier.md) through [SANAD_Academy_A7_Educational_Reconstruction_Dossier.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Academy_A7_Educational_Reconstruction_Dossier.md)
   - Programme II–IV deliverables (Programme II Batch 5, Programme III Batch 1 & Batch 4) and `P15-A/B` + `P16-A/B/C/C5/D/E` visual-animation reports.
5. **External Primary Guidance Verified During A8:**
   - WHO *How to handrub?* poster / *Hand Hygiene: Why, How & When?* brochure (`2009-05-04`, English and French 8-step handrub sequence and `20–30 s` overall duration) checked directly against `P15-V1` and `HandHygieneAnimationAssets.tsx`.

### 2.2 Unavailable, Unarchived, or Conflicting Sources

| Source / Artifact | Exact Observed Limitation | Governance & Audit Impact |
|---|---|---|
| **Programme I** | Absent from repository and workspace documentation. | Never reconstructed, inferred, or treated as historical decision evidence. |
| **Local Evidence Binaries (`docs/evidence/sources/**`)** | Only 3 primary texts exist locally in binary/text form: `a8/guide-national-aes-tunisie-2025.{pdf,txt}`, `a8/dssb-pnls-arv-tunisie-2020-server-2022.{pdf,txt}`, and `a20/tunisia-organic-law-2004-63-ins-official-copy.pdf`. | Primary full-text copies are still missing locally for WHO PEP 2024, WHO Handrub 2009 poster PDF, CDC PPE Sequence PDF, *Baraketi et al. 2026*, *Braiki 2019*, *Tlili & Aouicha 2020/2022*, *Manuel PCI Tunisie 2022*, *Circulaire 35/92*, and official *JORT* printings of Organic Law 2004-63 / Laws 94-28 & 95-56 / Labor Code Arts. 153–155. |
| **Baraketi et al. 2026 (`source-baraketi-2026`)** | Recorded DOI conflict (`BARAKETI-DOI-CONFLICT`) between two incompatible AJIC DOI strings (`10.1016/j.ajic.*`) under `PMID 42962767`; bibliographic/abstract scope only. | Canonical DOI remains omitted (`url: https://pubmed.ncbi.nlm.nih.gov/42962767/`); full text must be retrieved via Elsevier/PubMed primary record before clinical reliance on M4 discontinuation claims. |
| **Compendium vs Live 19-Slot Divergence** | Compendium *Annexe A* maps `6` conceptual units in Pillar I and broad conceptual/psychological units in Pillars III/IV (`L2–L4`), whereas `modules.ts` / `readiness.ts` map `4` M1 slots and statutory/biological Category C placeholders (`M3-02..04`, `M4-02..04`). | Preserves strictly `19` live code slots (`4+4+4+4+3`); viral biology comparison (`P6-OQ-022`) stays open as an owner scope decision rather than silently adding a 20th slot. |

---

## 3. Educational Audit Methodology

A8 evaluated SANAD Academy on **pedagogical effectiveness** rather than structural checklists (section counts, locale keys, or JSON validity):

1. **Conceptual Accuracy vs Cited Sources:** Every claim in all `20` lessons was cross-checked against its mapped sources and active blocker register to confirm zero fabricated thresholds, zero leaked internal codes, and explicit scope limits.
2. **Cognitive Load, Chunking & Progression:** Measured section character density (`longestFr`, `longestAr`), narrative transitions, and worked-example diversity across Mobile-width text blocks.
3. **ILO–Activity–Feedback Alignment:** Evaluated all `46` activities individually across 6 criteria: (a) clear alignment to the parent `LearningObjective`, (b) realistic distractors reflecting genuine clinical misconceptions, (c) zero test-wise cues (extreme option-length outliers, exclusive section-number badges like `(§7.3)`, or verbatim hint leaks), (d) explanatory rationale in feedback + per-option feedback, (e) hints that scaffold reasoning without giving away the exact option string, and (f) runtime visibility of authored feedback in UI components.
4. **Scenario Realism & Agency:** Checked whether `scenario_branch` interactions model realistic Tunisian nursing contexts with multi-step consequences and recovery opportunities rather than binary good-vs-bad clicks.
5. **Bilingual Parity & Layout Neutrality:** Verified French grammar, French/Arabic/English semantic parity, UI vs content glossary harmony, Arabic RTL layout compatibility, and strict non-interference with clinical/bilingual holds (`M2-AR-SEMANTIC`, `CR-Q07`, Arabic percutaneous variants, `TN-OCC-ROLE-TERMINOLOGY`).

---

## 4. Lesson-by-Lesson & 46-Activity Audit Findings (Workstreams A & B)

### 4.1 Critical Runtime Finding: `ConstructedRecallActivityRenderer` Dropped All Author Feedback

Direct inspection of [ConstructedRecallActivityRenderer.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ConstructedRecallActivityRenderer.tsx#L155-L188) revealed that after pressing *Reveal model answer*, the component rendered `modelAnswer`, `comparisonGuidance`, and `reflectionPrompt`, **but completely omitted `activity.feedback` and `<FeedbackDetails feedback={activity.feedbackSpec} />`**.

- **Affected live activities:** Both authored `constructed_recall` activities — `activity-active-retrieval-constructed-recall-v1-3` (`A40 v1.3.3`) and `activity-aes-reporting-constructed-recall` (`M1-04 v1.2.2`) — had complete trilingual `feedback` and structured `feedbackSpec` (`rationale`, `correctiveTakeaway`, `retryGuidance`) authored in [modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) that learners could never see at runtime.
- **Remediation applied in A8:** Wired `activity.feedback` (with `testID="academy-constructed-recall-feedback-summary-${activity.id}"`) and `<FeedbackDetails feedback={activity.feedbackSpec} locale={locale} testIDPrefix="academy-constructed-recall-feedback-${activity.id}" />` inside the post-reveal container, preserving private ephemerality and zero grading. Verified in [ConstructedRecallActivityRenderer.test.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/__tests__/ConstructedRecallActivityRenderer.test.tsx).

### 4.2 Complete Inventory & Pedagogical Assessment of All 20 Authored Lessons + 7 Placeholders

| Slot / Scope | Lesson ID (`Ver` / `Status`) | Sensitivity / Readiness | Activities (`Count` / `Types`) | Longest Section (`FR` / `AR` chars) | Pedagogical Verdict & Key Findings |
|---|---|---|---|---|---|
| **M1-01** (Core) | `lesson-aes-definition` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `2` (`mcq`, `matching`) | `591` / `407` | Clear Exposure ≠ Infection ≠ Disease model and sterile-sharp distinction; `activity-aes-definition` had 1.8x option length cue (`144` vs `73–84`) + asymmetric Yes/No frames (**fixed in A8** to `FR [90,99,91,91]`); main explanation still text-dense (`591` FR chars). |
| **M1-02** (Core) | `lesson-aes-routes-categories` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `3` (`mcq`, `matching`, `scenario_branch`) | `401` / `316` | Strong visual diagram (`AesRoutesDiagram.tsx`), A7 replacement `mcq` (`activity-aes-routes`) well-balanced (`FR 92–123 / AR 64–84`), Arabic `الطبيب المرجعي` cleanly corrected; **weakness:** shares near-identical *"tubing splash to eye + colleague dismisses because no needle"* motif with `M2-01` scenario; `Ines` scenario is single-step (`3` nodes). |
| **M1-03** (Core) | `lesson-aes-fluids-and-risk` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `2` (`mcq`, `matching`) | `597` / `463` | Accurate visible-blood triage (`Guide pp. 10–11; DSSB p. 35`); `lesson-aes-fluids-example` / explanation reach `597` FR / `463` AR chars; `activity-aes-fluids` options are concise and balanced (`FR 40–56`), though matching item uses left/right phrasing (**fixed in A8**). |
| **M1-04** (Core) | `lesson-aes-exposure-and-reporting` (`1.2.2` / `draft`) | `non_clinical` / `category_b` | `4` (`mcq`, `matching`, `mcq`, `constructed_recall`) | `400` / `261` | Best-paced M1 lesson (`4` varied formats including `constructed_recall` with fictional `[Nom du patient]`/`[Numéro de chambre]`/`[Information médicale confidentielle]` placeholders — zero PII leakage); **remaining defects:** `constructed_recall` feedback was hidden until A8 renderer fix; both MCQs (`activity-aes-factual-reporting` `152 vs 48–68` FR; `activity-aes-reporting-filing-boundary` `128 vs 66–82` FR) still have length-cue asymmetry left for Wave 3 copy tightening. |
| **M2-01** (Core) | `lesson-immediate-response-boundary` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `3` (`mcq`, `matching`, `scenario_branch`) | `259` / `160` | Well-chunked (`max 259` FR chars); preserves held `M2-AR-SEMANTIC` (`"هذه المتابعة"`) under clinical/bilingual hold. A7 replacement `mcq` (`activity-exposure-route-boundary`) had 1.8x option length cue (`163 vs 88–97 FR`, `122 vs 56–68 AR`) and literal hint echo (**fixed in A8** to `FR [86,92,91,95]`, `AR [67,66,64,68]`). `Salma` scenario repeats tubing-splash motif (`3` nodes). |
| **M2-02** (Core) | `module-react-immediately-lesson-02` (`1.1.0` / `draft`) | `clinical_sensitive` / `category_b` | `1` (`mcq`) | `264` / `206` | **Weakest authored core lesson:** meta-textual framing (*"Comprendre la mention source... qu'établit exactement la p. 13"*), only `1` activity (`mcq`), no visual diagram/scenario, AR title uses `"الإشارة المرجعية"` (*bookmark*). Deliberately constrained until `C-1`/`CR-Q02` resolve; requires pedagogical reconstruction alongside `M2-03`. |
| **M2-03** (Placeholder) | `module-react-immediately-lesson-03` (`Category C`) | `clinical_sensitive` / `category_c` | `0` | `—` | **Preserved empty placeholder.** Blocked by `CR-Q02`, `C-1`, `M2-AR-SEMANTIC`. |
| **M2-04** (Core) | `module-react-immediately-lesson-04` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `2` (`multi_select`, `scenario_branch`) | `392` / `281` | Strong `multi_select` + `scenario_branch` pairing for §7.1 prohibited gestures (`make bleed`, `suck lesion`, `tourniquet`); outlier distractor `avoid-calm-pause-report` (`81 vs 16–39` FR) shortened in A8 (`47 vs 16–39` FR). |
| **M3-01** (Core) | `lesson-professional-consultation-boundary` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `3` (`mcq`, `matching`, `scenario_branch`) | `565` / `468` | Clear `"5 repères + 1 vérité"` nurse-vs-physician separation. A7 replacement `mcq` leaked `(§7.3)` exclusively in correct option + had 1.8x length cue (`159 vs 79–95 FR`, `102 vs 47–62 AR`) (**fixed in A8** to `FR [88,98,91,93]`, `AR [60,70,67,64]`). Remaining findings: high section density (`565` FR / `468` AR); AR explanation omits `VHB` (`مثل التلقيح إن عُرف` vs FR `dont VHB si connu`, flagged for bilingual review). |
| **M3-02..04** (Placeholders) | `module-consult-promptly-lesson-02..04` (`Category C`) | `clinical_sensitive` / `category_c` | `0` | `—` | **Preserved empty placeholders.** Blocked by `H-1`, `CR-Q07`, `TN-OCC-ROLE-TERMINOLOGY`, Tunisian statutory checks, blocked PEP/ARV/VIH/VHB/VHC glossary. |
| **M4-01** (Core) | `lesson-professional-follow-up-boundary` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `3` (`mcq`, `matching`, `scenario_branch`) | `565` / `432` | Compelling 5-dimension follow-up mental model (`Guide §§7.4, 7.6`) + realistic Tunisian discontinuation vignette (`Nadia`, informed by Baraketi context). **Fixed in A8:** French triple pleonasm `"ne concerne uniquement que"` -> `"ne concerne que"` in `followup-only-if-pep`. Remaining items: dense section (`565` FR / `432` AR), learner-facing `reference_card` exposes `"PMID 42962767 ... écart de DOI en attente de vérification éditeur"`, and Baraketi full text remains unarchived (`BARAKETI-DOI-CONFLICT`). |
| **M4-02..04** (Placeholders) | `module-understand-followup-lesson-02..04` (`Category C`) | `clinical_sensitive` / `category_c` | `0` | `—` | **Preserved empty placeholders.** Blocked by `G-1 / CR-10 & G-2`, `CR-Q07`, `BARAKETI-DOI-CONFLICT`, blocked serology/HBV glossary. |
| **M5-01** (Core) | `lesson-prevention-system-safety` (`1.2.1` / `draft`) | `non_clinical` / `category_a` | `4` (`mcq`, `matching`, `mcq`, `scenario_branch`) | `485` / `351` | Only Category A non-clinical core lesson (Track A candidate alongside `A40 v1.3.3`); rich 2-step scenario (`Sami`, `5` nodes, `6` choices). Kept **untouched** to preserve `v1.2.1` review package stability; noted both MCQs carry length asymmetry (`135 vs 61–85`, `133 vs 47–53` FR) for post-review or pre-approval editorial pass if desired. |
| **M5-02** (Core) | `lesson-prevention-standard-precautions` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `3` (`mcq`, `matching`, `scenario_branch`) | `552` / `392` | Clear universal hand-hygiene + risk-matched barrier architecture; well-balanced MCQ (`FR 58–99`). **Upgraded in A8:** deepened `Amine` scenario from single-step 3-node click into a 2-step `5`-node flow with pre-exposure recovery path and inter-task hand-hygiene transfer strictly bounded by Guide p. 22 §8.3. Explanation section remains dense (`552` FR chars). |
| **M5-03** (Core) | `lesson-prevention-sharps-workspace` (`1.2.0` / `draft`) | `clinical_sensitive` / `category_b` | `3` (`mcq`, `multi_select`, `scenario_branch`) | `526` / `366` | Upstream workstation-ergonomics framing; well-balanced `multi_select` (`FR 63–88`). **Upgraded in A8:** deepened `Leila` bedside scenario from single-step 3-node click into a 2-step `5`-node flow adding pre-uncapping recovery vs overfilled-bin hazard and post-draw interruption discipline strictly bounded by Guide p. 22 §8.3. Remaining note: `activity-prevention-sharps-workspace` MCQ still has `144 vs 88–92` FR length gap. |
| **SUPP-1** (`A40 v1.0`) | `lesson-active-retrieval` (`1.0.0` / `under_clinical_review`) | Legacy (unclassified `non_clinical` candidate) | `1` (`mcq`) | `164` / `102` | **Registered** in `supplementaryLessonIds`; pedagogical stub (2-option MCQ, zero hints, **no `feedbackSpec`**, carries 8 `SANAD-A5-*` automated publication evidence entries). Pending retirement disposition (`OWN-A40-LEGACY`). |
| **SUPP-2** (`A40 v1.1`) | `lesson-active-retrieval-v1-1` (`1.1.0` / `draft`) | Superseded historical draft | `2` (`mcq`, `mcq`) | `341` / `231` | Unregistered in `supplementaryLessonIds`; unhinted; title carries work-in-progress suffix (`révision en attente`); superseded by `v1.3.3`. |
| **SUPP-3** (`A40 v1.2`) | `lesson-active-retrieval-v1-2` (`1.2.0` / `draft`) | Superseded historical draft | `3` (`mcq`, `scenario_branch`, `ordering`) | `368` / `254` | Unregistered in `supplementaryLessonIds`; unhinted; introduced `ordering` and `Noor` neighborhood-fair scenario; superseded by `v1.3.3`. |
| **SUPP-4** (`A40 v1.3.3`) | `lesson-active-retrieval-v1-3` (`1.3.3` / `draft`) | `non_clinical` / `category_a` | `3` (`mcq`, `scenario_branch`, `constructed_recall`) | `316` / `237` | Strongest non-clinical educational model in SANAD (`Amine` 5-node 2-step transfer + hinted MCQ + hinted `constructed_recall` whose `feedbackSpec` now renders after A8's UI fix); **critically blocked from learner visibility** by omission from `supplementaryLessonIds`. Draft title still displays `— brouillon` / `— مسودة` / `— draft`. |
| **SUPP-5** (`P14`) | `lesson-p14-reporting-and-prevention-scenario` (`0.2.0` / `under_clinical_review`) | `clinical_sensitive` | `1` (`scenario_branch`) | `186` / `133` | Registered; 7-node scenario with recovery loop (`TN-OCC-ROLE-TERMINOLOGY`, `CR-Q07`, `C-1`, `CR-Q02` dependencies); lacks dedicated introductory concept sections (`learning_objective` + `warning` + `reference_card` only). |
| **SUPP-6** (`P16-D`) | `lesson-immediate-exposure-response` (`0.1.0` / `under_clinical_review`) | `clinical_sensitive` | `0` (animation lesson) | `243` / `249` | Registered; 4 scenes (`ImmExpSceneAsset`); blocked on `CR-Q02`, `C-1`, and `CR-Q07`; zero interactive check activities inside lesson (`P25` hotspot detached). |
| **SUPP-7** (`P16-B`) | `lesson-hand-hygiene-rubbing-movements` (`0.1.0` / `under_clinical_review`) | `clinical_sensitive` | `0` (`activity-p25-hand-rub-palm` detached) | `318` / `234` | Registered; 6 WHO friction scenes (`HandHygieneSceneAsset`); static hand artwork limits physical movement comprehension (see §8). |
| **SUPP-8** (`P16-C`) | `lesson-ppe-donning-doffing-cdc-example-1` (`0.1.0` / `under_clinical_review`) | `clinical_sensitive` | `0` (`activity-p25-ppe-cuff` detached) | `458` / `330` | Registered; 10 CDC Example 1 scenes (`PpeDonningDoffingSceneAsset`); gown rear-bow visual fixed (`GownFasteningBows`), removal continuity still static. |

### 4.3 Summary of All 46 Active Activities (Quality & Balance Audit)

Across all `46` activities (`20` `mcq`, `2` `multi_select`, `8` `matching`, `10` `scenario_branch`, `1` `ordering`, `2` `constructed_recall`, `3` `image_hotspot` detached), post-A8 status is:

1. **A7's 4 Replacement MCQs:**
   - `activity-aes-routes` (`M1-02`): Clean as authored (`FR [92, 123, 112, 93]`, `AR [64, 84, 79, 75]`, strong distractor realism).
   - `activity-exposure-route-boundary` (`M2-01`): Eliminated 1.8x correct-answer length bias & verbatim hint echo (`FR 163 -> 92` vs `86–95`; `AR 122 -> 66` vs `64–68`).
   - `activity-professional-consultation-boundary` (`M3-01`): Eliminated leaked `(§7.3)` citation marker on the correct option, aligned parallel `"Parce que..."` / `"Because..."` syntactic frames, and balanced lengths (`FR 159 -> 98` vs `88–93`; `AR 102 -> 70` vs `60–67`).
   - `activity-professional-follow-up-boundary` (`M4-01`): Balanced lengths (`FR [93, 116, 113, 83]`) and fixed French grammar solecism (`"ne concerne uniquement que"` -> `"ne concerne que"`).
2. **A7's 2 New M5 Scenarios + All 10 `scenario_branch` Activities:**
   - Upgraded `activity-prevention-standard-precautions-scenario` (`M5-02`) and `activity-prevention-sharps-workspace-scenario` (`M5-03`) from 1-step (`3` nodes, `2` choices) to 2-step realistic decision + recovery architectures (`5` nodes, `6` choices, all choices carrying structured `feedback` aligned with Guide p. 22 §8.3).
   - Remaining 1-step (`3`-node) scenarios (`M1-02`, `M2-01`, `M2-04`, `M3-01`, `M4-01`) remain valid drafts and can be upgraded in Wave 3 when clinical blockers close.
3. **Remaining Length-Asymmetry Candidates Observed Post-A8 (Deferred for Track A Freeze / Wave 3):**
   - `activity-aes-factual-reporting` (`M1-04`): `152` vs `48–68` FR (`102` vs `26–48` AR).
   - `activity-aes-reporting-filing-boundary` (`M1-04`): `128` vs `66–82` FR (`69` vs `40–60` AR).
   - `activity-prevention-system-safety` (`M5-01` v1.2.1 — frozen Track A candidate): `135` vs `61–85` FR (`81` vs `36–56` AR).
   - `activity-prevention-system-safety-application` (`M5-01` v1.2.1 — frozen Track A candidate): `133` vs `47–53` FR (`92` vs `27–37` AR).
   - `activity-prevention-sharps-workspace` (`M5-03`): `144` vs `88–92` FR (`103` vs `53–56` AR).
4. **Feedback Exceptions & Detached Items:**
   - `activity-active-retrieval` (`v1.0.0`): only item missing `feedbackSpec` (`45/46` covered); intentionally retained untouched pending retirement via `OWN-A40-LEGACY`.
   - `activity-p25-hand-rub-palm`, `activity-p25-ppe-cuff`, `activity-p25-exposure-wash`: detached (`owners: []`), `clinicalBoundary`-only `feedbackSpec`, unhinted; preserved isolated awaiting visual/clinical sign-off.
5. **Activity Diversity Opportunities (Wave 3 Post-Ruling):**
   - Restore `ordering` for cutaneous/mucosal wash sequence once `C-1`/`CR-Q02` resolve and for serological milestone sequence once `G-1` closes (currently `ordering` exists only in superseded `A40 v1.2.0`).
   - Add scenario-based dilemma items inside `M1-01` (once `PEAU-SAINE-LESEE` closes) and `M1-03` (once CSF/amniotic vs saliva fluid classification is adjudicated).

---

## 5. Curriculum Coherence & 19-Slot Progression (Workstream C)

1. **Structural Integrity:** All `5` categories and `19` core slots (`M1: 4`, `M2: 4`, `M3: 4`, `M4: 4`, `M5: 3`) are preserved verbatim. All `7` Category C placeholders (`M2-03`, `M3-02..04`, `M4-02..04`) remain unauthored in `plannedLessonIds` because clinical, statutory, and glossary blockers forbid inventing numerical rinse timings, PEP cutoffs, serological calendars (`S6/S12/M6`), anti-HBs cutoffs (`>=10` vs `>100` UI/L), or *JORT* CNAM procedures.
2. **Conceptual Bridges & Prerequisite Gaps:**
   - Only Module 2 wires an explicit prerequisite chain (`objective-exposure-route-boundary` -> `objective-aes-routes`; `M2-02`/`M2-04` -> `M2-01`).
   - Within `M1`, `objective-aes-definition`, `objective-aes-routes`, `objective-aes-fluids`, and `objective-aes-reporting` all have `prerequisiteObjectiveIds: []`, as do `M3-01`, `M4-01`, and `M5-01..03`.
   - `M1` still omits comparative HIV/HBV/HCV biology (`P6-OQ-022` open decision brief from A7).
   - Inter-module transitions at placeholder seams (`M2-01/02/04 -> [M2-03 gap] -> M3-01 -> [M3-02..04 gap] -> M4-01 -> [M4-02..04 gap]`) expose learners cleanly to conceptual boundaries without inventing missing protocols, yet leave sharp pedagogical cliffhangers once clinical sign-off begins unless Wave 3 fills the `7` slots immediately after `C-1`/`H-1`/`G-1` close.
3. **Micro-Repetition & Density Findings:**
   - `M1-02` (`activity-aes-routes`) and `M2-01` (`activity-m201-route-handover-scenario`) reuse nearly the same bedside tubing-disconnection eye-splash vignette where a coworker dismisses risk because no needle was involved.
   - `7` authored core lessons (`M1-01`, `M1-03`, `M3-01`, `M4-01`, `M5-01`, `M5-02`, `M5-03`) still contain single explanatory cards above `485–597` FR chars (`351–468` AR chars) compared with `A40 v1.3.3` (`<= 316` FR) and `M2-01` (`<= 259` FR).
   - `M4-01`'s learner-visible `reference_card` exposes technical governance phrasing (`"PMID 42962767, portée bibliographique uniquement ; écart de DOI en attente de vérification éditeur"`) suited for reviewer packages rather than bedside nurse readers.

---

## 6. Bilingual & Terminology Integrity (Workstream D)

### 6.1 Matching Layout / RTL Mismatch Remediated

Inspection of `MatchingActivityRenderer.tsx:66-82` confirmed that matching activities render each source item stacked vertically above a column of choice pills — **there are no left and right columns on screen**. Nevertheless, `src/localization/index.ts` (`academy.activity.matchingOneToOne` & `matchingReuseAllowed` in FR/EN/AR) and `7` matching activities in `modules.ts` told learners to match items `"de gauche ... à droite"` / `"left item ... right item"` / `"في اليسار ... في اليمين"` (and `modules.ts` Arabic strings conflicted internally between `"في اليسار"` and `"على اليمين"`).

- **Remediation applied in A8:** Updated `academy.activity.matchingOneToOne` and `matchingReuseAllowed` across FR/EN/AR in [src/localization/index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts) and normalized all `modules.ts` matching `instructions` to layout-neutral phrasing (`Associez chaque élément à...`, `Match each item to...`, `طابق كل عنصر مع...`) without left/right directional errors in LTR or Arabic RTL. Updated `academy-screens.test.tsx` string expectations accordingly.

### 6.2 Arabic UI Glossary Term Harmonization

`academy.glossary.title` (`ar`: `'مسرد الأكاديمية'`) and `term-glossary` (`المسرد`) conflicted with `academy.search.type.glossary` in [src/localization/index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts#L5784), which rendered `'معجم'` inside search result badges.
- **Remediation applied in A8:** Changed `'academy.search.type.glossary'` Arabic from `'معجم'` to `'مسرد'`, while preserving `'المعجم'` as a searchable alias on `term-glossary` in `modules.ts`. Verified via `readiness-audit.test.ts` and `search-index.test.ts`.

### 6.3 Clinical & Editorial Bilingual Holds Preserved Untouched

All blocked terminology holds were verified intact verbatim:
- **`M2-AR-SEMANTIC`:** `"هذه المتابعة"` preserved verbatim inside `lesson-immediate-response-boundary-explanation` (`body.ar`), enforced by `readiness-audit.test.ts`.
- **`CR-Q07`:** `التصريح` vs `البلاغ`, `طبيب الشغل` vs `طبيب العمل`, and `الاحتياطات القياسية` vs `الاحتياطات المعيارية` preserved pending bilingual/statutory review (`glossaryEquivalenceCounts: { aligned: 12, needs_expert_review: 13, disputed_regional_variant: 3 }`).
- **Arabic percutaneous variants (`عن طريق الجلد` / `التعرض عبر الجلد` / `التعرض الجلدي النافذ` / `اختراقي`), `TN-OCC-ROLE-TERMINOLOGY`, and `help` `glossary.term1..14.*`:** All preserved untouched.
- **New Bilingual Parity Observations Logged for Reviewers (Not Auto-Fixed):**
  1. `M3-01` `lesson-professional-consultation-explanation` (`modules.ts:2709-2711`) specifies `"dont VHB si connu"` (`FR`) and `"e.g., HBV history if known"` (`EN`), whereas `AR` generalizes to `"مثل التلقيح إن عُرف"` (omitting HBV specificity; similarly `known HBV history` in `M3-01` scenario becomes `المعطيات الشخصية`). Flagged for Tunisian bilingual/clinical review alongside `G-2` / HBV glossary terms.
  2. `M2-02` Arabic title `"فهم الإشارة المرجعية..."` renders *"reference link / bookmark"* rather than *"explicit source mention"* (`mention source`).
  3. `A40 v1.3.3` title still includes draft status suffixes (`— brouillon`, `— مسودة`, `— draft`) that must be stripped cleanly once approved/prepared for publication (and stripped cleanly only alongside lifecycle promotion so draft metadata stays honest today).

---

## 7. Evidence, Review Integrity & A40 Registration Investigation (Workstream E)

### 7.1 Governance Separation & Review Package Verification

Live inspection of [readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts), [validation.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts), and `post_a8_inspect.json` confirms strict separation across all four governance axes:
1. Content sensitivity (`non_clinical` vs `clinical_sensitive`),
2. Readiness category (`category_a`: `1` core slot `M5-01`, `category_b`: `11` core slots including `M1-04`, `category_c`: `7` blocked placeholders),
3. Publication lifecycle (`15 draft`, `5 under_clinical_review`, `0 approved`, `0 published`), and
4. Review domains (`clinical`, `bilingual_linguistic`, `editorial`, `legal_privacy` — `17/17` review packages match exact lesson `contentVersion` with `0` missing legal/privacy domains).

No human approval record is spoofed anywhere; the `8` automated `SANAD-A5-*` evidence entries remain confined to legacy `v1.0.0` `lesson-active-retrieval` and cannot publish clinical or non-clinical lessons unilaterally.

### 7.2 Investigation of the A40 (`lesson-active-retrieval-v1-3` v1.3.3) Registration Defect

Inspection confirmed that `BUNDLED_ACADEMY_CONTENT.supplementaryLessonIds` ([modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts#L10507-L10513)) contains:
- `'lesson-active-retrieval'` (`v1.0.0`, `under_clinical_review`, 2-option MCQ, no `feedbackSpec`, unhinted, no review package),
- `'lesson-p14-reporting-and-prevention-scenario'` (`v0.2.0`),
- `'lesson-immediate-exposure-response'` (`v0.1.0`),
- `'lesson-hand-hygiene-rubbing-movements'` (`v0.1.0`),
- `'lesson-ppe-donning-doffing-cdc-example-1'` (`v0.1.0`).

It **omits** `'lesson-active-retrieval-v1-3'` (`v1.3.3`, `draft`, `category_a`, review-packaged) as well as historical drafts `'lesson-active-retrieval-v1-1'` (`v1.1.0`) and `'lesson-active-retrieval-v1-2'` (`v1.2.0`).

**Exact Downstream Runtime Impact (Traced Across All Consumers):**
Even if `module-understand-aes` (`parent`) and `lesson-active-retrieval-v1-3` + its children were fully approved and promoted to `'published'`:
1. `filterActiveAcademyContent()` (`validation.ts:2113-2116`) strips `supplementary` lessons not present in `pack.supplementaryLessonIds`, dropping `lesson-active-retrieval-v1-3`, `objective-active-retrieval-v1-3`, and its `3` activities from active runtime bundles.
2. `isPublishedLessonAccessible()` & `getPublishedEligibleAcademyLessons()` (`usePublishedAcademy.ts:55-58, 72`) reject it.
3. `selectNextLearningStep()` (`learning-orchestrator.ts:148-150`) skips it.
4. `buildAcademySearchIndex()` (`search-index.ts:66-68`) excludes it from search.
5. `getPublishedRelatedGlossaryLessons()` (`glossary.ts:137-145`) drops its link from `term-retrieval`.
6. `isSessionCursorAccessible()` (`session.ts:189-191`) blocks navigation resume.
7. `AcademyLandingScreen` (`AcademyLandingScreen.tsx:112-117`) never surfaces it under supplementary practice.
Meanwhile, `validateAcademyContent()` checks only forward validity (`supplementaryLessonIds` items must exist and carry `curriculumScope === 'supplementary'`), so omitting `v1.3.3` passed with **`0` validation errors**.

**A8 Safe Action Taken:** Did **not** unilaterally edit `supplementaryLessonIds` or `withdrawn` states without authorization. Added read-only audit property `unregisteredSupplementaryLessonIds` to `AcademyReadinessAudit` ([readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L2163-L2177)) returning `['lesson-active-retrieval-v1-1', 'lesson-active-retrieval-v1-2', 'lesson-active-retrieval-v1-3']`, locked by regression assertions in [readiness-audit.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts).

#### Formal Remediation Specification — A40 (`OWN-A40-LEGACY` & Track A Gate)
1. **Owner Authorization (`OWN-A40-LEGACY`):** Explicitly authorize (a) replacing `'lesson-active-retrieval'` with `'lesson-active-retrieval-v1-3'` in `BUNDLED_ACADEMY_CONTENT.supplementaryLessonIds`, and (b) transitioning legacy `lesson-active-retrieval` (`v1.0.0`) + its objective/sections/activity to terminal `withdrawn` (while leaving superseded historical `v1.1.0`/`v1.2.0` either `withdrawn` or archived outside `supplementaryLessonIds`, updating `lesson-active-retrieval-v1-3`'s `missingApprovalEvidence`).
2. **Parent Module Gate (`P6-OQ-021` / `OWN-TRACK-A-GATE`):** Confirm whether supplementary Track A (`A40 v1.3.3` + `term-retrieval` + optionally non-clinical `M5-01 v1.2.1` under `module-prevent-aes`) waits for `module-understand-aes` (`P6-OQ-021` requires parent module `'published'`) or receives an authorized Track A parent-module decoupling/publication plan.
3. **Clean Title Strip & Human Sign-Off:** Upon editorial/bilingual approval, remove `"— brouillon"` / `"— مسودة"` / `"— draft"` from `lesson-active-retrieval-v1-3` title and update `lessonReviewPackages` human evidence records (`bilingual_linguistic`, `editorial`).

---

## 8. P15 & P16 Visual Learning & Animated Media Assessment (Workstream F)

### 8.1 Four-Stage Media Production Honesty Matrix

| Stage | Current Reality in Live Repository | Claim Boundary |
|---|---|---|
| **1. Production Specification (`P15-A/B`, `P16-A/B/C/C5/D/E`)** | Mature storyboards, subtitle tables (FR/AR), clinical boundary rules, and vector specifications exist (`P15-V1..V4`). | Specification only; not playable video. |
| **2. Prototype Vector Animations (`P16-B/C/D`)** | `3` registered `under_clinical_review` `educationalAnimations` (`lesson-immediate-exposure-response`, `lesson-hand-hygiene-rubbing-movements`, `lesson-ppe-donning-doffing-cdc-example-1`) rendered via Reanimated/SVG step-by-step scenes in `AcademyEducationalAnimationRenderer.tsx` (with text-equivalent toggles). Zero `.mp4`, `.srt`, or `.vtt` playback engine; `ACADEMY_MEDIA_B17_SEAM` returns `'b17-not-ready'`. | Interactive React Native/SVG prototypes; not validated finished educational videos. |
| **3. Clinical & Linguistic Validation** | All `3` animation review packages remain `'pending'` across `clinical`, `bilingual_linguistic`, and `editorial` (`P16-E` 360dp phone review still open). | Unapproved for learner publication. |
| **4. Finished Integrated Offline Media** | **`0` video/caption files** bundled anywhere in `assets/` or `src/`. | Not yet produced or integrated offline. |

### 8.2 `P15-V1` & `HandHygieneAnimationAssets.tsx` Audit vs WHO *How to handrub?* (`2009-05-04`)

1. **Scope Boundary:** Both `P15-V1` and `HandHygieneAnimationAssets.tsx` (`lesson-hand-hygiene-rubbing-movements`) cover WHO friction movements **2 through 7** cleanly without misrepresenting Step 1 (applying product) or Step 8 (dry hands) as rubbing steps, while citing `20–30 s` overall duration only at overview scope.
2. **Prototype Biomechanical & Movement Ambiguities (`HandHygieneAnimationAssets.tsx:25-188`):**
   - `HandHygieneSceneAsset` reuses a single static palm/back SVG silhouette (`HandShape`, `viewBox="0 0 320 210"`) paired with a floating `36x36` circular icon badge (`AnimatedMarker`) rather than articulated hand contact:
     - **Reciprocal left/right alternation missing:** WHO Steps **3 (`right palm over left dorsum ... and vice versa`), 6 (`rotational rubbing of left thumb clasped in right palm and vice versa`), and 7 (`rotational rubbing ... with clasped fingers of right hand in left palm and vice versa`)** explicitly require reciprocal bilateral performance; Scenes 2 (`dorsum`), 5 (`thumbs`), and 6 (`fingertips`) render a single static orientation.
     - **Step 3 (`dorsum`)** lacks interlaced fingers over the dorsum (`fingers interlaced` per WHO poster).
     - **Step 5 (`backs`)** shows flat open hands + zigzag cue rather than flexed finger backs locked into opposing palms.
     - **Step 6 (`thumbs`)** shows flat open hands rather than an enclosing palm clasping the rotated thumb.
     - **Step 7 (`fingertips`)** shows separated splayed fingers above 3 dots rather than clasped fingertips rotating against the opposite palm center.
3. **`P15-V1` Safe-Area vs Subtitle Scrim Overlap Conflict:**
   - The `P15-V1` master spec defines `1920x1080` canvas with a centered `1080x864` primary action safe box (`80%` height = `y = 108..972`) and a bottom `18%` subtitle scrim (`y = 885.6..1080`). That creates an **`86.4 px` vertical overlap zone (`y = 885.6..972`)** where lower wrists/fingertips can fall behind FR/AR subtitles unless upper-shifted into a safe action band `y = 108..860`.
4. **Offline Video Size Budget Conflict (`P6-OQ-025`):**
   - `P15-B` baseline `4–8 Mbps` encoding projects `10–30 MB` per 25 s clip (`30–360 MB` across the library), exceeding the `<= 6.2 MB`/clip offline APK target noted in `P6-OQ-025`. Pre-production must benchmark `H.264/HEVC` <= `1.2–1.5 Mbps` / `720p` or `540p` legible smartphone profiles before asset procurement.
5. **Status of `P16-C` & `P16-D`:**
   - Verified in `PpeDonningDoffingAnimationAssets.tsx` that Scene 2 (`ppe-donning-gown`) actually renders `<FrontGown />`, `<RearGown />`, and `<GownFasteningBows testID="gown-fastening-bows" />` cleanly matching `modules.ts` `altText`; however Scene 3 (`eye protection`) and Doffing Example 1 Scenes 5–9 remain static comparative frames awaiting human clinical/device visual review.
   - `P16-D` (`ImmediateExposureResponseAnimationAssets.tsx`) strictly avoids product brands and rinse timers pending `CR-Q02` / `C-1`, keeping clinical boundaries honest (`do not translate into video animation until blockers close`).

---

## 9. Exact Files Modified in Batch A8 & Rationale (Workstream G)

All code edits in Batch A8 were narrow, non-clinical, source-bounded, and verified by regression tests:

| # | File | Change Summary & Line References | Educational / Technical Rationale |
|---|---|---|---|
| 1 | [ConstructedRecallActivityRenderer.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ConstructedRecallActivityRenderer.tsx#L17-L188) | `+15/-0` lines: imported `FeedbackDetails`; extracted `feedbackText = activity.feedback`; rendered summary feedback + `<FeedbackDetails feedback={activity.feedbackSpec} />` exclusively after `modelVisible === true`. | Fixed critical runtime bug hiding authored `rationale`, `correctiveTakeaway`, `retryGuidance`, and `clinicalBoundary` on `A40 v1.3.3` and `M1-04 v1.2.2`. Preserves zero-save ephemerality and zero grading. |
| 2 | [ConstructedRecallActivityRenderer.test.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/__tests__/ConstructedRecallActivityRenderer.test.tsx#L281-L337) | `+62/-0` lines: added test verifying `feedback` & `feedbackSpec` stay hidden pre-reveal, render post-reveal, and vanish on clear/reset. | Prevents silent suppression of constructed-recall feedback in future edits. |
| 3 | [src/localization/index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts#L2967-L5882) | `+7/-7` lines: replaced spatial `left`/`right` copy in `academy.activity.matchingOneToOne` & `matchingReuseAllowed` (FR/EN/AR) with layout-neutral phrasing; harmonized `academy.search.type.glossary` AR (`'معجم'` -> `'مسرد'`). | `MatchingActivityRenderer` renders vertically stacked cards without left/right columns and flips in RTL; search type badge now matches `'مسرد الأكاديمية'`. |
| 4 | [academy-screens.test.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/academy-screens.test.tsx#L1909-L1938) | `+2/-2` lines: updated matching instruction text expectations (`Associez chaque élément à...`). | Keeps screen integration assertions aligned with layout-neutral matching UI text. |
| 5 | [modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) | `+290/-58` lines across 13 targeted edits: fixed `"ne concerne uniquement que"` -> `"ne concerne que"` (`M4-01`); stripped `(§7.3)` marker + balanced length/parallelism (`M3-01`); balanced lengths & removed hint echo (`M2-01`, `M1-01`, `M2-04`); removed left/right directions in matching `instructions`; deepened `M5-02` (`Amine`) & `M5-03` (`Leila`) scenarios from 3 nodes / 2 choices to 5 nodes / 6 choices with recovery & post-act follow-through strictly bounded by Guide p. 22 §8.3. | Eliminated French solecism, test-wise length/badge cues, and geometric RTL confusion while deepening M5 prevention reasoning without touching `M5-01 v1.2.1`, `A40 v1.3.3`, `M2-AR-SEMANTIC`, or held blockers. |
| 6 | [readiness.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/readiness.ts#L193-L2178) | `+6/-0` lines: added read-only `unregisteredSupplementaryLessonIds: string[]` to `AcademyReadinessAudit` and computed it in `getAcademyReadinessAudit()`. | Surfaces supplementary registration omissions (`lesson-active-retrieval-v1-1..v1-3`) programmatically without modifying registration or lifecycle states. |
| 7 | [readiness-audit.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts#L595-L611) | `+17/-1` lines: added assertions locking `unregisteredSupplementaryLessonIds`, non-pleonastic `M4-01`, cue-free `M3-01`, and `'مسرد'` Arabic search label. | Prevents regression of A8 fixes while keeping all A1–A7 invariant checks green. |

**Deliverable File Created (Strictly One Markdown Report):**
- `docs/SANAD_Academy_A8_Master_Execution_Dossier.md`

---

## 10. Post-Edit Verification & Validation Results

All checks listed below were executed **after the final source/test edit** and observed directly:

| Check | Exact Command Executed | Exit Code | Exact Observed Output & Scope |
|---|---|---|---|
| **Manifest & Readiness Audit Script** | `npx tsx "...\scratch\inspect_academy.ts" > "...\scratch\post_a8_inspect.json"` | `0` | `validationIssues: []`, `readinessIssues: []`; `lessons: 20` (`15 draft / 5 under_clinical_review`), `activities: 46` (`41 draft / 5 under_clinical_review`), `0` review-package version mismatches, `unregisteredSupplementaryLessonIds` accurately populated. |
| **Post-Edit Loader & MCQ Length Audit** | `npx tsx "...\scratch\post_a8_metrics.ts"` | `0` | `loadBundledAcademy({ locale })` returned `0` modules/lessons/activities/objectives/glossary/animations/supplementary across `fr`, `ar`, and `en` (`localeDeferred: true` warning on `en`); verified `FR/EN/AR` option length parity on all edited MCQs and `multi_select`. |
| **Pack Text & Leak Sweep** | `npx tsx "...\scratch\audit_a8_pack.ts" > "...\scratch\post_a8_pack_audit.txt"` | `0` | Confirmed zero unexpected learner-facing internal ID leaks (only governance-tracked `M4-01` `PMID 42962767` note & internal `glossaryTerms.terminologyReview` metadata fields); confirmed `5` nodes / `6` choices on `M5-02` & `M5-03` scenarios. |
| **Focused Academy & Localization Jest** | `npx jest src/features/academy src/localization --no-coverage --runInBand` | `0` | **`Test Suites: 24 passed, 24 total`; `Tests: 334 passed, 334 total`; `Snapshots: 0`; `52.158 s`.** All tests run inside Node/RNTL mocked React Native test environment (includes known pre-existing `act(...)` console warnings in `AcademyProgressScreen` / `OrderingActivityRenderer` during Reanimated mock timers). |
| **Full Repository Jest Suite** | `npm test -- --watchAll=false --runInBand` | `0` | **`Test Suites: 117 passed, 117 total`; `Tests: 1785 passed, 1785 total`; `Snapshots: 0`; `199.18 s`.** Covers Academy, localization, core DB/migrations, privacy, auth, notifications, and navigation specs in mocked Jest runtime (does **not** establish Android native APK, SQLite device driver, or hardware WebView/SVG layout behavior). |
| **TypeScript Static Check** | `npm run typecheck` (`tsc --noEmit`) | `0` | Zero TypeScript errors across the repository. |
| **Targeted Academy/Localization ESLint** | `npx eslint src/features/academy src/localization` | `0` | Zero errors, zero warnings. |
| **Full Repository ESLint** | `npm run lint` (`eslint .`) | `0` | `0 errors, 317 warnings` across unrelated pre-existing non-Academy files (`src/core/database/`, `src/features/aes-guardian/`, etc.). |
| **Git Diff Whitespace Hygiene** | `git diff --check` | `0` | Clean exit `0` (CRLF/LF line-ending conversion notices only on pre-existing files). |

---

## 11. Open Blockers, Remediation Specifications & Next Recommendations

### 11.1 Open Governance & Clinical Blocker Inventory (Preserved Strictly Untouched)

The live blocker register continues to track **`10` register entries / `13` atomic codes** across `CLINICAL_BLOCKED_ITEMS_REGISTER` (`CR-Q07`, `C-1`, `CR-Q02`, `CR-21 / CR-Q08` [`2` atomic codes], `G-1 / CR-10 & G-2` [`3` atomic codes], `H-1`, `M2-AR-SEMANTIC`, `PEAU-SAINE-LESEE`, `TN-OCC-ROLE-TERMINOLOGY`, `BARAKETI-DOI-CONFLICT`) alongside tracked non-register governance IDs (`P6-OQ-021`, `P6-OQ-022`, `P6-OQ-025`, `OWN-TRACK-A-GATE`, `OWN-META-GLOSSARY`, `OWN-A40-LEGACY`, `glossary.term1..14`, `law-2004-63 JORT`). Automated tests passing in A8 do **not** satisfy Tunisian clinical, bilingual FR/AR, legal/privacy (`Organic Law 2004-63 Art. 23`), or independent educational/editorial human review.

### 11.2 Concrete Remediation Specifications Pending Authorization

1. **A40 Registration & Legacy Retirement (`OWN-A40-LEGACY` + `OWN-TRACK-A-GATE`):** Execute the 3-step remediation specified in §7.2 (register `lesson-active-retrieval-v1-3` in `supplementaryLessonIds`, transition legacy `lesson-active-retrieval` `v1.0.0` + children to `withdrawn`, decide parent-module gate `P6-OQ-021`, strip `"— brouillon"` draft marker upon editorial approval).
2. **`P15-V1` Safe-Zone & Asset Revision Spec (Preproduction):**
   - Shift centered handrub subject framing upward out of `y = 885.6..972` so the bottom `18%` subtitle scrim (`y = 885.6..1080`) never covers wrists or fingertips.
   - Replace static reused hand SVG silhouettes in `HandHygieneAnimationAssets.tsx` with reciprocal bilateral hand pairs, visible finger-interlacing (Step 3), flexed interlocked finger backs (Step 5), clasped rotating thumb (Step 6), and clasped fingertips inside opposite palm (Step 7).
   - Benchmark smartphone MP4 export bitrate (`<= 6.2 MB`/clip per `P6-OQ-025`) before motion vendor contracting.
3. **`M1-04`, `M4-01` & `M5-03` Editorial Tightening Candidates (Next Non-Blocked Polish / Wave 3):**
   - Simplify learner-facing `M4-01` `reference_card` text so raw bibliographic metadata (`"PMID 42962767 ... écart de DOI en attente..."`) moves cleanly into reviewer metadata while retaining plain attribution (`Guide + Baraketi et al., 2026 — portée en vérification`).
   - Balance MCQ option lengths in `M1-04` (`activity-aes-factual-reporting`, `activity-aes-reporting-filing-boundary`), `M5-03` (`activity-prevention-sharps-workspace`), and (if authorized post-freeze) `M5-01 v1.2.1`.
   - De-densify `485–597` FR char sections across `M1-01`, `M1-03`, `M3-01`, `M4-01`, `M5-01..03` and diversify `M1-02` vs `M2-01` so learners do not read the same tubing eye-splash story twice.

### 11.3 Recommended Next Execution Batch (A9 / Reviewer Hand-Off)

1. **Owner Sign-Off Cycle:** Resolve `OWN-A40-LEGACY`, `OWN-META-GLOSSARY` (disposing the `9` UI meta-glossary candidates while retaining `term-retrieval`), `OWN-TRACK-A-GATE`, `P6-OQ-021`, `P6-OQ-022` (viral comparison placement inside 4 core M1 slots), and `P6-OQ-025` (offline video bitrate cap).
2. **Evidence Archival & Primary Verification:** Download and verify primary PDFs/full texts for WHO Handrub 2009, WHO PEP 2024, CDC PPE Example 1, *Baraketi et al. 2026* (resolving the AJIC DOI under `PMID 42962767`), *Manuel PCI Tunisie 2022*, *Circulaire 35/92*, and official *JORT* copies.
3. **External Human Review Wave:** Dispatch `17` version-matched `lessonReviewPackages` across named Tunisian clinical reviewers, qualified FR/AR bilingual nurses/terminologists (`M2-AR-SEMANTIC`, `CR-Q07`, `M3-01 VHB` AR omission, `M2-02` `"الإشارة المرجعية"`, `percutaneous` Arabic consensus), legal/privacy reviewers (`Organic Law 2004-63`), and nursing educators.
4. **Wave 3 Clinical Production (Strictly Post-Ruling):** Reconstruct `M2-02` and author `M2-03`, `M3-02..04`, and `M4-02..04` (`ordering` + `scenario_branch`) only after `C-1`, `CR-Q02`, `H-1`, `G-1`, and `G-2` receive written clinical sign-off.
