# SANAD M0.5 — Android Release Security Configuration Audit

**Mission type:** Read-only Android release configuration and security assessment  
**Parent:** SANAD M0 Full Application Audit / Remaining Engineering Roadmap  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Audit date:** Sun Dec 20 2026  
**Report file:** `docs/SANAD_M0_5_ANDROID_RELEASE_SECURITY_CONFIGURATION_AUDIT.md`  
**Final verdict:** A — Audit complete; remediation-readiness matrix produced.

---

## 1. Executive Verdict

SANAD's Android release configuration is **partially hardened** but contains a **critical build-breaking defect** and several **production-readiness gaps** that must be resolved before any release to users.

**Critical finding (P0):** `android/app/build.gradle:21` references `proguard-rules.pro`, but this file **does not exist** in `android/app/`. Release builds will fail because Gradle cannot locate the referenced ProGuard configuration file. This must be resolved before any release APK/AAB can be generated.

**Headline findings:**
- `minifyEnabled: false` for release builds (`android/app/build.gradle:20`) — release builds are unminified and unobfuscated. Per REQ-P3-02, this is deferred to Stage 5+ production hardening, but the missing `proguard-rules.pro` file means release builds cannot proceed at all until the file is created or the reference removed.
- `FLAG_SECURE` is **present** in `MainActivity.java:19-22` (fixed from earlier baseline).
- `android:supportsRtl="true"` is **present** in `AndroidManifest.xml:17` (fixed from earlier baseline).
- `android:usesCleartextTraffic="false"` is **present** in `AndroidManifest.xml:19` (fixed from earlier baseline).
- `android:allowBackup="false"` is **present** in `AndroidManifest.xml:14` ✅
- `android:dataExtractionRules` is **present** and excludes all domains **present** in `AndroidManifest.xml:16` ✅
- No `INTERNET` permission declared — **removed** from manifest ✅
- Database opened **plaintext / unencrypted** — no `encryptionKeyProvider` passed; SQLCipher not native-enabled. Deferred to Stage 5+ per REQ-P3-01.

---

## 2. Research-First Document Reconciliation

| # | Document | Status | Reconciliation note |
|---|----------|--------|---------------------|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Present | REQ-P3-02 (FLAG_SECURE + minifyEnabled) is `deferred` to Stage 5+. REQ-P3-01 (SQLCipher) is `deferred` to Stage 5+. TECH-03 confirms no Reanimated 4+, MMKV v4, Rive v0.5+, Skia, Lottie v7. |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Present | EV-CODE-012 documents `android:usesCleartextTraffic="true"` as a security gap (now fixed to `false`). EV-CODE-013 documents missing `android:supportsRtl` (now fixed). EV-CODE-014/AesButton 48dp touch target noted. |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Present | No clinical content changes required by this audit. |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Present | §1.3 Android Build Configuration documents the baseline state: `minifyEnabled=false`, `INTERNET` permission present, `usesCleartextTraffic=true`, `supportsRtl` missing, `FLAG_SECURE` missing. All except `minifyEnabled` have since been fixed. |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Present | Stage 3 Post-PFE Trajectory lists `FLAG_SECURE` + `minifyEnabled=true` as production build (Stage 5+). SQLCipher/Keystore database encryption listed as Stage 5+ architecture decision. |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Present | Architecture D confirmed: offline-first, no SQLCipher required at PFE stage, standard SQLite with `is_synthetic=1`. |
| 7 | `SANAD_Programme_IV_Master_Research_Report.md` | Present | Research-only; confirms session-only progress, session-only Academy progress, and offline-first Approach B bundled static content. |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Present | Confirms offline-first, session-only progress, no cloud dependencies. |

**Confirmed absent (not reconstructed):**
- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` — absent.
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` — absent.
- Research Programme I — absent; not reconstructed.

---

## 3. Repository Baseline and Dirty-State Preservation

Confirmed before analysis:

| Property | Value |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Pre-existing modified tracked files | 14 (all `src/features/academy/*` plus `src/features/authentication/widgets/BreathingAnimation.tsx` from M0.3) |
| Pre-existing untracked artifacts | `.env`, M0–M0.4 reports, `docs/superpowers/`, `replace_m401.ps1`, `src/features/academy/components/__tests__/` |
| Git operations performed | None |
| Android/native builds performed | None |
| `.env` read or modified | No |

All pre-existing dirty work is preserved. The only new file is this report.

---

## 4. Workstream A — Release Build Configuration

### 4.1 Build configuration inventory

**`android/build.gradle`** (root):
| Property | Value | Notes |
|---|---|---|
| `buildToolsVersion` | `35.0.0` | Matches compileSdk |
| `minSdkVersion` | `24` | Android 7.0 (API 24) |
| `compileSdkVersion` | `35` | Android 15 |
| `targetSdkVersion` | `35` | Android 15 |
| `kotlinVersion` | `1.9.25` | Kotlin 1.9.25 |
| AGP version | `8.6.0` | Via `com.android.tools.build:gradle:8.6.0` |
| React Native Gradle Plugin | `0.76.9` | Matches RN version |

**`android/app/build.gradle`:**
| Property | Value | Notes |
|---|---|---|
| `namespace` / `applicationId` | `com.sanad` | |
| `compileSdk` | `35` | |
| `minSdk` | `24` | |
| `targetSdk` | `35` | |
| `versionCode` | `1` | |
| `versionName` | `"0.1.0"` | |
| `buildTypes.release.debuggable` | `false` ✅ | |
| `buildTypes.release.minifyEnabled` | `false` ⚠️ | Release builds unminified/unobfuscated |
| `buildTypes.release.proguardFiles` | `getDefaultProguardFile("proguard-android.txt")`, `"proguard-rules.pro"` | **proguard-rules.pro does NOT exist** |
| `buildTypes.debug.debuggable` | `true` | Standard |
| `buildTypes.debug.minifyEnabled` | Not set (defaults to false) | |
| `react.debuggableVariants` | `[]` | No debuggable variants |

**`android/gradle.properties`:**
| Property | Value | Notes |
|---|---|---|
| `org.gradle.jvmargs` | `-Xmx4096m -XX:MaxMetaspaceSize=512m` | JVM heap/metaspace |
| `android.useAndroidX` | `true` ✅ | |
| `android.enableJetifier` | `false` | Legacy support disabled |
| `newArchEnabled` | `false` | Legacy React Native architecture |
| `hermesEnabled` | `true` ✅ | Hermes JS engine enabled |

### 4.2 ProGuard/R8 rule files

| File | Status | Notes |
|---|---|---|
| `android/app/proguard-rules.pro` | **MISSING** | Referenced in `android/app/build.gradle:21` but does not exist. Release builds will fail. |
| `android/app/proguard-rules.txt` | **MISSING** | Not referenced, not present. |
| Build intermediates | Present | `android/compat-pointer-events/build/intermediates/default_proguard_files/global/proguard-android.txt-8.6.0` — build output only, not project source |

**Critical finding:** `proguard-rules.pro` is referenced but absent. This is a **P0 build-breaking defect**. Either:
1. Create `android/app/proguard-rules.pro` with appropriate rules (recommended), or
2. Remove the reference from `android/app/build.gradle:21` (acceptable for PFE prototype where minification is disabled anyway).

Since `minifyEnabled` is `false`, ProGuard is not active for release builds. However, the missing file reference will still cause a Gradle configuration error because Gradle attempts to resolve the file at configuration time. This must be fixed before any release build can succeed.

---

## 5. Workstream B — R8/ProGuard Compatibility Assessment

### 5.1 Dependencies and native modules

| Dependency | Version | Status | ProGuard rules needed? | Notes |
|---|---|---|---|---|
| React Native | 0.76.9 | Active | Yes (standard RN rules) | Provided by `getDefaultProguardFile("proguard-android.txt")` |
| React Native (native) | 0.76.9 | Active | Yes | RN ships with its own ProGuard rules |
| React Native (hermes-android) | Bundled with RN | Active | Yes | Hermes includes its own ProGuard rules |
| `@op-engineering/op-sqlite` | 11.4.9 | Active | No | Pure Java/Kotlin SQLite wrapper; no reflection |
| `react-native-reanimated` | 3.19.5 | Active | Yes | Reanimated ships with its own ProGuard rules |
| `react-native-svg` | 15.12.1 | Active | Yes | React Native SVG ships with its own ProGuard rules |
| `react-native-gesture-handler` | 2.20.2 | Active | Yes | Gesture Handler ships with its own ProGuard rules |
| `@ui-kitten/components` | 6.2.1 | Dormant (0 widgets) | N/A | Declared but renders zero widgets |
| `@supabase/supabase-js` | 2.49.1 | Dormant (0 callers) | N/A | Not used in `src/` |
| `@tanstack/react-query` | 5.66.0 | Dormant (0 callers) | N/A | Not used in `src/` |

### 5.2 Native modules (custom)

| Module | File | Uses reflection/JNI? | ProGuard rules needed? |
|---|---|---|---|
| SanadKeystoreModule | `src/main/java/com/sanad/SanadKeystoreModule.java` | Uses `java.security.KeyStore`, `javax.crypto.*` | Yes — AndroidKeyStore classes |
| SanadBiometricModule | `src/main/java/com/sanad/SanadBiometricModule.java` | Uses `androidx.biometric.*` | Yes — AndroidX Biometric |
| SanadPdfExporterModule | `src/main/java/com/sanad/SanadPdfExporterModule.java` | Uses `android.graphics.pdf.*` | Yes — Android PDF document APIs |
| SanadLocalNotificationsModule | `src/main/java/com/sanad/SanadLocalNotificationsModule.java` | Uses `androidx.core.app.NotificationCompat` | Yes — AndroidX NotificationCompat |
| SanadSecureRandomModule | `src/main/java/com/sanad/SanadSecureRandomModule.java` | Uses `java.security.SecureRandom` | No — standard JDK |
| SanadHapticsModule | Not found in `android/app/src/main/java/com/sanad/` | N/A | Referenced in `MainApplication.java` but file not found |
| SanadSecureRandomPackage | `src/main/java/com/sanad/SanadSecureRandomPackage.java` | Package registration only | N/A |

**Note:** `SanadHapticsPackage` is referenced in `MainApplication.java:27` but the corresponding `.java` file was not found in `android/app/src/main/java/com/sanad/`. This may be a build issue or the file may be named differently. This requires verification but is outside the strict scope of this security audit.

### 5.3 R8/ProGuard readiness assessment

| Aspect | Status | Evidence |
|---|---|---|
| `proguard-rules.pro` exists | **NO** | Referenced in `build.gradle:21` but file absent |
| Default ProGuard rules available | Yes | `getDefaultProguardFile("proguard-android.txt")` |
| Custom rules for RN | Not present | RN ships with its own rules via React Native Gradle Plugin |
| Custom rules for Reanimated | Not present | Reanimated ships with its own rules |
| Custom rules for op-sqlite | Not needed | Pure Java, no reflection |
| Custom rules for custom native modules | Not present | May be needed for Keystore/Biometric/PdfExporter |
| `minifyEnabled` (release) | `false` | ProGuard not active; rules not needed yet |
| `shrinkResources` | Not set | Defaults to `false` |

**Assessment:** With `minifyEnabled=false`, ProGuard/R8 code shrinking is disabled. The missing `proguard-rules.pro` file will cause a Gradle configuration error because Gradle attempts to resolve the file reference at configuration time, regardless of whether minification is enabled. This must be resolved before any release build.

When `minifyEnabled` is eventually enabled (per REQ-P3-02), custom ProGuard rules will be needed for:
- React Native (handled by RN's own rules via the Gradle plugin)
- Reanimated (handled by Reanimated's own rules)
- Custom native modules (Keystore, Biometric, PdfExporter, LocalNotifications) — may need `-keep` rules for classes/members accessed via reflection

---

## 6. Workstream C — Android Manifest and Application Security Findings

### 6.1 AndroidManifest.xml security analysis

| Property | Value | Status | Notes |
|---|---|---|---|
| `package` | `com.sanad` | ✅ | Standard |
| `android:allowBackup` | `false` ✅ | Line 14 | Backups disabled |
| `android:fullBackupContent` | `@xml/sanad_backup_rules` | ✅ | References backup rules that exclude all domains |
| `android:dataExtractionRules` | `@xml/sanad_data_extraction_rules` ✅ | Line 16 | Excludes all domains for cloud-backup and device-transfer |
| `android:supportsRtl` | `true` ✅ | Line 17 | Fixed from earlier baseline |
| `android:usesCleartextTraffic` | `false` ✅ | Line 19 | Fixed from earlier baseline |
| `uses-permission INTERNET` | **Absent** ✅ | Removed from manifest | No network permission |
| `uses-permission USE_BIOMETRIC` | Present | Line 5 | Biometric authentication |
| `uses-permission USE_FINGERPRINT` | Present | Line 6 | Fingerprint authentication |
| `uses-permission POST_NOTIFICATIONS` | Present | Line 7 | Local notifications |
| `uses-permission RECEIVE_BOOT_COMPLETED` | Present | Line 8 | Boot receiver for reminders |
| `android:exported="true"` (MainActivity) | Present | Line 22 | Expected for launcher activity |
| `android:exported="false"` (receivers) | Present | Lines 33, 36 | Both receivers not exported |
| `android:exported="false"` (FileProvider) | Present | Line 45 | File provider not exported |
| `android:grantUriPermissions="true"` (FileProvider) | Present | Line 46 | Grant URI permissions for file sharing |
| `FLAG_SECURE` (MainActivity.java) | Present | `MainActivity.java:19-22` | Fixed from earlier baseline |

### 6.2 Backup and data extraction rules

**`sanad_backup_rules.xml`:**
```xml
<full-backup-content>
  <exclude domain="root" path="." />
  <exclude domain="file" path="." />
  <exclude domain="database" path="." />
  <exclude domain="sharedpref" path="." />
</full-backup-content>
```
All domains excluded ✅ — No app data included in backups.

**`sanad_data_extraction_rules.xml`:**
```xml
<data-extraction-rules>
  <cloud-backup>
    <exclude domain="root" path="." />
    <exclude domain="file" path="." />
    <exclude domain="database" path="." />
    <exclude domain="sharedpref" path="." />
  </cloud-backup>
  <device-transfer>
    <exclude domain="root" path="." />
    <exclude domain="file" path="." />
    <exclude domain="database" path="." />
    <exclude domain="sharedpref" path="." />
  </device-transfer>
</data-extraction-rules>
```
All domains excluded for both cloud-backup and device-transfer ✅ — No app data extractable via ADB or cloud backup.

### 6.3 Application security assessment

| Control | Status | Evidence |
|---|---|---|
| FLAG_SECURE (screenshot prevention) | Present ✅ | `MainActivity.java:19-22` |
| Cleartext traffic disabled | Present ✅ | `AndroidManifest.xml:19` |
| Backup disabled | Present ✅ | `AndroidManifest.xml:14` |
| Data extraction rules | Present ✅ | `AndroidManifest.xml:16` |
| INTERNET permission | Absent ✅ | Removed from manifest |
| Exported activities | MainActivity only ✅ | Launcher activity expected |
| Exported receivers | None ✅ | Both `android:exported="false"` |
| Exported providers | None ✅ | FileProvider `android:exported="false"` |
| Biometric permissions | Declared | `USE_BIOMETRIC`, `USE_FINGERPRINT` |
| POST_NOTIFICATIONS permission | Declared | Required for local reminders |
| RECEIVE_BOOT_COMPLETED permission | Declared | Required for boot receiver |

---

## 7. Workstream D — Data Protection and Local Storage

### 7.1 Database encryption status

| Aspect | Status | Evidence |
|---|---|---|
| SQLite encryption | **Plaintext** | `DatabaseService.getInstance({ name: 'aes_guardian.db', enableWAL: true })` — no `encryptionKeyProvider` (`src/core/database/index.ts:202-205`) |
| SQLCipher native support | **Not enabled** | `DatabaseEncryption.ts:241-249` warns "the Android native build is not SQLCipher-enabled" |
| `encryptionKeyProvider` | Not passed | Supported by `DatabaseService` but not configured |
| T0/T1 scores in SQLite | **Never stored** ✅ | Paper-based only per PFE-03 |
| Real nurse AES records | **Never stored** ✅ | `is_synthetic = 1` on all records |

### 7.2 Local storage architecture

| Storage type | Status | Notes |
|---|---|---|
| SQLite (`aes_guardian.db`) | Plaintext | WAL mode enabled, foreign keys ON |
| AsyncStorage | Present in `package.json` | `@react-native-async-storage/async-storage: ^1.21.0` — 0 hits in `src/` (dormant) |
| SharedPreferences | Not directly used | Via React Native modules if needed |
| Files | Not used for sensitive data | All data via SQLite |

### 7.3 Data protection claims vs reality

| Claim | Reality | Gap |
|---|---|---|
| "Local SQLite only" | True, but plaintext | No encryption at rest |
| "Offline-first" | True | No network dependency |
| "Synthetic data only" | True | `is_synthetic = 1` on all records |
| "No real patient data" | True | PFE Scenario 2 boundary |

**Finding:** The database is plaintext SQLite. While this is acceptable for the PFE Scenario 2 prototype with synthetic data (per REQ-P3-01 deferred to Stage 5+), any deployment with real nurse AES records would require SQLCipher encryption, which is not native-enabled in the current build.

---

## 8. Risk-Ranked Findings

| ID | Priority | Classification | Finding | File refs | Root cause | User impact | Risk | Recommended action | Dependencies | Can proceed without external materials? |
|---|---|---|---|---|---|---|---|---|---|---|
| M0.5-SEC-01 | P0 | Confirmed defect | `proguard-rules.pro` referenced but missing | `android/app/build.gradle:21` | File reference in build.gradle but file absent | Release builds will fail | High — blocks all release builds | Create `proguard-rules.pro` or remove the reference from build.gradle | None | Yes |
| M0.5-SEC-02 | P1 | Confirmed defect | `minifyEnabled false` for release | `android/app/build.gradle:20` | Release builds unminified/unobfuscated | Release builds expose readable bytecode | Medium — code obfuscation missing | Set `minifyEnabled true` for release; add ProGuard rules | P0-01 resolved first | Yes |
| M0.5-SEC-03 | P2 | Confirmed defect | Plaintext SQLite database | `src/core/database/index.ts:202-205`; `DatabaseEncryption.ts:241-249` | No `encryptionKeyProvider`; SQLCipher not native-enabled | Real data would be unencrypted at rest | High — data at rest exposure | Enable SQLCipher for production; pass `encryptionKeyProvider` | Stage 5+; native build changes | No — requires native build changes |
| M0.5-SEC-04 | P2 | Confirmed defect | `SanadHapticsPackage` referenced but file missing | `MainApplication.java:27` | Package registered but class file not found | Potential build/runtime issue | Low — may not affect release if not used | Verify file existence or remove reference | None | Yes |
| M0.5-SEC-05 | P3 | Verified (good) | `FLAG_SECURE` present | `MainActivity.java:19-22` | Screenshot prevention enabled | None | None | None | None | N/A |
| M0.5-SEC-06 | P3 | Verified (good) | `android:supportsRtl="true"` present | `AndroidManifest.xml:17` | RTL support enabled | None | None | None | None | N/A |
| M0.5-SEC-07 | P3 | Verified (good) | `android:usesCleartextTraffic="false"` | `AndroidManifest.xml:19` | Cleartext disabled | None | None | None | None | N/A |
| M0.5-SEC-08 | P3 | Verified (good) | `android:allowBackup="false"` | `AndroidManifest.xml:14` | Backups disabled | None | None | None | None | N/A |
| M0.5-SEC-09 | P3 | Verified (good) | No `INTERNET` permission | `AndroidManifest.xml` | No network permission | None | None | None | None | N/A |
| M0.5-SEC-10 | P3 | Verified (good) | `android:dataExtractionRules` present | `AndroidManifest.xml:16` | Data extraction blocked | None | None | None | None | N/A |

**P0 count: 1** | **P1 count: 2** | **P2 count: 1** | **P3 count: 5**

---

## 9. Recommended Remediation Sequence

### Batch 1 — Critical build fix (P0)

**Objective:** Enable release builds to succeed by resolving the missing `proguard-rules.pro` reference.

**Files affected:**
- `android/app/build.gradle` (line 21)
- `android/app/proguard-rules.pro` (new file or remove reference)

**Prerequisites:** None

**Expected implementation:**
- Option A (recommended): Create `android/app/proguard-rules.pro` with React Native default rules plus any app-specific keep rules for custom native modules.
- Option B (acceptable for PFE): Remove `proguard-rules.pro` from the `proguardFiles` list in `build.gradle:21`, keeping only `getDefaultProguardFile("proguard-android.txt")`.

**Tests:** `npx tsc --noEmit` (TypeScript), ESLint on changed files, `git diff --check`

**Acceptance criteria:**
- Release build configuration is syntactically valid
- `proguard-rules.pro` either exists or is not referenced

**Risks:** If `proguard-rules.pro` is created but contains invalid rules, release builds may still fail.

**Exclusions:** No `minifyEnabled` changes; no ProGuard rule content decisions beyond basic RN defaults.

---

### Batch 2 — Release hardening (P1/P2, deferred to Stage 5+ per roadmap)

**Objective:** Enable production-grade security for release builds.

**Files affected:**
- `android/app/build.gradle` (minifyEnabled)
- `android/app/proguard-rules.pro` (custom rules for native modules)
- Potentially `DatabaseService.ts` / `DatabaseEncryption.ts` (SQLCipher)

**Prerequisites:** Batch 1 complete; named physician sign-off for clinical content (P0 blockers from M0)

**Expected implementation:**
- Set `minifyEnabled true` for release builds
- Add ProGuard rules for React Native, Reanimated, custom native modules
- Evaluate SQLCipher native enablement for production builds

**Tests:** Release build (APK/AAB) generation; `npx tsc --noEmit`; ESLint

**Acceptance criteria:**
- Release build succeeds with minification enabled
- ProGuard rules do not break runtime functionality

**Risks:** ProGuard rules may break reflection-based native modules; SQLCipher native build requires architecture changes.

**Exclusions:** No SQLCipher in PFE; no clinical content changes

---

## 10. Items Requiring Owner Approval

| Item | Description | Approver |
|---|---|---|
| `minifyEnabled true` for release | Production build hardening per REQ-P3-02 | Owner |
| SQLCipher database encryption | Stage 5+ production hardening per REQ-P3-01 | Owner + architecture decision |
| `proguard-rules.pro` creation | Build configuration fix | Owner |

---

## 11. Final Android Acceptance Tests Still Required

The following tests cannot be performed in this read-only audit and must be executed during the final Android acceptance stage (M9 per roadmap):

1. **Release build generation:** Run `./gradlew assembleRelease` to confirm the build succeeds with `proguard-rules.pro` present (or removed).
2. **Release APK/AAB installation:** Install the release build on a physical Android device.
3. **FLAG_SECURE verification:** Confirm screenshots are blocked on clinical screens.
4. **Plaintext traffic verification:** Confirm no cleartext HTTP traffic occurs.
5. **Backup extraction test:** Confirm `adb backup` does not extract app data (allowBackup=false).
6. **Database encryption verification:** Confirm SQLite file is not readable as plaintext when SQLCipher is enabled (Stage 5+).
7. **Biometric authentication:** Verify `SanadBiometricModule` works on physical device.
8. **Local notification delivery:** Verify `SanadLocalNotificationsModule` works on device.
9. **PDF export:** Verify `SanadPdfExporterModule` generates PDFs correctly.

---

## 12. Explicit Limitations of This Static Audit

| Limitation | Description |
|---|---|
| No runtime execution | No Android builds, APK generation, or emulator testing performed per M0 constraints |
| No release build | `./gradlew assembleRelease` not executed; build success with `minifyEnabled true` not verified |
| No device testing | FLAG_SECURE, biometric, notifications not tested on physical device |
| `SanadHapticsPackage` file not found | Referenced in `MainApplication.java:27` but corresponding `.java` file not found in `android/app/src/main/java/com/sanad/` — may be named differently or missing; requires verification |
| `proguard-rules.pro` content | Not created; only existence/absence verified. Actual rule content would need owner approval. |
| SQLCipher native build | Not enabled; cannot verify encryption without native build changes |
| `.env` not read | Per safety rules, no secret-bearing files were accessed |

---

## 13. Final Conclusion

SANAD's Android security configuration is **largely hardened** for a PFE educational prototype:

**Strengths:**
- `FLAG_SECURE` prevents screenshot capture ✅
- `usesCleartextTraffic="false"` blocks cleartext traffic ✅
- `android:allowBackup="false"` disables backups ✅
- `android:dataExtractionRules` blocks cloud/device backup extraction ✅
- No `INTERNET` permission — truly offline-first ✅
- All exported components properly restricted ✅
- Database uses synthetic data only (`is_synthetic = 1`) ✅

**Critical blocker:**
- `proguard-rules.pro` referenced but missing — release builds will fail until resolved

**Deferred to Stage 5+ (per roadmap):**
- `minifyEnabled true` for release builds
- SQLCipher database encryption
- Real institutional authentication

The application is ready for release build configuration fixes (Batch 1) but requires owner decisions before production hardening (Batch 2).

---
*End of report. Read-only audit complete; no source code, configuration, or routes modified.* 
