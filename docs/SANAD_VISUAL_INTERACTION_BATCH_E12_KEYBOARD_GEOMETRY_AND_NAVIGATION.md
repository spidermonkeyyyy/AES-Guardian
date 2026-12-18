# SANAD Visual & Interaction Quality — Batch E12
# Keyboard Geometry and Root Care Back-Stack Continuity

## Disposition
- **PASS WITH LIMITATIONS** — measured evidence establishes the keyboard viewport failure and a targeted inset-based correction is implemented with focused regression coverage.
- Root Care Back behavior is confirmed as existing route-reuse behavior, but the desired UX contract is unresolved; navigation was intentionally not changed.
- Neither runtime issue is closed by this source-only batch. Authorized E13 Android reacceptance is required.

## Preservation
- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35` (unchanged)
- Initial worktree: 18 modified tracked files; 10 untracked reports; 0 staged; 0 deleted.
- Final worktree: 18 modified tracked files; 11 untracked reports; 0 staged; 0 deleted.
- E12 added this report. Its only source/test edits are the capture-screen implementation and focused test listed below.
- Existing six `android/.gradle` changes and `android/.gradle/file-system.probe` remain untouched.
- Existing E3–E11 reports and the E11 test draft/app data remain preserved.
- No stage, commit, push, fetch, reset, clean, stash, branch switch, data clear, database reset, build, or install occurred.

## Evidence and keyboard geometry
- E11's preserved screenshots and hierarchies show the focused circumstances input behind the IME in both independent cycles; text entry and drag-to-dismiss worked, and both markers remained after dismissal.
- Evidence is under `C:\Users\User\.copilot\session-state\9835575b-bb68-4e36-86bf-b18dfd396fd7\files\E11`; E11 report: `docs/SANAD_VISUAL_INTERACTION_BATCH_E11_ANDROID_REACCEPTANCE.md`.
- The installed E11 emulator was `l3andalib`, Android 16/API 36, 1220×2712 physical pixels at 480 dpi (3 physical pixels per DIP), with gesture navigation.
- The window frame remained `[0,0][1220,2712]` with the IME open; `EDGE_TO_EDGE_ENFORCED` was active. Manifest `adjustResize` did not yield an IME-shortened React Native viewport on this runtime.
- The SafeAreaView-owned ScrollView bounds remained `[0,72][1220,2640]` physical px: y=24 DIP, height=856 DIP, bottom=880 DIP.
- The IME touchable region began at physical y=1704: 568 DIP from the window top. Its visible height was 1008 physical px (336 DIP).
- Thus the measured ScrollView-bottom/IME overlap was `880 - 568 = 312 DIP` (936 physical px).
- E11's focused field bottom was recorded at physical y=2046 (682 DIP), 114 DIP / 342 physical px below the IME top. The hierarchy marks the field focused while the screenshot shows it obscured.
- The existing focus handler called `scrollToEnd`, but the viewport remained full-height and the available content/action end was still under the IME. Scrolling to that unchanged end cannot reveal the field.
- E11 evidence does not expose a trustworthy numeric ScrollView content height, exact scroll offset, or maximum scroll range. Those values are not invented here. The decisive measured defect is that the bottom of the scroll viewport itself overlaps the IME by 312 DIP.
- Competing explanations such as a late scroll event or nested-scroll ownership are not needed to explain the measured failure; the viewport/inset mismatch is confirmed.
- Window frame and viewport are distinguished here: the window stayed full-height, while the SafeAreaView inset the ScrollView's top by 24 DIP and bottom by 24 DIP.
- At E11's density, the keyboard overlap corresponds to 936 physical pixels. The focused input's 342-pixel overlap with the IME is independently consistent with the hierarchy bounds.
- The displayed input bounds vary slightly between cycles as text is added; both screenshots still place the focused control behind the IME.
- Existing screenshots show keyboard dismissal restores room for the final actions, so the defect is specifically the active-IME scroll range, not a permanently clipped form.
- The field is a multiline `AppTextInput` inside the same capture ScrollView controlled by `captureScrollRef`; it is not inside a nested scroll container.
- E11's screen used the pre-E12 installed build. Live E11 measurements therefore establish the old behavior only, not the correction's behavior.

## Keyboard correction
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx` now measures the existing scroll node with `UIManager.measureInWindow` when circumstances is focused and IME geometry is known.
- It computes the actual overlap from measured viewport bottom minus keyboard `screenY`; it adds that overlap to the existing 36-DIP bottom content padding, not a hard-coded IME offset.
- Scroll range is recalculated after content-size/layout changes while circumstances remains focused, then scrolled after the expanded content has laid out.
- Keyboard hide and field blur reset the temporary padding. Other fields do not trigger this behavior; existing focus guard, drag-to-dismiss, autosaved value and base safe-area ownership remain.
- No keyboard container, native/window configuration, dependency, or competing inset owner was introduced.
- The additional padding is content-only; it does not change the outer screen bounds, status bar, navigation bar, or SafeAreaView ownership.
- When circumstances loses focus or the keyboard hides, the temporary inset returns to zero and the original bottom padding remains 36 DIP.
- A delayed measurement callback checks that circumstances is still focused before changing state, preventing an old keyboard event from adding range after focus has moved.
- The intended failure boundary is explicit: if no scrollable native node is available, the existing scroll-to-end behavior remains the fallback; normal Android must exercise the measured-node path.
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx` adds a focused DIP-based geometry test: viewport y=24/height=856, IME top=568, overlap=312 and resulting bottom padding=348 DIP; it also checks post-content-layout scrolling and reset to 36 DIP on hide.
- This test validates the calculation and event sequencing only; it does not simulate Android IME geometry or establish runtime closure.
- The existing focus guard ensures focus on date, time, or other controls does not activate this circumstances-specific inset path.
- The same scroll view retains `keyboardDismissMode="on-drag"` and `onScrollBeginDrag` dismissal; neither behavior was replaced.
- E11 demonstrated marker retention after keyboard dismissal, but post-correction Android retention still needs runtime confirmation.

## Root Care Back-stack trace
- `src/navigation/AppNavigator.tsx` registers root `personalCare` and `incidentCapture` screens in the same stack; workspace `care` is nested in `aesGuardianWorkspace`.
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx` dispatches `CommonActions.navigate('incidentCapture')` from the Care CTA.
- E11 observed the sequence Report → capture → root `personalCare` → Care CTA → capture → Back → Report.
- The first capture route remained earlier in the stack. React Navigation's stack router handles `NAVIGATE` to an existing route by focusing/reusing it and removing routes above it; root Care is therefore removed rather than retained underneath.
- This confirms route reuse as the mechanism, not a wrong route registration or broken CTA.
- Workspace Care-tab → capture → Back → workspace Care passed in E11 when the capture route was not already in that stack position.
- Root Care's initiating-screen restoration is a reasonable expectation, but the intended contract under existing-route reuse is not established by code or task evidence. Changing global route semantics could alter the report landing card behavior.
- No navigation source or test was changed. Decide whether root Care must always be restored, or whether existing capture reuse is intended, before a narrowly scoped navigation change; then add tests for both root and workspace paths.
- A follow-up test should construct a stack with an existing capture route before root Care, tap Care's CTA, and assert the chosen Back destination and route count.
- A second test should mount workspace Care without a prior capture route and assert Back returns to that tab, protecting the passing behavior.
- A report-card entry test should remain in scope for any eventual navigation fix because that entry also targets the shared `incidentCapture` route.

## Validation and limitations
- Focused Jest: `npm test -- --runInBand src/features/aes-guardian/__tests__/nurse-phase2.test.tsx` — **PASS**, 1 suite / 19 tests.
- TypeScript: `npm run typecheck` — **PASS**.
- Targeted ESLint on `NurseIncidentCaptureScreen.tsx` and `nurse-phase2.test.tsx` — **PASS**.
- `git diff --check` — **PASS**.
- No Android build, APK install, or runtime acceptance was performed. No claim is made that the updated code fixes E11 on-device.
- The test suite emitted React Native Animated `act(...)` console warnings; they did not fail the suite and are not addressed by this batch.
- Numeric content height/scroll offset/max range and post-correction Android IME behavior remain unverified.
- Do not infer native resize success from `adjustResize` in the manifest alone; E11's actual full-height window measurement contradicted that assumption.
- Do not interpret the source test's 407-DIP screen width as an emulator configuration change; it is the 1220-pixel E11 width converted at 480 dpi.

## Recommended next action
- Obtain explicit product/navigation direction on root Care Back behavior before editing that flow.
- After that decision, run focused navigation tests for root Care and workspace Care-tab history, preserving report-card capture behavior.
- With separate E13 build/install authorization, repeat both keyboard cycles on `l3andalib`; capture focused input/caret visibility above the IME, text retention after drag dismissal, and final-action reachability. Verify Care Back outcomes against the agreed contract.
- Capture both keyboard-open screenshots and UI hierarchies after waiting for layout to settle; record actual field and IME edges in the same coordinate system.
- Confirm each marker remains after drag dismissal and that save/care actions are reachable without submitting an incident.
- Exercise both Care entry points once each, use Back, and inspect route continuity without creating records or drafts.

**Capture-form diagnosis: CONFIRMED** — measured edge-to-edge viewport/IME overlap prevented `scrollToEnd` from exposing circumstances; a measured dynamic scroll-range correction is implemented but awaits runtime acceptance.

**Root Care navigation diagnosis: PARTIALLY CONFIRMED** — route reuse explains the observed Back destination; desired root Care restoration remains a product/navigation contract question.

**Repository preservation: CONFIRMED** — branch and HEAD unchanged; pre-existing dirty files, generated Gradle changes, reports and E11 app data preserved.
