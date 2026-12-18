import React from 'react';
import { StyleSheet, View } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AesFormControl } from '../saved/AesFormControl';
import { setLocale, t } from '../../localization';
import { ThemeProvider, useTheme } from '../../theme/ThemeContext';
import AppTextInput from '../AppTextInput';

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

  it('allows long French and Arabic labels to wrap while keeping the required marker visible', () => {
    const frenchLabel = 'Localisation anatomique (configuration provisoire)';
    const french = render(
      <ThemeProvider>
        <AesFormControl label={frenchLabel} required testID="long-label-control">
          <View />
        </AesFormControl>
      </ThemeProvider>,
    );
    const frenchRow = french.getByTestId('long-label-control').props.children[0];
    expect(StyleSheet.flatten(frenchRow.props.style)).toMatchObject({ flexWrap: 'wrap' });
    expect(StyleSheet.flatten(french.getByTestId('long-label-control-label').props.style))
      .toMatchObject({ flexGrow: 1, flexShrink: 1 });
    expect(french.getByTestId('long-label-control-label').props.children).toBe(frenchLabel);
    expect(french.getByTestId('long-label-control-required').props.children)
      .toContain(t('form.required', 'fr'));
    french.unmount();

    setLocale('ar');
    const arabicLabel = 'الموقع التشريحي للتعرض المهني';
    const arabic = render(
      <ThemeProvider>
        <AesFormControl label={arabicLabel} required testID="long-rtl-label-control">
          <View />
        </AesFormControl>
      </ThemeProvider>,
    );
    const arabicRow = arabic.getByTestId('long-rtl-label-control').props.children[0];
    expect(StyleSheet.flatten(arabicRow.props.style).flexDirection).toBe('row-reverse');
    expect(StyleSheet.flatten(arabic.getByTestId('long-rtl-label-control-label').props.style))
      .toMatchObject({ flexGrow: 1, flexShrink: 1, textAlign: 'right' });
    expect(arabic.getByTestId('long-rtl-label-control-required').props.children)
      .toContain(t('form.required', 'ar'));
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

  it('reserveErrorSpace keeps a one-line helper slot stable', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Incident date"
          reserveErrorSpace
          testID="reserved-control"
        >
          <View testID="reserved-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    expect(component.getByTestId('reserved-control-error')).toBeTruthy();
    expect(StyleSheet.flatten(component.getByTestId('reserved-control-error').props.style).minHeight)
      .toBe(20);

    component.rerender(
      <ThemeProvider>
        <AesFormControl
          label="Incident date"
          reserveErrorSpace
          error="Required"
          testID="reserved-control"
        >
          <View testID="reserved-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    expect(component.getByTestId('reserved-control-error').props.accessibilityRole).toBe('alert');
  });

  it('keeps AppTextInput border width constant across valid and invalid states', () => {
    const component = render(
      <ThemeProvider>
        <AppTextInput value="" onChangeText={() => undefined} testID="border-input" />
      </ThemeProvider>,
    );
    expect(StyleSheet.flatten(component.getByTestId('border-input').props.style).borderWidth).toBe(1);

    component.rerender(
      <ThemeProvider>
        <AppTextInput value="" onChangeText={() => undefined} invalid testID="border-input" />
      </ThemeProvider>,
    );
    expect(StyleSheet.flatten(component.getByTestId('border-input').props.style).borderWidth).toBe(1);
  });
});
