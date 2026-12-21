/**
 * SANAD — Accessible Form Control Primitive
 *
 * Renders a labeled form field wrapper with optional required/optional markers,
 * validation error, helper text, and an optional valid (success) cue.
 *
 * Selection state does not rely on color alone: the valid cue pairs a check
 * icon with visible text. Error text uses accessibilityRole="alert" with a
 * polite live region. Helper text is linked as a description.
 *
 * Each sub-element (label, helper, error) receives a stable nativeID so
 * consumers can wire accessibilityLabelledBy on the controlled input without
 * guessing internal IDs. Default nativeIDs are derived from testID:
 *   ${testID}-label, ${testID}-helper, ${testID}-error
 * Override with labelId / helperId / errorId props.
 */

import React from 'react';
import {
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { AppText } from '../AppText';
import { AppIcon } from '../AppIcon';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../localization';
import { useTheme } from '../../theme/ThemeContext';
import { aesSpacing } from '../../theme/tokens';

export interface AesFormControlProps {
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  helperText?: string;
  valid?: boolean;
  validText?: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  reserveErrorSpace?: boolean;
  labelId?: string;
  helperId?: string;
  errorId?: string;
}

export const AesFormControl: React.FC<AesFormControlProps> = ({
  label,
  required = false,
  optional = false,
  error,
  helperText,
  valid = false,
  validText,
  children,
  style,
  testID = 'aes-form-control',
  reserveErrorSpace = false,
  labelId,
  helperId,
  errorId,
}) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const direction = useLayoutDirection();

  const labelNativeId = labelId ?? `${testID}-label`;
  const helperNativeId = helperId ?? `${testID}-helper`;
  const errorNativeId = errorId ?? `${testID}-error`;

  const hasError = Boolean(error);
  const showValid = valid && !hasError;

  return (
    <View style={[styles.container, style]} testID={testID}>
      <View style={[styles.labelRow, { flexDirection: getLayoutRowDirection(direction) }]}>
        <AppText
          variant="label"
          style={[styles.label, { color: colors.foreground, textAlign: getLayoutTextAlign(direction) }]}
          testID={`${testID}-label`}
          nativeID={labelNativeId}
          accessible
          accessibilityRole="text"
        >
          {label}
        </AppText>
        {required ? (
          <AppText
            variant="caption"
            tone="danger"
            style={{ flexShrink: 0, textAlign: getLayoutTextAlign(direction) }}
            testID={`${testID}-required`}
          >
            * {t('form.required', locale)}
          </AppText>
        ) : null}
        {optional ? (
          <AppText
            variant="caption"
            tone="muted"
            style={{ flexShrink: 0, textAlign: getLayoutTextAlign(direction) }}
            testID={`${testID}-optional`}
          >
            ({t('form.optional', locale)})
          </AppText>
        ) : null}
      </View>
      {children}
      {helperText ? (
        <AppText
          variant="caption"
          tone="muted"
          style={[styles.helperText, { textAlign: getLayoutTextAlign(direction) }]}
          testID={`${testID}-helper`}
          nativeID={helperNativeId}
          accessible
          accessibilityRole="text"
        >
          {helperText}
        </AppText>
      ) : null}
      {hasError ? (
        <AppText
          variant="caption"
          tone="danger"
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={[
            { marginTop: aesSpacing.xs, textAlign: getLayoutTextAlign(direction) },
            styles.errorText,
          ]}
          testID={`${testID}-error`}
          nativeID={errorNativeId}
          accessible
        >
          {error}
        </AppText>
      ) : reserveErrorSpace ? (
        <AppText
          variant="caption"
          tone="muted"
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={[styles.reservedError, { textAlign: getLayoutTextAlign(direction) }]}
          testID={`${testID}-error`}
          nativeID={errorNativeId}
          accessible
        >
          {' '}
        </AppText>
      ) : null}
      {showValid ? (
        <View style={styles.validRow}>
          <AppIcon name="check" size={16} color={colors.success} decorative />
          <AppText
            variant="caption"
            style={[
              styles.validText,
              { color: colors.success, textAlign: getLayoutTextAlign(direction) },
            ]}
            accessible
            accessibilityRole="text"
          >
            {validText ?? t('form.valid', locale)}
          </AppText>
        </View>
      ) : null}
    </View>
  );
};

AesFormControl.displayName = 'AesFormControl';

const styles = StyleSheet.create({
  container: {
    gap: aesSpacing.xs,
  },
  labelRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  label: {
    flexGrow: 1,
    flexShrink: 1,
    fontWeight: '600',
  },
  reservedError: {
    minHeight: 20,
  },
  helperText: {
    marginTop: aesSpacing.xs,
  },
  validRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: aesSpacing.xs,
    marginTop: aesSpacing.xs,
  },
  validText: {
    fontWeight: '600',
  },
  errorText: {},
});
