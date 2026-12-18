/**
 * AES Guardian — Reusable Round Arrow Button
 *
 * Implements circular 48x48px navigation arrow button per UI Blueprint
 * Shared directional action button for guided workflows.
 */

import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { usePressFeedback } from '../../../hooks/usePressFeedback';
import { getSanadRippleConfig } from '../../../components/SanadPressable';
import { aesRadii } from '../../../theme/tokens';
import { useTheme } from '../../../theme/ThemeContext';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { t, useLocale } from '../../../localization';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type AesRoundArrowButtonVariant = 'black' | 'green';

export interface AesRoundArrowButtonProps {
  onPress: () => void;
  direction?: 'forward' | 'back';
  variant?: AesRoundArrowButtonVariant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export const AesRoundArrowButton: React.FC<AesRoundArrowButtonProps> = ({
  onPress,
  direction = 'forward',
  variant = 'black',
  disabled = false,
  style,
  testID,
  accessibilityLabel,
}) => {
  const { isDark } = useTheme();
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles();
  const locale = useLocale();
  const resolvedAccessibilityLabel = accessibilityLabel ?? t('form.step.next', locale);
  const [pressTrigger, setPressTrigger] = useState(0);
  const pressFeedback = usePressFeedback(disabled);
  const rippleConfig = getSanadRippleConfig({ isDark, tone: 'inverse', disabled });

  const backgroundColor =
    variant === 'green' ? aesThemeColors.accentGreen : aesThemeColors.primaryAction;

  return (
    <AnimatedPressable
      style={[
        styles.circle,
        { backgroundColor },
        disabled && styles.disabled,
        style,
        pressFeedback.animatedStyle,
      ]}
      onPress={() => {
        setPressTrigger((trigger) => trigger + 1);
        onPress();
      }}
      onPressIn={pressFeedback.onPressIn}
      onPressOut={pressFeedback.onPressOut}
      disabled={disabled}
      android_ripple={rippleConfig}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={resolvedAccessibilityLabel}
      accessibilityState={{ disabled }}
    >
      <AnimatedAppIcon
        name={direction === 'back' ? 'back' : 'forward'}
        animationName="arrow-nudge"
        trigger={pressTrigger}
        size={22}
        color={aesThemeColors.textInverse}
        testID={testID ? `${testID}-icon` : undefined}
      />
    </AnimatedPressable>
  );
};

const createStyles = () => StyleSheet.create({
  circle: {
    width: 48,
    height: 48,
    borderRadius: aesRadii.roundButton,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  disabled: {
    opacity: 0.3,
  },
});
