import { useCallback } from 'react';
import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { motionDuration } from './useMotion';

const PRESSED_SCALE = 0.985;
const REDUCED_MOTION_SCALE = 0.99;

export function usePressFeedback(disabled = false) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);

  const onPressIn = useCallback(() => {
    if (disabled) return;
    scale.value = reduceMotion
      ? REDUCED_MOTION_SCALE
      : withTiming(PRESSED_SCALE, { duration: motionDuration.pressIn });
  }, [disabled, reduceMotion, scale]);

  const onPressOut = useCallback(() => {
    if (disabled) return;
    scale.value = reduceMotion
      ? 1
      : withTiming(1, { duration: motionDuration.pressOut });
  }, [disabled, reduceMotion, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return { animatedStyle, onPressIn, onPressOut };
}
