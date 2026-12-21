# SANAD Impl 01 — Shared Motion Foundation Report

## (1) Objective and scope

**Objective:** Establish one small, reusable motion vocabulary for SANAD so later batches do not hardcode incompatible durations or reintroduce flashy animation. This is a foundation batch, not a visual redesign.

**Scope:**
- Inspect whether a shared motion token/helper module already exists; extend it if so, create one canonical module if not.
- Define duration tokens, easing presets, and pure guard helpers for reduced motion and large accessibility font scaling, based on existing SANAD motion (press ~80–120 ms, toast fade ~160–200 ms, check-draw ~380 ms).
- Provide a reduced-motion-aware entrance/exit helper usable by components that already use `FadeIn`/`FadeOut`, without changing current visual behavior merely to force adoption.
- Integrate the shared module into existing motion primitives only where the substitution is behavior-preserving. Keep existing exports and props stable.
- Provide a safe layout-transition helper only if a genuinely simple non-text row use exists; it must disable under reduced motion and large font scaling (including the 2.0× case). Do not apply `LinearTransition` or `itemLayoutAnimation` globally.

**Preserve:** current press scales, `AnimatedAppIcon` names and reduced-motion fallback, `SanadFeedbackIndicator` variants, toast timing defaults, existing tests.

**Must not:** add dependencies, create a context provider, introduce Reanimated 4 shared transitions, hero transitions, particles, confetti, tilt, parallax, shimmer or hover effects, refactor unrelated components.

---

## (2) Documentation and research consulted

The following SANAD documentation and source files were inspected before implementation:

- `docs/SANAD_MOTION_TACTILE_BATCH_A1_REANIMATED_COMPATIBILITY.md` — Reanimated 3.18.2 compatibility confirmation; lists compatible APIs (`useSharedValue`, `useAnimatedStyle`, `withTiming`, `FadeIn`/`FadeOut`, `useReducedMotion`, etc.).
- `docs/SANAD_MOTION_TACTILE_BATCH_B_SHARED_PRESS_AND_SUCCESS_MICROINTERACTIONS_REPORT.md` — Existing `usePressFeedback.ts` (press-in 80 ms, press-out 120 ms) and shared press-response integration.
- `docs/SANAD_MOTION_TACTILE_BATCH_C_NAVIGATION_MOTION_REPORT.md` — Navigation motion, `useReducedMotion()` gating for stack transitions.
- `docs/SANAD_MOTION_TACTILE_BATCH_E4_TARGETED_CORRECTIONS_REPORT.md` — Layout and status-bar corrections; no motion foundation module.
- `docs/SANAD_ANIMATED_ICON_BATCH_0_COMPATIBILITY_REPORT.md` — Reanimated pattern compatibility; reduced-motion gating requirements.
- `docs/SANAD_ANIMATED_ICON_BATCH_1_FOUNDATION_REPORT.md` — `AnimatedAppIcon` foundation (check-draw 380 ms, chevron-rotate 240 ms).
- `docs/SANAD_ANIMATED_ICON_BATCH_2_BOTTOM_NAVIGATION_REPORT.md` — Bottom navigation integration.
- `docs/SANAD_ANIMATED_ICON_BATCH_3_NOTIFICATION_BELL_REPORT.md` — Notification bell `bell-ring`.
- `docs/SANAD_ANIMATED_ICON_BATCH_4_CONTEXTUAL_CHECKMARK_REPORT.md` — `check-draw` contextual integration.
- `docs/SANAD_ANIMATED_ICON_BATCH_5_ACCORDION_AND_ARROW_REPORT.md` — `chevron-rotate` integration.
- `docs/SANAD_ANIMATED_ICON_BATCH_6_TOAST_DIALOG_REPORT.md` — Toast and confirmation dialog `entrance-pop` integration.
- `src/hooks/usePressFeedback.ts` — Existing press-feedback hook (hardcoded 80/120 ms).
- `src/components/AnimatedAppIcon.tsx` — Existing animated icon (hardcoded 380 ms check-draw, 240 ms chevron).
- `src/components/SanadFeedbackIndicator.tsx` — Existing feedback indicator (uses `useReducedMotion`).
- `src/components/saved/AesToast.tsx` — Existing toast (FadeInUp 200 ms, FadeOutUp 160 ms).
- `src/components/saved/ProgressIndicator.tsx` — Existing progress indicator (hardcoded 150 ms).
- `src/components/saved/AesConfirmDialog.tsx` — Existing confirm dialog (FadeIn 180 ms, FadeOut 140 ms).
- `src/components/saved/Alert.tsx` — Existing alert (hardcoded 220/320 ms).
- `src/theme/tokens/*` — Theme tokens (spacing, radii, colors, typography).
- `package.json` — Confirms `react-native-reanimated@3.18.2`, React Native `0.76.9`.

**Deep-research material about Reanimated patterns and DesignSpells:** Searched the repository for "DesignSpells", "designspells", and "reanimated pattern" content. No such research material exists in the repository. The only mention of reduced-motion test patterns is in `docs/SANAD_M0_1_GLOBAL_UI_UX_AND_INTERACTION_REFINEMENT_REPORT.md` (line 217), which describes existing test mock patterns but is not DesignSpells material. This is reported as a negative finding: no external design pattern reference was available to consult.

---

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified and untracked user files from prior batches).
- **Pre-existing modified tracked files:** 99 tracked modified, 1 tracked deleted, hundreds of untracked (android build cache, reports, screenshots, etc.). These were preserved and not touched.
- **No shared motion token/helper module existed.** The closest existing motion logic was `src/hooks/usePressFeedback.ts` (press feedback only, hardcoded durations).

---

## (4) Findings and decisions

**Finding 1: No shared motion module exists.** The repository has no canonical motion token or helper module. Motion durations are hardcoded across primitives:
| Primitive | Hardcoded durations (ms) |
|---|---|
| `usePressFeedback.ts` | press-in 80, press-out 120 |
| `AesToast.tsx` | FadeInUp 200, FadeOutUp 160 |
| `AesConfirmDialog.tsx` | FadeIn 180, FadeOut 140 |
| `ProgressIndicator.tsx` | progress step 150 |
| `Alert.tsx` | alert enter 220, alert exit 320, maxHeight exit 300 (no matching token) |
| `AnimatedAppIcon.tsx` | check-draw 380, chevron-rotate 240 |

**Finding 2: No DesignSpells research material exists.** This was a negative finding; no external pattern reference was consulted.

**Finding 3: All primitives already use `useReducedMotion()` from Reanimated 3.18.2.** No `PixelRatio.getFontScale()` usage exists in source for font-scale gating.

**Decision 1: Create `src/hooks/useMotion.ts`** as the canonical shared motion module, following the established `src/hooks/` structure (alongside `usePressFeedback.ts` and `useTriggerOnRisingEdge.ts`).

**Decision 2: Integrate only where behavior-preserving.** Duration values are unchanged (e.g. 80 ms stays 80 ms); only the source of the value changes from a literal to the shared token.

**Decision 3: No layout-transition helper created.** No genuinely simple non-text row use case exists in the codebase that requires `LinearTransition` or `itemLayoutAnimation`. The requirement's "only if" condition is not met.

**Decision 4: Alert integration limited to matching durations.** Alert's `duration: 300` maxHeight exit has no matching token and was left unchanged.

---

## (5) Implementation performed

### New module: `src/hooks/useMotion.ts`

Exports:
- `motionDuration` — duration tokens (ms): `pressIn` 80, `pressOut` 120, `toastEnter` 200, `toastExit` 160, `confirmDialogEnter` 180, `confirmDialogExit` 140, `checkDraw` 380, `chevronRotate` 240, `progressStep` 150, `alertEnter` 220, `alertExit` 320.
- `motionEasing` — easing presets: `easeOut`, `press`, `linear`.
- `MOTION_LARGE_FONT_SCALE_THRESHOLD` — constant `2.0`.
- `isLargeFontScale(threshold?)` — pure function using `PixelRatio.getFontScale()`.
- `shouldDisableMotion(reducedMotion, fontScale?, threshold?)` — pure guard (reduced motion OR large font scale).
- `useReducedMotionGuard()` — hook wrapping Reanimated's `useReducedMotion()`.
- `useMotionDisabled(fontScaleThreshold?)` — hook combining reduced motion and font scale.
- `getFadeTransition(reducedMotion, enterMs, exitMs)` — returns `{ entering, exiting }` for `FadeIn`/`FadeOut`; `undefined` under reduced motion.
- `getFadeUpTransition(reducedMotion, enterMs, exitMs)` — returns `{ entering, exiting }` for `FadeInUp`/`FadeOutUp`; `undefined` under reduced motion.

### Behavior-preserving integrations

1. **`src/hooks/usePressFeedback.ts`** — `duration: 80` → `motionDuration.pressIn`; `duration: 120` → `motionDuration.pressOut`.
2. **`src/components/saved/AesToast.tsx`** — Replaced `entering={reducedMotion ? undefined : FadeInUp.duration(200)}` / `exiting={reducedMotion ? undefined : FadeOutUp.duration(160)}` with `getFadeUpTransition(reducedMotion, motionDuration.toastEnter, motionDuration.toastExit)`.
3. **`src/components/saved/AesConfirmDialog.tsx`** — Replaced `entering={reducedMotion ? undefined : FadeIn.duration(180)}` / `exiting={reducedMotion ? undefined : FadeOut.duration(140)}` with `getFadeTransition(reducedMotion, motionDuration.confirmDialogEnter, motionDuration.confirmDialogExit)`.
4. **`src/components/saved/ProgressIndicator.tsx`** — `duration: 150` → `motionDuration.progressStep`.
5. **`src/components/saved/Alert.tsx`** — `duration: 220` → `motionDuration.alertEnter`; `duration: 320` → `motionDuration.alertExit`. The `duration: 300` maxHeight exit has no matching token and was left unchanged.
6. **`src/components/AnimatedAppIcon.tsx`** — `duration: 240` (chevron-rotate) → `motionDuration.chevronRotate`; `duration: 380` (check-draw) → `motionDuration.checkDraw`.

### New tests: `src/hooks/__tests__/useMotion.test.tsx`

29 tests covering:
- All `motionDuration` token values.
- `motionEasing` preset presence.
- `MOTION_LARGE_FONT_SCALE_THRESHOLD` = 2.0.
- `isLargeFontScale` at default (1.0), below 2.0, exactly at 2.0, above 2.0, custom threshold.
- `shouldDisableMotion` with reduced motion on/off, font scale at/above 2.0, custom scale+threshold.
- `useReducedMotionGuard` hook (on/off).
- `useMotionDisabled` hook (default, reduced motion, 2.0× threshold, above 2.0×, custom threshold, reactivity).
- `getFadeTransition` / `getFadeUpTransition` returning configs when not reduced motion, `undefined` when reduced motion.

---

## (6) Files changed

**New files:**
- `src/hooks/useMotion.ts` — shared motion foundation module.
- `src/hooks/__tests__/useMotion.test.tsx` — unit tests for tokens and guards.

**Modified files (behavior-preserving only):**
- `src/hooks/usePressFeedback.ts` — uses `motionDuration.pressIn` / `pressOut`.
- `src/components/saved/AesToast.tsx` — uses `getFadeUpTransition` + `motionDuration.toastEnter` / `toastExit`.
- `src/components/saved/AesConfirmDialog.tsx` — uses `getFadeTransition` + `motionDuration.confirmDialogEnter` / `confirmDialogExit`.
- `src/components/saved/ProgressIndicator.tsx` — uses `motionDuration.progressStep`.
- `src/components/saved/Alert.tsx` — uses `motionDuration.alertEnter` / `alertExit` (300 ms maxHeight exit unchanged).
- `src/components/AnimatedAppIcon.tsx` — uses `motionDuration.chevronRotate` / `checkDraw`.

**Not modified (preserved):** `package.json`, `package-lock.json`, `AnimatedAppIcon` names/exports, `SanadFeedbackIndicator` variants, toast defaults, all test files for untouched primitives.

---

## (7) Tests and exact results

**New motion module tests:**
```
npm test -- --runInBand --silent src/hooks/__tests__/useMotion.test.tsx
```
Result: 1 suite passed, 29 tests passed.

**Existing primitive regression tests (all touched primitives):**
```
npm test -- --runInBand --silent src/components/__tests__/AnimatedAppIcon.test.tsx src/components/__tests__/SanadFeedbackIndicator.test.tsx src/components/__tests__/aes-toast.test.tsx src/components/__tests__/aes-confirm-dialog.test.tsx src/components/__tests__/saved-progress-components.test.tsx src/components/__tests__/saved-components.test.tsx
```
Result: 6 suites passed, 93 tests passed.

**Combined (new + existing):**
- 7 suites passed, 122 tests passed, 0 snapshots.

**Typecheck:**
```
npm run typecheck
```
Result: Exit 0 (passed).

**Lint (changed files only):**
```
npx eslint src/hooks/useMotion.ts src/hooks/__tests__/useMotion.test.tsx src/hooks/usePressFeedback.ts src/components/saved/AesToast.tsx src/components/saved/AesConfirmDialog.tsx src/components/saved/ProgressIndicator.tsx src/components/saved/Alert.tsx src/components/AnimatedAppIcon.tsx
```
Result: Exit 0, 0 errors, 0 warnings.

**Evidence type:** All evidence is source-level and mock-tested (Jest with mocked Reanimated). No native runtime, emulator, device, or visual verification was performed or claimed.

---

## (8) Known limitations

- No device/emulator, visual, or platform acceptance was performed (prohibited by repository safeguards).
- Motion timing and Reanimated animation behavior are verified only through Jest mocks, not native frames.
- No layout-transition helper was created because no genuinely simple non-text row use case exists in the codebase; `LinearTransition` and `itemLayoutAnimation` were not applied globally (as required).
- `Alert.tsx`'s `duration: 300` maxHeight exit was not integrated (no matching token; left as literal).
- Reduced-motion hook reflects the system preference at app start; runtime OS setting changes do not trigger rerenders (existing Reanimated 3.18.2 behavior, documented in Batch A1).

---

## (9) Unresolved blockers

None. All required work is complete. No blockers remain.

---

## (10) Acceptance status

**PASS** — All acceptance criteria met:

| Criterion | Status |
|---|---|
| Shared motion module created in established source structure | Pass |
| Duration tokens match existing SANAD motion values | Pass |
| Easing presets defined | Pass |
| Pure guard helpers for reduced motion and large font scale (2.0×) | Pass |
| Reduced-motion-aware entrance/exit helper for FadeIn/FadeOut | Pass |
| Behavior-preserving integration into all 6 touched primitives | Pass |
| Existing exports and props stable | Pass |
| No dependencies added | Pass |
| No context provider created | Pass |
| No Reanimated 4 APIs used | Pass |
| All existing tests for touched primitives pass | Pass |
| Typecheck passes | Pass |
| Lint passes on changed files | Pass |

---

## (11) Recommended next action

Batch 01 (Shared Motion Foundation) is complete. The `src/hooks/useMotion.ts` module is available for reuse by later batches. No further action is required for this batch. Batch 02 has not been started and should not be started automatically.

**Suggested Batch 02 candidates (for future planning only):** integration of `useMotionDisabled` into additional components that animate under reduced motion, or creation of a layout-transition helper if a genuine simple non-text row use case emerges in a later batch.
