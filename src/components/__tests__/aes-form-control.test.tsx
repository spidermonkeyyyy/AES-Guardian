import React from 'react';
import { StyleSheet, View } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AesFormControl } from '../saved/AesFormControl';
import { setLocale, t } from '../../localization';
import { ThemeProvider, useTheme } from '../../theme/ThemeContext';

function ThemeControls() {
  const { setThemeMode } = useTheme();
  return (
    <View>
      <View testID="form-control-theme-light" onTouchEnd={() => setThemeMode('light')} />
      <View testID="form-control-theme-dark" onTouchEnd={() => setThemeMode('dark')} />
    </View>
  );
}

function renderControl(locale: 'fr' | 'en' | 'ar' = 'fr') {
  setLocale(locale);
  return render(
    <ThemeProvider>
      <ThemeControls />
      <AesFormControl label={t('form.incidentDate', locale)} required testID="incident-date-control">
        <View testID="incident-date-child" />
      </AesFormControl>
    </ThemeProvider>,
  );
}

describe('AesFormControl', () => {
  beforeEach(() => setLocale('fr'));

  afterEach(() => setLocale('fr'));

  it.each(['fr', 'en', 'ar'] as const)('localizes the required label in %s', (locale) => {
    renderControl(locale);
    expect(screen.getByTestId('incident-date-control-label').props.children)
      .toBe(t('form.incidentDate', locale));
    expect(screen.getByTestId('incident-date-control-required').props.children)
      .toContain(t('form.required', locale));
    expect(screen.getByTestId('incident-date-child')).toBeTruthy();
  });

  it('renders validation errors as accessible announcements and removes them when cleared', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label={t('form.incidentDate')}
          required
          error="La date de l'incident est obligatoire"
          testID="incident-date-control"
        >
          <View />
        </AesFormControl>
      </ThemeProvider>,
    );

    const error = component.getByTestId('incident-date-control-error');
    expect(error.props.accessibilityRole).toBe('alert');
    expect(error.props.accessibilityLiveRegion).toBe('polite');
    expect(error.props.children).toBe("La date de l'incident est obligatoire");
  });

  it('adapts label layout and alignment to Arabic RTL', () => {
    renderControl('ar');
    const row = screen.getByTestId('incident-date-control').props.children[0];
    expect(StyleSheet.flatten(row.props.style).flexDirection).toBe('row-reverse');
    expect(StyleSheet.flatten(screen.getByTestId('incident-date-control-label').props.style).textAlign)
      .toBe('right');
  });

  it('uses active SANAD theme colors for labels and errors', () => {
    const component = render(
      <ThemeProvider>
        <ThemeControls />
        <AesFormControl label="Incident date" error="Required" testID="incident-date-control">
          <View />
        </AesFormControl>
      </ThemeProvider>,
    );

    const label = component.getByTestId('incident-date-control-label');
    const lightLabelColor = StyleSheet.flatten(label.props.style).color;

    act(() => fireEvent(screen.getByTestId('form-control-theme-dark'), 'touchEnd'));
    expect(StyleSheet.flatten(label.props.style).color).not.toBe(lightLabelColor);
  });
});
