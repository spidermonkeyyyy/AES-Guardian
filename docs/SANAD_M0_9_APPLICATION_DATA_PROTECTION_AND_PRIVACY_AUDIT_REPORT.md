# SANAD M0.9 — Application Data Protection and Privacy Boundary Audit Report

**Mission type:** Independent read-only data protection, privacy, and data-flow audit (no build, no device, no source changes)  
**Parent:** SANAD M0 Full Application Audit / M0.5–M0.8  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Audit date:** Sun Dec 20 2026  
**Report file:** `docs/SANAD_M0_9_APPLICATION_DATA_PROTECTION_AND_PRIVACY_AUDIT_REPORT.md`  
**Final verdict:** A — Audit complete. No application source files were modified; no new P0 defect was found; the verified source-level controls meet the offline PFE privacy boundary. Residual items are classified below, including one pre-existing repository-publication item (`test-repo.js`, pending owner decision under REQ-P1-08) outside M0.9's read-only scope.

---

## 0. Supersession Note

An earlier untracked draft existed at this report path. Its assertions were inconsistent with the current tree (it stated schema version 12, described the database as plaintext with the Keystore module unwired, and listed `@supabase/supabase-js` / `@tanstack/react-query` as still declared in `package.json`). Direct inspection of HEAD `77c4a7b` and the current working tree shows:

- `src/core/database/AesGuardianDatabase.ts:118` — `const CURRENT_SCHEMA_VERSION = 17;`
- `package.json:55–57` — `"op-sqlite": { "sqlcipher": true }`
- `src/core/database/DatabaseEncryption.ts` (317 lines) — complete SQLCipher open, fail-closed, plaintext-migration, verification, and confirmation flow
- `android/app/src/main/java/com/sanad/SanadKeystoreModule.java` (1,004 lines) — Android Keystore key envelope and migration recovery module
- `git diff -- package.json` — `@supabase/supabase-js` and `@tanstack/react-query` already removed in the pre-existing working-tree change (preserved, not made by M0.9)

The earlier draft was untracked and never committed. It has been superseded by this evidence-based report. No tracked historical report was modified.

---

## 1. Executive Summary

M0.9 audited SANAD's local data protection, privacy boundary, native bridge surface, export path, diagnostics, and Android configuration at source level. No source files were changed.

**Verified strengths (source-level):**

- The database stack is configured for SQLCipher (`package.json:55–57`), opens only through the fail-closed `openSanadDatabase` path, validates the 64-hex key, and performs integrity/schema checks before and after migration.
- The database encryption key is wrapped as an AES-256-GCM Android Keystore envelope (`AndroidKeyStore`, key alias `sanad.database.sqlcipher.v1`), stored in `getNoBackupFilesDir()/sanad-keystore/database-key-v1.bin` with atomic writes and strict envelope validation.
- The plaintext-to-encrypted migration uses a marker state machine (`exporting` → `verified` → `promoting` → `promoted`), digest verification with `MessageDigest.isEqual`, preservation of the plaintext database until confirmation, and fail-closed recovery on incomplete or ambiguous artifacts. Key creation is refused when migration artifacts exist and only after native read-only validation of an existing plaintext database.
- `MainActivity.java:17–22` sets `WindowManager.LayoutParams.FLAG_SECURE`.
- `AndroidManifest.xml` declares only `USE_BIOMETRIC`, `USE_FINGERPRINT`, `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, and `VIBRATE` (lines 5–9). There is **no** `INTERNET` permission; `usesCleartextTraffic="false"` (line 20); `allowBackup="false"` (line 15); backup and data-extraction rules exclude all domains.
- No runtime network code, analytics, telemetry, WebView, `fetch`, `axios`, or `XMLHttpRequest` exists in production source. The only external-URL action is the user-initiated `Linking.openURL` on static Academy reference links.
- All non-database local preferences contain only flags/preferences (no PHI). Native notification text is generic (`"Local reminder"`) with no PHI; the JavaScript notification API is currently inert/disabled.
- The PDF export is watermarked `DEMO - UNOFFICIAL`, uses a FileProvider scoped only to `cache/sanad-p17/`, and contains no patient-name/identifier fields in its payload builder.
- Production logging is limited to a single `__DEV__`-gated, redacted, 500-character-capped `console.warn`; no Java logging calls were found.
- The 7 source-hardening assertions in `src/privacy/__tests__/security-source-hardening.test.ts` all pass (7/7) in a fresh focused run.

**Findings:** 0 new P0; 1 pre-existing P1 repository publication item (`test-repo.js`, owner decision REQ-P1-08); 2 P2 residual risks (biometric lock is a UI-layer overlay with no cryptographic binding and fails open on AsyncStorage init error; the 64-hex DB key crosses the RN bridge into JS memory while opening the database); 4 P3 accepted/deferred residuals (PDF cleanup lacks a native containment check; cached PDFs are unencrypted in app-private cache; notification SharedPreferences contain IDs/JSON unencrypted and `launch_payload` is not cleared by `cancelAllReminders`; `minifyEnabled=false` per REQ-P3-02); plus repository-hygiene observations (`.env` untracked and not matched by `.gitignore`, contents never read) recorded for M0.10.

---

## 2. Repository Baseline and Dirty-State Preservation

| Property | Value |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Modified tracked files before/after M0.9 | 19 total: 2 Android files from M0.8 (`AndroidManifest.xml`, `SanadHapticsModule.java`); 3 pre-existing tooling/config files (`opencode.jsonc`, `package.json`, `package-lock.json`); 13 `src/features/academy/*` files plus `src/features/authentication/widgets/BreathingAnimation.tsx` from earlier batches |
| Untracked entries | 48, including `.env` (never read), `android/app/proguard-rules.pro`, `docs/SANAD_A28`–`A50`, `docs/SANAD_M0_*` reports, `docs/superpowers/`, `docs/archive/`, `replace_m401.ps1`, and new test directories |
| M0.9 application source modifications | None (read-only audit) |
| M0.9 file written | This report only (`docs/SANAD_M0_9_APPLICATION_DATA_PROTECTION_AND_PRIVACY_AUDIT_REPORT.md`) |
| Git operations performed | None (no stage, commit, push, fetch, reset, clean, stash, restore, rebase, or branch switch) |
| Android/native builds performed | None |
| `.env` read or modified | No — existence/tracking metadata only |

All pre-existing dirty work is preserved. The pre-existing working-tree `package.json`/`package-lock.json` modifications remove `@supabase/supabase-js` and `@tanstack/react-query`; they were not made by M0.9 and are recorded as found.

---

## 3. Research-First Document Reconciliation

All six present master-synthesis documents under `docs/research/master-synthesis/` were treated as the reconciliation baseline. The two known-absent master documents were re-confirmed absent and were **not** reconstructed; Research Programme I remains absent and was not reconstructed.

| # | Document | Status | Reconciliation note |
|---|---|---|---|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Present | REQ-P3-01 (SQLCipher deferred to Stage 5+ in the register) predates the working-tree encryption implementation; current tree already contains SQLCipher + Keystore infrastructure, which is audited here as implemented and preserved, with no new encryption work added. REQ-P3-02 (`minifyEnabled` deferred) remains unchanged. REQ-P1-08 (`test-repo.js` removal/quarantine requires owner authorization) remains open. |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Present | Source-level evidence recorded in §§5–15 below. |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Present | No clinical content, approval state, or publication status touched. |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Present | Baseline predates M0.5–M0.8; used only for architectural constraints. Previously flagged manifest gaps (`usesCleartextTraffic`, `supportsRtl`, `FLAG_SECURE`, backup rules) are verified remediated in the current tree. |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Present | Confirms `test-repo.js` removal pending owner authorization (§2.7, REQ-P1-08) and Stage 5+ hardening for `minifyEnabled`/encryption. |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Present | Confirms offline-first architecture, no telemetry/cloud/auth/sync. |

**Confirmed absent (not reconstructed):** `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`; `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`; Research Programme I.

---

## 4. Scope, Method, and Limits

- **Scope:** Android manifest/resources/Gradle configuration; all six `com.sanad` native modules and two receivers; `MainApplication`/`MainActivity`; the TS database encryption/service stack; preferences/storage; biometric lock gate; notifications; PDF export; diagnostics; network-facing APIs and dependencies; source-hardening tests.
- **Method:** Read-only static source inspection using graph/search tools and full-file reads. Inventory covered approximately 831 non-test source files. No source was edited.
- **Limits:** No Gradle build, APK/AAB, emulator, or device run was performed (per programme constraint). String-based source-hardening tests and source inspection cannot prove native compilation, runtime permission grants, or runtime behavior; those remain deferred to final Android acceptance.

---

## 5. Verified Data Flows and Storage Map

| Data / asset | Location & mechanism | Protection at rest | Backup / transfer | Notes |
|---|---|---|---|---|
| Application database | `aes_guardian.db` in app databases dir; singleton `DatabaseService` (`index.ts:203–204`), WAL enabled (`DatabaseService.ts:64–65`), foreign keys ON (`:67`), schema version 17 (`AesGuardianDatabase.ts:118`) | SQLCipher via `openSanadDatabase` (`DatabaseService.ts:59`), key from Keystore envelope, fail-closed on Android if SQLCipher unavailable | Excluded (`allowBackup=false`; backup and data-extraction rules exclude database/file/root/sharedpref domains) | Only `DatabaseEncryption.ts` calls `open()` from `@op-engineering/op-sqlite` directly |
| Wrapped database key | AndroidKeyStore alias `sanad.database.sqlcipher.v1`; envelope file `getNoBackupFilesDir()/sanad-keystore/database-key-v1.bin` | AES-256-GCM Keystore wrapping key; `setUnlockedDeviceRequired(true)` on API ≥ 31; atomic write (tmp + fsync + rename + dir fsync); envelope IV/tag/length validation | Outside backup-capable dirs and excluded by rules | 32-byte DB key generated with `SecureRandom`; no logging |
| Migration artifacts | Marker (`exporting`/`verified`/`promoting`/`promoted`, formatVersion 1, schemaVersion 17, UUID, sha256 digest), temp `.encrypted-migration.tmp`, preserved `.plaintext-migration-pending` | Digest verified with `MessageDigest.isEqual`; plaintext preserved until promotion confirmed; fail-closed recovery | Excluded | Detailed in §6 |
| AsyncStorage preferences | `@sanad/locale`, theme key, `@sanad/biometric-auth`, `@sanad/local-notifications-enabled`, `@sanad/local-notifications-permission-asked`, `@aes_guardian_first_launch_completed_v1`, `@sanad/alert-dismissed:<key>` | App-private; values are booleans/locale strings | Excluded (sharedpref domain excluded) | No PHI; verified across all AsyncStorage call sites |
| Native notification SharedPreferences | `sanad_local_notifications`: `scheduled_milestone_ids`, `desired_reminders`, `launch_payload` | App-private, unencrypted; payloads contain IDs (milestone/incident/care-plan/owner) and dates only | Excluded (sharedpref domain excluded) | Notification title/body are generic `"Local reminder"` — no PHI |
| Exported PDF | `getCacheDir()/sanad-p17/sanad-incident-<digits>-<yyyyMMdd-HHmmss>.pdf` | App-private cache, unencrypted; prior PDFs deleted on each generation; `cleanupPdf` available | Excluded via `allowBackup=false` and backup/data-extraction rules | Watermark `DEMO - UNOFFICIAL`; no patient-name/identifier fields in payload builder |
| Session state | Zustand / React state (auth, UI) | In-memory only | N/A | No `persist` middleware found in reviewed stores |
| Diagnostics | `src/core/diagnostics.ts:66` | `__DEV__`-gated, redacted, capped at 500 chars | N/A | Only `console.*` call in production source |

---

## 6. Database Encryption, Keystore, and Migration Integrity

Verified controls in `SanadKeystoreModule.java` (1,004 lines) and `src/core/database/DatabaseEncryption.ts` (317 lines):

| Control | Evidence / behavior | Result |
|---|---|---|
| Android fail-closed without SQLCipher | `openSanadDatabase` checks `isSQLCipher()`; on Android throws `'SANAD database encryption is unavailable: the Android native build is not SQLCipher-enabled.'` instead of opening plaintext | Verified |
| Key format validation | Key must match `/^[0-9a-fA-F]{64}$/`, else throws | Verified |
| Injected key provider rejected on Android | Throws if `params.encryptionKeyProvider` is supplied on Android | Verified |
| Ambiguous states fail closed | Envelope missing + migration artifacts → throw; envelope missing + existing non-plaintext DB → throw; envelope present + DB missing after recovery → throw | Verified |
| Key-creation preconditions | `assertKeyCreationAllowed(databaseName)` runs before `new SecureRandom()` and `encryptEnvelope(...)`; refuses when migration artifacts exist; validates existing plaintext DB read-only (`SQLiteDatabase.OPEN_READONLY`): `PRAGMA schema_version`, sequential `schema_versions` ≤ 17, required tables `schema_versions`, `demo_users`, `aes_declarations`, `audit_events`, `PRAGMA integrity_check`, `PRAGMA foreign_key_check` | Verified (source-hardening test lines 55–82 asserts this) |
| Keystore envelope crypto | Provider `AndroidKeyStore`; AES-256/GCM/NoPadding via `KeyGenParameterSpec`; `setUnlockedDeviceRequired(true)` on SDK ≥ 31; envelope = IV length + IV + ciphertext; decrypt validates IV length 12–64, tag ≥ 16 bytes, key length 32 bytes; `KEYSTORE_UNAVAILABLE` error code | Verified |
| Storage location | `getNoBackupFilesDir()/sanad-keystore/database-key-v1.bin` | Verified |
| Database name validation | Regex `[A-Za-z0-9][A-Za-z0-9_.-]{0,127}` rejecting `.`/`..`, preventing path traversal | Verified |
| Migration flow | Validate source (schema, required tables, integrity, FK) → marker `exporting` → remove stale temp → `ATTACH ... KEY` + `SELECT sqlcipher_export('encrypted')` → verify encrypted schema/integrity → `recordVerifiedDatabaseMigration` with digest → marker `promoting` → `promoteEncryptedDatabase` requires `promoting` marker, refuses replacing a non-plaintext DB, preserves plaintext | Verified |
| Confirmation | `confirmEncryptedDatabase` deletes temp/preserved/marker only after `promoted` state with matching digest (`MessageDigest.isEqual`) | Verified |
| Recovery | `recoverDatabaseMigration` fail-closed on incomplete temp marker or ambiguous artifacts; legacy plaintext `exporting` marker treated fail-closed | Verified |
| Logging | No logging statements in `SanadKeystoreModule.java` or `DatabaseEncryption.ts` | Verified |

**Residual (see findings):** the 64-hex key is returned across the React Native bridge and exists in JS memory while the connection is opened; the Keystore envelope protects the key at rest, not JS/runtime memory. The Keystore key is not gated by `setUserAuthenticationRequired`.

---

## 7. Authentication, Lock Gate, and Preferences

- **`SanadBiometricModule.java`** (128 lines): uses `BIOMETRIC_STRONG | DEVICE_CREDENTIAL` only; no `BIOMETRIC_WEAK`; requires a `FragmentActivity`; maps failures to `CANCELLED` / `LOCKOUT` / `FAILED` / `UNAVAILABLE`; keeps the prompt open on `onAuthenticationFailed`; no logging.
- **No cryptographic binding:** the `BiometricPrompt` has title/subtitle/allowedAuthenticators only — no `CryptoObject` and no Keystore key requiring user authentication. The lock is a UI-layer gate, not a cryptographic access control.
- **`BiometricLockGate.tsx`:** renders children plus an absolute-fill lock overlay when locked; default-on when biometrics are available and no preference exists; re-locks on resume via `shouldLockOnResume`; has an in-flight prompt guard; if AsyncStorage preference read fails during `initialize`, it sets `enabled=false` (the JS lock layer fails open on storage error).
- **`src/privacy/biometric.ts`:** preference key `@sanad/biometric-auth`; default true when available; authenticated explicit disable; no PHI stored.
- **Other AsyncStorage sites:** `ThemeContext.tsx`, `localization/index.ts` (`@sanad/locale`), `onboardingStorage.ts` (`@aes_guardian_first_launch_completed_v1`), `localNotifications.ts` flags, `Alert.tsx` (`@sanad/alert-dismissed:<key>`). All store only flags or locale identifiers — no clinical data.
- **`SanadSecureRandomModule.java`** (37 lines): `java.security.SecureRandom`; `getRandomBytesHex(byteLength)` accepts 16–1024 inclusive, throws otherwise, returns lowercase hex; no state or logging.

---

## 8. Notifications, Receivers, PDF Export, and Native Bridge Surface

`MainApplication.java:25–30` registers six Sanad packages: `SanadSecureRandomPackage`, `SanadHapticsPackage`, `SanadBiometricPackage`, `SanadLocalNotificationsPackage`, `SanadPdfExporterPackage`, `SanadKeystorePackage`.

### 8.1 Local notifications

- **`SanadLocalNotificationsModule.java`** (360 lines): channel `sanad_local_reminders` (`IMPORTANCE_DEFAULT`, no sound, lights/vibration disabled); `POST_NOTIFICATIONS` flow for API 33+; schedules via `AlarmManager` `RTC_WAKEUP` with windowed delivery and immutable `PendingIntent` extras (`milestone_id`, `incident_id`, `care_plan_id`, `owner_user_id`); cancels stale alarms; no logging. `cancelAllReminders` cancels alarms and removes scheduled IDs + desired reminders, but does **not** remove `launch_payload`.
- **`SanadLocalReminderReceiver.java`** (102 lines, `exported="false"`): validates positive IDs; checks notification permission on API 33+; stores launch payload in prefs; posts a generic notification titled/body `"Local reminder"` opening `MainActivity` — no PHI.
- **`SanadLocalNotificationBootReceiver.java`** (84 lines, `exported="false"`): acts only on `ACTION_BOOT_COMPLETED`; reschedules from `desired_reminders`; catches exceptions silently; no logging.
- **JS `src/notifications/localNotifications.ts`** (154 lines): effectively fails disabled — `initialize` resets enabled to `'false'` and cancels all reminders; `enable` always stores `'false'`, cancels all, ignores title, returns `{ success: false, permission }`; `reconcile` only cancels and returns `{ scheduled: 0, cancelled: 0 }`. Therefore no reminders are scheduled through the JS API in the current tree; date/id helpers validate safe integers and dates.

### 8.2 PDF export

- **`SanadPdfExporterModule.java`** (286 lines):
  - `generateIncidentSummary` (line 107) writes to `getCacheDir()/sanad-p17/sanad-incident-<digits>-<yyyyMMdd-HHmmss>.pdf` (lines 121–122); deletes prior `.pdf` files in that directory (line 124); renders the incident snapshot with `"DEMO - UNOFFICIAL"` watermark and limitations text.
  - `sharePdf` (line 258) checks `isFile()`, uses `FileProvider.getUriForFile(..., "com.sanad.fileprovider", file)`, `ACTION_SEND` chooser, `FLAG_GRANT_READ_URI_PERMISSION`, `NEW_TASK`. Because paths XML exposes only `sanad-p17/`, sharing a path outside that directory throws.
  - `cleanupPdf` (lines 277–280) deletes any readable app file path supplied by JS without checking that it lies inside `cache/sanad-p17/` (finding M0.9-F04; defense-in-depth only under current callers).
  - No logging. An empty dead helper `startPageOrLayout` remains (not a privacy defect).
- **JS `src/features/aes-guardian/incident-summary-pdf.ts`** (311 lines): builds the localized payload from incident/care-plan snapshot fields; watermark constant at line 31 and payload line 254; grep for `patientName`, `sourcePatient`, `private` returns no matches in this file. `exportNurseIncidentPdf`/`exportClinicianIncidentPdf` call `NativeModules.SanadPdfExporter.generateIncidentSummary`; `shareSanadPdf` (line 301) and `cleanupSanadPdf` (line 308) forward the path directly to the native module.

### 8.3 Other bridges

- **`SanadHapticsModule.java`**: per M0.8 — plain `@ReactMethod`, five-type allowlist via `Arrays.asList`, null/unknown and missing-vibrator guards, single 50 ms one-shot, required `VIBRATE` normal permission. Unchanged in M0.9.
- **`SanadSecureRandomModule.java`**: as in §7.

---

## 9. Logging, Diagnostics, and Error Surfaces

| Check | Result |
|---|---|
| `console.*` calls in production `src/` | Exactly one: `src/core/diagnostics.ts:66` — `console.warn` inside `logSanadDiagnostic`, returned early when `__DEV__` is falsy (line 64) |
| Redaction | `redactSanadDiagnosticText` (lines 46–57) redacts sensitive field names (`user_?pep`, `pep_note`, `circumstances`, `source_patient`, `diagnosis`, `risk_score`, `clinician_instruction`) and `password`/`token`/`secret`/`authorization` patterns, then truncates to 500 chars |
| Java logging | Zero matches for `Log.*`, `System.out`, `printStackTrace`, `Logger` across `android/` sources inspected |
| Native module logging | No logging in `SanadKeystoreModule`, `SanadBiometricModule`, `SanadSecureRandomModule`, `SanadPdfExporterModule`, `SanadLocalNotificationsModule`, or the two receivers |
| Analytics / crash-reporting SDKs | None in `package.json` dependencies |

---

## 10. Offline Architecture and Network Boundary

| Check | Result | Evidence |
|---|---|---|
| `android.permission.INTERNET` | Absent | `AndroidManifest.xml:5–9` lists only biometric, fingerprint, notifications, boot-completed, and vibrate permissions |
| Cleartext traffic | Disabled | `android:usesCleartextTraffic="false"` (`AndroidManifest.xml:20`) |
| HTTP clients / `fetch(` / `axios` / `XMLHttpRequest` / `WebView` | Zero matches in production `src/` | Source search |
| Clipboard / Share APIs | No clipboard usage; `Clipboard*` hits are `@hugeicons` icon imports only; share is only the native PDF `ACTION_SEND` via FileProvider | Source search |
| External URLs | Only Academy static reference links opened on explicit user action via `Linking.openURL` in `src/features/academy/modules.ts` and `AcademySourceCard.tsx:87`; never fetched | Source search |
| Dependencies with network/telemetry purpose | None in working-tree `package.json`; `@supabase/supabase-js` and `@tanstack/react-query` are removed in the pre-existing working-tree diff and have zero source references | `git diff -- package.json`; source search |
| Background sync / cloud / OTA | None | Source search; native modules contain no sockets/HTTP |

---

## 11. Android Configuration and Source-Hardening Tests

| Control | Verified state |
|---|---|
| Permissions | `USE_BIOMETRIC`, `USE_FINGERPRINT`, `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, `VIBRATE` (`AndroidManifest.xml:5–9`) |
| Backup / extraction | `allowBackup="false"` (line 15), `fullBackupContent="@xml/sanad_backup_rules"` (16), `dataExtractionRules="@xml/sanad_data_extraction_rules"` (17); both XML files exclude `root`, `file`, `database`, `sharedpref` (cloud-backup and device-transfer) |
| RTL | `supportsRtl="true"` (line 18) |
| Components | `MainActivity` exported (launcher only, line 23); both receivers `exported="false"` (lines 34, 38); `FileProvider` `exported="false"` (46), `grantUriPermissions="true"` (47), paths limited to `<cache-path name="sanad_p17" path="sanad-p17/" />` |
| Screenshot protection | `FLAG_SECURE` set in `MainActivity.onCreate` (`MainActivity.java:17–22`) |
| Gradle | compileSdk/targetSdk 35, minSdk 24, versionName `0.1.0`; release `debuggable false`, `minifyEnabled false`; debug `debuggable true`; dependencies limited to React Native, `androidx.biometric:biometric:1.1.0`, Hermes/JSC, `:compat`; iOS-style JS engines per config |
| Source-hardening test suite | `src/privacy/__tests__/security-source-hardening.test.ts` has 7 assertions (lines 6–111) covering no INTERNET/cleartext + backup restrictions, strong biometrics, default-on lock policy, fail-closed Keystore recovery, native plaintext validation before key envelope, FLAG_SECURE + backup exclusions, and no migration 18. All 7 pass. Note these are string-level source assertions, not runtime proof. |

---

## 12. Findings Register

| ID | Severity | Finding | Evidence | Disposition / Action |
|---|---|---|---|---|
| M0.9-F01 | P1 (pre-existing, owner decision) | Tracked repository-root file `test-repo.js` contains a fictional patient vignette (`patientName: 'Ahmed Bensalem'`, `patientSummary: 'BPCO · GOLD III'`, lines 7–8). Not part of the Android runtime flow. | `git ls-files test-repo.js`; file read; REQ-P1-08 | Not modified in M0.9 (read-only; removal/quarantine requires owner authorization). Must be resolved before public repository access, supervisor review, or institutional demonstration. |
| M0.9-F02 | P2 (residual) | Biometric lock is a UI overlay only; prompt is not cryptographically bound (no `CryptoObject`/Keystore user-auth key), and `BiometricLockGate.initialize` sets `enabled=false` if AsyncStorage read fails (fail-open at JS layer). | `SanadBiometricModule.java`; `BiometricLockGate.tsx`; `biometric.ts` | Documented; no change in M0.9. Full cryptographic lock binding is a production-hardening consideration; `FLAG_SECURE` and SQLCipher at-rest remain in place. |
| M0.9-F03 | P2 (residual) | The 64-hex SQLCipher key is returned over the React Native bridge into JS memory during database open; Keystore protects key at rest only; Keystore key is not user-auth-bound (`setUnlockedDeviceRequired(true)` on API ≥ 31 only). | `DatabaseEncryption.ts`; `SanadKeystoreModule.java` | Accepted residual for offline PFE; runtime memory compromise is out of scope. No new encryption work added in M0.9. |
| M0.9-F04 | P3 (defense-in-depth) | Native `cleanupPdf(filePath)` deletes any supplied app file path without checking containment in `cache/sanad-p17/`. Current JS callers pass only module-generated paths; `sharePdf` is confined by FileProvider paths. | `SanadPdfExporterModule.java:277–280`; `incident-summary-pdf.ts:308` | Recommend adding a canonical-path containment check in a future code batch; not exploitable through the current call graph. |
| M0.9-F05 | P3 (accepted) | Exported PDFs are stored unencrypted in app-private cache `cache/sanad-p17/` until the next export or cleanup. Content is demo incident/care-plan summary, watermarked `DEMO - UNOFFICIAL`, with no patient-name/identifier fields. | `SanadPdfExporterModule.java:121–124`; `incident-summary-pdf.ts:31,254` | Accepted for PFE; cache excluded from backup via rules; user-initiated share only. |
| M0.9-F06 | P3 (accepted) | Native notification SharedPreferences (`sanad_local_notifications`) store milestone/incident/care-plan IDs and desired-reminder JSON unencrypted (app-private, backup-excluded, no PHI in notification text). `cancelAllReminders` does not clear `launch_payload`. JS notification API is inert/fail-disabled. | `SanadLocalNotificationsModule.java`; `SanadLocalReminderReceiver.java`; `localNotifications.ts` | Low residual; documented. No change in M0.9. |
| M0.9-F07 | P3 (deferred hardening) | Release build keeps `minifyEnabled false` (REQ-P3-02); debug build type is `debuggable true` (debug only). | `android/app/build.gradle` | Deferred to Stage 5+; unchanged. |
| M0.9-F08 | INFO (hygiene → M0.10) | `.env` exists at repository root, is untracked, and is **not** matched by `.gitignore`. Contents were never read or modified. | `git status --porcelain`; `.gitignore` inspection | Repository-privacy hygiene item assigned to M0.10; not an application runtime data flow. |

**Counts:** new P0 = 0; new P1 = 0; pre-existing P1 = 1 (`test-repo.js`); P2 = 2; P3 = 4; INFO = 1.

---

## 13. Verified Controls Matrix

| # | Control | Evidence | Result |
|---|---|---|---|
| 1 | Database encrypted at rest (SQLCipher configured; fail-closed Android open) | `package.json:55–57`; `DatabaseEncryption.ts`; `DatabaseService.ts:59` | Verified at source level |
| 2 | Key envelope in Android Keystore, no-backup dir, validated envelope, atomic writes | `SanadKeystoreModule.java` | Verified at source level |
| 3 | Migration fail-closed state machine and digest confirmation | `DatabaseEncryption.ts`; `SanadKeystoreModule.java` | Verified at source level |
| 4 | Schema ceiling 17 and migrations 1–17 only | `AesGuardianDatabase.ts:118`; `DatabaseEncryption.ts` `MAX_SUPPORTED_SCHEMA_VERSION = 17`; hardening test lines 103–110 | Verified |
| 5 | Backup and data-extraction exclusion of database/file/root/sharedpref | `AndroidManifest.xml:15–17`; both XML rules files; hardening test lines 6–17, 84–101 | Verified |
| 6 | Screenshot protection (`FLAG_SECURE`) | `MainActivity.java:17–22`; hardening test lines 84–101 | Verified at source level |
| 7 | No `INTERNET`, cleartext disabled, no network client calls | `AndroidManifest.xml:5–9,20`; source search | Verified |
| 8 | Components not exported except launcher activity; FileProvider scoped to `cache/sanad-p17/` | `AndroidManifest.xml:21–51`; `sanad_p17_file_paths.xml` | Verified |
| 9 | Strong biometrics/device credential only; no weak fallback | `SanadBiometricModule.java`; hardening test lines 19–27 | Verified at source level |
| 10 | Default-on lock policy and authenticated disable | `biometric.ts`; `BiometricLockGate.tsx`; hardening test lines 29–42 | Verified at source level |
| 11 | AsyncStorage contains non-PHI flags/preferences only | All AsyncStorage call sites inspected | Verified |
| 12 | Production logging is dev-gated, redacted, truncated; no Java logging | `diagnostics.ts:46–66`; `android/` search | Verified |
| 13 | Notifications carry generic text, no PHI; receivers not exported | `SanadLocalReminderReceiver.java`; `AndroidManifest.xml:32–42` | Verified at source level |
| 14 | PDF exports watermarked demo, no patient identity fields, FileProvider-only sharing | `incident-summary-pdf.ts`; `SanadPdfExporterModule.java` | Verified at source level |
| 15 | Offline-first dependencies (no network/analytics SDKs in working tree) | `package.json`; source search | Verified |

---

## 14. Verification Evidence

M0.9 made no application source changes. Verification therefore consists of a fresh focused run plus the inherited fresh M0.8 gates, and a post-report check that the tracked diff is unchanged.

| Check | Command | Result |
|---|---|---|
| Focused source-hardening suite (fresh M0.9 run) | `npx jest --no-coverage src/privacy/__tests__/security-source-hardening.test.ts` | 1 suite passed / 1 total; 7 tests passed / 7 total; 0 failed; exit 0 |
| Full Jest suite (fresh M0.8 run; no source changes since) | `npx jest --no-coverage` | 120 suites passed / 120 total; 1,862 tests passed / 1,862 total; 0 failed; exit 0 |
| TypeScript (M0.8 run; no source changes since) | `npx tsc --noEmit` | 0 errors; exit 0 |
| ESLint (M0.8 run; no source changes since) | `npx eslint . --ext .ts,.tsx` | 0 errors; 336 pre-existing warnings; exit 0 |
| Whitespace / conflict check | `git diff --check` | Exit 0 (only pre-existing LF→CRLF advisories) |
| Android diff scope | `git diff --stat -- android/` | Only `AndroidManifest.xml` (+1) and `SanadHapticsModule.java` (26 insertions / 26 deletions), unchanged by M0.9 |

The full Jest/TypeScript/ESLint gates were not re-executed during M0.9 because no source file changed after their fresh M0.8 run. The focused hardening suite was re-executed and passed.

---

## 15. Explicit Non-Changes

- No edits to any Android Java/XML/Gradle file, TS/TSX source, test, or package manifest.
- No dependency added or removed by M0.9 (the working-tree removal of `@supabase/supabase-js` and `@tanstack/react-query` is pre-existing dirty work, preserved as found).
- No change to `minifyEnabled`, SQLCipher configuration, Keystore module, migration set, or permissions.
- No deletion or modification of `test-repo.js` or `.env`; `.env` was never opened.
- No `.gitignore` modification (recorded for M0.10).
- No Git mutation of any kind and no build/emulator/device run.

---

## 16. Unverified Items (Deferred to Final Android Acceptance)

1. Compilation and runtime execution of all six native modules and two receivers on Android API 24–35.
2. That a real build actually includes SQLCipher (`isSQLCipher()` returns true at runtime) and that fail-closed error paths behave as written.
3. Android Keystore operations (key creation, wrapping/unwrapping, `setUnlockedDeviceRequired` on API ≥ 31, behavior on lock-screen/device restart).
4. Plaintext-to-encrypted migration, promotion, confirmation, and recovery on a real device filesystem.
5. Biometric prompt with strong biometrics/device credential and behavior when the lock preference storage fails.
6. `FLAG_SECURE` actually blocking screenshots/screen recording on device.
7. Backup exclusion (`allowBackup=false`), cloud backup/data-extraction rules, and device-transfer exclusion in a real OS backup attempt.
8. FileProvider sharing and cleanup behavior for generated PDFs.
9. Local notification scheduling, `POST_NOTIFICATIONS` prompt, boot rescheduling, and alarm delivery.
10. ProGuard/R8 behavior in release builds (currently `minifyEnabled false`).
11. `VIBRATE` permission install grant and vibration behavior (from M0.8).

---

## 17. Decisions Recorded

| ID | Decision | Rationale |
|---|---|---|
| M0.9-D1 | Keep M0.9 strictly read-only; make zero source edits. | Mission is an independent audit; no P0/P1 application defect requires immediate change. |
| M0.9-D2 | Supersede the earlier untracked M0.9 draft with this evidence-based report. | The draft was untracked and factually stale (schema 12/plaintext/unwired Keystore/dormant dependency claims) against HEAD `77c4a7b` and the working tree. No tracked historical report was rewritten. |
| M0.9-D3 | Do not remove or alter `test-repo.js`; record it as an open P1 repository item. | Removal/quarantine requires owner authorization per REQ-P1-08, and M0.9 is read-only. |
| M0.9-D4 | Accept documented residuals (F02, F03, F05, F06) for the offline PFE scope; do not redesign encryption or lock architecture here. | Consistent with existing approved offline PFE boundary and the “no new encryption work / no redesign” constraint. |
| M0.9-D5 | Treat 120 suites / 1,862 tests as authoritative inherited verification; record the fresh focused hardening run (7/7). | No source changes since the M0.8 full run; focused suite re-run confirms the hardening assertions still pass. |
| M0.9-D6 | Never read `.env`; record only its untracked/not-ignored metadata and assign hygiene action to M0.10. | Protects secrets by policy; M0.10 covers repository privacy hygiene. |

---

## 18. Residual Risks and Follow-Ups

| Risk | Severity | Disposition / Next step |
|---|---|---|
| `test-repo.js` fictional patient vignette in tracked repo | P1 (repository publication) | Owner decision required (REQ-P1-08); remove/quarantine before public sharing, supervisor review, or institutional demo. |
| Biometric lock is UI-only and fail-open on AsyncStorage init error | P2 | Documented; revisit in production hardening (cryptographic binding). |
| DB key present in JS memory during open | P2 | Documented accepted residual for PFE; Keystore protects at rest. |
| `cleanupPdf` lacks path containment check | P3 | Recommend containment check in a future code batch; current callers pass generated paths only. |
| Cached PDFs unencrypted in app-private cache | P3 | Accepted for PFE; prior PDFs deleted on next export; cleanup available; backup excluded. |
| Notification SharedPreferences metadata unencrypted; `launch_payload` not cleared by cancelAll | P3 | Accepted; no PHI in notification content; JS API inert. |
| `minifyEnabled=false` | P3 | Deferred per REQ-P3-02; unchanged. |
| `.env` not ignored by `.gitignore` | Hygiene | M0.10 repository privacy hygiene action (contents never read). |
| All native runtime behaviors unverified | Medium | Final Android acceptance stage (build/emulator/device). |

---

## 19. Files Touched in This Batch

| File | Action |
|---|---|
| `docs/SANAD_M0_9_APPLICATION_DATA_PROTECTION_AND_PRIVACY_AUDIT_REPORT.md` | Created/replaced (this report; untracked; supersedes stale untracked draft) |

No other file was modified by M0.9.

---

**END OF REPORT**
