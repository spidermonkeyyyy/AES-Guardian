# SANAD Phase 4 — Batch 1 (Run 2): On-Device E2E Workflow, Offline Persistence & Visual Matrix Acceptance

## A. Executive summary

**Disposition: FAIL (incomplete acceptance; verified subset only).** Run 2 started the authorized `l3andalib_2` AVD, verified the installed `com.sanad` APK against the approved remediation APK, and exercised the exposed-professional declaration draft/edit/submit flow offline. The declaration received reference `AES-2026-661430`, appeared in the declaration list as submitted, and generated an unread notification for `admin_reviewer`. Opening that notification navigated to the matching administrative action; a correction request was saved and the confirmation dialog reported success. After a real force-stop/relaunch, selecting the exposed role returned a workspace with seven recent declarations, consistent with the new declaration persisting.

The remainder of the acceptance matrix was not completed: correction response/resubmission, occupational-health coordination and privacy check, CAPA lifecycle, surveillance filters, `tech_admin` restrictions, and the required Dark/Arabic/2.0× visual matrix remain unverified. Therefore this run does **not** establish full on-device acceptance. No application source, dependency, test, Android project, or APK was changed by this run.

## B. Repository & device baseline

| Item | Observed |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Initial branch / HEAD | `migration/aes-guardian` / `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Initial `git status --porcelain=v2 --untracked-files=all` | 796 records, captured in session baseline `phase4-batch1-run2-initial-status.txt` |
| Emulator | `emulator-5554`, AVD `l3andalib_2`, `sdk_gphone16k_x86_64`, Android 16 / API 36; booted during this run |
| Initial display | 1220×2712, 480 dpi |
| Initial settings | font scale 1.0; night mode off (`ui_night_mode=1`); airplane mode off; Wi-Fi and mobile data on; accessibility services disabled; Android locale `en-US`; SANAD UI French |
| Installed app | `com.sanad`, version 0.1.0 / version code 1 |
| APK provenance | Installed base APK SHA-256 matched `evidence/SANAD_font_scaling_remediation_20261127T0910_debug.apk`: `B5004D93D8D474E0E8EAB2939DC4EB7E6A7AC1ABC7B7A47C87D91B4F340FF6A6` |

The installed base APK was pulled to the session directory for hashing. It was not replaced. Emulator offline state during workflow checks was confirmed as airplane mode on, Wi-Fi off, mobile data off, with `dumpsys connectivity` reporting no active default network. The airplane-mode broadcast attempt itself returned a shell `SecurityException`; settings and service controls nevertheless produced and verified the intended offline state.

## C. Source & artifact scope

No application source, test, localization, manifest, Gradle, dependency, or APK files were edited or built. No Git staging, commit, push, fetch, branch switch, reset, clean, or stash operation was performed. New artifacts are limited to uniquely named `evidence/SANAD_phase4_batch1_run2_*` files and this report.

**Run 2 evidence inventory created:**

```text
SANAD_phase4_batch1_run2_access_fr.png/.xml
SANAD_phase4_batch1_run2_admin_action_bottom.png/.xml
SANAD_phase4_batch1_run2_admin_home.xml
SANAD_phase4_batch1_run2_admin_notification_opened.png/.xml
SANAD_phase4_batch1_run2_admin_notifications.png/.xml
SANAD_phase4_batch1_run2_admin_workspace.xml
SANAD_phase4_batch1_run2_after_correction.xml
SANAD_phase4_batch1_run2_after_list_back.png/.xml
SANAD_phase4_batch1_run2_after_submission_list.png/.xml
SANAD_phase4_batch1_run2_after_wait.xml
SANAD_phase4_batch1_run2_correction_check.xml
SANAD_phase4_batch1_run2_correction_done.png/.xml
SANAD_phase4_batch1_run2_correction_final.png/.xml
SANAD_phase4_batch1_run2_correction_ready.xml
SANAD_phase4_batch1_run2_correction_result.png/.xml
SANAD_phase4_batch1_run2_declaration_attestation_checked.png/.xml
SANAD_phase4_batch1_run2_declaration_draft_edited.png/.xml
SANAD_phase4_batch1_run2_declaration_draft_saved.png/.xml
SANAD_phase4_batch1_run2_declaration_edit_open.png/.xml
SANAD_phase4_batch1_run2_declaration_edit_verify.png/.xml
SANAD_phase4_batch1_run2_declaration_form_step1_filled.png/.xml
SANAD_phase4_batch1_run2_declaration_form_step1_initial.png/.xml
SANAD_phase4_batch1_run2_declaration_form_step2.png/.xml
SANAD_phase4_batch1_run2_declaration_form_step3.png/.xml
SANAD_phase4_batch1_run2_declaration_form_step4.png/.xml
SANAD_phase4_batch1_run2_declaration_form_step5_review.png/.xml
SANAD_phase4_batch1_run2_declaration_list_fr.png/.xml
SANAD_phase4_batch1_run2_declaration_submit_attempt.png/.xml
SANAD_phase4_batch1_run2_demo_picker_fr.png/.xml
SANAD_phase4_batch1_run2_final_device_state.txt
SANAD_phase4_batch1_run2_final_git_status.txt
SANAD_phase4_batch1_run2_followup_tab_exposed.png/.xml
SANAD_phase4_batch1_run2_launch.png/.xml
SANAD_phase4_batch1_run2_logcat_scan.txt
SANAD_phase4_batch1_run2_new_declaration_details_draft.png/.xml
SANAD_phase4_batch1_run2_prechange_device_home.png/.xml
SANAD_phase4_batch1_run2_profile.xml
SANAD_phase4_batch1_run2_restart.png/.xml
SANAD_phase4_batch1_run2_restart_persistence.xml
SANAD_phase4_batch1_run2_restart_role_picker.xml
SANAD_phase4_batch1_run2_restart_role_picker2.xml
SANAD_phase4_batch1_run2_restart_welcome.xml
SANAD_phase4_batch1_run2_splash_fr.png/.xml
SANAD_phase4_batch1_run2_systemui_anr.log/.png/.xml
SANAD_phase4_batch1_run2_workspace_exposed_fr_offline.png/.xml
SANAD_phase4_batch1_run2_workspace_return.xml
```

`declaration_list_fr.png/.xml` is a misnamed early capture of the declaration form; use `followup_tab_exposed.png/.xml` and `after_submission_list.png/.xml` for list evidence.

## D. On-device E2E workflow & role-boundary matrix

| Workflow stage | Outcome | Evidence |
|---|---|---|
| Exposed professional — create and save draft | **Verified offline.** Synthetic service `SIMULATED-UNIT-27NOV`; draft reference `AES-2026-661430`. | `declaration_form_step1_filled`, `declaration_draft_saved`, `followup_tab_exposed` |
| Edit draft | **Verified.** Notes were edited and read back as `Synthetic offline acceptance only EDITED`. | `declaration_edit_open`, `declaration_draft_edited`, `declaration_edit_verify` |
| Declaration form review and submit | **Verified.** Five-step form reached review, attestation was accepted, and `SubmissionConfirmationScreen` stated locally recorded/submitted with reference `AES-2026-661430`. | `declaration_form_step2` through `declaration_form_step5_review`, `declaration_attestation_checked`, `declaration_submit_attempt` |
| Submitted declaration list state | **Verified.** List row showed `AES-2026-661430` and status `Soumise`. | `after_submission_list.png/.xml` |
| Admin recipient notification and routing | **Verified.** Admin workspace showed one unread notification; Notification Centre showed “Nouvelle déclaration soumise”; tapping it opened the administrative action for the same reference. | `admin_home.xml`, `admin_notifications.png/.xml`, `admin_notification_opened.png/.xml` |
| Admin correction request | **Verified with a success confirmation.** The correction decision was selected, a synthetic reason entered, and the app confirmed the administrative decision was saved. The subsequent recipient notification was not checked. | `admin_action_bottom.png/.xml`, `correction_result.png/.xml`, `correction_final.png/.xml`, `correction_done.png/.xml` |
| Exposed correction response/resubmission and admin status refresh | **Not verified.** | — |
| Admin creates OH coordination; OH acknowledge/follow-up/complete; exposed privacy boundary | **Not verified.** | — |
| Quality staff CAPA creation and proposed → in progress → completed transitions | **Not verified.** | — |
| Quality staff valid/reversed surveillance date range and reset | **Not verified.** | — |
| `tech_admin` no-notification/no-clinical-tab boundary | **Not verified.** | — |
| Offline force-stop/relaunch | **Partially verified.** Executed `am force-stop com.sanad`, relaunched the app, re-entered the exposed demo role, and observed the workspace metric “Déclarations de la liste récente” at 7 (before submission it was 6). Exact record presence after restart was not re-opened in the list, and persistence of OH/CAPA is untested. | `restart.png/.xml`, `restart_welcome.xml`, `restart_role_picker.xml`, `restart_role_picker2.xml`, `restart_persistence.xml` |

The app's administrative notification contained the declaration reference number, not an observed internal SQLite primary key. This run did not perform a full audit of all notification content or notification types.

## E. Visual matrix & defect ledger

| Mode | Requested screen coverage | Result |
|---|---|---|
| Dark theme | Workspace, declaration list/form, surveillance, prevention register/detail, Notification Centre | **Not run.** Initial night mode was off and remained off. |
| Arabic RTL | Declaration list/form, Admin Review, OH detail, surveillance, CAPA | **Not run.** SANAD remained French. |
| 2.0× font scale | Declaration list/form, surveillance, prevention register/detail | **Not run.** Font scale remained 1.0. |
| Branding / French baseline | Splash, workspace and declaration flow | French SANAD branding visible; captures include `splash_fr`, `workspace_exposed_fr_offline`, and declaration flow. |

**Defect ledger:** No application defect was confirmed in the subset exercised. On first app launch, Android displayed a **System UI “isn’t responding”** dialog; choosing **Wait** restored interaction. The event was captured in `systemui_anr.png/.xml/.log`. It is classified as an emulator/System UI environment incident, not a confirmed SANAD crash. The final buffered app-error scan found no matching `FATAL EXCEPTION`, `ANR in com.sanad`, or unhandled React Native JS markers; see the limitation that this is a final-buffer scan, not proof no transient issue occurred.

## F. Validation evidence

Commands and checks performed included:

```text
git branch --show-current
git rev-parse HEAD
git status --porcelain=v2 --untracked-files=all
adb devices -l
adb -s emulator-5554 shell getprop sys.boot_completed
adb -s emulator-5554 shell pm path com.sanad
adb -s emulator-5554 shell dumpsys package com.sanad
adb -s emulator-5554 pull <installed base APK> <session temp path>
adb -s emulator-5554 shell settings put global airplane_mode_on 1
adb -s emulator-5554 shell svc wifi disable
adb -s emulator-5554 shell svc data disable
adb -s emulator-5554 shell dumpsys connectivity
adb -s emulator-5554 shell am force-stop com.sanad
adb -s emulator-5554 shell monkey -p com.sanad 1
adb -s emulator-5554 logcat -d
git diff --name-only
git diff --check
```

APK SHA-256 matched the expected remediation build. Offline mode was verified before workflow interaction. Final logcat scan results are in `evidence/SANAD_phase4_batch1_run2_logcat_scan.txt`; there were zero matching app crash/ANR/unhandled-JS markers in that scan. The System UI wait dialog is preserved separately.

**Restoration verified:** airplane mode `0`, Wi-Fi `1`, mobile data `1`, font scale `1.0`, night mode setting `1` (off), Android locale `en-US`, accessibility services disabled, and an active default network restored. SANAD's chosen language was French. Captured settings are in `evidence/SANAD_phase4_batch1_run2_final_device_state.txt`.

The previously recorded automated baseline was **71/71 suites, 1,474/1,474 tests, typecheck exit 0**. Jest/typecheck were not rerun in this validation-only batch.

## G. Limitations and unresolved issues

- Most required role workflows were not executed; full five-role end-to-end acceptance is outstanding.
- Dark mode, Arabic RTL, and 2.0× font-size sweeps were not performed.
- TalkBack/screen-reader traversal was explicitly deferred by the batch scope; reduced-motion runtime toggle and physical handset verification were also not performed.
- The notification/read-state check covered one submission notification and its successful destination only. Mark-all-read, repeated taps, stale/malformed targets, missing targets, unread-count behavior after focus changes, and failed-navigation semantics remain unverified.
- Offline persistence was only partially checked using the exposed workspace's recent-declaration count after restart; no OH or CAPA records were created in this run.

## H. Repository preservation

Final branch and HEAD remained `migration/aes-guardian` and `490a302c3263c04d686ac85d0c96cc59220884ba`. Initial status contained 796 records. Comparing porcelain-v2 path/status entries showed **zero changes or removals among the 796 pre-existing paths**. New entries are the Run 2 evidence and this report only; the captured final-status snapshot predates this report. Existing tracked modifications visible in `git diff --name-only` were already present at baseline and were not altered by this run. `git diff --check` completed without whitespace errors (Git emitted only a pre-existing LF/CRLF working-copy warning). No prohibited Git operations occurred.

## I. Final verdict

**FAIL — incomplete acceptance.** The APK provenance, offline declaration draft/edit/submit, submission notification routing, administrative correction save, and partial exposed declaration persistence checkpoint were verified on-device. Required subsequent workflows, role boundaries, and all three visual matrices were not completed, so the batch objective cannot be marked PASS or PASS WITH LIMITATIONS as a completed acceptance run.

## J. Next step

Run a continuation of **Phase 4 — Batch 1** to complete the remaining role workflows and Dark/Arabic/2.0× visual checks on the same verified emulator/APK, preserving this report and its evidence. Only after those checks pass should the team proceed to **Phase 4 — Batch 2: Final Reduced-Motion / Animated-Icon Check & Demonstration Handover Report**.
