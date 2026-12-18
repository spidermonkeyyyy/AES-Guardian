# SANAD — A1: Academy Runtime Unblock & Safe Crash Prevention Implementation Report

**Date:** 2026-12-11  
**Batch:** SANAD — A1 (`A1.1` through `A1.5`)  
**Repository:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35` (2 commits ahead of `origin/migration/aes-guardian`)  
**Consolidated Deliverable:** `docs/SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md`

---

## 1. Executive Summary and Final Disposition

**Final Disposition: `A1 COMPLETE (SOURCE-LEVEL & AUTOMATED TEST VERIFIED; ANDROID BUILD/RUNTIME CONFIRMATION EXPLICITLY DEFERRED)`**

All five narrowly scoped technical defects targeted by **Batch A1 (`A1.1`–`A1.5`)** have been implemented cleanly using the existing SANAD Academy architecture and verified across focused Jest tests (`5/5` suites, `183/183` tests), the full Jest suite (`106/106` suites, `1,947/1,947` tests), TypeScript typecheck (`0` errors), ESLint (`0` errors, `379` pre-existing warnings), and `git diff --check` (`0` whitespace errors):

1. **`A1.1` (`src/features/academy/validation.ts`):** Eliminated `isValidHttpsUrl`'s reliance on React Native's unsupported `new URL(value).protocol` and `.hostname` getters (`node_modules/react-native/Libraries/Blob/URL.js:117-143`) by replacing it with a strict pure-JS HTTPS/authority validator (`hasControlOrWhitespace`, `isValidAuthority`, `isValidPort`, `isValidIpv4`, `isValidBracketedIpv6`). All `11` bundled `sourceReferences` and `loadBundledAcademy()` now validate cleanly under both standard Node/Jest and a simulated Hermes `URL` environment where `.protocol` and `.hostname` throw `not implemented`.
2. **`A1.2` (`src/features/academy/screens/AcademyFavoritesEntryScreens.tsx`):** Removed synchronous `loadBundledAcademy({ locale })` render calls from `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen`. Both wrappers now load published content via `usePublishedAcademy` and render shared `<AesScreenHeader>` + `<AcademyLoadStateView>` (`AcademyEntryLoadFallback`) when `state.status !== 'ready'`, preventing RedBox render crashes on validation/load errors and supporting localized Retry recovery.
3. **`A1.3` (`src/features/academy/screens/AcademyRevisionScreen.tsx`):** Destructured `retry` from `usePublishedAcademy` and wired `<AcademyLoadStateView state={state.status} onRetry={retry} testID="academy-revision-load-state" />` below `<AesScreenHeader testID="academy-revision-header" />` whenever `state.status !== 'ready'`, replacing the previous blank screen.
4. **`A1.4` (`src/features/academy/validation.ts` + `src/features/academy/loader.ts`):** Updated `filterActiveAcademyContent` and `loadPublishedAcademyContent` to filter and return `supplementaryLessonIds` strictly matching active `'published'` lessons with `curriculumScope === 'supplementary'` (eliminating dangling references to filtered `draft` / `under_clinical_review` lessons while preserving published supplementary relationships such as `lesson-active-retrieval`).
5. **`A1.5` (`src/navigation/academy-access.ts`):** Added `'academyRevision'` to the exported `PublicAcademyRoute` union so TypeScript route typing matches `ROUTE_ACCESS_INVENTORY`, `isPublicAcademyRoute`, `canGuestEnterRoute`, and `AppNavigator.tsx`.

Per the user's sequencing directive, **no Android build, Gradle task, APK installation, emulator run, or physical-device validation was performed** during A1; native runtime confirmation is deferred to the final programme stage. **Zero** clinical wording, source reference URLs (`11`), dependencies (`package.json`/`package-lock.json`), or clinical/publication approval statuses (`src/features/academy/modules.ts`) were altered.

---

## 2. Objective, Scope, and Authoritative Materials Consulted

### 2.1 Objective and Scope Boundaries
- **In scope (`A1.1`–`A1.5`):** Unblock Hermes HTTPS URL validation, eliminate synchronous render-time Academy loader crashes in entry wrappers, add recoverable loading/error/retry UI to `AcademyRevisionScreen`, align `supplementaryLessonIds` active filtering, synchronize `PublicAcademyRoute` typing, and add regression coverage.
- **Explicitly excluded:** Any modification to `src/features/academy/modules.ts`, lesson copy, source URLs, bibliographic metadata, clinical approval statuses, publication statuses, reviewer evidence, dependencies, Landing/Search/Glossary UI redesign (`A2`), N6 `RNSVGPath` native diagnosis (`A3`), Gradle builds, or Android emulator runs.

### 2.2 Documentation Consulted
- **Immediate technical baseline:** `docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md`
- **SANAD standard:** `.agents/skills/sanad-prompt-standard/SKILL.md`
- **Synthesis, requirements, scope & product decisions:**
  - `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
  - `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
  - `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
  - `docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md` (`PD-01`–`PD-15`, `OD-01`–`OD-05`, `TD-01`–`TD-15`)
- **Academy engineering & feature context:**
  - `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
  - `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`
  - `docs/SANAD_P14_BRANCHING_EDUCATIONAL_SCENARIO_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P16_E_ANIMATION_INTEGRATION_QUALITY_REPORT.md`
  - `docs/SANAD_P18_ACADEMY_PROGRESS_TRACKER_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P19_ACADEMY_SEARCH_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P22_FAVORITES_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P25_IMAGE_BASED_INTERACTIVE_QUIZ_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P28_PRESSURE_FREE_PRACTICE_MODE_IMPLEMENTATION_REPORT.md`
- **Android N6 & React Native runtime evidence:**
  - `docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md`
  - `node_modules/react-native/Libraries/Blob/URL.js` (`L109-160`)
- **Explicit Absence Confirmation:** Research Programme I remains confirmed absent and was not reconstructed or cited as evidence.

---

## 3. Repository Baseline, Preservation & Final Status

| Metric / Item | Baseline Before A1 (Post-A0) | Final After A1 | Notes |
|---|---|---|---|
| **Workspace Path** | `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2` | Unchanged | Verified via `pwd` |
| **Branch** | `migration/aes-guardian` | `migration/aes-guardian` | No branch switch/checkout |
| **HEAD** | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859de9978f0de6ad048cfd758fcd26a70a35` | 2 commits ahead of `origin/migration/aes-guardian` |
| **Total Porcelain Entries (`-uall`)** | **1,015** | **1,016** | `+1` = this consolidated report (`docs/SANAD_A1_...md`) |
| **Staged Entries** | `0` | `0` | Zero staging/commits performed |
| **Unstaged Modified (` M`)** | `154` | `154` | All `7` A1 tracked files were already in ` M` (`154` unchanged) |
| **Unstaged Deleted (` D`)** | `1` | `1` | Pre-existing deletion of `src/assets/images/welcome/sanad-welcome-illustration.png` preserved |
| **Untracked (`??`)** | `860` | `861` | All `3` A1 untracked files were already `??`; `+1` = this report |

### Preservation Confirmation
- **10 tracked `.gradle` cache files (`android/.gradle/*`):** Verified untouched (`checksums.lock`, `executionHistory.bin`, `executionHistory.lock`, `fileHashes.bin`, `fileHashes.lock`, `resourceHashesCache.bin`, `buildOutputCleanup.lock`, `outputFiles.bin`, `file-system.probe`, `buildLogic.lock`).
- **Pre-existing deletion & generated outputs:** `src/assets/images/welcome/sanad-welcome-illustration.png` deletion (` D`) and all existing Android Java/XML/build artifacts preserved untouched.
- **Content pack & dependencies:** Verified via `git diff` / file timestamps that `src/features/academy/modules.ts` (`LastWriteTime 08/12/2026 15:47:54`, `380,807` bytes), `package.json` (`06/12/2026 18:56:17`, `1,942` bytes), and `package-lock.json` (`06/12/2026 18:56:18`, `505,333` bytes) were not modified by A1.
- **Prohibited operations confirmed NOT executed:** Zero Git `add`/`commit`/`push`/`fetch`/`pull`/`reset`/`clean`/`stash`/`checkout`, zero `npm install` or lockfile changes, zero Gradle executions, zero APK builds, zero APK installs, zero emulator or physical-device runs.

---

## 4. Exact Files Changed (10 Existing Files + 1 Report)

### 4.1 Production Source Files Modified (5)

| File | Git Status | Change Summary & Purpose |
|---|---|---|
| `src/features/academy/validation.ts` | ` M` *(pre-existing dirty)* | **A1.1 & A1.4:** Exported pure-JS Hermes-safe `isValidHttpsUrl` (+ `hasControlOrWhitespace`, `isValidAuthority`, `isValidPort`, `isValidIpv4`, `isValidBracketedIpv6` helpers); added `supplementaryLessonIds` filtering to `filterActiveAcademyContent` strictly retaining active `published` supplementary lessons without leakage or duplicates. |
| `src/features/academy/loader.ts` | ` M` *(pre-existing dirty)* | **A1.4:** Explicitly assigned `supplementaryLessonIds: activeContent.supplementaryLessonIds` in `loadPublishedAcademyContent` so `...sourcePack` never retains filtered `draft` / `under_clinical_review` IDs. |
| `src/features/academy/screens/AcademyFavoritesEntryScreens.tsx` | `??` *(pre-existing untracked)* | **A1.2:** Removed synchronous `loadBundledAcademy({ locale })` calls inside `useMemo`; refactored `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen` to use `usePublishedAcademy`, extracted shared `AcademyEntryLoadFallback` (`AesScreenHeader` + `AcademyLoadStateView` with `retry`) and `navigateBackToAcademy`, and respected `preview` on lesson loading while keeping `favoriteTarget` suppressed for preview/revision. |
| `src/features/academy/screens/AcademyRevisionScreen.tsx` | `??` *(pre-existing untracked)* | **A1.3:** Destructured `retry` from `usePublishedAcademy` and rendered `<AcademyLoadStateView state={state.status} onRetry={retry} testID="academy-revision-load-state" />` below `<AesScreenHeader testID="academy-revision-header" />` when `state.status !== 'ready'`. |
| `src/navigation/academy-access.ts` | ` M` *(pre-existing dirty)* | **A1.5:** Added `'academyRevision'` to `export type PublicAcademyRoute`, synchronizing route union typing with `ROUTE_ACCESS_INVENTORY`, `isPublicAcademyRoute`, `canGuestEnterRoute`, and `AppNavigator`. |

### 4.2 Regression Test Files Updated (5)

| Test File | Git Status | Added / Updated Verification Scope |
|---|---|---|
| `src/features/academy/__tests__/academy-content.test.ts` | ` M` *(pre-existing dirty)* | **A1.1 & A1.4:** Added Hermes `URL` simulation test (throwing `.protocol` and `.hostname`) verifying `validateAcademyContent(BUNDLED_ACADEMY_CONTENT)`, all `11` bundled URLs, `loadBundledAcademy()`, valid HTTPS cases, and `32` malformed/non-HTTPS rejection cases; added `supplementaryLessonIds` active filtering test for both `BUNDLED_ACADEMY_CONTENT` and mixed custom packs. |
| `src/features/academy/__tests__/favorites.test.tsx` | `??` *(pre-existing untracked)* | **A1.2:** Added regression test verifying `AcademyLessonWithFavoriteScreen` and `AcademyGlossaryWithFavoriteScreen` catch `AcademyContentLoadError` cleanly (no render crash), display `AcademyLoadStateView` error states, and recover cleanly to lesson + toggle / glossary screens on pressing Retry. |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | `??` *(pre-existing untracked)* | **A1.3:** Added regression test covering `AcademyRevisionScreen` in `loading` state (`academy-revision-load-state-loading`), Arabic RTL `error` state (`academy-revision-load-state-error`), working Retry callback (`2` loader calls), and transition to ready state. |
| `src/navigation/__tests__/academy-navigation-foundation.test.ts` | ` M` *(pre-existing dirty)* | **A1.5:** Verified `PublicAcademyRoute` assignability for `'academyRevision'`, `canGuestEnterRoute('academyRevision')`, `isPublicAcademyRoute('academyRevision')`, plus `academyPractice`/`academyFavorites`. |
| `src/navigation/__tests__/AppNavigator.academy-security.test.tsx` | ` M` *(pre-existing dirty)* | **A1.5:** Added `'academyRevision'` to the public guest route navigation matrix in `AppNavigator` (with clinical routes still blocked for guests). |

---

## 5. Before / After Behavior & Technical Hermes Explanation

### 5.1 `A1.1` — Hermes URL Compatibility Fix (`src/features/academy/validation.ts`)
- **Before:** `isValidHttpsUrl(value)` executed `const parsed = new URL(value)` and read `parsed.protocol === 'https:' && Boolean(parsed.hostname)`. Under React Native `0.76.9` Android Hermes without `react-native-url-polyfill`, global `URL` resolves to `node_modules/react-native/Libraries/Blob/URL.js` where getter `hostname` (`L117-119`) unconditionally throws `Error('URL.hostname is not implemented')` and getter `protocol` (`L141-143`) throws `Error('URL.protocol is not implemented')`. The `try/catch` caught that throw and returned `false` for all `11` valid HTTPS URLs in `modules.ts`, failing `loadBundledAcademy()` on Android.
- **Why not add a URL polyfill package?** A1 rules prohibit unapproved dependencies and preserve offline minimal footprint; additionally `AcademySourceCard` (`AcademyLessonReaderScreen.tsx:655`) already avoids `new URL(...)`.
- **After (`validation.ts`):** `isValidHttpsUrl(value)` never constructs `new URL(...)`. Instead it:
  1. Rejects non-strings, empty strings, any whitespace (`\s`), and ASCII control characters (`code <= 0x1f || code === 0x7f`) via `hasControlOrWhitespace` (avoiding ESLint `no-control-regex`).
  2. Requires an exact case-insensitive `https://` scheme prefix (`/^https:\/\/(.*)$/i`), rejecting `http://`, `javascript:`, `data:`, `ftp:`, and relative or single-slash forms.
  3. Extracts the authority substring prior to the first `/`, `?`, or `#` delimiter and validates it strictly via `isValidAuthority`:
     - Rejects empty authorities (`https://`, `https:///path`, `https://?q=1`, `https://#frag`), backslashes (`\`), and `@` userinfo (`https://user@host`, preventing host confusion).
     - Validates optional `:port` (`1`–`65535`, rejecting `:`, `:0`, `:65536`, `:abc`, or multiple `:`).
     - Supports bracketed IPv6 (`[::1]`, validated for hex groups, colons, `::` multiplicity <= 1, and `<= 8` groups), valid 4-octet dotted IPv4 (`0`–`255` without leading zeros), `localhost`, or multi-label DNS hostnames (labels `1`–`63` chars matching `/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/`, total host `<= 253`, non-numeric TLD of `>= 2` letters or `xn--...` punycode).
- **Result:** All `11` bundled `modules.ts` `https://` URLs pass identically in Node/Jest and under mocked Hermes getters that throw on `.protocol` and `.hostname`, while malformed/unsafe URLs remain strictly rejected.

### 5.2 `A1.2` — Safe Entry Wrapper Loading (`AcademyFavoritesEntryScreens.tsx`)
- **Before:** `AcademyLessonWithFavoriteScreen` (`L62`) and `AcademyGlossaryWithFavoriteScreen` (`L91`) called `loadBundledAcademy({ locale }).pack` synchronously inside `useMemo` during component render, causing an uncaught RedBox (`AcademyContentLoadError`) on Android whenever bundled pack validation failed.
- **After:** Both wrappers use `usePublishedAcademy` inside effect lifecycle (passing `previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined` on lesson preview routes). When `state.status !== 'ready'`, both return shared `AcademyEntryLoadFallback` rendering `<AesScreenHeader>` (with safe back fallback to `'academy'`) and `<AcademyLoadStateView state={state.status} onRetry={retry} />`. Once ready, they render `<AcademyLessonReaderScreen />` / `<AcademyGlossaryScreen />` with published-only `AcademyFavoriteToggle` eligibility intact (suppressed in preview and revision modes).

### 5.3 `A1.3` — `AcademyRevisionScreen` Loading, Error & Retry UI
- **Before:** `AcademyRevisionScreen.tsx` omitted `retry` from `usePublishedAcademy` and returned `<SafeAreaView><AesScreenHeader /></SafeAreaView>` with an empty blank body whenever `state.status !== 'ready'`.
- **After:** Destructures `retry` and renders `<AcademyLoadStateView state={state.status} onRetry={retry} testID="academy-revision-load-state" />` below `<AesScreenHeader ... testID="academy-revision-header" />` for both `'loading'` and `'error'` states, preserving FR/EN/AR localization, RTL layout, and all existing `'ready'` revision card behavior.

### 5.4 `A1.4` — Active Filtering of `supplementaryLessonIds`
- **Before:** `filterActiveAcademyContent` omitted `supplementaryLessonIds`, returning only the 7 other arrays (`modules`, `lessons`, `activities`, `objectives`, `glossaryTerms`, `educationalAnimations`, `sourceReferences`), while `loadPublishedAcademyContent` relied on `...sourcePack` and left all `4` `under_clinical_review` supplementary IDs intact alongside `'lesson-active-retrieval'`.
- **After:** `filterActiveAcademyContent` computes deduplicated `supplementaryLessonIds` filtered to IDs present in the active published `lessons` map with `curriculumScope === 'supplementary'`, returns it cleanly, and `loadPublishedAcademyContent` assigns `supplementaryLessonIds: activeContent.supplementaryLessonIds`. Calling either helper now retains `'lesson-active-retrieval'` and excludes all draft/under-review supplementary IDs (`p14`, `immediate-exposure-response`, `hand-hygiene`, `ppe`).

### 5.5 `A1.5` — `PublicAcademyRoute` Union Consistency
- **Before:** `PublicAcademyRoute` in `src/navigation/academy-access.ts` listed 10 routes and omitted `'academyRevision'` even though `ROUTE_ACCESS_INVENTORY.academyRevision === 'PUBLIC_ACADEMY'`.
- **After:** `'academyRevision'` is included in `PublicAcademyRoute` alongside the other public Academy routes; all clinical/internal routes remain `false` for `canGuestEnterRoute`.

---

## 6. Verification Commands and Exact Results (Post-Final-Edit)

All commands below were executed **after the final code edit** (`validation.ts` whitespace/control helper update). Note that Jest results reflect **source-level, mocked RNTL, and simulated-Hermes checks**; native Android runtime checks are intentionally deferred.

| Check | Command | Exact Outcome | Notes / Pre-Existing Output |
|---|---|---|---|
| **Focused Academy & Navigation Jest Suites** | `npx jest --runInBand src/features/academy/__tests__/academy-content.test.ts src/features/academy/__tests__/favorites.test.tsx src/features/academy/screens/__tests__/academy-screens.test.tsx src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx` | **Exit `0`:** `5` passed suites (`5/5`), **`183` passed tests (`183/183`)**, `0` snapshots, `28.617 s` | Pre-existing `ThemeProvider` / `AcademyProgressScreen` / `Animated` `act(...)` console warnings in test harness only |
| **TypeScript Typecheck** | `npm run typecheck` (`tsc --noEmit`) | **Exit `0`:** **`0` errors** | Full repo strict TS check |
| **ESLint** | `npm run lint` (`eslint .`) | **Exit `0`:** **`0` errors**, `379` warnings | Matches N6 baseline (`379` pre-existing warnings; `ReactRuntime` pre-existing warning at line 63 in `AppNavigator.academy-security.test.tsx`; `0` errors or warnings in `validation.ts`, `loader.ts`, `AcademyFavoritesEntryScreens.tsx`, `AcademyRevisionScreen.tsx`, `academy-access.ts`) |
| **Full Jest Test Suite** | `npx jest --runInBand` | **Exit `0`:** **`106` passed suites (`106/106`)**, **`1,947` passed tests (`1,947/1,947`)**, `0` snapshots, **`192.393 s`** | `+5` tests over N6 baseline (`1,942 -> 1,947`), `0` skipped, `0` failed |
| **Git Diff Whitespace Check** | `git diff --check -- <A1 files>` & `git diff --check` | **Exit `0`:** `0` issues on A1 paths; `9` pre-existing LF/CRLF notices on untouched paths | Zero whitespace errors |
| **Android Build / Install / Emulator Run** | *(None — prohibited by A1 sequencing rule)* | **Not run** | Explicitly deferred to final verification phase |

---

## 7. Governance Confirmation, Remaining Limitations & Unresolved Issues

- **Publication & Clinical State Confirmed Unmodified:**
  - Live pack still exposes **only `1` published non-clinical supplementary lesson** (`lesson-active-retrieval` v1.0.0) + `1` Roediger & Butler reference.
  - All `5` core modules (`draft`), `19` core slots (`12` authored `draft`/`under_clinical_review` + `7` unauthored ID-only placeholders), `3` clinical supplementary animations (`under_clinical_review`), `1` P14 scenario (`under_clinical_review`), `3` P25 orphaned `image_hotspot` activities (`under_clinical_review`), and `28` Academy glossary terms (`draft`/`under_clinical_review`) remain **unpublished**.
  - All `11` `sourceReferences` URLs in `modules.ts` remain **verbatim untouched**.
- **Known Limitations & Unresolved Issues Carried Forward (Outside A1 Scope):**
  1. **Deferred Native Android Confirmation (`A3` / Final Stage):** While A1 eliminates the Hermes `URL` blocker and wrapper crashes in JS + simulated Hermes tests, Android metro/APK screens remain unverified on-device in A1, and the fresh debug APK `RNSVGPath` startup crash reported in N6 (`SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md`) remains open.
  2. **UX Hierarchy & Navigation Issues (`A2`):** Landing screen CTA congestion (pinned green Favorites CTA, keeping broken/empty tool buttons visible, Help Glossary vs Academy Glossary confusion in Education tab, verb title `"Ouvrir le glossaire"`, Arabic `أ` hamza header clipping, `AcademyFavoritesScreen` ready-state header inconsistency) are intentionally left untouched per A1 exclusion rules.
  3. **Clinical & Editorial Publication Gaps (`A4`–`A9`):** Zero named clinical, bilingual, or editorial human sign-offs exist; M2 Arabic semantic mismatch (`هذه المتابعة`), external clinical contradictions (`C-1`, `CR-Q02`, `G-1`/`CR-10`/`S12`, `H-1`), Baraketi DOI discrepancy, and `7` unauthored lesson slots remain open.

---

## 8. Acceptance Status & Next Action

### 8.1 Acceptance Criteria Checklist

| Criterion | Status |
|---|---|
| 1. All `11` bundled source references validate under simulated Hermes URL environment without unsupported getters | **PASS** |
| 2. HTTPS validation remains strict; HTTP and malformed/non-HTTPS values rejected | **PASS** |
| 3. Lesson & glossary entry wrappers no longer synchronously load content during render | **PASS** |
| 4. Loading/validation failures render recoverable shared load-state UI (`AcademyLoadStateView`) instead of crashing | **PASS** |
| 5. `AcademyRevisionScreen` renders functioning loading, error, and retry states | **PASS** |
| 6. `supplementaryLessonIds` preserved & filtered accurately by active-content filtering | **PASS** |
| 7. `'academyRevision'` included in `PublicAcademyRoute` and tested in navigation guards | **PASS** |
| 8. Published-only rules & clinical publication safeguards untouched | **PASS** |
| 9. Regression tests, full Jest (`106/106`, `1,947/1,947`), typecheck (`0` errors), lint (`0` errors) pass | **PASS** |
| 10. Zero excluded files, `modules.ts`, dependencies, `.gradle` caches, or Android builds touched | **PASS** |

### 8.2 Recommended Immediate Next Batch (STOPPED Pending User Authorization)

- **Recommended Next Batch:** **Batch A2 — Academy UX Hierarchy, Navigation Disambiguation & Header Consistency** (per `docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md` §17–18).
- **Dependencies:** Depends on A1 (`Complete at source level`); requires no external clinical approval or native Android rebuild to implement UI hierarchy/header/microcopy fixes at source level (Android visual verification remains deferred until the final acceptance stage).
- **Important Note:** In accordance with A1 stop conditions, **Batch A2 has NOT been started.** Awaiting explicit user authorization.
