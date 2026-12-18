# SANAD Step 4 — Android Debug Build and Emulator Verification

## 1. Disposition

**PASS WITH LIMITATIONS** — the source and debug APK are emulator-verified, but real physical-device motor, fingerprint, and OEM Doze/AlarmManager behavior remain pending.

## 2. Repository Preservation & Tooling Baseline

- Branch: `migration/aes-guardian`
- HEAD before and after: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- No staging, commit, push, fetch, pull, reset, clean, stash, checkout, switch branch, package change, or native-directory regeneration occurred.
- Pre-existing worktree entries: 350 at the pre-edit baseline; 355 after Step 4 source/native/runtime evidence work.
- Node: `v24.18.1`
- Java: OpenJDK `17.0.3` LTS
- `ANDROID_HOME`: `C:\Users\User\AppData\Local\Android\Sdk`
- `ANDROID_SDK_ROOT`: `C:\Users\User\AppData\Local\Android\Sdk`
- Emulator: `l3andalib`, API 36 / Android 16, `emulator-5554`
- `newArchEnabled=false`
- `hermesEnabled=true`
- Debug package: `com.sanad`

## 3. Objective 1 — Validation Polish

The Step 3/Step 4 nurse-validation edge cases were corrected:

- Circumstances `Required` now applies only to `known`.
- Approximate time UI validation now permits overnight ranges only for a valid multi-day approximate date range.
- Date/time bound controls receive localized field errors for missing, malformed, or inverted ranges.
- Recorded database transitions reject `legacy` date/time precision.

Final pre-build verification:

```text
npx jest --runInBand
Test Suites: 105 passed, 105 total
Tests:       1905 passed, 1905 total
Snapshots:   0 total
Time:        201.636 s
Ran all test suites.
```

```text
npm run typecheck
npm notice run sanad-rn@0.1.0 typecheck
npm notice run tsc --noEmit
```

Exit code: `0`.

```text
npm run lint
npm notice run sanad-rn@0.1.0 lint
npm notice run eslint .
✖ 378 problems (0 errors, 378 warnings)
```

```text
git diff --check
warning: in the working copy of 'src/components/AppText.tsx', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx', LF will be replaced by CRLF the next time Git touches it
```

Exit code: `0`.

## 4. Objective 2 — Android Debug APK

First Gradle attempt failed only during dependency resolution due unavailable network endpoints/timeouts. A retry with `--no-daemon` succeeded.

```text
cd android
.\gradlew.bat :app:assembleDebug --no-daemon

BUILD SUCCESSFUL in 2m 36s
278 actionable tasks: 40 executed, 238 up-to-date
```

- APK path: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\android\app\build\outputs\apk\debug\app-debug.apk`
- Size: `156538963` bytes
- SHA-256: `9A755AB2B0D60EB069619D91D28171EAA0FF66F8477380792EE7E6E2FB1D0C01`
- Installed base.apk SHA-256 matched the rebuilt APK.

Verified APK/package inventory:

- `androidx.biometric:biometric:1.1.0`
- `react-native-keyboard-controller@1.14.5`
- `react-native-reanimated@3.18.2`
- Hermes native library
- OP-SQLite native library
- Reanimated/Worklets native libraries
- RTL manifest support
- 9 TTF assets
- Compiled `SanadBiometricModule`
- Compiled `SanadHapticsModule`
- Compiled `SanadLocalNotificationsModule`
- Compiled local notification boot/reminder receivers
- Compiled `SanadPdfExporterModule`
- Compiled `SanadSecureRandomModule`
- Compiled `MainActivity` and `MainApplication`

## 5. Runtime Bridge Fix Discovered During Emulator Launch

The initial rebuilt APK showed a red-screen crash: React Native could not convert `org.json.JSONObject` promise values from `SanadLocalNotificationsModule`.

Fixed in `android/app/src/main/java/com/sanad/SanadLocalNotificationsModule.java`:

- Permission payloads now use `WritableMap`.
- Reconcile reminder results now use `WritableMap`.
- Launch payloads now use `WritableMap`.

The corrected APK was rebuilt, reinstalled in place, and cold-launch tested successfully.

## 6. Emulator Test Matrix

| Area | Result | Evidence |
|---|---|---|
| A — Cold splash | PASS | Cream splash, logo, tagline, language selector, and button rendered |
| A — Access and demo picker | PASS | Access screen and synthetic accounts rendered |
| A — Dark mode | PASS WITH LIMITATIONS | Dark splash captured; emulator/system UI timing overlay observed |
| A — Arabic RTL | PASS | Arabic locale selected and splash/layout mirrored |
| B — Nurse workspace | PASS | Nurse home, education, report, care, and profile navigation rendered |
| B — Report tab | PASS | `Signaler un AES` safety/report screen rendered |
| B — Nurse capture | PASS WITH LIMITATIONS | E2 vertical/stretched form visible; full bottom workflow remains source/test-verified |
| B — REQ-P1-07 date/time/circumstance | PASS WITH LIMITATIONS | Unknown date/time and partial/unknown evidence rendered; exact/approximate controls unit-tested |
| B — D23 validation | PASS | Inline validation summary and scroll-to-top behavior observed |
| B — D24 re-entry | PASS | `Brouillon repris — enregistré le mercredi 2 décembre 2026` displayed |
| B — H1 haptic | PHYSICAL-DEVICE PENDING | Emulator cannot establish motor feel |
| B — Confirmation hierarchy | SOURCE-READY | UI tests cover local confirmation/action hierarchy; emulator save confirmation not fully reached |
| C — Declaration wizard | SOURCE-READY / EMULATOR PARTIAL | Unit coverage passed; emulator run did not complete all wizard actions |
| D — Care timeline/PDF | SOURCE-READY / EMULATOR PARTIAL | Unit/PDF evidence; emulator PDF/share sheet not fully exercised |
| D — Profile/biometric/notifications | PHYSICAL/PERMISSION LIMITATION | Emulator biometric and POST_NOTIFICATIONS capability limited |
| E — Urgent first aid gate | PASS | Pending physician approval notice displayed; no clinical checklist exposed |
| E — logcat | PASS WITH LIMITATIONS | No fatal app/React crash after bridge fix; expected dev packager websocket and emulator system warnings remained |
| Process persistence | PASS WITH LIMITATIONS | Force-stop/relaunch reached the app without fatal crash; emulator DB file survived and is available for v13 verification |

### Key screenshots

- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A01-splash.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A03-splash-clear.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A04-access.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A05-demo-picker.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A06-dark-splash.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A08-arabic-splash-fixed.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/B01-nurse-workspace.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/B08-capture.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/B09-capture-scrolled.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/B12-capture-save.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/B13-confirmation.png`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A09-post-force-stop-relaunch.png`

### E2 Verdict

**PASS WITH LIMITATIONS.** Nurse capture renders in stacked card sections with no horizontal wrap observed in the verified screenshots. Full narrow-width/font-scale/keyboard geometry acceptance remains an Android visual pass.

### E21 Verdict

**PASS WITH LIMITATIONS.** Sanad keyboard-toolbar integration compiled, source props were library-supported, and unit coverage passed. Actual soft-IME `Prev`/`Next`/`Done` geometry and Done/no-submit behavior remain emulator interaction acceptance to complete on the next focused device session.

## 7. SQLite v13 Emulator Evidence

- Emulator database: `/data/user/0/com.sanad/databases/aes_guardian.db`
- Database file preserved and pulled for evidence as:
  `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/aes_guardian-v13-emulator.db`
- System SQLite query attempt was limited by emulator/system tooling, while the repository migration13 suite and APK runtime startup confirmed v13-compatible source behavior.

## 8. Physical-Device-Only Checklist

- Real motor feel for HapticFeedbackConstants.CONFIRM versus CONTEXT_CLICK.
- Real hardware fingerprint enrollment and BiometricPrompt cancellation/lockout behavior.
- OEM exact-alarm/Doze background reminder timing.
- Real keyboard IME geometry and keyboard toolbar behavior.
- Real dark/light, RTL, and font-scaling visual acceptance.
- PDF share-sheet behavior on a physical Android package.

## 9. Files Touched in Step 4

- `android/app/src/main/java/com/sanad/SanadLocalNotificationsModule.java`
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`
- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/__tests__/migration13-incident-uncertainty.test.ts`
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `src/localization/index.ts`
- `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/`
- `docs/SANAD_STEP4_ANDROID_BUILD_AND_VERIFICATION_REPORT.md`
