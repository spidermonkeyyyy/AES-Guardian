# SANAD M0.1 — Global UI/UX and Interaction Refinement Report

**Mission type:** Targeted implementation and regression verification  
**Parent audit:** SANAD M0 Full Repository, Product and Application Audit  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Report date:** Sun Dec 20 2026  
**Report file:** `docs/SANAD_M0_1_GLOBAL_UI_UX_AND_INTERACTION_REFINEMENT_REPORT.md`  
**Final verdict:** A — Batch complete; all acceptance criteria met.

---

## 1. Executive Summary

SANAD M0.1 is the first non-clinical implementation batch following the M0 full application audit. It addresses two verified M0 UI/UX findings where implementation was justified by current repository evidence and did not require external approvals:

1. **M0-UI-03 (P1 — Confirmed defect):** `BreathingAnimation.tsx` ran a continuous `withRepeat(..., -1, true)` animation with no `useReducedMotion()` check. Fixed by adding `useReducedMotion()` from `react-native-reanimated`; when the system reduced-motion preference is active, the animation resolves to static values (`scale: 1.0`, `opacity: 1.0`) instead of looping.

2. **M0-UI-02 (P1 — Confirmed defect, partially):** `AcademySourceCard.tsx` renders an interactive `SanadPressable` lesson chip (`minHeight: 40`) with an `onPress` handler, below the 48dp touch-target minimum. Fixed by adding `hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}`, expanding the interactive hit area to 48dp without changing the visual component dimensions.

Five other M0-UI-02/M0-UI-04/M0-UI-05 claims were reviewed against current code and found **already addressed** (no change needed): `AppButton` already uses `spacing.minTouchTarget` (48) for all sizes; `AesScreenHeader`, `AesCalendar`, and `DeclarationFormScreen` already use 48dp touch targets; `AesLifecycleVisual`'s 36dp `statusNode` is non-interactive (`accessibilityRole="text"`); `LiquidGlassNavigation` already sets `maxFontSizeMultiplier={1.35}`; `AesButton` already uses `minHeight: 48` (not fixed `height`); `AppText` already supports `maxFontSizeMultiplier` and `allowFontScaling`.

Navigation findings (M0-NAV-01, M0-NAV-02, M0-NAV-03) were reviewed per Scope E but **no routes were changed** in this batch, as route cleanup requires a separate coherent batch. The Academy's independent, at-will access principle is preserved.

Verification: Full Jest suite — **120 suites / 1,860 tests passed, 0 failed** (was 118/1,857; +3 tests from 2 new test files). TypeScript — 0 errors. ESLint — 0 errors. `git diff --check` — exit 0. Pre-existing dirty work preserved.

---

## 2. Research-First Reconciliation

All nine mandated documents were read and reconciled:

| # | Document | Status | Reconciliation note |
|---|----------|--------|---------------------|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Present | P0–P3 register and open approval actions confirmed. No P0/P1 clinical blocker is touched by this batch. |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Present | Codebase evidence IDs verified; some M0 line-number citations were stale (corrected in §5). |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Present | No clinical content, approval states, or publication statuses modified. |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Present | Baseline was at commit `490a302`; current HEAD `77c4a7b` has already fixed several M0-claimed UI defects (48dp touch targets, RTL manifest, cleartext traffic). |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Present | Batch fits within Stage 2 repository hygiene; no out-of-scope features introduced. |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Present | No architectural changes; preserves RN 0.76.9 + op-sqlite + Zustand + Reanimated 3 stack. |
| 7 | `SANAD_Programme_IV_Master_Research_Report.md` | Present | Research-only; no repo changes. Session-only Academy progress preserved. |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Present | No gamification introduced; no XP/badges/leaderboards; no design-system replacement. |
| 9 | `SANAD_M0_FULL_APPLICATION_AUDIT_AND_REMAINING_WORK_ROADMAP.md` | Present | M0 findings M0-UI-02, M0-UI-03, M0-UI-04, M0-UI-05 reviewed; implementation limited to justified corrections. |

**Confirmed absent (not reconstructed):**
- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` — absent.
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` — absent.
- Research Programme I — absent; not reconstructed.

---

## 3. Repository Baseline and Dirty-State Preservation

Confirmed before any modification:

| Property | Value |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Pre-existing modified tracked files | 12 (all `src/features/academy/*`, from A39/A43) |
| Pre-existing untracked artifacts | `.env`, A28–A50 reports, `docs/SANAD_M0_FULL_APPLICATION_AUDIT_AND_REMAINING_WORK_ROADMAP.md`, `docs/superpowers/`, `replace_m401.ps1` |
| Git operations performed | None (no add, commit, push, fetch, reset, clean, stash, restore, branch switch) |
| Dependencies installed/upgraded | None |
| Android/native/emulator | None |
| `.env` read or modified | No |

All pre-existing dirty work is preserved. The only new tracked modifications are the two source files and two test files listed in §7.

---

## 4. M0 Findings Reviewed

The following M0 findings were reviewed for M0.1 scope:

| M0 ID | Priority | Finding | M0.1 Disposition |
|---|---|---|---|
| M0-UI-01 | P2 | `@ui-kitten` declared but renders zero widgets | Not in scope (P2, housekeeping, deferred) |
| M0-UI-02 | P1 | Touch targets below 48dp: `AppButton` small 36dp, `AesLifecycleVisual` 36dp, `AesScreenHeader` 40dp, `AesCalendar` 40dp, `DeclarationFormScreen` 44dp | **Partially confirmed** — `AppButton`, `AesScreenHeader`, `AesCalendar`, `DeclarationFormScreen` already use 48dp in current code; `AesLifecycleVisual` statusNode is non-interactive. One genuine defect found: `AcademySourceCard` lessonChip (40dp, interactive). Fixed. |
| M0-UI-03 | P1 | `BreathingAnimation` lacks `useReducedMotion()` | **Confirmed** — Fixed. |
| M0-UI-04 | P1 | `maxFontSizeScaling` set in only one file | **Already addressed** — `LiquidGlassNavigation` has `maxFontSizeMultiplier={1.35}`; `AppText` supports the prop. |
| M0-UI-05 | P1 | `AesButton` fixed `height: 48` risk at 2× font | **Already addressed** — `AesButton` uses `minHeight: 48` (not fixed `height`), so it can grow vertically. |
| M0-NAV-01 | P1 | Option B legacy routes still mounted | **Reviewed only** — No route changes in this batch (Scope E). |
| M0-NAV-02 | P1 | Dual clinician care detail routes | **Reviewed only** — No route changes in this batch. |
| M0-NAV-03 | P0 | Education tab unavailable to non-nurse roles | **Reviewed only** — No authorization changes in this batch. Academy access principle preserved. |

---

## 5. Findings Confirmed, Rejected, or Reclassified

### Confirmed and fixed (2 findings)

| ID | Priority | Classification | File | Root cause | Correction |
|---|---|---|---|---|---|
| M0-UI-03 | P1 | Confirmed defect | `src/features/authentication/widgets/BreathingAnimation.tsx` | Continuous `withRepeat(-1, true)` animation with no motion-preference check | Added `useReducedMotion()`; static values when reduced motion is active |
| M0-UI-02 (AcademySourceCard) | P1 | Confirmed defect | `src/features/academy/components/AcademySourceCard.tsx` | Interactive `lessonChip` SanadPressable (`minHeight: 40`) with `onPress` but no expanded hit area | Added `hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}` → 48dp touch area without visual change |

### Reviewed — already addressed in current code (no change needed)

| ID | Priority | Classification | File | Evidence |
|---|---|---|---|---|
| M0-UI-02 (AppButton) | P1 | Reclassified — already fixed | `src/components/AppButton.tsx` | All sizes use `spacing.minTouchTarget` (48); `smallContainer` at line 147 uses `minHeight: spacing.minTouchTarget` |
| M0-UI-02 (AesLifecycleVisual) | P1 | Reclassified — not a touch target | `src/features/aes-guardian/components/AesLifecycleVisual.tsx` | `statusNode` `minHeight: 36` at line 222, but `StatusNode` has `accessibilityRole="text"` and is not a Pressable |
| M0-UI-02 (AesScreenHeader) | P1 | Reclassified — already fixed | `src/features/aes-guardian/components/AesScreenHeader.tsx` | `topRow` `minHeight: 48` (line 148); `backButton` `width: 48, height: 48` (lines 152–157) |
| M0-UI-02 (AesCalendar) | P1 | Reclassified — already fixed | `src/components/saved/AesCalendar.tsx` | `navButton` `minWidth/minHeight: 48` (line 182–187); `weekdayCell` `minHeight: 48` (line 192); `dayCell` `minWidth/minHeight: 48` (lines 200–201) |
| M0-UI-02 (DeclarationFormScreen) | P1 | Reclassified — already fixed | `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` | `headerTopRow` `minHeight: 48` (line 1722); `backButton` `width: 48, height: 48` (lines 1725–1726) |
| M0-UI-04 | P1 | Reclassified — already addressed | `src/navigation/LiquidGlassNavigation.tsx` | `maxFontSizeMultiplier={1.35}` at line 189; `AppText.tsx` supports `maxFontSizeMultiplier` prop (line 72) and `allowFontScaling = true` (line 71) |
| M0-UI-05 | P1 | Reclassified — already addressed | `src/features/aes-guardian/components/AesButton.tsx` | `minHeight: 48` (line 146), not fixed `height`; container can grow vertically with scaled text |

### Reviewed — deferred (no source change in this batch)

| ID | Priority | Classification | Reason deferred |
|---|---|---|---|
| M0-NAV-01 | P1 | Confirmed defect | Route cleanup requires a separate coherent batch; not done automatically per Scope E |
| M0-NAV-02 | P1 | Confirmed defect | Route cleanup requires a separate coherent batch |
| M0-NAV-03 | P0 | Confirmed defect | Authorization/role changes require supervisor approval (ADR-02); not in M0.1 scope |

---

## 6. Implementation Details

### 6.1 Fix 1: `BreathingAnimation.tsx` — Reduced motion support (M0-UI-03)

**File:** `src/features/authentication/widgets/BreathingAnimation.tsx`

**Change:** Added `useReducedMotion` import from `react-native-reanimated`, added `const reduceMotion = useReducedMotion()`, and modified the `useEffect` to check `reduceMotion` before starting the continuous animation. When reduced motion is active, `scale` is set to `1.0` and `opacity` to `1.0` (static fallback), and the effect returns early without scheduling the repeating animation.

**Before:**
```tsx
useEffect(() => {
  scale.value = withRepeat(withSequence(withTiming(1.08, ...), withTiming(0.92, ...)), -1, true);
  opacity.value = withRepeat(withSequence(withTiming(1.0, ...), withTiming(0.7, ...)), -1, true);
}, [scale, opacity]);
```

**After:**
```tsx
useEffect(() => {
  if (reduceMotion) {
    scale.value = 1.0;
    opacity.value = 1.0;
    return;
  }
  scale.value = withRepeat(withSequence(withTiming(1.08, ...), withTiming(0.92, ...)), -1, true);
  opacity.value = withRepeat(withSequence(withTiming(1.0, ...), withTiming(0.7, ...)), -1, true);
}, [scale, opacity, reduceMotion]);
```

**Rationale:** Follows the same pattern used elsewhere in the codebase (`SanadFeedbackIndicator`, `AnimatedAppIcon`, `AesConfirmDialog`, `AesToast`, `Alert`, `AnimatedProgressCard`, `CircleProgress`, `ProgressIndicator`, `AcademyEducationalAnimationRenderer`, `LiquidGlassNavigation`). Preserves the intended visual communication (breathing logo) when motion is allowed; provides a static fallback when the user has requested reduced motion. No new animation dependencies introduced.

### 6.2 Fix 2: `AcademySourceCard.tsx` — Touch target expansion (M0-UI-02)

**File:** `src/features/academy/components/AcademySourceCard.tsx`

**Change:** Added `hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}` to the interactive `lessonChip` `SanadPressable` (lines 283–297). The visual component remains `minHeight: 40`, but the interactive hit area expands to 48dp (40 + 4 + 4 = 48 in each dimension).

**Before:**
```tsx
<SanadPressable
  key={lesson.lessonId}
  accessibilityRole="button"
  accessibilityLabel={`${t('academy.lesson.open', locale)}: ${lesson.title}`}
  onPress={() => onOpenLesson(lesson.moduleId, lesson.lessonId)}
  pressedOpacity={0.86}
  rippleTone="surface"
  clipRipple
  style={[styles.lessonChip, { borderColor: palette.primaryAction }]}
  testID={`academy-reference-lesson-${source.id}-${lesson.lessonId}`}
>
```

**After:** Same, plus `hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}`.

**Rationale:** Per mission requirement, "prefer increasing the interactive hit area without unnecessarily increasing visual component dimensions." `SanadPressable` extends `Omit<PressableProps, 'style' | 'android_ripple'>`, so `hitSlop` passes through to the underlying `Pressable`. `rippleTone`, `clipRipple`, `pressedOpacity`, and disabled-state behavior are preserved. No overlapping touch regions introduced (the chip is a standalone item in a list, not nested within another pressable).

---

## 7. Exact Changed-File Inventory

### Modified source files (2)

| File | Change |
|---|---|
| `src/features/authentication/widgets/BreathingAnimation.tsx` | Added `useReducedMotion()` import and reduced-motion branch in `useEffect` |
| `src/features/academy/components/AcademySourceCard.tsx` | Added `hitSlop` to interactive `lessonChip` SanadPressable |

### New test files (2)

| File | Purpose |
|---|---|
| `src/features/authentication/__tests__/BreathingAnimation.test.tsx` | Tests rendering in normal and reduced-motion modes |
| `src/features/academy/components/__tests__/AcademySourceCard.test.tsx` | Tests lesson chip renders and `onOpenLesson` fires on press |

### Pre-existing modified files (12, untouched by M0.1)

All `src/features/academy/*` files from A39/A43, preserved as-is.

---

## 8. Root Causes Corrected

| Finding | Root cause | Correction |
|---|---|---|
| M0-UI-03 | `BreathingAnimation` used `withRepeat(..., -1, true)` unconditionally, ignoring the system reduced-motion preference | Added `useReducedMotion()` guard; static fallback when active |
| M0-UI-02 (AcademySourceCard) | Interactive `lessonChip` had visual size 40dp with no `hitSlop` compensation, producing a sub-48dp touch target | Added `hitSlop` to expand touch area to 48dp without visual change |

---

## 9. Tests Added or Modified

| Test file | Tests | Coverage |
|---|---|---|
| `src/features/authentication/__tests__/BreathingAnimation.test.tsx` | 2 | Renders without reduced motion; renders static fallback with reduced motion |
| `src/features/academy/components/__tests__/AcademySourceCard.test.tsx` | 1 | Lesson chip renders; `onOpenLesson` fires with correct args on press |

Both test files follow existing repository patterns: `ThemeProvider` wrapper, `react-native-reanimated` mock with configurable `useReducedMotion` (matching `SanadFeedbackIndicator.test.tsx` and `AnimatedAppIcon.test.tsx` patterns), `@testing-library/react-native` `render`/`fireEvent`.

No existing tests were modified.

---

## 10. Verification Results

| Check | Command | Result |
|---|---|---|
| Full Jest suite | `npx jest --no-coverage` | **120 suites / 1,860 tests passed, 0 failed** (was 118/1,857 at M0 baseline; +3 tests, +2 suites) |
| Academy suite | `npx jest src/features/academy --no-coverage` | **24 suites / 398 tests passed** (unchanged from M0 baseline) |
| TypeScript | `npx tsc --noEmit` | **0 errors** |
| ESLint (changed files) | `npx eslint <4 files>` | **0 errors, 2 pre-existing warnings** (unused `View` import and unused `size` prop in `BreathingAnimation.tsx`) |
| `git diff --check` | `git diff --check` | **exit 0** (only LF/CRLF informational warnings) |

The `ThemeProvider` hydration `console.error` warnings observed during test runs are pre-existing (appear in other tests too) and are warnings, not failures.

---

## 11. Navigation Reconciliation (Scope E)

Per mission requirements, routes were **reviewed but not changed**. Findings:

### Route declaration inventory (`src/navigation/routes.ts`)
- **32 declared keys** in `RootStackParamList`
- **21 mounted** in `AppNavigator.tsx`
- **11 unmounted** (declared but not rendered)

### Mounted route inventory (`src/navigation/AppNavigator.tsx`)
**Always available:** `aesSplash`, `aesAccess`, `aesLanguageSelect`, `aesDisclaimer`, `aesDemoPicker`, `academy`, `academyModule`, `academyLesson`, `academyGlossary`, `academyFavorites`, `academyProgress`, `academySearch`, `academyReferences`, `academyRevision`, `academyPractice`, `aesGuardianWorkspace`, `urgentFirstAid`, `personalCare`, `consultationPreparation`, `incidentCapture`.

**Conditional (nurseMode):** `declarations`, `newDeclaration`, `declarationDetails`, `submissionConfirmation`, `nurseIncidentDetail`, `nurseIncidentList`, `aesGuardianProfile`.

**Conditional (clinicianMode):** `notificationCentre`, `clinicianCareQueue`, `clinicianCareDetail`, `clinicianCarePlanDetail`, `ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent`.

### Navigation findings

| Finding | Status | Detail |
|---|---|---|
| M0-NAV-01: Option B legacy routes still mounted | Reviewed, not changed | `declarations`, `newDeclaration`, `declarationDetails` (nurseMode); `clinicianCareQueue`, `clinicianCareDetail` (→`OhCoordinationDetailScreen`), `ohCoordinationQueue`, `ohCoordinationDetail` (clinicianMode). Route cleanup deferred to a separate batch. |
| M0-NAV-02: Dual clinician care detail routes | Reviewed, not changed | `clinicianCareDetail` → `OhCoordinationDetailScreen` (legacy) vs `clinicianCarePlanDetail` → `ClinicianCarePlanDetailScreen` (new Option A). Both mounted under clinicianMode. |
| M0-NAV-03: Education tab restricted | Reviewed, not changed | Education tab only in `NURSE_DESTINATIONS`, rendered when `canAccessNurseWorkspace` (i.e., `getProductRole === 'nurse'`). `oh_professional` gets `ClinicianModeHomeScreen`; `quality_staff`/`tech_admin` get `RestrictedModeScreen`. Requires supervisor approval (ADR-02) to change. |
| Notification resolver | Verified | Historical report cited wrong path (`src/navigation/`); actual file is `src/features/aes-guardian/navigation/notification-navigation-resolver.ts`. Not modified in this batch. |

**Academy access principle preserved:** The Academy (`academy` guest route) is accessible without role restriction, and the education tab remains available to nurse roles. No new institutional roles or authorization behavior introduced.

---

## 12. Remaining UI/UX Defects

The following UI/UX findings from M0 remain unresolved and are recommended for subsequent batches:

| ID | Priority | Finding | Recommended batch |
|---|---|---|---|
| M0-NAV-01 | P1 | Unmount Option B legacy routes | M2 (Pillar A/B workflow improvements) |
| M0-NAV-02 | P1 | Consolidate dual clinician care detail routes | M2 |
| M0-NAV-03 | P0 | Unlock education tab for all roles | M2 (requires supervisor approval, ADR-02) |
| M0-UI-01 | P2 | Remove or gate dormant `@ui-kitten` dependency | M5 (security/hygiene) |
| M0-C-04 | P2 | Wire `Questionnaire.tsx`, `CircleProgress` into Academy | M3 |
| M0-UI-04 (global) | P1 | Apply `maxFontSizeMultiplier` consistently beyond `LiquidGlassNavigation` | M4 (global UI/UX refinement) |

---

## 13. Known Limitations

1. **No device accessibility verification:** TalkBack, 200% font scaling, colour contrast, and Arabic RTL on physical device remain unverified (deferred to M9 per M0 constraints). Touch-target corrections are code-level only.
2. **Navigation changes deferred:** Route cleanup (M0-NAV-01, M0-NAV-02) and education tab unlock (M0-NAV-03) require separate batches and, in the case of M0-NAV-03, supervisor approval.
3. **ESLint warnings:** Two pre-existing warnings in `BreathingAnimation.tsx` (unused `View` import, unused `size` prop) are warnings, not errors, and were not introduced by this batch.
4. **`hitSlop` not visually verified:** The 48dp touch area is implemented at the `Pressable` level but has not been verified on a physical device.

---

## 14. Recommended Next Implementation Batch

**M2 — Pillar A/B workflow improvements** is the recommended next batch, addressing:

1. Unmount Option B legacy routes (M0-NAV-01) while preserving v1–v12 migrations
2. Consolidate dual `clinicianCareDetail` / `clinicianCarePlanDetail` routes (M0-NAV-02)
3. Fix notification navigation resolver to `clinicianCarePlanDetail`
4. Add draft-resume route param `{incidentId}` to capture route
5. Relax exposure capture validation (approximate time, optional circumstances) — requires owner approval (REQ-P1-07)
6. Wire `Questionnaire.tsx` and `CircleProgress` into Academy flow

Prerequisites: M0.1 complete; no external approvals required for route cleanup or touch-target work; owner approval needed for REQ-P1-07.

---

## 15. Final Verdict

**A — Batch complete; all acceptance criteria met.**

- Every implemented correction is supported by repository evidence.
- Reduced-motion behavior is correct (static fallback when `useReducedMotion()` is active).
- Applicable touch targets are corrected (`AcademySourceCard` lessonChip → 48dp hit area) without changing visual dimensions.
- Text layout is robust within the approved scaling policy (already addressed in current code).
- No frozen scope decision is violated (no welcome/splash redesign, no design-system replacement, no new animation libraries).
- No clinical or publication governance is bypassed.
- Existing Academy integrity remains intact (24 suites / 398 tests unchanged).
- All relevant tests pass (120 suites / 1,860 tests, 0 failed).
- TypeScript has zero errors.
- ESLint has zero errors.
- `git diff --check` passes.
- Pre-existing dirty work remains preserved.

---
*End of report. Targeted implementation batch complete; no repository mutations beyond the two source fixes and two test files.* 
