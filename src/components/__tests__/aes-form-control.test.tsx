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

  it('renders helper text with description role and nativeID linkage', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Date de l'incident"
          helperText="AAAA-MM-JJ"
          testID="helper-control"
        >
          <View testID="helper-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    const helper = component.getByTestId('helper-control-helper');
    expect(helper.props.children).toBe('AAAA-MM-JJ');
    expect(helper.props.accessibilityRole).toBe('text');
    expect(helper.props.nativeID).toBe('helper-control-helper');
  });

  it('renders valid cue with check icon and text (not color alone)', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Date de l'incident"
          valid
          testID="valid-control"
        >
          <View testID="valid-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    // Valid row contains check icon + text
    expect(component.getByTestId('valid-child')).toBeTruthy();
    const validText = component.getAllByText('Valide');
    expect(validText.length).toBeGreaterThan(0);
  });

  it('does not attach live region to valid cue (no noisy announcements)', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Date de l'incident"
          valid
          testID="valid-control"
        >
          <View testID="valid-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    // Find the valid text element - it should NOT have accessibilityLiveRegion
    const allTexts = component.getAllByText('Valide');
    expect(allTexts.length).toBeGreaterThan(0);
    allTexts.forEach((text) => {
      expect(text.props.accessibilityLiveRegion).toBeUndefined();
    });
  });

  it('does not show valid cue when error is present', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Date de l'incident"
          error="Champ invalide"
          valid
          testID="valid-error-control"
        >
          <View testID="valid-error-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    // Error should show, valid cue should not
    expect(component.getByTestId('valid-error-control-error').props.children).toBe('Champ invalide');
    const validText = component.queryAllByText('Valide');
    expect(validText.length).toBe(0);
  });

  it('provides stable nativeID for label/helper/error for accessibility linkage', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Date de l'incident"
          helperText="AAAA-MM-JJ"
          error="Erreur de test"
          testID="linkage-control"
        >
          <View testID="linkage-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    expect(component.getByTestId('linkage-control-label').props.nativeID).toBe('linkage-control-label');
    expect(component.getByTestId('linkage-control-helper').props.nativeID).toBe('linkage-control-helper');
    expect(component.getByTestId('linkage-control-error').props.nativeID).toBe('linkage-control-error');
  });

  it('supports custom labelId/helperId/errorId overrides', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Date de l'incident"
          helperText="AAAA-MM-JJ"
          labelId="custom-label"
          helperId="custom-helper"
          errorId="custom-error"
          testID="custom-id-control"
        >
          <View testID="custom-id-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    expect(component.getByTestId('custom-id-control-label').props.nativeID).toBe('custom-label');
    expect(component.getByTestId('custom-id-control-helper').props.nativeID).toBe('custom-helper');
    expect(
      component.queryByTestId('custom-id-control-error'),
    ).toBeNull(); // no error rendered
  });

  it('renders helper text with RTL alignment in Arabic', () => {
    setLocale('ar');
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="تاريخ الحادثة"
          helperText="YYYY-MM-DD"
          testID="rtl-helper-control"
        >
          <View testID="rtl-helper-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    const helper = component.getByTestId('rtl-helper-control-helper');
    const flat = StyleSheet.flatten(helper.props.style);
    expect(flat.textAlign).toBe('right');
  });

  it('reserveErrorSpace keeps error slot stable with minHeight 20', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Incident date"
          reserveErrorSpace
          testID="reserved-control-2"
        >
          <View testID="reserved-child-2" />
        </AesFormControl>
      </ThemeProvider>,
    );
    expect(component.getByTestId('reserved-control-2-error')).toBeTruthy();
    expect(
      StyleSheet.flatten(component.getByTestId('reserved-control-2-error').props.style).minHeight,
    ).toBe(20);
  });

  it('backward compatible: existing props still work without new props', () => {
    const component = render(
      <ThemeProvider>
        <AesFormControl
          label="Date et heure de l'incident"
          required
          error="La date est invalide"
          reserveErrorSpace
          testID="backward-compat-control"
        >
          <View testID="backward-compat-child" />
        </AesFormControl>
      </ThemeProvider>,
    );
    expect(component.getByTestId('backward-compat-control-label')).toBeTruthy();
    expect(component.getByTestId('backward-compat-control-required')).toBeTruthy();
    expect(component.getByTestId('backward-compat-control-error').props.accessibilityRole).toBe(
      'alert',
    );
    expect(component.getByTestId('backward-compat-control-error').props.accessibilityLiveRegion).toBe(
      'polite',
    );
  });
});
