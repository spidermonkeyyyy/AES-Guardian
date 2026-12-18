# SANAD B02 — Part 2: Academy, Database, Security, Localization, Design, Testing & Android (Deliverables D–F)

## Contents

- Deliverable D — Academy Architecture and Publication Audit
- Deliverable E — Database, Security and Privacy Audit
- Deliverable F — Localization, Design System, Testing and Android Audit

---

# Deliverable D — Academy Architecture and Publication Audit

# SANAD B02 — Academy Architecture and Publication Audit (Deliverable D)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. Curriculum & Manifest Verification (`src/features/academy/modules.ts`)

- **5 Modules (`ACADEMY_MODULES`, `modules.ts:800-922`):** All 5 modules (`module-understand-aes`, `module-react-immediately`, `module-consult-promptly`, `module-understand-followup`, `module-prevent-aes`) are **`status: 'draft'`**.
- **19 Core Lesson Slots (`lessonIds`):**
  - **12 Substantive Core Records:** 6 `under_clinical_review` (`lesson-aes-definition`, `lesson-aes-routes-categories`, `lesson-aes-fluids-and-risk`, `lesson-immediate-response-boundary`, `lesson-professional-consultation-boundary`, `lesson-professional-follow-up-boundary`) + 6 `draft` (`lesson-aes-exposure-and-reporting`, `module-react-immediately-lesson-02`, `module-react-immediately-lesson-04`, `lesson-prevention-system-safety`, `lesson-prevention-standard-precautions`, `lesson-prevention-sharps-workspace`).
  - **7 Placeholders (`plannedLessonIds`):** `module-react-immediately-lesson-03` (intentionally deferred), `module-consult-promptly-lesson-02/03/04`, `module-understand-followup-lesson-02/03/04`.
- **8 Supplementary Lessons (`modules.ts:189-798, 930-1381`):**
  - `lesson-active-retrieval` (`published`, v1.0.0 — **only published lesson**)
  - `lesson-active-retrieval-v1-1`, `v1-2`, `v1-3` (`draft`, not in `supplementaryLessonIds`)
  - 4 `under_clinical_review` const lessons in `supplementaryLessonIds`: `lesson-p14-reporting-and-prevention-scenario`, `lesson-immediate-exposure-response`, `lesson-hand-hygiene-rubbing-movements`, `lesson-ppe-donning-doffing-cdc-example-1`.
- **Other Bundled Counts:** 27 `activities` (1 `published`, 10 `under_clinical_review`, 16 `draft`), `objectives` (1 `published`, 10 `under_clinical_review`, 9 `draft` per B00/modules.ts), 28 `glossaryTerms` (14 `under_clinical_review`, 14 `draft`, **0 `published`**), 12 `sourceReferences`, 16 `claimMappings` (15 `verified`, 1 `secondary_record`), 16 `reviewPackages` (0 signed core approvals).

---

## 2. Publication Pipeline & Published-Content Discrepancy (`loader.ts`, `validation.ts`)

- **Lifecycle Enforced:** `draft → under_clinical_review → approved → published`; `withdrawn` terminal.
- **`filterActiveAcademyContent` (`validation.ts:1842-1918`):**
  - Filters `modules`, `lessons`, `activities`, `objectives`, `glossaryTerms` strictly to `status === 'published'`.
  - **Result in Production:** `modules: []` (0 published modules), `lessons: [lesson-active-retrieval]`, `activities: [activity-active-retrieval]`, `glossaryTerms: []`, `supplementaryLessonIds: ['lesson-active-retrieval']`.
- **Parent-Draft vs. Published-Child Reachability:**
  - `lesson-active-retrieval` has `moduleId: 'module-understand-aes'` (`draft`). Navigating to `AcademyModuleScreen` (`lines 76-85`) yields `academy.module.notFound`.
  - However, because `lesson-active-retrieval` has `curriculumScope: 'supplementary'` and is listed in `supplementaryLessonIds` (`modules.ts:6199`), `AcademyLandingScreen.tsx:97-103`, `usePublishedAcademy.ts:49-54`, `AcademyLessonReaderScreen.tsx:137-140`, and `learning-orchestrator.ts:147-149` expose it in production as a standalone supplementary lesson.
- **Publication Blockers (`GOV-001`, `P6-OQ-020`):** Zero core lessons have signed named clinical, nursing-educational, bilingual FR/AR, editorial, and publication approvals.

---

## 3. Activity Engine, Orphan `image_hotspot`, & Learning Engine

- **7 Supported Renderers (`AcademyActivityRenderer.tsx`, `activities.ts`):** `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `constructed_recall` (ungraded), `scenario_branch`.
- **3 Orphan `image_hotspot` Records (`modules.ts:2754, 2829, 2889`):**
  - IDs: `activity-p25-hand-rub-palm`, `activity-p25-ppe-cuff`, `activity-p25-exposure-wash` (all `under_clinical_review`).
  - **Verified Orphan Status:** Referenced **nowhere** in any module or lesson in `modules.ts`. `ImageHotspotActivityRenderer.tsx` and `validation.ts:570-639` exist, and `AcademyActivityRenderer.tsx:108` dispatches `image_hotspot`, but `filterActiveAcademyContent` excludes them because they are `under_clinical_review`. Must remain unattached and unpublished (`B15`).
- **Session-Only Learning Engine (`learner-progress.ts:297-402`):**
  - `useAcademyProgressStore` is pure in-memory Zustand (`byContentVersion: {}`), zero `AsyncStorage` or SQLite persistence, zero AI grading, zero points/XP/streaks/badges/timers/locks/certificates.
- **Missions Route (`AcademyMissionsScreen.tsx`, `missions.ts:1-212`, `AppNavigator.tsx:266`):**
  - Mounted in `AppNavigator.tsx`. `missions.ts` builds suggestions from published modules/lessons/activities using `completed` / `explored_ungraded` statuses (no XP/badges/streaks), but the "Missions" naming/route requires explicit owner disposition (`UI-12`, `ISS-020`).

---

## 4. Academy Media & Curriculum Gaps

- **Media (`*AnimationAssets.tsx`):** 3 animation records exist as TypeScript/SVG storyboard/motion assets (`HandHygieneAnimationAssets.tsx`, `ImmediateExposureResponseAnimationAssets.tsx`, `PpeDonningDoffingAnimationAssets.tsx`). **Zero `.mp4` / `.webm` video files or subtitle tracks (`.vtt`/`.srt`) exist** in the repository (`P6-OQ-025` open).
- **Curriculum Gaps Preserved:**
  - Pillar I 6 archival lessons vs 4 M1 slots (`ISS-005`, `P6-OQ-022`).
  - M2 L3 (`module-react-immediately-lesson-03`) intentionally deferred placeholder (`P6-OQ-023`).
  - Pillar III L1–L2 & Pillar IV L1–L2 original manuscripts missing in archive.
  - Pillar V (`Prévenir les AES`) lacks research compendium (`ISS-007`, `P6-OQ-024`) — not invented.
  - **Programme I absent** — not reconstructed.

---

# Deliverable E — Database, Security and Privacy Audit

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

---

# Deliverable F — Localization, Design System, Testing and Android Audit

# SANAD B02 — Localization, Design System, Testing and Android Audit (Deliverable F)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. Localization, RTL & Accessibility (`src/localization/index.ts`, 5,927 lines)

- **Locale Coverage:** FR (`L1494–2916`), EN (`L2917–4339`), AR (`L4340–5762`) — symmetric key maps (`~1,423` lines each), `DEFAULT_LOCALE = 'fr'` (`L19`).
- **Fallback Behavior (`L5842–5877`):** `t()` and `formatNotification()` **silently fall back to French (`DEFAULT_LOCALE`)** when a key is missing in the active locale (`translations[activeLocale]?.[key] ?? translations[DEFAULT_LOCALE]?.[key] ?? key`). This violates `LOC-004` / `P6-REQ-023` for clinical UI copy if an Arabic clinical string is missing. (Academy content `validation.ts` enforces locale completeness separately.)
- **Verified Live Arabic Clinical Defects (Line Numbers Updated from Nov 29 Register):**
  1. **`L4498`** (historically `L3131`): `'تنبيه: لا تجعل الجرح ينزف.'` — omits wound-squeezing prohibition (`لا تعصر`).
  2. **`L4647`** (historically `L3251`): `'حادث جلدي (وخز إبرة / جرح)'` — mistranslates `percutaneous` as `حادث جلدي` instead of `عن طريق الجلد`.
  3. **`L5136`, `L5168`, `L5262`** (historically `L3816`): Uses `'المتابعة المصلية'` instead of `'الفحص المصلي'`.
  4. **Terminology Inconsistency (`CR-Q07`):** Mixes `'التصريح'` (37 hits, starting `L4390`) and `'البلاغ'` (17 hits, starting `L4931`) for declaration.
- **Native RTL:** `AndroidManifest.xml:16` has `android:supportsRtl="true"` (fixing `REQ-P1-04`). `App.tsx:57` applies `direction: layoutDirection`. Device-level RTL/bidi rendering requires B22 verification.

---

## 2. Design System & Shared UI Foundations (`src/theme/`, `src/components/`)

- **Preserved Stack:** UI Kitten `6.2.1` + Eva `6.2.1` (`SanadUiKittenProvider.tsx`), `ThemeContext.tsx`, Hugeicons (`@hugeicons/react-native` `1.0.17`), `react-native-reanimated` `3.18.2`.
- **Font Scaling (`AppText.tsx:71-100`):** `allowFontScaling = true` by default (never globally disabled; compliant with `B04`).
- **Touch Targets (`spacing.ts:27`, `AppButton.tsx:132-151`):** `spacing.minTouchTarget = 48`; `AppButton` uses `minHeight: spacing.minTouchTarget` (48dp) and `56` (fixing the Nov 29 `36dp` finding).
- **Removed RespiraCare Component:** `src/components/saved/BreathingAnimation.tsx` is absent (removed in `9bca10b`).
- **Residual Duplication:** `src/components/saved/` still houses `AesCalendar.tsx`, `AesDatePicker.tsx`, `AesFormControl.tsx`, `Alert.tsx` alongside root `src/components/`.

---

## 3. Testing & Quality-Assurance Architecture (Not Executed in B02)

- **Verified Test Inventory:** **112 test files** (`111` under `src/` + `App.test.tsx`), configured with `jest.config.js`, `jest.setup.js`, Jest `29.7.0`, React Native Testing Library `12.9.0`, TypeScript `^5.7.0` (`tsc --noEmit`), ESLint `9.15.0`.
- **Scripts (`package.json`):** `test`, `lint`, `lint:fix`, `typecheck`, `android`, `ios`, `start`.
- **Known Gaps & Risks:**
  - Zero tests were executed in B00 or B02 (`B00-D21`).
  - Historical Wave 2-G failures in `prevention-action-register-ui.test.tsx` and `prevention-overview-ui.test.tsx` (legacy CAPA UI) remain unverified.
  - `test-repo.js` at repo root is an obsolete broken RespiraCare script.
  - Jest unit/component tests cannot verify native Android runtime, SQLite native behavior, offline packet capture, or device RTL.

---

## 4. Dependencies & Native Android Configuration

- **Direct Dependencies (`package.json`):** 21 runtime dependencies. **Dormant:** `@supabase/supabase-js` (`0` hits in `src/`), `@tanstack/react-query` (`0` hits in `src/`).
- **Android Build (`android/app/build.gradle:6-20`):** `namespace "com.sanad"`, `applicationId "com.sanad"`, `minSdk 24`, `targetSdk 35`, `compileSdk 35`, `versionCode 1`, `versionName "0.1.0"`, `minifyEnabled false`, Hermes enabled, Gradle `8.11.1`, AGP `8.6.0`.
- **Custom Native Java Modules (`android/app/src/main/java/com/sanad/`):** `SanadBiometricModule`, `SanadHapticsModule`, `SanadLocalNotificationsModule` (+ `BootReceiver`, `ReminderReceiver`), `SanadPdfExporterModule`, `SanadSecureRandomModule`. All require native/device verification in **B22**.

---
