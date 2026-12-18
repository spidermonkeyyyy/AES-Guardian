# SANAD Visual & Interaction Quality — Batch E7
# Nurse Incident-Capture Corrections

## Disposition
- **PASS WITH LIMITATIONS** — targeted source corrections and focused regression tests are complete.
- This is a source and component-test batch, not Android runtime acceptance.
- No claim is made for visual geometry on-device, the separate declaration wizard, or physical haptics.

## Repository preservation
- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Initial and final branch: `migration/aes-guardian`
- Initial and final HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial E7 state: 0 staged, 14 modified tracked files, 0 deleted, 4 untracked E3/E4/E5/E6 reports.
- Final state: 0 staged, 16 modified tracked files, 0 deleted, 5 untracked reports including this report.
- E7 modified four tracked files and added this report; no unrelated tracked source was edited.
- The six pre-existing `android/.gradle` generated/cache modifications were preserved byte-for-byte; no Gradle command was run in E7.
- Existing E3, E4, E5 and E6 reports remain present and untouched.
- Existing E4 changes to `App.tsx`, `AppNavigator.tsx`, `AesScreenContainer.tsx`, `SplashScreen.tsx`, their tests, and the capture screen were retained.
- In particular, the pre-existing vertical choice-group correction in `NurseIncidentCaptureScreen.tsx` remains in place.
- Initial worktree verification matched the E6 baseline: branch and HEAD were exact, no staged or deleted files were present, and all reported source/cache/report artifacts remained.
- Final worktree verification includes the four E7 tracked-file changes and the new report; protected E4 files remain modified rather than recreated or reverted.
- No temporary test data, emulator data reset or application configuration change was added to repository state.
- The user’s synthetic E6 runtime evidence and session artifacts remain outside the repository and were not modified.
- No stage, commit, push, fetch, reset, clean, stash, branch switch or discard operation occurred.
- No APK build/install, dependency change, manifest/Gradle configuration change, migration or schema change occurred.

## Files changed
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx` — action controls, keyboard dismissal, draft restoration and autosave/record sequencing.
- `src/components/saved/AesFormControl.tsx` — wrapping label row and shrink behavior for the required/optional marker.
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx` — focused capture, persistence, keyboard, race and failure coverage; prior E4 tests remain.
- `src/components/__tests__/aes-form-control.test.tsx` — long French/Arabic label and required-marker layout coverage.
- `docs/SANAD_VISUAL_INTERACTION_BATCH_E7_CAPTURE_CORRECTIONS.md` — this report.
- `AesOptionCard`, shared screen containers, navigation, clinical data and database code were not changed.

## E6 defect causes and corrections
- **Final action cards — confirmed cause:** the capture screen placed two radio-style option cards in a wrapping horizontal row. At the available width their option-card layout compressed the action labels.
- **Correction:** replaced only these action instances with full-width `AesButton`s, vertically stacked with spacing, existing translations and destinations, stable IDs `incident-save-button` / `incident-care-button`, and explicit accessible labels.
- Save uses the existing green identity; care uses the outline variant. Save loading represents explicit submission, not routine autosave.
- `AesButton` supplies the existing 48 px minimum touch height and full-width behavior without fixed card height.
- The final action callbacks and `NurseIncidentCaptureScreen` navigation names were not changed.
- **Long label collision — confirmed cause:** `AesFormControl` placed label and marker in a non-wrapping row and supplied no label shrink behavior.
- **Correction:** the row now wraps, aligns at its start, and lets label text grow/shrink naturally. Required/optional markers do not shrink; no fixed height or truncation was added.
- Directional row layout and localized text alignment continue to use existing RTL helpers.
- **Keyboard reachability — confirmed code condition:** the screen had a scrolling form and Android `adjustResize`, but no scroll-triggered keyboard dismissal; E6 observed the lower form/actions obstructed while IME was open.
- **Correction:** the existing `ScrollView` now uses `keyboardDismissMode="on-drag"` and dismisses the keyboard on drag. The current safe-area/inset owner and Android resize configuration are unchanged; no second keyboard-avoidance wrapper was added.
- The existing Android manifest remains `adjustResize`; E7 did not add or alter manifest behavior.
- `Keyboard.dismiss()` is invoked only on scroll gesture start, so choice taps and text input behavior remain unchanged.
- Entered text remains in React state while the scroll gesture dismisses the keyboard; no route remount or form reset is introduced.
- Component tests verify the dismissal hook contract and retained circumstances value. Actual viewport resizing, gesture behavior and final-action reachability remain emulator checks.
- **Contradictory post-save error — confirmed source race:** the missing route `firstAidSteps` defaulted to a new array each render, destabilizing the autosave callback/effect. A draft timer could enqueue after explicit recording; the database correctly rejects a recorded-to-draft transition.
- **Correction:** the empty first-aid default is stable; pending autosave timers are cancelled at submission; queued draft writes are blocked while submission is active and permanently after recorded success.
- Persistence remains serialized. A draft operation already in progress completes before the recorded write; tests hold that draft write behind a deterministic promise and verify the final status and feedback.
- The recorded guard is checked both before enqueueing and inside the serialized operation, avoiding a stale timer or a delayed callback after submission success.
- The save queue catches persistence operations through the screen-level error handling instead of adding a database downgrade or status migration.
- Genuine database errors still set the existing visible save error; errors are not disguised as success.
- **Partial draft not restored — confirmed cause:** the capture screen persisted drafts but never queried them on entry; the existing `listNurseIncidents` model already supplies draft fields and status.
- **Correction:** on entry, the latest existing `draft` for the active nurse is loaded into the form and its incident ID is reused on subsequent saves. Date, time, choices, circumstances, source context and serialized first-aid steps remain on the existing record/model.
- Recorded incidents are excluded from restoration; no new record is created merely by opening the form. If draft lookup fails, the error is surfaced and explicit save remains unavailable rather than risking a duplicate.
- A `touched` guard prevents an asynchronous restore from replacing text entered while lookup is in flight.
- Draft restoration was implemented safely with the existing persistence model; no schema or migration work was needed.

## Regression coverage
- Action tests assert translated labels, accessible labels, stable IDs, full-width stacked layout, and Arabic button text.
- Form-control tests assert long French/Arabic label text remains present, marker text remains present, row wrapping is enabled, and RTL direction/alignment is retained.
- Empty-submit tests assert visible date/time/circumstances validation and no success navigation.
- Draft tests save multiple fields, unmount/reopen, verify values and selected options restore, and ensure the same draft is reused.
- Recorded-state tests verify a delayed draft update is ordered before the explicit recorded update, final status remains `recorded`, and no contradictory save error appears.
- Re-entry tests distinguish recorded records from drafts; explicit persistence-failure tests assert visible failure and no success navigation.
- The partial-draft test verifies date, time, all choices, source context and circumstances across an unmount/remount cycle.
- Re-entry tests also verify that recorded incidents are not converted back to draft or duplicated on a fresh capture visit.
- The race test uses deterministic promise gating rather than timer sleeps to prove draft/record ordering.
- The failure test mocks only the database update; it does not alter schema, seed data or application configuration.
- Keyboard tests assert the drag-dismiss hook and circumstances text retention.
- Existing tests for selection mapping, role access, save identity, and navigation remain in the focused suite.
- React Native component tests do not establish rendered pixel geometry or Android IME behavior.
- The tests run without builds, emulator launches, APK installs or emulator setting changes.
- No report or test code changes clinical authority or persistence semantics.

## Validation
- `npm test -- --runInBand --silent src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/components/__tests__/aes-form-control.test.tsx` — **PASS**, 2 suites, 24 tests.
- `npm run typecheck` — **PASS**, `tsc --noEmit`.
- `npx eslint src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx src/components/saved/AesFormControl.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/components/__tests__/aes-form-control.test.tsx` — **PASS**.
- `git diff --check` — **PASS**.
- No test assertions were removed or weakened. One test assertion was corrected to compare against pre-existing recorded rows in the persistent test database.
- No full repository test suite, Android build, install or emulator run was performed.

## Deferred acceptance and limitations
- Reaccept on Android emulator after review: capture both action labels/targets, check spacing and touch area, test French long-label wrapping and Arabic/RTL alignment, open the circumstances keyboard, drag-dismiss and scroll to actions.
- Verify partial draft persistence across visible route exit/re-entry for all fields, and verify recorded submission remains recorded after returning/reopening without duplicate records or stale error feedback.
- Exercise empty submission, valid save and a safely observable genuine failure; verify error and success states remain distinct.
- Confirm actual Android IME resizing and bottom system-inset behavior at the installed runtime size; no emulator configuration was changed.
- Declaration-wizard behavior and haptic acceptance remain separate work; no haptic code or clinical/workflow semantics changed.
- VoiceOver/TalkBack, 200% text scaling, physical-device haptics and unrelated screens were outside this batch.

## Final safeguards
- The existing E4 status-bar and edge-to-edge work was preserved; no competing status-bar owner or inset wrapper was introduced.
- The app entrance/splash experience and separate `DeclarationFormScreen` wizard were not modified.
- Clinical fields, authority boundaries, saved-record identity, recorded status semantics, navigation targets and database schema were preserved.
- E7 is limited to the authorized nurse incident-capture corrections and focused regression coverage.
- Repository state remains suitable for separate review and future emulator reacceptance.
- **PASS WITH LIMITATIONS** — source checks pass; emulator visual/keyboard reacceptance is still required.
