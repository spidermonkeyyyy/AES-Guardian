import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { AnimatedAppIcon } from './AnimatedAppIcon';
import type { AppIconName } from './AppIcon';
import { useAesThemePalette } from '../theme/useAesThemePalette';

export type SanadFeedbackVariant = 'success' | 'info' | 'warning' | 'error' | 'loading';

export interface SanadFeedbackIndicatorProps {
  variant: SanadFeedbackVariant;
  accessibilityLabel: string;
  trigger?: number;
  size?: number;
  testID?: string;
}

const ICON_BY_VARIANT: Record<Exclude<SanadFeedbackVariant, 'loading'>, AppIconName> = {
  success: 'check-circle',
  info: 'info',
  warning: 'alert-triangle',
  error: 'alert-circle',
};

export const SanadFeedbackIndicator: React.FC<SanadFeedbackIndicatorProps> = ({
  variant,
  accessibilityLabel,
  trigger = 1,
  size = 34,
  testID = 'sanad-feedback',
}) => {
  const palette = useAesThemePalette();
  const reducedMotion = useReducedMotion();

  if (variant === 'loading') {
    return (
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={accessibilityLabel}
        style={[styles.indicator, { minWidth: size, minHeight: size }]}
        testID={`${testID}-loading`}
      >
        <ActivityIndicator size="small" color={palette.primaryAction} />
      </View>
    );
  }

  const color =
    variant === 'success'
      ? palette.textInverse
      : variant === 'error'
        ? palette.banners.error.text
        : variant === 'warning'
          ? palette.banners.warning.text
          : palette.banners.info.text;
  const backgroundColor =
    variant === 'success'
      ? palette.primaryAction
      : variant === 'error'
        ? palette.banners.error.bg
        : variant === 'warning'
          ? palette.banners.warning.bg
          : palette.banners.info.bg;

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.indicator,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
        },
      ]}
      testID={`${testID}-${variant}`}
    >
      <AnimatedAppIcon
        name={ICON_BY_VARIANT[variant]}
        size={size >= 34 ? 22 : 18}
        color={color}
        animationName={reducedMotion ? undefined : 'entrance-pop'}
        trigger={trigger}
        accessibilityLabel={accessibilityLabel}
        testID={`${testID}-${variant}-icon`}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  indicator: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
