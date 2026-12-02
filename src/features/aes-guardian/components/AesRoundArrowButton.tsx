/**
 * AES Guardian — Reusable Round Arrow Button
 *
 * Implements circular 48x48px navigation arrow button per UI Blueprint
 * Shared directional action button for guided workflows.
 */

import React, { useState } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { usePressFeedback } from '../../../hooks/usePressFeedback';
import { aesRadii } from '../../../theme/tokens';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { t, useLocale } from '../../../localization';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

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
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles();
  const locale = useLocale();
  const resolvedAccessibilityLabel = accessibilityLabel ?? t('form.step.next', locale);
  const [pressTrigger, setPressTrigger] = useState(0);
  const pressFeedback = usePressFeedback(disabled);

  const backgroundColor =
    variant === 'green' ? aesThemeColors.accentGreen : aesThemeColors.primaryAction;

  return (
    <AnimatedTouchableOpacity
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
      activeOpacity={1}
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
    </AnimatedTouchableOpacity>
  );
};

const createStyles = () => StyleSheet.create({
  circle: {
    width: 48,
    height: 48,
    borderRadius: aesRadii.roundButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.3,
  },
});
