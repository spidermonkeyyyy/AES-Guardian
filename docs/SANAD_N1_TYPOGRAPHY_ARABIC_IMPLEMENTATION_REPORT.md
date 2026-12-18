# SANAD — N1 Implementation Report
## Typography, System Font Scaling & Arabic Correctness

**Workstream:** SANAD UX Refinement — Batch N1  
**Disposition:** **IMPLEMENTED — SOURCE/MOCK-TESTED (Android Runtime Pending N6)**  
**Date:** 2026-12-09  

---

## 1. Executive summary

Batch N1 implemented SANAD's approved shared font-scaling amendment, Arabic typography normalization, and root/component RTL row-direction alignment across shared typography primitives, navigation chrome headers/tabs, onboarding, Nurse hub/detail screens, Profile, and Declaration/Correction screens without altering clinical logic, database schemas, onboarding flow structure, or bottom-navigation architecture.

All `105` Jest suites (`1,911` tests), `npm run typecheck`, `npm run lint` (`0` errors, `379` pre-existing warnings), and `git diff --check` pass after the final edit. No Android APK build, Gradle command, emulator run, or physical-device inspection was performed; native Android font-scale geometry and Arabic optical rendering remain scheduled for **Batch N6**.

---

## 2. Documents and decisions consulted

Consulted directly in the repository:
- [sanad-prompt-standard SKILL.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/.agents/skills/sanad-prompt-standard/SKILL.md)
- [chart.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/.unslop-anything/chart.md) and Dr. Unslopovich diagnosis [2026-12-09-2208-nurse-app.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/.unslop-anything/visits/2026-12-09-2208-nurse-app.md)
- [SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md)
- [SANAD_PHASE2E10_BILINGUAL_TYPOGRAPHY_FOUNDATION.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_PHASE2E10_BILINGUAL_TYPOGRAPHY_FOUNDATION.md)
- [SANAD_MOTION_TACTILE_BATCH_E3_ROOT_CAUSE_REPORT.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_MOTION_TACTILE_BATCH_E3_ROOT_CAUSE_REPORT.md)
- [SANAD_MOTION_TACTILE_BATCH_E4_TARGETED_CORRECTIONS_REPORT.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_MOTION_TACTILE_BATCH_E4_TARGETED_CORRECTIONS_REPORT.md)
- [AES_GUARDIAN_PHASE2E1_BATCH11_1_SHARED_RTL_LAYOUT_DIRECTION_REPORT.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/AES_GUARDIAN_PHASE2E1_BATCH11_1_SHARED_RTL_LAYOUT_DIRECTION_REPORT.md)
- [SANAD_UX_REFINEMENT_BATCH_05_ACCESSIBILITY_AND_SMALL_SCREEN_RESILIENCE.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_UX_REFINEMENT_BATCH_05_ACCESSIBILITY_AND_SMALL_SCREEN_RESILIENCE.md)
- [SANAD_VISUAL_INTERACTION_BATCH_E16_WHOLE_APP_DEFECT_SWEEP.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_VISUAL_INTERACTION_BATCH_E16_WHOLE_APP_DEFECT_SWEEP.md)
- [SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md), [SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md), and [SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md)
- Ground Zero Arabic emulator captures [24_NurseHome_ar_light_top.png](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_FULL_UI_AUDIT_GROUND_ZERO/24_NurseHome_ar_light_top.png), [23_Profile_ar_dark_scrolled.png](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_FULL_UI_AUDIT_GROUND_ZERO/23_Profile_ar_dark_scrolled.png), and [32_aesSplash_ar_light.png](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_FULL_UI_AUDIT_GROUND_ZERO/32_aesSplash_ar_light.png)

**Documentation gap recorded honestly:** Separate external transcripts named "the three Claude UX discovery conversations" were not present as standalone files under `docs/`; existing UX discovery/refinement outcomes in `docs/SANAD_UX_REFINEMENT_BATCH_*` and `docs/SANAD_W3_*` were used alongside the live repository.

**Binding product-owner decisions applied:**
- **Decision A (P04 Font Scaling Amendment):** Reversed global `allowFontScaling={false}` on `AppText`; enabled OS scaling by default for normal content while applying `maxFontSizeMultiplier={1.35}` narrowly to constrained fixed chrome (`LiquidGlassNavigation` tab labels and `DirectionalStackHeaderTitle`).
- **Decision B (Liquid Glass Navigation):** Retained unchanged in layout/design; updated only tab-label scaling bounds and Arabic line height/writing direction.
- **Decision C (Nurse Home Simplification):** Deferred to **Batch N3**; no Nurse Home shortcuts or quick-access cards were removed in N1.

---

## 3. Initial repository state

Recorded at Batch N1 pre-edit inspection:
- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
- **Porcelain status:** `345` total entries (`137` tracked modifications, `208` untracked entries, `0` staged entries)

---

## 4. Actual diagnosis and root causes

1. **Global OS font-scaling lock (`src/components/AppText.tsx:92`):** `AppText` placed `allowFontScaling={false}` after `{...props}`, silently disabling Android OS font scaling across all production text (an `rg -n "<Text\b" src/` audit confirmed zero raw production `<Text>` elements bypass `AppText`).
2. **Button/Header wrapping fragility under scaling:** `AppButton` and `AesButton` lacked `flexShrink: 1` on button label text inside flex rows, and `AppHeader` clamped titles and subtitles to `numberOfLines={1}`.
3. **Arabic script breaks under Latin typography transforms:** `AesScreenHeader` (`overline`), `LanguageSelectionScreen` (`overline`), `PrototypeDisclaimerScreen` (`amberBadgeText`), `DeclarationFormScreen` (`stepIndicatorText`, `disclaimerText`), `DeclarationDetailsScreen` (`sectionLabel`, `reviewComment`), and `CorrectionResponseScreen` (`fieldLabel`, `separationNoticeText`) applied non-zero `letterSpacing` (`0.5`–`1.2`), `textTransform: 'uppercase'`, or oblique `fontStyle: 'italic'` unconditionally regardless of `ar` locale.
4. **Root `direction: layoutDirection` vs nested `flexDirection` behavior verified from Ground Zero evidence:** Comparing `24_NurseHome_ar_light_top.png` and `32_aesSplash_ar_light.png` against live source showed that on Android (`I18nManager.isRTL === false`), explicit `flexDirection: 'row-reverse'` (`getLayoutRowDirection`) mirrors cleanly right-to-left (`SplashScreen` header, `languageRow`, `appearanceRow`), whereas rows omitting it (`AesGuardianProfileScreen`'s `modeButton` / `identityRow` / `biometricButton`, `NurseJourneyScreens`'s `ActionCard`, `DemoAccountPickerScreen`'s `infoBanner`, `PrototypeDisclaimerScreen`'s `badgeRow`/`amberBadge`, `DeclarationFormScreen`'s `headerTopRow`, `CorrectionResponseScreen`'s `inputLabelRow`, and `AppHeader`) remained LTR in Arabic. Removing root `App.tsx:57` was intentionally avoided to preserve ADR-10 / P04 test and theme-container stability; instead missing child row-direction/alignment declarations were fixed consistently.

---

## 5. Files changed and reasons for each change

### Source files (`17` files)
1. `src/theme/tokens/fontFamilies.ts` — Added shared `normalizeTextStyleForLocale(style, locale)` helper to clear non-zero `letterSpacing`, `uppercase` transforms, and `italic` slant on Arabic runs while leaving explicitly LTR runs (e.g., `"SANAD"` wordmark) intact.
2. `src/components/AppText.tsx` — Enabled OS font scaling by default (`allowFontScaling = true`, forwarding `maxFontSizeMultiplier`), reused single flattened style across role inference and locale normalization, and enforced `normalizeTextStyleForLocale` for Arabic.
3. `src/components/AppTextInput.tsx` — Explicitly defaulted `allowFontScaling = true` and applied `normalizeTextStyleForLocale` so Arabic text inputs never inherit stray tracking.
4. `src/components/AppButton.tsx` — Added `flexShrink: 1` and centered text alignment on `baseText` so scaled multi-word button labels wrap inside `minHeight` bounds.
5. `src/features/aes-guardian/components/AesButton.tsx` — Added `flexShrink: 1` on `baseText` so scaled button copy wraps cleanly alongside leading/trailing icons.
6. `src/components/AppHeader.tsx` — Switched `headerContainer` and `leftRow` to RTL-aware `row-reverse` / `row`, applied `textAlign`/`writingDirection`, and relaxed `numberOfLines` from `1` to `2` for scaled headings/subtitles.
7. `src/navigation/LiquidGlassNavigation.tsx` — Applied `maxFontSizeMultiplier={1.35}` on tab labels plus Arabic `lineHeight: 17` (vs `15` LTR) and `writingDirection: direction`.
8. `src/navigation/DirectionalStackBackButton.tsx` — Applied `maxFontSizeMultiplier={1.35}` to single-line `DirectionalStackHeaderTitle` inside native Android header height constraints.
9. `src/features/aes-guardian/components/AesScreenHeader.tsx` — Moved `letterSpacing: 0.6` and `textTransform: 'uppercase'` behind `!rtl`, applying `letterSpacing: 0`, `textTransform: 'none'`, right alignment, and RTL writing direction in Arabic.
10. `src/features/aes-guardian/screens/LanguageSelectionScreen.tsx` — Guarded `overline` (`letterSpacing: 0`, `textTransform: 'none'`, RTL writing direction when `ar` selected) and added `writingDirection` on header text.
11. `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx` — Applied `rowDirection` to `badgeRow` and `amberBadge` and cleared `letterSpacing` on Arabic `amberBadgeText`.
12. `src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx` — Wired `useLayoutDirection()` to mirror `infoBanner` (`getLayoutRowDirection`) and align `bannerText` (`textAlign`, `writingDirection`).
13. `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` — Updated shared `ActionCard` to apply `getLayoutRowDirection(direction)`, `getLayoutTextAlign(direction)`, and `writingDirection`; aligned `NurseCareHubScreen` (`recordRow`) and `NurseIncidentDetailScreen` metadata/status/notice text in RTL.
14. `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx` — Applied `rowDirection` to `identityRow`, notification toggle button (`biometricButton` with `alignItems: 'center'` + `gap: 10`), settings link, and `nurse-profile-help` (`modeButton`, directly addressing Ground Zero capture 24); aligned card titles/body copy and added vertical button padding (`paddingVertical: 10` / `12`) for wrapped scaled labels.
15. `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — Aligned wizard `headerTopRow` RTL direction, cleared Arabic tracking on `stepIndicatorText`, and removed synthetic italic styling from Arabic `disclaimerText`.
16. `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx` — Cleared `letterSpacing`/`uppercase` on `sectionLabel` and synthetic italics on `reviewComment` when rendered in Arabic.
17. `src/features/aes-guardian/screens/CorrectionResponseScreen.tsx` — Wired RTL row direction (`inputLabelRow`), alignment, `textInput` direction/alignment, and Arabic guards on `fieldLabel` and `separationNoticeText`.

### Automated test files (`6` files)
18. `src/components/__tests__/practical-accessibility.test.tsx` — Updated P04 tests for default `allowFontScaling: true`, explicit `maxFontSizeMultiplier={1.35}`, explicit `allowFontScaling={false}` override, `AppTextInput` scaling, and `AppHeader` RTL/2-line wrapping.
19. `src/theme/__tests__/bilingual-typography.test.tsx` — Added assertions verifying Arabic tracking/uppercase/italic stripping while preserving explicit LTR `"SANAD"` brand tracking and French Latin styling.
20. `src/navigation/__tests__/LiquidGlassNavigation.test.tsx` — Added assertions for `maxFontSizeMultiplier={1.35}`, `allowFontScaling={true}`, `numberOfLines={2}`, and Arabic `lineHeight: 17` vs French `15`.
21. `src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx` — Added assertions for Arabic `LanguageSelectionScreen` overline, `AesScreenHeader` overline, and `DemoAccountPickerScreen` `infoBanner` RTL text properties.
22. `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx` — Added RTL `row-reverse` assertions on `AesGuardianProfileScreen` (`nurse-profile-help`, `nurse-profile-local-notifications-toggle`).
23. `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx` — Added RTL `row-reverse` and Arabic alignment assertions on `NurseReportScreen` `ActionCard`.

---

## 6. Font-scaling policy before and after

| Surface | Before N1 (P04) | After N1 (Amended P04) | Rationale |
|---|---|---|---|
| Normal content (`AppText`, `AppTextInput` body, headings, labels, buttons, banners, forms, Academy reading text) | `allowFontScaling={false}` forced globally after `{...props}` | `allowFontScaling={true}` default (no cap) | Clinical legibility for Android users increasing OS text size |
| Compact 5-tab capsule bar (`LiquidGlassNavigation`) tab labels | `allowFontScaling={false}` inherited | `allowFontScaling={true}` + `maxFontSizeMultiplier={1.35}` (`numberOfLines={2}`) | Scales meaningfully while staying inside 5-column pill capsule proportions |
| Native stack header title (`DirectionalStackHeaderTitle`) | `allowFontScaling={false}` inherited (`numberOfLines={1}`) | `allowFontScaling={true}` + `maxFontSizeMultiplier={1.35}` (`numberOfLines={1}`) | Fits constrained native stack header bar without overflowing |
| Explicit caller opt-out | Ignored (`false` forced) | Supported via `allowFontScaling={false}` prop | Narrow, explicit escape hatch when justified |

---

## 7. Arabic/RTL corrections

- **Shared enforcement (`fontFamilies.ts` + `AppText` + `AppTextInput`):** Any Arabic text (`locale === 'ar'`, excluding runs explicitly marked `writingDirection: 'ltr'` such as `"SANAD"`) resets non-zero `letterSpacing` to `0`, `textTransform: 'uppercase'` to `'none'`, and synthetic `fontStyle: 'italic'` to `'normal'`.
- **Token/component parity:** `AesScreenHeader`, `LanguageSelectionScreen`, `PrototypeDisclaimerScreen`, `DeclarationFormScreen`, `DeclarationDetailsScreen`, and `CorrectionResponseScreen` pass locale-appropriate tracking/case/slant styles directly rather than relying solely on downstream flattening.
- **Line-height & bidirectional alignment:** `LiquidGlassNavigation` tab labels apply `lineHeight: 17` and `writingDirection: 'rtl'` in Arabic; `DemoAccountPickerScreen` banner, `NurseJourneyScreens` `ActionCard` / `NurseCareHubScreen` / `NurseIncidentDetailScreen`, `AesGuardianProfileScreen` rows/cards, `PrototypeDisclaimerScreen` warning badge, `AppHeader`, `DeclarationFormScreen` top bar, and `CorrectionResponseScreen` rows mirror via `getLayoutRowDirection` / `rtl` consistently.

---

## 8. Component-level changes

Shared UI components (`AppText`, `AppTextInput`, `AppButton`, `AesButton`, `AppHeader`, `AesScreenHeader`, `LiquidGlassNavigation`, `DirectionalStackBackButton`) plus Nurse/onboarding/declaration consumers were updated in place without introducing external libraries, altering theme tokens or brand colors (`#f8f5f0`, `#2e7d32`, `#1c2a1f`, `#4caf50`), or changing Academy lesson content.

---

## 9. Tests executed and exact results

All automated checks below were executed **after the final code and test edits** and reflect **Source/Mock-tested** React Native Testing Library / Jest coverage (NOT Android emulator or physical-device execution):

- **Focused N1 suites (`7` suites):**
  `npx jest src/components/__tests__/practical-accessibility.test.tsx src/theme/__tests__/bilingual-typography.test.tsx src/theme/__tests__/SanadUiKittenProvider.test.tsx src/navigation/__tests__/LiquidGlassNavigation.test.tsx src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx --runInBand --no-coverage`
  -> **7 passed, 7 total; 151 tests passed, 151 total; 0 skipped.**
- **Full repository Jest suite:**
  `npx jest --runInBand`
  -> **105 passed, 105 total; 1,911 tests passed, 1,911 total; 0 snapshots; Time: 214.433 s.**
- **Detector check (`unslop-anything/scripts/detect.js src --platform mobile --json`):**
  -> `filesScanned: 191`, `fixed-text-size` reduced from `1` to `0` (`42` remaining non-scaling findings for future batches / baseline tells).

---

## 10. TypeScript and lint results

- `npm run typecheck` (`tsc --noEmit`) -> **Exit code `0`**, 0 errors.
- `npm run lint` (`eslint .`) -> **Exit code `0`**, `0` errors, `379` pre-existing warnings (unchanged from baseline; 0 new warnings introduced).
- `git diff --check` -> **Exit code `0`** (LF/CRLF working-copy notices only).

---

## 11. Regressions discovered and how they were handled

1. Updating `AppText` to enable font scaling broke the legacy P04 assertion in `practical-accessibility.test.tsx` (`expect(...allowFontScaling).toBe(false)`), which was expected under Decision A; replaced with assertions covering default scaling (`true`), `maxFontSizeMultiplier={1.35}`, explicit opt-out (`false`), and `AppTextInput`.
2. Adding `setLocale('fr')` in `practical-accessibility.test.tsx` `afterEach` emitted a React `act(...)` warning on first test run; wrapped inside `act(() => setLocale('fr'))`, eliminating the warning in subsequent runs.

---

## 12. Repository preservation verification

- **Branch / HEAD unchanged:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`.
- **Porcelain status (pre-edit -> post-report):** `345` -> `366` total entries (`137` -> `144` tracked entries, `208` -> `222` untracked entries, `0` -> `0` staged entries). Note: no unrelated files were reverted or removed; only N1 source/test edits and this report (plus session skill/chart/visit files recorded earlier) were added.
- Zero `git add`, `commit`, `push`, `fetch`, `pull`, `reset`, `clean`, `stash`, `checkout`, native directory deletions, dependency changes, APK builds, `adb`, or emulator actions occurred.

---

## 13. What was not tested

- Android native runtime visual rendering, Yoga wrapping/clipping under real Android Display/Font Size scaling presets (`Default`, `Large`, `Largest`), `ReadexPro-Variable.ttf` native variable weight rendering, `LiquidGlassNavigation` live Arabic pill spacing, keyboard IME height interaction with scaled labels, TalkBack focus order, and Light/Dark real-device rendering were **not tested** (Android builds/emulator execution prohibited in N1).

---

## 14. Remaining risks and blockers

- **Stale Ground Zero captures:** Existing screenshots under `docs/screenshots/SANAD_FULL_UI_AUDIT_GROUND_ZERO/` predate both Copilot's recent internal fixes and N1.
- **Native scaling risk on unchecked fixed/compact rows:** Components such as multiline inputs or narrow tablet/split viewports could still wrap awkwardly at high OS font scales (`1.5x`+) until inspected visually in Batch N6.
- **Unvirtualized lists (`23` static hits) & generic fallback alerts (`error.generic`):** Intentionally out of scope for N1; reserved for N2 and N4.

---

## 15. Exact Android acceptance checks recommended for later (Batch N6)

When Android builds are authorized in Batch N6 (closing Android Studio cleanly first if Gradle cache lock recurs):
1. Verify cold splash, onboarding (`LanguageSelectionScreen` AR/FR, `PrototypeDisclaimerScreen`, `AccessScreen`), and Nurse tabs in **Arabic RTL + French**, **Light + Dark**.
2. Set Android System **Font size** to `Default`, `Large`, and maximum practical size and walk:
   - `LiquidGlassNavigation` tab bar (confirm `التثقيف`, `الإبلاغ عن تعرض`, `الملف الشخصي` remain cleanly centered without clipping inside the capsule pill)
   - `NurseHomeScreen`, `NurseReportScreen`, `NurseCareHubScreen`, `AesGuardianProfileScreen` (verify `nurse-profile-help` icon on right, chevron on left in Arabic), `NurseIncidentCaptureScreen`, `DeclarationFormScreen`, and `DeclarationDetailsScreen`
   - `AppButton` / `AesButton` and `AesScreenHeader` multi-line wrapping with zero clipped copy or overlap.
3. Capture refreshed Nurse-only Ground Zero screenshots + updated `MANIFEST.md`.

---

## 16. Explicit confirmation: Liquid Glass navigation retained

Confirmed: [LiquidGlassNavigation.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/navigation/LiquidGlassNavigation.tsx) was retained with its existing capsule visual structure, animations, haptics, and tab architecture intact. Only label scaling bounds (`maxFontSizeMultiplier={1.35}`) and Arabic `lineHeight` / `writingDirection` were refined.

---

## 17. Explicit confirmation: Nurse Home simplification deferred

Confirmed: **Nurse Home simplification (`N3`) was NOT performed in Batch N1.** All existing shortcuts and quick-access rows in `NurseHomeScreen` remain unchanged and queued as the next approved UX batch (`N3` / after or ordered with `N2`).
