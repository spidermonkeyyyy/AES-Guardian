import { PixelRatio } from 'react-native';
import {
  Easing,
  FadeIn,
  FadeOut,
  FadeInUp,
  FadeOutUp,
  useReducedMotion,
} from 'react-native-reanimated';

// ═════════════════════════════════════════════════════════════════════
// Duration tokens (milliseconds)
// ═════════════════════════════════════════════════════════════════════

/** Shared SANAD motion duration tokens.
 *
 * All values are in milliseconds. They reflect existing SANAD motion so that
 * later batches can reuse one canonical vocabulary instead of hardcoding
 * incompatible durations. Each token is paired with the primitive that uses it.
 */
export const motionDuration = {
  /** Press-in scale animation (usePressFeedback) */
  pressIn: 80,
  /** Press-out scale animation (usePressFeedback) */
  pressOut: 120,
  /** Toast entrance FadeInUp (AesToast) */
  toastEnter: 200,
  /** Toast exit FadeOutUp (AesToast) */
  toastExit: 160,
  /** Confirmation dialog entrance FadeIn (AesConfirmDialog) */
  confirmDialogEnter: 180,
  /** Confirmation dialog exit FadeOut (AesConfirmDialog) */
  confirmDialogExit: 140,
  /** Check-mark draw animation (AnimatedAppIcon check-draw) */
  checkDraw: 380,
  /** Chevron rotate animation (AnimatedAppIcon chevron-rotate) */
  chevronRotate: 240,
  /** Progress step overlay transition (ProgressIndicator) */
  progressStep: 150,
  /** Alert entrance opacity/scale (Alert) */
  alertEnter: 220,
  /** Alert exit opacity/scale (Alert) */
  alertExit: 320,
} as const;

export type MotionDuration = typeof motionDuration;

// ═════════════════════════════════════════════════════════════════════
// Easing presets
// ═════════════════════════════════════════════════════════════════════

export const motionEasing = {
  /** Standard ease-out for entrance / exit transitions */
  easeOut: Easing.out(Easing.cubic),
  /** Ease-out used for press feedback */
  press: Easing.out(Easing.quad),
  /** Linear (no easing) */
  linear: Easing.linear,
} as const;

export type MotionEasing = typeof motionEasing;

// ═════════════════════════════════════════════════════════════════════
// Guard thresholds
// ═════════════════════════════════════════════════════════════════════

/** Font-scale threshold at which accessibility text is considered large (2.0×). */
export const MOTION_LARGE_FONT_SCALE_THRESHOLD = 2.0;

// ═════════════════════════════════════════════════════════════════════
// Pure guard helpers
// ═════════════════════════════════════════════════════════════════════

/** Returns true when the system font scale is at or above the given threshold.
 *
 * Default threshold is 2.0×, the SANAD large-accessibility-font limit. Motion
 * must be disabled at or above this threshold so that animated layout changes
 * do not fight enlarged text.
 */
export function isLargeFontScale(threshold: number = MOTION_LARGE_FONT_SCALE_THRESHOLD): boolean {
  return PixelRatio.getFontScale() >= threshold;
}

/** Pure guard: returns true when motion should be disabled.
 *
 * Motion is disabled when reduced motion is enabled OR when the font scale is
 * at or above the large-font threshold. This is a pure function so it can be
 * used outside of React components (e.g. in plain JS modules).
 */
export function shouldDisableMotion(
  reducedMotion: boolean,
  fontScale: number = PixelRatio.getFontScale(),
  threshold: number = MOTION_LARGE_FONT_SCALE_THRESHOLD
): boolean {
  return reducedMotion || fontScale >= threshold;
}

// ═════════════════════════════════════════════════════════════════════
// Hooks
// ═════════════════════════════════════════════════════════════════════

/** Hook: returns true when the system reduced-motion preference is enabled. */
export function useReducedMotionGuard(): boolean {
  return useReducedMotion();
}

/** Hook: returns true when motion should be disabled (reduced motion OR large font scale).
 *
 * @param fontScaleThreshold - optional override for the large-font threshold
 */
export function useMotionDisabled(fontScaleThreshold?: number): boolean {
  const reducedMotion = useReducedMotion();
  const fontScale = PixelRatio.getFontScale();
  const threshold = fontScaleThreshold ?? MOTION_LARGE_FONT_SCALE_THRESHOLD;
  return reducedMotion || fontScale >= threshold;
}

// ═════════════════════════════════════════════════════════════════════
// Entrance / exit helpers
// ═════════════════════════════════════════════════════════════════════

/** Returns entering/exiting config for `FadeIn` / `FadeOut`.
 *
 * When `reducedMotion` is true, both entries are `undefined` so the element
 * appears/disappears immediately without animation. Otherwise the configured
 * durations are applied.
 */
export function getFadeTransition(
  reducedMotion: boolean,
  enterMs: number,
  exitMs: number
): {
  entering: ReturnType<typeof FadeIn.duration> | undefined;
  exiting: ReturnType<typeof FadeOut.duration> | undefined;
} {
  return {
    entering: reducedMotion ? undefined : FadeIn.duration(enterMs),
    exiting: reducedMotion ? undefined : FadeOut.duration(exitMs),
  };
}

/** Returns entering/exiting config for `FadeInUp` / `FadeOutUp`. */
export function getFadeUpTransition(
  reducedMotion: boolean,
  enterMs: number,
  exitMs: number
): {
  entering: ReturnType<typeof FadeInUp.duration> | undefined;
  exiting: ReturnType<typeof FadeOutUp.duration> | undefined;
} {
  return {
    entering: reducedMotion ? undefined : FadeInUp.duration(enterMs),
    exiting: reducedMotion ? undefined : FadeOutUp.duration(exitMs),
  };
}
