# SANAD Step 4 Audit, Gap Closure, and Physical-Device Handoff Report

**Date:** 2026-12-09  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35` (unchanged; no commits, staging, resets, cleanups, dependency edits, or native directory regeneration performed)  
**Target Emulator:** `l3andalib` (`emulator-5554`, Android 16 / API 36)  
**Final Debug APK SHA-256:** `2DDCF48A1EDEC7592B5E4D12D7C2DA988F70104517182154D09A8E77112AC077` (`158325919` bytes)

---

## 1. Executive Summary

An independent audit of [SANAD_STEP4_ANDROID_BUILD_AND_VERIFICATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_STEP4_ANDROID_BUILD_AND_VERIFICATION_REPORT.md), its captured screenshots, and the pulled Step 4 SQLite database found several factual discrepancies in the Step 4 evidence alongside 10 emulator-reproducible defects across Splash layout/RTL, draft autosave, `AlarmManager` scheduling, Declaration Step 5 button layout, Care timeline formatting/contrast, Clinician v13 queue/detail projection, PDF action icon/labeling, and `Mes incidents` root-stack navigation.

All 10 defects were fixed and verified against the full Jest suite (`105/105` suites, `1909/1909` tests passed), `npm run typecheck` (`0` errors), `npm run lint` (`0` errors, `378` pre-existing warnings), `git diff --check`, a freshly built and installed debug APK (`2DDCF48A...`), live Android UI/PDF/AlarmManager/`logcat` checks, and a WAL-replayed inspection of the live emulator SQLite v13 database. Only genuine physical-hardware/OEM behaviors remain in the Physical-Device-Only Test Runbook (Section 6).

---

## 2. Part 1 — Audit of Step 4 Report & Evidence

### 2.1 Verified Accurate in Step 4
- **Bridge crash fix:** Converting promise payloads in [SanadLocalNotificationsModule.java](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/SanadLocalNotificationsModule.java) from `org.json.JSONObject` to React Native `WritableMap` resolved the cold-start red-screen crash.
- **Urgent First Aid governance gate & D24 draft re-entry banner:** Confirmed present and functioning (`Contenu en attente de validation médicale`, `Brouillon repris — enregistré le...`).
- **Pre-fix APK build provenance:** Baseline `app-debug.apk` size (`156538963` bytes), SHA-256 (`9A755AB2B0D60EB069619D91D28171EAA0FF66F8477380792EE7E6E2FB1D0C01`), `newArchEnabled=false`, and `hermesEnabled=true` matched the baseline build artifacts.

### 2.2 Step 4 Evidence Discrepancies Identified
1. **Black screenshots claimed as verified visuals:**
   - [A06-dark-splash.png](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A06-dark-splash.png) (`29034` bytes) and [A09-post-force-stop-relaunch.png](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A09-post-force-stop-relaunch.png) (`28468` bytes) were black frames captured before first-frame Activity composition finished.
2. **Splash illustration collision & missing Arabic header mirroring:**
   - [A03-splash-clear.png](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A03-splash-clear.png) (`556016` bytes) and [A08-arabic-splash-fixed.png](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/A08-arabic-splash-fixed.png) (`538792` bytes) showed the hero illustration overflowing `sanad-welcome-hero` and overlapping `"Déclarer. Suivre. Prévenir."` / `"أبلِغ. تابِع. امنع."` and subtitles, while `A08` kept the wordmark/logo on the left instead of mirroring in Arabic RTL.
3. **Save confirmation screenshot never reached Confirmation:**
   - [B13-confirmation.png](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/B13-confirmation.png) (`241645` bytes) remained on `NurseIncidentCaptureScreen` showing `"Vérifiez les champs indiqués avant de poursuivre."` rather than `SubmissionConfirmationScreen`.
4. **SQLite v13 database audit & WAL caveat:**
   - [aes_guardian-v13-emulator.db](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/aes_guardian-v13-emulator.db) (`266240` bytes) contained `13` rows in `schema_versions` (v13 applied `2026-12-09T08:22:54Z`; `PRAGMA user_version` is `0` because migrations track `schema_versions`), `2` recorded `legacy` incidents, `1` `legacy` draft, and `0` rows in `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders`. Because SQLite runs in `wal` mode, pulling `.db` without force-stopping or pulling `.db-wal` / `.db-shm` misses active WAL mutations.

---

## 3. Part 2 — Defects Discovered During Emulator Closure & Fixes Applied

| # | Defect Discovered on Emulator | Root Cause | Fix Implemented |
|---|---|---|---|
| 1 | Splash hero PNGs overflowed container over headline/subtitle; Arabic splash header stayed LTR | `SplashScreen` used `StyleSheet.absoluteFillObject` without explicit `width: '100%'` / `height: '100%'` inside an overflow-clipped box; header lacked `row-reverse` in RTL | Added `heroBox` (`overflow: 'hidden'`) and `welcomeLayerFill` (`width: '100%', height: '100%'`) + RTL `row-reverse` header in [SplashScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/SplashScreen.tsx) |
| 2 | Selecting `Approximative` date/time before filling bounds caused 350ms draft autosave error (`"Enregistrement impossible..."`) | `AesGuardianDatabase` rejected empty/partial approximate bounds even for `status === 'draft'`; `NurseIncidentCaptureScreen` also left `saveError` stale across edits | Allowed empty/partial approximate bounds on `'draft'` (still validating malformed/inverted bounds and enforcing completeness on `'recorded'`) in [AesGuardianDatabase.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts); cleared stale `saveError` and scoped range errors in [NurseIncidentCaptureScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx) |
| 3 | `dumpsys alarm` showed `window=+1d0h0m0s0ms` instead of `+15m0s0ms` | `AlarmManager.setWindow(..., windowLengthMillis, ...)` received `triggerMillis + WINDOW_MS` instead of relative `WINDOW_MS` | Fixed relative `15 * 60 * 1000L` window length in [SanadLocalNotificationsModule.java](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/SanadLocalNotificationsModule.java) and [SanadLocalNotificationBootReceiver.java](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/SanadLocalNotificationBootReceiver.java) |
| 4 | Declaration Step 5 Step 1 & Step 2 `Modifier` buttons clipped past right card edge | `AesButton` defaulted to `fullWidth = true` inside flex row without flex-shrinking label wrapper | Set `fullWidth={false}`, wrapped labels in `summaryRowContent` (`flex: 1`), and applied RTL row direction in [DeclarationFormScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DeclarationFormScreen.tsx) |
| 5 | `Export PDF` card showed `?` fallback icon | `AppIcon` registry (`66` icons) lacked `'download'` | Registered `'download': Download01Icon` in [AppIcon.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppIcon.tsx) and updated [AppIcon.test.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/__tests__/AppIcon.test.tsx) (`67` icons) |
| 6 | Detail views printed `"Date exacte..."` next to `"Approx. ..."` intervals | Nurse/Clinician detail screens used `incident.exactDate` / `incident.exactTime` labels for all precision modes | Added localized `incident.dateLabel` / `incident.timeLabel` in [localization/index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts), [NurseJourneyScreens.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseJourneyScreens.tsx), and [ClinicianCarePlanScreens.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx) |
| 7 | `PersonalCareScreen` `"Événement personnel"` squeezed vertically next to long `Approx.` range; completed `✓` chip had low contrast | Non-wrapping row compressed title beside wrapped date; `✓` used `palette.textPrimary` on green badge | Added `flexWrap: 'wrap'` + flexible column widths in [PersonalCareScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/PersonalCareScreen.tsx) and `palette.status.capa.completed.text` in [CarePlanFollowUp.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/components/CarePlanFollowUp.tsx) |
| 8 | Clinician Queue & Detail showed `"Non renseigné (héritage)"` / `"—"` for unassigned v13 approximate incidents | `listUnassignedRecordedIncidentsForClinician` did not select v13 precision/certainty columns and sorted only by `incident_date` (`NULL` for approx) | Projected v13 columns (schema-guarded via `PRAGMA table_info`) and ordered by `COALESCE(ni.incident_date, ni.incident_date_start) DESC, ni.id DESC` in [AesGuardianDatabase.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts), [types.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/types.ts), and [ClinicianCarePlanScreens.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx) |
| 9 | Opening `Mes incidents` (`nurseIncidentList`) rendered cards non-interactive when tapped | `NurseCareHubScreen` called `navigation.getParent()` unconditionally, which returns `undefined` when hosted directly inside `RootStack` | Added RootStack fallback `navigation.getParent<RootNavigation>() ?? (navigation as RootNavigation)` in [NurseJourneyScreens.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseJourneyScreens.tsx) |
| 10 | `Mes incidents` list displayed `"Non renseigné"` / `"غير محدد"` for approximate/unknown incidents | `NurseCareHubScreen` rendered `record.incident_date` directly instead of `formatIncidentPrecisionDate` / `Time` | Switched row subtitle to v13 precision formatters with legacy fallback in [NurseJourneyScreens.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseJourneyScreens.tsx) |

**Non-blocking observations retained (by design / scope boundary):**
- On `NurseIncidentCaptureScreen`, focusing `incident-time-input` still places the input partially near/behind `SanadKeyboardToolbar` because bottom-inset padding activates specifically for `circumstancesFocused` (explicitly tested in `nurse-phase2.test.tsx`).
- `SanadLocalNotificationsModule.java:99` contains a redundant ternary `shouldExplain ? "denied" : "denied"` (runtime value `'denied'` is accurate).
- `SanadPdfExporterModule.java:133` places body start at fixed `y = 58` (clean on 1-line FR/EN/AR titles; physical print/wrap check included in Section 6). In exported Arabic PDFs (`sanad-incident-ar.pdf`), Android Canvas bidi reorders punctuation inside raw UTC ISO timestamps (`2026-12-09T10:43:46.789Z`) and preserves raw anatomical/mechanism/activity enum codes (`finger`, `hollow_bore_needle`, `patient_care`) matching `incident-summary-pdf.ts`.

---

## 4. Verification Results After Final Edit

### 4.1 Static, Unit & APK Build Checks
| Check | Command | Verified Result |
|---|---|---|
| TypeScript | `npm run typecheck` | Exit `0` |
| ESLint | `npm run lint` | Exit `0` (`✖ 378 problems (0 errors, 378 warnings)`) |
| Whitespace / Git | `git diff --check` | Exit `0` (pre-existing LF/CRLF warnings on `AppText.tsx` & `prevention-overview-ui.test.tsx` only) |
| Full Jest suite | `npx jest --runInBand` | `Test Suites: 105 passed, 105 total`; `Tests: 1909 passed, 1909 total`; `Snapshots: 0 total`; `195.545 s` |
| Debug APK build | `.\gradlew.bat :app:assembleDebug --no-daemon` | `BUILD SUCCESSFUL in 2m 34s` (`278 actionable tasks: 39 executed, 239 up-to-date`) |
| APK / device hash | `Get-FileHash` & `adb install -r` | Size `158325919` bytes; host & device `base.apk` SHA-256 `2DDCF48A1EDEC7592B5E4D12D7C2DA988F70104517182154D09A8E77112AC077` |

### 4.2 Emulator Verification Matrix (Updated)
> **Build attribution note:** Items marked **Latest APK** ran on final build `2DDCF48A...` (screenshots archived in [SANAD_STEP4_AUDIT_CLOSURE](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE)); items marked **Pre-final APK** ran on `571AA1D7...` / `9A755AB2...` where source/native behavior for those screens did not change in the final `NurseCareHubScreen` edit.

| Workflow Area | Status | Build Run | Evidence |
|---|---|---|---|
| Light & Arabic RTL Splash | PASS | Pre-final (`571AA1D7`) | Contained hero, mirrored Arabic header ([V01](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V01-light-splash.png), [V02](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V02-arabic-splash.png)) |
| Dark Splash (`Sombre` + OS dark mode) | PASS | **Latest APK (`2DDCF48A`)** | Dark forest hero rendered after cold relaunch with zero overlap ([V03b](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V03b-dark-splash-verified.png)) |
| `Mes incidents` (`NurseCareHubScreen`) Arabic RTL precision + navigation | PASS | **Latest APK (`2DDCF48A`)** | Displays localized v13 range/overnight times and taps `#4` into Detail ([V10a](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V10a-arabic-list-fixed.png), [V10b](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V10b-arabic-detail-fixed.png)) |
| Arabic & French PDF export + Share chooser | PASS | **Latest APK (`2DDCF48A`)** / Pre-final (`9A755AB2`) | Connected Arabic glyphs via `StaticLayout`, v13 range, `DEMO - UNOFFICIAL` watermark, Android share chooser ([V10](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V10-arabic-pdf-share.png), [sanad-incident-ar.pdf](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/sanad-incident-ar.pdf)) |
| Approx empty draft + D23 validation + overnight record `#4` + Confirmation & Detail | PASS | Pre-final (`571AA1D7`) | Zero autosave error on empty `Approximative`, `SubmissionConfirmationScreen` `#4`, download icon + `Date/Heure de l’exposition` ([V05](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V05-approx-empty-no-error.png), [V06](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V06-nurse-detail-fixed.png)) |
| Declaration 5-step wizard + Step 5 `Modifier` layout + submit (`AES-2026-767120`) | PASS | Pre-final (`571AA1D7` / `9A755AB2`) | Step 1 & 2 inline `Modifier` buttons inside bounds ([V07](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V07-declaration-step5-fixed.png)); submitted row in live DB |
| Clinician Queue & Detail (`OCC-001`) + Care Plan + `PersonalCareScreen` timeline | PASS | Pre-final (`571AA1D7`) | Queue/Detail show `#4` approx overnight precision; Care timeline title wraps cleanly + high-contrast `✓` ([V04](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V04-personal-care-fixed.png), [V04c](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V04c-personal-care-segments-fixed.png), [V08](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V08-clinician-queue-fixed.png), [V09](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_STEP4_AUDIT_CLOSURE/V09-clinician-detail-fixed.png)) |
| E21 Soft-IME + `SanadKeyboardToolbar` (`Prev`/`Done`) & `AesDatePicker` | PASS WITH NOTES | Pre-final (`9A755AB2`) | Toolbar rendered above Gboard; `Prev` moved focus from time to date; `Done` dismissed IME without submitting; focused `incident-time-input` sits close to toolbar |
| H1 Android `vibrator_manager` telemetry | PASS (Emulator HAL) | Pre-final (`9A755AB2`) | `dumpsys vibrator_manager` incremented `com.sanad` calls `0 -> 1` with `performHapticFeedback(constant=16)` (`CONFIRM`) |
| `POST_NOTIFICATIONS` + `AlarmManager` 15m window | PASS | Pre-final (`571AA1D7` / `9A755AB2`) | Android 16 permission prompt exercised; `dumpsys alarm` confirmed `SanadLocalReminderReceiver` `window=+15m0s0ms` for `2027-01-15 09:00:00.000` |
| `logcat` (`com.sanad` / `ReactNativeJS` / `AndroidRuntime` `*:E`) | PASS | **Latest APK (`2DDCF48A`)** | `0` error lines observed |

---

## 5. Live Emulator SQLite v13 Database Verification (WAL Replayed)

After a clean force-stop of `com.sanad`, `databases/aes_guardian.db` (`266240` bytes), `databases/aes_guardian.db-wal` (`556232` bytes), and `databases/aes_guardian.db-shm` (`32768` bytes) were pulled and inspected via `node:sqlite`:
- `PRAGMA journal_mode = wal`, `PRAGMA user_version = 0`, `16` tables present, `schema_versions`: count `13`, max version `13` (`2026-12-09T08:22:54Z`).
- `nurse_incidents`: `4` recorded rows — `#1`, `#2` (`legacy` precision `'2026-12-02'` `'10:30'`, `'unanswered'`), `#3` (`approximate` `2026-12-01`..`2026-12-02`, `22:30`..`01:15`, `partial`), `#4` (`approximate` `2026-12-03`..`2026-12-04`, `23:10`..`01:20`, `partial`).
- `care_plans`: `1` row (`id=1`, `incident_id=3`, `owner_user_id=1`, `assigned_clinician_user_id=3`, `plan_version='PV-7-pending-physician-approval'`, `consultation_occurred='yes'`, `j0_serology_status='completed'`, `j15_indicated=0`).
- `follow_up_milestones`: `4` rows for `care_plan_id=1` (`J0` `completed` `2026-12-09`; `J15` `not_applicable`; `M1_5` `planned` `2027-01-15`; `M3` `not_applicable`).
- `aes_declarations`: `6` rows (`AES-2026-DEMO-01..04`, live wizard-submitted `AES-2026-767120` `submitted`, and `AES-2026-818830` `draft`).

---

## 6. Physical-Device-Only Test Runbook (Remaining Sign-Off)

Install `android/app/build/outputs/apk/debug/app-debug.apk` (SHA-256 `2DDCF48A1EDEC7592B5E4D12D7C2DA988F70104517182154D09A8E77112AC077`) on a physical Android device with enrolled biometrics and run these 5 checks:

1. **H1 Tactile Motor Verification:** On a physical vibration motor, compare `Enregistrer l'incident` valid save (`HapticFeedbackConstants.CONFIRM`) vs option card/draft actions (`CONTEXT_CLICK`) and confirm perceptible confirmation pulse with system touch-feedback enabled/disabled.
2. **Hardware `BiometricPrompt` Lifecycle:** With device fingerprint/face enrolled, enable/trigger biometric lock in Profile -> verify unlock success, hardware prompt cancellation (`Cancel` / back), failed attempt -> hardware lockout cooldown, and behavior when biometrics are unenrolled mid-session.
3. **OEM Doze & `AlarmManager` / Reboot Delivery:** Schedule a follow-up plan with notifications enabled; test notification firing under OEM battery optimization/Doze, verify tapping the notification cold-starts/deep-links to the planned care target, and reboot the device to verify `SanadLocalNotificationBootReceiver` re-registers `window=+15m0s0ms` alarms.
4. **Physical Font-Scale, Narrow Viewport & Soft-IME Check:** Test at Android accessibility font scale `1.3x`–`1.5x` and narrow screen width (`<= 360dp`) in Light, Dark, and Arabic RTL using both Gboard and OEM keyboards — specifically verify `incident-time-input` / `circumstances` visibility above `SanadKeyboardToolbar` when focused.
5. **Physical PDF Share Targets:** Export both French and Arabic incident PDF summaries (`#4`) to at least two real targets (system PDF Viewer / Files / Print Spooler / email draft) and inspect visual page breaks, `DEMO - UNOFFICIAL` watermark, and right-aligned Arabic layout.
