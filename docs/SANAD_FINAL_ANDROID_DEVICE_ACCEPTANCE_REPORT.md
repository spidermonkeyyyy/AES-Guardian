# SANAD Final Android Build & Device Acceptance Report

**Run date:** 2026-11-27  
**Disposition:** **FAIL — final demonstration readiness is not established.** The current-source debug APK built and ran on an Android emulator, and selected offline, role, notification, and persistence checks passed. A medium-severity clipping defect was observed at 2.0× font scale, and several required workflows and accessibility/animation checks remain unverified.

## 1. Repository baseline and preservation

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Initial `git status --porcelain=v2 --untracked-files=all`: **731 records**, captured before building.
- All 731 initial records and statuses remained present and unchanged at final comparison.
- The build added six unstaged status changes under `android/.gradle/` (execution history, file hashes, build-output-cleanup lock, and filesystem probe). These generated cache status changes were preserved, not cleaned or reverted.
- New untracked artifacts before this report: one APK and 24 screenshots under `evidence/`. This report adds one more path. No application source, dependency manifest, or lockfile was changed by acceptance testing.
- Final expected status count after adding this report: **763** (731 original + 6 Gradle status changes + 25 evidence artifacts + this report).

## 2. Debug build, APK and installation

Built from the current source tree using the documented Gradle wrapper:

```powershell
cd android
.\gradlew.bat :app:assembleDebug --console=plain
```

Result: **BUILD SUCCESSFUL in 2m 24s**; 256 actionable tasks (39 executed, 217 up-to-date). The build used Android Gradle Plugin 8.6.0 and Gradle 8.11.1; no toolchain or dependency upgrades were made.

| APK metadata | Value |
|---|---|
| Path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\evidence\SANAD_final_acceptance_20261127T080432_0100_debug.apk` |
| Size | 148,330,929 bytes |
| File modified (UTC) | 2026-11-27 07:08:53.253Z |
| SHA-256 | `64BB3C1A51B7BF93DB30490F5DF4B096753198E060169C62069213147E511048` |
| Package / label | `com.sanad` / SANAD |
| Version | `0.1.0` (`versionCode=1`, min SDK 24, target SDK 35) |

Installed with `adb -s emulator-5554 install -r -t <APK>`: **Success**. The emulator reported the same package and version after installation. Existing APK build outputs were moved aside during the build and restored afterward; the newly built APK was copied to the unique evidence path rather than overwriting an existing evidence artifact.

Build warnings included SDK XML v4 encountered by tooling that supports through v3, a deprecated manifest `package` attribute notice, React Native config warnings for unknown Metro options, and JavaScript bundle warnings. They did not fail compilation.

## 3. Device configuration

The test target was the configured AVD `l3andalib_2`:

- Android 16 / API 36
- Model `sdk_gphone16k_x86_64`, device `emu64xa16k`
- 1220 × 2712 physical pixels, 480 dpi
- Font scale restored to 1.0 after checks
- Airplane mode, Wi-Fi, and mobile data were restored to their initial emulator values (off, on, on).

An initially connected Xiaomi `2412DPC0AG` (Android 16/API 36, 1220 × 2712, 520 dpi) disappeared from ADB after airplane mode was enabled for offline testing. It was no longer listed by ADB, so remaining checks were performed on the emulator. The phone's connectivity could not be restored through ADB in this session; check its airplane-mode setting manually if that handset is still in use.

## 4. Role and permission acceptance

Checks used synthetic demo accounts/data. These are native observations of the role dashboard and navigation, not a complete authorization audit.

| Role | Device-observed result | Status and limits |
|---|---|---|
| `exposed_professional` | Own recent declarations (5 initially; 6 after the test draft), correction count, unread count, Report/Follow-up/Profile tabs. | **Partial pass.** Created and reopened a synthetic draft and followed one correction-request notification to its response screen. No submission/resubmission lifecycle completed. |
| `admin_reviewer` | Review queue count and reviewer-specific notification; reviewer role description and navigation rendered. | **Partial pass.** Confirmed the real mark-all-read dialog and action. Did not complete review, request correction, or approve a declaration. |
| `oh_professional` | Active coordination metric and occupational-health next action rendered. | **Partial pass.** Acknowledgement, follow-up, completion, and cancellation were not exercised. |
| `quality_staff` | Workspace displayed an aggregate declaration count and prevention-action count labelled as de-identified/aggregate. | **Partial pass.** Did not open underlying records or independently verify every data projection. |
| `tech_admin` | Database engine and schema version displayed; only Home/Profile navigation was present, with no clinical tabs. | **Partial pass.** Clinical workflow tabs were absent in the UI. Direct-route bypass attempts and all maintenance/reset flows were not tested. |

Role switching among the workspace cards changed the visible role summary and metrics. The demo identity is described in the app as in-memory; after a real process restart, the app returned to welcome/access and required role selection again. No clinical or personal real-world data was used.

## 5. Core workflow results

| Workflow | Result |
|---|---|
| Declaration draft | **Partial pass, offline.** Entered synthetic optional department/notes text, dismissed the soft keyboard with Android Back, and saved. The dashboard count increased from 5 to 6; the declaration list showed a new draft (`AES-2026-733157`) and its details offered “Edit draft.” |
| Real restart and local persistence | **Pass for the tested draft only.** With airplane mode on, Wi-Fi/mobile data off, force-stopped and relaunched the actual app process, re-entered the synthetic role, and observed the count remain 6 and the draft in the list. The app's `aes_guardian.db` and WAL files were present. No direct SQL audit of all tables was completed. |
| Declaration edit, submission and confirmation | **Not verified.** Draft detail was opened; editing and submission were not completed. |
| Admin review/correction/resubmission | **Not verified**, except for opening the seeded correction-response destination under the exposed role. |
| Occupational health lifecycle | **Not verified** beyond the role dashboard. |
| Prevention/CAPA lifecycle | **Not verified** beyond aggregate/action counts on the quality dashboard. |
| Notifications | **Partial pass.** The exposed role's seeded correction request opened the correction-response screen and returned as read. Admin showed a separate seeded declaration-submitted notification. Mark-all-read displayed its confirmation dialog and removed the unread state after confirmation. Other notification types, dismissal, and all recipient/target combinations were not exercised. |
| Surveillance, audit and timeline | **Not verified** beyond workspace aggregate indicators. |
| Invalid transitions/data integrity | **Not verified** across the major workflow state machines. |

Offline mode was verified through emulator settings (`airplane_mode=1`, `wifi_on=0`, `mobile_data=0`) and the absence of an active connected network during the tested draft creation/restart. This does not establish that every workflow is usable offline.

## 6. Animated Icon System — Batches 1–6

The installed app used the built JavaScript bundle and native Android runtime. Native screens displayed static icons and the mark-all-read confirmation icon, but no frame-by-frame recording or animation timing measurement was performed.

| Batch/area | Device result |
|---|---|
| 1 — Animated icon foundation and supported variants | **Not verified** as motion on the emulator. |
| 2 — Bottom navigation | Navigation tabs were operated; selected navigation rendered. **Animation replay/timing not verified.** |
| 3 — Notification bell | Bell opened the notification centre. **Unread-increase/manual-tap ring motion not verified.** |
| 4 — Contextual checkmarks | Confirmation dialog's check icon rendered. Submission-success check animation was **not verified**. |
| 5 — Glossary chevrons and directional arrow | **Not visited / not verified.** |
| 6 — Toast/dialog entrances | Native mark-all-read dialog and icon rendered, and confirmation worked. **Entrance motion was not measured; toast entrance/replacement was not verified.** |

Reduced-motion behavior was not toggled on the emulator. No continuous-animation, tap-interference, or native animation regression was observed, but these properties are not accepted as passed without direct checks.

## 7. Accessibility, localization, RTL, themes and visual checks

- **French:** Welcome/access/workspace and seeded workflow text were observed in French.
- **English:** English welcome/access/workspace text rendered in LTR.
- **Arabic:** Arabic welcome/workspace rendered in RTL; header actions and bottom navigation appeared on the opposite side and Arabic text aligned in RTL. Mixed-direction content was not exhaustively assessed.
- **Themes:** Light theme observed. Dark theme was not tested.
- **Font scaling:** 1.3× was checked on the welcome and workspace. 2.0× was checked on workspace and after scrolling; see defect 1. Compact display sizes were not tested.
- **Touch targets:** Sampled action/navigation controls had bounds consistent with at least 48dp at the emulator's 480dpi configuration; this was not measured for every control.
- **Keyboard:** The declaration text-entry keyboard appeared and Android Back dismissed it. While the keyboard was open, the save/continue area was behind it; after dismissal, Save draft was reachable and worked. Other inputs/IME actions were not tested.
- **Safe areas/scrolling:** Status and system navigation bars were visible. Workspace vertical scrolling worked at 2.0×, but this did not prevent the row clipping described below.
- **TalkBack, dialog focus/restoration, contrast measurement, reduced motion, and full accessibility traversal:** **Not verified.**

## 8. Defects and environment observations

| ID | Severity | Finding and reproduction | Evidence |
|---|---|---|---|
| D-1 | **MEDIUM — acceptance blocker for large-font accessibility** | Set Android font scale to 2.0×, reopen SANAD, enter the exposed-professional workspace. The role-card heading/ID pill is clipped at the right edge; workspace content requires substantial scrolling and visible content is cut by the viewport. Scrolling moves the content but the role/card row still shows clipping. Expected: labels and essential card text remain fully legible at the requested scale. | `evidence/SANAD_final_acceptance_20261127T0822_emulator_font20_workspace.png` and `evidence/SANAD_final_acceptance_20261127T0822_emulator_font20_workspace_scrolled.png` |
| E-1 | **Environment limitation; not reproduced as an app crash** | On the first emulator launch after boot, Android displayed “System UI isn't responding.” Choosing Wait allowed the app to render and continue. Filtered logs showed the React Native app running and no `FATAL EXCEPTION` or `ANR in com.sanad`; the prompt identified System UI, not SANAD. | `evidence/SANAD_final_acceptance_20261127T0822_emulator_initial.png`, `evidence/SANAD_final_acceptance_20261127T0822_emulator_after_wait.png`; logcat capture in session files. |

No source changes or fixes were made during this validation-only run.

## 9. Commands and validation evidence

Commands executed included:

```powershell
.\gradlew.bat :app:assembleDebug --console=plain
adb -s emulator-5554 install -r -t <APK>
adb -s emulator-5554 shell am force-stop com.sanad
adb -s emulator-5554 shell monkey -p com.sanad 1
adb -s emulator-5554 shell uiautomator dump /sdcard/<capture>.xml
adb -s emulator-5554 exec-out screencap -p
adb -s emulator-5554 logcat -d
```

Emulator UI actions used `adb shell input tap`, `swipe`, and `keyevent 4`; network and font settings were restored after testing. `git diff --check` passed, with a pre-existing LF-to-CRLF notice for `src/features/aes-guardian/prevention-date-format.ts`. No Jest, typecheck, or lint command was run in this acceptance session. The prior Batch 6 report records its own automated results; those tests are not a substitute for these device checks.

Gradle build log: `C:\Users\User\.copilot\session-state\548c076b-e93a-49c4-acd1-dafa1769ecc9\files\android-final-assembleDebug.log`. The screenshot set is in `evidence/` with the `SANAD_final_acceptance_20261127T` prefix.

## 10. Unverified items and final disposition

No complete admin review/correction/resubmission, occupational-health lifecycle, CAPA lifecycle, surveillance screen, audit/timeline, all notification types, direct-route authorization bypass, dark theme, compact display, TalkBack, dialog focus restoration, reduced-motion, or native animation motion acceptance was performed. These gaps prevent a full demonstration-readiness claim.

**Final disposition: FAIL — do not treat this as final Android/device acceptance.** The debug APK builds, installs, launches, and passed the limited role/notification/offline-draft checks described above. Resolve/accept the 2.0× clipping issue in a separately authorized implementation phase, then complete the unverified workflow and accessibility/device acceptance matrix before declaring readiness.
