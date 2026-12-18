# SANAD B02 — Part 1: Baseline, Whole-App Architecture & Pillars A/B (Deliverables A–C)

## Contents

- Deliverable A — Repository Baseline Verification
- Deliverable B — Whole-Application Architecture Map
- Deliverable C — Pillar A and B Architecture Audit

---

# Deliverable A — Repository Baseline Verification

# SANAD B02 — Repository Baseline Verification (Deliverable A)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Mode:** Strictly Read-Only — No Implementation, No Tests, No Builds  
**Date:** 2026-12-14

---

## 1. Verified Repository State vs. B00/B01 Baseline

| Attribute | B00 / B01 Reported Value | B02 Live Verified Value | Match? | Evidence / Command |
|---|---|---|---|---|
| **Repository Path** | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` | Yes | `git -C ... rev-parse --show-toplevel` |
| **Branch** | `migration/aes-guardian` | `migration/aes-guardian` | Yes | `git rev-parse --abbrev-ref HEAD` |
| **HEAD Commit** | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859de9978f0de6ad048cfd758fcd26a70a35` | Yes | `git rev-parse HEAD` |
| **Staged Files** | `0` | `0` | Yes | `git diff --cached --name-status` (empty) |
| **Modified Tracked Files** | `155` (154 + 1 deleted) | `154` modified + `1` deleted (`src/assets/images/welcome/sanad-welcome-illustration.png`) | Yes (155 total tracked changes) | `git status --short -uall` |
| **Untracked Files** | `880` | `882` (`-uall` expanded; `269` collapsed lines in `git status --short`) | **+2** (`SANAD_B00_Read_Only_Repository_Discovery_Report.md` & `SANAD_B01_Consolidated_Report.md` added to `docs/`) | `git status --short -uall` (`1037` total lines) |
| **Submodules (`.gitmodules`)** | Not flagged | `False` (no submodules) | Verified | Filesystem check |
| **Nested `.git` Repositories** | None | `[]` (none) | Verified | `os.walk` excluding `node_modules` |
| **Build / Generated Artifacts** | Present | `android/app/build`, `android/build`, `android/.gradle`, `node_modules` all present | Verified | Filesystem check |
| **Sibling Copies in Parent Dir** | `respiracare-backup`, `sanad-rn`, `sanad-rn-migration` | Confirmed in `C:\Users\User\Desktop\sure\` (outside repo root) | Verified | `B00` §3 |

---

## 2. Repository Preservation Risks & Baseline Limitations

1. **Extensive Dirty Worktree (`154` modified, `1` deleted, `882` untracked):** All pre-existing user modifications across `App.tsx`, `src/`, `android/`, `package.json`, and `docs/` are uncommitted. Any `git reset`, `clean`, `checkout`, `stash`, or bulk formatting would destroy user work.
2. **Verified State ≠ Owner Approval:** Confirming `HEAD 6613859` and the dirty worktree documents *what exists*; it does **not** constitute owner approval of every dirty modification (`P6-OQ-007`).
3. **No Runtime Test or Native Build Executed:** Per B02 read-only rules, `npm test`, `npm run typecheck`, `npm run lint`, Gradle builds, and emulator runs were **not** executed. Historical test counts (e.g., Wave 2-G `87/89` suites) remain historical reports, not current verification.
4. **Obsolete Root Artifact (`test-repo.js`):** Contains a broken RespiraCare test script (`MockAlertRepository`, `BPCO · GOLD III`, referencing deleted `./src/types/alert`).

---

# Deliverable B — Whole-Application Architecture Map

# SANAD B02 — Whole-Application Architecture Map (Deliverable B)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. Actual Application Architecture (Verified Code)

```mermaid
graph TD
  Entry[index.js -> App.tsx] --> Providers[KeyboardProvider -> ThemeProvider -> SanadUiKittenProvider -> SafeAreaProvider -> AesToastProvider]
  Providers --> BioGate[BiometricLockGate - src/privacy/BiometricLockGate.tsx]
  BioGate --> MainApp[MainApp: initLocale + initDatabase + logAuditEvent]
  MainApp --> RootNav[AppNavigator - NativeStackNavigator: 35 mounted routes]

  RootNav --> AuthEntry[Onboarding/Access: aesSplash, aesAccess, aesLanguageSelect, aesDisclaimer, aesDemoPicker]
  RootNav --> TabNav[AesGuardianTabNavigator - 5 Nurse Tabs / ClinicianHome / AcademyGuest]
  RootNav --> PillarA[Pillar A Screens: DeclarationList, DeclarationForm, DeclarationDetails, SubmissionConfirmation]
  RootNav --> PillarB[Pillar B Screens: NurseIncident*, PersonalCare, ClinicianCare*, OhCoordination*, UrgentFirstAid]
  RootNav --> Academy[Pillar C Academy: AcademyLanding, Module, LessonReader, Practice, Revision, Search, Glossary, Favorites, Progress, Missions, References]
  RootNav --> LegacyHelp[helpGlossary - HelpGlossaryScreen.tsx]

  PillarA --> DB[(AesGuardianDatabase.ts / DatabaseService.ts - op-sqlite v13 unencrypted)]
  PillarB --> DB
  PillarB --> NativeMod[Android Native: SanadBiometric, SanadHaptics, SanadLocalNotifications, SanadPdfExporter, SanadSecureRandom]
  Academy --> BundledPack[modules.ts + validation.ts + loader.ts]
  Academy --> MemStore[learner-progress.ts - Zustand RAM only]
  Providers --> AsyncStore[(AsyncStorage: theme, locale, biometric, onboarding, notifications)]
```

---

## 2. Major Module Inventory & Responsibilities

| Module / Directory | Key Symbols / Files | Responsibility | Dependencies | Data Ownership | Status & Flags |
|---|---|---|---|---|---|
| **Entry & Shell** | `App.tsx:1-84` | Provider composition, locale/DB init, `APP_STARTED` audit, `BiometricLockGate` | `ThemeContext`, `SanadUiKittenProvider`, `BiometricLockGate`, `AppNavigator` | None (orchestrates) | **Verified**; catches DB init error & offers retry |
| **Navigation** | `src/navigation/AppNavigator.tsx`, `AesGuardianTabNavigator.tsx`, `routes.ts`, `academy-access.ts` | 35 mounted stack routes (45 declared in `RootStackParamList`); 5-tab nurse bar; guest Academy bypass | `useDemoRoleStore`, `useAcademyAccessStore`, all feature screens | Route params only | **Discrepancy:** 10 legacy routes declared but unmounted; `urgentFirstAid`, `academyMissions`, `helpGlossary` still mounted |
| **Auth / Demo Roles** | `src/core/auth/boundaries.ts`, `use-demo-role.ts` | 5-role synthetic demo switcher (`exposed_professional`, `admin_reviewer`, `oh_professional`, `quality_staff`, `tech_admin`) | Zustand | In-memory active role | **Verified** for PFE synthetic scope; not real IAM |
| **Pillar A & B Feature** | `src/features/aes-guardian/*` | Declarations, Nurse incidents, Care plans, OH coordination, Clinician queue, PDF summary, Surveillance/CAPA (legacy) | `AesGuardianDatabase.ts`, `clinicalProtocolConfig.ts`, `src/components/`, `src/localization/` | SQLite tables via `AesGuardianDatabase.ts` | **Excessive responsibility:** `AesGuardianDatabase.ts` is 6,015 lines handling all Pillar A/B/CAPA/notification tables |
| **Pillar C Academy** | `src/features/academy/*` | Published-only loader, 7 activity renderers (+ orphaned `image_hotspot`), session-only progress, orchestrator, missions | `zustand`, `modules.ts`, `validation.ts`, `loader.ts` | In-memory Zustand (`learner-progress.ts`) | **Verified isolation:** zero SQLite writes; 0 published modules (`modules: []`), 1 published supplementary lesson |
| **Shared UI & Theme** | `src/theme/*`, `src/components/*` | UI Kitten/Eva + SANAD green palette, `AppText`, `AppTextInput`, `AppButton`, `AppIcon` (Hugeicons), `SanadPressable`, `SanadKeyboardToolbar` | `@ui-kitten/components`, `@hugeicons/react-native`, `react-native-reanimated` | `ThemeContext` (`AsyncStorage`) | **Verified**; `src/components/saved/` holds extra AES widgets (`AesCalendar`, `AesDatePicker`, `AesFormControl`, `Alert`) |
| **Localization** | `src/localization/index.ts` (5,927 lines) | FR/EN/AR translations, RTL `useLayoutDirection()`, notification formatting | `AsyncStorage` (`@sanad/locale`) | Locale preference | **Defect:** 3 live Arabic clinical bugs shifted to L4498, L4647, L5136/5168/5262; `t()` silently falls back to FR |
| **Privacy & Notifications** | `src/privacy/*`, `src/notifications/*` | Biometric resume lock overlay, local notification scheduling | `NativeModules.SanadBiometric`, `SanadLocalNotifications`, `AsyncStorage` | `AsyncStorage` | **Risk:** `BiometricLockGate` has `biometric-lock-disable` bypass |

---

## 3. Navigation & Pillar Isolation Assessment (Workstream B)

- **RootStackParamList (`routes.ts:1-54`):** Declares **45 routes**.
- **Mounted in `AppNavigator.tsx:247-330`:** **35 routes** are mounted.
- **Declared in `routes.ts` but NOT mounted (10 legacy routes):** `adminReviewQueue`, `adminReviewAction`, `correctionResponse`, `createCoordination`, `declarationCoordinationStatus`, `surveillanceDashboard`, `preventionOverview`, `preventionRegister`, `preventionCreate`, `preventionActionDetail`.
- **Independent Academy Access:** Verified via `academy-access.ts` (`isGuest`) and `AesGuardianTabNavigator.tsx:91` (guest renders `<AcademyLandingScreen />`). Nurse workspace includes `education` tab (`NurseEducationHomeScreen`). Clinician mode (`canAccessClinicianCare`) renders `<ClinicianModeHomeScreen />` directly (no bottom tab bar).
- **Legacy / Sensitive Routes Still Mounted:**
  - `urgentFirstAid` (`AppNavigator.tsx:321-323`) → renders `UrgentFirstAidScreen` (runtime-gated by `clinicalContentApproved`, `NurseJourneyScreens.tsx:790-792`, but route & 300s timer code remain).
  - `academyMissions` (`AppNavigator.tsx:266`) → renders `AcademyMissionsScreen` (needs `UX-002`/`ACA-007` disposition).
  - `helpGlossary` (`AppNavigator.tsx:271-273`) → legacy `HelpGlossaryScreen` (separate from `academyGlossary`).
  - `ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent`, `clinicianCareDetail` → still mounted alongside `clinicianCareQueue` and `clinicianCarePlanDetail`.

---

## 4. Architecture Discrepancy Register (vs. Parts II & III)

| Area | Classification | Discrepancy Summary |
|---|---|---|
| **Modular Monolith & Offline DB** | **Compliant** | Single RN offline app; no backend/sync/cloud CMS used in `src/`. |
| **Feature Data Ownership** | **Contradictory / Excessive** | `AesGuardianDatabase.ts` (6,015 lines) centralizes Pillar A, Pillar B, OH coordination, CAPA, and notifications in one monolithic class rather than feature-owned repositories (`P6.5.1`). |
| **Route Hygiene** | **Partial / Legacy** | 10 legacy Admin/CAPA/Surveillance routes unmounted in `AppNavigator.tsx`, but still declared in `routes.ts`; `urgentFirstAid`, `helpGlossary`, `academyMissions` remain mounted. |
| **Dormant Cloud Dependencies** | **Contradictory** | `@supabase/supabase-js` and `@tanstack/react-query` remain in `package.json` (`0` callers in `src/`). |
| **Obsolete Root Script** | **Legacy** | `test-repo.js` references deleted RespiraCare `MockAlertRepository` and `src/types/alert`. |

---

# Deliverable C — Pillar A and B Architecture Audit

# SANAD B02 — Pillar A and B Architecture Audit (Deliverable C)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. Pillar A — AES Exposure Record (`aes_declarations`)

### 1.1 Persisted Field-Level Data Dictionary (`types.ts:170-218`, `AesGuardianDatabase.ts:266-295`, `DeclarationFormScreen.tsx`)

| Field | SQLite Type | Req/Opt | Default | Validation | Can Contain PII / Source ID? | Editable? | Spec Status (`P6-OQ-010`) |
|---|---|---|---|---|---|---|---|
| `id` | `INTEGER PK` | Auto | Auto | PK | No | No | Approved technical ID |
| `reference_number` | `TEXT NOT NULL UNIQUE` | Auto | `AES-YYYY-XXXXXX` | Unique | No | No | Approved |
| `declared_by_user_id` | `INTEGER NOT NULL FK` | Auto | Synthetic user ID | `demo_users(id)` | Synthetic only | No | Synthetic PFE only |
| `incident_date` | `TEXT NOT NULL` | **Required** | Today ISO `YYYY-MM-DD` | `isValidIsoDate` (`DeclarationFormScreen.tsx:406-415`) | No | Draft only | Pending `REQ-P1-07` |
| `incident_type` | `TEXT NOT NULL` | **Required** | `'percutaneous_exposure'` | `AES_INCIDENT_TYPES` (`'percutaneous_exposure' \| 'mucocutaneous_exposure' \| 'sexual_assault' \| 'other'`) | No | Draft only | **`sexual_assault` unverified** |
| `circumstances` | `TEXT` | Optional | `null` | Trimmed | **Yes (free-text risk)** | Draft only | Pending `P6-OQ-010` |
| `exposure_description` | `TEXT` | Optional | `null` | Trimmed | **Yes (free-text risk)** | Draft only | Pending `P6-OQ-010` |
| `protective_measures_taken` | `TEXT` | Optional | `null` | Trimmed | **Yes (free-text risk)** | Draft only | Pending `P6-OQ-010` |
| `department_code` | `TEXT` | Optional | `null` | Trimmed | Institutional context | Draft only | Pending `P6-OQ-010` |
| `notes` | `TEXT` | Optional | `null` | Trimmed | **Yes (free-text risk)** | Draft only | Pending `P6-OQ-010` |
| `status` | `TEXT NOT NULL` | Auto | `'draft'` | `VALID_TRANSITIONS` | No | Via transitions | **Contested** (review/closure states) |
| `submitted_at`, `created_at`, `updated_at` | `TEXT` | Auto | `null` / `now` | ISO 8601 | No | System | Approved technical metadata |

### 1.2 Lifecycle, Legacy Admin/CAPA & Unresolved Risks
- **Lifecycle (`AesGuardianDatabase.ts:663-670`):** `draft → submitted → under_review ↔ correction_requested → resubmitted → closed`.
- **Discrepancy (`EXP-002`):** `submitted`, `under_review`, `correction_requested`, `closed`, `administrative_reviews`, and `oh_coordinations` model an institutional administrative review workflow, which conflicts with the frozen Option A / `EXP-002` boundary (SANAD is a local personal record, not an official AT/CMI/CNAM declaration).
- **Route Status:** `adminReviewQueue`, `adminReviewAction`, `correctionResponse`, `surveillanceDashboard`, `preventionOverview`, `preventionRegister`, `preventionCreate`, `preventionActionDetail` are **unmounted in `AppNavigator.tsx`**, though their screens, DB tables, and `routes.ts` types remain in `src/`.
- **Deletion Gap:** `deleteAesDeclaration(id)` (`AesGuardianDatabase.ts:2363-2368`) executes `DELETE FROM aes_declarations WHERE id = ?` with no role or status check inside the method itself.
- **Unresolved Decisions Kept Open:** `P6-OQ-010` (field set), `P6-OQ-011` (A→B handoff), `P6-OQ-013` (retention/deletion), `P6-OQ-016` (PDF export), `REQ-P1-07` (validation relaxation), and `sexual_assault` removal (`DeclarationFormScreen.tsx:1419-1429` still renders it).

---

## 2. Pillar B — Care Orientation & Clinician-Defined Follow-Up

### 2.1 Consultation Preparation & Provenance (`nurse_incidents`, `care_plans`, `follow_up_milestones`)
- **Nurse Incident Capture (`NurseIncidentCaptureScreen.tsx`, Migration 11 & 13):** Supports `incident_date_precision` / `incident_time_precision` (`'exact' | 'approximate' | 'unknown' | 'legacy'`) and `circumstances_certainty` (`'known' | 'partial' | 'unknown' | 'unanswered'`), honoring the uncertainty principle (*"Ce que je ne sais pas, je ne l'invente pas"*). `source_context_status` (`'not_recorded' | 'unknown' | 'context_only'`) avoids source-patient identifiers.
- **Provenance Separation (`types.ts:305-326`, `AesGuardianDatabase.ts:536-573`):** `care_plans` tracks `consultation_provenance` and `j0_provenance` (`'nurse' | 'clinician' | null`), and `follow_up_milestones` tracks `updated_by_role` and `updated_by_user_id`. `NurseCarePlanProjection` strips `assigned_clinician_user_id` and `clinician_private_note`.
- **No PEP / Diagnosis / Risk Engine:** Verified absent across `src/features/aes-guardian/`.

### 2.2 Universal Scheduling Risk (`J0`, `J15`, `M1_5`, `M3`)
- **Verified Origin:** `clinicalProtocolConfig.ts:14-24` defines `J0: 0`, `J15: 15 (conditional: true)`, `M1_5: 45`, `M3: 90` with `validationStatus: 'pending_physician_approval'`, `validationReference: 'PV-7 / Audit Sections 8-9'`. These originate from the **Tunisian Guide National AES 2025**, not universal schedules.
- **Current Safeguard:** `AesGuardianDatabase.ts:1338-1345` enforces that `J15` remains `not_applicable` unless `j15_indicated === 1` is explicitly set by the assigned clinician (`setJ15Indication`). `care-follow-up-reminders.ts:32-49` evaluates reminders against already-entered `target_date` values (`upcomingSoonWindowDays: 7`) rather than auto-generating dates.
- **Open Tension (`P6-OQ-012`, `CARE-004`):** Eng Spec `P5.4.2` / `P6.6` specifies Pillar B follow-up views as transient by default, whereas the repo persists `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders` in SQLite (Migration 12). Owner decision `P6-OQ-012` remains open.

### 2.3 Legacy `UrgentFirstAidScreen` Hazard (`ISS-012`)
- **Verified State:** `AppNavigator.tsx:321-323` **still mounts** `urgentFirstAid` → `UrgentFirstAidScreen` (`NurseJourneyScreens.tsx:785-930`).
- **Runtime Gate:** Inside `UrgentFirstAidScreen`, `clinicalContentApproved` checks `CLINICAL_PROTOCOL_CONFIG.validationStatus === 'approved' || 'published'` (currently `'pending_physician_approval'`), hiding the `['wash', 'rinse', 'antiseptic']` + 300-second countdown template.
- **Risk:** The route and 300s template remain in live code; per `ISS-012`, it must not be revived and should be unmounted/removed in B11/B12 unless separately authorized.

---
