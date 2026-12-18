# SANAD P21 — Application-Wide French / Arabic Language Experience

## Disposition

**P21 is implemented and verified for the application source.** Français and العربية are supported as persisted runtime locales, with English retained because it already existed. The application uses locale subscribers and shared layout-direction helpers so mounted screens update coherently, and Android now declares RTL support. Native Arabic rendering and navigation remain device-unverified.

## Research materials consulted

The P21 implementation used the repository's existing localization and implementation evidence, including:

- SANAD research programme and Programme IV master report.
- SANAD evidence/source and repository-reality materials.
- P03 complete theme system implementation report.
- P04 practical accessibility implementation report.
- P05 keyboard controller implementation report.
- P07 glossary foundation implementation report.
- P08 feedback implementation report.
- P11/P27 incident timeline and follow-up summary report.
- P12 clinician dashboard implementation report.
- P18 Academy progress tracker implementation report.
- P19 Academy search implementation report.
- P20 Home shortcuts implementation report.
- P23 visual glossary implementation report.
- Existing Wave 3, Wave 4 and final-handoff localization audits.

Programme I was not reconstructed.

## Repository baseline and preservation

- **Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
- **Baseline:** 97 Jest suites / 1,790 tests passed, TypeScript passed, ESLint 0 errors / 376 warnings, and `git diff --check` passed.
- The worktree contained tracked modifications and untracked/generated files before P21. Those existing changes and Android/Gradle paths were preserved.
- No branch, commit, reset, clean, stash, fetch, pull, push, checkout or switch operation was performed.
- No APK, Android build, dependency change, or Gradle regeneration was performed.

## Existing localization architecture and coverage findings

P21 uses a centralized runtime locale architecture:

- Supported locales: `fr`, `en`, `ar`.
- French remains the default locale.
- English is retained because it was already supported.
- Persisted locale key: `@sanad/locale`.
- Persistence: `@react-native-async-storage/async-storage`.
- Runtime propagation: `setLocale()`, `subscribeLocale()` and `useLocale()`.
- Layout direction: `resolveLayoutDirection()` and `useLayoutDirection()`.
- Root layout and navigation content already apply application direction using logical layout helpers.
- Settings exposes Français, English and العربية.
- A separate onboarding language selector also exists and uses the same persisted locale store.
- Back-button, tab, keyboard-toolbar and chevron behavior has locale/direction-aware helpers.
- Academy content, notification content and the major declaration, nurse, clinician and care-plan surfaces use the centralized `t()` infrastructure.
- Mixed Arabic/Latin identifiers and formatting continue to use stored schema and identifier values unchanged.

The representative confirmed hard-coded production placeholder gap was the nurse incident HH:MM input. It now uses the localized translation key `incident.timePlaceholder`.

### Coverage inventory

| Area | Existing FR/AR support | P21 result |
|---|---|---|
| Settings and language control | FR/EN/AR selection and persistence | Preserved and strengthened with RTL capability |
| Root and navigation direction | Shared root/navigator direction helpers | Preserved; Android manifest RTL support added |
| Declaration workflows | Central localized dictionaries | Preserved; hard-coded nurse time placeholder localized |
| Nurse incident workflows | Localized labels, validation and policy copy | Preserved and updated |
| Clinician dashboard/care plans | Localized screens and timelines | Preserved |
| Academy navigation/content | FR/EN/AR dictionary and RTL-aware readers | Preserved; no progress semantics changed |
| Glossary/search | Existing localization and P07/P23 publication gates | Preserved; no P07/P23 publication changes |
| Notifications/dialogs/toasts/feedback | Central notification and feedback translation infrastructure | Preserved and covered by focused locale-switch testing |
| Dates/numbers/identifiers | Stable storage formats; locale-aware presentation retained | No database format or incident semantics changed |

## Implementation details

The P21 source changes are intentionally narrow:

1. Added `android:supportsRtl="true"` to `android/app/src/main/AndroidManifest.xml`.
2. Added React Native `I18nManager.allowRTL()` handling when selecting or initializing a locale.
3. Added `incident.timePlaceholder` to the `TranslationKey` union and all FR, EN and AR dictionaries.
4. Updated `NurseIncidentCaptureScreen` to render the localized HH:MM placeholder.
5. Added a focused runtime locale/RTL regression test.

The app does not use `I18nManager.forceRTL()` or change native restart behavior. `setLocale()` updates the centralized locale immediately and also allows RTL support for Arabic. This preserves unsaved state and avoids losing unrelated navigation/settings state.

No native app reload or restart is required by P21's source implementation. If native device behavior differs in a later Android build, it is a native verification limitation rather than a language-store or application-layout failure.

## Files changed

- `android/app/src/main/AndroidManifest.xml`
- `src/localization/index.ts`
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`
- `src/features/aes-guardian/__tests__/notification-localization.test.ts`

No P07/P23 glossary content or publication lifecycle was changed.

## RTL behavior

Implemented and retained:

- Arabic resolves to RTL at application root and shared layout helpers.
- Navigation content and directional controls use shared locale direction.
- Logical text alignment and row direction are available through existing helpers.
- Bottom navigation and stack back behavior remain direction-aware.
- Medical and educational illustrations are not mirrored by P21.
- French and English remain LTR.
- Mixed Latin identifiers, dates and technical strings remain unchanged from internal storage.

Remaining native limitations require an attached Android environment:

- Real Arabic glyph shaping and bidi rendering.
- Native keyboard RTL behavior.
- Native navigation stack and bottom-tab behavior.
- Native text/input direction in all screens.
- RTL device/locale transition behavior.

No device or emulator was attached.

## Translation completeness and unresolved wording

The centralized FR, EN and AR maps remain complete for the translated `TranslationKey` union. The focused notification suite also verifies complete French/English/Arabic notification output and fallback behavior.

Clinical/legal Arabic and French terminology remains marked where the source explicitly requires professional validation. P21 did not invent or alter clinical instructions. Any wording with unresolved clinical meaning remains outside P21 and must be resolved by qualified Tunisian healthcare/legal review before it is represented as approved clinical guidance.

## Test and verification results

| Check | Baseline | Final |
|---|---:|---:|
| Jest suites | 97 passed | 97 passed |
| Jest tests | 1,790 passed | 1,791 passed |
| TypeScript | Passed | Passed |
| ESLint | 0 errors, 376 warnings | 0 errors, 375 warnings |
| `git diff --check` | Passed | Passed |

Focused localization testing passed 49 tests, including:

- FR/AR runtime locale switching.
- `I18nManager.allowRTL(true/false)` behavior.
- Persisted locale key architecture.
- Notification translation completeness and fallback.
- French, English and Arabic notification content.
- Locale-independent notification persistence.
- Nurse time-placeholder translation key availability.

The full Jest suite passed 97/97 suites and 1,791/1,791 tests.

## Remaining blockers and recommendations

- Perform native RTL acceptance with an Android device/emulator before declaring native visual acceptance complete.
- Re-run with a real Arabic keyboard and mixed Arabic/Latin strings in declaration, care-plan and Academy workflows.
- Conduct a professional clinical/legal review of translations marked by source comments as requiring validation.
- Continue periodic hard-coded-string scans for genuinely user-visible copy, but do not alter P07/P23 publication status or invent clinical meanings.
- No P16 educational animation expansion was introduced.

## P21 disposition

P21 is complete at the application-source level: FR/AR locale selection is persistent and shared, English remains supported, mounted app surfaces use centralized locale state and RTL helpers, Android now declares RTL support, and the representative remaining nurse placeholder gap is localized. Native device acceptance, professional clinical translation validation and real Arabic keyboard verification remain explicit follow-up work.
