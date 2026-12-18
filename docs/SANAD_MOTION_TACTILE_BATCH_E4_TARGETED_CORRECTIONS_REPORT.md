# SANAD Motion & Tactile Batch E4 — Targeted Corrections

## Scope and preservation

- Implemented only the capture choice layout and status-bar ownership corrections diagnosed in E3.
- Baseline branch: `migration/aes-guardian`; HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`.
- Initial worktree: 0 staged, 0 modified/deleted tracked files, 1 pre-existing untracked file (`docs/SANAD_MOTION_TACTILE_BATCH_E3_ROOT_CAUSE_REPORT.md`).
- Initial tracked changes: none; there were no staged or unstaged patches to reconcile in the target files.
- Initial untracked file contents were left untouched; no generated artifacts were deleted or overwritten.
- No target files had pre-existing edits; no preservation conflict was found.
- SHA-256 values below are worktree hashes captured at baseline and after changes. `AesOptionCard.tsx` remained byte-identical.
- Baseline hashes for the two newly inspected test/navigation files were reconstructed from their unchanged clean `HEAD` content with the recorded Windows checkout newline conversion.

| File | Initial SHA-256 | Final SHA-256 |
|---|---|---|
| `App.tsx` | `EB9DF8162CE8F1446C67C855DF6E2CA550F4063BAAA7A7A51DDDB781709E8593` | `B0359E84CD281576B8034AE53702E95E7289E765CDC390DA8A1BA064FFFB723F` |
| `App.test.tsx` | `D8BC76B58020FA3974AF2D655A069551BE0732B8F2DF3B62389ED48F57A4494B` | `045DA2E52327EB6B5428CADCA40F90B3C8934C9063A3824C30076552AFAB233D` |
| `src/navigation/AppNavigator.tsx` | `521FF3191048E7967735C2F4C6474D947175E95CFB9314348D1314685D976EF0` | `0F00ED851F8FC7C25B687E1D4054EDF58A2AB67BE1BD9298AB292600B980EF90` |
| `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx` | `D0FCA4BA0072B58B3315BD1291B9071BC5201DF4BCBC4101BD9A1583DC87862F` | `13DCAB93EEA5C778914B32E58FAF640EF854CDE5D1489ACE80241AB56CC3346B` |
| `src/features/aes-guardian/screens/SplashScreen.tsx` | `7FC302F8159690952E81EEA9BA62385C78F84EAAE84C62DC4D1A05933B24601A` | `FB7907E020271159CE1EFA90172D820F71385BDCE1F6C531DDD63B7612DEF3DA` |
| `src/features/aes-guardian/components/AesScreenContainer.tsx` | `617CF7B149C7AA3114A85913861E91F7D84B796578D102916DB406E4E2AEFD7B` | `814951F613995F7B0A6B6FD6EECA41198F846769373CD6F08B44363B2A1B571A` |
| `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx` | `4D51F03736372094EBBE670FE193F0D6210B88770C92A9C1BDB54F0E75DBB4F7` | `F788C24C16B6C8DC13174730A76D81BFE9066E927090879CCC3208DADEFE0831` |
| `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx` | `FF098C1309E1166B13F972DB75C79C67712884581AD396C2EF9A2EBBDB5F9FC0` | `C2C4A3E003B0D699217485D367C01099AAB4F37F05B326D869BA19DD5FE05FD0` |
| `src/features/aes-guardian/components/AesOptionCard.tsx` | `DA33573CD90129F4F05DFD56A77CBC4386E40FB55EE0B268B6C486F1B94C3C9D` | `DA33573CD90129F4F05DFD56A77CBC4386E40FB55EE0B268B6C486F1B94C3C9D` |

## P0 — Capture layout

- `NurseIncidentCaptureScreen` now renders each choice group as a vertical column with stretched cross-axis alignment; each option occupies its own full-width row without fixed height.
- Applied consistently to exposure type, anatomical location, device/mechanism, nursing activity, and source-context choices.
- The previous horizontal `flexWrap` row has been removed from choice groups; the normal column layout now stretches cards across the available form width.
- `AesFormControl` labels remain before their option group in normal flow; no negative margins, absolute positioning, or fixed heights were introduced.
- The screen continues to pass the same translated title, value mapping, selected state, press callback, and existing card test IDs. `AesOptionCard` and other consumers were not changed.
- Radio/card presentation remains shared-component styling. RTL direction and text alignment remain owned by `AesOptionCard`; action-row direction is unchanged.
- Added stable group test IDs ending in `-options` to assert vertical/stretch layout without changing option IDs.
- The localization test covers all 24 configured choice labels in each locale (72 rendered label assertions total).
- Tests check exact nonempty translated text inside each corresponding card, accessible names, original option IDs, and enabled state.
- Arabic regression checks the card's RTL internal row direction and right-aligned option text; French and English exercise their LTR translations.
- Existing selected/unselected assertions cover toggled choice state, and the same test completes persistence verification for exposure, location, mechanism, and activity.
- Existing selection/persistence coverage now also checks selected and unselected accessibility state; it still verifies the persisted choice fields and recorded status.
- The shared `AesOptionCard` sizing contract is unchanged, so declaration and coordination consumers retain their prior layout behavior.
- React Native component tests do not prove measured Android card bounds. Label clipping, overlap, wrapping under system font scaling, and actual touch geometry require emulator visual acceptance.

## P1 — Status-bar ownership

- Moved the sole `barStyle` owner to `AppStatusBar` inside `NavigationContainer`, where active route state and theme are both available.
- The status-bar controller observes the active stack route, so the style changes when a route is pushed or popped rather than depending on a screen that remains mounted below it.
- The splash retains its dark canvas and receives light icons only while `aesSplash` is the active route. All other routes use `isDark` to choose light or dark icons and the active theme canvas for the status-bar background.
- The controller defaults its initial, not-yet-resolved route to the splash appearance, avoiding a first-frame dark-icon flash against the splash canvas.
- Removed the hard-coded `StatusBar` from `SplashScreen`, eliminating its retained stacked-route override.
- Removed the competing `StatusBar` and obsolete `statusBarStyle` override API from `AesScreenContainer`; the declaration form now inherits the single route-aware owner.
- Removed the previous status-bar instance from `App.tsx`; safe-area handling, navigation, screen backgrounds, and Android native configuration were not changed.
- Status-bar brightness remains a separate setting from background color/transparency and insets; no native XML override was introduced.
- Root App tests exercise both system color schemes at the splash and theme-dependent brightness on regular screens.
- The route test traverses splash → Access → workspace → incident capture → declaration form and Back through the retained splash route.
- It asserts exactly one mounted `StatusBar` at each step, including when returning from the form and workspace.
- Declaration workflow coverage verifies its themed screen surface while it no longer mounts a competing status bar.
- No brightness prop is set on the shared option card; the status-bar policy is independent of form choice layout.
- Root ownership limits stale overrides, but cannot establish native Android appearance without runtime verification.

## Files changed

- `App.tsx`, `src/navigation/AppNavigator.tsx`: central route-aware bar owner.
- `src/features/aes-guardian/screens/SplashScreen.tsx`: remove stale hard-coded owner.
- `src/features/aes-guardian/components/AesScreenContainer.tsx`: remove competing icon-style owner.
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`: vertical full-width option groups.
- `App.test.tsx`, `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`, `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`: focused regression assertions.
- No shared option-card source changes and no workflow, clinical-content, persistence, dependency, manifest, Gradle, or migration changes.

## Validation

- **Tests passed:** `npm test -- --runInBand --silent App.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/features/aes-guardian/__tests__/declaration-workflow.test.tsx src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx src/features/aes-guardian/__tests__/theme-aware-components.test.tsx src/navigation/__tests__/AppNavigator.academy-security.test.tsx` — 6 suites, 136 tests passed.
- **Typecheck passed:** `npm run typecheck` — exit 0.
- **Lint passed with warnings:** `npx eslint App.tsx App.test.tsx src\navigation\AppNavigator.tsx src\features\aes-guardian\screens\NurseIncidentCaptureScreen.tsx src\features\aes-guardian\screens\SplashScreen.tsx src\features\aes-guardian\components\AesScreenContainer.tsx src\features\aes-guardian\__tests__\nurse-phase2.test.tsx src\features\aes-guardian\__tests__\declaration-workflow.test.tsx` — exit 0, 0 errors, 6 warnings in existing unrelated lines of `declaration-workflow.test.tsx`.
- **Whitespace check passed:** `git diff --check` — exit 0.
- **Initial targeted check iterations:** newly added assertions/setup needed corrections for initial route state, mocked tab screen, a hoisted mock-factory reference, and the default-selected source option. All issues were corrected; the focused final run passed.
- The App test uses a mock tab navigator because the existing App harness does not configure its real tab routes; route-aware status-bar behavior is asserted at the app navigation boundary.
- The declaration workflow suite independently checks that its screen does not restore a competing status-bar owner.
- The nurse suite verifies translated labels and selection/persistence behavior rather than claiming native pixel geometry.
- **Checks not run:** full repository test suite and full-repository lint were outside the focused validation scope.
- **Not run:** Android build/assemble, APK install, emulator launch or configuration changes, physical-device testing, full E2 acceptance, and the valid declaration-draft save acceptance path.
- **Deferred runtime acceptance:** visually verify all capture sections and labels do not clip or overlap at E2 and narrow widths, with enlarged font scale, FR/EN/AR, both themes, selection, scrolling, IME, and reachable actions. Verify status-bar icon contrast/background on Android API 35+ across splash, Access, workspace, capture, declaration, Back navigation, and gesture/three-button navigation.
- Capture acceptance should also confirm every option remains independently tappable and the selected radio/card styling is visible after scrolling.
- Status-bar acceptance should verify icon brightness after both forward and Back transitions in light and dark themes, including when the splash remains mounted below another route.
- These visual and system-bar acceptance checks are intentionally deferred because this task prohibited builds, installs, and emulator operations.
- No emulator layout coordinates, native status-bar rendering, or physical haptic response are claimed from these component tests.

## Final preservation and disposition

- Final branch and HEAD remain `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`.
- Final worktree: 0 staged, 8 modified tracked files listed above, 0 deletions, and 2 untracked reports (the pre-existing E3 report and this E4 report).
- Final modified tracked paths are exactly the eight files listed under “Files changed”; no additional tracked path changed during validation.
- No pre-existing untracked or generated artifacts were edited or removed. No build, install, emulator change, staging, commit, push, fetch, reset, clean, stash, or branch switch occurred.
- Emulator visual reacceptance and physical-device haptic acceptance remain outstanding; Motion & Tactile is not declared accepted or closed.

**Disposition: IMPLEMENTATION COMPLETE WITH LIMITATIONS**
