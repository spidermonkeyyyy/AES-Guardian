import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import {
  KeyboardToolbar,
  KeyboardToolbarProps,
} from 'react-native-keyboard-controller';
import { AppText } from '../AppText';
import {
  getLayoutBackArrow,
  getLayoutForwardArrow,
  t,
  useLayoutDirection,
  useLocale,
} from '../../localization';
import { useTheme } from '../../theme/ThemeContext';

type ToolbarButtonProps = React.ComponentProps<
  NonNullable<KeyboardToolbarProps['button']>
>;
type ToolbarIconProps = React.ComponentProps<
  NonNullable<KeyboardToolbarProps['icon']>
>;

const toolbarButtonLabels = {
  'keyboard.toolbar.previous': {
    label: 'keyboard.previous',
    hint: 'keyboard.previousHint',
  },
  'keyboard.toolbar.next': {
    label: 'keyboard.next',
    hint: 'keyboard.nextHint',
  },
  'keyboard.toolbar.done': {
    label: 'keyboard.done',
    hint: 'keyboard.doneHint',
  },
} as const;

const SanadToolbarButton = ({
  children,
  disabled = false,
  onPress,
  testID,
  theme,
  style,
}: ToolbarButtonProps) => {
  const locale = useLocale();
  const { colors } = useTheme();
  const action = toolbarButtonLabels[testID as keyof typeof toolbarButtonLabels];
  const isDone = testID === 'keyboard.toolbar.done';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={action ? t(action.label, locale) : undefined}
      accessibilityHint={action ? t(action.hint, locale) : undefined}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      android_ripple={{ color: theme.light.ripple, borderless: false }}
      style={({ pressed }) => [
        styles.button,
        style,
        disabled && styles.disabledButton,
        pressed && !disabled && styles.pressedButton,
      ]}
    >
      {isDone ? (
        <AppText style={[styles.doneLabel, { color: colors.primary }]}>
          {t('keyboard.done', locale)}
        </AppText>
      ) : children}
    </Pressable>
  );
};

const SanadToolbarIcon = ({ type, disabled }: ToolbarIconProps) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const { colors } = useTheme();
  const previous = type === 'prev';

  return (
    <AppText
      style={[
        styles.navigationLabel,
        { color: disabled ? colors.mutedForeground : colors.foreground },
      ]}
    >
      {previous
        ? `${getLayoutBackArrow(direction)} ${t('keyboard.previous', locale)}`
        : `${getLayoutForwardArrow(direction)} ${t('keyboard.next', locale)}`}
    </AppText>
  );
};

export const SanadKeyboardToolbar = () => {
  const locale = useLocale();
  const { colors } = useTheme();
  const toolbarTheme: NonNullable<KeyboardToolbarProps['theme']> = {
    light: {
      primary: colors.primary,
      disabled: colors.mutedForeground,
      background: colors.card,
      ripple: colors.accent,
    },
    dark: {
      primary: colors.primary,
      disabled: colors.mutedForeground,
      background: colors.card,
      ripple: colors.accent,
    },
  };

  return (
    <KeyboardToolbar
      button={SanadToolbarButton}
      icon={SanadToolbarIcon}
      doneText={t('keyboard.done', locale)}
      theme={toolbarTheme}
    />
  );
};

const styles = StyleSheet.create({
  button: {
    minWidth: 48,
    minHeight: 48,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  disabledButton: {
    opacity: 0.65,
  },
  pressedButton: {
    opacity: 0.72,
  },
  navigationLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  doneLabel: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },
});
