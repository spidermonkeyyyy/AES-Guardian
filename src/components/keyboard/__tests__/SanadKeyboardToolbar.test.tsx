import React from 'react';
import { act, render } from '@testing-library/react-native';
import * as ReactNative from 'react-native';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { getThemeColors } from '../../../theme/tokens/colors';
import {
  getLayoutBackArrow,
  getLayoutForwardArrow,
  setLocale,
  translations,
} from '../../../localization';
import { SanadKeyboardToolbar } from '../SanadKeyboardToolbar';

const renderToolbar = () =>
  render(
    <ThemeProvider>
      <SanadKeyboardToolbar />
    </ThemeProvider>,
  );

describe('SANAD keyboard toolbar', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    act(() => setLocale('fr'));
  });

  it.each(['fr', 'en', 'ar'] as const)(
    'localizes controls and accessible hints for %s',
    locale => {
      setLocale(locale);
      const { getByRole, getByTestId } = renderToolbar();
      const localeCopy = translations[locale];

      expect(getByRole('button', { name: localeCopy['keyboard.previous'] }).props.accessibilityHint)
        .toBe(localeCopy['keyboard.previousHint']);
      expect(getByRole('button', { name: localeCopy['keyboard.next'] }).props.accessibilityHint)
        .toBe(localeCopy['keyboard.nextHint']);
      expect(getByRole('button', { name: localeCopy['keyboard.done'] }).props.accessibilityHint)
        .toBe(localeCopy['keyboard.doneHint']);

      expect(getByTestId('keyboard.toolbar.previous').props.accessibilityState.disabled).toBe(true);
      expect(getByTestId('keyboard.toolbar.next').props.accessibilityState.disabled).toBe(false);
    },
  );

  it('uses the active SANAD surface and primary theme colors', () => {
    setLocale('en');
    const { getByTestId } = renderToolbar();

    expect(getByTestId('keyboard.toolbar').props.style.backgroundColor)
      .toBe(getThemeColors(false).card);
  });

  it('uses active SANAD dark colors independently of OS toolbar mode', () => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue('dark');
    const { getByTestId } = renderToolbar();

    expect(getByTestId('keyboard.toolbar').props.style.backgroundColor)
      .toBe(getThemeColors(true).card);
  });

  it('uses RTL-aware arrow placement while preserving previous/next labels', () => {
    setLocale('ar');
    const { getByText } = renderToolbar();

    expect(getByText(`${getLayoutBackArrow('rtl')} ${translations.ar['keyboard.previous']}`))
      .toBeTruthy();
    expect(getByText(`${getLayoutForwardArrow('rtl')} ${translations.ar['keyboard.next']}`))
      .toBeTruthy();
  });
});
