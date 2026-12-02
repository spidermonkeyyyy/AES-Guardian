# SANAD Phase 4 — Batch 1C (Run 2): Dark Theme & Arabic RTL Visual Matrix Report

## A. Executive summary

**Disposition: PASS.** All 20 matrix cells were visited and captured. No P0 or P1 defects were observed. Sweep A recorded 0 P0, 0 P1, 5 P2, and 0 P3 observations. Sweep B recorded 0 P0, 0 P1, 11 P2, and 0 P3 observations. The authoritative remediation APK SHA-256 is `D30FCFEAFA70637FD00EAE8ADB4CDA2DEA3B0BA15DA298D144C2510383BAF716`. Twenty-two screenshots were captured: one for each cell, plus a second metrics view for A-8 and B-6.

The surveillance dashboard in A-8/B-6 was inspected as `quality_staff`, the authorized role available through the app for this screen. The matrix’s requested `oh_professional` role could not reach it; use of `quality_staff` was explicitly approved for this run. No demo declaration, review, coordination, or CAPA action was submitted.

## B. Repository & device baseline

| Item | Observed value |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD SHA | `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Git status count before | 1,148 porcelain-v2 records |
| Git status count after screenshots, before report | 1,170 records |
| Git status count after report | 1,171 records |
| Emulator | `emulator-5554`, AVD `l3andalib_2` |
| Android version / API | 16 / 36 |
| Resolution / density | 1220 × 2712 / 480 dpi |
| Font scale | 1.0 |
| System locale | `en-US` (unchanged) |
| In-app locale at start / end | Français / Français |
| Authoritative APK SHA-256 | `D30FCFEAFA70637FD00EAE8ADB4CDA2DEA3B0BA15DA298D144C2510383BAF716` |
| Installed app version | `0.1.0` |

The status snapshot was saved outside the repository at `C:\Users\User\.copilot\session-state\548c076b-e93a-49c4-acd1-dafa1769ecc9\files\phase4-batch1c-run2-initial-status.txt`. All pre-existing worktree entries were preserved. The post-run increase consists of 22 run-specific screenshots and this report.

## C. APK verification & hash reconciliation

- Local `evidence\SANAD_phase4_batch1c_remediation_debug.apk` SHA-256: `D30FCFEAFA70637FD00EAE8ADB4CDA2DEA3B0BA15DA298D144C2510383BAF716`.
- This matches the Batch 1C-R report’s Sections B/F value (`D30FC...AF716`), not its Section A value (`2D8CA...4A65`). The Section A discrepancy is an internal typo in the prior report.
- Pulled installed APK SHA-256: `D30FCFEAFA70637FD00EAE8ADB4CDA2DEA3B0BA15DA298D144C2510383BAF716`.
- Installed and local hashes match; `adb install -r` was not needed.

## D. Preflight checklist

| Check | Observed output | Result |
|---|---|---|
| Repository path exists and is accessible | Confirmed | PASS |
| Branch and HEAD | `migration/aes-guardian`; `490a302c3263c04d686ac85d0c96cc59220884ba` | PASS |
| Initial porcelain-v2 status snapshot | 1,148 records; saved outside repository | PASS |
| Local APK exists and hash matches an allowed 1C-R value | SHA-256 `D30FCFEAFA70637FD00EAE8ADB4CDA2DEA3B0BA15DA298D144C2510383BAF716` | PASS |
| Emulator and installed package | `emulator-5554` responsive; `com.sanad` installed | PASS |
| Installed APK hash | Matches local remediation APK; no reinstall required | PASS |
| Network / airplane mode / font scale / initial night mode | Airplane mode off, Wi-Fi and data enabled, font scale 1.0, light mode | PASS |
| System locale and initial in-app locale | `en-US`; French | PASS |

## E. Sweep A — Dark Theme matrix (A-1 to A-10)

| Cell | Screen | Role | Screenshot filename | Verdict | Defects found (severity, description) |
|---|---|---|---|---|---|
| A-1 | Workspace / role selector | `exposed_professional` | `SANAD_phase4_batch1c_run2_A1_workspace_dark.png` | PASS | None |
| A-2 | Declaration list | `exposed_professional` | `SANAD_phase4_batch1c_run2_A2_declaration_list_dark.png` | PASS | None; all five filter chips visible |
| A-3 | New declaration form | `exposed_professional` | `SANAD_phase4_batch1c_run2_A3_declaration_form_dark.png` | PASS | None; required marker and dark form surfaces legible |
| A-4 | Notification centre | `exposed_professional` | `SANAD_phase4_batch1c_run2_A4_notification_centre_dark.png` | PASS | None |
| A-5 | Admin review queue | `admin_reviewer` | `SANAD_phase4_batch1c_run2_A5_admin_review_queue_dark.png` | PASS WITH P2 | P2: far-right filter option clips at the horizontal edge |
| A-6 | Admin review action | `admin_reviewer` | `SANAD_phase4_batch1c_run2_A6_admin_review_action_dark.png` | PASS | None |
| A-7 | OH coordination detail | `oh_professional` | `SANAD_phase4_batch1c_run2_A7_oh_coordination_detail_dark.png` | PASS WITH P2 | P2: coordination reason text clips at the right edge (carried-over item) |
| A-8 | Surveillance dashboard | `quality_staff` (authorized; approved substitution) | `SANAD_phase4_batch1c_run2_A8_surveillance_dashboard_dark.png`; `SANAD_phase4_batch1c_run2_A8_surveillance_dashboard_metrics_dark.png` | PASS WITH P2 | P2: far-right filter options clip. The requested `oh_professional` role could not access this authorized dashboard |
| A-9 | Prevention / CAPA register | `quality_staff` | `SANAD_phase4_batch1c_run2_A9_prevention_register_dark.png` | PASS WITH P2 | P2: horizontal filter options clip at the edge |
| A-10 | Prevention detail (+ Overview check) | `quality_staff` | `SANAD_phase4_batch1c_run2_A10_prevention_detail_dark.png` | PASS WITH P2 | P2: some label/value pairs appear concatenated, e.g. field labels adjoining values |

### Dark mode mechanism & restoration confirmation

Android system night mode was enabled with `cmd uimode night yes`; the app rendered its system-driven dark palette on the visited screens. After Sweep A, system night mode was explicitly restored with `cmd uimode night no` before Arabic inspection. Final device state reports night mode `no`. Dark surfaces and primary text remained legible throughout; no P0/P1 contrast or interactive visibility defects were observed.

## F. Sweep B — Arabic RTL matrix (B-1 to B-10)

| Cell | Screen | Role | Screenshot filename | Verdict | Defects found (severity, description) |
|---|---|---|---|---|---|
| B-1 | Workspace | `exposed_professional` | `SANAD_phase4_batch1c_run2_B1_workspace_ar.png` | PASS WITH P2 | P2: role carousel edge clips a neighboring option; demo role card exposes `ID #1` |
| B-2 | Declaration list | `exposed_professional` | `SANAD_phase4_batch1c_run2_B2_declaration_list_ar.png` | PASS | None |
| B-3 | New declaration form | `exposed_professional` | `SANAD_phase4_batch1c_run2_B3_declaration_form_ar.png` | PASS | None; stepper and back direction are mirrored correctly |
| B-4 | Admin review action | `admin_reviewer` | `SANAD_phase4_batch1c_run2_B4_admin_review_action_ar.png` | PASS WITH P2 | P2: seeded correction reason/history text remains French |
| B-5 | OH coordination detail | `oh_professional` | `SANAD_phase4_batch1c_run2_B5_oh_coordination_detail_ar.png` | PASS WITH P2 | P2: seeded timeline/author content remains French |
| B-6 | Surveillance dashboard | `quality_staff` (authorized; approved substitution) | `SANAD_phase4_batch1c_run2_B6_surveillance_dashboard_ar.png`; `SANAD_phase4_batch1c_run2_B6_surveillance_metrics_ar.png` | PASS WITH P2 | P2: far-right filter options clip. ISO date placeholders remain intentionally LTR |
| B-7 | Prevention / CAPA register | `quality_staff` | `SANAD_phase4_batch1c_run2_B7_prevention_register_ar.png` | PASS WITH P2 | P2: horizontal filter row clips at edges; seeded CAPA titles/summaries include English/French text |
| B-8 | Prevention detail (+ Overview check) | `quality_staff` | `SANAD_phase4_batch1c_run2_B8_prevention_detail_ar.png` | PASS WITH P2 | P2: seeded title/rationale/history content remains English; some label/value boundaries visually run together |
| B-9 | Notification centre | `exposed_professional` | `SANAD_phase4_batch1c_run2_B9_notification_centre_ar.png` | PASS | None; unread dot is right-aligned, timestamps are left-side, and reference codes remain LTR |
| B-10 | Admin review queue | `admin_reviewer` | `SANAD_phase4_batch1c_run2_B10_admin_review_queue_ar.png` | PASS WITH P2 | P2: demo-role descriptor remains French; rightmost filter pill is edge-clipped |

### Arabic RTL switching & restoration confirmation

Arabic was selected using the in-app language selector; Android system locale remained `en-US`. Arabic workspace, list, form, review, coordination, dashboard, prevention, and notification screens rendered without a crash or raw translation keys. Directional navigation arrows and primary row alignment were RTL; reference codes and ISO dates remained LTR as expected. After Sweep B, the in-app locale was restored to Français. The device remained in light mode.

## G. Defect register

| ID | Sweep | Cell | Severity | Screen | Description | Screenshot |
|---|---|---|---|---|---|---|
| A-P2-1 | A | A-5 | P2 | Admin review queue | Far-right filter option clips horizontally | `SANAD_phase4_batch1c_run2_A5_admin_review_queue_dark.png` |
| A-P2-2 | A | A-7 | P2 | OH coordination detail | Coordination reason row clips at the right edge | `SANAD_phase4_batch1c_run2_A7_oh_coordination_detail_dark.png` |
| A-P2-3 | A | A-8 | P2 | Surveillance dashboard | Far-right filter options clip horizontally | `SANAD_phase4_batch1c_run2_A8_surveillance_dashboard_dark.png` |
| A-P2-4 | A | A-9 | P2 | Prevention register | Horizontal filter options clip at the edge | `SANAD_phase4_batch1c_run2_A9_prevention_register_dark.png` |
| A-P2-5 | A | A-10 | P2 | Prevention detail | Several label/value pairs appear concatenated | `SANAD_phase4_batch1c_run2_A10_prevention_detail_dark.png` |
| B-P2-1 | B | B-1 | P2 | Workspace | Role carousel edge clips a neighboring option | `SANAD_phase4_batch1c_run2_B1_workspace_ar.png` |
| B-P2-2 | B | B-1 | P2 | Workspace | Demo role card visibly exposes `ID #1` | `SANAD_phase4_batch1c_run2_B1_workspace_ar.png` |
| B-P2-3 | B | B-4 | P2 | Admin review action | Seeded correction reason/history content remains French | `SANAD_phase4_batch1c_run2_B4_admin_review_action_ar.png` |
| B-P2-4 | B | B-5 | P2 | OH coordination detail | Seeded timeline/author content remains French | `SANAD_phase4_batch1c_run2_B5_oh_coordination_detail_ar.png` |
| B-P2-5 | B | B-6 | P2 | Surveillance dashboard | Far-right filter options clip horizontally | `SANAD_phase4_batch1c_run2_B6_surveillance_dashboard_ar.png` |
| B-P2-6 | B | B-7 | P2 | Prevention register | Horizontal filter row clips at the edges | `SANAD_phase4_batch1c_run2_B7_prevention_register_ar.png` |
| B-P2-7 | B | B-7 | P2 | Prevention register | Seeded CAPA titles/summaries include English/French text | `SANAD_phase4_batch1c_run2_B7_prevention_register_ar.png` |
| B-P2-8 | B | B-8 | P2 | Prevention detail | Seeded title/rationale/history content remains English | `SANAD_phase4_batch1c_run2_B8_prevention_detail_ar.png` |
| B-P2-9 | B | B-8 | P2 | Prevention detail | Some label/value boundaries visually run together | `SANAD_phase4_batch1c_run2_B8_prevention_detail_ar.png` |
| B-P2-10 | B | B-10 | P2 | Admin review queue | Demo-role descriptor remains French | `SANAD_phase4_batch1c_run2_B10_admin_review_queue_ar.png` |
| B-P2-11 | B | B-10 | P2 | Admin review queue | Rightmost filter pill is edge-clipped | `SANAD_phase4_batch1c_run2_B10_admin_review_queue_ar.png` |

## H. Out-of-scope items (confirmed)

- TalkBack / screen-reader testing (deferred by project owner).
- 1.3× and 2.0× font scale (deferred by project owner).
- Screens outside the 20-cell matrix.

## I. Remaining open items from prior batches

- Batch 2 exposed-professional follow-up coordination status projection gap remains open (PASS/PARTIAL; not a security failure), scheduled after Batch 1C Run 2.
- The A-7 coordination reason right-edge clipping remains a P2 observation.
- A-8/B-6 role-map discrepancy: the surveillance dashboard was available to `quality_staff`, not `oh_professional`; `quality_staff` inspection was explicitly approved for this run.

## J. Automated baseline (carried forward, not re-run)

- Jest: 71/71 suites · 1,484/1,484 tests · 0 snapshots.
- TypeScript typecheck: exit 0.
- ESLint: 0 errors · 386 warnings (pre-existing).
- `git diff --check`: PASS.

## K. Files created by this batch

The following screenshot files were created; SHA-256 values are recorded for each:

| Path | SHA-256 |
|---|---|
| `evidence\SANAD_phase4_batch1c_run2_A1_workspace_dark.png` | `5454341FFB28E74426BE3BBCB2E2D0C855A7091AD980C8EC094FE6AA9996ED53` |
| `evidence\SANAD_phase4_batch1c_run2_A2_declaration_list_dark.png` | `BB63C2B9752D5BCAD3DCB172EE8CCF17F2783F95A4EC6DC55C76499D4D98831D` |
| `evidence\SANAD_phase4_batch1c_run2_A3_declaration_form_dark.png` | `70074F3AAF6578538CE94FDC17672B5BE0278C45C00374FEA2D77695E8E899DA` |
| `evidence\SANAD_phase4_batch1c_run2_A4_notification_centre_dark.png` | `A87185F8B0D05801F68C689886D2274854AF649805A69A88BB1150591948D4C2` |
| `evidence\SANAD_phase4_batch1c_run2_A5_admin_review_queue_dark.png` | `FA610386634F63F6EC03B5EF21921BB609881C09A2EA8E46E68727D4FD4408E8` |
| `evidence\SANAD_phase4_batch1c_run2_A6_admin_review_action_dark.png` | `72A2F4834B0FEE96EF5BD29994676AC8BF36950E32B9F3DF2F4D213DF39F54A4` |
| `evidence\SANAD_phase4_batch1c_run2_A7_oh_coordination_detail_dark.png` | `028E3B13A99848DA1512F21A25FBB079AFCCCB00C58FBC561CD91226454B3315` |
| `evidence\SANAD_phase4_batch1c_run2_A8_surveillance_dashboard_dark.png` | `FD2F423B7EF4240A2344DD3624E53561F7CD1D1195284003F9C9E82E588A15E5` |
| `evidence\SANAD_phase4_batch1c_run2_A8_surveillance_dashboard_metrics_dark.png` | `071DD22F941E00B759D74647EAA1C550A0DB97CD8BF3545F9965E875D8B4F4C7` |
| `evidence\SANAD_phase4_batch1c_run2_A9_prevention_register_dark.png` | `C774F338F04FCF71F5DCB0653FEF9043A6EA2872C978F5E6AE77991DC9A2B521` |
| `evidence\SANAD_phase4_batch1c_run2_A10_prevention_detail_dark.png` | `8A6EA743485FBC9FC1BC2376E3573A9CEDBBB10B7FADB89229476FE0F376AE54` |
| `evidence\SANAD_phase4_batch1c_run2_B1_workspace_ar.png` | `B2D621E220ABBDA94A2672879FE2DCBF7F42AFAE24C8B0321AD9699F8C72FF62` |
| `evidence\SANAD_phase4_batch1c_run2_B2_declaration_list_ar.png` | `9ED566CD74BA74B0AF1C605EEA249319E3E4BBE3752026C529DF898390BABFA7` |
| `evidence\SANAD_phase4_batch1c_run2_B3_declaration_form_ar.png` | `9A83FBB5CE473AF45E7CD337757BDD22205657977EA0148A362ED36EA95C40A1` |
| `evidence\SANAD_phase4_batch1c_run2_B4_admin_review_action_ar.png` | `615D6202886E72E2D93F7CE1FBF1B6F12676025E2F16E7CE5316E288819BB703` |
| `evidence\SANAD_phase4_batch1c_run2_B5_oh_coordination_detail_ar.png` | `9631C0C14491673A71FC1A8BD23F8C67277605CA74304F346AD91E0B4DBCCF9F` |
| `evidence\SANAD_phase4_batch1c_run2_B6_surveillance_dashboard_ar.png` | `6A8F841B8EC719E4BE8FAE2CF9C84A47571249B32F11A98D89D9F954C2627FF8` |
| `evidence\SANAD_phase4_batch1c_run2_B6_surveillance_metrics_ar.png` | `7215954081CA7FBE6B5FCF4C8FE8FAC217D85D53E5DCF8B7383678C9A6480AB9` |
| `evidence\SANAD_phase4_batch1c_run2_B7_prevention_register_ar.png` | `7081C1AD79E4A56AE9DA2A0A34432BBE886F961167F5D0717DC813DD1EB95235` |
| `evidence\SANAD_phase4_batch1c_run2_B8_prevention_detail_ar.png` | `4D27ABB138B1FD94F72F3C304C0F1BD78CA4E52DEE371B99C3346F5C6B339EDF` |
| `evidence\SANAD_phase4_batch1c_run2_B9_notification_centre_ar.png` | `BE1A1FA89CC20DA922D7E4E8888E01ED387C623805FAF5FDCDACE1AB30D87869` |
| `evidence\SANAD_phase4_batch1c_run2_B10_admin_review_queue_ar.png` | `D1DC938FEE43937E74128851D0BE8ED787F82C08D812F1C327760C92446EA433` |

Final report: `docs\SANAD_PHASE4_BATCH1C_RUN2_DARK_ARABIC_VISUAL_MATRIX_REPORT.md`.

## L. Files modified by this batch

**NONE.** No tracked file, source, test, configuration, Android project file, APK, or prior report/evidence file was modified. Only the 22 run-specific screenshots and this final report were created.

## M. Final disposition

**PASS.** All 20 cells were visited, with 0 P0 and 0 P1 defects. The logged P2 items concern filter-edge clipping, seeded demonstration text not fully translated, and a few label/value spacing issues; no workflow-blocking visual defect was observed. The surveillance-role substitution is documented. The emulator was left in light mode with the in-app locale restored to Français and system locale unchanged. The run is ready for the next phase: Batch 2 projection fix / Final Handover.
