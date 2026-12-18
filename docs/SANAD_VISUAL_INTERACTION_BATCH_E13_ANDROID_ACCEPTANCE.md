# SANAD Visual & Interaction Quality — Batch E13
# Android Acceptance of Measured Keyboard Correction

## Disposition
- **PASS WITH LIMITATIONS** — both independent keyboard cycles show the focused circumstances input, text and active caret above the IME; text persisted after drag dismissal and final actions remained reachable.
- Workspace Care navigation passed. Root Care reached the same capture screen; Back returned to Report, consistent with route reuse.
- Root Care Back behavior remains an open navigation-contract decision; no navigation semantics were changed.

## Repository preservation
- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35` (unchanged)
- Initial status before build: 18 modified tracked files; 11 untracked files; 0 staged; 0 deleted.
- Final status after this report: 18 modified tracked files; 12 untracked files; 0 staged; 0 deleted.
- The only new repository file is this report; no source, test, navigation, manifest, database, migration or dependency files were edited in E13.
- Existing six `android/.gradle` modifications, `android/.gradle/file-system.probe`, and E3–E12 reports remain present.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No app data was cleared, app uninstalled, database reset, AVD reconfigured, or existing synthetic data deleted.

## Build and installation
- Authorized command: `.\android\gradlew.bat -p .\android :app:assembleDebug`
- Result: **BUILD SUCCESSFUL**, exit code 0; 256 actionable tasks, 38 executed and 218 up-to-date.
- APK: `android\app\build\outputs\apk\debug\app-debug.apk`
- Size: 156,537,479 bytes.
- SHA-256: `8EAB0A670AFAEF76A7564DC3F9B1B4F82E5C86BFE27E9013D81CABCE376F2A89`
- `adb install -r` over the existing installation: **Success**; no uninstall or data clear.
- Installed package: `com.sanad`, version name `0.1.0`, version code `1`, target SDK 35.
- Installed `base.apk` SHA-256 was pulled and matched the newly built APK exactly.
- First install time remained `2026-11-27 20:15:47`; replacement install time: `2026-12-02 21:30:26`.

## Emulator and evidence
- AVD: `l3andalib`; serial: `emulator-5554`; remained running.
- Android 16 / API 36; physical resolution 1220×2712; density 480 dpi (3 px/DIP); gesture-navigation mode 2.
- The app opened in French. Visible path: welcome → Access → demo mode → preselected `NURSE-001` nurse workspace → Report tab → `Enregistrer un événement`.
- All interaction after launch used visible app controls, system Back, and form drag gestures.
- Screenshots and UI hierarchies are preserved outside the repository at:
  `C:\Users\User\.copilot\session-state\9835575b-bb68-4e36-86bf-b18dfd396fd7\files\E13`
- The installed APK copy and read-only database snapshot are also in that evidence directory.

## Keyboard measurement method
- Coordinates below are Android hierarchy/window physical pixels unless explicitly stated; density is 3 px/DIP.
- Capture ScrollView bounds in both cycles: `[0,72][1220,2640]` (y=24 DIP, height=856 DIP, bottom=880 DIP).
- `dumpsys input_method` reported IME touchable region beginning at y=1632 in both cycles (544 DIP).
- Before adding the temporary content inset, measured viewport-bottom/IME overlap was `2640 - 1632 = 1008 px`, or **336 DIP**.
- E12's source computes bottom inset from measured scroll bounds minus keyboard `screenY`; with the observed geometry this is 336 DIP, added to the existing 36-DIP base padding (expected total 372 DIP).
- The React Native content padding and native scroll range are not directly exposed in the UI hierarchy. The padding value is therefore source-calculated from measured geometry, not claimed as independently read from runtime view styling.
- In both cycles the field moved from the closed-keyboard lower position (bottom y=2046) to a fully visible keyboard-open position (bottom y=1182), consistent with the added scroll range and post-layout scroll.
- Exact content height, scroll offset and maximum scroll range were not available from Android's UI hierarchy; they are not inferred.

## Keyboard cycle 1 — PASS
- Focused `Circonstances concises`; after 6 seconds for IME/layout settling, IME was shown and the input hierarchy reported `focused=true`.
- Open screenshot: `E13-k1-open.png`; typed-marker screenshot: `E13-k1-marker.png`; dismissal screenshot/hierarchy: `E13-k1-dismiss.png/.xml`.
- Focused input bounds after settle: `[60,984][1160,1182]`; viewport bottom y=2640; IME top y=1632.
- The complete input bottom was 450 px (150 DIP) above the IME top. Screenshot shows both retained E11 lines and the active caret in the field above the keyboard.
- Entered `E13-KEYBOARD-CYCLE-1`; screenshot and hierarchy show the full marker and caret visible while the keyboard remained open.
- Dragged the form to dismiss. Marker remained intact; the draft-saved status was visible.
- Both final actions were fully visible: Save bounds `[60,2214][1160,2358]`; Care bounds `[60,2388][1160,2532]`, above the app viewport bottom and gesture inset.

## Keyboard cycle 2 — PASS
- Independently refocused circumstances and waited for the keyboard/layout to settle; input hierarchy reported `focused=true`.
- Open screenshot: `E13-k2-open.png`; typed-marker screenshot: `E13-k2-marker.png`; dismissal screenshot/hierarchy: `E13-k2-dismiss.png/.xml`.
- The focused field was `[60,912][1160,1182]` before adding the second marker and `[60,840][1160,1182]` afterward; IME top remained y=1632.
- The full input remained above the IME. Screenshot shows `E13-KEYBOARD-CYCLE-1` and `E13-KEYBOARD-CYCLE-2`, with the active caret after the second marker, unobscured by the keyboard.
- Drag dismissal retained both E13 markers and both E11 markers. Both final action controls remained fully visible at the same measured bounds as cycle 1.
- Dynamic inset activation is not separately exposed as a style value; the measured overlap, full-height viewport, focus-driven repositioning and visible field/caret establish the runtime result.

## Care CTA regression checks
- **Workspace Care tab:** selected `Ma prise en charge` in the workspace bottom tab; scrolled to its enabled CTA (`care-record-new-incident`, bounds `[60,2146][1160,2290]`) and tapped once.
- The existing `nurse-incident-capture-screen` opened. One system Back restored the workspace Care tab and its selected state. Evidence: `E13-workspace-cta-capture.png/.xml`, `E13-workspace-back.png`.
- **Root Care:** opened capture from the visible Report landing card, then used the capture screen's `Ma prise en charge` action to reach root `personalCare`.
- Tapped the enabled root Care `Enregistrer un événement` CTA once. The existing capture screen opened; no duplicate workflow was observed.
- One system Back returned to Report, not root Care. Evidence: `E13-root-care.png`, `E13-root-cta-capture.png/.xml`, `E13-root-care-back.png`.
- This matches the E12 route-reuse explanation; E13 does not decide whether root Care should be restored and does not classify the observed Back destination as a new failure.
- Report landing capture entry was confirmed working at the start of acceptance.

## Draft, records, status bar and insets
- No Save action was pressed; no incident was submitted. No app data was cleared.
- Existing E11 draft text was present before typing. Both E13 markers were autosaved locally; the draft remains intact with all E11 and E13 markers, visibly labelled `Brouillon enregistré localement`.
- Read-only DB snapshot found 3 `nurse_incidents`: 2 `recorded` rows and 1 existing `draft` row (id 3). The draft's created timestamp predates E13; its updated timestamp reflects E13 draft edits. No new incident row or duplicate was created.
- Access, Report, Capture and Care screenshots show dark status-bar icons against light backgrounds. No unexpected status-bar contrast change was observed.
- Bottom gesture navigation inset remained visible and did not cover the post-dismissal capture actions. No unexpected inset regression observed.

## Remaining limitations and next action
- Keyboard acceptance is **PASS** for both required independent cycles on this emulator; focused field, entered text and caret were visibly above the IME each time.
- Workspace Care CTA navigation and Back behavior are **PASS** for the tested mounting path.
- Root Care CTA navigation to the existing capture workflow is **PASS**; its Back destination remains Report under route reuse, with intended contract still open.
- No other locale, haptics, declaration workflow, full incident workflow or incident submission was tested.
- Recommended next batch: obtain an explicit root Care Back-stack contract before changing navigation; if the contract requires restoring root Care, implement and test that narrowly without changing workspace or Report entry behavior.
- Preserve the current E11/E13 test draft unless its owner explicitly authorizes cleanup.

**Overall: PASS WITH LIMITATIONS.** E12's measured keyboard correction passed the Android acceptance criteria; no source changes were made in E13.
