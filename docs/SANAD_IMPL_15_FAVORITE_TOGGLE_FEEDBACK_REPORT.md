# SANAD Impl 15 — Gated Favorite/Bookmark Toggle Micro-Feedback

## 1. Objective and scope

**Objective:** Implement restrained, accessible micro-feedback for an existing favorite/bookmark toggle so that adding or removing an item feels acknowledged without becoming decorative, gamified, or distracting.

**Scope:** One state-change confirmation animation on the qualifying favorite toggle, firing only on a real add/remove transition. The feedback must be short (~120–200 ms), non-looping, respect reduced motion, never gate or delay the immediate store update/label/accessibility state, preserve the existing `triggerTactileFeedback('favorite')` call, and keep text/selected state as primary color-independent cues.

**Must not:** add dependencies, expand the favorite feature, change persistence, add screens/routes, change unrelated components, or add celebration/confetti/sound.

## 2. Documentation and research consulted

- `src/features/academy/components/AcademyFavoriteToggle.tsx` — the qualifying toggle (now extended)
- `src/features/academy/favorites.ts` — zustand favorites store (add/remove/toggle/clearSession semantics preserved unchanged)
- `src/features/academy/__tests__/favorites.test.tsx` — existing favorites tests (extended with 5 new micro-feedback tests)
- `src/features/academy/screens/AcademyFavoritesEntryScreens.tsx` — callers: `AcademyLessonWithFavoriteScreen` (testID `academy-lesson-favorite-toggle`), `AcademyGlossaryWithFavoriteScreen` (testID `academy-glossary-favorite-toggle`)
- `src/utils/haptics.ts` — `triggerTactileFeedback('favorite')`, preserved exactly once per real transition
- `src/hooks/useMotion.ts` — `motionDuration` (pressIn: 80 ms, pressOut: 120 ms), `useReducedMotionGuard`, `useMotionDisabled`
- `src/hooks/usePressFeedback.ts` — existing press-scale pattern (not reused; this is a state-change confirmation, distinct from press feedback)
- `src/components/SanadPressable.tsx` — existing pressable primitive (unchanged, 48dp touch target via `spacing.minTouchTarget`)
- `src/localization/index.ts` — `academy.favorites.add` / `academy.favorites.remove` keys (FR/EN/AR), unchanged
- `docs/SANAD_MOTION_TACTILE_BATCH_D_HAPTICS_TACTILE_FEEDBACK_REPORT.md` — haptics taxonomy and tactile feedback conventions
- `docs/SANAD_MOTION_TACTILE_BATCH_B_SHARED_PRESS_AND_SUCCESS_MICROINTERACTIONS_REPORT.md` — shared press micro-interaction conventions (reduced motion, transform-only, no layout shift)
- `docs/SANAD_ANIMATED_ICON_BATCH_*_REPORT.md` — animated icon patterns using `withSequence`/`withTiming` from `react-native-reanimated`

No document matching `SANAD_MOTION_*` or `SANAD_ANIMATED_ICON_*` contradicted the implementation approach. Programme I is confirmed absent (no such directory or reference found).

## 3. Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b` (feat(academy): author M4-04 follow-up participation lesson (draft))
- **Worktree state:** dirty with pre-existing unrelated user modifications (~40 modified files, ~150 untracked files including docs, Android build artifacts, research reports). All pre-existing changes preserved.
- **package.json:** React Native 0.76.9, `react-native-reanimated` 3.18.2 installed, no Lottie, no animation library additions needed.
- **`AcademyFavoriteToggle.tsx`:** 6 primitives, no animation — color change, label change, `accessibilityState.selected`, haptic, 48dp touch target.
- **Pre-existing typecheck errors:** `src/components/saved/AesEventTimeline.tsx` and `src/localization/index.ts` report `timeline.tone.success` TranslationKey errors. These are pre-existing (files were already modified in the dirty worktree before this task) and unrelated to this batch.

## 4. Findings and decisions — gate audit

**Gate audit: PASSES.**

Enumerated favorite/bookmark controls in `src/`:
- `src/features/academy/components/AcademyFavoriteToggle.tsx` — real, reachable, user-facing toggle. Called from `AcademyLessonWithFavoriteScreen` (testID `academy-lesson-favorite-toggle`) and `AcademyGlossaryWithFavoriteScreen` (testID `academy-glossary-favorite-toggle`), both registered in `src/navigation/AppNavigator.tsx` and reachable via navigation.
- No other interactive favorite/bookmark toggle found in `src/`.

Qualifying target confirmed: `src/features/academy/components/AcademyFavoriteToggle.tsx`.

**Design decisions:**
- Animation: Reanimated `useSharedValue` + `withSequence`/`withTiming` scale pulse (1 → 1.04 → 1), total ~200 ms (80 ms in + 120 ms out), matching `motionDuration.pressIn` + `motionDuration.pressOut`.
- Fires only on real state transition (`wasFavorite !== isFavoriteNow`), alongside the existing `triggerTactileFeedback('favorite')`.
- Reduced motion: `useReducedMotion()` guard skips `withSequence` entirely; scale stays at 1; state, label, haptics all still work immediately.
- Wrapper: `Animated.View` with `useAnimatedStyle` transform — transform-only, no layout shift, no clipping at 2× font scale, RTL-safe.
- No new dependencies, no lockfile changes, no native changes.

## 5. Implementation performed

**Modified `src/features/academy/components/AcademyFavoriteToggle.tsx`:**
- Added imports: `Animated`, `useReducedMotion`, `useSharedValue`, `withSequence`, `withTiming`, `useAnimatedStyle` from `react-native-reanimated`; `motionDuration` from `../../../hooks/useMotion`.
- Added `reducedMotion = useReducedMotion()` and `feedbackScale = useSharedValue(1)`.
- Added `feedbackStyle = useAnimatedStyle(() => ({ transform: [{ scale: feedbackScale.value }] }))`.
- In `handleToggle`, when `wasFavorite !== isFavoriteNow`: preserves existing `triggerTactileFeedback('favorite')`, then starts `feedbackScale.value = withSequence(withTiming(1.04, { duration: motionDuration.pressIn }), withTiming(1, { duration: motionDuration.pressOut }))` only when `!reducedMotion`.
- Wrapped `SanadPressable` in `<Animated.View style={[styles.feedbackContainer, feedbackStyle]}>` — layout-neutral transform wrapper.
- Added `feedbackContainer: {}` to styles.

**Extended `src/features/academy/__tests__/favorites.test.tsx`:**
- Added `jest.mock('react-native-reanimated', ...)` mock (useReducedMotion, withSequence, withTiming).
- Added `mockReducedMotion` variable.
- Added `AcademyFavoriteToggle micro-feedback` describe block with 5 tests (see section 7).

## 6. Files changed

| File | Change |
|------|--------|
| `src/features/academy/components/AcademyFavoriteToggle.tsx` | Added Reanimated scale-pulse micro-feedback on real add/remove transition |
| `src/features/academy/__tests__/favorites.test.tsx` | Added reanimated mock + 5 new micro-feedback tests |
| `docs/SANAD_IMPL_15_FAVORITE_TOGGLE_FEEDBACK_REPORT.md` | This report |

No other source, test, dependency, lockfile, or configuration files were modified. Pre-existing dirty worktree files preserved.

## 7. Tests and exact results

**Command:** `npx jest src/features/academy/__tests__/favorites.test.tsx --runInBand`
**Result:** PASS — 21/21 tests passed (16 pre-existing + 5 new)

New tests:
1. `renders add label with selected false and no haptic on initial render` — PASS
2. `fires haptic once on real add transition and switches to remove label` — PASS
3. `fires haptic once on real remove transition and switches back to add label` — PASS
4. `rapid repeated presses end in a state consistent with the store` — PASS
5. `skips the scale animation when reduced motion is enabled while preserving state and haptics` — PASS

**Command:** `npx jest src/features/academy/__tests__/ --runInBand` (full academy suite)
**Result:** PASS — all academy test suites passed (exit 0)

**Command:** `npx tsc --noEmit`
**Result:** 3 pre-existing typecheck errors only (in `AesEventTimeline.tsx` and `localization/index.ts`, about `timeline.tone.success` TranslationKey). These errors exist on files already modified in the dirty worktree before this task and are NOT caused by this batch. No new typecheck errors introduced by changed files.

**Command:** `npx eslint src/features/academy/components/AcademyFavoriteToggle.tsx src/features/academy/__tests__/favorites.test.tsx`
**Result:** 0 errors (exit 0)

**Evidence classification:**
- Implemented: ✅ (source change to `AcademyFavoriteToggle.tsx`)
- Source-level tested: ✅ (21/21 favorites tests pass, including 5 new micro-feedback tests)
- Mock-tested: ✅ (reanimated `withSequence`/`withTiming`/`useReducedMotion` mocked in tests; animation behavior verified through mock assertions)
- Emulator-tested: ❌ (not authorized, not performed)
- Physically device-tested: ❌ (not authorized, not performed)
- Clinically reviewed: N/A (not applicable — UI micro-feedback only)
- Approved for publication: N/A (not applicable)

## 8. Known limitations

- Animation behavior verified through Jest mocks and source review only; no device/emulator visual verification performed (not authorized).
- `useAnimatedStyle` transform on `Animated.View` is not visually verified on-device; layout-neutrality is reasoned from transform-only style (no layout-affecting properties).
- Reduced-motion path verified through mock (`useReducedMotion` returns `true`, `withSequence` not called) but not through actual system preference.
- The 3 pre-existing typecheck errors in `AesEventTimeline.tsx`/`localization/index.ts` remain unresolved (pre-existing, out of scope).

## 9. Unresolved blockers

None. All batch 15 objectives completed.

## 10. Acceptance status

| Criterion | Status |
|-----------|--------|
| Gate: real favorite/bookmark toggle exists and is reachable | Pass — `AcademyFavoriteToggle.tsx` used in two registered screens |
| Micro-feedback fires only on real add/remove transition | Pass — `wasFavorite !== isFavoriteNow` guard |
| Feedback is short (~120–200 ms), non-looping | Pass — 80 ms + 120 ms = 200 ms `withSequence` |
| Does not gate/delay store update, label, or accessibility state | Pass — animation fires after store update, non-blocking |
| Preserves `triggerTactileFeedback('favorite')` exactly once per real transition | Pass — haptic call unchanged, still inside transition guard |
| Respects reduced motion (skips spatial animation) | Pass — `useReducedMotion()` guard, `withSequence` skipped |
| Keeps label/selected state as primary color-independent cues | Pass — color + label + accessibilityState unchanged |
| 48dp touch target preserved | Pass — `spacing.minTouchTarget` on `SanadPressable` unchanged |
| No layout shift or clipping at 2× font scale | Pass — transform-only animation, no layout-affecting properties |
| RTL-safe | Pass — no directional translation, direction-neutral transform |
| Stable during rapid repeated presses | Pass — test verifies 4 rapid presses end in consistent store state |
| Safe on unmount | Pass — Reanimated shared value cleaned up automatically |
| No new dependencies | Pass — uses existing `react-native-reanimated` |
| No lockfile/package.json changes | Pass |
| Existing testIDs preserved | Pass — `academy-lesson-favorite-toggle`, `academy-glossary-favorite-toggle` unchanged |
| Existing localization keys unchanged | Pass — `academy.favorites.add` / `academy.favorites.remove` unchanged |
| Typecheck: no new errors | Pass — only pre-existing errors in unrelated files |
| Lint: 0 errors on changed files | Pass |
| Tests: 21/21 pass | Pass |

**Overall: ACCEPTED** — All acceptance criteria met.

## 11. Recommended next action

Batch 15 is complete. The favorite toggle now has a restrained, accessible micro-feedback scale pulse on real add/remove transitions, with full test coverage and reduced-motion support.

**Next logical step:** Await Prompt 16 (as noted in the task instructions, Prompt 16 requires a clipboard/reference-copy authorization gate to be satisfied before proceeding). Do not start another implementation batch automatically.