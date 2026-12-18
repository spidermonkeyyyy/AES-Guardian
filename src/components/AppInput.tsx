import React from 'react';
import {
  View,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { shapes, spacing, typography } from '../theme/tokens';
import { useTheme } from '../theme/ThemeContext';
import { getLayoutRowDirection, getLayoutTextAlign, useLayoutDirection } from '../localization';
import { AppIcon } from './AppIcon';
import { AppText } from './AppText';
import { AppTextInput } from './AppTextInput';

/**
 * @deprecated Legacy composite text field wrapper with zero active screen consumers.
 * Prefer `AesFormControl` + `AppTextInput` for form fields. Retained for compatibility.
 */
export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode | string;
  rightIcon?: React.ReactNode | string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  ...props
}) => {
  const { colors } = useTheme();
  const direction = useLayoutDirection();
  const textAlign = getLayoutTextAlign(direction);

  const renderIcon = (icon?: React.ReactNode | string) => {
    if (!icon) return null;
    if (typeof icon === 'string') {
      return <AppIcon name={icon} size={18} color={colors.mutedForeground} />;
    }
    return icon;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <AppText variant="label" style={[styles.label, { textAlign, writingDirection: direction }]}>
          {label}
        </AppText>
      )}
      <View
        style={[
          styles.inputWrapper,
          { backgroundColor: colors.card, flexDirection: getLayoutRowDirection(direction) },
          error ? { borderColor: colors.destructive } : { borderColor: colors.border },
          props.editable === false && { backgroundColor: colors.muted },
        ]}
      >
        {leftIcon && <View style={styles.leftIconContainer}>{renderIcon(leftIcon)}</View>}
        <AppTextInput
          bare
          invalid={Boolean(error)}
          style={[styles.input, { textAlign, writingDirection: direction }, inputStyle]}
          {...props}
        />
        {rightIcon && <View style={styles.rightIconContainer}>{renderIcon(rightIcon)}</View>}
      </View>
      {error ? (
        <AppText
          variant="caption"
          tone="danger"
          style={[styles.errorText, { textAlign, writingDirection: direction }]}
        >
          {error}
        </AppText>
      ) : helperText ? (
        <AppText
          variant="caption"
          tone="muted"
          style={[styles.helperText, { textAlign, writingDirection: direction }]}
        >
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
  },
  label: {
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: shapes.input,
    paddingHorizontal: spacing.md,
    minHeight: spacing.minTouchTarget,
  },
  leftIconContainer: {
    marginEnd: spacing.xs,
  },
  rightIconContainer: {
    marginStart: spacing.xs,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.sm,
  },
  errorText: {
    marginTop: spacing.xxs,
  },
  helperText: {
    marginTop: spacing.xxs,
  },
});
