# SANAD — AE1: Academy Experience Excellence Report

**Programme:** SANAD Academy Excellence  
**Batch:** AE1 — End-to-End Journey, Interaction Continuity & First Improvement Batch  
**Disposition:** Completed at source and mocked-test level; native Android verification deferred until end of programme  
**Repository:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35`

---

## 1. Documents consulted and unavailable materials

### Consulted live repository documents
1. [`.agents/skills/sanad-prompt-standard/SKILL.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/.agents/skills/sanad-prompt-standard/SKILL.md)
2. [`docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md)
3. [`docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md)
4. [`docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md)
5. [`docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md)
6. [`docs/SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md)
7. [`docs/SANAD_P28_PRESSURE_FREE_PRACTICE_MODE_IMPLEMENTATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P28_PRESSURE_FREE_PRACTICE_MODE_IMPLEMENTATION_REPORT.md)
8. [`docs/SANAD_N5_INTERACTION_NAVIGATION_POLISH_IMPLEMENTATION_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_N5_INTERACTION_NAVIGATION_POLISH_IMPLEMENTATION_REPORT.md)
9. [`docs/SANAD_VISUAL_INTERACTION_BATCH_E27_HELP_ACADEMY_NAVIGATION.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_VISUAL_INTERACTION_BATCH_E27_HELP_ACADEMY_NAVIGATION.md)
10. [`docs/SANAD_VISUAL_INTERACTION_BATCH_E28_EDUCATION_ACADEMY_HELP.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_VISUAL_INTERACTION_BATCH_E28_EDUCATION_ACADEMY_HELP.md)
11. Cross-referenced prior baseline notes recorded in [`docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md), [`docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md), and Academy implementation/source files listed below.

### Explicitly unavailable materials (not reconstructed)
- **Research Programme I:** Absent from the repository (consistent with prior A0–A7 disclosures); not reconstructed or inferred.
- **N6-R1 record:** Absent from the repository; not fabricated.
- **Three "Prompt Claude For UX Ideas" conversations / UX research IDs `Y02–Y12` (`Y03`, `Y04`, `Y08`, `Y10`, `Y11`, `Y02`, `Y05`, `Y06`, `Y07`, `Y09`, `Y12`):** Repository-wide search confirmed these records do not exist in the workspace. None of `Y02–Y12` were invented from memory or assumed valid. All AE1 UX improvements rely exclusively on live code inspection, verified E27/E28/A2/P28/N5 records, and frozen product decisions in `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`.

---

## 2. Repository baseline (pre-AE1)

- **Workspace path:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
- **Pre-AE1 `git status --porcelain=v1 -uall` counts:**
  - Total entries: `1023`
  - Staged: `0`
  - Unstaged modified (`M`): `154`
  - Unstaged deleted (`D`): `1` (`src/assets/images/welcome/sanad-welcome-illustration.png`)
  - Untracked (`??`): `868`
  - Tracked `android/.gradle/` files present: `10`
- **Preservation rule:** All 10 tracked `android/.gradle/` cache files, the pre-existing deletion of `src/assets/images/welcome/sanad-welcome-illustration.png`, all pre-existing tracked/untracked work, `package.json`, `package-lock.json`, database migrations, and Android native outputs were preserved untouched.

---

## 3. Full Academy journey map (verified live flow)

1. **Independent Academy entry (`AesGuardianTabNavigator` / Guest welcome -> `AcademyLanding`):**
   - Guest access allowed without AES incident reporting or authentication via `src/navigation/academy-access.ts`.
   - `AcademyLandingScreen` loads bundled published content via `usePublishedAcademy()` and supports an opt-in draft/review inspection toggle (`PreviewMode`).
   - Current published learner corpus contains `0` published clinical modules and `1` published supplementary module (`lesson-active-retrieval` v1.0.0 with `activity-active-retrieval`).
2. **Discovery & Primary Continuation:**
   - Primary session card (`academy-dashboard-continue`) routes directly into the next uncompleted published lesson, or displays `academy.landing.start` before first interaction, or transitions cleanly to `academy-dashboard-practice` when all published lessons are complete and no revisions are queued.
   - When Preview Mode is off and no clinical modules are published (`modules.length === 0`), `academy-curriculum-pending-note` now explains why only supplementary learning is active instead of leaving a silent gap.
3. **Module & Lesson Flow (`AcademyModule` -> `AcademyLessonReader`):**
   - `AcademyModuleScreen` displays module progress summary (`academy-module-progress-summary`, `academy-module-progress-bar`), ordered lessons, start/continue action (`academy-module-continue`), and post-completion practice action (`academy-module-open-practice`).
   - `AcademyLessonReaderScreen` renders objectives, sections (with inline glossary term triggers), interactive activity, non-blocking explanatory feedback, and an explicit end-of-lesson continuity card (`academy-lesson-continuity-card`) once the lesson is completed or revisited from Revision.
4. **Learning Tools & Cross-Screen Bridges:**
   - **Revision (`AcademyRevisionScreen`):** Serves scheduled/due session review items with direct Practice/Catalogue exits (`academy-revision-open-practice`, `academy-revision-back-to-catalogue`) when the queue is empty.
   - **Practice (`AcademyPracticeScreen`):** Pressure-free practice mode with no timer/score/penalty, reset on `[locale, previewMode]`, Preview Mode clarity banner (`academy-practice-preview-banner`), and explicit leave button (`academy-practice-leave`).
   - **Glossary bridge (`AcademyLessonReaderScreen` -> `AcademyGlossaryScreen`):** Inline term modal now links directly (`academy-context-glossary-open-full`) into full `AcademyGlossaryScreen` detail (`termId`). Note that published-only mode exposes `0` published clinical glossary terms (`28` remain `draft` or `under_clinical_review`); Preview Mode exposes them for inspection only.
   - **Search (`AcademySearchScreen`), Favorites (`AcademyFavoritesScreen`), Missions (`AcademyMissionsScreen`), Progress (`AcademyProgressScreen`):** Support empty states with clear recovery exits back to the Academy catalog.

---

## 4. Prioritized findings and defects identified in AE1 audit

| Priority | Area | Live Defect Found | Resolution in AE1 |
| --- | --- | --- | --- |
| **P1 — Continuity** | End-of-lesson dead end | After completing or reviewing a lesson in `AcademyLessonReaderScreen`, learners had no inline next action (`Next lesson`, `Back to Revision`, `Open Practice`, `Back to Module`, or `Back to Academy`). | **Fixed** (`academy-lesson-continuity-card`) |
| **P1 — State Isolation** | Activity state leakage across lesson switches | `McqActivityRenderer`, `TrueFalseActivityRenderer`, `MultiSelectActivityRenderer`, `MatchingActivityRenderer`, and `ScenarioBranchActivityRenderer` kept stale local selection/pair/branch state when React reused mounted components across `activity.id` changes, and `AcademyLessonReaderScreen` could retain an open `contextGlossaryTermId` modal across lesson navigation. | **Fixed** (`useEffect` resets keyed on `activity.id` / `activity.initialNodeId` and `[params.lessonId, params.moduleId]`) |
| **P1 — Clarity & Empty/Preview UX** | Silent missing curriculum & miscolored Preview badge | `AcademyLandingScreen` showed no explanation when published clinical modules were `0` (`!previewMode`), labeled the initial untouched CTA `"Continuer l'apprentissage"` instead of `"Start"`, offered no completion-to-practice pivot when finished, and styled the Preview badge with `palette.banners.success.bg` instead of warning styling. | **Fixed** (`academy-curriculum-pending-note`, `academy.landing.start`, `academy-dashboard-completed`, `academy-dashboard-practice`, `palette.banners.warning.bg`) |
| **P1 — Dead Ends** | Empty states without escape routes | `AcademyRevisionScreen`, `AcademyFavoritesScreen`, and `AcademyMissionsScreen` rendered empty states without direct catalog/practice CTAs; `AcademyModuleScreen` lacked a module summary/completion card. | **Fixed** |
| **P2 — RTL & Localization** | Hardcoded LTR rows & alignment in Arabic | `AcademyLessonReaderScreen` used hardcoded `flexDirection: 'row'` on `styles.disclaimer`, `styles.recommendation`, and `styles.unavailable`; `AcademyFavoritesScreen` used an unmirrored chevron row; `AcademyRevisionScreen` duplicated `getTextLayout` and omitted it on `academy-revision-preview-banner`; `AcademyPracticeScreen` `academy-practice-leave` text lacked RTL `writingDirection`/center alignment. | **Fixed** (`getLayoutRowDirection(direction)` & `getAcademyTextLayout(direction)`) |
| **P2 — Cross-Tool Bridge** | Isolated inline glossary popup | Tapping a term inside a lesson opened a modal without a way to view its full entry in `AcademyGlossaryScreen`. | **Fixed** (`academy-context-glossary-open-full`) |
| **P2 — Practice Preview Clarity** | Practice screen preview state & reset | Entering `AcademyPracticeScreen` in Preview Mode did not inform the user cleanly with a banner or reset active session state cleanly when `[locale, previewMode]` changed. | **Fixed** (`academy-practice-preview-banner` + reset effect) |

---

## 5. Implemented improvements (exact file-by-file inventory)

AE1 modified **13 existing files** and added **1 test file** (`src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx`), plus this report:

1. [`src/localization/index.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts) (`5755` lines, `+56/-0` vs pre-AE1):
   - Added 14 non-clinical UX/navigation keys across `TranslationKey`, `fr`, `en`, and `ar`: `academy.landing.start`, `academy.landing.corePendingNote`, `academy.landing.allCompletedNote`, `academy.landing.openPracticeAction`, `academy.module.startLesson`, `academy.module.continueLesson`, `academy.module.completedSummary`, `academy.lesson.completedSummary`, `academy.lesson.completedHint`, `academy.lesson.nextLesson`, `academy.lesson.backToModule`, `academy.lesson.backToRevision`, `academy.lesson.backToAcademy`, `academy.glossary.viewFullTerm`.
2. [`src/features/academy/activities/McqActivityRenderer.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/McqActivityRenderer.tsx) (`75` lines), [`TrueFalseActivityRenderer.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/TrueFalseActivityRenderer.tsx) (`71` lines), [`MultiSelectActivityRenderer.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/MultiSelectActivityRenderer.tsx) (`90` lines), [`MatchingActivityRenderer.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/MatchingActivityRenderer.tsx) (`98` lines), [`ScenarioBranchActivityRenderer.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/activities/ScenarioBranchActivityRenderer.tsx) (`331` lines):
   - Added `useEffect` resets keyed on `[activity.id]` (and `activity.initialNodeId` for scenario) to prevent state leakage across activity transitions.
3. [`src/features/academy/screens/AcademyLessonReaderScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx) (`1021` lines):
   - Resets `contextGlossaryTermId` on `[params.lessonId, params.moduleId]`.
   - Applies `getLayoutRowDirection(direction)` to `styles.disclaimer` (with `testID="academy-lesson-disclaimer"`), `styles.recommendation`, and `styles.unavailable`.
   - Renders `academy-lesson-continuity-card` (`academy-lesson-completed-summary`) with `academy-lesson-back-to-revision`, `academy-lesson-next-lesson` (using `navigation.replace` if available, else `navigate`), `academy-lesson-open-practice`, `academy-lesson-back-to-module`, and `academy-lesson-back-to-academy`.
   - Adds `academy-context-glossary-open-full` inside the inline glossary modal navigating to `AcademyGlossary` with `termId`.
4. [`src/features/academy/screens/AcademyModuleScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyModuleScreen.tsx) (`334` lines):
   - Renders `academy-module-progress-summary`, segmented `academy-module-progress-bar`, `academy-module-continue` CTA (Start vs Continue vs Completed label), and `academy-module-open-practice`.
5. [`src/features/aes-guardian/screens/AcademyLandingScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AcademyLandingScreen.tsx) (`668` lines):
   - Adds `academy-curriculum-pending-note` when published core `modules.length === 0 && !previewMode`.
   - Switches `academy-dashboard-continue` initial state copy to `academy.landing.start`, and displays `academy-dashboard-completed` + `academy-dashboard-practice` when published items are completed and no revisions are pending.
   - Changes Preview badge styling to `palette.banners.warning.bg`, repairs preview `accessibilityLabel`, and adds `testID="academy-module-badge-${module.id}"`.
6. [`src/features/academy/screens/AcademyPracticeScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyPracticeScreen.tsx) (`259` lines):
   - Adds `academy-practice-preview-banner` in Preview Mode, resets practice session state on `[locale, previewMode]`, and fixes RTL `writingDirection` and center text alignment on `academy-practice-leave`.
7. [`src/features/academy/screens/AcademyRevisionScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyRevisionScreen.tsx) (`209` lines):
   - Removes duplicate local `getTextLayout`, reuses shared `getAcademyTextLayout(direction)` including on `academy-revision-preview-banner`, and adds `academy-revision-open-practice` and `academy-revision-back-to-catalogue` in `academy-revision-empty`.
8. [`src/features/academy/screens/AcademyFavoritesScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyFavoritesScreen.tsx) (`230` lines):
   - Uses `getLayoutRowDirection(direction)` on favorite row (`forward-chevron`) and adds `academy-favorites-empty-back` recovery CTA.
9. [`src/features/academy/screens/AcademyMissionsScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyMissionsScreen.tsx) (`239` lines):
   - Adds `academy-missions-empty-back` recovery CTA inside `academy-missions-empty`.
10. [`src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx) (`614` lines, new file):
    - Adds 5 comprehensive integration, state-isolation, navigation-bridge, and multi-locale/theme/narrow-width regression tests.

---

## 6. Changes deliberately deferred

- **Clinical & curriculum content (blocked on external clinical/editorial authority):**
  - Publishing any of the `5` core clinical modules, authoring the `7` empty core lesson slots, promoting `28` draft/under-review glossary terms, publishing P16 animations, attaching the `3` P25 orphaned `image_hotspot` activities, or replacing published `lesson-active-retrieval` `v1.0.0` with `A40` `v1.3.1`.
- **Structural polish scoped for AE2 (kept out of AE1 to avoid broad refactoring):**
  - Auditing minor touch target sizes (such as `ConstructedRecallActivityRenderer.tsx` / `AppButton` dimensions where `36dp–44dp` consistency can be refined).
  - Integrating `src/components/saved/CircleProgress.tsx` into `AcademyProgressScreen` if desirable.
  - Adding category/content-type filter pills in `AcademySearchScreen` and source-card offline polish in lessons.
- **Native Android runtime verification (explicitly deferred to end of programme):**
  - Gradle/APK build, emulator/device execution, hardware back handling, live font-scaling/TalkBack checks, and the N6 `RNSVGPath` startup crash.

---

## 7. UX research ideas adopted and rejected

- **Handling of `Y02–Y12`:** Because `Y02–Y12` (the three "Prompt Claude For UX Ideas" documents) do not exist in the repository, AE1 **did not fabricate or guess** any `Y02–Y12` claims. Every UX change in AE1 is derived from verified live defects and present SANAD UX batches (`E27`, `E28`, `A2`, `P28`, `N5`) plus frozen architecture requirements (`SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`, `SANAD_Academy_Complete_Learning_Engine_Compendium.md`):
  - **Adopted (verified safe & high-impact):** End-of-lesson clear next-step continuity (`Next lesson` / `Practice` / `Revision` / `Module`), honest empty/pending curriculum communication, direct Lesson-to-Glossary bridge, Preview Mode semantic warning distinction, empty-state exits across tools, strict activity state isolation on swap, and RTL layout/mirroring consistency.
  - **Rejected (violates frozen SANAD decisions):** Timers, scores, streaks, badges, competitive gamification, lesson locks, learner login/accounts, persistent SQLite identity tracking, network sync/CMS, and shortcutting around clinical review gates.

---

## 8. Clinical and publication boundaries preserved

- `src/features/academy/modules.ts` was **not edited**: `lesson-active-retrieval` (`v1.0.0`) remains the sole published supplementary lesson; `lesson-active-retrieval-v1-3` (`A40 v1.3.1`), all clinical modules/lessons, all `28` glossary terms, P25 orphans, and P16 animations remain strictly unpromoted/unchanged.
- `src/features/academy/loader.ts` and published-only filtering remain unchanged; learner-facing published mode still exposes only published educational material.
- Help Glossary (`HelpGlossaryScreen.tsx`) remains separate and untouched.
- Zero clinical wording, answer keys, source URLs, or review lifecycle statuses (`draft`, `under_clinical_review`, `approved`, `published`, `withdrawn`) were altered.

---

## 9. Tests and exact verification results (post-final-edit)

All source-level and mocked Jest checks below ran **after** the final AE1 code/test edit:

| Check | Command | Scope & Layer | Outcome |
| --- | --- | --- | --- |
| TypeScript check | `npm run typecheck` | Source-level static types | **Passed** — Exit `0` |
| Targeted ESLint | `npx eslint ...` (all 14 AE1 code/test files) | Source-level lint | **Passed** — Exit `0`, `0` errors, `0` warnings |
| Full ESLint | `npm run lint` | Repo-wide source lint | **Passed** — Exit `0`, `0` errors (`379` pre-existing warnings in unrelated pre-AE1 files) |
| Diff & whitespace check | `git diff --check` | Git patch hygiene | **Passed** — Exit `0`, `0` whitespace/conflict errors (`9` pre-existing LF/CRLF warnings on unrelated files) |
| Focused Academy suite | `npx jest src/features/academy --runInBand` | Mocked RNTL + unit tests (including `ae1-journey-continuity.test.tsx`, `ImageHotspotActivity.test.tsx`, `academy-screens.test.tsx`) | **Passed** — Exit `0`, **17 passed, 17 total suites; 278 passed, 278 total tests** |
| Navigation suite | `npx jest src/navigation --runInBand` | Mocked navigation & guest route guard tests | **Passed** — Exit `0`, **6 passed, 6 total suites; 89 passed, 89 total tests** |
| Full Jest suite | `npx jest --runInBand` | All mocked RNTL & unit suites across repository | **Passed** — Exit `0`, **108 passed, 108 total suites; 1980 passed, 1980 total tests; 0 snapshots; 211.565 s** |

---

## 10. Visual validation performed (and layer boundaries)

- **Source-level validation:** Verified statically (`npm run typecheck`, targeted `eslint`, full `npm run lint`).
- **Mocked RNTL visual/layout validation:** Executed inside [`src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx) (`5/5` tests passing within the `17/17` Academy run) testing:
  - End-to-end learner flow (`AcademyLanding` -> `AcademyModule` -> `AcademyLessonReader` -> `AcademyPractice` / `AcademyGlossary` / `AcademyRevision`).
  - Narrow phone width (`320 x 568`), `allowFontScaling` compatibility, `fr` / `en` / `ar` localization (including RTL row direction via `getLayoutRowDirection` and `getAcademyTextLayout`), and Light / Dark themes across modified Academy screens.
- **Browser-rendered visual checks:** Not executed because no browser/RN Web runtime (`Playwright`, `Puppeteer`, or React Native Web script) is installed or configured in `package.json`.
- **Native Android runtime checks:** Explicitly **not claimed** and deferred until end of programme (no Gradle build, APK install, ADB, or emulator run was performed).

---

## 11. Repository-state reconciliation

- **Pre-AE1:** `TOTAL=1023`, `STAGED=0`, `M_UNSTAGED=154`, `D_UNSTAGED=1`, `UNTRACKED=868`, `GRADLE_CACHE=10`.
- **Post-AE1:** All 13 modified AE1 files were already among the `154` pre-existing modified tracked files on `migration/aes-guardian`; adding [`ae1-journey-continuity.test.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx) (`+1` untracked) and this report (`+1` untracked) changes untracked count cleanly by `+2` (`868 -> 870`, `TOTAL: 1023 -> 1025`).
- Verified preserved: `0` staged files, `10` tracked `android/.gradle/` files untouched, pre-existing deletion of `src/assets/images/welcome/sanad-welcome-illustration.png` intact, `package.json` and `package-lock.json` untouched.

---

## 12. Remaining risks

1. **Simulated-vs-device rendering gap:** RNTL Jest tests verify component logic, layout styles, props, and localized trees, but cannot catch Android native font clipping, `RNSVGPath` native crashes (`N6`), or hardware back/safe-area quirks on physical devices.
2. **Sparse published catalog until clinical review:** In non-preview published mode, `0` core clinical modules and `0` clinical glossary terms exist (`lesson-active-retrieval` v1.0.0 is the only live published module/lesson). Even with AE1's clearer orientation banner (`academy-curriculum-pending-note`), full curriculum richness awaits external clinical & bilingual sign-off.
3. **Unavailable `Y02–Y12` UX transcripts:** If any out-of-repo UX design priorities in those external conversations differ from E27/E28/A2/P28/N5, they cannot be reconciled until those files are provided.

---

## 13. Recommended AE2 scope

1. **Interactive touch-target & component polish:** Audit remaining non-clinical controls (`ConstructedRecallActivityRenderer`, `AppButton` compact actions, filter pills) for consistent sizing and spacing.
2. **Search & discovery ergonomics (`AcademySearchScreen`):** Add safe non-clinical content-type/topic filters and clearer offline/empty search affordances without changing published-only boundaries.
3. **Progress visualization integration:** Evaluate integrating existing `src/components/saved/CircleProgress.tsx` into `AcademyProgressScreen` and refining source-reference card legibility inside `AcademyLessonReaderScreen`.
4. **End-of-programme native readiness prep:** Prepare a compact Android manual checklist (hardware back across Landing/Module/Lesson/Practice/Revision, Arabic RTL layout inspection, `RNSVGPath` startup verification) for final native execution once source batches conclude.
