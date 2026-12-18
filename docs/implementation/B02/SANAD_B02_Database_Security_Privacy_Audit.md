# SANAD B02 — Database, Security and Privacy Audit (Deliverable E)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. Complete SQLite Schema & Migration Inventory (`AesGuardianDatabase.ts`, `CURRENT_SCHEMA_VERSION = 13`)

| Migration | Line | Tables Created / Altered | Feature Ownership | Synthetic Flag / Notes |
|---|---|---|---|---|
| **1** | L123 | `schema_versions`, `demo_users`, `aes_declarations`, `audit_events` | Core / Pillar A | `audit_events` explicitly *not* tamper-proof (`types.ts:7`) |
| **2** | L164 | Rebuilds `demo_users` with 5 AES Guardian roles | Auth / Demo | Synthetic demo accounts |
| **3** | L200 | Rebuilds `aes_declarations` with `incident_type`, `circumstances`, `exposure_description`, `protective_measures_taken`, `department_code`, `notes` | Pillar A | Retains `sexual_assault` in `CHECK` |
| **4** | L237 | `administrative_reviews` | Legacy Admin Review | Out of core Option A scope |
| **5** | L263 | Rebuilds `aes_declarations` (`resubmitted` status) + `correction_responses` | Pillar A / Legacy Review | Unmounted in `AppNavigator.tsx` |
| **6** | L332 | `oh_coordinations`, `oh_follow_up_events` | Pillar B / OH | `idx_oh_coord_active_per_decl` |
| **7** | L381 | `prevention_actions` | Legacy CAPA | Out of core scope |
| **8** | L420 | `in_app_notifications` | Notifications | Local only |
| **9** | L461 | `capa_creation_operations` | Legacy CAPA | Idempotency table |
| **10** | L485 | Adds acknowledgement columns to `oh_coordinations` | Pillar B / OH | — |
| **11** | L494 | `nurse_incidents` | Pillar B / Nurse | `is_synthetic` column (`0 \| 1`) |
| **12** | L529 | `care_plans`, `follow_up_milestones`, `care_follow_up_reminders` | Pillar B / Clinician | `is_synthetic` column; `P6-OQ-012` open |
| **13** | L613 | Alters `nurse_incidents` with `incident_date_precision`, `incident_time_precision`, `circumstances_certainty` | Pillar B / Nurse | **Note:** Migration 13 is Pillar B uncertainty, *not* Academy tables (`CON-01`) |

---

## 2. Persistence Boundaries

- **SQLite (`@op-engineering/op-sqlite` via `DatabaseService.ts`):** Operational Pillar A, Pillar B, legacy Admin/CAPA, notifications, audit events. **Zero Academy tables** and **zero T0/T1 research tables**.
- **AsyncStorage:** `@sanad/locale` (`src/localization/`), `@sanad/biometric-auth` (`src/privacy/biometric.ts`), theme (`ThemeContext.tsx`), onboarding (`onboardingStorage.ts`), notification preferences (`localNotifications.ts`), and `Alert.tsx`.
- **Zustand RAM:** `useAcademyProgressStore` (`learner-progress.ts`), `useDemoRoleStore`, `useAcademyAccessStore`.

---

## 3. Security, Privacy & Network Boundary Audit (Workstream H)

| Control / Surface | Verified Code State | Classification | Risk / Gap & Owner Decision |
|---|---|---|---|
| **Database Encryption (`op-sqlite`)** | `DatabaseService.ts:53` calls `open({ name })` — **no SQLCipher, no `PRAGMA key`** | **Existing (Unencrypted) / Unresolved** | `P6-OQ-014`: Owner must decide if encryption at rest + Keystore key management is required for PFE. |
| **Android `INTERNET` Permission** | `AndroidManifest.xml:5` declares `android.permission.INTERNET` | **Unapproved for offline prod** | `P5.6.1` targets removing `INTERNET` unless owner approves an exception (`P6-OQ-008`). |
| **`usesCleartextTraffic`** | `AndroidManifest.xml:18` sets `android:usesCleartextTraffic="true"` | **Unapproved / Risk** | Weakens Android network posture (`B00-D22`); likely Metro dev artifact. |
| **Dormant Cloud SDKs** | `package.json` declares `@supabase/supabase-js` & `@tanstack/react-query` (`0` hits in `src/`) | **Technical Debt** | Remove or formally gate in B07 (`P6-OQ-008`). |
| **HTTP Clients in `src/`** | `0` hits for `fetch(`, `axios`, `XMLHttpRequest`, `WebSocket` in non-test `src/` | **Verified (source)** | Dynamic packet capture still required in B22 (`P5.6.2`). |
| **Biometric Lock & Bypass** | `BiometricLockGate.tsx` locks on resume (`USE_BIOMETRIC`, `USE_FINGERPRINT`), **but** provides `biometric-lock-disable` ("Disable and continue") that disables lock in `AsyncStorage` without biometric auth | **Existing / Risk** | `P6-OQ-017`: Decide if app lock is required and whether bypass must be removed. |
| **Backup & `FLAG_SECURE`** | `android:allowBackup="false"` (`AndroidManifest.xml:15`); **no `FLAG_SECURE`** in `MainActivity.java` | **Partial / Unresolved** | `P6-OQ-015` (backup), `P6-OQ-017` (`FLAG_SECURE` screenshot protection). |
| **PDF Export & `FileProvider`** | `SanadPdfExporterModule.java` + `FileProvider` (`com.sanad.fileprovider`) + `incident-summary-pdf.ts` | **Existing / Unresolved** | `P6-OQ-016`: Owner must approve export/share rules for sensitive exposure data. |
| **Logging & Audit** | `App.tsx:40` uses `console.error` on DB init fail; `audit_events` explicitly not tamper-proof | **Needs B07/B19 hardening** | Ensure zero free-text/C2 values in logcat (`P5.7.1`). |
