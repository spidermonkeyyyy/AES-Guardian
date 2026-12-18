# SANAD B04 — Shared Design System Consolidation Report

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B04 (Track A — Parallel Execution with B13)  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / Starting HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Date:** 2026-12-14  
**Scope Status:** Completed within strict repository preservation bounds (no UI framework replacement, no APK/Gradle builds, no owner diff overwritten)

---

## 1. Initial Shared Component Inventory

Audit covered `src/components/`, `src/components/saved/`, `src/theme/`, `src/hooks/usePressFeedback.ts`, and shared UI components housed under `src/features/aes-guardian/components/`.

### 1.1 Provider & Design Token Layer (`src/theme/`)

| File | Responsibility | Status | Preserved Decision |
|---|---|---|---|
| [ThemeContext.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/ThemeContext.tsx) | Light/dark/system theme state, AsyncStorage persistence (`@sanad/theme-mode`), semantic `colors` | Active (`M` pre-B04 owner edit) | Preserved |
| [SanadUiKittenProvider.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/SanadUiKittenProvider.tsx) | UI Kitten + Eva provider binding (`createSanadEvaTheme`, `createSanadEvaMapping`) | Active (`M` pre-B04 owner edit) | Preserved |
| [useAesThemePalette.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/useAesThemePalette.ts) | Maps `ThemeContext` `colors` into structured `AesThemePalette` (surfaces, borders, banners, typography) | Active | Preserved |
| [colors.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/tokens/colors.ts) & [aesColors.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/tokens/aesColors.ts) | Light/dark SANAD green palette (`#2e7d32` / `#4caf50`) + static domain/editorial tokens | Parallel token modules (Pre-existing) | Preserved; parallel debt logged |
| [fontFamilies.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/tokens/fontFamilies.ts) & [typography.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/tokens/typography.ts) & [aesTypography.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/tokens/aesTypography.ts) | Bilingual FR/EN/AR typography roles and Arabic diacritic (`normalizeTextStyleForLocale`) guard | Active | Preserved |
| [spacing.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/tokens/spacing.ts) & [shapes.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/theme/tokens/shapes.ts) & `aes*` tokens | Establishes `spacing.minTouchTarget = 48`, radii, shadows | Active | Preserved |

### 1.2 Base Primitives (`src/components/`)

| File | Usage Snapshot (`src/` excluding `__tests__`) | Role | Notes |
|---|---|---|---|
| [AppText.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppText.tsx) | ~72 consumer files | Canonical bilingual typography primitive (`allowFontScaling = true`, RTL diacritic guard) | Was missing from `src/components/index.ts` — now exported |
| [AppTextInput.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppTextInput.tsx) | ~10 consumer files | Canonical text input (`allowFontScaling = true`, `minHeight: 48`, `bare` mode) | Was missing from `src/components/index.ts` — now exported |
| [AppIcon.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppIcon.tsx) | ~37 consumer files | Canonical Hugeicons adapter (67 icons, RTL arrow/chevron resolution, decorative a11y hiding) | Preserved |
| [AnimatedAppIcon.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AnimatedAppIcon.tsx) | Tab bar, cards, dialogs, toasts | Restrained Reanimated icon motion with `useReducedMotion()` | Preserved |
| [SanadPressable.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/SanadPressable.tsx) | ~28 consumer files | Canonical pressable wrapper + `getSanadRippleConfig` Android ripple & reduced-motion opacity | Preserved |
| [SanadFeedbackIndicator.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/SanadFeedbackIndicator.tsx) | Activity feedback / form confirmation | Semantic feedback icon/loader indicator | Preserved |
| [SanadLogo.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/SanadLogo.tsx) | Splash / authentication | SANAD brand mark + wordmark | Uses `marginLeft` in `textContainer` (minor LTR/RTL debt noted) |
| [SanadKeyboardToolbar.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/keyboard/SanadKeyboardToolbar.tsx) | App-level keyboard bar | RTL-aware prev/next/done toolbar over `react-native-keyboard-controller` | Preserved |
| [AppButton.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppButton.tsx) | `Questionnaire.tsx` + 4 test suites | Boxy/pill-optional `ThemeContext` button (`small\|medium\|large`, `ghost` variant, `fullWidth = false`) | Exported `AppButtonProps`; fixed hardcoded `flexDirection: 'row'` in `contentRow` for RTL |
| [AppCard.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppCard.tsx) | `0` screen consumers (barrel export only) | Low-level card surface using `SanadPressable` | Exported `AppCardProps` + documented `AesCard` relationship |
| [AppHeader.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppHeader.tsx) | `0` screen consumers (tested in `practical-accessibility.test.tsx`) | Compact navigation bar header (`48x48` `SanadPressable` back button) | Exported `AppHeaderProps` + documented `AesScreenHeader` relationship |
| [AppInput.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppInput.tsx) | `0` screen consumers (barrel export only) | Composite label+input wrapper | Marked `@deprecated` (prefer `AesFormControl` + `AppTextInput`), exported `AppInputProps`, fixed RTL row/alignment |
| [styled.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/styled.ts) | `0` consumers anywhere in `src/` | Legacy style factories (`createButtonStyles`, `createCardStyles`, `createFieldStyles`) | Marked `@deprecated` (retained without deletion per preservation rule) |

### 1.3 Saved Compound Primitives (`src/components/saved/`)

- [AesFormControl.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesFormControl.tsx) — canonical form field wrapper (RTL label/required badge, `reservedErrorSpace`, alert live-region errors).
- [AesSearchBar.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesSearchBar.tsx) — search input (`minHeight: 48`, RTL icon order, `48x48` clear button upgraded from `Pressable` to `SanadPressable`).
- [AesDatePicker.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesDatePicker.tsx), [AesCalendar.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesCalendar.tsx), [dateOnly.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/dateOnly.ts) — locale-safe ISO calendar & modal picker (`AesDatePicker` imports `AesButton` from `features/aes-guardian/components/`).
- [AesConfirmDialog.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesConfirmDialog.tsx) — modal confirmation dialog (`AesConfirmDialog` imports `AesButton` from `features/aes-guardian/components/`).
- [AesToast.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesToast.tsx) — transient overlay toast context (`AesToastProvider`, `useAesToast`).
- [Alert.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/Alert.tsx) — persistent/dismissible inline or block banner (`@sanad/alert-dismissed:` persistence option).
- [Empty.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/Empty.tsx), [CircleProgress.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/CircleProgress.tsx), [AnimatedProgressCard.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AnimatedProgressCard.tsx), [ProgressIndicator.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/ProgressIndicator.tsx), [AesEventTimeline.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesEventTimeline.tsx), [AesPagination.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesPagination.tsx), [Questionnaire.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/Questionnaire.tsx).

### 1.4 Cross-Feature & Feature-Scoped Primitives (`src/features/aes-guardian/components/`)

- **De facto app-wide primitives (consumed across AES Guardian, Academy, `src/privacy/BiometricLockGate.tsx`, and `src/components/saved/`):**
  - [AesButton.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/components/AesButton.tsx) (~39+ consumer files; pill CTA, `minHeight: 48`, `primary|secondary|outline|green|danger`, `fullWidth = true`, Reanimated press scale + `getSanadRippleConfig`, RTL icon order).
  - [AesCard.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/components/AesCard.tsx) (~20 consumer files; `elevated`, `selected`, `accentBorderColor`, `AnimatedPressable` + `getSanadRippleConfig`).
  - [AesScreenHeader.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/components/AesScreenHeader.tsx) (used across AES Guardian + 11 Academy screens + `bilingual-typography.test.tsx`; editorial title, overline, `48x48` `SanadPressable` back button, RTL `titleRtl` top clearance preventing Arabic hamza clipping).
  - [AesScreenContainer.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/components/AesScreenContainer.tsx) (~22 consumer files; `SafeAreaView` + `ScrollView` / `KeyboardAwareScrollView`).
- **AES-Guardian domain components (kept feature-scoped):**
  - `AesOptionCard.tsx`, `AesRoundArrowButton.tsx`, `AesStatusBadge.tsx`, `DashboardMetricCard.tsx`, `AesLifecycleVisual.tsx`, `CarePlanFollowUp.tsx`.

---

## 2. Canonical Component Contract Decisions

| Shared Responsibility | Canonical Component | Contract Guarantees Verified |
|---|---|---|
| Theme & UI Kitten Provider | `ThemeProvider` + `SanadUiKittenProvider` | Light/dark/system parity; green Eva mapping; OS-scaled font tokens |
| Typography | `AppText` (`src/components/index.ts`) | `allowFontScaling = true` default; `normalizeTextStyleForLocale` Arabic diacritic guard; semantic tones |
| Text Input | `AppTextInput` (`src/components/index.ts`) | `allowFontScaling = true` default; `minHeight: 48` (`spacing.minTouchTarget`); `aria-invalid`; `bare` embedding |
| Labeled Field Wrapper | `AesFormControl` + `AppTextInput` (`src/components/index.ts`) | RTL label wrapping + required marker, `reservedErrorSpace`, alert live region (`AppInput` deprecated) |
| Primary / Workflow Pill CTA | `AesButton` (`src/features/aes-guardian/components`) | `minHeight: 48`, `aesRadii.pill`, `fullWidth = true`, loading/disabled a11y state, RTL `row-reverse`, Android ripple + `usePressFeedback` |
| Inline / Compact Form Button | `AppButton` (`src/components/index.ts`) | Preserved for `Questionnaire` & `size="small" \| "ghost"`; `minHeight >= 48`; RTL icon order fixed in B04 |
| Icons & Restrained Motion | `AppIcon` + `AnimatedAppIcon` (`src/components/index.ts`) | Hugeicons registry (67 icons), RTL mirroring, `useReducedMotion()` |
| Pressable Wrapper | `SanadPressable` (`src/components/index.ts`) | Canonical `getSanadRippleConfig` helper, borderless circular option, opacity press feedback |
| Screen Shell & Editorial Header | `AesScreenContainer` + `AesScreenHeader` | Safe-area & keyboard awareness; `48x48` circular back target; Arabic `titleRtl` clearance (`AppHeader` kept for compact nav bars) |
| Surface Card | `AesCard` (workflow) / `AppCard` (base) | Both use SANAD theme colors & ripple/press feedback |
| Feedback Overlays & Banners | `AesToastProvider` (transient) & `Alert` (inline/persistent) | Distinct responsibilities; non-duplicate |
| Search Input | `AesSearchBar` (`src/components/index.ts`) | `minHeight: 48`, RTL flex row, `48x48` `SanadPressable` clear button |
| Dialogs & Date Selection | `AesConfirmDialog`, `AesDatePicker`, `AesCalendar` | Focus management, draft-until-confirm, localized `Intl` formatting |

---

## 3. Duplicate & Overlap Audit

| Candidate Pair | Comparison Finding | Resolution Applied in B04 |
|---|---|---|
| `AppButton` vs `AesButton` | **Different APIs & visual geometry**: `AppButton` defaults to `fullWidth = false`, `shapes.button` radius, `size` (`small\|medium\|large`), `ghost` variant, used by `Questionnaire` and tested in `practical-accessibility.test.tsx`, `aes-toast.test.tsx`, `n5-interaction-navigation-polish.test.tsx`, `onboarding-demo-entry.test.tsx`. `AesButton` defaults to `fullWidth = true`, `aesRadii.pill`, `green` variant, used across 39 files. | **Do not merge blindly.** Preserved both; exported `AppButtonProps`, fixed `AppButton` RTL icon row (`getLayoutRowDirection`), documented distinct roles. |
| `AppCard` vs `AesCard` | Overlapping surface responsibility, distinct APIs (`variant: 'elevated'\|'outlined'\|'flat'` vs `elevated`, `selected`, `accentBorderColor`). `AppCard` has 0 production screen consumers. | Preserved `AppCard` compatibility export (`AppCardProps`) and documented `AesCard` as active workflow card. |
| `AppHeader` vs `AesScreenHeader` | `AesScreenHeader` adds editorial `overline`, `badge`, `wrapText`, and `titleRtl` Arabic diacritic clearance; used by AES Guardian & 11 Academy screens. `AppHeader` is compact and tested in `practical-accessibility.test.tsx`. | Preserved `AppHeader` (`AppHeaderProps`) and documented `AesScreenHeader` as canonical screen header. |
| `AppInput` vs `AesFormControl` + `AppTextInput` | True functional overlap; `AppInput` has `0` production screen consumers while `AesFormControl` + `AppTextInput` handles `reservedErrorSpace` and required/optional markers. | Marked `AppInput` `@deprecated` in favor of `AesFormControl` + `AppTextInput`, exported `AppInputProps`, and fixed RTL layout inside `AppInput` so remaining callers stay safe. |
| `Alert` vs `AesToast` | Complementary (inline/persistent alert banner vs transient overlay toast). | Kept both intact. |
| `styled.ts` vs Token/Component System | Unused legacy style factory (`0` imports anywhere in `src/`). | Marked `@deprecated`; file preserved untouched functionally. |
| `colors.ts` vs `aesColors.ts` / `typography.ts` vs `aesTypography.ts` | Two parallel token sets (`ThemeContext` vs static AES editorial tokens). Replacing either touches 80+ files and risks unintended visual drift. | Preserved both; tracked as B04/post-B04 alignment debt (`DEBT-B04-02`). |

---

## 4. Files Changed by Track A (B04)

| File | Nature of Change | Pre-B04 Git Status |
|---|---|---|
| [index.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/index.ts) | Re-exported canonical `AppText` (+ types) and `AppTextInput` (+ prop type), plus `AppButtonProps`, `AppCardProps`, `AppHeaderProps`, `AppInputProps`. | `M` (owner edits preserved) |
| [AppButton.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppButton.tsx) | Exported `AppButtonProps`; made `contentRow` RTL-aware via `useLayoutDirection()` + `getLayoutRowDirection(direction)` so icons flip in Arabic RTL identically to `AesButton`. | `M` (owner edits preserved) |
| [AppCard.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppCard.tsx) | Exported `AppCardProps` + clarified shared role vs `AesCard` in JSDoc. | `M` (owner edits preserved) |
| [AppHeader.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppHeader.tsx) | Exported `AppHeaderProps` + clarified shared role vs `AesScreenHeader` in JSDoc. | `M` (owner edits preserved) |
| [AppInput.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/AppInput.tsx) | Marked `@deprecated` in favor of `AesFormControl + AppTextInput`, exported `AppInputProps`, added RTL `getLayoutRowDirection` and `getLayoutTextAlign`/`writingDirection` parity. | Clean -> `M` |
| [styled.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/styled.ts) | Marked `@deprecated` noting 0 active consumers and canonical replacements. | Clean -> `M` |
| [AesSearchBar.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/saved/AesSearchBar.tsx) | Upgraded clear button from raw `<Pressable>` to `<SanadPressable rippleBorderless rippleRadius={24} pressedOpacity={0.78}>` matching `AppHeader`/`AesScreenHeader` press-feedback contract. | Clean -> `M` |
| [design-system-contracts.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/__tests__/design-system-contracts.test.tsx) | Added 5 B04 contract tests covering barrel exports, 48dp touch-target floor, OS `allowFontScaling`, Arabic RTL layout mirroring (`AppButton`, `AppInput`, `AesButton`, `AesScreenHeader`), and disabled state blocking. | New (`??`) |

---

## 5. Screenshot Evidence & Visual Comparison Record

- **Existing Visual Baselines Reviewed (Historical Captures from N5/N6 & Global Design System Passes):**
  - `docs/screenshots/SANAD_GLOBAL_DESIGN_SYSTEM_ACCEPTANCE/` (`01-welcome-fr.png` through `31-workspace-final-ar.png` — 31 PNGs validating the SANAD green identity, typography, cards, forms, and RTL layouts across workspaces).
  - `docs/screenshots/SANAD_N6_ANDROID_ACCEPTANCE/` (`54` PNGs indexed in [MANIFEST.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/screenshots/SANAD_N6_ANDROID_ACCEPTANCE/MANIFEST.md)). Note: `MANIFEST.md` records that N6 captures ran over an existing Metro/APK session while fresh APK build crashed at runtime (`08_CurrentBuild_runtime.png`), leaving native Android build verification out-of-scope until B22.
- **Before/After Visual Delta for B04 Consolidations:**
  - **Resting visual appearance: Zero pixel regression by construction.** No color tokens, border radii (`aesRadii`, `shapes`), spacing tokens (`48dp` floor), font sizes, or resting padding values were changed.
  - Changes affecting visuals/interactions are strictly **RTL directional correctness** (`AppButton` with `icon` in `'ar'`, `AppInput` in `'ar'`) and **Android touch feedback** (`AesSearchBar` clear button now emits borderless circular `SanadPressable` ripple + `0.78` pressed opacity).
  - Live emulator/device re-capture was **prohibited** in B04 ("Android builds/APKs: Strictly prohibited at this stage") and remains scheduled for B22.

---

## 6. Verification Executed

| Check Command | Scope | Result |
|---|---|---|
| `npm test -- --watchAll=false src/components/__tests__ src/theme/__tests__ src/features/academy/__tests__ src/features/academy/activities/__tests__ src/features/academy/screens/__tests__` | Track A + Track B targeted suites (including new `design-system-contracts.test.tsx` + all 14 existing `src/components/__tests__` & 2 `src/theme/__tests__`) | **PASS** — **38 / 38 suites**, **470 / 470 tests**, 29.452 s |
| `npm test -- --watchAll=false` | Entire repository Jest suite (after all edits) | **PASS** — **114 / 114 suites**, **2,007 / 2,007 tests**, 73.584 s |
| `npm run typecheck` (`tsc --noEmit`) | Whole repository TypeScript validation | **PASS** — exit code 0 |
| `npm run lint` (`eslint .`) | Whole repository ESLint check | **PASS** — **0 errors** (379 pre-existing warnings; **0** warnings/errors in B04 files) |

---

## 7. Remaining Design-System Debt & Known Risks

1. **`DEBT-B04-01` (Layer Inversion — Deferred to Post-Owner Diff Integration):** `AesButton`, `AesCard`, `AesScreenHeader`, and `AesScreenContainer` are global cross-feature primitives (consumed by `src/features/academy/`, `src/privacy/BiometricLockGate.tsx`, and `src/components/saved/{AesDatePicker,AesConfirmDialog}`) that currently live inside `src/features/aes-guardian/components/`. Relocating those 4 files during B04 would have overwritten active owner uncommitted modifications (`M`) on those exact files; physical promotion to `src/components/` with compatibility re-exports should occur immediately after the owner commits or snapshots existing dirty work.
2. **`DEBT-B04-02` (Parallel Token Files):** `src/theme/tokens/colors.ts` + `typography.ts` (`ThemeContext`) and `aesColors.ts` + `aesTypography.ts` (`useAesThemePalette`) still coexist cleanly without visual conflict.
3. **`DEBT-B04-03` (RTL Margin Detail in `SanadLogo`):** [SanadLogo.tsx:45-47](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/components/SanadLogo.tsx#L45-L47) uses `marginLeft: spacing.sm` instead of `marginStart`. Low impact (wordmark "SANAD"), safe to switch to `marginStart` or keep centered.
4. **`DEBT-B04-04` (`Questionnaire.tsx` Button Style Consistency):** `Questionnaire` uses `AppButton` (`shapes.button` radius) rather than `AesButton` (`aesRadii.pill`). Retained intact until owner chooses whether Questionnaire aligns to pill CTAs.
5. **Runtime Risk:** Jest tests validate component trees, props, styles, and simulated RTL/theme behavior using mocked Reanimated/Navigation/Native primitives; actual Android device font scaling, hardware ripple clipping, keyboard toolbar height, and APK startup remain **unverified at runtime** until B22 (especially given the N6 debug APK startup failure noted in `SANAD_N6_ANDROID_ACCEPTANCE/MANIFEST.md`).
