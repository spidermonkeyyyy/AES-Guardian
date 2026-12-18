import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { AppText } from '../AppText';
import { getLayoutRowDirection, getLayoutTextAlign, t, useLayoutDirection, useLocale } from '../../localization';
import { useTheme } from '../../theme/ThemeContext';
import { aesSpacing } from '../../theme/tokens';

export interface AesFormControlProps {
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  reserveErrorSpace?: boolean;
}

export const AesFormControl: React.FC<AesFormControlProps> = ({
  label,
  required = false,
  optional = false,
  error,
  children,
  style,
  testID = 'aes-form-control',
  reserveErrorSpace = false,
}) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const direction = useLayoutDirection();

  return (
    <View style={[styles.container, style]} testID={testID}>
      <View style={[styles.labelRow, { flexDirection: getLayoutRowDirection(direction) }]}>
        <AppText
          variant="label"
          style={[styles.label, { color: colors.foreground, textAlign: getLayoutTextAlign(direction) }]}
          testID={`${testID}-label`}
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
      {reserveErrorSpace ? (
        <AppText
          variant="caption"
          tone={error ? 'danger' : 'muted'}
          accessibilityRole={error ? 'alert' : undefined}
          accessibilityLiveRegion={error ? 'polite' : undefined}
          style={[styles.reservedError, { textAlign: getLayoutTextAlign(direction) }]}
          testID={`${testID}-error`}
        >
          {error ?? ' '}
        </AppText>
      ) : error ? (
        <AppText
          variant="caption"
          tone="danger"
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={{ textAlign: getLayoutTextAlign(direction) }}
          testID={`${testID}-error`}
        >
          {error}
        </AppText>
      ) : null}
    </View>
  );
};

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
});
