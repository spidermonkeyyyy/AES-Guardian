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
