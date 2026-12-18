# SANAD — A0: Academy Forensic Inventory & Content Readiness Report

**Audit date:** 2026-12-10  
**Repository:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Mode:** Strictly READ-ONLY forensic discovery and readiness audit (zero source, pack, database, dependency, Gradle, publication, or Git mutations; zero builds or APK installs executed)  
**Authoritative deliverable:** `docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md`

---

## Epistemic Legend

Every substantive finding in this report distinguishes:
- **Verified fact:** Directly observed in live repository files, Node introspection outputs, or emulator PNG/XML captures inspected during A0.
- **Evidence and file/location:** Exact repository path, line range, or captured artifact filename.
- **Inference:** Technical or editorial conclusion derived logically from verified facts without inventing external facts.
- **Recommendation:** Bounded next-step remediation or architectural action preserving SANAD frozen decisions.
- **Unresolved issue:** Open evidence gap, missing document, unexecuted human approval, or external decision outside repository authority.

---

## 1. Executive Summary

- **Verified fact:** On Android Hermes, the entire live SANAD Academy currently **fails content validation at runtime** (`AcademyContentLoadError: Academy content validation failed`) and displays an empty/error state across Landing, Search, Favorites, Progress, and Missions, renders a **blank content frame** on `AcademyRevisionScreen`, and throws a **React Native RedBox crash** on `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen` (`AcademyGlossaryScreen`).
  - **Evidence:** `src/features/academy/validation.ts:66-74, 1152-1154`; `node_modules/react-native/Libraries/Blob/URL.js:117-119, 141-143`; `src/features/academy/screens/AcademyFavoritesEntryScreens.tsx:62, 91`; `src/features/academy/screens/AcademyRevisionScreen.tsx:27, 45-55`; `docs/screenshots/SANAD_CURRENT_APP_FULL_2026-12-10/53-academy-landing-ar-light.png`, `54-academy-search-ar-light.png`, `55-academy-glossary-ar-light.png`, `56-after-academy-glossary-back.png`, `57-after-glossary-redbox-dismiss.png`; `docs/screenshots/SANAD_N6_ANDROID_ACCEPTANCE/28_AcademyLanding_fr_dark_load-error_current-source.png`, `29_AcademySearch_fr_dark_load-error_current-source.png`.
- **Verified fact (Root Cause of the 11 "Invalid URLs" Blocker):** All **11** `sourceReferences` in `src/features/academy/modules.ts` already hold syntactically valid `https://` URLs and pass Node/Jest validation with **0 validation errors** (`validateAcademyContent` returns `[]` in Node). They fail **only on React Native Android Hermes** because `isValidHttpsUrl` (`src/features/academy/validation.ts:66-74`) calls `new URL(value)` and reads `parsed.protocol` and `parsed.hostname`. React Native `0.76.9` has no `react-native-url-polyfill` in `package.json`, and its built-in `URL` getters throw `Error('URL.protocol is not implemented')` and `Error('URL.hostname is not implemented')`. The earlier N6 report misattributed this runtime polyfill failure to invalid source URLs.
  - **Evidence:** `package.json`; `node_modules/react-native/Libraries/Blob/URL.js:117-119, 141-143`; `src/features/academy/validation.ts:66-74`; `docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md:9, 113, 136`.
- **Verified fact (Live vs. Historical Content Counts):** Historical assumptions (`5 modules, ~19 lessons, 6 activity types, 12 substantive drafts, 7 placeholders, 14 activities, 28 glossary terms`) and the 2026-12-09 `SANAD_ESPACEEducatif_COMPLETE_TECHNICAL_EDUCATIONAL_AUDIT.md` claims (`5 published core modules`, `~48 lessons`, `100+ activities`, `50+ glossary terms`, `Expo SDK 51`, `AsyncStorage`) are **stale or factually false** against the live pack (`src/features/academy/modules.ts`):
  - **Modules:** `5` raw (`0` published; all `5` are `'draft'`).
  - **Lessons:** **`20`** authored `AcademyLesson` objects in `pack.lessons` + **`7`** unauthored ID-only placeholder entries in `module.lessonIds` / `module.plannedLessonIds` (`27` lesson slots/objects total: `12` substantive core lessons + `7` unauthored core slots = `19` core curriculum slots; plus `8` supplementary lessons: `5` registered in `supplementaryLessonIds` and `3` unregistered draft successors `v1-1`/`v1-2`/`v1-3`). Authored lesson statuses are **`1` `published`** (`lesson-active-retrieval` v1.0.0, supplementary, non-clinical), **`10` `under_clinical_review`** (`6` core + `4` supplementary), and **`9` `draft`** (`6` core + `3` unlisted supplementary).
  - **Objectives:** `20` (`1` `published`, `10` `under_clinical_review`, `9` `draft`).
  - **Activities:** **`27`** (`1` `published`, `10` `under_clinical_review`, `16` `draft`) across **`7` instantiated types** in `modules.ts` (`mcq`: 14, `true_false`: 4, `scenario_branch`: 3, `image_hotspot`: 3, `multi_select`: 1, `ordering`: 1, `constructed_recall`: 1), out of **`8` supported activity types** in `src/features/academy/activities.ts` (`matching` has `0` bundled items). All `3` `image_hotspot` activities are orphaned (no parent lesson or objective).
  - **Glossary terms:** `28` (`14` `under_clinical_review`, `14` `draft`, **`0` published**; `0` visuals; `19` missing `sourceReferenceIds`; `0` linked to lessons). Separate from `HelpGlossaryScreen.tsx` (`14` static i18n workflow/AES terms).
  - **Educational animations:** `3` (`21` total scenes; all `3` animations `under_clinical_review`, all `21` scenes `clinicalReviewStatus: 'pending'`).
  - **Source references / Claim mappings / Review packages:** `11` source references (`1` active when filtered for published-only), `16` claim-source mappings, `16` lesson review packages.
- **Inference:** Even after fixing the two Android runtime defects (`URL` validation and synchronous render throws), a user opening SANAD Academy in production (`published`-only mode) will still see **`0` core modules, `0` core lessons, `0` glossary terms, `0` animations, and only `1` supplementary study-method micro-lesson** (`lesson-active-retrieval` + `1` Roediger & Butler reference) because zero AES curriculum content has received named clinical, bilingual, or editorial publication approval.
- **Recommendation:** Execute small, strictly gated engineering stabilization batches (A1: Android `isValidHttpsUrl` fix + elimination of synchronous `loadBundledAcademy()` in `AcademyFavoritesEntryScreens.tsx` + `AcademyRevisionScreen` load/retry view + `PublicAcademyRoute` union fix) **before** or **in parallel with** editorial/source remediation and formal Tunisian clinical/FR-AR human review batches for non-clinical (`M1-L4`, `M5-L1`, `v1.3.1`) and clinical-bounded content. Do not bypass the published-only gate or fabricate approvals.

---

## 2. Documents Consulted and Missing Documents

### 2.1 Documents Located and Consulted

| Document / Collection | Path | Scope & Contribution to A0 | Reliability / Status |
|---|---|---|---|
| **SANAD Prompt Engineering Standard** | `.agents/skills/sanad-prompt-standard/SKILL.md` | Prompt structure, preservation, evidence rules, stop/do-not-auto-advance mandates | Authoritative local skill |
| **Master Research File Inventory** | `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md` | Inventory of Programmes II, III, IV, ZIP archive, evidence gap on Programme I | Current research index |
| **Master Research Synthesis** | `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Authoritative PFE title, 3 pillars, Option A, Architecture D, resolved contradictions | Authoritative (Nov 29) |
| **Master Requirements & Decision Register** | `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | `REQ-P0-01`–`REQ-P3-04`, `ARCH`/`ADR`/`CLIN`/`TECH`/`EDU`/`PFE`/`LEGAL` | Authoritative |
| **Research Consolidation Executive Handover** | `docs/research/master-synthesis/SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md` | Main research handover status (final post-consolidation), 8 Q&A baseline | Final handover |
| **Master Evidence & Source Register** | `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | `EV-*` C1–C10 evidence classes, `EV-INAC-001..005`, `BIB-01..14` corrections | Authoritative |
| **Clinical Content & Validation Register** | `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Clinical conflicts (`C-1`, `CR-Q02`, `H-1`, `S12`), `CR-01..22`, 30-term FR/AR lexicon, R1–R12 rules | Authoritative |
| **Approved Scope Candidate & Roadmap** | `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Stages 1–5+ boundaries and exclusions | Authoritative |
| **Batch 01 Product Decision Register** | `docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md` | Frozen `PD-01`–`PD-15`, `OD-01`–`OD-05`, `TD-01`–`TD-15` | Frozen owner authority |
| **Batch 01 Clinical Approval Package** | `docs/SANAD_BATCH_01_CLINICAL_AND_INSTITUTIONAL_APPROVAL_PACKAGE.md` | `CD-01`–`CD-25` pending clinical approval package | Pending external clinician |
| **Programme IV Master Report** | `docs/research/SANAD_Programme_IV_Master_Research_Report.md` | Educational science systems, retrieval/metacognition, 7-bucket audit | Authoritative research |
| **Academy Learning Engine Compendium** | `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Consolidated learning engine, resolved 8 internal Academy conflicts | Authoritative research |
| **Whole App Legal Synthesis** | `docs/SANAD_WHOLE_APP_RESEARCH_CONSOLIDATED_FINDINGS_REGISTER.md` | Batches 05C–05G, Tunisian legal synthesis (`LDR-001`–`012`, Loi 2004-63) | Authoritative legal review |
| **Academy Research-to-Product Audit & QC** | `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`, `docs/SANAD_ACADEMY_FINAL_MASTER_AUDIT_QC_REVISION.md` | `F01–F60`, `EF-01–42`, 8 learner journeys, IA/schema design | Historical research baseline |
| **Academy Wave 2 Suite & Final Handoff** | `docs/SANAD_ACADEMY_W2_A..H_*.md`, `docs/SANAD_ACADEMY_WAVE_2_FINAL_HANDOFF.md` | 12 substantive + 7 placeholder baseline, M2 Arabic bug, provenance checks | Pre-P14/P25 baseline |
| **Academy Batch Reports A1–A40 (focused)** | `docs/SANAD_ACADEMY_BATCH_A8_*`, `A18_*`, `A20_*`, `A34_*`, `A39_*`, `A40_*` | Source verification, A18 adjudication, A20 closure, A34 stop, v1.3.1 candidate | Current batch records |
| **Post-Wave-2 Feature Reports** | `docs/SANAD_P14_*`, `P16_*`, `P18_*`, `P19_*`, `P22_*`, `P23_*`, `P25_*`, `P28_*` | Scenario, animations, tracker, search, favorites, glossary visuals, hotspot, practice | Current implementation docs |
| **Visual/Workflow & N6 Reports** | `docs/SANAD_VISUAL_INTERACTION_BATCH_E25..E28_*`, `E34_*`, `W3_D_*`, `W4_*`, `SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md` | First-aid clinical gating, Academy entry integration, Android N6 findings/blocks | Current UI/Android records |
| **Primary Evidence Texts & PDFs** | `docs/evidence/sources/a8/guide-national-aes-tunisie-2025.{pdf,txt}`, `dssb-pnls-arv-tunisie-2020-server-2022.{pdf,txt}`, `docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf` | Tunisian Guide AES 2025, DSSB ARV 2020/2022, Organic Law 2004-63 INS copy | Verified primary artifacts |
| **Screenshots & Manifests** | `docs/screenshots/SANAD_CURRENT_APP_FULL_2026-12-10/*`, `docs/screenshots/SANAD_N6_ANDROID_ACCEPTANCE/*`, `docs/screenshots/SANAD_FULL_UI_AUDIT_GROUND_ZERO/MANIFEST.md`, `docs/workflow screenshots and testing/*`, `docs/SANAD_P25_RENDERED_ACTIVITIES/*`, `docs/SANAD_P16_E_INTEGRATED_CONTACT_SHEET.png`, `docs/SANAD_P14_BRANCHING_SCENARIO_CONTACT_SHEET.png` | Genuine Android Metro captures + browser-mock contact sheets | Direct visual evidence |
| **Third-Party AI Audit (Discredited)** | `docs/SANAD_ESPACEEducatif_COMPLETE_TECHNICAL_EDUCATIONAL_AUDIT.md` | 2026-12-09 audit with multiple factual falsehoods (`~48 lessons`, `100+ activities`, `50+ glossary terms`, `5 published modules`, `Expo SDK 51`, `AsyncStorage`) | **Factually unreliable** — do not cite as source of truth |

### 2.2 Unavailable / Missing Materials (Explicitly Recorded, Not Reconstructed)

| Missing Material | Verified Evidence of Absence | Impact on A0 Audit |
|---|---|---|
| **Research Programme I** | Confirmed missing in `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`, `A8`, `A18`, `A20`, `A34`, `A39`, `P25`, and `P14`. | No Programme I requirement is reconstructed; all P0–P3 decisions trace solely to Programmes II–IV, Batch 1, and Master Synthesis. |
| **N6-R1 Record** | `rg` across `docs/` for `N6-R1`, `N6_R1`, and `N6R1` returned 0 matches (`SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md` exists, no `N6-R1` follow-up record exists). | N6 disposition is taken solely from `SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md` and live code/screenshots. |
| **"Prompt Claude For UX Ideas" (3 transcripts)** | Explicitly documented absent in `docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md:25`. | UX decisions are anchored to consolidated synthesis and live visual interaction batches (`E10`–`E34`, `N5`, `N6`). |
| **`docs/academy-review` Directory Contents** | Directory check returned `0` files. | No external reviewer sign-off pack exists outside `modules.ts` `lessonReviewPackages` and `A40` template. |
| **Primary Full Texts for Cited Clinical/Research Sources** | **INRS AA 775** (404/generic page per A18), **CHU Monastir** (redirects to homepage per A18), **ANSI Z358.1** (403 store wall per A18), **Braiki (2019)**, **Tlili et al. (2020/2022)**, **Baraketi et al. (2026)**, **Roediger & Butler (2011)** — no full PDFs bundled locally; **WHO 2009 / CDC PPE / WHO PEP 2024** URL-verified in batch logs, not locally archived in `docs/evidence/sources/`. | Blocks direct clause verification and primary-text clinical sign-off where cited claims rely on these sources. |
| **Populated Live-Academy Emulator Screenshots** | Because Android Hermes rejects all 11 URLs, no Android device capture shows populated `AcademyModuleScreen`, `AcademyLessonReaderScreen`, `AcademyGlossaryScreen`, `AcademySearchScreen`, `AcademyProgressScreen`, `AcademyMissionsScreen`, `AcademyPracticeScreen`, or `AcademyRevisionScreen`. | Visual UX on populated Academy screens is assessed via source inspection + historical W2 PNGs (`26`, `27`) + mocked/browser renders (`P16_E`, `P25`, `P14`), leaving native Android SVG/hotspot touch behavior unverified on-device. |

---

## 3. Repository Baseline and Preservation Statement

- **Working directory:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- **Active branch:** `migration/aes-guardian`
- **HEAD commit:** `6613859de9978f0de6ad048cfd758fcd26a70a35` (*`feat: add Batch 05D Tunisian legal reconstruction plan and source documents`*, 2 commits ahead of `origin/migration/aes-guardian` at `31b5582`). All Academy work from A1–A40, W2–W4, P14–P28, and N1–N6 sits uncommitted in the working tree.
- **Git porcelain v1 (`-uall`) baseline (`1,014` total entries; `0` staged):**
  - Staged: `0`
  - Unstaged modified (` M`): `154`
  - Unstaged deleted (` D`): `1` (`src/assets/images/welcome/sanad-welcome-illustration.png`)
  - Untracked (`??`): `859`
- **Android / Gradle state on disk:**
  - `android/app/build/`, `android/build/`, `android/.gradle/`, and `node_modules/` all exist on disk.
  - Exactly **10** pre-existing tracked cache files under `android/.gradle/` show ` M` (per N6 preservation disclosure: `checksums.lock`, `executionHistory.bin`, `executionHistory.lock`, `fileHashes.bin`, `fileHashes.lock`, `resourceHashesCache.bin`, `buildOutputCleanup.lock`, `outputFiles.bin`, `file-system.probe`, `buildLogic.lock`).
  - `android/app/build.gradle` contains ` M` adding `implementation("androidx.biometric:biometric:1.1.0")`; `AndroidManifest.xml`, `MainApplication.java`, `SanadHapticsModule.java` are modified (` M`), and 9 untracked Android Java/XML files exist (`SanadBiometric*`, `SanadLocalNotifications*`, `SanadPdfExporter*`, `sanad_p17_file_paths.xml`).
  - Fresh debug APK per N6 (`C:\N6proj\...`, built earlier outside repo) crashes on launch with `RNSVGPath` view config error; legacy repo APK (`152,788,238` bytes) served Metro captures.
- **Academy-related modifications & untracked inventory:**
  - Tracked modified Academy core/screens/tests: `src/features/academy/` (`activities.ts`, `index.ts`, `learner-progress.ts`, `loader.ts`, `missions.ts`, `modules.ts`, `search-index.ts`, `search-utils.ts`, `types.ts`, `usePublishedAcademy.ts`, `validation.ts`, `screens/AcademyGlossaryScreen.tsx`, `AcademyLessonReaderScreen.tsx`, `AcademyMissionsScreen.tsx`, `AcademyModuleScreen.tsx`, `AcademyProgressScreen.tsx`, `AcademySearchScreen.tsx`, 8 files under `activities/`, 5 test suites) plus `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`, `AccessScreen.tsx`, `HelpGlossaryScreen.tsx`, `NurseJourneyScreens.tsx`, `src/navigation/AppNavigator.tsx`, `academy-access.ts`, `routes.ts`, `src/localization/index.ts`.
  - Untracked Academy files: 4 animation asset modules + 3 asset reference modules, `components/{AcademyEducationalAnimationRenderer,AcademyFavoriteToggle,AcademyGlossaryVisual}.tsx`, `activities/{ActivityHintToggle,ConstructedRecallActivityRenderer,FeedbackDetails,ImageHotspotActivityRenderer,image-hotspot-utils,ordering-utils}.tsx|ts`, `screens/{AcademyFavoritesEntryScreens,AcademyFavoritesScreen,AcademyPracticeScreen,AcademyRevisionScreen}.tsx`, `educational-animation-assets.tsx`, `favorite-eligibility.ts`, `favorites.ts`, `glossary.ts`, `practice.ts`, `preview.ts`, `visual-assets.ts`, plus 10 untracked Academy unit/component test files.
- **Preservation Confirmation:** During A0, **zero** existing tracked or untracked files were edited, deleted, moved, formatted, staged, or committed; **zero** `.gradle` cache files were touched; **zero** Gradle/Android builds, dependency installs, Jest cache writes, database writes, URL edits, or publication changes occurred. Only this single report (`docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md`) was written (and temporary scratch JSON analysis saved outside the repo in `<appDataDir>/brain/<conversation-id>/scratch/`).

---

## 4. Academy Route and Architecture Map

### 4.1 Entry Points & Access Isolation

- **Independent Guest Entry (`AccessScreen.tsx:62-67`):** Tapping `access.academy` calls `enterGuest()`, clears role selection, and navigates directly to `'academy'`. `AppNavigator.tsx:120-124, 199-215` enforces `canGuestEnterRoute`: any attempt by a guest to enter clinical/internal routes resets root back to `'academy'`.
- **Authenticated Entries:**
  - `NurseHomeScreen` (`src/features/aes-guardian/screens/NurseJourneyScreens.tsx:309-315`): card `nurse-home-academy` navigates to `'academy'`.
  - `NurseEducationHomeScreen` (`NurseJourneyScreens.tsx:386-399`, Education bottom tab in `AesGuardianTabNavigator.tsx:53`): presents two cards — Card 1 (`nurse-education-glossary`) navigates to **`helpGlossary`**, and Card 2 (`nurse-education-academy`) navigates to **`academy`**.
  - `ClinicianModeHomeScreen` (`NurseJourneyScreens.tsx:1184-1190`): card `clinician-mode-academy` navigates to `'academy'`.
  - `HelpGlossaryScreen` (`HelpGlossaryScreen.tsx:143-147`): embeds 5 Academy quick-links (`academy`, `academySearch`, `academyGlossary`, `academyPractice`, `academyFavorites`). Notice `PublicAcademyRoute` in `src/navigation/academy-access.ts:4-14` lists 10 routes (`academy`, `academyModule`, `academyLesson`, `academyGlossary`, `academyFavorites`, `academyProgress`, `academyMissions`, `academySearch`, `academyPractice`, `helpGlossary`) and **omits `'academyRevision'`** from the `PublicAcademyRoute` union type even though `ROUTE_ACCESS_INVENTORY` (`L46`) classifies `'academyRevision': 'PUBLIC_ACADEMY'`! All 11 Academy routes (`AppNavigator.tsx:259-268`) mount unconditionally with `options={{ headerShown: false }}`.

### 4.2 Complete Route-by-Route Inventory

| Route Name & Entry | Mounted Component (`AppNavigator.tsx`) | Data Dependencies & Loader | Loading / Ready / Empty / Error / Retry Behavior | Back Navigation | RTL & Theme | Sync Render Throw Risk | Preview Mode Support |
|---|---|---|---|---|---|---|---|
| **`academy`** (`AccessScreen`, Nurse Home, Education Tab, Clinician Home, Help) | `AcademyLandingWithFavoritesScreen` (`AcademyFavoritesEntryScreens.tsx:44-56`) wrapping `AcademyLandingScreen` (`aes-guardian/screens/AcademyLandingScreen.tsx`) | `usePublishedAcademy({ previewPack })` -> `loadBundledAcademy` / `loadPublishedAcademyContent`; `useAcademyProgressStore`; `getRevisionRecommendations`; `useAcademyAccessStore`; `useAcademyFavoritesStore` | Spinner (`AcademyLoadStateView`), Ready (modules/supplementary/dashboard), Empty (`academy.empty.title` when 0 modules, still renders supplementary card if published), Error + Retry (`AcademyLoadStateView`). **Defect:** 5 nav buttons + Preview CTA + pinned green Favorites footer always stay visible above/below spinner or error card! | Calls `exitGuest()` if guest -> `canGoBack() ? goBack() : navigate('aesAccess' / 'aesGuardianWorkspace')` | Full (`useLayoutDirection`, `useAesThemePalette`) | **No** (wrapper has no sync load; `AcademyLandingScreen` uses `usePublishedAcademy`) | **Partial:** Accepts `{ preview }`, passes to `academyModule`, `academyLesson`, `academyPractice`, `academyRevision`; **drops** on Search/Glossary/Progress/Missions (`AcademyLandingScreen.tsx:420-475`) |
| **`academyModule`** (`{ moduleId, preview? }`) | `AcademyModuleScreen.tsx` (`242 lines`) | `usePublishedAcademy({ previewPack })`, `getAcademyProgressSnapshot`, `getObjectiveDisplayState` | Loading/Error+Retry (`AcademyLoadStateView`), Ready (objectives + `getPublishedModuleLessons`), Empty (`academy.module.noLessons` or `academy.module.notFound`). **Note:** `module.objectiveIds.map` (`L136-138`) does not check `objective.status === 'published'` explicitly (relies on `filterActiveAcademyContent`). | `canGoBack() ? goBack() : navigate('academy', { preview })` | Full | **No** | **Yes** (`preview`) |
| **`academyLesson`** (`{ moduleId, lessonId, preview?, revision?, objectiveId? }`) | `AcademyLessonWithFavoriteScreen` (`AcademyFavoritesEntryScreens.tsx:58-85`) wrapping `AcademyLessonReaderScreen.tsx` (`794 lines`) | Wrapper calls **`loadBundledAcademy({ locale })` synchronously in `useMemo`**! Inner reader uses `usePublishedAcademy({ previewPack })`, `recommendNextAcademyStep`, `useAcademyProgressStore`, `Linking` | **Wrapper throws uncaught `AcademyContentLoadError` during render before inner `AcademyLoadStateView` can mount!** Inside reader: handles loading/error/retry, unavailable/missing lesson, renders sections (`image` always placeholder), activities, animations (`status !== 'published'` gated), sources (`AcademySourceCard` uses regex, not `new URL`). | Inner `back`: `canGoBack() ? goBack() : navigate('academyModule' / 'academy')` | Full inner; wrapper does not pass RTL text helpers (`AcademyFavoriteToggle` only) | **YES (CRITICAL):** Synchronous `loadBundledAcademy()` inside `AcademyLessonWithFavoriteScreen:62` throws RedBox when validation fails! | Inner `preview` yes; wrapper ignores `preview`/`revision` cleanly only if loader doesn't throw first! |
| **`academyGlossary`** (`{ termId? }`) | `AcademyGlossaryWithFavoriteScreen` (`AcademyFavoritesEntryScreens.tsx:87-113`) wrapping `AcademyGlossaryScreen.tsx` (`248 lines`) | Wrapper calls **`loadBundledAcademy({ locale })` synchronously in `useMemo`**! Inner uses `usePublishedAcademy()`, `getPublishedAcademyGlossaryTerms` | **Wrapper throws uncaught `AcademyContentLoadError` during render (reproduced RedBox in `56` & `57`)!** Inner handles loading/error/retry, list empty (`academy.glossary.empty`), search noResults, detail unavailable. | Inner `back`: clears `selectedTerm` or `canGoBack() ? goBack() : navigate('academy')` | Full inner | **YES (CRITICAL):** Synchronous `loadBundledAcademy()` inside `AcademyGlossaryWithFavoriteScreen:91` causes live RedBox crash on Android! | **No** |
| **`academyFavorites`** | `AcademyFavoritesScreen.tsx` (`221 lines`) | `usePublishedAcademy()`, `useAcademyFavoritesStore`, `getVisibleAcademyFavorites` | **Fixed in N6:** now uses `usePublishedAcademy` + `AcademyLoadStateView` on non-ready, Ready `FlatList` + Empty card. **UI Inconsistency:** `<AesScreenHeader>` is rendered ONLY in loading/error state; Ready state replaces it with an inline title + custom `academy-favorites-back` button (`L130-152 vs L159-166`). | Non-ready header `canGoBack() ? goBack() : navigate('academy')`; ready inline button same | Full | **No** (fixed in N6) | **No** |
| **`academySearch`** | `AcademySearchScreen.tsx` (`226 lines`) | `usePublishedAcademy()`, `buildAcademySearchIndex`, `searchAcademyIndex`, `useAcademyFavoritesStore` | Loading/Error+Retry (`AcademyLoadStateView`), Ready (search input hidden during non-ready!), Empty (`noPublishedContent` when `index.length === 0`, `noResults` on miss). Dispatches `module`, `lesson`, `glossary`, `mission` (`module`/`lesson` routes). | `canGoBack() ? goBack() : navigate('academy')` | Full | **No** | **No** |
| **`academyProgress`** | `AcademyProgressScreen.tsx` (`457 lines`) | `usePublishedAcademy()`, `useAcademyProgressStore` (RAM-only), `getAcademyLessonProgressStatus` | Loading/Error+Retry (`AcademyLoadStateView`), Ready (segmented bar + modules + supplementary + Reset Alert dialog), Empty (`academy.progress.empty`). **Semantic note:** marks lesson `'completed'` even if activities ended `'incorrect'` or `'ungraded'`. | `canGoBack() ? goBack() : navigate('academy')` | Full | **No** | **No** |
| **`academyMissions`** | `AcademyMissionsScreen.tsx` (`234 lines`) | `usePublishedAcademy()`, `buildAcademyMissions`, `buildAcademyLearningSuggestions`, `useAcademyProgressStore` | Loading/Error+Retry (`AcademyLoadStateView`), Ready (session notice + mission cards + glossary suggestion cards), Empty (`academy.missions.emptyTitle`). | `canGoBack() ? goBack() : navigate('academy')` | Full | **No** | **No** |
| **`academyPractice`** (`{ preview? }`) | `AcademyPracticeScreen.tsx` (`240 lines`) | `usePublishedAcademy({ previewPack })`, `getPracticeEligibleQuestions`, `shufflePracticeQuestions` | Loading/Error+Retry (`AcademyLoadStateView`), Empty (`academy.practice.emptyTitle`), Ready (shuffles eligible MCQ/TF/MS/Ordering/Matching/Hotspot, excludes scenario & constructed_recall per `practice.ts`), Finished card (`restart` / `leave`). | `canGoBack() ? goBack() : navigate('academy', { preview })` | Full | **No** | **Yes** (`preview`) |
| **`academyRevision`** (`{ preview? }`) | `AcademyRevisionScreen.tsx` (`191 lines`) | `usePublishedAcademy({ previewPack })`, `useAcademyProgressStore`, `getRevisionRecommendations` | **DEFECT (Missing Error/Loading/Retry UI):** `L27` omits `retry`; `L45-55` renders ONLY `<AesScreenHeader>` with **empty blank canvas** when `state.status !== 'ready'`! Ready renders empty card (`academy.revision.emptyTitle`), unavailable activity card (`assessmentActivityIds[0]` missing lesson), or recommendation card. | `canGoBack() ? goBack() : navigate('academy', { preview })` | Full | **No** (but silently renders blank screen on error!) | **Yes** (`preview`) |
| **`helpGlossary`** (Sister non-Academy reference) | `HelpGlossaryScreen.tsx` (`805 lines`) | Static `HELP_SECTIONS` (8) + `GLOSSARY_ITEMS` (14) via `src/localization/index.ts`; NOT `BUNDLED_ACADEMY_CONTENT` | Immediate Ready (no Academy loader, no network/pack dependency); Tab 1 Help + Academy quick links, Tab 2 Search + Category chips (in `nurseMode`, locks to `exposure` only = 4 of 14 terms!). | Top header & bottom button: `canGoBack() ? goBack() : navigate(isGuest ? 'academy' : 'aesGuardianWorkspace')` | Full (`useLayoutDirection`, `useTheme`) | **No** | N/A |

### 4.3 Loader Consolidation & Validation Architecture Findings

1. **Duplicate / divergent validation logic (`validation.ts` vs `AcademyLessonReaderScreen.tsx`):**
   - `validation.ts:66-74` validates `source.url` via `new URL(value)` and checks `parsed.protocol === 'https:' && Boolean(parsed.hostname)`. That **throws on React Native Hermes** (`node_modules/react-native/Libraries/Blob/URL.js:117-143`), even though `AcademySourceCard` (`AcademyLessonReaderScreen.tsx:655`) already uses the RN-safe regex `/^https:\/\/[^\s]+$/i` (`validation.ts:67` already runs the same regex first before `new URL`!).
2. **`filterActiveAcademyContent` vs. `loadPublishedAcademyContent` split (`validation.ts:1355-1419` vs. `loader.ts:36-59`):**
   - `filterActiveAcademyContent` omits `supplementaryLessonIds` from its returned object; `loadPublishedAcademyContent` only preserves `supplementaryLessonIds` accidentally via `...sourcePack`. Calling `buildAcademySearchIndex(filterActiveAcademyContent(pack), locale)` returns **`0` items** (verified in Node), whereas `loadBundledAcademy().pack` returns `2` items (`lesson:lesson-active-retrieval`, `reference:source-roediger-butler-2011`).
3. **Synchronous `useEffect` disguised as async hook (`usePublishedAcademy.ts:67-78`):**
   - `usePublishedAcademy` catches `AcademyContentLoadError` and transitions to `{ status: 'error' }`, **re-throwing any other `Error`** (`L76`), while wrapper components `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen` still call `loadBundledAcademy` synchronously in render (`useMemo`), defeating the hook completely.
4. **Session-only RAM state coupling (`learner-progress.ts` & `favorites.ts`):**
   - Both Zustand stores hold pure RAM state (lost on app restart/kill), yet `learning-engine.ts:27-29` computes UTC intervals `[1, 3, 7, 21]` days and `learner-progress.ts:363` silently drops `recordMeaningfulRevision` when `dueTime > attemptTime`, meaning spaced-repetition intervals >= 1 day can almost never become due within a single mobile app session unless system clocks advance.
5. **Dual-path glossary visual & source display gaps:**
   - `AcademyGlossaryScreen.tsx:145-149` prints only `source.title` (missing clickable URL, local artifact label, evidence classification, and limitations available in `AcademyLessonReaderScreen`'s `AcademySourceCard`).

---

## 5. Verified Content Inventory and Counts

### 5.1 Live Counts vs. Historical Baselines

| Entity Category | Earlier Historical Reference / Wave 2 | Discredited `SANAD_ESPACEEducatif` Audit (Dec 9) | **Live `modules.ts` Raw Count** | **Live `loadBundledAcademy()` Published Active Count** | **Live `PREVIEW_ACADEMY_CONTENT` Count** | Explanation of Variance |
|---|---:|---:|---:|---:|---:|---|
| **Content Packs** | 1 | 1 + preview | **1** (`published`, v1.0.0) | **1** | **1** (`preview-1`) | Pack root published on 2026-12-03 (`SANAD-A5-*`). |
| **Core Modules** | 5 | 5 (`published`) | **5** (all `draft`) | **0** | **1** (synthetic) | Dec 9 audit falsely claimed all 5 modules are published. |
| **Authored Lesson Objects (`pack.lessons`)** | ~19 (12 substantive + 7 placeholders) | ~48 (`published`) | **20** (12 core + 8 supp.) | **1** (`lesson-active-retrieval`) | **3** | Post-Wave 2 added P14 scenario + 3 P16 animation lessons + v1.1/v1.2/v1.3.1 candidates = 8 supplementary (`12 + 8 = 20` objects). |
| **ID-Only Planned Core Slots (`plannedLessonIds`)** | 7 | N/A | **7** (IDs in `modules`, no object in `pack.lessons`) | **0** | **0** | `1 + 3 + 3 = 7` slots exist only as ID strings inside M2 (`-03`), M3 (`-02..04`), M4 (`-02..04`). |
| **Learning Objectives** | ~12–19 | N/A | **20** (`1` pub, `10` review, `9` draft) | **1** | **3** | 1 objective per authored lesson object (`12` core + `8` supp.). |
| **Activity Types Supported (`activities.ts`)** | 6 | 8 | **8** (`matching` has 0 items) | **1** (`mcq`) | **2** (`tf`, `mcq`) | P14 added `scenario_branch`, A27 added `constructed_recall`, P25 added `image_hotspot` (`6 -> 8` types, `7` instantiated in `modules.ts`). |
| **Activities (`pack.activities`)** | 14 | 100+ | **27** (`1` pub, `10` review, `16` draft) | **1** | **3** | Core (`14`) + active-retrieval variants (`9`: v1.0/v1.1/v1.2/v1.3.1) + `1` P14 scenario + `3` orphaned P25 image hotspots (`14 + 9 + 1 + 3 = 27`). |

*(Exact activity distribution by module/origin: M1=`5`, M2=`3`, M3=`1`, M4=`1`, M5=`4` [core subtotal **`14`**]; Supplementary active-retrieval = `1` (`v1.0.0`) + `2` (`v1.1.0`) + `3` (`v1.2.0`) + `3` (`v1.3.1`) [subtotal **`9`**]; Supplementary P14 scenario = **`1`**; Orphaned P25 `image_hotspot` = **`3`**.)*

| Entity Category (cont.) | Historical / Wave 2 | Dec 9 Audit | **Live `modules.ts` Raw Count** | **Live Published Active Count** | **Live Preview Count** | Notes |
|---|---:|---:|---:|---:|---:|---|
| **Scenario Nodes / Terminal Nodes** | ~3 scenarios | N/A | **15 nodes** across 3 scenarios (`7`+`4`+`4`), **10 terminal** (`4`+`3`+`3`) | **0** | **0** | `activity-p14-workplace-exposure-scenario` (7 nodes, 6 choices, 4 terminal) + `v1-2` & `v1-3` active-retrieval scenarios (4 nodes, 3 choices, 3 terminal each). |
| **Academy Glossary Terms** | 28 | 50+ | **28** (`14` review, `14` draft) | **0** | **0** | `HelpGlossaryScreen` separately holds `14` static i18n workflow terms (not in `modules.ts`). |
| **Educational Animations / Scenes** | 0 | 3 ("WHO 5 Moments") | **3** (`21` total scenes: `6`+`10`+`5`) | **0** | **0** | Notice hand hygiene teaches **WHO 6 rubbing movements (poster steps 2–7)**, NOT "WHO 5 Moments" as claimed in Dec 9 audit! |
| **Source References** | ~6–11 | N/A | **11** (`6` primary, `5` secondary; `3` local PDFs) | **1** (`roediger-butler-2011`) | **0** | `6` `verified_primary_artifact` + `5` `verified_secondary_record`; `0` errors in Node; `11/11` reject in RN Android Hermes due to `URL` getters. |
| **Claim-Source Mappings** | 12 | N/A | **16** (`15` verified, `1` secondary_record) | — | — | Metadata mappings on `BUNDLED_ACADEMY_CONTENT.claimSourceMappings`. |
| **Lesson Review Packages** | ~12–13 | N/A | **16** (`14` clinical_sensitive, `2` non_clinical) | — | — | Cover `12` core authored lessons + `4` active supplementary drafts (`p14`, `immediate`, `hand-hygiene`, `ppe`); exclude all `4` `active-retrieval` lessons and all `7` placeholder slots. |
| **Progress Content Keys** | `sanad-academy@1.0.0` | AsyncStorage | **`sanad-academy@1.0.0`** (RAM only) | **`sanad-academy@1.0.0`** | **`sanad-academy-preview@preview-1`** | Ephemeral Zustand in-memory store (`useAcademyProgressStore`). |
| **Bundled Search Index Size (FR/AR)** | 0–2 | Complete | `2` (if unfiltered `pack` used) | **`2`** (loaded pack via `loader.ts`) | N/A (`AcademyLanding` doesn't pass preview to Search) | `lesson:lesson-active-retrieval` & `reference:source-roediger-butler-2011` only (`0` modules, `0` glossary, `0` missions). |

### 5.2 Complete Module Inventory (`modules.ts:778-899`)

| # | Stable ID | Title (FR / AR) | Status | `contentCategory` | Linked Core `lessonIds` (Authored vs `plannedLessonIds`) | Source Refs (`review`) | Pub. Evidence | Loaded by Published? |
|---|---|---|---|---|---|---|---|---|
| 1 | `module-understand-aes` | Comprendre les AES / فهم حوادث التعرض للدم | `draft` | `educational` | **4/4 authored:** `lesson-aes-definition`, `lesson-aes-routes-categories`, `lesson-aes-fluids-and-risk`, `lesson-aes-exposure-and-reporting` (`0` planned) | `[]` | None | **No** |
| 2 | `module-react-immediately` | Réagir immédiatement / التصرف فوراً | `draft` | `educational` | **3 authored + 1 ID-only placeholder:** `lesson-immediate-response-boundary`, `module-react-immediately-lesson-02`, **`module-react-immediately-lesson-03` (planned only)**, `module-react-immediately-lesson-04` | `[]` | None | **No** |
| 3 | `module-consult-promptly` | Consulter sans délai / طلب الاستشارة الطبية دون تأخير | `draft` | `educational` | **1 authored + 3 ID-only placeholders:** `lesson-professional-consultation-boundary`, **`lesson-02`, `lesson-03`, `lesson-04` (planned only)** | `[]` | None | **No** |
| 4 | `module-understand-followup` | Comprendre le suivi / فهم المتابعة | `draft` | `educational` | **1 authored + 3 ID-only placeholders:** `lesson-professional-follow-up-boundary`, **`lesson-02`, `lesson-03`, `lesson-04` (planned only)** | `[]` | None | **No** |
| 5 | `module-prevent-aes` | Prévenir les AES / الوقاية من حوادث التعرض للدم | `draft` | `educational` | **3/3 authored:** `lesson-prevention-system-safety`, `lesson-prevention-standard-precautions`, `lesson-prevention-sharps-workspace` (`0` planned) | `source-who-handrub-poster-2009`, `source-guide-national-aes-2025` | None | **No** |

**Missing fields across all 5 modules:** Zero missing FR/EN/AR title/description texts; `estimatedMinutes` omitted on all 5; `Modules 1–4` omit `review.version` and `review.sourceReferences`; all 5 lack named clinical/bilingual/editorial `publicationEvidence`.

### 5.3 Complete Lesson & Placeholder Slot Inventory (`20` Authored + `7` ID-Only Placeholders)

| Parent Module | Stable ID & Scope | Title (FR) | Status & Ver. | Category | Sections (`count`: types) | Activities (`count`) | Clinical Sensitivity / Review Status | Sources Cited | Missing / Defects / Duplicate / Published Load |
|---|---|---|---|---|---|---|---|---|---|
| **M1** | `lesson-aes-definition` (`core`) | Qu’est-ce qu’une AES ? | `under_clinical_review` `1.0.0` | `educational` *(mismatch)* | `4`: `learning_objective`, `explanatory_text`, `comparison`, `reference_card` | `1` (`activity-aes-definition`, mcq) | `clinical_sensitive` (`lessonReviewPackages`); **0** `publicationEvidence` | `source-guide-national-aes-2025`, `source-dssb-arv-2022` | `contentCategory: 'educational'` despite clinical classification; `glossaryTermIds: []`; **Not loaded** |
| **M1** | `lesson-aes-routes-categories` (`(omitted)`) | Routes d’exposition et intégrité cutanée | `under_clinical_review` `1.0.0` | `educational` *(mismatch)* | `4`: `learning_objective`, `explanatory_text`, `comparison`, `reference_card` | `1` (`activity-aes-routes`, true_false) | `clinical_sensitive`; **0** `publicationEvidence` | `source-guide-national-aes-2025`, `source-dssb-arv-2022` | Omitted `curriculumScope`; `contentCategory: 'educational'` despite clinical skin/mucosa route teaching; `glossaryTermIds: []`; **Not loaded** |
| **M1** | `lesson-aes-fluids-and-risk` (`(omitted)`) | Fluides biologiques : contexte d’exposition | `under_clinical_review` `1.0.0` | `educational` *(mismatch)* | `4`: `learning_objective`, `explanatory_text`, `warning`, `reference_card` | `1` (`activity-aes-fluids`, mcq) | `clinical_sensitive`; **0** `publicationEvidence` | `source-guide-national-aes-2025`, `source-dssb-arv-2022` | Omitted `curriculumScope`; `contentCategory: 'educational'` despite biological fluid/PEP-indication context; `glossaryTermIds: []`; **Not loaded** |
| **M1** | `lesson-aes-exposure-and-reporting` (`(omitted)`) | Décrire factuellement une AES | `draft` `1.0.0` | `educational` | `7`: `explanatory_text`x2, `learning_objective`, `fictional_scenario`, `key_concept`, `reference_card`, `summary` | `2` (`activity-aes-factual-reporting`, `activity-aes-reporting-filing-boundary`, both mcq) | `non_clinical`; **0** `publicationEvidence` | `source-tunisia-privacy-law-2004-63`, `source-guide-national-aes-2025` | Omitted `curriculumScope`; `glossaryTermIds: []`; Model lesson structure (7 sections + summary + scenario); **Not loaded** |
| **M2** | `lesson-immediate-response-boundary` (`core`) | Distinguer les voies avant l’évaluation professionnelle | `under_clinical_review` `1.0.0` | `clinical` | `4`: `learning_objective`, `explanatory_text`, `comparison`, `reference_card` | `1` (`activity-exposure-route-boundary`, true_false) | `clinical_sensitive`; **Known M2 AR defect (`هذه المتابعة`)** | `source-guide-national-aes-2025` | **Active AR semantic drift** (`modules.ts:1662`); **Not loaded** |
| **M2** | `module-react-immediately-lesson-02` (`core`) | Repérer la formulation pour les piqûres et la peau lésée | `draft` `1.0.0` | `clinical` | `4`: `learning_objective`, `explanatory_text`, `warning`, `reference_card` | `1` (`activity-skin-percutaneous-wash`, mcq) | `clinical_sensitive`; blocked on `C-1`/`CR-01`/`CR-04` | `source-guide-national-aes-2025` | Meta-textual scope ("recognize guide wording" rather than complete procedure); **Not loaded** |
| **M2** | **`module-react-immediately-lesson-03`** *(ID-only placeholder)* | *(Unauthored slot — planned ocular/mucosal response)* | **None** | — | `0` | `0` | Blocked on **`CR-Q02`** (5 vs 5–10 vs 10–15 min) | — | Exists only as ID in `module.lessonIds` & `plannedLessonIds` (`0` lesson object); **Placeholder** |
| **M2** | `module-react-immediately-lesson-04` (`core`) | Repérer les gestes explicitement à proscrire | `draft` `1.0.0` | `clinical` | `4`: `learning_objective`, `explanatory_text`, `warning`, `reference_card` | `1` (`activity-prohibited-gestures`, multi_select) | `clinical_sensitive`; `0` approval | `source-guide-national-aes-2025` | Isolates 3 Guide-listed prohibited acts (`faire saigner`, `sucer`, `garrot`); lacks clinical rationale/alternatives; **Not loaded** |
| **M3** | `lesson-professional-consultation-boundary` (`core`) | Pourquoi consulter un professionnel après une AES | `under_clinical_review` `1.0.0` | `clinical` | `5`: `learning_objective`, `explanatory_text`, `comparison`, `warning`, `reference_card` | `1` (`activity-professional-consultation-boundary`, true_false) | `clinical_sensitive`; `0` approval | `source-guide-national-aes-2025` | Boundary-only scope (no circuit/delay); stale A20 locator in `claimSourceMappings`; **Not loaded** |
| **M3** | **`module-consult-promptly-lesson-02/03/04`** *(3 ID-only placeholders)* | *(Unauthored slots — undefined M3 scope)* | **None** | — | `0` each | `0` each | Undefined scope & evidence (A34) | — | Exist only in `module.lessonIds` & `plannedLessonIds` (`3` unauthored slots); **Placeholders** |
| **M4** | `lesson-professional-follow-up-boundary` (`core`) | Pourquoi le suivi relève du professionnel | `under_clinical_review` `1.0.0` | `clinical` | `5`: `learning_objective`, `explanatory_text`, `comparison`, `warning`, `reference_card` | `1` (`activity-professional-follow-up-boundary`, true_false) | `clinical_sensitive`; S12 conflict & Baraketi DOI discrepancy | `source-guide-national-aes-2025`, `source-baraketi-2026` | Boundary-only scope; stale A20 locator metadata; **Not loaded** |
| **M4** | **`module-understand-followup-lesson-02/03/04`** *(3 ID-only placeholders)* | *(Unauthored slots — blocked on S12/H-1/G-1/F-1)* | **None** | — | `0` each | `0` each | Clinically blocked (`G-1`/`CR-10`/`H-1`) | — | Exist only in `module.lessonIds` & `plannedLessonIds` (`3` unauthored slots); **Placeholders** |
| **M5** | `lesson-prevention-system-safety` (`core`) | Prévenir grâce à l’organisation du travail | `draft` `1.0.0` | `educational` | `5`: `learning_objective`, `explanatory_text`, `comparison`, `warning`, `reference_card` | `2` (`activity-prevention-system-safety`, `-application`, both mcq) | `non_clinical`; `0` approval | `source-guide-national-aes-2025` | Clean A31 source alignment to Guide pp. 21–22; **Not loaded** |
| **M5** | `lesson-prevention-standard-precautions` (`core`) | Repérer les précautions standard | `draft` `1.0.0` | `clinical` | `5`: `learning_objective`, `explanatory_text`, `summary`, `warning`, `reference_card` | `1` (`activity-prevention-standard-precautions`, mcq) | `clinical_sensitive`; `0` approval | `source-guide-national-aes-2025` | Uses technical term `"aérosolisation"` without glossary link; **Not loaded** |
| **M5** | `lesson-prevention-sharps-workspace` (`core`) | Réduire les risques liés aux objets piquants et tranchants | `draft` `1.0.0` | `clinical` | `5`: `learning_objective`, `explanatory_text`, `summary`, `warning`, `reference_card` | `1` (`activity-prevention-sharps-workspace`, mcq) | `clinical_sensitive`; `0` approval | `source-guide-national-aes-2025` | `glossaryTermIds: []` despite `term-recap` & `term-sharps-container` existing in glossary; **Not loaded** |
| **Supp (M1)** | `lesson-active-retrieval` (`supplementary`, listed in `supplementaryLessonIds`) | Se rappeler avant de relire | **`published`** `1.0.0` | `educational` | `4`: `learning_objective`, `explanatory_text`, `comparison`, `reference_card` | `1` (`activity-active-retrieval`, mcq) | `non_clinical`; **Only `SANAD-A5-*` synthetic pub. evidence** | `source-roediger-butler-2011` | **ONLY lesson loaded by `loadBundledAcademy()`!** Lacks human independent evidence; A39 flagged weak MCQ pedagogy. |
| **Supp (M1)** | `lesson-active-retrieval-v1-1` (`supplementary`, **unlisted**) | Se rappeler avant de relire — révision en attente | `draft` `1.1.0` | `educational` | `5`: `reflection_prompt`, `learning_objective`, `explanatory_text`x2, `reference_card` | `2` (mcq x2) | Duplicate/successor candidate (`non_clinical`) | `source-roediger-butler-2011` | Not in `supplementaryLessonIds`; draft title marker; AR time mismatch (`9,5` vs `9,17`); **Not loaded** |
| **Supp (M1)** | `lesson-active-retrieval-v1-2` (`supplementary`, **unlisted**) | Récupérer, vérifier et appliquer — version de travail | `draft` `1.2.0` | `educational` | `7`: `reflection_prompt`x2, `learning_objective`, `explanatory_text`, `comparison`, `reference_card`, `summary` | `3` (mcq, scenario_branch, ordering) | Duplicate/successor candidate (`non_clinical`) | `source-roediger-butler-2011` | Not in `supplementaryLessonIds`; draft title marker; **Not loaded** |
| **Supp (M1)** | `lesson-active-retrieval-v1-3` (`supplementary`, **unlisted**) | Rappeler, vérifier, reformuler — brouillon | `draft` `1.3.1` | `educational` | `5`: `reflection_prompt`, `learning_objective`, `explanatory_text`x2, `reference_card` | `3` (mcq, scenario_branch, constructed_recall) | Frozen A40 review candidate (`non_clinical`) | `source-roediger-butler-2011` | Not in `supplementaryLessonIds`; asymmetric objective (`1` assessment MCQ vs `3` lesson activities per A39); **Not loaded** |
| **Supp (M2)** | `lesson-p14-reporting-and-prevention-scenario` (`supplementary`, listed) | Réagir à une situation d’exposition fictive | `under_clinical_review` `(none)` | `clinical` | `3`: `learning_objective`, `warning`, `reference_card` | `1` (`activity-p14-workplace-exposure-scenario`) | `clinical_sensitive`; `0` approval | `[]` on lesson `review`, ref card cites Guide 2025 | **`estimatedMinutes` & `review.version` missing**; lesson top-level `review.sourceReferences` is empty; **Not loaded** |
| **Supp (M2)** | `lesson-immediate-exposure-response` (`supplementary`, listed) | Réagir immédiatement après une exposition | `under_clinical_review` `(none)` | `clinical` | `4`: `learning_objective`, `educational_animation`, `warning`, `reference_card` | **`0`** (`activityIds: []`) | `clinical_sensitive`; overlaps M2 core (`CR-Q02` / `C-1`) | `[]` on lesson `review`, ref card cites Guide 2025 + WHO PEP 2024 | **`estimatedMinutes`, `review.version`, and activities missing**; overlaps M2-L1..L4 scope & implies mucosal rinsing/antiseptics pending C-1/CR-Q02; **Not loaded** |
| **Supp (M5)** | `lesson-hand-hygiene-rubbing-movements` (`supplementary`, listed) | Reconnaître les mouvements de friction des mains | `under_clinical_review` `0.1.0` | `clinical` | `5`: `learning_objective`, `explanatory_text`, `educational_animation`, `warning`, `reference_card` | **`0`** (`activityIds: []`) | `clinical_sensitive`; 6 SVG scenes pending anatomical review | `source-who-handrub-poster-2009`, `source-guide-national-aes-2025` | Zero practice activities (`activityIds: []`); **P25 `activity-p25-hand-rub-palm` exists but is NOT linked here!**; **Not loaded** |
| **Supp (M5)** | `lesson-ppe-donning-doffing-cdc-example-1` (`supplementary`, listed) | Repérer un exemple d’habillage et de retrait des EPI | `under_clinical_review` `0.1.0` | `clinical` | `5`: `learning_objective`, `explanatory_text`, `educational_animation`, `warning`, `reference_card` | **`0`** (`activityIds: []`) | `clinical_sensitive`; 10 SVG scenes pending review | `source-cdc-ppe-sequence`, `source-guide-national-aes-2025` | Zero practice activities (`activityIds: []`); **P25 `activity-p25-ppe-cuff` exists but is NOT linked!**; **Not loaded** |

### 5.4 Complete Objective Inventory (`20` Objectives)

All `20` objectives have complete FR/EN/AR statements and valid `moduleId` / `lessonId` / `sourceReferences` (`1` `published`, `10` `under_clinical_review`, `9` `draft`):
- **Published (`1`):** `objective-active-retrieval` (`understand`, `educational`, `supplementary`, `1` assessment activity, synthetic `SANAD-A5-*` evidence).
- **Under Clinical Review (`10`):** `3` M1 (`objective-aes-definition`, `objective-aes-routes`, `objective-aes-fluids`, tagged `educational` despite clinical lesson scope), `1` M2 (`objective-exposure-route-boundary`, `clinical`), `1` M3 (`objective-professional-consultation-boundary`, `clinical`), `1` M4 (`objective-professional-follow-up-boundary`, `clinical`), and `4` supplementary (`objective-p14-branching-exposure-response`, `objective-immediate-exposure-response`, `objective-hand-hygiene-rubbing-movements`, `objective-ppe-donning-doffing-cdc-example-1` — the latter `3` carry **`assessmentActivityIds: []`**, which triggers the unavailable fallback card in `AcademyRevisionScreen`).
- **Draft Non-Clinical (`5`):** `objective-active-retrieval-v1-1` (`apply`, 2 MCQs), `objective-active-retrieval-v1-2` (`apply`, 3 activities), `objective-active-retrieval-v1-3` (`apply`, intentionally maps ONLY `activity-active-retrieval-discrimination-v1-3` while 2 other activities remain linked on lesson per A39), `objective-aes-factual-reporting` (`apply`, 2 MCQs), `objective-system-level-prevention` (`apply`, 2 MCQs).
- **Draft Clinical (`4`):** `objective-skin-percutaneous-wash` (`understand`), `objective-prohibited-gestures` (`remember`), `objective-standard-precautions` (`understand`), `objective-sharps-workspace` (`understand`).

### 5.5 Complete Activity Inventory (`27` Activities) & Scenario Graph Audit

| Activity ID | Type | Parent Lesson(s) | Status | Content Category | Loaded in Published? | Notable Structural / Clinical Findings |
|---|---|---|---|---|---|---|
| `activity-active-retrieval` | `mcq` (2 opts) | `lesson-active-retrieval` | **`published`** `1.0.0` | `educational` | **Yes** | **Only published activity.** Uses 2-option binary choice without `feedbackSpec` (`optionFeedback` present). A39 judged it low cognitive retrieval demand. |
| `activity-active-retrieval-application-v1-1`, `-final-v1-1` | `mcq` (3 opts each) | `lesson-active-retrieval-v1-1` | `draft` `1.1.0` | `educational` | No | Both have `feedbackSpec`. Unlisted draft candidate. |
| `activity-active-retrieval-discrimination-v1-2` | `mcq` (4 opts) | `lesson-active-retrieval-v1-2` | `draft` `1.2.0` | `educational` | No | Has `feedbackSpec`. |
| `activity-active-retrieval-application-v1-2` | `scenario_branch` (4 nodes, 3 choices, 3 terminal) | `lesson-active-retrieval-v1-2` | `draft` `1.2.0` | `educational` | No | Notice `scenario_branch` records in `modules.ts` supply both `nodes` and a 1-entry `branches` array for validator backwards compatibility. |
| `activity-active-retrieval-final-order-v1-2` | `ordering` (3 items) | `lesson-active-retrieval-v1-2` | `draft` `1.2.0` | `educational` | No | **Only `ordering` activity in entire repo.** Uses `createInitialOrderingOrder` anti-pre-solved shuffle. |
| `activity-active-retrieval-discrimination-v1-3` | `mcq` (3 opts) | `lesson-active-retrieval-v1-3` | `draft` `1.3.1` | `educational` | No | Mapped to `objective-active-retrieval-v1-3` (A40 candidate). No `feedbackSpec`. |
| `activity-active-retrieval-application-v1-3` | `scenario_branch` (4 nodes, 3 choices, 3 terminal) | `lesson-active-retrieval-v1-3` | `draft` `1.3.1` | `educational` | No | Intentionally unmapped from `assessmentActivityIds` in A39. |
| `activity-active-retrieval-constructed-recall-v1-3` | `constructed_recall` | `lesson-active-retrieval-v1-3` | `draft` `1.3.1` | `educational` | No | **Only `constructed_recall` activity in entire repo.** Ephemeral ungraded self-comparison with authored `modelAnswer` + `comparisonGuidance`. |
| `activity-aes-definition`, `activity-aes-fluids` | `mcq` (2 opts each) | M1-L1, M1-L3 | `under_clinical_review` `1.0.0` | `educational` | No | Binary 2-option MCQs, no `feedbackSpec`. |
| `activity-aes-routes` | `true_false` (`true`) | M1-L2 | `under_clinical_review` `1.0.0` | `educational` | No | Has `feedbackSpec`. |
| `activity-aes-factual-reporting`, `activity-aes-reporting-filing-boundary` | `mcq` (4 opts each) | M1-L4 | `draft` `1.0.0` | `educational` | No | Both have `feedbackSpec` + 4 options. High-quality non-clinical distractors. |
| `activity-exposure-route-boundary` | `true_false` (`false`) | M2-L1 | `under_clinical_review` `1.0.0` | `clinical` | No | Has `feedbackSpec`. |
| `activity-skin-percutaneous-wash` | `mcq` (2 opts) | M2-L2 | `draft` `1.0.0` | `clinical` | No | Tests recognizing Guide exact wording rather than first-aid competence. |
| `activity-prohibited-gestures` | `multi_select` (4 opts, 3 correct) | M2-L4 | `draft` `1.0.0` | `clinical` | No | **Only `multi_select` activity in entire repo.** |
| `activity-professional-consultation-boundary` | `true_false` (`false`) | M3-L1 | `under_clinical_review` `1.0.0` | `clinical` | No | Has `feedbackSpec`. |
| `activity-professional-follow-up-boundary` | `true_false` (`false`) | M4-L1 | `under_clinical_review` `1.0.0` | `clinical` | No | Prompt explicitly contrasts nurse vs referent clinical plan (`l'infirmier·ère` vs `الممرضة` gendered feminine only in AR). |
| `activity-prevention-system-safety`, `-application` | `mcq` (4 opts each) | M5-L1 | `draft` `1.0.0` | `educational` | No | Strong 4-option items with `feedbackSpec`. |
| `activity-prevention-standard-precautions`, `-sharps-workspace` | `mcq` (3 opts each) | M5-L2, M5-L3 | `draft` `1.0.0` | `clinical` | No | 3-option MCQs with `feedbackSpec`. |
| `activity-p14-workplace-exposure-scenario` | `scenario_branch` (7 nodes, 6 choices, 4 terminal) | `lesson-p14-reporting-and-prevention-scenario` | `under_clinical_review` `0.1.0` | `clinical` | No | 3 decision nodes (`p14-node-start`, `p14-node-professional-guidance`, `p14-node-corrective-reporting`), 4 terminal states (`responsible`, `corrected`, `corrective-guidance`, `missed-guidance`). **Clinical note:** asks user to stop activity and report `"au médecin du travail ou au médecin référent"`. |
| **`activity-p25-hand-rub-palm`**, **`activity-p25-ppe-cuff`**, **`activity-p25-exposure-wash`** | `image_hotspot` (`3` / `2` / `2` targets) | **NONE (`[]`)** | `under_clinical_review` `0.1.0` | `clinical` | No | **ORPHANED (`0` lessons, `0` objectives).** Plus `IllustrationForAsset` (`ImageHotspotActivityRenderer.tsx:240-278`) draws generic geometric shapes that **mismatch** target coordinates/descriptions (e.g., `exposure-wash` depicts a centered capsule with zero tap on left/soap on right, while `target-wound` is `cx=0.26` and `target-wash` is `x=0.55..0.78`). |

*Note on hints & educational animations:* **0 of 27 activities** define `hint` (`hasHint: false` on all 27). All **3** `educationalAnimations` (`hand-hygiene`: 6 scenes, `ppe-donning-doffing`: 10 scenes, `immediate-exposure-response`: 5 scenes) are `under_clinical_review` and excluded by `filterActiveAcademyContent`.

---

## 6. Lesson-by-Lesson Content Gap Analysis

Evaluating against the frozen 5-module curriculum (`Comprendre les AES`, `Réagir immédiatement`, `Consulter sans délai`, `Comprendre le suivi`, `Prévenir les AES`):

### 6.1 Module 1 — *Comprendre les AES* (4 authored core lessons, 0 placeholders)
- **`lesson-aes-definition` (`under_clinical_review`):** Clear concept distinguishing exposure vs infection vs seroconversion/disease. *Gaps:* Tagged `contentCategory: 'educational'` despite `clinical_sensitive` review package; binary 2-option MCQ without `feedbackSpec`; `glossaryTermIds: []` (fails to link `term-aes`); no introduction or recap section.
- **`lesson-aes-routes-categories` (`under_clinical_review`):** Distinguishes 4 exposure route categories and intact vs damaged skin. *Gaps:* `curriculumScope` omitted; `contentCategory: 'educational'`; single T/F question tests only mucosal splashes, omitting percutaneous & damaged-skin discrimination in assessment.
- **`lesson-aes-fluids-and-risk` (`under_clinical_review`):** Distinguishes visible blood vs non-hematic fluids without individual risk calculation. *Gaps:* `curriculumScope` omitted; `contentCategory: 'educational'`; relies partly on `source-dssb-arv-2022` (2020 guide predating 2025 guide) framed around PEP indications; 2-option MCQ lacks `feedbackSpec`.
- **`lesson-aes-exposure-and-reporting` (`draft`):** Strongest core non-clinical lesson (7 sections: intro, objective, explanation, worked fictional example, Article 23 privacy boundary, reference card, summary + two 4-option MCQs with `feedbackSpec`). *Gaps:* `curriculumScope` omitted; lacks independent editorial & FR/AR review; Article 23 `source-tunisia-privacy-law-2004-63` INS copy lacks JORT gazette verification.
- *Supplementary attachment bug:* All 4 `active-retrieval` lessons (`1.0.0`, `1.1`, `1.2`, `1.3.1`) set `moduleId: 'module-understand-aes'` (`curriculumScope: 'supplementary'`), which conceptually mixes **study-skills metacognition** into Module 1's domain if ever surfaced under M1, though `loadBundledAcademy` places `v1.0.0` under a separate supplementary banner.

### 6.2 Module 2 — *Réagir immédiatement* (3 authored core lessons + 1 ID-only placeholder + 2 supplementary)
- **`lesson-immediate-response-boundary` (`under_clinical_review`):** *Gaps:* Has **documented active Arabic semantic defect** (`"هذه المتابعة"` = "this follow-up" instead of "this distinction", `modules.ts:1662`); boundary-only content without complete actionable steps; single T/F item.
- **`module-react-immediately-lesson-02` (`draft`):** Skin/percutaneous wash (`eau courante et savon`). *Gaps:* Teaches meta-literacy ("identify the guide's wording") rather than complete actionable first aid because rinsing/drying/antiseptic sequence & choice are unresolved under `C-1`/`CR-01`/`CR-04`; binary 2-option MCQ.
- **`module-react-immediately-lesson-03` (ID-only placeholder):** Missing entirely from `pack.lessons`; intended for **ocular & mucosal rinsing** (note: oral vs ocular technique isn't even separated in Guide p. 13), blocked on `CR-Q02`.
- **`module-react-immediately-lesson-04` (`draft`):** Identifies 3 prohibited actions (`faire saigner`, `sucer`, `garrot`). *Gaps:* Gives **no clinical explanation/rationale** of *why* they harm or what alternative action to take; `Guide` p. 13 only names those 3 while other settings mention squeezing/caustics (`bleach`).
- *Module 2 Duplication/Contradiction Risk:* Supplementary `lesson-immediate-exposure-response` (`animation-immediate-exposure-response`) **already bundles all 5 immediate-response scenes** (recognize, skin wash, eye/mucosal rinse, prohibited gestures including squeezing/caustics, professional handoff) even while M2-L2/L3/L4 withhold those exact conclusions pending `C-1` and `CR-Q02`! Notice `claim-prohibited-gestures` (M2-L4) explicitly excludes "squeezing", whereas `claim-immediate-exposure-response` (supplementary) explicitly includes "avoidance of squeezing/sucking/tourniquets/caustics"! Zero `activityIds` on `lesson-immediate-exposure-response`.

### 6.3 Module 3 — *Consulter sans délai* (1 authored core lesson + 3 ID-only placeholders)
- **`lesson-professional-consultation-boundary` (`under_clinical_review`):** Explains why factual reporting does not replace medical evaluation. *Gaps:* Single T/F check; omits what happens at medical evaluation (source assessment, risk stratification, PEP eligibility window conceptually, referent physician vs occupational health), leaves **3/4 of the module (`-02`, `-03`, `-04`) completely unauthored** without even defined objectives or evidence scope (`A34`), and `Guide` p. 13 contains an internally disputed 4h vs 48h declaration/consultation timeframe.

### 6.4 Module 4 — *Comprendre le suivi* (1 authored core lesson + 3 ID-only placeholders)
- **`lesson-professional-follow-up-boundary` (`under_clinical_review`):** Explains follow-up belongs to authorized professionals. *Gaps:* Single T/F check; leaves **3/4 of the module (`-02`, `-03`, `-04`) completely unauthored** (missing J0 baseline concept, serological markers `VIH`/`VHB`/`VHC` educational literacy, follow-up adherence barriers from `source-baraketi-2026`, psychological support noted in Guide p. 25, non-prescriptive overview of why follow-up continuity matters), blocked by unresolved `S12` contradiction (`G-1`/`CR-10`) & Baraketi DOI discrepancy.

### 6.5 Module 5 — *Prévenir les AES* (3 authored core lessons, 0 placeholders + 2 supplementary)
- **`lesson-prevention-system-safety` (`draft`):** Systems-level collaboration & incident circumstance analysis (`pp. 21–22`). Solid non-clinical structure with 2 MCQs.
- **`lesson-prevention-standard-precautions` (`draft`):** Hand hygiene & activity-matched PPE (`§8.3`). *Gaps:* Introduces `"aérosolisation"` without glossary link; tests only general framing via 3-option MCQ; misses `hand-hygiene` / `ppe` practical recognition links (which live unattached in supplementary lessons + orphaned P25 hotspots).
- **`lesson-prevention-sharps-workspace` (`draft`):** Covers avoiding recapping, manual disconnection, no-touch, sharps containers (`§8.3`). *Gaps:* Single 3-option MCQ; misses `glossaryTermIds` (`term-recap`, `term-sharps-container` unlinked).
- *Supplementary disconnect:* `lesson-hand-hygiene-rubbing-movements` (6 scenes) and `lesson-ppe-donning-doffing-cdc-example-1` (10 scenes) sit in M5 supplementary scope with **`0` activities (`activityIds: []`)**, while their corresponding P25 `image_hotspot` quiz items sit completely orphaned.

### 6.6 Cross-Module Structural & Pedagogical Gaps
- **No module introductions or transition summaries:** None of the 5 modules has an introductory overview or transition bridge explaining how M1 -> M2 -> M3 -> M4 -> M5 connect across an incident timeline.
- **No `'image'` sections usable:** `AcademyLessonReaderScreen.tsx:523-541` permanently renders `'image'` sections as an `"image unavailable"` placeholder box; zero lessons use `'image'` sections.
- **Zero glossary cross-linking:** `0 of 20` lessons populate `glossaryTermIds` or embed `'glossary_term'` sections, isolating the 28-term glossary from curriculum reading.
- **Over-reliance on recognition:** Of 14 core module activities, **100%** are recognition items (`10` MCQs, `3` T/F, `1` Multi-select — `3` MCQs have only 2 options and `2` MCQs lack `feedbackSpec`), with zero ordering, matching, constructed recall, or scenarios in core M1–M5.

---

## 7. Activity-Type Inventory

All `8` types in `src/features/academy/activities.ts` are implemented and have passing test suites, yet **only `1` MCQ is published (`1/27`)**:

| Activity Type | Count in `modules.ts` | Published Count | Preview Count | Renderer & Contract Status | Known Technical / Pedagogical Defects |
|---|---:|---:|---:|---|---|
| **`mcq`** | **14** (10 core, 4 supp.) | **1** | 2 | `McqActivityRenderer.tsx` + `ActivityShell.tsx` (single choice + option feedback + expected answer + retry) | **`4`** bundled MCQs have only **2 options** (high guess rate = 50%): `activity-active-retrieval` (the **only published activity**), `activity-aes-definition`, `activity-aes-fluids`, and `activity-skin-percutaneous-wash`; **`4`** MCQs lack `feedbackSpec` (`activity-active-retrieval`, `activity-active-retrieval-discrimination-v1-3`, `activity-aes-definition`, `activity-aes-fluids`); `0` have `hint`. |
| **`true_false`** | **4** (4 core) | 0 | 1 | `TrueFalseActivityRenderer.tsx` + `ActivityShell.tsx` | Always 50% guess probability; used as sole assessment on M1-L2, M3-L1, M4-L1 (boundary reinforcement only). |
| **`multi_select`** | **1** (M2-L4) | 0 | 0 | `MultiSelectActivityRenderer.tsx` + `ActivityShell.tsx` (`minimumSelections`/`maximumSelections` + surfaces omitted correct option feedback on fail) | Only 1 authored item in entire curriculum; `0` hints. |
| **`ordering`** | **1** (supp. `v1-2`) | 0 | 0 | `OrderingActivityRenderer.tsx` + `ordering-utils.ts` (anti-pre-solved Fisher-Yates shuffle + move-up/down 48dp buttons) | Initial-order bug already fixed via `createInitialOrderingOrder`, **0** core M1–M5 clinical sequence items exist (candidate for M2/M5 once sequences clinically approved). |
| **`matching`** | **0** | 0 | 0 | `MatchingActivityRenderer.tsx` (`one_to_one` and `right_reuse_allowed` policies + 48dp `ActivityChoice` groups) | Fully built & tested renderer, **completely unused** in `modules.ts` (`0` items). |
| **`constructed_recall`** | **1** (supp. `v1-3`) | 0 | 0 | `ConstructedRecallActivityRenderer.tsx` (ephemeral local `TextInput`, cleared on blur/background, privacy notice, optional authored `modelAnswer` + `comparisonGuidance`, **not** wrapped in `ActivityShell`, counts as `'ungraded'` participation) | Good non-punitive self-explanation design, but `0` published and `0` core items; in `learner-progress.ts:394-409`, submitting ungraded participation still advances lesson status to `'completed'` if sole/last activity. |
| **`scenario_branch`** | **3** (`p14` 7 nodes + `v1-2` 4 nodes + `v1-3` 4 nodes) | 0 | 0 | `ScenarioBranchActivityRenderer.tsx` (step-by-step choice + confirm button + transition feedback + terminal debrief + "Review completed scenario" toggle; standalone from `ActivityShell`) | All 3 unpublished. P14 maintains redundant legacy `branches` alongside `nodes`. Browser contact sheet (`SANAD_P14_BRANCHING_SCENARIO_CONTACT_SHEET.png`) captured broken mocked `ViewViewViewView` stub output. |
| **`image_hotspot`** | **3** (`p25-hand-rub-palm`, `p25-ppe-cuff`, `p25-exposure-wash`) | 0 | 0 | `ImageHotspotActivityRenderer.tsx` + `image-hotspot-utils.ts` (SVG viewBox `320x260` + pinch/pan `PanResponder` + normalized hit test w/ 24dp radius fallback + accessible radio fallback list) | **1) All 3 orphaned** (`0` lessons/objectives). **2)** `IllustrationForAsset` (`L240-278`) renders abstract shapes that mismatch P25 target coordinates/descriptions (`exposure-wash` has 1 centered capsule vs separate wound `cx=0.26` & tap/soap `x=0.55..0.78`). **3)** Pinch-zoom disables tap selection whenever `scale !== 1` (`L121`). **4)** Depends on `react-native-svg` (fresh APK startup crashes on `RNSVGPath`). **5)** P25 browser PNGs rendered blank image frames. |

---

## 8. Glossary Inventory and Gap Analysis

### 8.1 Two Separate Glossaries Exist (Distinct Data & UX)
1. **Help & Glossary (`HelpGlossaryScreen.tsx` + `src/localization/index.ts`):** `14` workflow & exposure terms (`t1`–`t14`) spanning `exposure`, `declaration`, `admin`, `oh`, `quality`. Working on Android (`52-help-glossary-ar-light.png`), **except** `nurseMode` locks category filter to `'exposure'` (`4` terms only). Note `NurseEducationHomeScreen` labels its first card `"Glossaire des expositions"` and routes to **`helpGlossary`**, not Academy Glossary!
2. **Academy Glossary (`modules.ts:5079-5286` + `AcademyGlossaryScreen.tsx`):** `28` `AcademyGlossaryTerm` entries (`14` `under_clinical_review`, `14` `draft`, **`0` published**). Currently unreachable on Android due to the `URL` validation crash (`56`/`57`).

### 8.2 Inventory of All 28 Academy Glossary Terms (`modules.ts`)

| Group | IDs (`count`) | Status & Category | Source Citations | Visuals / Lesson Links | Critical Content & Terminology Gaps |
|---|---|---|---|---|---|
| **Group A — Clinical AES & First-Aid / Prevention** | `term-aes`, `term-percutaneous`, `term-mucocutaneous`, `term-biological-fluid`, `term-source-patient`, `term-ppe`, `term-standard-precautions`, `term-sharps-container`, `term-recap`, `term-first-aid`, `term-consultation`, `term-medical-follow-up`, `term-serology`, `term-declaration` (**14**) | `under_clinical_review` / `clinical` | **9** cite `source-guide-national-aes-2025`; **5** have **`sourceReferenceIds: []`** (`term-biological-fluid`, `term-source-patient`, `term-consultation`, `term-medical-follow-up`, `term-declaration`) | `0` visuals; `0` linked in any lesson's `glossaryTermIds`; only `term-aes` has aliases | **1)** `5` clinical/legal terms have **zero sources** (`term-declaration` lacks both Guide 2025 & Loi 2004-63). **2)** `term-recap` says `"Recapuchonnage"` while M5-L3 also uses `"désadapter"`/`"no-touch"` (unlinked). **3)** `term-mucocutaneous` AR says `جلد مجروح` while `glossary.term4` says `الجلد غير السليم` and M1 lessons say `جلد متضرر`. |
| **Group B — Educational & Meta-Platform Vocabulary** | `term-reporting`, `term-hand-hygiene`, `term-housekeeping`, `term-prevention`, `term-lesson`, `term-quiz`, `term-scenario`, `term-retrieval`, `term-feedback`, `term-glossary`, `term-academy`, `term-module`, `term-alias`, `term-published` (**14**) | `draft` / `educational` | **ALL 14 have `sourceReferenceIds: []`** | `0` visuals; `0` linked in lessons; `0` aliases | **1) Meta-UI jargon bloat:** 10 of 14 terms define UI/CMS nouns (`Leçon`, `Quiz`, `Scénario pédagogique`, `Rétroaction`, `Glossaire`, `Académie`, `Module`, `Alias`, `Contenu publié`) instead of domain concepts nurses actually look up. **2)** `term-hand-hygiene` and `term-prevention` sit in `educational` without referencing WHO 2009 / Guide 2025. |

### 8.3 Missing Domain Concepts & Cross-Glossary Conflicts
- **Missing essential AES glossary terms:** No Academy Glossary entries exist for **`Prophylaxie post-exposition (PEP / TPE)`**, **`Antirétroviraux (ARV)`**, **`VIH`**, **`VHB` / `Vaccination hépatite B` / `Ac anti-HBs`**, **`VHC`**, **`Médecin du travail` / `Médecin référent`**, **`Peau saine` vs `Peau lésée`**, **`Lavage à l’eau courante et au savon`**, **`Rinçage oculaire / muqueux`**, **`Antiseptique`**, **`Certificat médical initial (CMI)`**, **`Sérum physiologique`**, **`Traçabilité / Confidentialité (Loi 2004-63)`**.
- **Cross-glossary overlap & Arabic terminology conflict (`HelpGlossary` vs `AcademyGlossary`):**

| Concept | Help Glossary (`src/localization/index.ts`) | Academy Glossary (`modules.ts`) | Inconsistency Type |
|---|---|---|---|
| **AES** | FR: `AES (Accident d'Exposition au Sang)` / AR: `AES (حادث التعرض للدم)` | FR: `Accident d’exposition au sang (AES)` / AR: `حادث التعرض للدم (AES)` | Minor label/acronym order difference |
| **Exposition percutanée** | AR: `التعرض الجلدي النافذ` | AR: `التعرض عبر الجلد` | **Different Arabic clinical phrase** (`نافذ` vs `عبر الجلد`) |
| **Peau lésée / muqueuse** | Separate `Exposition muqueuse` (`التعرض المخاطي`) + `Peau lésée` (`الجلد غير السليم`) | Combined `term-mucocutaneous` (`تعرض الأغشية المخاطية أو الجلد`, def uses `جلد مجروح`) | Structural split + **3 Arabic variants** for damaged skin (`غير السليم` / `مجروح` / `متضرر`) |
| **Déclaration** | AR: `البلاغ (Déclaration)` (yet category uses `الإبلاغ` and declarations screens use `التصريح`) | AR: `التصريح` (def says `"تسجيل منظم"`) | **Unresolved Arabic terminology clash** (`البلاغ` vs `التصريح` vs `الإبلاغ`) |
| **Sérologie** | AR: `المتابعة المصلية (Sérologie)` (cites HIV/HBV/HCV milestones) | AR: `الفحص المصلي` (generic biomarker wording) | **Different Arabic translation** + scope divergence |
| **Glossaire** | AR UI uses `المسرد` and `معجم التعرض` | Term `term-glossary` uses `المسرد`; Search/Missions i18n use `المعجم` | Mixed `المسرد` vs `المعجم` |

- **Unused Glossary Visual Renderer (`AcademyGlossaryVisual.tsx`):** Zero of 28 terms define `visual`; even if attached, `AcademyGlossaryVisualView` only renders generic icon circles (`PPE 1/2/3`, `A/B/C`, `package`) rather than clinical diagrams.

---

## 9. Source Registry Audit (Including All 11 "Invalid URL" Records)

### 9.1 Resolution of the 11 Reported "Invalid Bundled Source URLs"

**Verified fact:** All **11** URLs stored in `BUNDLED_ACADEMY_CONTENT.sourceReferences` (`src/features/academy/modules.ts:5288-5444`) match `/^https:\/\/[^\s]+$/i` and pass `validateAcademyContent(pack)` in Node (`0` issues returned). They fail **exclusively on Android Hermes React Native** at `src/features/academy/validation.ts:69-70`:
```ts
const parsed = new URL(value);
return parsed.protocol === 'https:' && Boolean(parsed.hostname);
```
Because `package.json` contains **no URL polyfill**, RN resolves global `URL` to `node_modules/react-native/Libraries/Blob/URL.js`, whose `.hostname` (`L117-119`) and `.protocol` (`L141-143`) getters **unconditionally throw** `Error('URL.hostname is not implemented')` / `Error('URL.protocol is not implemented')`. The `catch` block returns `false` for all 11 records, producing `11` `${source.id}: source url must be a valid HTTPS URL` failures and halting all live Academy loading.

### 9.2 Complete Individual Audit of All 11 Source Records (`modules.ts:5288-5444`)

| # | `source.id` & Stored URL | Organization & Year | Why RN Validation Rejects It | URL / Document Availability & Local Disk Verification | Dependent Lessons & Claims | Evidence Sufficiency |
|---|---|---|---|---|---|---|
| 1 | `source-who-handrub-poster-2009`<br>`https://www.who.int/publications/m/item/how-to-handrub` | World Health Organization (`2009-05-04`) | RN `URL.protocol` / `URL.hostname` throws (URL itself valid HTTPS) | `verified_primary_artifact` retrieved `2026-12-07`; **no local artifact archived** under `docs/evidence/sources/`. | `module-prevent-aes`, `lesson-hand-hygiene-rubbing-movements`, `animation-hand-hygiene-rubbing-movements`, `activity-p25-hand-rub-palm`, `claim-hand-hygiene-rubbing-movements` | **Sufficient for WHO 6 hand-rub movements only** (does not establish Tunisian policy, duration, or alcohol formulation). Unarchived locally. |
| 2 | `source-cdc-ppe-sequence`<br>`https://www.cdc.gov/healthcare-associated-infections/media/pdfs/ppe-sequence-p.pdf` | U.S. CDC (no `publicationDate` recorded — `(none)`) | RN `URL` throws | `verified_primary_artifact` retrieved `2026-12-07`; **no local artifact archived** under `docs/evidence/sources/`. | `lesson-ppe-donning-doffing-cdc-example-1`, `animation-ppe-donning-doffing-cdc-example-1`, `activity-p25-ppe-cuff`, `claim-ppe-donning-doffing-cdc-example-1` | **Sufficient only as U.S. CDC illustrative example**; explicitly *not* Tunisian national policy (misses `publicationDate`). Unarchived locally. |
| 3 | `source-roediger-butler-2011`<br>`https://doi.org/10.1016/j.tics.2010.09.003` | Roediger III & Butler (`2011`) | RN `URL` throws | `verified_secondary_record` (`Trends Cogn Sci` DOI verified via Crossref in A8); **no full-text PDF locally**; `retrievedAt` omitted. | `lesson-active-retrieval` (**published**), `v1-1`, `v1-2`, `v1-3` (+ objectives & 9 activities) | **Sufficient as educational rationale** for retrieval practice; **insufficient** to prove clinical competence or SANAD learner retention (A39). |
| 4 | `source-guide-national-aes-2025`<br>`https://santetunisie.rns.tn/images/guide-prevention-accidents-exposition-sang.pdf` | Tunisian Ministry of Public Health / DSSB / PNLS (`2025`, PDF metadata 2025-02-10) | RN `URL` throws | **Verified Primary Local PDF:** `docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf` (`2,919,736` bytes) + `.txt` extraction. **SHA-256 matches byte-for-byte** (`0458291f3eaf437b...`, stored in uppercase in `modules.ts`). | **14** of `16` claim mappings, **11** core + **4** supp. lessons, **9** glossary terms, **2** animations | **Primary authoritative Tunisian text**, but **insufficient alone for publication** on unresolved clinical topics (internal `S12` HIV conflict, omits antiseptic name/duration, 4h vs 48h reporting friction, groups ocular+other mucosa at >=5 min). |
| 5 | `source-who-post-exposure-prophylaxis-2024`<br>`https://www.who.int/publications/i/item/9789240095137` | World Health Organization (`2024-07-22`) | RN `URL` throws | `verified_primary_artifact` retrieved `2026-12-08`; **no local artifact archived** under `docs/evidence/sources/`. | `lesson-immediate-exposure-response`, `animation-immediate-exposure-response`, `claim-immediate-exposure-response` | **Sufficient for general WHO first-aid & avoid-caustics boundary**; **not Tunisian institutional protocol**; clinical PEP/ARV rules excluded pending Tunisian approval. |
| 6 | `source-dssb-arv-2022`<br>`https://santetunisie.rns.tn/images/recommandations_antiretrovirauxvih2022.pdf` | DSSB / PNLS (`2020` cover / `2022-03-23` server PDF) | RN `URL` throws | **Verified Primary Local PDF:** `docs/evidence/sources/a8/dssb-pnls-arv-tunisie-2020-server-2022.pdf` (`4,515,473` bytes) + `.txt` (`p. 35` verified directly). **SHA-256 matches byte-for-byte** (`1b073e65...`, uppercase stored). | `lesson-aes-definition`, `lesson-aes-routes-categories`, `lesson-aes-fluids-and-risk`, `claim-aes-fluids-risk` (`secondary_record`) | **Limited / Predates 2025 Guide:** Supports p. 35 PEP-indication non-hematic-fluid list only; must not establish personal risk scores or ARV selection. |
| 7 | `source-tunisia-privacy-law-2004-63`<br>`https://www.ins.tn/sites/default/files/2020-04/Loi%2063-2004%20Fr.pdf` | Republic of Tunisia; INS host (`2004-07-27`) | RN `URL` throws | **Verified Local PDF:** `docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf` (`70,303` bytes). **SHA-256 matches byte-for-byte** (`398b4b34...`, uppercase stored). *(INS government PDF, not JORT gazette scan)*. | `lesson-aes-exposure-and-reporting`, `objective-aes-factual-reporting`, `activity-aes-reporting-filing-boundary`, `claim-aes-factual-reporting` | **Sufficient solely for Article 23 confidentiality**; **insufficient** to establish AES reporting route, deadline, data-minimization rule, or institutional filing. |
| 8 | `source-braiki-2019`<br>`https://doi.org/10.3917/spub.194.0553` | Braiki R. et al. (`2019`, *Santé publique*) | RN `URL` throws | `verified_secondary_record` (PubMed PMID `31959256` verified); **no full-text PDF inspected/bundled**. | **0 live lessons/claims** (removed from M5 claim after A31; referenced historically by M1/M5 research) | **Secondary bibliographic only**; **insufficient** for primary-text claims or AES procedures (currently unreferenced by live lessons!). |
| 9 | `source-tlili-aouicha-2020`<br>`https://doi.org/10.26719/emhj.20.026` | Tlili MA et al. (`2020`, *EMHJ*) | RN `URL` throws | `verified_secondary_record` (PMID `33226102`); **no full-text PDF inspected/bundled**. | **0 live lessons/claims** (removed from M5 claim after A31) | **Secondary bibliographic only**; currently orphaned from live lessons. |
| 10 | `source-tlili-aouicha-2022`<br>`https://doi.org/10.1097/PTS.0000000000000961` | Tlili MA et al. (`2022`, *J Patient Saf*) | RN `URL` throws | `verified_secondary_record` (PMID `35044996`); **no full-text PDF inspected/bundled**. | **0 live lessons/claims** (removed from M5 claim after A31) | **Secondary bibliographic only**; currently orphaned from live lessons. |
| 11 | `source-baraketi-2026`<br>`https://pubmed.ncbi.nlm.nih.gov/42962767/` | Baraketi E. et al. (`2026`, *AJIC*) | RN `URL` throws | `verified_secondary_record` (PMID `42962767` abstract/metadata); **two unresolved DOI variants** (`10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`); **no full text bundled**. | `lesson-professional-follow-up-boundary`, `objective-professional-follow-up-boundary`, `claim-professional-follow-up-boundary` | **Insufficient / Unresolved:** Limited to abstract scope on discontinuation; DOI discrepancy unresolved; supports no follow-up timetable. |

### 9.3 Claims Lacking Traceability & External Evidence Gaps

1. **Unsourced Glossary Claims:** **`19` of `28`** glossary terms (`5` clinical under review + all `14` draft educational) have `sourceReferenceIds: []`.
2. **Stale Claim Mapping Classification (`claim-immediate-exposure-response` vs `claim-prohibited-gestures`):**
   - `claim-prohibited-gestures` (M2-L4) explicitly states `"squeezing"` is omitted because Guide 2025 p. 13 lists only 3 actions, yet `claim-immediate-exposure-response` (supplementary) asserts `"avoidance of squeezing/sucking/tourniquets/caustics"`, citing Guide 2025 p. 13 + WHO PEP 2024 without exact WHO page/section locator (`locator: "Guide National AES 2025, p. 13; WHO PEP Guidelines, 22 July 2024"`).
3. **Orphaned Sources in Live Pack (`3`):** `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022` are listed in `pack.sourceReferences` yet referenced by `0` live lessons, claims, objectives, or activities after A31 tightened M5 to `source-guide-national-aes-2025` (while `claimSourceMappings` lacks mappings for `activity-p25-*` except sharing the source IDs at lesson/objective level).
4. **Upstream Clinical Sources Unverifiable (A18):** INRS AA 775, CHU Monastir protocol, and ANSI Z358.1 remain unretrieved primary texts; OSHA `29 CFR §1910.1030(d)(2)(vi)` contains **no numeric duration** (disproving the combined "OSHA/ANSI 10–15 min" attribution in earlier registers).

### 9.4 Recommended Claim-to-Source Registry Enhancement

Preserve `SourceReference` and `ClaimSourceMapping` in `src/features/academy/types.ts`, adding strictly additive fields in a controlled batch:
- Normalize `artifactSha256` validation to case-insensitive lowercase comparison.
- Replace `new URL(...)` in `validation.ts:isValidHttpsUrl` with pure RN/Hermes-safe RFC regex/parser validation (matching `AcademySourceCard`).
- Extend `ClaimSourceMapping` with: `clinicalSensitivity` (`non_clinical` | `clinical_sensitive`), `sourceExcerpts` (per-`sourceId` array `{ sourceId, exactLocator, excerpt }` instead of one ambiguous concatenated `locator` string), `claimScope` (`factual_citation` | `educational_principle` | `clinical_action`), and `approvalRecordId?: string`.
- Enforce validation linking every non-meta clinical glossary term (`contentCategory === 'clinical'`) to >= 1 `sourceReferenceIds` and requiring exact page/clause `locator` on WHO/CDC sources (`source-who-post-exposure-prophylaxis-2024`, `source-cdc-ppe-sequence`).

---

## 10. Clinical Governance and Publication-Readiness Assessment

### 10.1 Governance Classification of All Live Content

| Governance Tier | Live Academy & Related Items | Current Status | Requirement Before Publication |
|---|---|---|---|
| **A. General Educational (Non-Clinical)** | `lesson-active-retrieval` (published v1.0.0); draft successors `v1-1`, `v1-2`, `v1-3` (A40 candidate); `lesson-aes-exposure-and-reporting` (M1-L4); `lesson-prevention-system-safety` (M5-L1); `14` educational glossary terms | `1` published (`v1.0.0` via synthetic `SANAD-A5-*`); others `draft` | Independent **educational/editorial + FR/AR bilingual reviewer** sign-off (explicitly replace synthetic self-validation on `v1.0.0` when advancing `v1.3.1`). `M1-L4` privacy framing requires legal/editorial review of Loi 2004-63 Article 23 bounds. |
| **B. Clinically Consequential Guidance (Requires Tunisian Clinical + Bilingual Approval)** | `M1-L1/L2/L3` (`lesson-aes-definition`, `-routes-categories`, `-fluids-and-risk` — currently mislabeled `educational`!), `M2-L1/L2/L4`, `M3-L1`, `M4-L1`, `M5-L2/L3`, supplementary `p14-scenario`, `immediate-exposure-response`, `hand-hygiene`, `ppe-donning-doffing`, `3` P25 hotspots, `14` clinical glossary terms, `3` animations (`21` scenes) | `draft` or `under_clinical_review` (`0` published; `0` human `publicationEvidence`) | Named **Tunisian clinical reviewer** + source-specific approval + **FR/AR medical linguist** + **nursing educational reviewer** sign-offs (`CD-01`–`CD-25`), resolving `C-1`/`CR-01`/`CR-04`, `CR-Q02`, `G-1`/`CR-10`, and `M2` Arabic mismatch. |
| **C. Local Institutional Procedure (Outside SANAD Authority — Excluded)** | Exact facility triage circuits, named referent physician contact routes, hospital disposal vendors, local antiseptic formulary stocks, mandatory 4h vs 48h CNAM/AT filing workflows, M3-02/03/04 local steps | **Properly omitted** from Academy; `7` unauthored slots remain excluded | SANAD remains an academic prototype (`PD-04`, `PD-10`); do **not** invent institutional protocols. |
| **D. Unverified / Conflicting / Blocked Claims** | Unresolved `S12` HIV follow-up timing; M4-02/03/04 schedules; M2-03 mucosal rinsing timing (`5` vs `5–10` vs `10–15` min); specific skin antiseptic agent/concentration/time (`C-1`); Baraketi DOI discrepancy; **and live Nurse workflow conflict (`clinicalProtocolConfig.ts` 300s timer + `'physician_approved_antiseptic'`, `PersonalCareScreen.tsx` nurse-editable J0/consultation toggles)** | Clinical workflow gated as `pending_physician_approval` (E25) in UI; unresolved in M2/M4 Academy | Zero unapproved protocol numbers or drug choices may be promoted to Academy until external clinical governance decisions close. |

### 10.2 Specific Audit of Sensitive Clinical Domains in Academy

| Sensitive Domain | Exact Live Occurrences & Implied Messages | Approval / Safety Disposition |
|---|---|---|
| **First-aid & cutaneous/percutaneous washing** | `module-react-immediately-lesson-02` (`"nettoyage à l'eau courante avec du savon"`), `lesson-immediate-exposure-response` (`animation-immediate-exposure-response` scenes 2 & 4: skin wash; avoid squeezing/sucking/tourniquets/caustics), `activity-p25-exposure-wash`, `activity-prohibited-gestures` (`faire saigner`, `sucer`, `garrot`). | **UNAPPROVED (`draft` / `under_clinical_review`).** M2-L2 explicitly avoids antiseptic/duration; supplementary `immediate-exposure-response` goes further by adding "squeezing" & "caustics" (from WHO 2024, not Tunisian Guide p. 13). Requires Tunisian clinical reconciliation. |
| **Antiseptic instructions** | `modules.ts` `claim-skin-percutaneous-wash` & `lesson-immediate-exposure-response` explicitly state *no specific antiseptic agent or contact duration is established*. (Contrast: Nurse flow `UrgentFirstAidScreen` is gated behind `pending_physician_approval` banner, shown in `16-urgent-information-ar-dark.png`). | **UNAPPROVED (`C-1` / `CR-01` / `CR-04`).** Safely suppressed; must remain so until clinician sign-off. |
| **Ocular, oral & mucosal exposure** | `lesson-immediate-response-boundary` & `lesson-aes-routes-categories` name mucous membranes (`œil`/`bouche`); `lesson-immediate-exposure-response` (`scene` `eye-mucosal-response`) depicts abundant rinsing (`rinçage abondant`); `module-react-immediately-lesson-03` is unauthored placeholder. | **UNAPPROVED (`CR-Q02`).** Conflicting rinse durations (`>=5` min vs `5–10` min vs `10–15` min) and lack of separate oral vs ocular technique remain unresolved. |
| **PEP wording** | `lesson-aes-fluids-and-risk` (`claim-aes-fluids-risk`: non-blood fluids not associated with PEP indication per DSSB p. 35), `lesson-professional-consultation-boundary` (referent physician decides PEP if indicated), `lesson-immediate-exposure-response` (`sans choisir un PEP`), `activity-p14-workplace-exposure-scenario` (warning against self-prescribing treatment/PEP). | **UNAPPROVED (`under_clinical_review`).** Correctly avoids naming ARV regimens, drug doses, or eligibility calculators (`Option A` compliant), but `lesson-aes-fluids-and-risk` uses 2020 DSSB guide context requiring Tunisian confirmation. |
| **Follow-up timing & J0 / Serology** | `lesson-professional-follow-up-boundary` (conceptual continuity without intervals), `term-serology` & `term-medical-follow-up` (generic definitions), `activity-professional-follow-up-boundary` (nurse cannot set follow-up plan alone), `module-understand-followup-lesson-02/03/04` (unauthored placeholders). No J0/J15/S12/M1.5/M3 intervals appear in Academy! | **UNAPPROVED / SAFE OMISSION (`G-1` / `CR-10`).** Academy avoids `S12` contradiction, unlike Nurse `clinicalProtocolConfig.ts:18-23` (`J0/J15/M1_5/M3` under `pending_physician_approval`). |
| **Nurse vs. Physician Authority** | `lesson-aes-exposure-and-reporting` (factual nurse description vs clinical evaluation), `lesson-professional-consultation-boundary` (referent physician assesses risk, orders initial labs & PEP, issues CMI), `activity-professional-follow-up-boundary` (False: `"Noter qu'une consultation a eu lieu permet à l'application ou à l'infirmier·ère de définir seul·e le plan clinique du suivi"`), `activity-p14-workplace-exposure-scenario` (`signaler au médecin du travail ou au médecin référent`). | **Architecturally aligned in Academy drafts**, yet note unresolved mismatch with live Pillar 2 `PersonalCareScreen` noted in Batch 1 (`§3.2`). P14 wording referencing both occupational-health & referent physician needs Tunisian institutional terminology confirmation (`lessonReviewPackages` flagged this uncertainty). |

---

## 11. French/Arabic Localization Assessment

Checks covered **618** localized text nodes (`{ fr, en, ar }`) in `src/features/academy/modules.ts` and **1,312** localization keys (`332` Academy/Education/Help/Access/Glossary keys) in `src/localization/index.ts`.

| Audit Criterion | Verified Status & Exact Findings | Location / Evidence |
|---|---|---|
| **Key / Field Completeness** | `0` missing FR/EN/AR keys in `src/localization/index.ts` (1,312 each). `0` missing FR/EN/AR titles, objectives, definitions, prompts, or section bodies across all `20` Academy lessons, `20` objectives, `27` activities, `28` glossary terms, `3` animations (`3` sections in older structure use `learning_objective`/`comparison`/`educational_animation` without `section.title`, which is valid by schema). | `src/localization/index.ts`; `src/features/academy/modules.ts` |
| **Critical Meaning Drift (`M2-L1`)** | **Confirmed live defect:** `lesson-immediate-response-boundary-explanation`: FR reads `"Cette distinction sert à préparer..."` ("This distinction serves to prepare..."); EN reads `"This distinction prepares..."`; AR reads **`"تساعد هذه المتابعة..."`** ("This follow-up helps...") — conflating exposure-route distinction with M4 medical follow-up! Flagged as unapplied candidate in `lessonReviewPackages`. | `src/features/academy/modules.ts:1662` (captured in A20 & `academy_live_inventory.json:5870-5880`) |
| **Arabic Clinical Terminology Inconsistencies** | **1) Declaration / Reporting:** `"Déclaration"` / `"Signalement"` renders incompatibly across app & Academy as **`التصريح`** (`list.title`, `term-declaration`, `lesson-aes-exposure-and-reporting`), **`البلاغ`** (`glossary.term5.term`, `academy.independentNotice`: `"دون بلاغ AES"`, `nurse.home.newReport`), **`الإبلاغ`** (`nurse.report.title`, `p14-scenario`), and **`تقرير الواقعة`** (`term-reporting`). Notably `nurse.home.newReport` (`بلاغ جديد`) conflicts directly with its own subtitle (`فتح نموذج التصريح`) on the same screen (`10-nurse-home-ar.png`)!<br>**2) Glossary:** UI/Academy alternates between **`المسرد`** (`academy.glossary`, `term-glossary`, `helpGlossary.title`) and **`المعجم`** (`nurse.education.glossaryTitle`, `academy.missions.suggestionsNote`, `academy.search.type.glossary`).<br>**3) Damaged skin:** `peau lésée` renders as **`جلد متضرر`** (M1/M2 lessons), **`الجلد غير السليم`** (`glossary.term4`), and **`جلد مجروح`** (`term-mucocutaneous`).<br>**4) Percutaneous:** **`التعرض عبر الجلد`** (Academy glossary) vs **`التعرض الجلدي النافذ`** (Help Glossary).<br>**5) Gendered Nurse Reference:** FR uses inclusive `"l'infirmier·ère"` while AR (`activities[21].prompt`) renders exclusively feminine **`للممرضة`** (`module-understand-followup`).<br>**6) Referent Physician:** Alternates between `الطبيب المرجع` and `الطبيب المعني / المرجع السريري`. | `src/localization/index.ts`; `src/features/academy/modules.ts`; `10-nurse-home-ar.png`; `51-education-ar-light.png` |
| **Numeral & Punctuation Drift** | **1)** `lesson-active-retrieval-v1-1` worked example: FR says `"à 9 h et ferme à 17 h"`, EN/AR use 12-hour **`9` and `5`** (`NUM_MISMATCH fr:9,17 | ar:9,5`).<br>**2)** `2` Arabic strings embed ASCII **`?`** inside English poster titles (`«How to handrub?»` in `lesson-hand-hygiene-rubbing-movements` reference card & `educationalAnimations[0].description`).<br>**3)** Good baseline: `0` Arabic-Indic numerals (`٠-٩`) found; ASCII digits used uniformly across Arabic strings. | `academy_bilingual_clinical_audit.json:45-54, 89-99, 156-166` |
| **Mixed-Direction (Bidi) & Header Glyph Clipping** | **1)** `18` localized nodes in `modules.ts` and `30` of `332` inspected keys in `localization/index.ts` embed un-isolated Latin tokens (`AES`, `SANAD`, `EPI`, `CDC`, `CAPA`, English titles) inside Arabic text without Unicode isolate marks (`\u2066...\u2069`). Visually observed in `52-help-glossary-ar-light.png` where `AES (حادث التعرض للدم)` reverses token flow inside parentheses.<br>**2)** **Verified PNG vs XML Header Defect:** `53-academy-landing-ar-light.png` visibly shows **`اكاديمية SANAD`** missing the top hamza on Alif (`أ`), while `53-academy-landing-ar-light.xml` literally reports `text="أكاديمية SANAD"` (`bounds=[613,252][1172,360]`), indicating top glyph clipping at display headline metrics on Android! Contrast `54-academy-search-ar-light.png` where the smaller header `البحث في الأكاديمية` retains the hamza. | `52-help-glossary-ar-light.png`, `53-academy-landing-ar-light.png`, `53-academy-landing-ar-light.xml`, `54-academy-search-ar-light.png` |
| **FR UI Microcopy Defect** | `AcademyGlossaryScreen.tsx:172` & `AcademyLandingScreen` use key `academy.glossary` (`"Ouvrir le glossaire"` / `"Open the glossary"` / `"فتح المسرد"`) as the **page title** of `AcademyGlossaryScreen` (literally observed in `27_Academy_Glossary_Access.png`), rather than a noun title (`"Glossaire"`). | `src/features/academy/screens/AcademyGlossaryScreen.tsx:172`; `docs/workflow screenshots and testing/27_Academy_Glossary_Access.png` |
| **Mobile Readability** | `5` lesson body strings exceed 350 chars in FR (`lessons[2, 3, 14, 15, 19]` up to `458` chars in a single unchunked paragraph in `lesson-ppe-donning-doffing-cdc-example-1`), reducing mobile scannability; `academy.progress.privacyNotice` (`315` FR chars) and `academy.revision.explanation` (`421` FR chars) form dense top banners before any actionable UI. | `academy_bilingual_clinical_audit.json:439-466`; `academy_i18n_keys.json:918-920, 1353-1356` |

---

## 12. Academy Screenshot and UX Assessment

### 12.1 Scope & Evidence Integrity Boundary
- Assessed **only** directly inspected captures from `docs/screenshots/SANAD_CURRENT_APP_FULL_2026-12-10/` (82 PNGs + 87 XMLs), `docs/screenshots/SANAD_N6_ANDROID_ACCEPTANCE/` (54 PNGs), `docs/workflow screenshots and testing/` (`26`, `27`), and `docs/SANAD_P25_RENDERED_ACTIVITIES/` / `SANAD_P16_E_INTEGRATED_CONTACT_SHEET.png` / `SANAD_P14_BRANCHING_SCENARIO_CONTACT_SHEET.png`.
- **Critical distinction (`Help Glossary` vs `Academy Glossary`):** `52-help-glossary-ar-light.png` and `27_HelpGlossary_fr_dark_populated-list_current-source.png` show `HelpGlossaryScreen` (which loads offline from `src/localization/index.ts`), **NOT** `AcademyGlossaryScreen` (which crashes at `55`/`56`/`57` due to `AcademyFavoritesEntryScreens.tsx:91`).

### 12.2 Concrete Observed UX & UI Problems

| Screen / Collection Evidence | Observed Problem | Concrete Impact on Learner & Suggested Bounded Fix |
|---|---|---|
| **Education Tab (`51-education-ar-light.png`, `34-education-tab-fr-dark.png`, `14-education-tab-ar-dark.png`)** | Card 1 is `"معجم التعرض"` / `"Glossaire des expositions"` -> opens **Help Glossary** (`nurseMode` locks it to 4 exposure terms); Card 2 is `"فتح الأكاديمية"` / `"Ouvrir l'Académie"`. **Zero visibility of the 5-module curriculum**, learning progress, or Academy Glossary directly from the Education tab. | Confuses users between two separate glossaries and hides Academy structure behind two taps. *Recommendation:* Surface a clear curriculum summary / direct Academy entry first and disambiguate `"Aide & Glossaire opérationnel"` vs `"Glossaire de l'Académie"`. |
| **Academy Landing (`28_AcademyLanding_fr_dark_load-error_current-source.png`, `53-academy-landing-ar-light.png`, `53.xml`, `26_Academy_Independent_Entry.png`)** | **Button Overload & Confused Hierarchy:** On current source (`28`, `53`), Landing stacks **7 full-width CTA buttons** simultaneously (Preview at top -> Spinner/Red Error Card -> `Mode pratique`, `Rechercher`, `Ouvrir le glossaire`, `Ma progression`, `Parcours d'apprentissage` -> sticky solid-green bottom `Mes favoris` bar clipping the 5th outline button!). All tool shortcuts stay visible even while content is loading (`53`) or failed (`28`). Contrast earlier clean `26_Academy_Independent_Entry.png`. | Pinned green `Mes favoris` visually acts as the primary CTA over actual lessons; sub-routes opened from those buttons immediately fail with the same error (`29`, `54`) or RedBox crash (`56`, `57`). *Recommendation:* Make curriculum modules the primary visual hierarchy once loaded, group secondary utilities (`Rechercher`, `Glossaire`, `Favoris`, `Progression/Missions`, `Pratique`) into a compact 2-column grid or clean header/chip bar, and hide content-dependent tool routes when content fails to load. |
| **Academy Search (`29_AcademySearch_fr_dark_load-error_current-source.png`, `54-academy-search-ar-light.png`)** | Fails completely behind error state; search input unavailable. Even when healthy (`loader.ts`), only 2 items exist (`1` supplementary lesson + `1` Roediger source), with zero module/glossary results. | Learner trying to search AES topics finds nothing or gets blocked. |
| **Academy Glossary (`55-academy-glossary-ar-light.png`, `56`, `57`, `27_Academy_Glossary_Access.png`)** | **Current:** Black frame (`55`) followed by **unhandled React Native RedBox** (`56` Log 2/3, `57` Log 2/2 `<AcademyGlossaryWithFavoriteScreen />`). **Historical healthy state (`27`):** Screen title reads imperative verb `"Ouvrir le glossaire"` instead of noun `"Glossaire"`; empty state shows `"Aucun terme publié..."`. | Crash on user tap; even after fix, 0 published terms until Group A glossary terms are reviewed & published. |
| **Academy Favorites (`30`, `31`, `34_AcademyFavorites_fr_dark_after-fix.png`)** | N6 fixed the pre-fix RedBox (`30`/`31` -> `34` shows clean dark-mode error + retry). Still blocks due to the 11-URL bug, and ready state swaps `<AesScreenHeader>` for an inline back button (`AcademyFavoritesScreen.tsx:130-152` vs `159-166`). | Unify header/back pattern cleanly using `AesScreenHeader` in both loading/error and ready states. |
| **P25 & P14 Contact Sheets (`docs/SANAD_P25_RENDERED_ACTIVITIES/*.png`, `SANAD_P14_...png`, `SANAD_P16_E_...png`)** | P25 PNGs show clipped header/right edge (`p25-activity-01-fr393.png`) and blank SVG boxes because browser/Jest mocks did not serialize `<Svg>`. P16_E contact sheet renders hand-hygiene frames mostly empty/minimalist (`handrub-*`) vs detailed PPE (`ppe-*`), and embeds one malformed zoom overlay. P14 contact sheet shows mocked `ViewViewViewView` text. | Visual contact sheets do **not** validate native Android SVG/hotspot rendering (`RNSVGPath` build crash further blocks native verification). Device verification on fixed APK is mandatory once unblocked. |
| **RTL & Typography (`53`, `52`, `51`, `10`, `75`, `76`)** | Top clipping of `أ` hamza on `أكاديمية SANAD` (`53`); un-isolated `AES` in RTL card (`52`); `75` (`1.3`) vs `76` (`1.5`) Home screenshots confirmed pixel-identical in manifest (`MANIFEST.md:92-93`), leaving 1.5x scaling unverified cleanly on Academy. | Audit display header `lineHeight` / `paddingTop` for Arabic diacritics (`أ`/`إ`) and wrap embedded Latin acronyms with RTL isolates (`\u2066...\u2069`). |

---

## 13. Defects Ranked by Severity

| Rank & ID | Severity | Component / File | Verified Defect | Evidence |
|---|---|---|---|---|
| **D-01** | **S0 — Blocker** | `src/features/academy/validation.ts:66-74, 1152-1154` vs `node_modules/react-native/Libraries/Blob/URL.js:117-143` | `isValidHttpsUrl` invokes `new URL(value).protocol` / `.hostname`, which throws `not implemented` in React Native Android Hermes (no `react-native-url-polyfill`). Rejects all 11 valid bundled URLs and bricks live Academy on Android. | Verified by live Node vs RN `URL.js` inspection + screenshots `28`, `29`, `53`, `54`, `56`, `57`. |
| **D-02** | **S0 — Blocker** | `src/features/academy/screens/AcademyFavoritesEntryScreens.tsx:62, 91` | `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen` synchronously call `loadBundledAcademy({ locale })` inside `useMemo` during render, causing uncaught React Native RedBox crashes instead of graceful retry UI. | Live code + RedBox screenshots `56-after-academy-glossary-back.png` & `57-after-glossary-redbox-dismiss.png`. |
| **D-03** | **S0 — Native Blocker (External to JS Academy, blocks SVG Academy features)** | Fresh Android debug APK (`android/`) | Fresh APK fails at launch with `View config getter callback for component RNSVGPath must be a function (received undefined)`, preventing verification of `ImageHotspotActivityRenderer` and SVG animations on a fresh native build. | `docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md` (§1, §4, §5, §13) + animations/hotspots importing `react-native-svg`. |
| **D-04** | **S1 — Critical (Content Readiness)** | `src/features/academy/modules.ts` | **0% of core AES curriculum is published** (`0/5` modules, `0/12` core authored lessons, `7/19` core slots completely unauthored placeholders, `0/28` glossary terms, `0/3` animations). Production mode exposes only `1` study-method micro-lesson (`lesson-active-retrieval`). | `academy_live_inventory.json` counts (`publishedActive`). |
| **D-05** | **S1 — Major (Screen Defect)** | `src/features/academy/screens/AcademyRevisionScreen.tsx:27, 45-55` | Missing `<AcademyLoadStateView>` and `retry`: renders a completely **blank screen** below `<AesScreenHeader>` whenever `state.status !== 'ready'` (`loading` or `error`). | Direct code inspection (`L27, 45-55`). |
| **D-06** | **S1 — Major (Arabic Semantic Error)** | `src/features/academy/modules.ts:1662` (`lesson-immediate-response-boundary-explanation`) | AR translates `"cette distinction"` ("this distinction") as `"هذه المتابعة"` ("this follow-up"), creating clinical conceptual confusion with Module 4 follow-up. | `modules.ts:1662` + `lessonReviewPackages` warning. |
| **D-07** | **S1 — Major (Orphaned Content & Visual Mismatch)** | `src/features/academy/modules.ts:2708-2901`; `ImageHotspotActivityRenderer.tsx:240-278, 121` | All `3` P25 `image_hotspot` activities are orphaned (`0` lesson/objective links); `IllustrationForAsset` renders abstract boxes that fail to match P25 target coordinates (`exposure-wash` depicts centered capsule while targets lie left/right); pinch-zoom disables touch selection when `scale !== 1`. | `academy_live_inventory.json` + `ImageHotspotActivityRenderer.tsx`. |
| **D-08** | **S2 — Moderate (Governance & Schema Gaps)** | `src/features/academy/modules.ts`; `validation.ts`; `loader.ts`; `academy-access.ts` | **1)** M1 lessons `lesson-aes-definition`, `routes-categories`, `fluids-and-risk` labeled `contentCategory: 'educational'` despite `clinical_sensitive` review status. **2)** `lesson-p14-*` and `lesson-immediate-exposure-response` lack `review.version`, `estimatedMinutes`, and top-level `review.sourceReferences`. **3)** `3` M1 draft lessons (`curriculumScope` omitted), `3` active-retrieval successors unlisted in `supplementaryLessonIds`, `3` animation lessons have `0` activities. **4)** `19/28` glossary terms lack `sourceReferenceIds`; `3` archived/secondary study sources (`braiki-2019`, `tlili-2020/2022`) are orphaned in `pack.sourceReferences`. **5)** `PublicAcademyRoute` omits `'academyRevision'`. **6)** `filterActiveAcademyContent` drops `supplementaryLessonIds`. | Verified in Node + `types.ts`/`validation.ts`/`academy-access.ts`. |
| **D-09** | **S2 — Moderate (Inconsistent Clinical Claim & Stale Locators)** | `src/features/academy/modules.ts` (`claimSourceMappings` & `sourceReferences`) | M2-L4 omits `"squeezing"` (`claim-prohibited-gestures`) while supplementary `claim-immediate-exposure-response` includes `"squeezing/caustics"` without exact WHO 2024 clause locator; Baraketi (2026) DOI conflict remains open; Law 2004-63 lacks JORT facsimile; WHO/CDC/WHO-PEP lack local artifacts; stored `artifactSha256` uppercase vs lowercase hash check. | `modules.ts:5288-5596`; A18/A20 reports. |
| **D-10** | **S2 — Moderate (Terminology & Bidi/Glyph UX)** | `src/localization/index.ts`; `modules.ts`; `AcademyGlossaryScreen.tsx:172` | Arabic terminology clashes (`التصريح` vs `البلاغ` vs `الإبلاغ` for declaration; `المسرد` vs `المعجم` for glossary; 3 words for damaged skin; `التعرض عبر الجلد` vs `التعرض الجلدي النافذ`); `9h/17h` vs `9/5` time mismatch (`v1-1`); clipped `أ` hamza on `53-academy-landing-ar-light.png`; `"Ouvrir le glossaire"` verb used as Glossary screen title (`27`); ASCII `?` in 2 AR strings; un-isolated Latin acronyms (`AES`/`SANAD`/`CDC`). | `academy_i18n_keys.json`; `academy_bilingual_clinical_audit.json`; PNGs `27`, `52`, `53`. |
| **D-11** | **S2 — Moderate (UX Hierarchy, Progress Semantics & Preview Leaks)** | `AcademyLandingScreen.tsx`; `AcademyFavoritesScreen.tsx`; `AcademyProgressScreen.tsx`; `learner-progress.ts`; `learning-engine.ts` | Landing stacks 7 CTAs + pinned green Favorites bar + keeps dead sub-route buttons active during error (`28`, `53`); Education tab opens Help Glossary ahead of Academy (`51`, `34`); `AcademyLandingScreen` drops `preview` on Search/Glossary/Progress/Missions; `getAcademyLessonProgressStatus` marks `'completed'` regardless of incorrect/ungraded outcomes; RAM-only progress clashes with `[1,3,7,21]` day revision engine; `AcademyFavoritesScreen` drops `AesScreenHeader` in ready state. | Direct code inspection + screenshots `28`, `34`, `51`, `53`. |
| **D-12** | **S3 — Minor** | `modules.ts` | `10` meta-UI glossary terms (`term-lesson`, `term-quiz`, `term-alias`, etc.) clutter medical AES glossary; `matching` renderer unused (`0` items); `4` active-retrieval/core MCQs have only 2 options; `0/27` activities populate optional hints; `AcademyGlossaryVisual` renders abstract icon circles (`A/B/C`) instead of anatomical visuals; A40 `objective-active-retrieval-v1-3` asymmetric link design undocumented in UI. | `academy_live_inventory.json`; `AcademyGlossaryVisual.tsx`. |

---

## 14. What Should Be Preserved

1. **Frozen Product & PFE Governance Decisions (`PD-01`–`PD-15`, `OD-01`–`OD-05`, `ADR-02`):**
   - Independent public Academy entry (`AccessScreen`, guest mode isolation in `AppNavigator.tsx`, Nurse Home, Education Tab, Clinician Home) open without requiring AES declaration, care plan, or research participation (`PD-06`, `PD-07`).
   - SANAD brand name, green identity, logo, 5-tab bar (`Accueil`, `Éducation`, `Signaler un AES`, `Ma prise en charge`, `Profil`), and offline-first bundled architecture (`PD-01`, `PD-09`, `PD-11`).
   - Strict non-gamification (`0` XP/streaks/scores/leaderboards), no PEP/ARV drug calculators, no clinical mastery certification claims (`PD-13`, Compendium).
2. **Core Technical Infrastructure (`src/features/academy/`):**
   - Published-only content gate (`filterActiveAcademyContent` + `loadBundledAcademy`) with strict fail-close clinical validation rules (`types.ts`, `loader.ts`, `validation.ts` rules except the RN `URL` getter defect).
   - Typed `AcademyActivity` union + all `8` tested renderers (`Mcq`, `TrueFalse`, `MultiSelect`, `Ordering` with fixed `createInitialOrderingOrder`, `Matching`, `ConstructedRecall`, `ScenarioBranch`, `ImageHotspot` core geometry/24dp hit-test utilities) + unified `ActivityShell` feedback (`FeedbackSpec`) & `SanadFeedbackIndicator`.
   - `AcademyEducationalAnimationRenderer` playback controls, `reducedMotion` fallback, and `clinicalSensitivity` / `status === 'published'` enforcement.
   - `buildAcademySearchIndex` diacritic-insensitive normalization and `usePublishedAcademy` async/state hook architecture.
3. **Authored & Source-Bounded Editorial Assets:**
   - The `3` locally archived & SHA-256-verified primary source PDFs (`guide-national-aes-tunisie-2025.pdf`, `dssb-pnls-arv-tunisie-2020-server-2022.pdf`, `tunisia-organic-law-2004-63-ins-official-copy.pdf`) + extracted `.txt` corpora.
   - Non-clinical authored lessons `lesson-aes-exposure-and-reporting` (`M1-L4`), `lesson-prevention-system-safety` (`M5-L1`), and frozen v1.3.1 candidate `lesson-active-retrieval-v1-3` (`A40`), ready for human editorial/bilingual review.
   - All `10` remaining clinical core drafts + `p14` scenario + `ppe` / `hand-hygiene` supplementary drafts as **bounded under-review drafts** (without exposing or approving unreviewed medical guidance).
   - Working-tree `HelpGlossaryScreen` (offline Help & operational workflow definitions) as a clearly differentiated Help resource.

---

## 15. What Should Be Repaired

1. **Android Hermes Runtime Validation Crash (`D-01` — P0 Urgent Engineering Fix):**
   - Replace `new URL(value)` getter checks in `src/features/academy/validation.ts:isValidHttpsUrl` with a React-Native/Hermes-safe URL parser/regex matching `https://` + valid non-empty host authority (consistent with `AcademySourceCard`). Add a Hermes-like stub test simulating `URL.protocol`/`URL.hostname` throwing `not implemented`.
2. **Favorites Entry Synchronous Render Crash (`D-02` — P0 Urgent Engineering Fix):**
   - Update `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen` (`src/features/academy/screens/AcademyFavoritesEntryScreens.tsx:58-113`) to read `pack` via `usePublishedAcademy({ previewPack })` safely inside `state.status === 'ready'` (or pass pack state) so validation failures never throw during render (`56`/`57` RedBox).
3. **Revision Screen Blank Loading/Error State (`D-05`):**
   - Destructure `retry` in `AcademyRevisionScreen.tsx:27` and render `<AcademyLoadStateView state={state.status} onRetry={retry} />` when `state.status !== 'ready'`.
4. **Fresh Debug APK `RNSVGPath` Startup Crash (`D-03`):**
   - Outside Academy JS but required to validate native SVG animations/hotspots: diagnose RN `0.76.9` `react-native-svg` autolinking/Fabric/C++ build discrepancy in `android/` before native acceptance.
5. **Pack Structural, Metadata & Loader Cleanups (`D-08`, `D-09`):**
   - Include `supplementaryLessonIds` in `filterActiveAcademyContent` return value (`validation.ts:1409`).
   - Add `'academyRevision'` to `PublicAcademyRoute` union (`src/navigation/academy-access.ts:4-14`).
   - Normalize `artifactSha256` comparison/casing (`lowercase` or case-insensitive check); fix stale A20 claim locators for M3/M4; reconcile or annotate Baraketi DOI discrepancy; archive local reference copies/verify metadata (including CDC `publicationDate`, Roediger `retrievedAt`); fix `contentCategory` on `M1-L1/L2/L3` (`'clinical'`), add omitted `curriculumScope: 'core'` on `M1-L2/L3/L4`, add `review.version` & `estimatedMinutes` on `p14` and `immediate-exposure-response`, and remove or cleanly link orphaned `source-braiki-2019` / `tlili-2020/2022`.
6. **Hotspot Visual Alignment & Zoom Interaction (`D-07`):**
   - Repair `IllustrationForAsset` (`ImageHotspotActivityRenderer.tsx:240-278`) so drawn illustration anatomy accurately matches `targets` geometry (`exposure-wash` tap/soap/wound coordinates), allow tapping targets while zoomed (`scale !== 1`) using inverse transform or scaled coordinates, and attach the `3` P25 hotspot activities to their corresponding M2/M5 lessons (`hand-hygiene`, `ppe`, `skin-wash`).
7. **Bilingual & RTL Fixes (`D-06`, `D-10`, Pending Qualified Bilingual Review):**
   - Replace `M2-L1` Arabic `"هذه المتابعة"` -> `"هذا التمييز"` upon qualified FR/AR reviewer sign-off (`modules.ts:1662`).
   - Unify `Déclaration` (`التصريح` vs `البلاغ`), `Glossaire` (`المسرد` vs `المعجم`), `Peau lésée`, and `Exposition percutanée` across `localization/index.ts` and `modules.ts`; fix `9h/17h` vs `9/5` in `v1-1`; replace ASCII `?` in 2 AR strings; isolate Latin acronyms (`AES`, `SANAD`, `CDC`, `EPI`) with RTL directional isolates; fix Arabic display header top-clipping of `أ` hamza; change `AcademyGlossaryScreen` title key from verb `"Ouvrir le glossaire"` to noun `"Glossaire"`.
8. **UX Hierarchy, Preview Routing & Progress Honesty (`D-11`):**
   - Consolidate `AcademyLandingScreen` navigation (remove pinned competing `Mes favoris` bottom CTA bar, hide broken tool shortcuts when load fails, elevate the 5-module curriculum above utilities), fix `Education` tab card ambiguity (`Help Glossary` vs `Academy`), ensure `AcademyFavoritesScreen` uses `<AesScreenHeader>` consistently, forward `preview` consistently or disable incompatible utilities in preview mode, and distinguish `'completed'` vs `'attempted_incorrect'` / `'ungraded'` in `getAcademyLessonProgressStatus`.

---

## 16. What Must Be Authored

Content that **does not yet exist** (or lacks linked assessment/glossary/visual assets) and must be authored under explicit evidence & review gates:

1. **The 7 Unauthored Core Lesson Slots (ID-only placeholders today):**
   - **`module-react-immediately-lesson-03`:** Immediate response for **ocular & non-ocular mucosal projections** *(hard-blocked on clinical decision `CR-Q02`: rinse solution, duration `5` vs `5–10` vs `10–15` min, eye vs mouth separation)*.
   - **`module-consult-promptly-lesson-02`, `-03`, `-04` (3 lessons):** Undefined M3 scope *(requires curriculum scoping + Tunisian Guide §7.2–§7.3 alignment without inventing local hospital contacts or resolving disputed 4h/48h policy autonomously)* — recommended bounded topics: (02) preparing factual incident information for medical evaluation, (03) understanding what clinical assessment & initial baseline serology cover conceptually (referent physician role, CMI), (04) why prompt medical evaluation supports timely PEP decisions without SANAD advising drugs/timing.
   - **`module-understand-followup-lesson-02`, `-03`, `-04` (3 lessons):** Undefined M4 scope *(hard-blocked on `S12` contradiction `G-1`/`CR-10`, `H-1`, and Baraketi full-text/DOI resolution)* — recommended bounded topics once adjudicated: (02) conceptual overview of biological & tolerance follow-up (VIH/VHB/VHC), (03) non-clinical barriers & continuity support (`source-baraketi-2026` once verified), (04) distinguishing nurse documentation/reminders from clinician care-plan authority.
2. **Module Framing & Pedagogical Completeness:**
   - Module introductions and module-to-module transition recaps across M1–M5 (`estimatedMinutes` on all 5 modules).
   - Link `activity-p25-hand-rub-palm` -> `lesson-hand-hygiene-rubbing-movements` and `activity-p25-ppe-cuff` -> `lesson-ppe-donning-doffing-cdc-example-1` (plus add non-trivial activities so supplementary visual lessons are not `activityIds: []`), OR author dedicated practice items.
   - Link `glossaryTermIds` across all substantive lessons (minimum 2–4 domain terms per lesson), upgrade binary 2-option MCQs (`M1-L1`, `M1-L3`, `M2-L2`, `v1.0.0`) to 3–4 plausible options with `feedbackSpec`, author hints where appropriate, and author at least `1–2` `matching` items where pedagogically useful.
3. **Glossary Expansion & Clinical Sourcing:**
   - Author & source missing domain terms (`PEP/TPE`, `ARV`, `VIH`, `VHB`/`Ac anti-HBs`, `VHC`, `Médecin du travail`/`référent`, `Peau saine` vs `lésée`, `Rinçage oculaire/muqueux`, `Antiseptique`, `CMI`, `Confidentialité — Loi 2004-63 Art. 23`).
   - Add `sourceReferenceIds` to the `5` unsourced clinical terms (`term-biological-fluid`, `term-source-patient`, `term-consultation`, `term-medical-follow-up`, `term-declaration`) and remove or reclassify the `10` meta-UI jargon terms (`term-lesson`, `term-quiz`, `term-alias`, etc.).
4. **Legitimate Human Review & Approval Evidence (`publicationEvidence`):**
   - Replace synthetic `SANAD-A5-*` pack evidence and fill **0 existing human sign-offs** with traceable named clinical, bilingual FR/AR, and nursing-educational approvals (preserving `draft` / `under_clinical_review` states until obtained).

---

## 17. Recommended Small-Batch Execution Plan

Each batch is strictly single-concern, reversible, and verifiable without mixing engineering fixes with unapproved clinical authoring:

| Batch ID | Title & Tight Scope | Target Files / Domain | Depends On | Clinical Approval Needed? |
|---|---|---|---|---|
| **A1** | **Android Runtime Unblock & Safe Crash Prevention** (Replace `new URL` in `isValidHttpsUrl`, remove sync `loadBundledAcademy` from `AcademyFavoritesEntryScreens`, add load/retry UI to `AcademyRevisionScreen`, add `'academyRevision'` to `PublicAcademyRoute`, preserve `supplementaryLessonIds` in `filterActiveAcademyContent`) | `validation.ts`, `AcademyFavoritesEntryScreens.tsx`, `AcademyRevisionScreen.tsx`, `academy-access.ts`, Academy tests | **None (Ready immediately)** | No |
| **A2** | **UX Hierarchy, Navigation Disambiguation & Header Consistency** (Fix `AcademyLanding` button overload/favorites CTA/error-state hiding/preview forwarding, align `Education` tab labels & priority between Help Glossary vs Academy, fix `AcademyFavoritesScreen` ready header, fix `"Ouvrir le glossaire"` noun title + Arabic display header hamza clipping) | `AcademyLandingScreen.tsx`, `AcademyFavoritesScreen.tsx`, `AcademyGlossaryScreen.tsx`, `NurseJourneyScreens.tsx`, `src/localization/index.ts`, `AesScreenHeader.tsx` | **A1** | No |
| **A3** | **Fresh Android APK `RNSVGPath` Triage & Native Smoke Capture** (Isolate why fresh debug APK fails `RNSVGPath`, verify fixed A1/A2 JS bundle + fresh APK on emulator showing populated `v1.0.0`, Search, Glossary, Favorites, Revision without RedBox) | `android/` build config & runtime verification + emulator PNGs | **A1** | No |
| **A4** | **Source Registry, Metadata & Schema Reconciliation** (Lowercase `artifactSha256` normalization, add per-source excerpt schema in `ClaimSourceMapping`, populate missing `review.version`/`estimatedMinutes`/`curriculumScope`/`contentCategory` on M1/P14/Immediate/animations, resolve/flag Baraketi DOI & orphaned Braiki/Tlili entries, clarify WHO/CDC locators & archive permitted public WHO/CDC PDFs locally) | `types.ts`, `modules.ts`, `validation.ts`, `docs/evidence/sources/` | **A1** | No (documentary traceability only) |
| **A5** | **Glossary & Bilingual Terminology Standardization** (Harmonize FR/AR clinical lexicon across `modules.ts` & `localization/index.ts`—`التصريح`/`البلاغ`, `المسرد`/`المعجم`, `peau lésée`, `percutanée`; fix `9h/17h` in `v1-1`; strip ASCII `?` and add RTL isolates around Latin acronyms; link `glossaryTermIds` across M1–M5; separate/prune meta-UI jargon terms & source the 5 unsourced clinical terms; prepare M2 `"هذا التمييز"` correction candidate for sign-off) | `modules.ts`, `src/localization/index.ts`, glossary tests | **A4** | Bilingual/Editorial review; Clinical glossary review for medical definitions |
| **A6** | **Non-Clinical Track Publication Readiness (`v1.3.1`, `M1-L4`, `M5-L1`, Non-Clinical Glossary)** (Attach real independent educational/editorial & bilingual FR/AR review packets for `lesson-active-retrieval-v1-3`, `lesson-aes-exposure-and-reporting`, `lesson-prevention-system-safety`; upgrade 2-option MCQs & chunk >350-char text; retire superseded `v1.0.0`/`v1.1`/`v1.2` or promote `v1.3.1` once approved) | `modules.ts`, review packets (`docs/academy-review/`) | **A1, A4, A5 + External Editorial & Bilingual Review** | **No** (explicitly `non_clinical`) |
| **A7** | **Visual Interaction & Activity Completeness Repair** (`ImageHotspot` artwork alignment in `IllustrationForAsset` + zoom-tap coordinate fix, link orphaned P25 hotspots / add activities to `hand-hygiene` & `ppe` supplementary lessons, replace or hide placeholder `AcademyGlossaryVisual` unless true SVGs added, add module intros/transitions & clarify `getAcademyLessonProgressStatus` outcome honesty) | `ImageHotspotActivityRenderer.tsx`, `AcademyGlossaryVisual.tsx`, `learner-progress.ts`, `AcademyProgressScreen.tsx`, `modules.ts` | **A1, A3** (native SVG verified) | Visual clinical review before publishing clinical illustrations |
| **A8** | **Clinical Track M1 (`L1–L3`) & M5 (`L2–L3`) Human Review & Publication** (Submit frozen M1-L1/L2/L3 + M5-L2/L3 + P14 scenario + WHO handrub + CDC PPE packages with A4/A5 fixes to named Tunisian clinical & FR/AR reviewers; promote only explicitly signed lessons) | `modules.ts`, signed `publicationEvidence` records | **A4, A5, A7 + External Tunisian Clinical Sign-Off** | **YES — Mandatory** |
| **A9** | **Adjudicated Authoring of `M2` (`lesson-02/03/04`) & `M3`/`M4` (`02–04`) Slots** (Only **after** written clinical closure of `C-1`/`CR-01`/`CR-04`, `CR-Q02`, `G-1`/`CR-10`, `H-1`, and M3/M4 scoping: author the 7 unresolved core lessons, reconcile `immediate-exposure-response` with M2-L1..L4, review and publish) | `modules.ts`, `clinicalProtocolConfig.ts` alignment | **External Clinical & Academic Scope Decisions (Blocked today)** | **YES — Hard Blocker** |

---

## 18. Acceptance Criteria for Every Proposed Batch

| Batch | Objective Pass / Fail Acceptance Criteria |
|---|---|
| **A1** | `validateAcademyContent(BUNDLED_ACADEMY_CONTENT)` passes with `0` errors under **both** Jest/Node **and** a simulated Hermes `URL` environment where `.protocol` and `.hostname` throw; `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen` render `<AcademyLoadStateView>` instead of throwing when content validation fails; `AcademyRevisionScreen` renders `<AcademyLoadStateView>` with working `onRetry` in non-ready states; `PublicAcademyRoute` includes `'academyRevision'`; `filterActiveAcademyContent` preserves `supplementaryLessonIds`; all existing Academy & navigation Jest suites + `typecheck` pass. |
| **A2** | Emulator captures in FR + AR (Light & Dark) show: (a) Education tab distinctly differentiates Help Glossary vs Academy without leading with Help Glossary inside Academy branding; (b) `AcademyLandingScreen` hides unavailable tool routes during load/error, removes competing pinned green Favorites CTA, and surfaces clear curriculum hierarchy; (c) `AcademyGlossaryScreen` title uses noun (`Glossaire` / `المسرد`), not `"Ouvrir le glossaire"`; (d) `أكاديمية SANAD` retains full unclipped hamza (`أ`) on Android; (e) `AcademyFavoritesScreen` keeps `<AesScreenHeader>` consistently across loading, error, and ready states. |
| **A3** | Fresh debug APK installs cleanly on Android emulator, reaches `aesSplash` without `RNSVGPath` RedBox, navigates to `academy`, renders `lesson-active-retrieval`, `AcademySearchScreen`, `AcademyGlossaryScreen` (no RedBox crash), `AcademyFavoritesScreen`, and `AcademyRevisionScreen` cleanly on **both** Fresh APK and Metro. |
| **A4** | `modules.ts` `sourceReferences` have matching lowercase-normalized `artifactSha256`, complete `publicationDate`/`retrievedAt`, exact page/clause `locator` per source in `claimSourceMappings`, consistent `curriculumScope`/`contentCategory`/`review.version`/`estimatedMinutes` on every lesson, zero orphaned `sourceReferences`, and explicit disposition of `Baraketi (2026)` DOI variants without fabricating verification. |
| **A5** | Zero FR/AR terminology contradictions (`التصريح` vs `البلاغ`, `المسرد` vs `المعجم`, `peau lésée`) across `modules.ts` and `localization/index.ts`; `0` numeral mismatches (`v1-1` `9h/17h`), `0` ASCII `?` inside Arabic prose, Unicode bidi isolation verified around embedded Latin acronyms in RTL screenshots, `0` unsourced clinical glossary terms, and M2 Arabic fix `"هذا التمييز"` signed off by qualified bilingual reviewer. |
| **A6** | Real named human reviewer IDs, dates, and records exist in `publicationEvidence` for `lesson-active-retrieval-v1-3` (`A40`), `M1-L4`, and `M5-L1` (no `SANAD-A5-*` synthetic placeholder evidence); mobile paragraph lengths split <= 280 chars; all tests, `typecheck`, and `validateAcademyContent({ activeContentOnly: true })` pass; `M1-L4` & `M5-L1` render cleanly in published Academy on Android emulator. |
| **A7** | `IllustrationForAsset` graphics visually align with `ImageHotspotActivity` target coordinates on real Android device/emulator (non-blank SVG render); pinching/zooming preserves accurate normalized tap selection; `hand-hygiene` and `ppe` supplementary lessons contain linked practice activities; `AcademyProgressScreen` distinguishes `"completed correctly"` vs `"submitted (incorrect/ungraded)"`. |
| **A8** | Signed external Tunisian clinical, bilingual, and educational review records received and recorded per lesson for `M1-L1..L3`, `M5-L2..L3`, `P14`, `hand-hygiene`, `ppe`; published validation (`activeContentOnly: true`) succeeds with zero unapproved `clinical_sensitive` leakage. |
| **A9** | Written clinical protocol resolutions exist for `C-1`/`CR-01`/`CR-04`, `CR-Q02`, `G-1`/`CR-10`, `H-1`, plus approved M3/M4 lesson syllabus; all `7` planned core slots authored with FR/EN/AR parity, 3–4 option assessments/scenarios, claim mappings, glossary links, and signed human approvals; all `5` modules reach `'published'` only after verification. |

---

## 19. Explicit Blockers, Dependencies, and Unresolved Evidence

1. **Runtime Technical Blockers (Resolvable Internally):**
   - `validation.ts:isValidHttpsUrl` throwing under Hermes `URL.js` (blocks all live Academy content on Android).
   - `AcademyFavoritesEntryScreens.tsx:62, 91` synchronous `loadBundledAcademy()` calls causing RedBox crashes on `academyLesson` and `academyGlossary`.
   - Fresh APK `RNSVGPath` startup crash blocking on-device native verification of SVG hotspots and animations.
   - `AcademyRevisionScreen.tsx` blank error/loading render.
2. **External Clinical Approvals & Open Constraints (External Authority Only — Cannot Be Resolved by Code):**
   - **`C-1` / `CR-01` / `CR-04` (Skin antisepsis):** Guide p. 13 specifies water + soap, rinsing, drying, and generic `"antiseptiques"` without product, concentration, or contact duration (blocks complete `M2-L2` clinical instruction & alignment with `clinicalProtocolConfig.ts`).
   - **`CR-Q02` (Ocular & mucosal irrigation):** Conflicting durations (`>=5` min Tunisia Guide p. 13 vs reported `5–10` min CHU Monastir vs unverified `10–15` min ANSI Z358.1 vs no duration in OSHA §1910.1030) and lack of separate oral vs eye protocol (hard-blocks authoring `module-react-immediately-lesson-03` and approving `lesson-immediate-exposure-response`).
   - **Prohibited gestures inconsistency (`M2-L4` vs `immediate-exposure-response`):** Guide p. 13 lists `faire saigner`, `sucer`, `garrot`; supplementary lesson adds `"squeezing"` and `"caustics"` (`WHO PEP 2024` lacks exact page locator).
   - **`G-1` / `CR-10` / `S12` HIV Follow-up Contradiction & `H-1` Timing:** Internal Guide contradictions (`p. 18` Table III `"S12 sauf en cas de TPE"` vs `§7.4.3` vs Annex `p. 26`) + disputed 4h vs 48h declaration/consultation wording (`§7.2`) hard-block `module-understand-followup-lesson-02/03/04` and M3 clinical timelines.
3. **Missing Primary Documents & Bibliographic Discrepancies:**
   - **Absent primary texts:** `Research Programme I`, `N6-R1`, `"Prompt Claude For UX Ideas"` transcripts, **INRS AA 775**, **CHU Monastir** PDF/page, **ANSI Z358.1**, **Braiki (2019)**, **Tlili (2020/2022)**, **Baraketi (2026)** full text, JORT gazette copy of Law 2004-63, and locally archived copies of **WHO (2009)**, **CDC PPE**, **WHO PEP (2024)**.
   - **Baraketi (2026) DOI discrepancy:** `10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021` for PMID `42962767` remains unresolved.
4. **Human Governance & Linguistic Approvals:**
   - **Zero** named Tunisian clinical reviewers, qualified FR/AR medical linguists, or nursing-educational reviewers are recorded anywhere in the repository (`SANAD-A5-*` pack evidence is self-generated validation metadata).
   - Academic supervisor approval of PFE framing & any future evaluation protocol (`T0/T1` study design outside SANAD SQLite per `PD-13`).

---

## 20. Final Recommendation for the Immediate Next Batch

Authorize **Batch A1 (Android Runtime Unblock & Safe Crash Prevention)** as the immediate next engineering step:

1. **Exact scope of A1:**
   - Repair `isValidHttpsUrl` in `src/features/academy/validation.ts:66-74` to avoid React Native Hermes's unimplemented `new URL().protocol` / `.hostname` getters while preserving strict `https://` authority validation.
   - Refactor `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen` (`src/features/academy/screens/AcademyFavoritesEntryScreens.tsx:58-113`) to eliminate synchronous `loadBundledAcademy()` calls during render, matching N6's safe `usePublishedAcademy` pattern.
   - Wire `<AcademyLoadStateView state={state.status} onRetry={retry} />` into `AcademyRevisionScreen.tsx:27, 45-55`.
   - Preserve `supplementaryLessonIds` in `filterActiveAcademyContent` (`validation.ts:1409`) and add `'academyRevision'` to `PublicAcademyRoute` (`src/navigation/academy-access.ts:4-14`).
2. **Why A1 first:** Zero external clinical approvals are required, zero clinical wording or publication state changes occur, all SANAD frozen product decisions are preserved, and A1 immediately unblocks Android runtime execution of the Academy (eliminating the `11-URL` Hermes load failure, the `AcademyGlossary`/`AcademyLesson` RedBox crash, and the blank `AcademyRevision` state) so subsequent UX (A2), native APK `RNSVGPath` verification (A3), source/glossary normalization (A4–A5), and non-clinical readiness (A6) batches can execute against a working Android Academy.

**STOP — Per A0 read-only rules, implementation of A1 has not been started. Awaiting explicit user authorization.**

---

## Appendix A — Machine-Readable Live Content Inventory Snapshot

*(Embedded inside this single deliverable per §4 and §9–10 rules so no extra repository file is created; values extracted directly from `src/features/academy/modules.ts`, `validation.ts`, `loader.ts`, and `preview.ts` on 2026-12-10.)*

```json
{
  "auditDate": "2026-12-10",
  "repoHead": "6613859de9978f0de6ad048cfd758fcd26a70a35",
  "branch": "migration/aes-guardian",
  "pack": {
    "id": "sanad-academy",
    "version": "1.0.0",
    "status": "published",
    "supportedLocales": ["fr", "en", "ar"],
    "supplementaryLessonIds": [
      "lesson-active-retrieval",
      "lesson-p14-reporting-and-prevention-scenario",
      "lesson-immediate-exposure-response",
      "lesson-hand-hygiene-rubbing-movements",
      "lesson-ppe-donning-doffing-cdc-example-1"
    ]
  },
  "counts": {
    "raw": {
      "modules": 5,
      "authoredLessonObjects": 20,
      "lessonsByStatus": {
        "published": 1,
        "under_clinical_review": 10,
        "draft": 9
      },
      "coreAuthoredLessons": 12,
      "coreIdOnlyPlaceholders": 7,
      "supplementaryAuthoredLessons": 8,
      "supplementaryListedIds": 5,
      "supplementaryUnlistedCandidates": 3,
      "objectives": 20,
      "objectivesByStatus": {
        "published": 1,
        "under_clinical_review": 10,
        "draft": 9
      },
      "activities": 27,
      "activitiesByStatus": {
        "published": 1,
        "under_clinical_review": 10,
        "draft": 16
      },
      "activityTypesDefined": 8,
      "activityTypesInstantiated": 7,
      "activityTypesBreakdown": {
        "mcq": 14,
        "true_false": 4,
        "scenario_branch": 3,
        "image_hotspot": 3,
        "multi_select": 1,
        "ordering": 1,
        "constructed_recall": 1,
        "matching": 0
      },
      "orphanedActivities": [
        "activity-p25-hand-rub-palm",
        "activity-p25-ppe-cuff",
        "activity-p25-exposure-wash"
      ],
      "glossaryTerms": 28,
      "glossaryTermsWithVisual": 0,
      "glossaryTermsWithoutSource": 19,
      "educationalAnimations": 3,
      "animationScenesTotal": 21,
      "sourceReferences": 11,
      "claimSourceMappings": 16,
      "lessonReviewPackages": 16,
      "helpGlossaryTermsSeparate": 14
    },
    "publishedLoadedByLoader": {
      "modules": 0,
      "lessons": 1,
      "lessonIds": ["lesson-active-retrieval"],
      "objectives": 1,
      "activities": 1,
      "glossaryTerms": 0,
      "educationalAnimations": 0,
      "sourceReferences": 1,
      "sourceIds": ["source-roediger-butler-2011"],
      "searchIndexCountFromLoadedPack": 2,
      "searchIndexCountFromFilterActive": 0
    },
    "validation": {
      "nodeValidateAllIssues": 0,
      "nodeValidateActiveIssues": 0,
      "androidHermesExpectedIssues": 11,
      "androidHermesCause": "URL.protocol and URL.hostname throw not implemented in react-native/Libraries/Blob/URL.js"
    }
  },
  "modules": [
    { "id": "module-understand-aes", "status": "draft", "authoredLessons": ["lesson-aes-definition", "lesson-aes-routes-categories", "lesson-aes-fluids-and-risk", "lesson-aes-exposure-and-reporting"], "plannedOnlyIds": [] },
    { "id": "module-react-immediately", "status": "draft", "authoredLessons": ["lesson-immediate-response-boundary", "module-react-immediately-lesson-02", "module-react-immediately-lesson-04"], "plannedOnlyIds": ["module-react-immediately-lesson-03"] },
    { "id": "module-consult-promptly", "status": "draft", "authoredLessons": ["lesson-professional-consultation-boundary"], "plannedOnlyIds": ["module-consult-promptly-lesson-02", "module-consult-promptly-lesson-03", "module-consult-promptly-lesson-04"] },
    { "id": "module-understand-followup", "status": "draft", "authoredLessons": ["lesson-professional-follow-up-boundary"], "plannedOnlyIds": ["module-understand-followup-lesson-02", "module-understand-followup-lesson-03", "module-understand-followup-lesson-04"] },
    { "id": "module-prevent-aes", "status": "draft", "authoredLessons": ["lesson-prevention-system-safety", "lesson-prevention-standard-precautions", "lesson-prevention-sharps-workspace"], "plannedOnlyIds": [] }
  ],
  "sourceReferences": [
    { "id": "source-who-handrub-poster-2009", "status": "verified_primary_artifact", "localArtifact": null, "sha256Match": null, "validHttpsUrl": true },
    { "id": "source-cdc-ppe-sequence", "status": "verified_primary_artifact", "localArtifact": null, "sha256Match": null, "validHttpsUrl": true },
    { "id": "source-roediger-butler-2011", "status": "verified_secondary_record", "localArtifact": null, "sha256Match": null, "validHttpsUrl": true },
    { "id": "source-guide-national-aes-2025", "status": "verified_primary_artifact", "localArtifact": "docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf", "sha256MatchCaseInsensitive": true, "validHttpsUrl": true },
    { "id": "source-who-post-exposure-prophylaxis-2024", "status": "verified_primary_artifact", "localArtifact": null, "sha256Match": null, "validHttpsUrl": true },
    { "id": "source-dssb-arv-2022", "status": "verified_primary_artifact", "localArtifact": "docs/evidence/sources/a8/dssb-pnls-arv-tunisie-2020-server-2022.pdf", "sha256MatchCaseInsensitive": true, "validHttpsUrl": true },
    { "id": "source-tunisia-privacy-law-2004-63", "status": "verified_primary_artifact", "localArtifact": "docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf", "sha256MatchCaseInsensitive": true, "validHttpsUrl": true },
    { "id": "source-braiki-2019", "status": "verified_secondary_record", "localArtifact": null, "sha256Match": null, "validHttpsUrl": true, "referencedLive": false },
    { "id": "source-tlili-aouicha-2020", "status": "verified_secondary_record", "localArtifact": null, "sha256Match": null, "validHttpsUrl": true, "referencedLive": false },
    { "id": "source-tlili-aouicha-2022", "status": "verified_secondary_record", "localArtifact": null, "sha256Match": null, "validHttpsUrl": true, "referencedLive": false },
    { "id": "source-baraketi-2026", "status": "verified_secondary_record", "localArtifact": null, "sha256Match": null, "validHttpsUrl": true, "doiConflict": true }
  ]
}
```
