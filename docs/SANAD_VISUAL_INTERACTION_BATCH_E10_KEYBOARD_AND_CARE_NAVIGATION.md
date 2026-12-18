# SANAD Visual & Interaction Quality — Batch E10
# Keyboard Reachability and Care Navigation Corrections

## Disposition
- **PASS WITH LIMITATIONS** — both reported root causes were traced and narrowly corrected, with focused regression coverage.
- These are source/test results only. Neither Android runtime defect is considered closed; Batch E11 Android reacceptance is required.

## Repository preservation
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial worktree: 16 modified tracked files; 0 staged; 0 deleted; 8 untracked reports.
- Final worktree: 17 modified tracked files; 0 staged; 0 deleted; 9 untracked reports (the prior 8 reports plus this E10 report).
- The one additional modified tracked file is `src/features/aes-guardian/screens/PersonalCareScreen.tsx`.
- All six existing `android/.gradle` modifications remain intact:
  `8.11.1/checksums/checksums.lock`,
  `8.11.1/executionHistory/executionHistory.bin`,
  `8.11.1/executionHistory/executionHistory.lock`,
  `8.11.1/fileHashes/fileHashes.bin`,
  `8.11.1/fileHashes/fileHashes.lock`,
  `buildOutputCleanup/buildOutputCleanup.lock`.
- E3–E9 reports and all other initial dirty changes were preserved. No branch, HEAD, staged or deleted-file changes occurred.
- No stage, commit, push, fetch, reset, clean, stash or branch-switch operation occurred.

## Defect A — circumstances obscured by keyboard
**Root cause confirmed**
- `NurseIncidentCaptureScreen` already owns a full-screen `ScrollView` within a safe-area view and supports drag-to-dismiss (`NurseIncidentCaptureScreen.tsx`, prior lines 353–362).
- Android already declares `android:windowSoftInputMode="adjustResize"` (`android/app/src/main/AndroidManifest.xml:19`); the E9 report and screenshot show the keyboard opens but leaves the focused circumstances field outside the visible viewport.
- The circumstances `AppTextInput` had no focus-driven scroll request. Resize configuration and `keyboardDismissMode="on-drag"` alone therefore did not bring the final form field into view.
- No competing `KeyboardAvoidingView`, fixed bottom action overlay, or second inset owner was found on this screen.

**Correction**
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`
- Added a ref to the existing `ScrollView`. Circumstances focus scrolls to the end; a `keyboardDidShow` listener repeats the scroll after Android has resized/shown the keyboard, but only while circumstances remains focused.
- Blur clears the focused-field guard. Existing `adjustResize`, safe-area edges, `keyboardShouldPersistTaps="handled"`, drag-to-dismiss behavior, form content and action layout are retained.
- No new keyboard container, inset owner, dependency or screen-wide redesign was added.

## Defect B — Care CTA does not navigate
**Root cause confirmed**
- The Care CTA is rendered by `PersonalCareScreen` as both a root stack route (`personalCare`) and a nested tab screen (`care`).
- The component always called `navigation.getParent<RootNavigation>()` and used optional chaining for `navigate`. In the root `personalCare` route, `useNavigation()` is already the root stack navigation and has no parent; the optional call silently did nothing.
- The intended destination is the existing root stack route `incidentCapture`, registered in `AppNavigator.tsx:232–234`; no route-name mismatch or disabled state caused the no-op.

**Correction**
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`
- Replaced the assumed-parent navigation call with `navigation.dispatch(CommonActions.navigate('incidentCapture'))`.
- The existing navigation action is handled directly when Care is mounted on the root stack and bubbles from the tab navigator when Care is mounted in the workspace. It uses the registered capture route and adds no parallel screen or navigation architecture.

## Regression coverage
- Updated `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`.
- Keyboard assertions verify focus requests scroll-to-end, keyboard taps remain handled, drag dismissal remains enabled, and typed circumstances text is retained.
- Care assertions verify the normal CTA is enabled and dispatches exactly one `CommonActions.navigate('incidentCapture')` action.
- Tests do not simulate Android IME geometry and are not runtime acceptance.

## Synthetic metadata investigation
- E9’s `is_synthetic = 0` is consistent with the normal nurse capture write path, not evidence that the submitted string was parsed incorrectly.
- Migration 12 adds `nurse_incidents.is_synthetic` with `NOT NULL DEFAULT 0` (`AesGuardianDatabase.ts:532–533`).
- `createNurseIncident` omits this field from its insert (`AesGuardianDatabase.ts:977–1020`); the typed draft contract contains no synthetic-provenance input.
- The migration test explicitly expects a normally created nurse incident to retain `is_synthetic: 0` (`migration12-care-plans.test.ts:40–60`).
- Demo seed data is explicitly tagged `1` and uses a stable `demo:phase3:synthetic-care` idempotency key (`AesGuardianDatabase.ts:5511–5528`).
- Conclusion: the flag marks records explicitly authored as seeded synthetic fixtures; it does not infer provenance from synthetic-looking circumstances text. No schema, record, migration, or data-semantics change was made.
- If all nurse-entered records in a demo session should carry synthetic provenance, define that contract at the authenticated demo-session/write boundary in a separately authorized batch; do not infer it from user-entered text.

## Validation
- `npm test -- --runInBand src/features/aes-guardian/__tests__/nurse-phase2.test.tsx` — **PASS**, 1 suite / 18 tests.
- Jest reports non-failing React `act(...)` warnings from asynchronous `PersonalCareScreen` load-state updates; they do not fail this suite.
- `npm run typecheck` — **PASS**, `tsc --noEmit` exit 0.
- Targeted ESLint on the two screens and the nurse phase 2 test — **PASS**, exit 0.
- `git diff --check` — **PASS**, exit 0.

## Evidence notes and E11 acceptance
- E9 screenshot `E9-keyboard-cycle-2-open.png` shows the focused circumstances content behind the visible keyboard.
- The corresponding hierarchy exposed the focused text input at screen coordinates under the IME.
- After drag dismissal, `E9-keyboard-cycle-2-dismiss.png` showed the field and bottom actions.
- This supports missing focus/scroll-to-view behavior rather than a missing Android `adjustResize` declaration.
- The second scroll request matters because the initial focus event may precede the final resized viewport.
- The focus guard avoids moving the form to the end when the keyboard opens for an unrelated field.
- The same scroll view remains responsible for regular form scrolling and for reaching the bottom action group.
- E9 reported two enabled-button taps on Care that remained on the same screen.
- Care is also reachable from the workspace tab navigator, so the component cannot assume one fixed mounting depth.
- Dispatching the standard navigate action works from the screen's current navigator and avoids a silent `undefined` parent.
- The destination remains the established `NurseIncidentCaptureScreen`; no duplicate route was registered.
- The keyboard assertions exercise the circumstances focus handler against the existing scroll view instance.
- Text is changed through the field's normal `onChangeText` path before the dismissal-retention assertion.
- The Care test waits for its ordinary async data load, then presses the visible `care-record-new-incident` test target once.
- No string matching or implicit transformation was added to the capture write path.
- No existing E9 record was changed to set the synthetic flag.
- No full repository lint or test suite was run; selectors stayed focused on the changed behavior.
- No Android build task was run.
- E11 should confirm the focused field and active caret remain above the keyboard after the post-resize scroll.
- E11 should repeat focus, typing, scroll, and dismissal with the keyboard opened from circumstances twice.
- E11 should verify the save and care actions remain reachable above the bottom system inset after dismissal.
- E11 should test Care from both a root Care route and the primary workspace Care tab.
- E11 should verify each CTA lands on the same registered capture workflow without unintended duplicate navigation history.
- Physical haptics, the separate declaration wizard, and synthetic-flag data-contract changes remain out of scope.

## Limits and next step
- No Gradle build, APK install, emulator interaction, or Android runtime acceptance was performed or authorized.
- Source tests establish the focus scroll request and route action, not actual keyboard visibility, viewport resizing, or navigation on device.
- Batch E11 should reaccept circumstances visibility while typing with the keyboard open, editable retained text after drag dismissal, final-action reachability, and Care-to-capture navigation from both the root Care route and workspace Care tab.
- Do not claim either E9 runtime defect closed until those Android checks pass.
- No app data, database rows, migrations, emulator configuration, or unrelated screens were changed.
