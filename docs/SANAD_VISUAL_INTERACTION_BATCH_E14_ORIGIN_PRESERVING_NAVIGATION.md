# SANAD Visual & Interaction Quality — Batch E14
# Origin-Preserving Capture Navigation

## Disposition
- **PASS WITH LIMITATIONS** — focused navigation tests pass for Root Care, workspace Care, Report, repeated entry, and existing capture parameters.
- Android runtime behavior was not retested; no build or install was authorized. Treat device-level closure as pending.
- The correction is confined to the three requested incident-capture entry points. Other navigation destinations retain their current behavior.

## Repository preservation
- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Expected branch: `migration/aes-guardian`
- Expected HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35` — verified unchanged.
- Initial status: 18 modified tracked files; 12 untracked files; 0 staged; 0 deleted.
- Final status: 19 modified tracked files; 15 untracked files; 0 staged; 0 deleted.
- The additional untracked files are this report, `src/navigation/openIncidentCapture.ts`, and `src/navigation/__tests__/origin-preserving-capture-navigation.test.tsx`.
- Existing modified files and reports E3–E13 remain preserved. No unrelated files were reverted or overwritten.
- No stage, commit, push, fetch, reset, clean, stash, branch switch, APK build/install, emulator action, or database operation occurred.
- E11/E13 synthetic draft and app data were not accessed or changed.

## Confirmed cause
- Root stack registers `aesGuardianWorkspace`, `personalCare`, and `incidentCapture` as root routes; workspace `report` and `care` are nested bottom-tab routes.
- The previous Report/Care entry actions used `navigate('incidentCapture')` (Root Care dispatched the equivalent `CommonActions.navigate`).
- React Navigation's stack router focuses an existing route with the same name when handling `NAVIGATE`; it removes routes above that existing route.
- E11/E13 established the failure sequence: an earlier capture remained below root `personalCare`; the Care CTA reused that capture route and truncated root Care. Back therefore exposed Report.
- In workspace tabs, no root Care route was above the old capture route in the passing case, so Back happened to return to the selected workspace tab.
- This was route reuse/history truncation, not an incorrect capture destination or a second capture workflow.

## Navigation strategy
- Added `openIncidentCapture` in `src/navigation/openIncidentCapture.ts`.
- The helper reads the current root stack state, removes every existing `incidentCapture` route, and dispatches one reset containing the remaining route objects plus one fresh capture route.
- Existing origin route keys, params and nested navigator state are retained; this preserves the workspace's selected tab and screen state.
- The fresh route is appended after the origin, so Back returns to the screen that initiated this capture entry.
- Filtering all prior capture routes prevents route reuse from removing the origin and prevents stale/duplicate capture entries from accumulating.
- Existing capture params are accepted by the helper and passed to the new route unchanged.
- The reset is limited to this helper; no global Back handling, route registration, stack architecture, or unrelated navigation semantics changed.
- The helper receives the root native-stack navigator even when invoked by a child tab screen; it does not dispatch a reset against the tab router.
- Existing non-capture root routes are retained in their original order, including their keys and route params.
- Existing nested `state` objects are retained with their parent routes, preserving the workspace navigator's active tab and mounted state.
- All old capture route entries are filtered, so a prior capture above or below the current origin cannot become the new Back destination.
- The reset appends a single route without a key; React Navigation assigns its route key as part of normal state handling.
- This intentionally changes only how the three named entry actions establish history. The capture screen itself and its save/Back controls are unchanged.

## Entry points changed
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`: Root Care and the workspace Care tab now resolve the root stack and use the shared origin-preserving helper.
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`: Report landing capture CTA and the nurse Care action card use the shared helper.
- Other first-aid and submission-confirmation navigation calls remain unchanged.
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`: verifies the actual Care and Report CTAs dispatch the origin-preserving reset and remove a prior capture entry.
- `src/navigation/__tests__/origin-preserving-capture-navigation.test.tsx`: exercises the helper with a real nested tab/root-stack navigator.
- The root Care test deliberately creates a stack containing Workspace → existing Capture → Root Care before opening capture again.
- It verifies route order after opening, asserts only one active capture route, and checks that one Back returns to Root Care.
- The workspace test checks selected-tab accessibility state both before opening and after returning.
- The Report test checks the selected Report tab after Back rather than relying only on the capture screen disappearing.
- The repeated-cycle test asserts the capture route is removed after every Back and the root stack stays at its original length.
- The parameter test verifies the exact `firstAidSteps` payload and confirms Back returns to the first-aid route.

## Focused regression results
- Root Care → Capture → Back → Root Care: **PASS**. The test begins with an earlier capture route beneath Root Care; opening capture leaves exactly one new capture route above Root Care, and Back restores Root Care.
- Workspace Care tab → Capture → Back → Workspace Care tab: **PASS**. Care remains selected after returning from capture.
- Report → Capture → Back → Report: **PASS**. Report remains the selected workspace tab.
- Repeated Report open/Back cycles: **PASS**. Four cycles return to the original workspace each time; no capture route remains or accumulates after Back.
- Existing capture parameters: **PASS**. First-aid capture `firstAidSteps` remain intact and the existing first-aid route still returns on Back.
- Unrelated route behavior: **PASS**. The first-aid route can still be opened from Report and remains the Back destination after capture.
- The actual screen-level Care and Report callbacks are covered in `nurse-phase2.test.tsx`; root-stack and nested-tab state behavior is covered in the new integration-style navigator test.
- `AesGuardianTabNavigator.test.tsx` continues to verify the configured nurse tab destinations.
- `AppNavigator.academy-security.test.tsx` continues to verify guest route boundaries and Academy navigation.
- No new routes were registered and no alternate capture workflow was added.
- The implementation does not synthesize an origin identifier or store origin data in incident/capture parameters.

## Verification
- Focused Jest command:
  `npm test -- --runInBand src/navigation/__tests__/origin-preserving-capture-navigation.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/navigation/__tests__/AesGuardianTabNavigator.test.tsx src/navigation/__tests__/AppNavigator.academy-security.test.tsx`
- Jest result: **PASS**, 4 suites and 48 tests.
- `npm run typecheck`: **PASS**.
- Targeted ESLint on helper, new test, changed screens and nurse workflow tests: **PASS**.
- `git diff --check`: **PASS**.
- The nurse test output includes pre-existing React Native Animated `act(...)` warnings; they do not fail the suite.
- The modified nurse workflow suite also retains coverage for the E12 measured keyboard overlap, post-layout scroll, and keyboard-hide padding reset.
- The existing first-aid unit test continues to verify the `firstAidSteps` argument sent to `incidentCapture`.

## Keyboard, draft and runtime limitations
- `NurseIncidentCaptureScreen.tsx` was not edited. E12's measured keyboard-overlap calculation, focus guard, layout-triggered scroll, drag dismissal, and autosave remain unchanged.
- The existing measured keyboard geometry regression test remains intact; the existing nurse workflow suite passed.
- No incident was submitted, no draft was cleaned, and no database or app data was touched.
- No Android build, install, or emulator acceptance was performed in E14.
- The source-level tests establish navigator-state behavior but do not prove native-stack animation/Back behavior on Android.
- Root Care, nested Care, and Report should receive a visible Android reacceptance pass when a future batch authorizes emulator use.
- Runtime checks should repeat the three paths from distinct stack histories, including one where a capture route already exists below root Care.
- Verify one Back per entry restores the exact origin and selected tab without an extra capture screen behind it.
- Include multiple open/Back repetitions and inspect the resulting route history for duplicate capture entries.
- No changes to native Android Back configuration, stack transition settings, or status-bar ownership were made.

**Overall: PASS WITH LIMITATIONS.** All requested source-level paths and repeated-cycle checks pass; Android runtime confirmation remains outstanding.
