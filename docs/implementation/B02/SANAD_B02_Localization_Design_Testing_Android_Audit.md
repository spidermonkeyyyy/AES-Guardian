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
