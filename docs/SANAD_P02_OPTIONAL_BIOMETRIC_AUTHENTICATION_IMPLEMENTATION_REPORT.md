# SANAD P02 — Optional Native Biometric Authentication

## Disposition

**P02 source-level implementation is complete.** SANAD now has an opt-in, device-native biometric lock, with a disabled-by-default preference, Android native capability detection, cancellation/failure/lockout handling and a user-controlled disable-and-continue recovery path. No biometric data, secret or biometric template is stored.

Native Android compilation and device authentication remain unverified because no Android device or emulator was attached and no APK or native build was run.

## Research materials consulted

- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P07_GLOSSARY_FOUNDATION_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P08_LOTTIE_UI_FEEDBACK_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P11_P27_INCIDENT_TIMELINE_AND_FOLLOW_UP_SUMMARY_REPORT.md`
- `docs/SANAD_P12_CLINICIAN_DASHBOARD_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P18_ACADEMY_PROGRESS_TRACKER_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P19_ACADEMY_SEARCH_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P20_HOME_SHORTCUTS_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P21_APPLICATION_WIDE_LANGUAGE_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P28_PRESSURE_FREE_PRACTICE_MODE_IMPLEMENTATION_REPORT.md`

Programme I remains absent and was not reconstructed.

## Repository baseline and preservation

- **Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Existing tracked modifications, untracked files, generated files and Android/Gradle paths were preserved.
- No branch, HEAD, commit, reset, revert, clean, stash, checkout, switch, fetch, pull, push or stage operation was performed.
- No APK build or installation was performed.
- No Android/Gradle file was regenerated or deleted.
- P07/P23 publication status, P28 practice behavior and the frozen app entrance were not changed.

Baseline before P02:

| Check | Result |
|---|---:|
| Jest suites | 98 passed |
| Jest tests | 1,798 passed |
| TypeScript | Passed |
| ESLint | 0 errors, 375 warnings |
| `git diff --check` | Passed |

## Existing native authentication audit

The live React Native application had no biometric package, local-authentication bridge or authentication secret store. It did have custom native Android modules registered through `MainApplication.java`, so P02 follows that existing native-module pattern.

No iOS native project or existing iOS LocalAuthentication implementation was present. iOS/native bridges therefore report unavailable until a platform implementation is added and verified.

## Dependency decision

P02 adds `androidx.biometric:biometric:1.1.0` to `android/app/build.gradle`.

This dependency is necessary because React Native 0.76.9 exposes no application-level native biometric API. AndroidX BiometricPrompt provides:

- Android 6.0 and newer compatibility through AndroidX.
- Device biometric capability and enrollment detection.
- Native system authentication UI.
- Failure, cancellation and lockout callbacks.
- No access to raw biometric templates or user identity data.

No React Native biometric package was added. This avoids an unverified third-party package compatibility decision and reuses the repository's established custom Android native-module architecture.

## Native availability and authentication behavior

`SanadBiometricModule` exposes:

- `getAvailability()`:
  - available/enrolled state.
  - no hardware.
  - hardware unavailable.
  - not enrolled.
  - security update required.
  - unsupported/unavailable.
- `authenticate()`:
  - native AndroidX `BiometricPrompt`.
  - no device credential fallback; P02 does not create an app PIN or password.
  - success, cancelled, failure and lockout result codes.

Android manifest permissions:

- `USE_BIOMETRIC`
- `USE_FINGERPRINT`

The Android manifest already declares RTL support and was preserved.

## Settings experience and default behavior

The existing Settings/Profile screen now includes a biometric authentication card:

- Off by default.
- Exposes only the native authentication methods available for the device.
- Shows a clear unavailable state.
- Uses the P03 theme palette.
- Uses a 48dp+ switch target and meaningful accessibility labels.
- Uses centralized FR/EN/AR localization.
- Uses RTL-aware text alignment.
- Enabling requires native authentication success before the preference is persisted.
- Disabling is always available once enabled, even if hardware later becomes unavailable.
- Cancellation or lockout leaves the app usable and does not reset any data.

## Locking and safe fallback

P02 wraps the application content in `BiometricLockGate`.

- The first launch remains accessible.
- The preference is opt-in.
- The lock is applied only after a real app background/inactive-to-active transition.
- Initial app activation does not trigger a lock.
- Repeated `AppState` transitions do not start overlapping prompts.
- Failure, cancellation and lockout leave a lock screen with Retry and Disable-and-Continue.
- Disable-and-Continue persists `false` and unlocks immediately.
- No PIN or password fallback is invented.
- No authentication failure deletes SQLite, declarations, Academy progress or unrelated settings.

The native prompt is the least disruptive secure boundary supported without adding a separate identity or credential system.

## Privacy and data handling

P02 stores only:

- `@sanad/locale` remains unchanged.
- `@sanad/biometric-auth` stores only `"true"` or `"false"`.

P02 does not store:

- Fingerprints or facial images.
- Biometric templates or authentication tokens.
- Authentication result history.
- Device details or telemetry.
- App-specific passwords or PIN hashes.

P02 makes no server call, creates no identity, changes no SQLite schema and makes no database-encryption or exported-file protection claim.

## Files changed

- `android/app/build.gradle`
- `android/app/src/main/AndroidManifest.xml`
- `android/app/src/main/java/com/sanad/MainApplication.java`
- `android/app/src/main/java/com/sanad/SanadBiometricPackage.java`
- `android/app/src/main/java/com/sanad/SanadBiometricModule.java`
- `App.tsx`
- `src/privacy/biometric.ts`
- `src/privacy/BiometricLockGate.tsx`
- `src/privacy/__tests__/biometric.test.ts`
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
- `src/localization/index.ts`

No P07/P23 content, P28 practice state or frozen entrance file was modified.

## Tests and baseline-versus-final results

| Check | Baseline | Final |
|---|---:|---:|
| Jest suites | 98 passed | 99 passed |
| Jest tests | 1,798 passed | 1,807 passed |
| P02 focused tests | N/A | 9 passed |
| P02 settings/privacy tests | N/A | 19 passed |
| TypeScript | Passed | Passed |
| ESLint | 0 errors, 375 warnings | 0 errors, 375 warnings |
| `git diff --check` | Passed | Passed |

Focused P02 coverage includes:

- Default-disabled state.
- Native bridge unavailable behavior.
- Hardware/no-enrollment/available normalization.
- Native success enablement.
- Failure, cancellation and lockout.
- User-controlled disable.
- Preservation of unrelated AsyncStorage settings.
- FR/EN/AR localization.
- Resume/re-entry lock boundary.

## Native/device verification limitations

No Android device or emulator was attached. Native Android compilation, AndroidX dependency resolution, BiometricPrompt rendering, enrollment detection and resume behavior remain unverified. No APK was built or installed.

iOS native authentication is also not implemented; it remains unavailable rather than falsely advertised.

## Remaining blockers and recommendations

- Compile and run the Android app on a physical or virtual device with an enrolled biometric method.
- Verify hardware-unavailable, no-enrollment, cancellation and lockout behavior through AndroidX.
- Verify that Settings remains usable in light/dark themes and FR/AR/EN layouts.
- If iOS support is later approved, implement a separate native LocalAuthentication bridge rather than adding a cross-platform biometric dependency.
- Keep the P02 preference isolated; do not infer database encryption, identity verification or institutional authentication.

P02 is complete at application-source level: authentication is optional and disabled by default, native Android capability is detected, success controls opt-in, unsupported devices remain usable, and cancellation/failure/lockout have a safe recovery path. Real native and physical-device acceptance remain explicit follow-up work.
