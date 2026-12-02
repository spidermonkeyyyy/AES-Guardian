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
}

export const AesFormControl: React.FC<AesFormControlProps> = ({
  label,
  required = false,
  optional = false,
  error,
  children,
  style,
  testID = 'aes-form-control',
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
            style={{ textAlign: getLayoutTextAlign(direction) }}
            testID={`${testID}-required`}
          >
            * {t('form.required', locale)}
          </AppText>
        ) : null}
        {optional ? (
          <AppText
            variant="caption"
            tone="muted"
            style={{ textAlign: getLayoutTextAlign(direction) }}
            testID={`${testID}-optional`}
          >
            ({t('form.optional', locale)})
          </AppText>
        ) : null}
      </View>
      {children}
      {error ? (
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
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontWeight: '600',
  },
});
