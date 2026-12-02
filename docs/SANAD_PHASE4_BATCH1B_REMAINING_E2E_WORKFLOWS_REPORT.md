# SANAD Phase 4 — Batch 1B: Remaining E2E Workflows Report

## A. Executive summary

**Disposition: FAIL with remaining workflow defects.** Batch 1B completed repository/device preflight and verified the exposed-professional correction/resubmission, administrative review transition, persistence of `AES-2026-661430`, privacy isolation for the exposed role, the seeded OH lifecycle and private follow-up event, surveillance date/range/reset behavior, the `tech_admin` navigation boundary, offline force-stop persistence for the declaration and OH coordination records, and emulator network restoration.

The two required creation/lifecycle workflows were not verified because of app defects:

- Admin review queue did not provide a visible route to `DeclarationDetailsScreen` or the `CreateCoordinationScreen`; no new OH coordination was created for `AES-2026-661430`.
- Both attempts to create a synthetic CAPA returned `Impossible d'enregistrer l'action. Vos informations restent disponibles.` No generated `CAPA-...` reference, lifecycle transition, or completed action was produced.

No source files were modified, no APK was rebuilt, and no existing evidence or report file was overwritten.

## B. Repository & device baseline

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Emulator: `emulator-5554`, AVD `l3andalib_2`, `sdk_gphone16k_x86_64`, API 36
- Resolution/density: 1220x2712, 480 dpi
- Initial settings: font scale 1.0, night mode off, locale en-US, accessibility services disabled
- Installed package: `com.sanad` version 0.1.0
- Installed APK SHA-256: `B5004D93D8D474E0E8EAB2939DC4EB7E6A7AC1ABC7B7A47C87D91B4F340FF6A6`
- Initial offline state: airplane mode on, Wi-Fi off, mobile data off
- Initial Git porcelain status: 874 records

The installed APK hash matched the accepted remediation APK evidence, and the preflight branch/HEAD matched the requested baseline.

## C. Source & artifact scope

No application source, test, localization, manifest, Gradle, dependency, APK, or Android artifact was changed.

Unique evidence artifacts were created only under `evidence/` with the prefix `SANAD_phase4_batch1b_`. The Batch 1B work produced 161 evidence files. Key artifact groups include:

- `SANAD_phase4_batch1b_initial_*`
- `SANAD_phase4_batch1b_correction_*`
- `SANAD_phase4_batch1b_admin_*`
- `SANAD_phase4_batch1b_oh_*`
- `SANAD_phase4_batch1b_capa_*`
- `SANAD_phase4_batch1b_quality_surveillance_*`
- `SANAD_phase4_batch1b_tech_admin_*`
- `SANAD_phase4_batch1b_exposed_*`
- `SANAD_phase4_batch1b_role_picker*`

This report is the only new file under `docs/`.

## D. On-device E2E workflow & role-boundary matrix

| Stage | Result | Evidence / observed state |
|---|---|---|
| Exposed correction response | PASS | Correction notification opened `CorrectionResponseScreen`; synthetic response “Synthetic correction response: confirmed unit details” was submitted; declaration list showed “Réponse transmise.” |
| Admin resubmission review | PASS | Admin received “Réponse à la correction transmise.” Review detail showed the response and review history; “Transmission hiérarchique vérifiée” saved and queue showed `AES-2026-661430` in “En révision.” |
| Declaration persistence after restart | PASS | Exposed follow-up list displayed `AES-2026-661430` in “En révision” after force-stop/relaunch; detail preserved the “En révision” status. |
| Admin coordination creation | FAIL/BLOCKED | No visible route from `AdminReviewQueueScreen` to `DeclarationDetailsScreen` or coordination creation. No new coordination was created for `AES-2026-661430`. |
| OH seeded lifecycle | PASS | Existing `AES-2026-DEMO-03` coordination was acknowledged, received follow-up event `PRIVATE-OH-NOTE-CHECK`, and was changed to “Suivi terminé.” |
| OH persistence after restart | PASS | OH completed tab showed 2 completed coordinations after force-stop/relaunch, including `AES-2026-DEMO-03`; detail retained “Suivi terminé” and the private event text. |
| Exposed OH privacy boundary | PASS | Exposed detail for `AES-2026-661430` reported “Aucun suivi de santé au travail enregistré.” The private note `PRIVATE-OH-NOTE-CHECK` was absent. |
| Quality CAPA creation | FAIL | First and second synthetic CAPA submissions returned the recoverable generic error “Impossible d'enregistrer l'action. Vos informations restent disponibles.” No `CAPA-...` reference or operation row was produced. |
| Quality CAPA lifecycle/counts | BLOCKED | Could not verify `proposed` → `in_progress` → `completed`, completion note, or created-action counts because creation did not complete. Post-restart quality workspace retained 5 existing actions and showed no synthetic addition. |
| Surveillance valid range | PASS | Valid range 2026-01-01 through 2026-12-31 retained values and produced a 7/7 declaration filter count. |
| Surveillance reversed range | PASS (retention/zero match) | Reversed range 2026-12-31 through 2026-01-01 remained retained and produced 0/7 declarations with “Aucune donnée temporelle sur la période sélectionnée.” |
| Surveillance filter reset | PASS | Reset action restored empty date fields and the unfiltered surveillance state. |
| `tech_admin` boundary | PASS | `tech_admin` home showed only Accueil and Profil navigation; no notification bell/feed or clinical/AES tabs; active role remained “Administrateur technique.” |
| French branding | PASS | Welcome and app screens retained SANAD, `Déclarer. Suivre. Prévenir.`, no RespiraCare text was observed. |
| Offline process restart | PASS/PARTIAL | Declaration status and seeded completed OH coordination persisted. CAPA persistence was not achieved because creation remained blocked. |

## E. Defect ledger

### Defect 1 — Admin coordination navigation not visible

- **Severity:** High
- **Reference:** `AES-2026-661430`
- **Observed:** Admin review queue routed to `AdminReviewActionScreen`, and no visible action led to `DeclarationDetailsScreen` or `CreateCoordinationScreen`.
- **Impact:** Required admin-to-OH coordination creation could not be executed through the established UI.
- **Source modification:** None.
- **Evidence:** `SANAD_phase4_batch1b_admin_*` captures and UIAutomator dumps.

### Defect 2 — CAPA durable creation fails twice

- **Severity:** High
- **Observed:** Two synthetic create attempts, including `Batch1B-Offline-CAPA`, returned “Impossible d'enregistrer l'action. Vos informations restent disponibles.” The database snapshot showed no matching new prevention action and no operation row.
- **Impact:** No generated CAPA reference, lifecycle transition, overview/register count, or restart persistence can be verified.
- **Source modification:** None.
- **Evidence:** `SANAD_phase4_batch1b_capa_*`, including form, retry, error, and result captures.

No `FATAL EXCEPTION`, `ANR in com.sanad`, or unhandled React Native JS error was found in the final logcat scan.

## F. Validation evidence

- Offline preflight and network checks were performed with `adb`.
- Resubmission, review, OH, surveillance, role, privacy, and force-stop behaviors were captured with paired PNG/XML evidence.
- OH private event evidence: `SANAD_phase4_batch1b_oh_detail_postrestart.xml`.
- Exposed privacy evidence: `SANAD_phase4_batch1b_exposed_privacy_postrestart.xml`.
- Tech boundary evidence: `SANAD_phase4_batch1b_tech_admin_boundary.xml`.
- Declaration persistence evidence: `SANAD_phase4_batch1b_exposed_declaration_detail_postrestart.xml`.
- Quality post-restart evidence: `SANAD_phase4_batch1b_quality_postrestart4.xml`.
- Final logcat scan matched no fatal or app-level JS error signatures.
- Emulator restoration: airplane mode 0, `wifi_on` 1, mobile data 1; Wi-Fi and mobile network agents were visible in `dumpsys connectivity`.
- Repository HEAD remained `490a302c3263c04d686ac85d0c96cc59220884ba`.

## G. Limitations and unresolved issues

- Batch 1C remains intentionally deferred: Dark theme, Arabic RTL, and 2.0x font-scale visual matrix.
- TalkBack, reduced-motion, and physical-handset acceptance remain out of scope.
- The required new OH coordination for `AES-2026-661430` was not created.
- The required synthetic CAPA was not created or transitioned.
- The reported valid/reversed surveillance behavior was verified through filters and result counts; it did not include the deferred visual/localization matrix.

## H. Repository preservation

- Initial porcelain status: 874 records.
- Final porcelain status after evidence/report creation: 1036 records.
- Final status count includes 161 evidence files plus this report; no initial path was removed.
- Direct set comparison of initial and final status showed 0 removed initial paths and 161 new evidence additions before this report.
- No tracked file was modified.
- No pre-existing untracked file was removed.
- No stage, commit, push, fetch, branch switch, reset, clean, stash, or source edit occurred.
- `git diff --check` returned only a line-ending normalization warning for `src/features/aes-guardian/prevention-date-format.ts`; no defect output or patch was introduced.

## I. Final verdict

**FAIL**

Batch 1B has a verified PASS for correction/resubmission, admin review, declaration persistence, OH lifecycle/privacy/persistence, surveillance filtering/reset, `tech_admin` boundary, and network restoration. It remains FAIL only because the mandatory new OH coordination and durable CAPA creation/lifecycle workflows are blocked at the device level.

## J. Next step

Targeted remediation is required for the CAPA creation durable-operation failure and the missing admin coordination route. After source remediation, rerun the affected device workflows offline and execute **Phase 4 — Batch 1C: Dark Theme, Arabic RTL & 2.0x Font-Scale Visual Matrix**.
