# SANAD — A2: Academy UX Hierarchy, Navigation Disambiguation & Header Consistency Implementation Report

**Batch ID:** A2 (`A2.1`–`A2.5`)  
**Date:** 2026-12-11  
**Repository:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Final Disposition:** **ACCEPTED AT SOURCE LEVEL — NATIVE ANDROID VISUAL CONFIRMATION DEFERRED**

---

## 1. Executive Summary and Final Disposition

Batch A2 resolved all five source-level UX hierarchy, navigation disambiguation, glossary copy, Arabic hamza header clipping, and Favorites header consistency defects identified in A0 (`A2.1`–`A2.5`), while preserving SANAD's offline-first architecture, green visual identity, UI Kitten / `ThemeContext` / `AppText` / `SanadPressable` stack, independent guest access, published-only filtering, session-only Favorites storage, clinical governance boundaries, and A1 runtime stability fixes.

- **Verified source outcome:** All 12 A2 source-level acceptance criteria pass. Full post-edit verification succeeded with `0` TypeScript errors, `0` ESLint errors (`0` new warnings across the 14 edited files; `379` pre-existing repo-wide warnings), `0` `git diff --check` whitespace errors, `4/4` focused updated Jest suites passing (`117/117` tests), and `106/106` full-repo Jest suites passing (`1,954/1,954` tests, including `+7` net new A2 regression tests over A1's `1,947`).
- **Deferred native stage:** Per explicit programme sequencing, no Gradle command, APK build, APK install, emulator launch, or physical-device check was executed in A2. All visual/runtime device checks listed in Section 11 remain deferred to the final Android confirmation phase.

---

## 2. Materials Consulted

All source, research, visual, and prompt governance documents consulted directly prior to or during A2:

- Prompt & Governance Standard:
  - `.agents/skills/sanad-prompt-standard/SKILL.md`
- Audit & Batch Baseline Reports:
  - `docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md`
  - `docs/SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md`
- Master Programme, Research Synthesis & Academy Specifications:
  - `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
  - `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
  - `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
  - `docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md`
  - `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- Prior Implementation & Native UX Reports:
  - `docs/SANAD_N1_TYPOGRAPHY_ARABIC_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_N3_NURSE_HOME_SIMPLIFICATION_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_N5_INTERACTION_NAVIGATION_POLISH_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_N6_...` (latest N6 native acceptance & preservation disclosure)
  - `docs/SANAD_P07_GLOSSARY_FOUNDATION_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P21_APPLICATION_WIDE_LANGUAGE_IMPLEMENTATION_REPORT.md`
  - Academy batch reports (`P14`, `P16`, `P18`, `P19`, `P22`, `P23`, `P25`, `P28`)
- Visual Screenshot Evidence & UI XML Dumps:
  - `docs/screenshots/SANAD_CURRENT_APP_FULL_2026-12-10/51-education-ar-light.png`
  - `docs/screenshots/SANAD_CURRENT_APP_FULL_2026-12-10/52-help-glossary-ar-light.png`
  - `docs/screenshots/SANAD_CURRENT_APP_FULL_2026-12-10/53-academy-landing-ar-light.png` and `.xml`
  - `docs/workflow screenshots and testing/27_Academy_Glossary_Access.png`
  - `docs/screenshots/SANAD_N6_ANDROID_ACCEPTANCE/` captures `28_AcademyLanding_fr_dark_load-error_current-source.png` and `34_AcademyFavorites_fr_dark_after-fix.png`
- Explicit unavailability disclosure: Research Programme I remains absent from the repository and was not reconstructed or inferred.

---

## 3. Repository Baseline, Reconciliation & Final Status

| Metric / Item | Pre-A0 Baseline | Pre-A1 (Post-A0) | Pre-A2 (Post-A1) | Final Post-A2 (After Report) | Notes |
|---|---|---|---|---|---|
| **Workspace Path** | `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2` | Unchanged | Unchanged | Unchanged | Verified live |
| **Branch** | `migration/aes-guardian` | `migration/aes-guardian` | `migration/aes-guardian` | `migration/aes-guardian` | No branch switch |
| **HEAD** | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859...` | `6613859...` | `6613859...` | 2 commits ahead of `origin/migration/aes-guardian` (`31b5582`) |
| **Total Porcelain (`-uall`)** | **1,014** | **1,015** | **1,016** | **1,017** | Exact `+1` progression from each batch report |
| **Staged Entries** | `0` | `0` | `0` | `0` | Zero staging/commits |
| **Unstaged Modified (` M`)** | `154` | `154` | `154` | `154` | All `11` A2 tracked files were already ` M` |
| **Unstaged Deleted (` D`)** | `1` | `1` | `1` | `1` | `src/assets/images/welcome/sanad-welcome-illustration.png` preserved |
| **Untracked (`??`)** | `859` | `860` (`+1` A0 report) | `861` (`+1` A1 report) | `862` (`+1` A2 report) | `3` A2 untracked files were already `??`; `+1` = this report |

### Baseline Reconciliation (`1,014` in A0 vs. `1,015` in A1 vs. `1,016` at A2 Start)
No undocumented worktree mutation occurred between A0, A1, and A2:
1. A0 measured `1,014` (`154 M`, `1 D`, `859 ??`) **before** writing `docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md` (`+1 ??`), yielding `1,015` (`860 ??`) at A1 start.
2. A1 edited `7 M` + `3 ??` pre-existing files and created `docs/SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md` (`+1 ??`), yielding `1,016` (`861 ??`) at A2 start.
3. A2 edited `11 M` + `3 ??` pre-existing files (`1,016` prior to writing this report) and created `docs/SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md` (`+1 ??`), yielding `1,017` (`0` staged, `154 M`, `1 D`, `862 ??`).

---

## 4. Preservation Confirmation

- **10 tracked `.gradle` cache files (`android/.gradle/*`):** Verified untouched (`checksums.lock`, `executionHistory.bin`, `executionHistory.lock`, `fileHashes.bin`, `fileHashes.lock`, `resourceHashesCache.bin`, `buildOutputCleanup.lock`, `outputFiles.bin`, `file-system.probe`, `buildLogic.lock`).
- **Pre-existing deletion & generated Android outputs:** ` D src/assets/images/welcome/sanad-welcome-illustration.png` and all Android Java/XML (`SanadBiometric*`, `SanadLocalNotifications*`, `SanadPdfExporter*`, `AndroidManifest.xml`, `MainApplication.java`, `android/app/build.gradle`) and build outputs remain untouched.
- **Bundled Academy content, metadata, URLs, and dependencies untouched:** Verified live timestamps & file sizes unchanged (`src/features/academy/modules.ts` `08/12/2026 15:47:54`, `380,807` bytes; `package.json` `06/12/2026 18:56:17`, `1,942` bytes; `package-lock.json` `06/12/2026 18:56:18`, `505,333` bytes). Zero publication statuses, clinical wording, review statuses, source URLs, or SQLite schemas/migrations were modified.
- **Preserved A1 guarantees:** Hermes-safe URL validation, non-synchronous entry wrapper loading, `AcademyRevisionScreen` load/retry states, `supplementaryLessonIds` preservation, and `academyRevision` public guest allowlist remain intact.

---

## 5. A2 Objectives and Original Findings

| Objective | Original A0 / Screenshot Finding | Target Files |
|---|---|---|
| **A2.1** | `AcademyLandingScreen` placed exploratory preview (`academy-preview-open`) above primary content, rendered all 5 content-backed tool buttons unconditionally even during `loading`/`error` or when destination screens had `0` items (e.g., bundled Glossary `0`, bundled Missions `0`), and `AcademyLandingWithFavoritesScreen` pinned a solid-green (`colors.primary`) Favorites bar (`academy-home-favorites-shortcut`) at the bottom even on error/preview/empty states, competing visually with primary learning CTAs. | `AcademyLandingScreen.tsx`, `AcademyFavoritesEntryScreens.tsx`, `src/localization/index.ts` |
| **A2.2** | `NurseEducationHomeScreen` (`Éducation AES` tab) listed `"Glossaire des expositions"` / `"معجم التعرض"` (opening `helpGlossary`, an app guide + 4-term static exposure subset) *above* `"Ouvrir l’Académie"` (`sparkles` icon), creating ambiguity against Academy's own pack-backed glossary; `HelpGlossaryScreen`'s quick link (`help.link.glossary`) said `"Ouvrir le glossaire"` / `"فتح المسرد"` inside the Help Centre without distinguishing it from Help's own glossary tab (`helpGlossary.tabGlossary`). | `NurseJourneyScreens.tsx`, `HelpGlossaryScreen.tsx`, `src/localization/index.ts` |
| **A2.3** | `academy.glossary` used the action verb `"Ouvrir le glossaire"` / `"Open the glossary"` / `"فتح المسرد"` as both a button label *and* screen/stack page titles (`AcademyGlossaryScreen`, `AcademyGlossaryWithFavoriteScreen`, `DirectionalStackBackButton.tsx`). | `src/localization/index.ts`, `AcademyGlossaryScreen.tsx`, `AcademyFavoritesEntryScreens.tsx`, `DirectionalStackBackButton.tsx` |
| **A2.4** | Live Android screenshot/XML (`53-academy-landing-ar-light.png` & `.xml`) showed top clipping of the Arabic initial hamza in `"أكاديمية SANAD"` (appearing visually as `"اكاديمية SANAD"`) because `getTypographyRoleTokens` used tight Latin line-heights (`lineHeight: 36` on `28px` `pageTitle`) and `AesScreenHeader` / `NurseEducationHomeScreen` lacked top vertical clearance for tall Arabic ascenders/hamzas. | `fontFamilies.ts`, `AesScreenHeader.tsx`, `NurseJourneyScreens.tsx`, `HelpGlossaryScreen.tsx` |
| **A2.5** | `AcademyFavoritesScreen` used `<AesScreenHeader>` in `loading`/`error` states (`L156-174`), but switched to an inline `<View style={styles.header}>` with a `24px` `<AppText>` title plus a separate outline `"Retour à l'Académie"` button (`academy-favorites-back`) in `ready`/`empty` states, causing header layout jumps and mismatched `canGoBack` fallback logic. | `AcademyFavoritesScreen.tsx` |

---

## 6. Before / After Behavior per Objective

### A2.1 — Academy Landing Hierarchy & Honest Tool Availability
- **Before:** Exploratory `academy-preview-open` sat at the top of `ScrollView` above progress dashboard and lessons. All 5 secondary tools (`academy-open-practice`, `academy-open-search`, `academy-open-glossary`, `academy-open-progress`, `academy-open-missions`) rendered unconditionally with thick `primaryAction` borders regardless of `loading`/`error` or empty destination stores. `AcademyFavoritesAction` rendered a solid-green pinned slab (`colors.primary`) over every state, including error and preview mode.
- **After:**
  1. Primary section sits first (`academy-dashboard` with filled green `academy-dashboard-continue` as `#1 Primary` CTA, followed by `academy-curriculum-title` + published modules, or `academy-supplementary-lessons`, or `academy-empty-state` when `0` published content exists).
  2. Content-dependent tools (`secondaryTools` inside `academy-tools-section` with calm `palette.surface` / `palette.borderSubdued` styling, domain icons, RTL row mirroring, and trailing `forward-chevron`) appear **only** when `state.status === 'ready'` and their live destination check returns usable items (`getPracticeEligibleQuestions`, `buildAcademySearchIndex`, `getPublishedAcademyGlossaryTerms`, published module/lesson progress eligibility, `buildAcademyMissions` / `buildAcademyLearningSuggestions`). When live bundled content omits unpublished Glossary/Missions, calm `academy-tools-unavailable-note` informs the user. During `loading`/`error` or completely empty packs, content tools are hidden.
  3. Exploratory `academy-preview-open` is demoted below primary content and tools (subdued surface outline) when `!previewMode && state.status !== 'loading'`.
  4. `AcademyLandingWithFavoritesScreen` inspects `usePublishedAcademy` and `useAcademyFavoritesStore` and renders `AcademyFavoritesAction` **only** when `state.status === 'ready' && !previewMode && hasFavoriteTargets` (at least one favoriteable published lesson/glossary term or saved favorite), restyled as a calm secondary outlined footer (`colors.card`, `colors.border`, `heart` icon + `colors.primary` label).

### A2.2 — Disambiguating Help Glossary vs. Academy Glossary
- **Before:** `NurseEducationHomeScreen` (`Éducation`) led with `Glossaire des expositions` (`icon="book"`) ahead of `Ouvrir l’Académie` (`icon="sparkles"`), and Help's `help-link-glossary` read `Ouvrir le glossaire`. Users confused the 4-term/14-term static Help Glossary (`helpGlossary`) with Academy's pack-backed terminology (`academyGlossary`).
- **After:**
  1. `NurseEducationHomeScreen` places **`nurse-education-academy` first** (`book-open` icon -> **`Académie SANAD` / `SANAD Academy` / `أكاديمية SANAD`**; description explicitly notes structured modules, practice, and offline educational search) and **`nurse-education-glossary` second** (`help-circle` icon -> **`Centre d’aide & définitions AES` / `Help Centre & AES definitions` / `مركز المساعدة ومصطلحات التعرّض`**; description explicitly states offline app guide and operational reporting definitions separate from Academy lessons).
  2. `helpGlossary.subtitle` clarifies that Help provides SANAD usage guidance and operational reporting definitions (while keeping `helpGlossary.title` unchanged for compatibility).
  3. `help.link.glossary` (`help-link-glossary` inside Help Centre) reads **`Consulter le glossaire de l’Académie` / `Browse Academy glossary` / `تصفح مسرد الأكاديمية`**, clearly identifying its target as the Academy glossary before navigating to `academyGlossary`.
  4. Data sources, route restrictions, and guest isolation remain completely untouched.

### A2.3 — Replacing Confusing Glossary Action Verb Title
- **Before:** `academy.glossary` (`"Ouvrir le glossaire"` / `"Open the glossary"` / `"فتح المسرد"`) was reused on buttons, `AcademyGlossaryScreen` headers, `AcademyGlossaryWithFavoriteScreen` load fallback, and `DirectionalStackBackButton` `STACK_TITLE_KEYS`.
- **After:** Added dedicated noun key **`academy.glossary.title`** (`Glossaire de l’Académie` / `Academy glossary` / `مسرد الأكاديمية`) and updated `AcademyGlossaryScreen` (both ready and non-ready headers), `AcademyGlossaryWithFavoriteScreen` fallback header, and `DirectionalStackBackButton.STACK_TITLE_KEYS.academyGlossary` to use `academy.glossary.title`; updated action key `academy.glossary` (`Consulter le glossaire de l’Académie` / `Browse Academy glossary` / `تصفح مسرد الأكاديمية`) and `academy.glossary.searchLabel` across FR/EN/AR.

### A2.4 — Preventing Arabic Hamza Header Clipping
- **Before:** `getTypographyRoleTokens` used `36px` lineHeight for `28px` `pageTitle`/`display` and `44px` for `hero` across all locales; `AesScreenHeader`, `NurseEducationHomeScreen`, and `HelpGlossaryScreen` rendered Arabic headers without extra top ascent padding.
- **After:**
  1. `getTypographyRoleTokens` in `src/theme/tokens/fontFamilies.ts` expands Arabic (`locale === 'ar'`) vertical line-heights (`hero`: `50`, `pageTitle`: `44`, `secondaryPageTitle`: `40`, `display`: `44`) while leaving Latin (`en`/`fr`) tokens unchanged (`44`/`36`/`32`/`36`).
  2. `AesScreenHeader.tsx` applies `styles.titleRtl` (`lineHeight: 44, paddingTop: 4, letterSpacing: 0, textTransform: 'none'`) in RTL so top hamzas (`أ` in `"أكاديمية SANAD"`) have explicit top glyph clearance without fixed widths, text alterations, uppercase transforms, positive tracking, or disabling `allowFontScaling`.
  3. `NurseEducationHomeScreen` and `HelpGlossaryScreen` apply analogous Arabic RTL `lineHeight`/`paddingTop` clearance and zero tracking on their page titles.

### A2.5 — Consistent `AcademyFavoritesScreen` Header Across All States
- **Before:** Ready/empty states omitted `<AesScreenHeader>`, rendering an inline `24px` title + duplicate `academy-favorites-back` outline button with slightly mismatched `canGoBack` fallback logic vs. non-ready states.
- **After:** Unified both branches with shared `handleBack` (`navigation.canGoBack()` -> `goBack()`, fallback `navigation.navigate('academy')`) and persistent `<AesScreenHeader title={t('academy.favorites.title', locale)} wrapText onBack={handleBack} testID="academy-favorites-header" />` inside `<SafeAreaView edges={['top', 'left', 'right', 'bottom']}>`, replacing the inline header + redundant `academy-favorites-back` button with a clean bordered session-notice card (`academy-favorites-session-notice`).

---

## 7. Exact Files Changed (14 Pre-Existing Worktree Files + 1 New Report)

### 7.1 Production Source Files Edited (10)

| File | Pre-A2 Status | Purpose of Change |
|---|---|---|
| `src/localization/index.ts` | ` M` | Added `academy.glossary.title`, `academy.landing.curriculumTitle`, `academy.landing.toolsTitle`, `academy.landing.toolsPreparingNote`; refined `academy.glossary`, `academy.glossary.searchLabel`, `help.link.glossary`, `helpGlossary.subtitle`, and `nurse.education.*` across FR/EN/AR. |
| `src/theme/tokens/fontFamilies.ts` | ` M` | Increased Arabic-locale vertical `lineHeight` on `hero` (`50`), `pageTitle` (`44`), `secondaryPageTitle` (`40`), and `display` (`44`) while keeping Latin scale identical. |
| `src/features/aes-guardian/components/AesScreenHeader.tsx` | ` M` | Added `styles.titleRtl` (`lineHeight: 44, paddingTop: 4, letterSpacing: 0, textTransform: 'none'`) in RTL to prevent top Arabic hamza clipping. |
| `src/navigation/DirectionalStackBackButton.tsx` | ` M` | Switched `STACK_TITLE_KEYS.academyGlossary` from `'academy.glossary'` to `'academy.glossary.title'`. |
| `src/features/academy/screens/AcademyGlossaryScreen.tsx` | ` M` | Switched non-ready and ready `<AesScreenHeader>` titles to `t('academy.glossary.title', locale)`. |
| `src/features/academy/screens/AcademyFavoritesEntryScreens.tsx` | `??` | Switched `AcademyGlossaryWithFavoriteScreen` load fallback to `academy.glossary.title`; gated `AcademyFavoritesAction` in `AcademyLandingWithFavoritesScreen` to `ready && !previewMode && hasFavoriteTargets` with calm secondary card styling (`heart` icon + bordered surface). |
| `src/features/academy/screens/AcademyFavoritesScreen.tsx` | `??` | Unified `loading`, `error`, `empty`, and `ready` headers with shared `handleBack` and `<AesScreenHeader testID="academy-favorites-header">`; removed inline duplicate title and `academy-favorites-back`; converted session notice into `academy-favorites-session-notice` card. |
| `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` | ` M` | Reordered `NurseEducationHomeScreen` cards (`nurse-education-academy` with `book-open` first, `nurse-education-glossary` with `help-circle` second) and added Arabic RTL `lineHeight: 42, paddingTop: 4` clearance on `pageTitle`. |
| `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx` | ` M` | Added Arabic RTL vertical clearance (`lineHeight: 38, paddingTop: 2`) on `helpGlossary.title`; consumes updated `helpGlossary.subtitle` and `help.link.glossary`. |
| `src/features/aes-guardian/screens/AcademyLandingScreen.tsx` | ` M` | Established clear primary -> tools -> exploratory preview hierarchy; omitted unavailable/empty tools during `loading`/`error` or when live pack items = `0`; consolidated secondary tool rows behind shared availability-driven list with icons and RTL chevrons. |

### 7.2 Regression Test Files Edited (4)

| File | Pre-A2 Status | Added Coverage |
|---|---|---|
| `src/theme/__tests__/bilingual-typography.test.tsx` | ` M` | **+2 tests (`A2.4`):** Verified Arabic `pageTitle`/`hero`/`secondaryPageTitle`/`display` lineHeight expansion vs. Latin and `AesScreenHeader` (`أكاديمية SANAD`) top clearance/no-uppercase/zero-tracking/font-scaling preservation. |
| `src/features/academy/__tests__/favorites.test.tsx` | `??` | **+2 tests (`A2.5`, `A2.1`):** Verified consistent `academy-favorites-header` & removal of `academy-favorites-back` across loading/error/empty/ready + back handling, and secondary styling / load-error / preview hiding of `academy-home-favorites-shortcut`. |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | ` M` | **+2 tests (`A2.1`, `A2.3`):** Verified live bundled hiding of empty Glossary/Missions, hiding all tools on loading/empty packs, preview placement after primary & tools, and FR/AR noun titles on `AcademyGlossaryScreen` & `getLocalizedStackTitle`. |
| `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx` | ` M` | **+1 test (`A2.2`, `A2.3`, `A2.4`):** Verified Education tab order & disambiguation (`FR`/`AR`), Arabic title clearance (`lineHeight: 42, paddingTop: 4`), and `help-link-glossary` distinction & navigation. |

---

## 8. Localization Changes (`FR` / `AR` / `EN`)

| Key | Status | Français (`fr`) | English (`en`) | العربية (`ar`) |
|---|---|---|---|---|
| `academy.glossary` | Modified | `Consulter le glossaire de l’Académie` | `Browse Academy glossary` | `تصفح مسرد الأكاديمية` |
| `academy.glossary.title` | Added | `Glossaire de l’Académie` | `Academy glossary` | `مسرد الأكاديمية` |
| `academy.glossary.searchLabel` | Modified | `Rechercher dans le glossaire de l’Académie` | `Search Academy glossary` | `البحث في مسرد الأكاديمية` |
| `academy.landing.curriculumTitle` | Added | `Programme principal` | `Core curriculum` | `المنهج الأساسي` |
| `academy.landing.toolsTitle` | Added | `Outils d’apprentissage` | `Learning tools` | `أدوات التعلّم` |
| `academy.landing.toolsPreparingNote` | Added | `Les autres outils apparaîtront ici dès que leurs contenus seront publiés.` | `Additional tools will appear here once their content is published.` | `ستظهر الأدوات الأخرى هنا فور نشر محتواها.` |
| `help.link.glossary` | Modified | `Consulter le glossaire de l’Académie` | `Browse Academy glossary` | `تصفح مسرد الأكاديمية` |
| `helpGlossary.subtitle` | Modified | `Aide à l’utilisation de SANAD et définitions pratiques de déclaration` | `Practical guidance for using SANAD and reporting definitions` | `إرشادات عملية لاستخدام SANAD ومصطلحات التبليغ والمتابعة` |
| `nurse.education.description` | Modified | `Choisissez entre les modules publics de l’Académie SANAD et le Centre d’aide pour les termes d’utilisation et de déclaration.` | `Choose between public SANAD Academy modules and the Help Centre for reporting and operational terms.` | `اختر بين وحدات أكاديمية SANAD العامة ومركز المساعدة لمصطلحات التبليغ والاستخدام.` |
| `nurse.education.glossaryTitle` | Modified | `Centre d’aide & définitions AES` | `Help Centre & AES definitions` | `مركز المساعدة ومصطلحات التعرّض` |
| `nurse.education.glossaryDescription` | Modified | `Mode d’emploi hors ligne et repères terminologiques de déclaration (hors modules de cours).` | `Offline app guide and operational reporting definitions (separate from Academy lessons).` | `دليل الاستخدام دون اتصال وتعريفات التبليغ العملية (منفصل عن دروس الأكاديمية).` |
| `nurse.education.academyTitle` | Modified | `Académie SANAD` | `SANAD Academy` | `أكاديمية SANAD` |
| `nurse.education.academyDescription` | Modified | `Modules structurés, entraînement et recherche éducative hors ligne.` | `Structured learning modules, practice, and offline educational search.` | `وحدات تعليمية منظمة وتدريب وبحث تعليمي دون اتصال.` |

- Note: `helpGlossary.title`, `academy.title`, `academy.favorites.title`, and all clinical/emergency/deadline governance strings remained untouched (`phase2d1-2-final-verification.test.ts` and `phase2d1-corrective-verification.test.ts` pass).

---

## 9. Tests Added and Verification Scope Note

- **7 net new regression tests** were added (`1,947` -> `1,954` total Jest tests).
- **Important distinction:** Jest runs in Node/React Native Testing Library with mocked navigation (`useNavigation`/`useRoute`) and mocked vector/SVG/Reanimated bindings. Therefore, these tests verify component trees, localization, state gating, style rules (`lineHeight`, `paddingTop`, `writingDirection`, `flexDirection`, `backgroundColor`), and callbacks; they do **not** replace physical Android Skia font rasterization or touch visual acceptance (deferred per Section 11).

---

## 10. Exact Verification Commands and Results (Executed After Final Edit)

| Command | Scope | Exit Code | Exact Result |
|---|---|---|---|
| `npm run typecheck` (`tsc --noEmit`) | Entire TypeScript codebase | `0` | `0` errors |
| `npm run lint` (`eslint .`) | Full repository | `0` | `0` errors, `379` pre-existing repo-wide warnings |
| `npx eslint <14 A2-modified files>` | All 10 source + 4 test files changed by A2 | `0` | `0` errors, `2` pre-existing warnings (`HelpGlossaryScreen.tsx:496`, `bilingual-typography.test.tsx:31`); **`0` new warnings** |
| `git diff --check` | Tracked diff whitespace/conflict markers | `0` | Clean (`0` issues) |
| `npx jest src/theme/__tests__/bilingual-typography.test.tsx src/features/academy/__tests__/favorites.test.tsx src/features/academy/screens/__tests__/academy-screens.test.tsx src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx --runInBand` | Focused A2 suites | `0` | **4 passed / 4 total** suites; **117 passed / 117 total** tests (`18.825 s`, `0` skipped, `0` failed) |
| `npx jest --runInBand` | Full Jest suite | `0` | **106 passed / 106 total** suites; **1,954 passed / 1,954 total** tests (`185.093 s`, `0` skipped, `0` failed, `0` snapshots) |

- **Known benign test warnings:** Standard pre-existing `console.error` React `act(...)` warnings from async `ThemeProvider` hydration and `AcademyProgressScreen` effects in JSX tests; all assertions exited green.
- **Not run (by programme design):** Gradle builds, APK packaging, ADB install, Android emulator/device launch.

---

## 11. Remaining Defects, Limitations & Deferred Native Checks

### Remaining Out-of-Scope Issues (Left Untouched per Batch Boundaries)
- **N6 `RNSVGPath` Android startup crash** on fresh native APK (`A3` / native packaging stage).
- **A4 source metadata/schema gaps** (no `retrievedAt`, Baraketi DOI discrepancy `10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021`).
- **Clinical governance & content authoring (`A5`–`A7`)**: 5 core modules (`module-understand-aes` etc.) and 19 core lessons remain `draft` (`modules.length === 0` in published Academy); 28 P07 glossary terms remain `draft`; P25 animations remain unpublished.

### Deferred Native Android Acceptance Checklist (To Be Executed at Final Android Stage)
1. **Academy landing hierarchy & CTA behavior:** Verify `#1` primary learning CTA visually leads above secondary tool rows (`academy-tools-section`), preview button sits quietly at the bottom, and calm secondary `Mes favoris` bar does not overpower the curriculum.
2. **Help Glossary vs. Academy Glossary navigation:** Verify Education tab order/copy (`Académie SANAD` then `Centre d’aide & définitions AES`), and verify `Consulter le glossaire de l’Académie` inside Help opens `AcademyGlossaryScreen` rather than re-opening the Help tab.
3. **French and Arabic headers:** Verify `Académie SANAD`, `Glossaire de l’Académie` / `مسرد الأكاديمية`, and `Centre d'Aide & Glossaire` / `مركز المساعدة والمسرد` render with clean alignment in both languages.
4. **Arabic hamza header clipping:** Visually confirm `"أكاديمية SANAD"` renders the top hamza `أ` completely unclipped in Light and Dark themes on real Android rasterization.
5. **Favorites states:** Confirm identical pinned `<AesScreenHeader>` geometry across `loading`, `error`, `empty`, and `ready` states with no UI jump or extra outline back button.
6. **Light and Dark themes:** Confirm contrast, subtle borders, surface tones, and readable icons/chevrons on both themes across all modified screens.
7. **Normal Android font scaling:** Confirm titles wrap without clipping or truncated controls under standard OS font scaling (`allowFontScaling` preserved).
8. **Back navigation & touch feedback:** Confirm RTL/LTR back-chevron direction, stack back behavior, and ripple/opacity press feedback remain consistent with N5.

---

## 12. Explicit Confirmation: A3 and Android Builds Not Started

- Confirming explicitly that **Batch A3 was NOT started**, the `RNSVGPath` crash was **NOT** touched, and **zero** Gradle operations, APK builds, APK installations, emulator runs, or physical-device checks were performed during A2.

---

## 13. A2 Source-Level Acceptance Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Academy landing hierarchy is clearer and primary/secondary actions are distinguished | **PASS (Source)** | `AcademyLandingScreen.tsx`, `AcademyFavoritesEntryScreens.tsx`, `academy-screens.test.tsx` |
| 2 | No visibly actionable control leads to a broken, misleading, or unjustified empty destination | **PASS (Source)** | Availability gating on `search`/`glossary`/`practice`/`progress`/`missions`/`favorites`; verified in `academy-screens.test.tsx` & `favorites.test.tsx` |
| 3 | Help Glossary and Academy Glossary are clearly distinguishable via labels and entry points | **PASS (Source)** | `NurseJourneyScreens.tsx`, `HelpGlossaryScreen.tsx`, `src/localization/index.ts`, `help-glossary-profile.test.tsx` |
| 4 | Glossary action wording is clear and localized (noun title vs. action verb) | **PASS (Source)** | `academy.glossary.title` vs `academy.glossary`; `AcademyGlossaryScreen.tsx`, `DirectionalStackBackButton.tsx`, `academy-screens.test.tsx` |
| 5 | Arabic hamza header (`أ`) is no longer clipped by source layout constraints | **PASS (Source)** / *Native Pending* | `fontFamilies.ts`, `AesScreenHeader.tsx` (`titleRtl`), `NurseJourneyScreens.tsx`, `HelpGlossaryScreen.tsx`, `bilingual-typography.test.tsx` |
| 6 | `AcademyFavoritesScreen` has consistent ready/loading/error/empty header behavior | **PASS (Source)** | `AcademyFavoritesScreen.tsx`, `favorites.test.tsx` |
| 7 | Guest access and clinical/internal route restrictions remain intact | **PASS** | No route-guard edits; `academy-navigation-foundation.test.ts` & `boundaries.test.ts` pass |
| 8 | Published-only content rules and session-only favorites remain intact | **PASS** | `favorites.test.tsx`, `academy-screens.test.tsx` pass |
| 9 | FR, AR, and EN localization resources are complete for changed strings | **PASS** | `src/localization/index.ts` updated symmetrically across `fr`, `en`, `ar`; localization & phase verification suites pass |
| 10 | No A2 changes alter clinical content, publication status, database behavior, or dependencies | **PASS** | `modules.ts`, `package.json`, `package-lock.json` timestamps/sizes unchanged; DB migrations tests pass |
| 11 | Focused tests, full Jest, `typecheck`, `lint`, and `git diff --check` pass | **PASS** | All exit `0` post-final edit (`106/106` suites, `1,954/1,954` tests) |
| 12 | Final diff contains only justified A2 changes | **PASS** | Verified via `git status --porcelain` and `git diff --stat` across the exact 14 edited files + 1 report |

---

## 14. Recommended Next Batch and Handoff

- **Next Planned Batch:** **A4 — Academy Source Registry, Metadata & Schema Reconciliation** (resolving source metadata schemas, `retrievedAt`, claim-to-source structure, and evidence discrepancies such as the Baraketi DOI without prematurely publishing unreviewed clinical drafts).
- **Deferred Track Note:** Native Android `RNSVGPath` resolution (`A3`) and full native Android visual/device verification remain deliberately deferred until the designated end-of-programme native build & acceptance phase.
