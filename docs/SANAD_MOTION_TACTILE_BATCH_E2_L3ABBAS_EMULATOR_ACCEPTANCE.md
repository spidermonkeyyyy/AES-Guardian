# SANAD Motion & Tactile — Batch E2 `l3andalib` Emulator Acceptance

## Executive disposition

**FAIL** — The requested AVD was clarified as `l3andalib_2`, renamed to `l3andalib`, and used for emulator acceptance. A major incident-form layout defect was reproduced: required choice cards render without visible labels and overlap adjacent section headings. This prevents safe completion of the synthetic incident flow.

Navigation, insets, RTL, tab selection haptics, and the system haptics-off behavior were exercised. A valid declaration-draft save and its confirmation haptic were not reachable through the visible nurse workflow and remain unverified. Emulator observations do not establish physical-device haptic quality. Do not close the Motion & Tactile workstream.

## Initial repository preservation state

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`.
- Opening branch: `migration/aes-guardian`.
- Opening HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`.
- First E2 opening: 1,334 status entries (0 staged, 103 unstaged, 1,231 untracked); manifest SHA-256 `ADB3CEDD7457E3F4A7B523E64ED496C09659964AE1FB18268FB89F98FECD1004`.
- Resume opening before AVD rename/build: 1,335 entries (0 staged, 103 unstaged, 1,232 untracked); manifest SHA-256 `BFE186B78A5B669B29B4E21DE906F49C7A5F047F9281B84733647958BD6FA48`.
- The existing dirty worktree and generated artifacts were preserved. No source, test, dependency, manifest, migration, or Gradle configuration was edited.
- The AVD rename followed the user's clarification; the fresh build/install followed separate explicit authorization. Evidence screenshots were captured during acceptance.

## Emulator discovery and environment

- `adb` resolved to `C:\Users\User\AppData\Local\Android\Sdk\platform-tools\adb.exe`.
- AVD Manager renamed `l3andalib_2` to `l3andalib` at the user's request; `emulator -list-avds` then reported `l3andalib`.
- Online device: `emulator-5554`; manufacturer Google; model `sdk_gphone16k_x86_64`; Android 16, API 36, build `BE2A.250530.026.F3`.
- Display: 1220 × 2712 pixels, 480 dpi. Secure `navigation_mode=2` (gesture navigation); portrait was restored after the landscape check.
- Emulator reports a virtual vibrator and supports TICK/CLICK effects. Touch haptics started enabled (`haptic_feedback_enabled=1`); animation scales started at 1.0.
- No physical-device hardware or tactile output was tested. System UI briefly displayed an unresponsive prompt on first launch; selecting Wait recovered it. Subsequent interactions completed.

## APK provenance, build, and installation

- The original APK was dated `2026-12-02 00:10:49 +01:00`, package `com.sanad` 0.1.0 / versionCode 1, and SHA-256 `B5BC4CBE74C10A3160CAC9A96DDCDF115E0928718FC66A7250C2B75B7BA34ED1`.
- Its timestamp preceded current haptics source timestamps; it could not establish A2–D provenance and was not installed.
- After explicit authorization, ran `.\android\gradlew.bat -p .\android :app:assembleDebug --offline --console=plain`. APK packaging and `assembleDebug` tasks reported success; Gradle then exited 1 because it could not release the execution-history cache lock (`user-mapped section open`). No retry was made.
- Fresh APK timestamp `2026-12-02 10:56:45 +01:00`, size 156,537,479 bytes, SHA-256 `64C4DCD7D39582133F68812735C04461A51AF8CEA89CE75E2D8A91FA35946AF6`.
- `aapt`: `com.sanad`, version 0.1.0 / code 1, min SDK 24, compile/target SDK 35. Installed with `adb install -r`; pulled installed `base.apk` hash exactly matched the fresh APK.
- App launched to `com.sanad/.MainActivity`; no `FATAL EXCEPTION` or app ANR was found in the checked logcat window. The previous APK was replaced only under the user's explicit build/install authorization.

## Acceptance matrix

All observations below are emulator-only. Results describe direct runtime checks; untested items are not passes.

| Area / check | Expected behavior | Actual observation / evidence | Result |
|---|---|---|---|
| A2 — status/system bars | System icons remain visible on affected screens. | On light Access/workspace/form backgrounds, white status icons have very low contrast. Screenshot: `SANAD_MOTION_TACTILE_BATCH_E2_L3ABBAS_ACCESS_INSETS.png`. | FAIL |
| A2 — top safe area | Screen content clears status bar/cutouts. | Access, workspace, and capture headings began below the status region; no overlap observed. | PASS |
| A2 — bottom dock/inset | Dock clears system navigation area without duplicate inset. | Portrait and landscape showed dock above the gesture pill; no content/dock overlap observed. | PASS |
| A2 — form scroll | Required choices and final actions remain clear and usable. | Capture scroll worked, but large blank cards obscured labels and section headings overlapped card rows. See layout evidence. | FAIL |
| A2 — IME focus/dismissal | Focused field stays visible and keyboard dismisses cleanly. | Time field focus opened IME; focused area remained visible; Back dismissed IME. | PASS |
| A2 — bottom action with IME | Submit/save remains reachable while keyboard is open. | Not attempted; the visible choice-card layout defect prevented safe form completion. | NOT TESTED |
| A2 — rotation | Layout adapts when the emulator rotates. | Forced landscape (`mCurrentOrientation=1`); text and dock remained visible; returned to portrait. | PASS |
| B — touch responsiveness | Existing controls still invoke the intended destination. | Tabs and capture card responded to one tap; screenrecord showed forward/back destinations without blank frames. | PASS |
| B — isolated press animation | Shared press micro-animation is perceptible and restrained. | Input taps were exercised, but the press-in animation itself was not isolated/measured. | NOT TESTED |
| B — successful save/toast | Success follows persistence and toast/dialog is readable. | No valid draft save was reachable; no success toast/dialog was triggered. | NOT TESTED |
| B — incomplete save | Invalid input does not report success. | Empty capture save displayed `Required`; no success message appeared. | PASS |
| C — tab changes/state | Destination changes coherently and state remains stable. | Home, Education, Report, Care, and Profile destinations opened; normal/reduced recordings showed no blank frame. | PASS |
| C — active-tab repeat | Re-tap does not replay selection behavior. | Re-tapped active Education tab; destination remained selected and no additional SANAD haptic record appeared. | PASS |
| C — back navigation | App/system back returns to the previous route. | Android Back from capture returned to Report; right-edge gesture did likewise in Arabic. | PASS |
| C — RTL order/selection | Arabic navigation mirrors order and preserves selection/back. | Arabic screenshot showed Profile left / Home right; selected Home and RTL back gesture returned correctly. | PASS |
| D — changed-tab haptic | One subtle system event per actual destination change. | `dumpsys vibrator_manager` recorded SANAD `performHapticFeedback(constant=6)` / TICK after tab changes; active repeat added none. | PASS |
| D — system haptics off | App does not force output when system setting is off. | With setting 0, service logged `ignored_for_settings`; setting restored to 1. | PASS |
| D — valid declaration confirmation | Confirmation haptic follows successful explicit draft persistence. | DeclarationForm was not reachable from visible nurse tabs; no valid save attempted. | NOT TESTED |
| D — scroll/focus silence | Scrolling/field focus do not create SANAD haptic events. | Vibrator history count did not change after scrolling or opening the time-field IME. No typing was entered. | PASS |
| D — typing/automatic/disabled | Typing, automatic saves, disabled controls remain silent. | Typing, auto-save, and a disabled-control interaction were not exercised. | NOT TESTED |
| D — physical haptic output | Physical output is subtle and device settings are respected. | Emulator service records are observable; physical actuator/tactile quality was not tested. | NOT TESTED |
| Reduced motion — navigation function | Reduced-motion setting does not break navigation. | Set all global animation scales to 0, force-stopped/relaunched app, and verified tab + capture/back navigation. Restored scales to 1.0. | PASS |
| Reduced motion — visual simplification | App transitions are visibly simplified under the actual accessibility preference. | No dedicated reduce-motion toggle surfaced; global scales are a proxy, and the app preference value was not instrumented. | NOT TESTED |

## Final preservation reconciliation

- Final branch/HEAD: `migration/aes-guardian` / `490a302c3263c04d686ac85d0c96cc59220884ba`.
- Final status: 1,339 entries — 0 staged, 104 unstaged (103 modified, 1 deleted), 1,235 untracked; manifest SHA-256 `8CB52698D0DF1DE0726CE2B8A7BE5726A8F949FA94CEDD7B1AA45EAE11D8C83E`.
- Three new repository evidence files are the access/inset, capture-layout, and RTL screenshots linked below. The additional modified status during the authorized build was in generated Android/Gradle state; it was preserved, not reverted.
- The existing dirty source files and deletions remain untouched. No app source, tests, manifests, dependencies, lockfiles, or Gradle configuration were changed by this acceptance run.
- The APK output was replaced by the explicitly authorized fresh build. Emulator haptic/animation/rotation settings were restored to their original values; no app data was cleared.
- `git diff --check` passed; only existing LF-to-CRLF warnings for unrelated dirty files were emitted.
- No fixes, refactors, additional dependency changes, or physical-device claims were made.

## Evidence and remaining work

- [Access screen: inset and low-contrast status icons](SANAD_MOTION_TACTILE_BATCH_E2_L3ABBAS_ACCESS_INSETS.png).
- [Capture form: blank selection cards and overlapping headings](SANAD_MOTION_TACTILE_BATCH_E2_L3ABBAS_CAPTURE_LAYOUT.png).
- [Arabic workspace: mirrored Liquid Glass dock](SANAD_MOTION_TACTILE_BATCH_E2_L3ABBAS_RTL_DOCK.png).
- Normal and zero-scale screen recordings showed tab navigation and capture push/back continuity; recordings were reviewed from temporary files and are not retained as repository artifacts.
- A physical Android device is still required to evaluate actual haptic output and quality.
- The valid declaration-draft save and confirmation toast/haptic remain unverified; the visible incident form layout must be addressed in a separate authorized implementation task before safe end-to-end testing.

## Final disposition

**FAIL** — A major capture-form layout defect was reproduced; several success-path and physical-device checks remain untested. Do not treat the Motion & Tactile workstream as accepted or closed.
