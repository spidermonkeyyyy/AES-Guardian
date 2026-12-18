# SANAD Visual & Interaction Quality — Batch E8R
# Authorized E7 Build, Install and Android Reacceptance

## Disposition
- **FAIL** — the fresh E7 APK was built and installed, core visible action layout passed, partial-draft values restored, but complete valid recording and recorded-state reacceptance could not be completed safely.
- Emulator testing was interrupted by navigation and scroll state loss after the reopened draft, not by a repository or emulator configuration change.
- No source code, tests, database rows or app data were modified.

## Initial and final repository state
- Initial branch: `migration/aes-guardian`
- Initial HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial status: 0 staged; 16 modified tracked files; 0 deleted; 5 untracked reports.
- Final status remained 0 staged and had the same protected modifications plus this report.
- E3–E7 reports remained present and preserved.
- E7 target diffs remained intact in `NurseIncidentCaptureScreen.tsx`, `AesFormControl.tsx`, and both focused test files.
- All six previously disclosed `android/.gradle` modifications remained preserved.
- No staged, committed, pushed, fetched, reset, cleaned, stashed or switched branch operation occurred.
- No source/test/database/schema/manifest/dependency edit occurred.
- App data and database were not cleared or manually changed.

## Emulator and installed package
- AVD: `l3andalib`
- Serial: `emulator-5554`
- Android 16; API 36; model `sdk_gphone16k_x86_64`
- Resolution: 1220 × 2712; density: 480 dpi
- Font scale: 1.0; navigation mode 2 (gesture)
- APK: `android\app\build\outputs\apk\debug\app-debug.apk`
- Package/version: `com.sanad` / `0.1.0`, version code `1`
- APK size: 156,537,479 bytes
- Build task: `.\android\gradlew.bat -p .\android :app:assembleDebug`
- Build result: **BUILD SUCCESSFUL**, 256 actionable tasks, exit 0
- Fresh APK SHA-256: `2B5266A43225AA33F2A48FF59B378B3CB2D35D1E42334314A69BF9B4112A0DDF`
- E6 APK SHA-256: `873B8D121E15062DBE60A6CB53D4E33384CD2F83002562710DAB2185E609E012`
- Installed package update time: 2026-12-02 14:42:02
- Installation: `adb install -r` succeeded without uninstall or data clearing
- Pulled installed base APK hash matched the fresh APK exactly.
- First install time remained 2026-11-27 20:15:47, confirming replacement preserved app data.

## Visible workflow
- French `Splash → Access → demo account picker → NURSE-001`.
- Entered nurse home; reached visible Report tab.
- Reached first-aid guidance and used visible `Enregistrer l’incident`.
- Android UI hierarchy confirmed the route ID `urgent-first-aid-record`.
- Final capture route was `NurseIncidentCaptureScreen`.
- Synthetic data used names or labels only; no real patient identifiers.

## Action controls — PASS
- Both final controls were full-width and vertically stacked.
- `incident-save-button` bounds: `[60,2214][1160,2358]`.
- `incident-care-button` bounds: `[60,2388][1160,2532]`.
- Save text rendered as “Enregistrer l’incident”.
- Care text rendered as “Ma prise en charge”.
- Both labels were complete, readable and not overlapped or clipped.
- Tappable button bounds were visible and comfortably sized.
- Evidence: `E8R-capture-bottom.png`, `E8R-capture-final-actions.png`, `E8R-valid-bottom.xml`.

## Required French labels — PASS
- The anatomical-location label wrapped naturally onto two lines.
- “* Obligatoire” remained visible and associated without collision.
- Evidence: `E8R-capture-initial.png`, `E8R-capture-top-empty.png`.
- Arabic/RTL rendering was **NOT TESTED** because locale switching could not be completed safely.

## Keyboard and scrolling — PARTIAL
- Circumstances remained visible and editable in the lower form.
- Dismissible keyboard behavior was observed while entering the synthetic circumstances text.
- Entered circumstances text remained visible after keyboard dismissal.
- Evidence: `E8R-partial-draft-identifiable.png`.
- Drag-to-dismiss and IME repeat dismissal were not fully exercised due to navigation interruptions.
- Actual repeated keyboard-open/resize/reachability acceptance remains required.

## Empty submission — PASS
- Empty save showed date and time validation messages.
- Circumstances showed visible “Obligatoire”.
- No success confirmation appeared.
- Evidence: `E8R-empty-submit.png`, `E8R-capture-top-empty.png`.

## Partial draft restoration — PASS WITH LIMITATIONS
- The partial draft saved and displayed “Brouillon enregistré localement.”
- Synthetic circumstances text was visibly saved and restored.
- Reopening restored date `2026-12-02` and time `10:30`.
- Reopening restored `Contexte général uniquement`.
- Reopening also restored the exact circumstances string `E8R-SYNTH-PARTIAL-2026-12-02-10:30`.
- Source context and circumstances were verified in `E8R-reopened-draft-bottom.png`.
- Exposure choice could not be conclusively accepted in this run; the reopened form showed percutaneous after earlier selection attempts.
- Location, mechanism and activity restoration were not conclusively verified.
- A second leave/reopen cycle was not completed.
- Therefore draft restoration passed for confirmed text/context fields but remains incomplete overall.

## Recorded-state integrity — NOT TESTED
- No valid synthetic event was submitted.
- No success confirmation or care-list record was verified.
- Recorded ID/status, duplicate behavior and stale save-error behavior were not runtime-tested.
- Component-level race tests remain separate evidence and do not establish Android persistence behavior.

## Valid submission — NOT TESTED
- The run reached a bottom action area but did not isolate and verify location/mechanism/activity choices through a complete valid submission.
- No recorded event was created by this batch.
- No failure was injected or artificially simulated.

## Status-bar regression — PARTIAL
- Access and workspace screenshots showed dark status icons on dark/light appropriate backgrounds.
- The capture and care screenshots showed no obvious competing status-bar override.
- No route-transition flicker was observed, but not every transition was exercised.
- Status-bar acceptance remains limited, not a full PASS.

## Interruption and emulator behavior
- The app process remained healthy and the emulator stayed running.
- Navigation and scroll state were lost after back/reopen steps; the run unexpectedly returned to the Report/first-aid area.
- Approximate taps were replaced by UI-hierarchy bounds where available.
- These interruptions prevented reliable choice selection and submission.
- They are reported separately from app defects; no source or AVD change was made.

## Evidence files
- `E8R-launch.png`, `E8R-launch-resolved.png`
- `E8R-access.png`, `E8R-demo-picker-exact.png`
- `E8R-nurse-home.png`, `E8R-report-tab.png`
- `E8R-capture-initial.png`, `E8R-capture-bottom.png`
- `E8R-capture-final-actions.png`, `E8R-empty-submit.png`
- `E8R-partial-date-time.png`, `E8R-partial-draft-identifiable.png`
- `E8R-reopened-draft-top.png`, `E8R-reopened-draft-bottom.png`
- `E8R-valid-location-choice.png`, `E8R-valid-bottom.xml`

## Remaining requirements
- Re-run Arabic/RTL, keyboard-open/reopen/dismiss and bottom-inset checks.
- Complete one valid recorded submission with deterministic exact choices.
- Verify exactly one event in “Ma prise en charge”.
- Verify no contradictory save error, duplicate or recorded-to-draft restoration.
- Exercise location, mechanism and activity draft restoration and repeat leave/reopen.
- Recheck status-bar transitions across Access, home, capture and care.
- Physical haptic and separate declaration-wizard acceptance remain outstanding.

## Preservation confirmation
- Fresh build/install used no clean, uninstall, data clear or database reset.
- Build-generated Gradle/cache changes remain disclosed and preserved.
- The emulator remains running on `l3andalib`.
- No source edits or destructive Git operations occurred.
