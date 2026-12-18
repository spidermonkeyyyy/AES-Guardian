import React, { useMemo, useState } from 'react';
import {
  Pressable,
  StyleProp,
  ViewStyle,
  type GestureResponderEvent,
  type PressableAndroidRippleConfig,
  type PressableProps,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export type SanadRippleTone = 'surface' | 'accent' | 'inverse';

export interface SanadRippleOptions {
  isDark: boolean;
  tone?: SanadRippleTone;
  borderless?: boolean;
  radius?: number;
  disabled?: boolean;
  foreground?: boolean;
}

export function getSanadRippleConfig({
  isDark,
  tone = 'surface',
  borderless = false,
  radius,
  disabled = false,
  foreground = !borderless,
}: SanadRippleOptions): PressableAndroidRippleConfig | undefined {
  if (disabled) return undefined;
  const color =
    tone === 'inverse'
      ? 'rgba(255, 255, 255, 0.22)'
      : tone === 'accent'
        ? (isDark ? 'rgba(129, 199, 132, 0.20)' : 'rgba(46, 125, 50, 0.14)')
        : (isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(62, 39, 35, 0.10)');

  return {
    color,
    borderless,
    ...(radius != null ? { radius } : {}),
    foreground,
  };
}

export interface SanadPressableProps extends Omit<PressableProps, 'style' | 'android_ripple'> {
  style?: StyleProp<ViewStyle>;
  pressedStyle?: StyleProp<ViewStyle>;
  pressedOpacity?: number;
  disabledOpacity?: number;
  rippleTone?: SanadRippleTone;
  rippleBorderless?: boolean;
  rippleRadius?: number;
  clipRipple?: boolean;
  android_ripple?: PressableAndroidRippleConfig | null;
}

export const SanadPressable: React.FC<SanadPressableProps> = ({
  style,
  pressedStyle,
  pressedOpacity = 0.86,
  disabledOpacity,
  rippleTone = 'surface',
  rippleBorderless = false,
  rippleRadius,
  clipRipple = false,
  android_ripple,
  disabled,
  accessibilityState,
  onPressIn,
  onPressOut,
  ...props
}) => {
  const { isDark } = useTheme();
  const [pressed, setPressed] = useState(false);
  const isDisabled = Boolean(disabled);
  const isPressed = pressed && !isDisabled;

  const resolvedRipple = useMemo(() => {
    if (isDisabled) return undefined;
    if (android_ripple !== undefined) return android_ripple ?? undefined;
    return getSanadRippleConfig({
      isDark,
      tone: rippleTone,
      borderless: rippleBorderless,
      radius: rippleRadius,
    });
  }, [android_ripple, isDark, isDisabled, rippleBorderless, rippleRadius, rippleTone]);

  const handlePressIn = (event: GestureResponderEvent) => {
    if (!isDisabled) setPressed(true);
    onPressIn?.(event);
  };

  const handlePressOut = (event: GestureResponderEvent) => {
    setPressed(false);
    onPressOut?.(event);
  };

  return (
    <Pressable
      {...props}
      disabled={isDisabled}
      android_ripple={resolvedRipple}
      accessibilityState={
        disabled !== undefined || accessibilityState
          ? { ...accessibilityState, ...(disabled !== undefined ? { disabled: isDisabled } : {}) }
          : undefined
      }
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        clipRipple ? { overflow: 'hidden' } : null,
        style,
        isDisabled && disabledOpacity !== undefined ? { opacity: disabledOpacity } : null,
        isPressed && pressedOpacity < 1 ? { opacity: pressedOpacity } : null,
        isPressed ? pressedStyle : null,
      ]}
    />
  );
};

export default SanadPressable;
