# SANAD Phase 4 — Batch 1C: Dark Theme & Arabic RTL Visual Matrix Report

## A. Executive summary

**FAIL.** Sweep A stopped after cell A-3 when a P0 dark-theme contrast defect was confirmed; counts are P0: 1, P1: 0, P2: 1, P3: 0. Sweep B was not started because the stop condition was met; no Arabic defects were assessed (observed counts: P0: 0, P1: 0, P2: 0, P3: 0). Three screenshots were captured: A-1, A-2, and A-3. Remaining cells are explicitly untested.

## B. Repository & device baseline

| Item | Observed value |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD SHA | `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Git-status record count before work | 1124 |
| Emulator / AVD | `emulator-5554` / `l3andalib_2` |
| Device model | `sdk_gphone16k_x86_64` |
| API level | 36 |
| Resolution / density | 1220 × 2712 / 480 dpi |
| Font scale | 1.0 |
| System locale | `en-US` |
| Installed APK SHA-256 | `2BD2618242D5A2C25F6448BA8DF45D7B1B3A39D5119415DDEBED055648593260` |
| Installed app version | `0.1.0` |
| In-app locale at start | Français |

Initial status was saved outside the repository at `C:\Users\User\.copilot\session-state\548c076b-e93a-49c4-acd1-dafa1769ecc9\files\phase4-batch1c-initial-status.txt`. The count was 1124 before work and 1127 after the three permitted screenshots were created.

## C. APK verification

The installed base APK was pulled for verification and hashed as `2BD2618242D5A2C25F6448BA8DF45D7B1B3A39D5119415DDEBED055648593260`, matching the expected SHA-256. Re-install was not required. The temporary pulled copy was deleted after verification.

## D. Preflight checklist

- [x] Repository path exists and is accessible — PASS.
- [x] Branch is `migration/aes-guardian` — PASS.
- [x] HEAD is `490a302c3263c04d686ac85d0c96cc59220884ba` — PASS.
- [x] Full porcelain-v2 status snapshot captured; 1124 records — PASS.
- [x] Emulator `emulator-5554` is listed as a device and responds to `echo ok` — PASS.
- [x] `com.sanad` is installed; APK hash matches expected; no reinstall required — PASS.
- [x] Network settings restored: airplane mode off, Wi-Fi enabled (`1`), mobile data enabled (`1`) — PASS.
- [x] Font scale is 1.0 — PASS.
- [x] System locale is `en-US`; it was not changed — PASS.
- [x] In-app locale before Sweep A is French — PASS.
- [x] Initial system night mode was off — PASS.

## E. Sweep A — Dark Theme matrix

| Cell | Screen | Role | Screenshot filename | Verdict | Defects found (severity, description) |
|---|---|---|---|---|---|
| A-1 | Workspace / role selector | exposed_professional | `evidence/SANAD_phase4_batch1c_A1_workspace_dark.png` | PASS | None observed. |
| A-2 | Declaration list | exposed_professional | `evidence/SANAD_phase4_batch1c_A2_declaration_list_dark.png` | PASS | P2: rightmost `Clôturées` filter chip is clipped at the screen edge. |
| A-3 | New declaration form | exposed_professional | `evidence/SANAD_phase4_batch1c_A3_new_declaration_form_dark.png` | FAIL | P0: dark text on the dark form surface makes section and field labels effectively unreadable. |
| A-4 | Notification centre | exposed_professional | Not captured | NOT RUN | Stopped after confirmed P0. |
| A-5 | Admin review queue | admin_reviewer | Not captured | NOT RUN | Stopped after confirmed P0. |
| A-6 | Admin review action screen | admin_reviewer | Not captured | NOT RUN | Stopped after confirmed P0. |
| A-7 | OH coordination detail | oh_professional | Not captured | NOT RUN | Stopped after confirmed P0. |
| A-8 | Surveillance dashboard | oh_professional | Not captured | NOT RUN | Stopped after confirmed P0. |
| A-9 | CAPA list | quality_staff | Not captured | NOT RUN | Stopped after confirmed P0. |
| A-10 | Prevention register | quality_staff | Not captured | NOT RUN | Stopped after confirmed P0. |

### Dark mode mechanism

Android system dark mode was enabled with `cmd uimode night yes`. SANAD responded with mixed rendering: workspace and declaration-list surfaces rendered dark, while the declaration form showed dark content surfaces alongside light header/footer panels. The form's dark labels on its dark green surface triggered the P0 stop condition. No in-app dark-mode toggle was used. System light mode was restored with `cmd uimode night no` immediately after stopping.

## F. Sweep B — Arabic RTL matrix

Sweep B was not started because the required immediate-stop condition was met in Sweep A. Arabic locale was not selected; the in-app locale remained French.

| Cell | Screen | Role | Screenshot filename | Verdict | Defects found (severity, description) |
|---|---|---|---|---|---|
| B-1 | Workspace | exposed_professional | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-2 | Declaration list | exposed_professional | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-3 | New declaration form | exposed_professional | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-4 | Admin review action | admin_reviewer | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-5 | OH coordination detail | oh_professional | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-6 | Surveillance dashboard | oh_professional | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-7 | CAPA list | quality_staff | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-8 | Prevention register | quality_staff | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-9 | Notification centre | exposed_professional | Not captured | NOT RUN | Sweep stopped before Arabic checks. |
| B-10 | Admin review queue | admin_reviewer | Not captured | NOT RUN | Sweep stopped before Arabic checks. |

## G. Defect register

| ID | Sweep | Cell | Severity | Screen | Description | Screenshot |
|---|---|---|---|---|---|---|
| D-01 | A | A-3 | P0 | New declaration form | Dark labels on the dark green form surface are effectively unreadable (zero/near-zero visual contrast). | `evidence/SANAD_phase4_batch1c_A3_new_declaration_form_dark.png` |
| D-02 | A | A-2 | P2 | Declaration list | The rightmost `Clôturées` filter chip is clipped at the screen edge. | `evidence/SANAD_phase4_batch1c_A2_declaration_list_dark.png` |

## H. Out-of-scope items (confirmed)

- TalkBack (deferred by project owner)
- 2.0× font scale (deferred by project owner)
- 1.3× font scale (deferred by project owner)
- Any screen not in the matrix

## I. Remaining open items from prior batches

The exposed-professional follow-up status projection gap from Batch 2 remains open. Current classification: **PASS/PARTIAL — not a security failure.**

## J. Automated baseline (carried forward, not re-run)

- Jest: 71/71 suites · 1 477/1 477 tests
- TypeScript typecheck: exit 0
- ESLint: 0 errors · 386 warnings (pre-existing)
- `git diff --check`: PASS

## K. Files created by this batch

| Path | SHA-256 |
|---|---|
| `evidence/SANAD_phase4_batch1c_A1_workspace_dark.png` | `CF7EFB170506BD42A171E97749617A9F6AE7ED2715E6E5CDCE88824391B7EAED` |
| `evidence/SANAD_phase4_batch1c_A2_declaration_list_dark.png` | `6725734E6CD34FC09E82B2E6F32D0193F947FA4ABF6B0476FAAC4E79A112F5B3` |
| `evidence/SANAD_phase4_batch1c_A3_new_declaration_form_dark.png` | `9E622B63B51330CBA6062EC05A02ABDF00DAA800D0156A51370C5FCDF4636A37` |
| `docs/SANAD_PHASE4_BATCH1C_DARK_ARABIC_VISUAL_MATRIX_REPORT.md` | Self-hash is provided in the completion handoff to avoid a self-referential hash entry. |

## L. Files modified by this batch

**NONE.** No source, dependency, test, Android project, APK, or pre-existing repository file was modified.

## M. Final disposition

**FAIL.** A P0 dark-theme text-contrast defect was confirmed on A-3, so execution stopped immediately. Sweep A is incomplete after A-3; Sweep B was not started. System light mode was restored. No remediation was attempted.
