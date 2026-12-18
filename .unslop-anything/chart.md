# Chart

Stack: React Native 0.76.9 (`react` 18.3.1, `newArchEnabled=false`, Hermes), React Navigation 6 (`@react-navigation/native-stack`, `@react-navigation/bottom-tabs`), `@op-engineering/op-sqlite` 11.4.9, `react-native-keyboard-controller` 1.14.5, `@ui-kitten/components` 6.2.1.
Platforms: Android (`com.sanad`), Nurse-only demonstration build (`NURSE-001` / `exposed_professional`), offline-first local SQLite (`fr` default, `en`, `ar` RTL; Light and Dark themes).
Visits: on

## Top tasks
1. Urgent first-aid orientation and blood-exposure incident capture (`NurseHomeScreen` -> `UrgentFirstAidScreen` / `NurseIncidentCaptureScreen`)
2. Structured AES incident declaration, local draft/submission tracking, and clinician-defined care follow-up (`NurseHomeScreen` -> `DeclarationFormScreen`, `DeclarationListScreen`, `PersonalCareScreen`)
3. Offline independent AES educational Academy and glossary lookup (`NurseHomeScreen` / `NurseEducationHomeScreen` -> `AcademyLandingScreen` / `HelpGlossaryScreen`)

## Users and context
Hospital nurses on Android smartphones running offline in busy clinical settings; bilingual (`fr` / `ar` RTL first-class, `en` secondary), synthetic local-only data, no live hospital backend or clinical decision engine.

## Brand
- Color: Warm cream `#f8f5f0` & deep brown `#3e2723` (light), forest canvas `#1c2a1f` & `#2d3a2e` surface (dark), SANAD green `#2e7d32` / `#4caf50` (`src/theme/tokens/colors.ts`).
- Type: `IBMPlexSans` (Latin), `IBMPlexSansArabic` & `ReadexPro-Variable` (Arabic) defined in `src/theme/tokens/fontFamilies.ts`.
- Keep: SANAD wordmark & green/cream identity, bespoke light/dark welcome artwork (`SplashScreen.tsx`), offline-first synthetic-data notices, clinical review-pending safety gates (`UrgentFirstAidScreen`), and P05 keyboard accessory toolbar (`SanadKeyboardToolbar.tsx`).
- Style: none (custom SANAD design system; do not swap to generic Material 3 or iOS templates).

## Accepted
- `LiquidGlassNavigation` (`src/navigation/LiquidGlassNavigation.tsx`): Retained temporarily through N1–N5 while refining Arabic labels, spacing, and bounded font scaling; evaluate keeping vs replacing only after N6 Android visual evidence (user approved, 2026-12-09).
- Custom `AesScreenHeader` / `DirectionalStackBackButton`: Retained visual styling while verifying Android predictive-back compatibility in N5 (user approved, 2026-12-09).
- Entrance & Home amendment authorization: User explicitly authorized N3 simplification of `AccessScreen` (removing dead-end Sign-in alert), bypassing the 1-item `DemoAccountPickerScreen` into direct Nurse entry (preserving `aesDisclaimer` on first launch and synthetic disclaimers), and pruning duplicated tab rows on `NurseHomeScreen` (user approved, 2026-12-09).
- P04 `allowFontScaling` amendment authorization: User explicitly authorized N1 reversal of global `allowFontScaling={false}` on `AppText` in favor of OS scaling on content plus `maxFontSizeMultiplier` caps on tight fixed chrome (user approved, 2026-12-09).

## Off limits
- Non-Nurse / unreachable admin and occupational-health routes (`AdminReview*`, `OhCoordination*`, `Prevention*`, `SurveillanceDashboardScreen`): Excluded from Nurse-only UI work.
- Database business logic, clinical protocol/PEP rules, and hospital server/HIS integrations: Unchanged offline-first boundaries.
- APK builds, Gradle/emulator/device runs: Deferred until N6 unless explicitly authorized per batch.
