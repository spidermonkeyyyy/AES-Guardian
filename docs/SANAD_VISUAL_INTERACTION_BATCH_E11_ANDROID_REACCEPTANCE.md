# SANAD Visual & Interaction Quality — Batch E11
# Android Reacceptance of E10 Corrections

## Disposition
- **FAIL** — the E10 keyboard correction did not make the focused circumstances field visible above the Android keyboard in either cycle.
- The Care CTA reached the existing capture screen from both tested navigator mounts.
- Root Care Back returned to the underlying Report screen because the existing capture route was reused; workspace Care Back returned to Care.
- No source change was made. E12 should investigate keyboard viewport/scroll geometry and root-route Back continuity before any further claim of closure.

## Repository preservation
- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Initial branch: `migration/aes-guardian`
- Initial HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Final branch and HEAD remained unchanged.
- Initial worktree: 17 modified tracked files; 9 untracked reports; 0 staged; 0 deleted.
- Final worktree: 18 modified tracked files; 10 untracked reports; 0 staged; 0 deleted.
- The added tracked modification is generated `android/.gradle/file-system.probe`.
- The existing six `android/.gradle` modifications remain present and preserved.
- The new untracked file is this E11 report; all E3–E10 reports remain present.
- No source, test, manifest, schema, migration or dependency file was edited in E11.
- No stage, commit, push, fetch, reset, clean, stash or branch-switch operation occurred.

## Authorized build and install
- Build command: `.\android\gradlew.bat -p .\android :app:assembleDebug`
- Task: `:app:assembleDebug`; result **BUILD SUCCESSFUL**, exit code `0`.
- Build summary: 256 actionable tasks; 38 executed; 218 up-to-date.
- APK: `android\app\build\outputs\apk\debug\app-debug.apk`
- APK timestamp: `2026-12-02 18:19:45` local time.
- APK size: `156,537,479` bytes.
- Package/version: `com.sanad`, version name `0.1.0`, version code `1`.
- APK SHA-256: `C613DBBBEFE6AB03360A0884B73C035F5F564325E99FA8689DD5AD9DB7AFD8E2`
- `adb install -r` succeeded; no uninstall or app-data clearing occurred.
- Installed base APK SHA-256 exactly matched the built APK.
- First install time remained `2026-11-27 20:15:47`; replacement install time was `2026-12-02 18:20:17`.

## Emulator
- AVD: `l3andalib`; serial: `emulator-5554`; remained running at completion.
- Android 16 / API 36; model `sdk_gphone16k_x86_64`.
- Resolution: `1220 × 2712`; density: `480 dpi`.
- Font scale: `1.0`; navigation mode: `2` (gesture navigation).
- No AVD configuration changes were made.

## Visible session and route setup
- Launched SANAD from its visible launcher icon; selected French, which was already selected.
- Visible path: Splash → Access → Mode démonstration → preselected `NURSE-001` → nurse workspace.
- The nurse-home Care shortcut is wired to `tabNavigation.navigate('care')` (`NurseJourneyScreens.tsx`); this opened the workspace Care-tab screen.
- From that Care screen, the enabled `Enregistrer un événement` CTA was tapped once and opened `nurse-incident-capture-screen`.
- Android Back returned to the workspace Care screen. No incident was submitted on this path.
- The Care tab was also selected directly from the visible bottom navigation; its screen and enabled CTA were verified. The CTA was not tapped a second time.
- Report was selected through visible navigation; `Enregistrer un événement` opened capture from the report landing card.
- Capture’s visible `Ma prise en charge` action opened the root `personalCare` route for the separate root-mount test.

## Keyboard cycle 1 — FAIL
- Scrolled the existing capture form to `Circonstances concises` and focused the visible field.
- After waiting for the keyboard and resize to settle, the hierarchy marked the input focused at `[60,1998][1160,2166]`.
- Screenshot `E11-keyboard1-open-empty.png` shows the keyboard covering the circumstances field; the active input area/caret was not visible above the IME.
- Entered marker `E11-KEYBOARD-CYCLE-1`; hierarchy confirmed it was accepted by the focused input.
- Screenshot `E11-keyboard1-open-marker.png` still shows the input field behind the keyboard.
- Dragged the form to dismiss the keyboard. `E11-keyboard1-dismiss.png` shows the marker retained and both final actions visible.
- The visible local-save message confirmed that this input created/updated a local test draft.

## Keyboard cycle 2 — FAIL
- Refocused circumstances after dismissal; Android reported the IME visible.
- Added marker `E11-KEYBOARD-CYCLE-2`. The hierarchy showed both markers and the focused field at `[60,1998][1160,2196]`, still behind the keyboard.
- `E11-keyboard2-open-marker.png` documents the second failure; the active text area was not visibly above the IME.
- Drag dismissal worked again. `E11-keyboard2-dismiss.png` and its hierarchy show both markers retained and the input blurred.
- The actions were reachable after dismissal: save label bounds `[410,2256][810,2316]`; Care label bounds `[431,2430][790,2490]`.
- The two independent cycles fail the required keyboard-open visibility criterion, despite successful typing, text retention and drag dismissal.
- The observed E10 `scrollToEnd` behavior does not establish that the resized viewport can expose the field; no speculative source change was attempted.

## Care CTA — workspace tab
- The Care screen reached through the home shortcut was the `care` tab mount, confirmed by its visible selected tab state.
- One enabled CTA tap opened the existing capture screen; no alternate route or loop appeared.
- Back from capture returned to the Care tab with the route intact.
- A later direct visible Care-tab selection also showed the same Care screen and enabled CTA.
- No second CTA tap was made because the workspace-mounted CTA had already passed once.

## Care CTA — root route
- Root Care was opened visibly from capture using `Ma prise en charge`; hierarchy identified `personal-care-screen`.
- The enabled `Enregistrer un événement` CTA was tapped once and opened the existing `nurse-incident-capture-screen`.
- No second capture screen or route loop was observed.
- With the prior capture route already in the stack, Back from the CTA destination returned to the Report landing screen, not to root Care.
- This is consistent with reusing the existing capture route, but root Care was not restored by Back in this stack state; record as a navigation-continuity limitation for follow-up.

## Records, drafts and adjacent checks
- No capture Save action was pressed; no clinical incident was submitted by E11.
- Navigation actions themselves created no incident or draft.
- Keyboard marker entry autosaved one local test draft, visible afterward as an `Événement personnel` item with date `—`.
- Two pre-existing dated care entries remained visible. No records or drafts were manually edited or deleted.
- The test draft is intentionally left in place; no database reset, app-data clear or cleanup was performed.
- The French capture entry remained reachable from Report. After keyboard dismissal, both final actions were visible above the gesture inset.
- Inspected Access, Report, Capture and Care screenshots showed dark status icons on light backgrounds; no unexpected flicker or inset regression was observed.

## Evidence and limits
- Screenshots and UI hierarchies are preserved outside the repository at:
  `C:\Users\User\.copilot\session-state\9835575b-bb68-4e36-86bf-b18dfd396fd7\files\E11`
- Key evidence: `E11-access.png`, `E11-demo-picker.png`, `E11-nurse-home.png`, `E11-report-tab.png`, `E11-capture-entry.png`.
- Keyboard evidence: `E11-keyboard1-open-marker.png/.xml`, `E11-keyboard1-dismiss.png/.xml`, `E11-keyboard2-open-marker.png/.xml`, `E11-keyboard2-dismiss.png/.xml`.
- Navigation evidence: `E11-root-care-cta-capture.png/.xml`, `E11-root-care-cta-back.png/.xml`, `E11-workspace-care-tab.png/.xml`, `E11-workspace-care-bottom.png/.xml`.
- No full E9 workflow, incident submission, locale switch, physical haptic check or declaration wizard was performed.
- No source correction was attempted after the reproducible keyboard failure.
- Recommended next batch: diagnose measured keyboard top/inset and scroll range against the focused input, then retest both root and tab CTA Back behavior where capture is already in the stack.
- **Overall: FAIL.** The Care CTA opens capture in both mounts, but keyboard-open circumstances visibility fails twice; runtime closure is not achieved.
