import React from 'react';
import {
  Pressable,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { shapes, spacing, typography } from '../theme/tokens';
import { useTheme } from '../theme/ThemeContext';
import { AppText } from './AppText';
import { getLayoutRowDirection, useLayoutDirection } from '../localization';
import { usePressFeedback } from '../hooks/usePressFeedback';
import { getSanadRippleConfig } from './SanadPressable';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** Props for the base ThemeContext pill/box button used in shared forms and questionnaires. */
export interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle;
  testID?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  icon,
  style,
  textStyle,
  testID,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const { colors, isDark } = useTheme();
  const direction = useLayoutDirection();
  const pressFeedback = usePressFeedback(disabled || loading);
  const rippleConfig = getSanadRippleConfig({
    isDark,
    tone: variant === 'primary' || variant === 'danger' ? 'inverse' : 'accent',
    disabled: disabled || loading,
  });

  const getContainerStyle = (): ViewStyle[] => {
    const list: ViewStyle[] = [styles.baseContainer];

    if (fullWidth) list.push(styles.fullWidthContainer);

    if (size === 'small') list.push(styles.smallContainer);
    else if (size === 'large') list.push(styles.largeContainer);
    else list.push(styles.mediumContainer);

    if (variant === 'primary') list.push({ backgroundColor: colors.primary });
    else if (variant === 'secondary') list.push({ backgroundColor: colors.secondary });
    else if (variant === 'outline') list.push({ backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary });
    else if (variant === 'danger') list.push({ backgroundColor: colors.destructive });
    else if (variant === 'ghost') list.push({ backgroundColor: 'transparent' });

    if (disabled || loading) list.push(styles.disabledContainer);

    return list;
  };

  const getTextStyle = (): TextStyle[] => {
    const list: TextStyle[] = [styles.baseText];

    if (size === 'small') list.push(styles.smallText);
    else if (size === 'large') list.push(styles.largeText);

    if (variant === 'primary') list.push({ color: colors.primaryForeground });
    else if (variant === 'secondary') list.push({ color: colors.secondaryForeground });
    else if (variant === 'outline') list.push({ color: colors.primary });
    else if (variant === 'danger') list.push({ color: colors.destructiveForeground });
    else if (variant === 'ghost') list.push({ color: colors.primary });

    return list;
  };

  return (
    <AnimatedPressable
      style={[...getContainerStyle(), style, pressFeedback.animatedStyle]}
      onPress={onPress}
      onPressIn={pressFeedback.onPressIn}
      onPressOut={pressFeedback.onPressOut}
      disabled={disabled || loading}
      android_ripple={rippleConfig}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === 'primary' || variant === 'danger'
              ? colors.primaryForeground
              : colors.primary
          }
        />
      ) : (
        <View
          style={[styles.contentRow, { flexDirection: getLayoutRowDirection(direction) }]}
          pointerEvents="none"
        >
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <AppText typographyRole="button" style={[...getTextStyle(), textStyle]}>
            {title}
          </AppText>
        </View>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    borderRadius: shapes.button,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: spacing.minTouchTarget,
    overflow: 'hidden',
  },
  fullWidthContainer: {
    width: '100%',
  },
  smallContainer: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    minHeight: spacing.minTouchTarget,
  },
  mediumContainer: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: spacing.minTouchTarget,
  },
  largeContainer: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 56,
  },
  disabledContainer: {
    opacity: 0.5,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginEnd: spacing.xs,
  },
  baseText: {
    flexShrink: 1,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    fontWeight: typography.fontWeight.medium,
  },
  smallText: {
    fontSize: typography.fontSize.bodySmall,
  },
  largeText: {
    fontSize: typography.fontSize.bodyLarge,
  },
});
