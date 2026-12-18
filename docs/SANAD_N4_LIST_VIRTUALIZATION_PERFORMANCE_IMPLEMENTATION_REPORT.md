# SANAD — N4 Implementation Report: List Virtualization & Collection Performance

## 1. Executive Summary and Disposition

**Disposition:** **SOURCE-COMPLETE / VERIFIED AT SOURCE-MOCK LEVEL (NATIVE ANDROID ACCEPTANCE & RUNTIME PROFILING PENDING)**

SANAD UX Refinement Batch **N4** audited all `23` static `unvirtualized-list` findings reported across the codebase (`detect.js`), classified every candidate (`Migrate`, `Keep`, or `Investigate later`), and migrated the **4 genuinely growing Nurse and Academy collections** (`NurseCareHubScreen`, `AcademyFavoritesScreen`, `AcademyGlossaryScreen` list view, and `AcademySearchScreen`) from `ScrollView` + `.map()` to React Native `FlatList`, reducing `detect.js` `unvirtualized-list` findings from **`23` to `19`**.

Key outcomes achieved:
- Migrated `NurseCareHubScreen`, `AcademyFavoritesScreen`, `AcademyGlossaryScreen` (list mode), and `AcademySearchScreen` to `FlatList` with stable `keyExtractor` functions, memoized `renderItem`/action callbacks (`useCallback`), native `ListHeaderComponent` / `ListFooterComponent` / `ListEmptyComponent` composition, and explicit batching (`initialNumToRender={12}`, `maxToRenderPerBatch={10}`, `windowSize={7}`) without fixed-height `getItemLayout` assumptions.
- Added an explicit retry path (`testID="nurse-care-retry"`) in `NurseCareHubScreen` for failed incident list loads, preserving **N2** recoverability rules.
- Preserved bounded/stateful lists (`PersonalCareScreen` rows holding `AesDatePicker` modal state, `DeclarationDetailsScreen` single-record 0–3 review cycles, `AcademyGlossaryScreen` single-term detail subview, short fixed curriculum lists, forms, settings, and checklists) so unnecessary virtualization complexity or modal state loss is avoided.
- Preserved **N1** system font scaling (`allowFontScaling !== false`) and French/Arabic RTL semantics, **N2** error/persistence behavior, **N3** Nurse Home layout, and Academy publication/search/favorites boundaries.
- Verified after the final edit with **4 focused Jest suites (`137` tests passed in `31.488 s`)**, **full `npx jest --runInBand` (`105/105` suites, `1,928/1,928` tests passed in `189.255 s`)**, **`npm run typecheck` (exit `0`)**, **`npm run lint` (`0` errors, `379` pre-existing warnings)**, and **`git diff --check` (exit `0`)**.
- No Android APK build, Gradle command, emulator run, `adb` operation, physical-device install, or runtime Android Profiler measurement was performed. No **N5**, **N6**, or **P-step** work was started.

---

## 2. Documents and Research Consulted

Before modifying code, the following standards, prior refinement reports, architecture references, and live screens were inspected:
- `.agents/skills/sanad-prompt-standard/SKILL.md` (SANAD Master Prompt Engineering Standard).
- `.unslop-anything/chart.md` and `.unslop-anything/visits/2026-12-09-2208-nurse-app.md` (Dr. Unslopovich static review diagnosis identifying `23` `unvirtualized-list` indicators and recommending virtualization only for growing collections).
- `docs/SANAD_N1_TYPOGRAPHY_ARABIC_IMPLEMENTATION_REPORT.md` (system font scaling and Arabic RTL text/layout contracts).
- `docs/SANAD_N2_ERROR_HANDLING_DATA_ENTRY_IMPLEMENTATION_REPORT.md` (operation-state truthfulness, local persistence feedback, and retryable load errors).
- `docs/SANAD_N3_NURSE_HOME_SIMPLIFICATION_IMPLEMENTATION_REPORT.md` (simplified Nurse Home and Liquid Glass navigation boundaries).
- `docs/screenshots/SANAD_FULL_UI_AUDIT_GROUND_ZERO/MANIFEST.md`.
- `docs/SANAD_P19_ACADEMY_SEARCH_IMPLEMENTATION_REPORT.md`, `docs/SANAD_P22_FAVORITES_IMPLEMENTATION_REPORT.md`, and `docs/SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md`.
- `docs/SANAD_PHASE2E9_DECLARATION_LIST_MIGRATION.md`, plus live `FlatList` reference screens `src/features/aes-guardian/screens/DeclarationListScreen.tsx` and `src/features/aes-guardian/screens/NotificationCentreScreen.tsx`.
- Live candidate components including `src/components/saved/AesDatePicker.tsx` (`useState(false)` modal state inside rows) and `src/features/academy/favorite-eligibility.ts`.

---

## 3. Initial Repository State

Recorded at N4 start before any N4 file modification:
- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
- **Dirty/untracked entries (`git status --porcelain`):** `370` total (`146` tracked modified, `224` untracked, `0` staged).
- All pre-existing Step 1–4, Ground Zero, N1, N2, N3, and generated native/build artifacts were preserved untouched.

---

## 4. Candidate-by-Candidate Audit

All `23` baseline `unvirtualized-list` `detect.js` findings were inspected directly against the live source code:

| # | File & Location | Screen / Surface | Collection Nature & Bounds | Key Technical Constraints | Disposition |
|---|---|---|---|---|---|
| 1 | `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` (`NurseCareHubScreen`) | Nurse Care Hub (`listNurseIncidents`) | Unbounded SQLite incident/draft list growing per recorded AES or draft | Must preserve load/empty/error states, add Retry action, variable-height cards (`allowFontScaling`, FR/AR RTL) | **Migrate** (`detect.js` hit removed) |
| 2 | `src/features/academy/screens/AcademyFavoritesScreen.tsx` | Academy Favorites | Unbounded session bookmark list (`visibleFavorites`) sorted by recency | Per-row dual press targets (open + remove with `'favorite'` haptic), variable wrapped titles | **Migrate** (`detect.js` hit removed) |
| 3 | `src/features/academy/screens/AcademyGlossaryScreen.tsx` (list mode) | Academy Glossary catalogue + search | Growing glossary catalogue + real-time substring search (`displayResults`) | Preserve alphabetical order, empty vs no-results distinction, keyboard dismissal (`on-drag` / `handled`) | **Migrate** (`detect.js` hit removed for list view) |
| 4 | `src/features/academy/screens/AcademySearchScreen.tsx` | Academy Search across modules, lessons, glossary | Growing multi-entity search index (`visibleResults`) across published pack | Preserve cross-entity lookup, mission-target links, keyboard dismissal (`on-drag` / `handled`), empty prompt vs no-match | **Migrate** (`detect.js` hit removed) |
| 5 | `src/features/aes-guardian/screens/PersonalCareScreen.tsx:135` | Nurse Personal Care tracking | Small personal AES exposure count per nurse | Each rendered exposure card embeds stateful `AesDatePicker` modal children (`const [open, setOpen] = useState(false)` in `AesDatePicker.tsx:54`); virtualized cell unmount during scroll would close an open date modal | **Keep** |
| 6 | `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx:629` | Declaration Details | Single declaration record with `0–3` review/correction cycles | Fixed detail hierarchy; virtualization adds zero benefit | **Keep** |
| 7 | `src/features/academy/screens/AcademyGlossaryScreen.tsx:129` | Academy Glossary detail subview | Single selected glossary term detail card | Only renders 1 selected term (`detailId`); remains `ScrollView` cleanly | **Keep** |
| 8 | `src/features/academy/screens/AcademyLessonReaderScreen.tsx:298` | Academy Lesson Reader (`learningSequence.map`) | Finite sequence of sections and inline published activities within 1 lesson | Hosted inside `KeyboardAwareScrollView` with inline interactive quiz state (`TrueFalseActivityRenderer`, etc.) | **Keep** |
| 9 | `src/features/academy/screens/AcademyMissionsScreen.tsx:93` | Academy Missions | Fixed 5 training missions/modules | Small constant count | **Keep** |
| 10 | `src/features/academy/screens/AcademyModuleScreen.tsx:114` | Academy Module Detail | Bounded `1–5` lessons per module | Small constant count | **Keep** |
| 11 | `src/features/academy/screens/AcademyPracticeScreen.tsx:171` | Academy Practice Queue | Bounded single-session practice sequence | Stateful activity cards inside session scroll | **Keep** |
| 12 | `src/features/academy/screens/AcademyProgressScreen.tsx:98` | Academy Progress | Fixed 5-module progress breakdown | Small constant count | **Keep** |
| 13 | `src/features/academy/screens/AcademyRevisionScreen.tsx:68` | Academy Revision Queue | Bounded single-session revision card stack | Small constant count | **Keep** |
| 14 | `src/features/aes-guardian/screens/AcademyLandingScreen.tsx:127` | Academy Landing Overview | Fixed 5 curriculum modules | Small constant count | **Keep** |
| 15 | `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx:118` | Nurse Profile & Preferences | Static settings cards + 3 theme modes + 3 locales | Short fixed settings form | **Keep** |
| 16 | `src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx:117` | Demo Account Picker | Bounded `DEMO_ACCOUNTS` (`1` active synthetic Nurse account `NURSE-001`) | Fixed selector list | **Keep** |
| 17 | `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx:198` | Help & AES Glossary | Fixed 8 FAQ items / 14 static glossary terms | Small static educational reference | **Keep** |
| 18 | `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx:607` | Nurse Incident Capture Form | Single incident multi-section capture form (`datePicker`, option groups, summary scroll) | Interactive form with keyboard insets and validation scroll-to-top ref | **Keep** |
| 19 | `src/features/aes-guardian/screens/NurseJourneyScreens.tsx:783` | `UrgentFirstAidScreen` | Warning notice + fixed 3-step checklist (`wash`, `rinse`, `antiseptic`) + timer | Small bounded clinical safety screen | **Keep** |
| 20 | `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx:377` | Clinician Care Plan Detail | Single-record detail form inside `KeyboardAwareScrollView` with `AesDatePicker` | Single-record form (clinician scope) | **Keep** |
| 21 | `src/features/design_preview/screens/DesignSystemScreen.tsx:24` | Dev Design System Preview | Fixed color tokens (`5`) & shape scale (`Object.entries(shapes)`) | Development-only showcase screen | **Keep** |
| 22 | `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx:117` | Clinician Care Plan Queue | Clinician caseload queue outside Nurse-only scope | Only warrants `FlatList` if multi-patient clinician caseload scales significantly | **Investigate later** |
| 23 | `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx:360` | Legacy Unrouted Workspace | Unrouted legacy multi-role workspace with horizontal role pill selector | Legacy unrouted surface outside active Nurse stack | **Investigate later** |

*(Existing already-virtualized reference screens `DeclarationListScreen.tsx` and `NotificationCentreScreen.tsx` already use `FlatList` and produced zero `detect.js` findings.)*

---

## 5. Migration / Optimization / Keep Decisions and Rationale

1. **Migrated (`4` screens):**
   - `NurseCareHubScreen`, `AcademyFavoritesScreen`, `AcademyGlossaryScreen` (list mode), and `AcademySearchScreen` all back collections whose size can grow dynamically with persisted local incidents/drafts, accumulated bookmarks, or expanding curriculum/glossary datasets, without holding transient modal/keyboard sub-form state per row.
   - None use `getItemLayout` because rows wrap variable-length French/Arabic titles, metadata badges, and N1 system-scaled typography; hardcoding fixed item heights would clip or mis-scroll tall cards.
2. **Kept (`17` collections across `17` hits):**
   - **`PersonalCareScreen`:** Deliberately kept on `ScrollView` because personal AES counts per nurse are small and each card hosts stateful `AesDatePicker` controls whose internal `open` modal state would reset if `FlatList` unmounted off-screen cells during scroll.
   - **`DeclarationDetailsScreen` & form/detail screens (`NurseIncidentCaptureScreen`, `AcademyLessonReaderScreen`, `AcademyGlossaryScreen:129`, `ClinicianCarePlanScreens:377`):** Fixed single-item hierarchies or interactive multi-input forms where virtualization gives no meaningful gain and harms input/scroll focus continuity.
   - **Fixed short lists (`5` curriculum modules, `1–5` lessons, `3` theme/locale options, `8/14` Help entries, `1` synthetic Nurse demo account):** Overhead of virtualized windowing exceeds rendering a handful of lightweight views.
3. **Investigate later (`2` non-Nurse/legacy hits):**
   - `ClinicianCarePlanScreens.tsx:117` (clinician caseload list outside Nurse scope) and `AesGuardianWorkspaceScreen.tsx:360` (legacy unrouted screen) were left untouched per N4 Nurse/Academy scope boundaries.

---

## 6. Files Changed

| File | Reason for Change |
|---|---|
| `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` | Migrated `NurseCareHubScreen` from `ScrollView` + `.map()` to `FlatList` (`nurse-care-records-list`), memoized row/header/footer/empty rendering, and added recoverable `nurse-care-retry` button on load failure. |
| `src/features/academy/screens/AcademyFavoritesScreen.tsx` | Migrated favorites list from `ScrollView` to `FlatList` (`academy-favorites-list`), removed unused `ScrollView`, memoized navigation/removal handlers and `renderItem`. |
| `src/features/academy/screens/AcademyGlossaryScreen.tsx` | Migrated glossary list mode to `FlatList` (`academy-glossary-results`) with precomputed `displayResults`, preserved keyboard handling and empty/no-results states, and kept single-term detail subview on `ScrollView`. |
| `src/features/academy/screens/AcademySearchScreen.tsx` | Migrated Academy Search results from `ScrollView` to `FlatList` (`academy-search-results`), removed unused `ScrollView`, placed all `useCallback`/`useMemo` hooks before early `state.status !== 'ready'` return, and preserved keyboard and empty states. |
| `src/features/aes-guardian/__tests__/workspace-screen.test.tsx` | Added 25-record `NurseCareHubScreen` `FlatList` verification, `nurse-care-retry` error-recovery test, Arabic RTL `row-reverse`, and N1 `allowFontScaling !== false` assertions. |
| `src/features/academy/__tests__/favorites.test.tsx` | Added 15-lesson expanded synthetic fixture `FlatList` virtualization test verifying `academy-favorites-list`, recency touch, favorite removal update, Arabic RTL layout, and N1 `allowFontScaling !== false`. |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | Added 25-term `AcademyGlossaryScreen` and `AcademySearchScreen` `FlatList` virtualization tests verifying alphabetical ordering, tail-item search filtering, keyboard props, Arabic RTL rows, and N1 font scaling. |
| `docs/SANAD_N4_LIST_VIRTUALIZATION_PERFORMANCE_IMPLEMENTATION_REPORT.md` | Consolidated N4 audit, implementation, and verification report. |

---

## 7. Implementation Details

1. **`NurseJourneyScreens.tsx` (`NurseCareHubScreen`):**
   - `FlatList` (`testID="nurse-care-records-list"`, `data={loading || loadError ? [] : records}`, `keyExtractor={(record) => String(record.id)}`).
   - Memoized `renderRecord` (`useCallback`), `ListHeaderComponent` (screen header context), `ListEmptyComponent` (loading spinner, recoverable inline `loadError` state with `testID="nurse-care-retry"` calling `loadRecords()`, or empty state when `!loading && !loadError`), and `ListFooterComponent` (`nurse-care-new-record` primary CTA).
   - Windowing props: `initialNumToRender={12}`, `maxToRenderPerBatch={10}`, `windowSize={7}`; `contentContainerStyle={styles.content}` (`gap: 14`); no fixed `getItemLayout`.

2. **`AcademyFavoritesScreen.tsx`:**
   - Removed `ScrollView` import and replaced list body with `FlatList` (`testID="academy-favorites-list"`, `data={visibleFavorites}`, `keyExtractor={({ favorite }) => \`${favorite.type}:${favorite.id}\`}`).
   - Memoized `openFavorite`, `removeFavoriteWithFeedback` (preserving `'favorite'` tactile feedback), `renderFavorite`, `ListHeaderComponent`, and `ListEmptyComponent`.
   - Windowing props: `initialNumToRender={12}`, `maxToRenderPerBatch={10}`, `windowSize={7}`; no fixed `getItemLayout`.

3. **`AcademyGlossaryScreen.tsx`:**
   - Precomputed `displayResults` (`DisplayGlossaryEntry[]`) preserving published-only alphabetical order and active query filtering.
   - List view uses `FlatList` (`testID="academy-glossary-results"`, `keyExtractor={(item) => item.term.id}`, `keyboardDismissMode="on-drag"`, `keyboardShouldPersistTaps="handled"`, `ListHeaderComponent`, `ListEmptyComponent` preserving `academy.glossary.empty` vs `academy.glossary.noResults`, `initialNumToRender={12}`, `maxToRenderPerBatch={10}`, `windowSize={7}`, no `getItemLayout`).
   - All React hooks (`useMemo` / `useCallback`) sit above the `if (state.status !== 'ready')` early guard to satisfy Rules of Hooks across loading -> ready transitions. Detail subview (`detailId`) remains `ScrollView`.

4. **`AcademySearchScreen.tsx`:**
   - Removed `ScrollView` import and migrated results container to `FlatList` (`testID="academy-search-results"`, `data={visibleResults}`, `keyExtractor={(result) => result.stableId}`).
   - Placed all `useCallback`/`useMemo` hooks before `if (state.status !== 'ready')`, memoized `openMissionTarget`, `openResult`, `renderResult`, `ListHeaderComponent`, and `ListEmptyComponent` (preserving `academy-search-no-published-content`, `academy-search-prompt`, and `academy-search-empty`), and configured `keyboardDismissMode="on-drag"`, `keyboardShouldPersistTaps="handled"`, `initialNumToRender={12}`, `maxToRenderPerBatch={10}`, `windowSize={7}`, with no `getItemLayout`.

---

## 8. Tests and Exact Results

All verification commands below executed **after the final source and test edit** (`workspace-screen.test.tsx`, `favorites.test.tsx`, `academy-screens.test.tsx`):

| Check | Exact Command | Exact Result |
|---|---|---|
| Static Detector (`detect.js`) | `.unslop-anything` detector after 4 screen migrations | `COUNT: 19` (down from `23`; all 4 migrated list views eliminated) |
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | Exit `0` |
| ESLint | `npm run lint` (`eslint .`) | Exit `0` (`0` errors, `379` pre-existing warnings) |
| Focused N4 Jest Suites | `npx jest src/features/aes-guardian/__tests__/workspace-screen.test.tsx src/features/academy/__tests__/favorites.test.tsx src/features/academy/screens/__tests__/academy-screens.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx --runInBand --no-coverage` | `4` suites passed, `137` tests passed, `0` snapshots, `31.488 s` |
| Full Jest Suite | `npx jest --runInBand` | `105` suites passed, `1,928` tests passed, `0` snapshots, `189.255 s` (Exit `0`) |
| Git Diff Check | `git diff --check` | Exit `0` (existing LF/CRLF notices on touched files / generated Android build intermediates only) |

*(Note: Full suite Jest output above establishes source/mock-level regression safety across all 105 suites; React Test Renderer console `act(...)` warnings emitted by existing `ThemeProvider` / `Animated` mocks remain unchanged.)*

---

## 9. Performance Measurements (Runtime vs Architectural)

- **Runtime measurements:** **Not obtained.** No Android Profiler session, React DevTools Perf trace, FPS recording, native heap snapshot, or cold-startup timing was collected in this source-only batch because Android build/emulator/device execution was explicitly excluded. No FPS, memory, or startup percentage gain is claimed.
- **Architectural improvements established at source level:**
  - Replaced eager rendering of every item in `NurseCareHubScreen`, `AcademyFavoritesScreen`, `AcademyGlossaryScreen` (list mode), and `AcademySearchScreen` with windowed `FlatList` mounting (`initialNumToRender={12}`, `maxToRenderPerBatch={10}`, `windowSize={7}`).
  - Reduced redundant closure allocations on re-renders via memoized `renderItem` / press handlers and `displayResults` computation above early state gates.
  - Eliminated fixed-height layout assumptions (`getItemLayout` omitted intentionally) so variable-height wrapped strings cannot suffer scroll-offset drift or clipping.

---

## 10. N1 / N2 / N3 Compatibility

- **N1 (Typography & Arabic RTL):** Verified via automated tests and source inspection that none of the 4 migrated `FlatList` screens reintroduce `allowFontScaling={false}` or positive Arabic `letterSpacing`, nor impose hardcoded card heights that would clip system-scaled or wrapped multi-line Arabic/French text.
- **N2 (Error Handling & Persistence):** Preserved offline SQLite draft/incident reads, favorite persistence semantics, and recoverable loading states; extended `NurseCareHubScreen` with an explicit retry action (`nurse-care-retry`) on incident read failure instead of trapping the list on an error banner without recovery.
- **N3 (Nurse Home Simplification):** Preserved `NurseHomeScreen`, Liquid Glass bottom navigation, route destinations, and independent Academy entry without layout or navigation regressions.

---

## 11. French / Arabic RTL Verification

Verified at the source/Jest-mock level across the focused N4 suites (`workspace-screen.test.tsx`, `favorites.test.tsx`, `academy-screens.test.tsx`):
- `NurseCareHubScreen` renders French and Arabic incident/draft cards with RTL `row-reverse` header/row layout and natural wrapping inside `FlatList`.
- `AcademyFavoritesScreen` preserves French/Arabic titles, metadata, recency order, removal action rows (`row-reverse`), and Light/Dark theme tokens.
- `AcademyGlossaryScreen` and `AcademySearchScreen` filter bilingual French/Arabic content accurately (including tail entries beyond `initialNumToRender`) and maintain RTL alignment and `allowFontScaling !== false`.
- Actual physical Android RTL mirroring and soft-keyboard IME interaction remain pending Android visual acceptance.

---

## 12. Repository Preservation

- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35` (unchanged)
- **Staged changes:** `0`
- No Git staging, commit, push, fetch, pull, reset, clean, stash, checkout, branch switch, dependency installation, database migration, Gradle build, or APK/emulator operation was performed. All pre-existing tracked modifications (`146`), pre-existing untracked files (`224`), and generated Android build outputs were preserved (`371` total worktree entries including this newly created report: `146` tracked modified, `225` untracked, `0` staged).

---

## 13. Remaining Limitations

- Source-mock verification (`react-test-renderer`) does not substitute for live native Android `FlatList` scroll smoothness, view recycling behavior under Hermes, or visual inspection at elevated Android system font scales.
- No runtime memory/FPS profiler telemetry exists in this batch.
- `ClinicianCarePlanScreens.tsx:117` (clinician caseload queue) and `AesGuardianWorkspaceScreen.tsx:360` (legacy unrouted workspace) remain `ScrollView` + `.map()` outside N4 Nurse/Academy scope.

---

## 14. Future Android Acceptance Requirements

When Android build/emulator verification is explicitly authorized in a later acceptance batch:
1. Build and install debug APK cleanly on emulator (`l3andalib` / API 36) and/or physical device, verifying `base.apk` SHA-256 parity.
2. Scroll populated lists (`> 20` items) in **Nurse Care Hub**, **Academy Favorites**, **Academy Glossary**, and **Academy Search** across French LTR, Arabic RTL, Light/Dark modes, and larger Android system font sizes.
3. Verify keyboard dismissal (`on-drag`), tap persistence (`handled`), Retry behavior on error (`nurse-care-retry`), and `PersonalCareScreen` `AesDatePicker` modal interaction without clipping or frame drops.
4. Capture updated Ground Zero / Nurse UI acceptance screenshots and clean `logcat` diagnostics.

---

## 15. Explicit Confirmation Regarding P-Steps, N5, and N6

This batch confirms explicitly that:
- **No P-step implementation work** (clinical publication, schema/database migration, or feature expansion) was started.
- **No N5 work** (global Pressable/ripple interaction & navigation polish) or **N6 work** (Android APK build, screenshot recapture, and whole-UI acceptance) was started.
