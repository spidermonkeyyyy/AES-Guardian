# SANAD Phase 4 — Batch 2: Coordination and CAPA Remediation Report

## A. Executive summary

**Disposition: PASS WITH LIMITATIONS.** Batch 2 implemented and verified both targeted remediations:

- `admin_reviewer` now has a localized, role-authorized **Initier un suivi SST** action on `AdminReviewActionScreen`, navigating to `createCoordination` with the declaration ID.
- Android Hermes now obtains CAPA operation entropy from an in-project `java.security.SecureRandom` React Native native module. The existing fail-closed Node/Jest contract remains intact; no `Math.random()` or timestamp-derived fallback was introduced.

On-device offline verification passed:

- Admin created OH coordination `AES-2026-DEMO-01`.
- OH professional acknowledged it, recorded `PRIVATE-OH-BATCH2-CHECK`, and completed the coordination.
- Exposed professional did not see `PRIVATE-OH-BATCH2-CHECK`.
- Quality staff created `CAPA-2026-59813` (`Batch2-Offline-CAPA`) using real Android SecureRandom entropy.
- The CAPA transitioned `proposed` -> `in_progress` -> `completed`.
- The overview updated from 5 actions to 6 total, 3 completed, 2 in progress, 1 cancelled.
- Both the OH coordination and CAPA survived real offline `am force-stop` process restarts.

One limitation remains: the exposed-professional follow-up tab for `AES-2026-DEMO-01` showed “Aucun suivi de santé au travail enregistré” after the coordination was completed. The private note was not exposed, but the coordination status/milestone projection was not visible under this verification path.

## B. Repository & device baseline

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Initial Git porcelain status: 1036 records
- Emulator: `emulator-5554`, AVD `l3andalib_2`, `sdk_gphone16k_x86_64`, API 36
- Installed package: `com.sanad`
- Offline remediated APK: `evidence/SANAD_phase4_batch2_debug.apk`
- APK SHA-256: `2BD2618242D5A2C25F6448BA8DF45D7B1B3A39D5119415DDEBED055648593260`
- Gradle build: `BUILD SUCCESSFUL in 3m 13s`
- Emulator network restored: airplane mode 0, Wi-Fi 1, mobile data 1

## C. Implementation

### Defect 1: Admin OH coordination route

Added a localized 48dp-class `AesButton` to `AdminReviewActionScreen` for eligible declaration statuses:

- `submitted`
- `under_review`
- `resubmitted`

The button is shown only when `canCoordinate(reviewerContext)` is true and routes to:

- route: `createCoordination`
- parameter: `{ declarationId: declaration.id }`

Modified files:

- `src/features/aes-guardian/screens/AdminReviewActionScreen.tsx`
- `src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx`

### Defect 2: Android Hermes CAPA entropy

Added a minimal Android native module using `java.security.SecureRandom`:

- `android/app/src/main/java/com/sanad/SanadSecureRandomModule.java`
- `android/app/src/main/java/com/sanad/SanadSecureRandomPackage.java`
- `android/app/src/main/java/com/sanad/MainApplication.java`

Updated `src/core/database/capa-operation-utils.ts` to use the native bridge only after web crypto APIs have been exhausted. The native bridge:

- returns 16 or more cryptographically random bytes from `SecureRandom`
- rejects missing, malformed, or all-zero output
- still rejects invalid UUIDv4 output
- never falls back to `Math.random()`, timestamps, or predictable identifiers

Updated tests:

- `src/core/database/__tests__/capa-operation-entropy.test.ts`

The existing fail-closed entropy tests and idempotency tests were not weakened.

## D. On-device E2E re-verification matrix

| Workflow stage | Result | Exact evidence |
|---|---|---|
| Remediated admin route | PASS | `evidence/SANAD_phase4_batch2_admin_review_action_bottom.xml/png` |
| Admin create coordination | PASS | `SANAD_phase4_batch2_admin_create_coordination.xml/png`, `SANAD_phase4_batch2_admin_coordination_confirm.xml/png` |
| Coordination created | PASS | `AES-2026-DEMO-01`, created through the `createCoordination` route |
| OH pending acknowledgement | PASS | `SANAD_phase4_batch2_oh_queue.xml/png` |
| OH acknowledged | PASS | `SANAD_phase4_batch2_oh_acknowledged.xml/png` |
| OH private follow-up | PASS | `SANAD_phase4_batch2_oh_private_note_entered.xml/png` |
| OH completed | PASS | `SANAD_phase4_batch2_oh_completed.xml/png`, private note `PRIVATE-OH-BATCH2-CHECK` |
| Exposed privacy boundary | PASS/PARTIAL | `SANAD_phase4_batch2_exposed_privacy.xml/png`; private note absent, but coordination status projection showed no coordination |
| CAPA created | PASS | `SANAD_phase4_batch2_capa_result.xml/png`; `CAPA-2026-59813` |
| CAPA proposed | PASS | `SANAD_phase4_batch2_capa_detail_proposed.xml/png` |
| CAPA in progress | PASS | `SANAD_phase4_batch2_capa_detail_in_progress.xml/png`; audit transition `proposed -> in_progress` |
| CAPA completed | PASS | `SANAD_phase4_batch2_capa_detail_completed.xml/png`; synthetic completion note |
| CAPA register completed filter | PASS | `SANAD_phase4_batch2_capa_register_completed.xml/png` |
| CAPA overview counts | PASS | `SANAD_phase4_batch2_capa_overview_completed.xml/png`; total 6, proposed 0, in progress 2, completed 3, cancelled 1 |
| CAPA offline force-stop persistence | PASS | `SANAD_phase4_batch2_capa_register_postrestart.xml/png`, `SANAD_phase4_batch2_capa_detail_postrestart.xml/png` |
| OH offline force-stop persistence | PASS | `SANAD_phase4_batch2_oh_completed_postrestart.xml/png`, `SANAD_phase4_batch2_oh_detail_postrestart.xml/png` |

## E. Validation evidence

- Focused Jest: 2 suites passed, 20 tests passed.
- Full Jest: 71 suites passed, 1477 tests passed.
- TypeScript: `npm run typecheck` exit 0.
- ESLint: targeted changed-file lint exit 0 with warnings only.
- `git diff --check`: exit 0; only the pre-existing line-ending normalization warning was emitted for `prevention-date-format.ts`.
- Android APK build: `BUILD SUCCESSFUL`.
- APK install: `adb install -r` succeeded.
- Logcat: no `FATAL EXCEPTION`, `ANR in com.sanad`, or unhandled React Native JS error matches.
- Offline mode: airplane mode 1, Wi-Fi 0, mobile data 0.
- Restored mode: airplane mode 0, Wi-Fi 1, mobile data 1.

## F. Limitations and unresolved issues

- Exposed-professional follow-up showed “Aucun suivi de santé au travail enregistré” rather than a visible coordination milestone for `AES-2026-DEMO-01`. This is a status-projection limitation, while private OH note leakage was absent.
- Batch 1C Dark Theme, Arabic RTL, and 2.0× font-scale visual matrix remains pending.
- TalkBack, reduced-motion, and physical-handset testing remain deferred.

## G. Repository preservation

- Initial status: 1036 records.
- Final status: 1123 records.
- Initial-to-final set comparison: 0 removed pre-existing paths; 87 added Batch 1B/Batch 2 evidence and report paths plus build evidence.
- The batch added/modified the implementation files listed in Section C and unique `evidence/SANAD_phase4_batch2_*` artifacts.
- No stage, commit, push, fetch, branch switch, reset, clean, stash, or existing report/evidence overwrite occurred.
- `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\android\app\build\outputs\apk\debug\app-debug.apk` was backed up before rebuild and archived as the Batch 2 evidence APK.

## H. Final verdict

**PASS WITH LIMITATIONS**

The two High-severity Batch 1B defects were fixed and reverified on-device: admin OH coordination routing works, and Android Hermes CAPA creation succeeds using `SecureRandom` entropy and completes through durable lifecycle transitions with process-restart persistence.

The remaining exposed status-projection limitation does not leak the private note but should be corrected before the final product acceptance.

## I. Next step

Proceed to **Phase 4 — Batch 1C: Dark Theme, Arabic RTL & 2.0× Font-Scale Visual Matrix** on `SANAD_phase4_batch2_debug.apk`.
