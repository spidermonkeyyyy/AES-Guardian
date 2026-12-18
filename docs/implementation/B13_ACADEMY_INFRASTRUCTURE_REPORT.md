# SANAD B13 — Academy Loader and Schema Infrastructure Report

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B13 (Track B — Parallel Execution with B04)  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / Starting HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Date:** 2026-12-14  
**Authority:** SANAD Complete Software Engineering Specification & Implementation Blueprint v6.0, B01/B02 Audit Deliverables, Owner Decisions `P6-OQ-021` & `P6-OQ-026`

---

## 1. Loader & Publication Architecture — Before vs. After

| Layer / Entry Point | Behavior Before B13 | Hardened Behavior After B13 |
|---|---|---|
| Schema validation (`validateAcademyContent` in [validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts)) | Required `['fr', 'en', 'ar']` on all content (`supportedLocales`, `validateLocalizedText`, `reviewPackages`); allowed supplementary animation lessons to bypass `parentModule.status === 'published'`; did not check duplicate IDs inside module/lesson arrays or P25 hotspot attachment. | Defines `ACADEMY_RELEASE_LOCALES = ['fr', 'ar']` (`'en'` deferred/optional); rejects duplicate/unsupported locales in `supportedLocales`, leading/trailing whitespace in IDs, duplicate `lessonIds`/`objectiveIds`/`activityIds`, attachment of the 3 P25 `image_hotspot` IDs, and animation lessons without a `published` parent module. Preserves `lesson-active-retrieval` source manifest intact so raw pack validation succeeds without crashing the loader. |
| Production filter (`filterActiveAcademyContent` in [validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts)) | Filtered `modules` and `lessons` independently by `status === 'published'`, allowing `lesson-active-retrieval` (`status: 'published'`, `curriculumScope: 'supplementary'`), `activity-active-retrieval`, `objective-active-retrieval`, and `source-roediger-butler-2011` through while `module-understand-aes` remained `draft`. | Enforces `parentModule.status === 'published'` across **modules, lessons (core & supplementary), activities (`activeActivityIds` + `type !== 'image_hotspot'`), objectives (`publishedModuleMap` + `activeLessonMap`), animations, `supplementaryLessonIds`, and `sourceReferences`**. While all 5 bundled modules remain `draft`, active output is strictly empty (`[]`). |
| Loader & Locale Gate ([loader.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/loader.ts), [modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts)) | `BUNDLED_ACADEMY_CONTENT.supportedLocales` declared `['fr', 'en', 'ar']`. Loader checked only missing `module.title`/`description` warnings. | `BUNDLED_ACADEMY_CONTENT.supportedLocales` set to `['fr', 'ar']` (`P6-OQ-026`, historical `en` fields preserved). `loadPublishedAcademyContent` returns `releaseLocales` and `localeDeferred`; if requested `locale` is deferred (`'en'` against bundled pack), returns empty learner collections + warning and triggers `AcademyLandingScreen` neutral notice (`academy-locale-deferred-notice`). Missing release-locale lesson fields also trigger explicit warnings with zero French substitution. |
| Direct helpers & screen entry points | `getPublishedEligibleAcademyLessons`, `AcademyLandingScreen`, `AcademyLessonReaderScreen`, `learning-orchestrator.ts`, `search-index.ts`, `glossary.ts`, `AcademyProgressScreen`, `AcademyReferencesScreen`, `AcademyRevisionScreen`, `favorite-eligibility.ts` allowed supplementary or direct lessons without uniform parent-module `published` checks, and several fell back to raw IDs (`lesson.id`, `objectiveId`) on missing translations. | Shared canonical helper `isPublishedLessonAccessible(pack, lesson)` added in [usePublishedAcademy.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/usePublishedAcademy.ts). Parent-module `status === 'published'` now enforced uniformly across every direct helper, orchestrator, search index, glossary cross-link, favorites filter, references builder, revision screen, and reader/landing/progress screens; raw-ID translation fallbacks replaced with neutral unavailable handling (`academy.section.contentUnavailable` or safe omission). |

---

## 2. Publication Lifecycle & Parent-Child Enforcement (`P6-OQ-021`)

- **Lifecycle model preserved:** `draft → under_clinical_review → approved → published`, with `withdrawn` terminal (`VALID_LIFECYCLE_TRANSITIONS`, `validateLifecycleTransition`). No clinical or draft content was promoted or newly published.
- **Bundles & raw counts preserved in [modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts):**
  - 5 Academy module records (`module-understand-aes`, `module-react-immediately`, `module-consult-promptly`, `module-understand-followup`, `module-prevention-daily`) remain `status: 'draft'`.
  - 20 lesson records (`9` `draft`, `10` `under_clinical_review`, `1` `published` supplementary `lesson-active-retrieval`), 28 glossary terms (`14` `draft`, `14` `under_clinical_review`), 3 educational animations (`under_clinical_review`), and 3 P25 `image_hotspot` activities (`under_clinical_review`) remain preserved intact with all review packages, claim-source mappings, and bibliographic discrepancy records untouched.
- **`lesson-active-retrieval` runtime disposition:**
  - Verified blocked across `filterActiveAcademyContent(BUNDLED_ACADEMY_CONTENT)`, `loadBundledAcademy()`, `isPublishedLessonAccessible`, `getPublishedModuleLessons`, `getPublishedEligibleAcademyLessons`, `buildAcademySearchIndex`, `getPublishedRelatedGlossaryLessons`, `selectNextLearningStep`, `buildPublishedSourceEvidenceEntries`, `getPracticeEligibleQuestions`, `getVisibleAcademyFavorites`, `AcademyLandingScreen`, `AcademyLessonReaderScreen`, and `AcademyProgressScreen`.
  - Verified unlocked cleanly in tests when an isolated fixture gives `lesson-active-retrieval` a `published` parent module (`module-supplementary-published`).

---

## 3. Activity Validation & Orphaned `image_hotspot` Integrity

- **7 Active Renderers Preserved:** `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `constructed_recall`, and `scenario_branch` remain registered in `AcademyActivityRenderer`. `constructed_recall` remains ungraded (`getCorrectAnswerLines` returns `[]`; learner progress records `participatedUngradedActivityIds`).
- **3 Orphaned P25 Hotspots Preserved & Locked:**
  - `activity-p25-hand-rub-palm`
  - `activity-p25-ppe-cuff`
  - `activity-p25-exposure-wash`
  Remain `under_clinical_review`, absent from every `lesson.activityIds` and `objective.assessmentActivityIds`.
  - `validateAcademyContent` now explicitly rejects any lesson or objective that attempts to attach those 3 IDs (`cannot attach orphaned P25 hotspot activity ...`).
  - `filterActiveAcademyContent` enforces `activity.type !== 'image_hotspot'`, `!ORPHANED_IMAGE_HOTSPOT_IDS.has(activity.id)`, and `activeActivityIds.has(activity.id)` so no `image_hotspot` activity can enter the production learner loader.

---

## 4. Release Locale Gate (`P6-OQ-026`)

- **Approved Release Languages:** `ACADEMY_RELEASE_LOCALES = ['fr', 'ar']`; `BUNDLED_ACADEMY_CONTENT.supportedLocales = ['fr', 'ar']`; `'en'` is deferred.
- **Validation Scope:** `validateAcademyContent` ([validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts)) and `activity-utils.ts` ([activity-utils.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/activity-utils.ts)) require `'fr'` and `'ar'` text while accepting packs/activities that omit deferred `'en'` (`SUPPORTED_LOCALES` still recognizes `'fr' | 'en' | 'ar'` so pre-existing authored English strings remain valid and unsupported locale keys still fail).
- **Fail-Closed Runtime & Zero Silent French Fallback:**
  - `loadBundledAcademy({ locale: 'en' })` returns `localeDeferred: true`, empty modules/lessons/activities/glossary/sources, and a warning; [AcademyLandingScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AcademyLandingScreen.tsx) displays a neutral non-clinical unavailable notice (`testID="academy-locale-deferred-notice"`, `t('academy.section.contentUnavailable', locale)`). Navigation/app chrome localization keys (`src/localization/index.ts`) continue using `t(key, locale)`.
  - `localizedAcademyText` and `isRenderableActivity` strictly check the requested `locale` across prompts, feedback, options, ordering items, matching pairs, scenario nodes/choices, and lesson sections — missing Arabic clinical text never falls back to French and instead renders the neutral `academy.section.contentUnavailable` notice.
  - No clinical Arabic translations were modified or invented; staged bilingual/clinical review artifacts remain untouched.

---

## 5. Session-Only Progress Integrity

- Verified [learner-progress.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learner-progress.ts) and [favorites.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/favorites.ts) operate strictly in Zustand RAM without `AsyncStorage` or SQLite persistence (`b13-infrastructure.test.ts` confirms `AsyncStorage.getAllKeys()` stays `[]` after lesson opens & activity completions, and `clearSession()` clears state completely).
- Confirmed zero Academy SQLite tables or persistent learner identifiers exist or were introduced; Migrations 1–13 remain untouched.
- No points, XP, streaks, badges, timers, locks, certification, or AI grading exist.

---

## 6. Files Changed by Track B (B13)

### Production Files

| File | Summary of Change |
|---|---|
| [validation.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts) | Exported `ACADEMY_RELEASE_LOCALES` (`['fr', 'ar']`) & `isAcademyReleaseLocale`; made `fr`/`ar` required and `en` optional/deferred; added ID whitespace, `supportedLocales` duplicate/invalid, per-module/lesson duplicate ref, P25 hotspot attachment guard, and animation parent-module publication check; hardened `filterActiveAcademyContent` parent-module + active-lesson gate across lessons, activities, objectives, animations, supplementary IDs, and sources. |
| [modules.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) | Updated `BUNDLED_ACADEMY_CONTENT.supportedLocales` from `['fr', 'en', 'ar']` to `['fr', 'ar']` per `P6-OQ-026` (all lessons/objectives/review packages preserved verbatim). |
| [loader.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/loader.ts) | Added `releaseLocales`, `localeDeferred` enforcement (empty active content + warning when requesting deferred `'en'`), and missing lesson-locale warnings. |
| [usePublishedAcademy.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/usePublishedAcademy.ts) | Added canonical `isPublishedLessonAccessible`; enforced `module.status === 'published'` inside `getPublishedModuleLessons` & `getPublishedEligibleAcademyLessons`. |
| [activity-utils.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/activity-utils.ts) | Required `['fr', 'ar']` in `hasLocales`/`isLocalizedTextRecord` with optional `'en'`; enforced active-locale text checks inside `isRenderableActivity` for `mcq`, `multi_select`, `ordering`, `matching`. |
| [learning-orchestrator.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/learning-orchestrator.ts) | Required published parent module unconditionally in `selectNextLearningStep`. |
| [search-index.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/search-index.ts) | Required `publishedModuleIds.has(lesson.moduleId)` and membership check for both core & supplementary lessons. |
| [glossary.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/glossary.ts) | Required `publishedModuleMap` match for both core & supplementary lessons in `getPublishedRelatedGlossaryLessons`. |
| [favorite-eligibility.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/favorite-eligibility.ts) | Changed `if (parent && parent.status !== 'published')` to `if (!parent || parent.status !== 'published')`. |
| [AcademyLandingScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AcademyLandingScreen.tsx) | Enforced `isPublishedLessonAccessible` on `supplementaryLessons`; added neutral `academy-locale-deferred-notice` card when `localeDeferred === true`. |
| [AcademyLessonReaderScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx) | Enforced `isPublishedLessonAccessible` in progress effect & render guard; removed `nextLesson.id` raw-ID fallback. |
| [AcademyModuleScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyModuleScreen.tsx) | Replaced `objectiveId` raw-ID fallback with neutral `academy.section.contentUnavailable`. |
| [AcademyProgressScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyProgressScreen.tsx) | Enforced `publishedModuleIds.has(lesson.moduleId)` on `supplementaryLessons`. |
| [AcademyReferencesScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyReferencesScreen.tsx) | Derived `publishedLessons` via `getPublishedEligibleAcademyLessons(pack)` & scoped activities; skipped unlocalized titles instead of raw-ID fallback. |
| [AcademyRevisionScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyRevisionScreen.tsx) | Resolved lesson links via `getPublishedEligibleAcademyLessons(pack)`; replaced `objectiveId` fallback with neutral `academy.section.contentUnavailable`. |

### Test Files Added & Updated

| File | Summary of Change |
|---|---|
| [b13-infrastructure.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/b13-infrastructure.test.ts) *(new)* | Verifies `P6-OQ-021` fail-closed across all production entry points & parent-module unlock; P25 hotspot orphan lock; schema duplicate/whitespace validation; `P6-OQ-026` `fr`/`ar` release gate, `en` deferral, & no silent FR substitution; session-only RAM progress (`AsyncStorage` empty). |
| [academy-content.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/academy-content.test.ts) | Updated pre-B13 expectations where `loadBundledAcademy()` previously exposed `lesson-active-retrieval` under draft `module-understand-aes` and where omitted `'en'` failed validation; kept published-parent supplementary & raw manifest checks intact. |
| [academy-screens.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/academy-screens.test.tsx) | Verified live `BUNDLED_ACADEMY_CONTENT` blocks `lesson-active-retrieval` while parent module is draft (`Landing` + `LessonReader`), unlocks cleanly with published parent, and shows `academy-locale-deferred-notice` when `'en'` is active. |
| [ae1-journey-continuity.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx) | Verified live `academy-empty-state` fail-closed and published-parent continuity flow; moved FR/EN/AR RTL check onto published `createContinuityPack()` fixture. |
| [favorites.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/favorites.test.tsx), [ae3-references-centre.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/ae3-references-centre.test.tsx), [ae3-progress-truth.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/ae3-progress-truth.test.tsx), [practice-mode.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/practice-mode.test.ts) | Verified raw `BUNDLED_ACADEMY_CONTENT` excludes `lesson-active-retrieval` under `P6-OQ-021`, and tested active workflow behaviors using an isolated published-parent clone (`module-supplementary-published`). |
| [ae3-search-filters.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/ae3-search-filters.test.tsx), [educational-animation.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/educational-animation.test.tsx), [readiness-audit.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/readiness-audit.test.ts) | Verified `academy-search-no-published-content` on bundled AR search + glossary-only AR filter behavior, updated animation parent-module error expectation, and separated raw manifest `publishedLessonIds` from active loader output (`[]`). |

---

## 7. Verification Executed

| Check Command | Scope | Result |
|---|---|---|
| `npm test -- --watchAll=false src/components/__tests__ src/theme/__tests__ src/features/academy/__tests__ src/features/academy/activities/__tests__ src/features/academy/screens/__tests__` | Track A + Track B suites (`b13-infrastructure.test.ts` + all 21 Academy suites) | **PASS** — **38 / 38 suites**, **470 / 470 tests**, 29.452 s |
| `npm test -- --watchAll=false` | Entire repository Jest suite (post-edit) | **PASS** — **114 / 114 suites**, **2,007 / 2,007 tests**, 73.584 s |
| `npm run typecheck` (`tsc --noEmit`) | Whole repository TypeScript check | **PASS** — exit code 0 |
| `npm run lint` (`eslint .`) | Whole repository ESLint check | **PASS** — **0 errors** (379 pre-existing warnings; **0** warnings/errors in B13 files) |

---

## 8. Remaining Academy Infrastructure & Curriculum Debt

1. **Curriculum Publication Blockers (`B14`):** All 5 core modules (`19` core slots) and all clinical lessons/glossary/animations remain `draft` or `under_clinical_review`. Clinical/bilingual sign-offs (`P6-OQ-020`), Pillar I 6-vs-4 reconciliation (`P6-OQ-022`), M2 L3 (`P6-OQ-023`), and Pillar V gap (`P6-OQ-024`) remain open and out of B13 scope.
2. **`AcademyMissions` Scope (`B16` / `UI-12`):** Missions routes (`AcademyMissionsScreen`) remain implemented behind existing route gates and currently render empty cleanly until clinical/module content publishes; owner disposition on keeping vs removing Missions stays open for B16/B03.
3. **Educational Video Pipeline (`B17` / `P6-OQ-025`):** Existing animated scenes are static SVG storyboard definitions; offline MP4 bundling, audio/subtitles, and playback infrastructure await owner decisions (`P6-OQ-025`) in B17.
4. **Developer Preview Scope ([preview.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/preview.ts)):** `PREVIEW_ACADEMY_CONTENT` continues declaring `supportedLocales: ['fr', 'en', 'ar']` so QA preview and existing English continuity tests still exercise multi-locale preview flows, while live production bundled content enforces `fr`/`ar` release scope.
5. **Unreachable Pending Note Branch in [AcademyLandingScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AcademyLandingScreen.tsx#L430):** Because supplementary lessons now require a `published` parent module, `modules.length === 0 && supplementaryLessons.length > 0` cannot occur in production; kept harmlessly in place rather than altering unrelated landing copy layout.
