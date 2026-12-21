/**
 * AES Guardian — Reusable Button Component
 *
 * Theme-aware pill action buttons with primary, secondary, outline, green, and danger variants.
 */

import React from 'react';
import {
  Pressable,
  ActivityIndicator,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { aesSpacing, aesRadii } from '../../../theme/tokens';
import { useTheme } from '../../../theme/ThemeContext';
import { AppText } from '../../../components/AppText';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { useLayoutDirection, t, useLocale } from '../../../localization';
import { usePressFeedback } from '../../../hooks/usePressFeedback';
import { getSanadRippleConfig } from '../../../components/SanadPressable';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type AesButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'green'
  | 'danger';

export interface AesButtonProps {
  title: string;
  onPress: () => void;
  variant?: AesButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  success?: boolean;
  successLabel?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  fullWidth?: boolean;
  testID?: string;
  accessibilityLabel?: string;
}

export const AesButton: React.FC<AesButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  success = false,
  successLabel,
  icon,
  iconPosition = 'left',
  style,
  textStyle,
  fullWidth = true,
  testID,
  accessibilityLabel,
}) => {
  const { colors, isDark } = useTheme();
  const layoutDirection = useLayoutDirection();
  const locale = useLocale();
  const isInteractive = !disabled && !loading && !success;
  const pressFeedback = usePressFeedback(!isInteractive);
  const rippleConfig = getSanadRippleConfig({
    isDark,
    tone: variant === 'secondary' || variant === 'outline' ? 'accent' : 'inverse',
    disabled: !isInteractive,
  });
  const palette =
    disabled
      ? { backgroundColor: colors.muted, color: colors.mutedForeground, borderColor: colors.muted }
      : variant === 'secondary'
        ? { backgroundColor: colors.secondary, color: colors.secondaryForeground, borderColor: colors.secondary }
        : variant === 'outline'
          ? { backgroundColor: 'transparent', color: colors.primary, borderColor: colors.border }
          : variant === 'danger'
            ? { backgroundColor: colors.destructive, color: colors.destructiveForeground, borderColor: colors.destructive }
              : variant === 'green'
                ? { backgroundColor: colors.success, color: colors.successForeground, borderColor: colors.success }
                : { backgroundColor: colors.primary, color: colors.primaryForeground, borderColor: colors.primary };

  return (
    <AnimatedPressable
      style={[
        styles.baseContainer,
        fullWidth && styles.fullWidth,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
          borderWidth: disabled || variant === 'outline' ? 1 : 0,
          opacity: disabled ? 0.72 : 1,
        },
        style,
        pressFeedback.animatedStyle,
      ]}
      onPress={onPress}
      onPressIn={pressFeedback.onPressIn}
      onPressOut={pressFeedback.onPressOut}
      disabled={!isInteractive}
      android_ripple={rippleConfig}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{
        disabled: !isInteractive,
        busy: loading || success,
      }}
    >
      {success ? (
        <View
          style={[
            styles.contentRow,
            { flexDirection: layoutDirection === 'rtl' ? 'row-reverse' : 'row' },
          ]}
        >
          <AnimatedAppIcon
            name="check"
            animationName="check-draw"
            size={18}
            color={palette.color}
            decorative
            testID={testID ? `${testID}-success-icon` : undefined}
          />
          <AppText
            variant="label"
            style={[styles.baseText, { color: palette.color }, textStyle]}
            accessibilityLiveRegion="polite"
          >
            {successLabel ?? t('form.savedDraft', locale)}
          </AppText>
        </View>
      ) : loading ? (
        <ActivityIndicator
          size="small"
          color={
            variant === 'secondary' || variant === 'outline'
              ? colors.primary
              : palette.color
          }
        />
      ) : (
        <View
          style={[
            styles.contentRow,
            { flexDirection: layoutDirection === 'rtl' ? 'row-reverse' : 'row' },
          ]}
        >
          {icon && iconPosition === 'left' ? (
            <View style={styles.iconLeft} testID={testID ? `${testID}-icon-left` : undefined}>
              {icon}
            </View>
          ) : null}
          <AppText variant="label" style={[styles.baseText, { color: palette.color }, textStyle]}>
            {title}
          </AppText>
          {icon && iconPosition === 'right' ? (
            <View style={styles.iconRight} testID={testID ? `${testID}-icon-right` : undefined}>
              {icon}
            </View>
          ) : null}
        </View>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    minHeight: 48,
    borderRadius: aesRadii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: aesSpacing.xl,
    paddingVertical: aesSpacing.sm,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  fullWidth: {
    width: '100%',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  baseText: {
    flexShrink: 1,
    textAlign: 'center',
  },
  iconLeft: {
    marginEnd: aesSpacing.sm,
  },
  iconRight: {
    marginStart: aesSpacing.sm,
  },
});
