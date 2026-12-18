import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Keyboard, Pressable, StyleSheet, View } from 'react-native';
import { ThemeProvider, useTheme } from '../../theme/ThemeContext';
import { getThemeColors } from '../../theme/tokens/colors';
import { setLocale, t } from '../../localization';
import { AesDatePicker } from '../saved/AesDatePicker';
import {
  formatIsoDateForLocale,
  formatLocalIsoDate,
  parseIsoDate,
} from '../saved/dateOnly';

const ThemeModeControl: React.FC = () => {
  const { setThemeMode } = useTheme();
  return (
    <Pressable testID="set-dark-theme" onPress={() => setThemeMode('dark')} />
  );
};

function renderPicker(
  value = '2024-02-28',
  locale: 'fr' | 'en' | 'ar' = 'en',
  invalid = false,
) {
  setLocale(locale);
  const onChange = jest.fn();
  const component = render(
    <ThemeProvider>
      <View>
        <ThemeModeControl />
        <AesDatePicker
          value={value}
          onChange={onChange}
          label={t('oh.event.date', locale)}
          placeholder={t('oh.event.datePlaceholder', locale)}
          invalid={invalid}
          testID="date-picker"
        />
      </View>
    </ThemeProvider>,
  );
  return { ...component, onChange };
}

describe('AesDatePicker', () => {
  beforeEach(() => {
    setLocale('en');
    jest.clearAllMocks();
  });

  test('keeps the original value until a selected date is explicitly confirmed', () => {
    const component = renderPicker('2024-02-28');
    fireEvent.press(component.getByTestId('date-picker-open'));
    fireEvent.press(component.getByTestId('date-picker-calendar-day-2024-02-29'));

    expect(component.onChange).not.toHaveBeenCalled();
    expect(component.getByTestId('date-picker-selected-date').props.children).toBe(
      'Thursday, 29 February 2024',
    );

    fireEvent.press(component.getByTestId('date-picker-confirm'));
    expect(component.onChange).toHaveBeenCalledTimes(1);
    expect(component.onChange).toHaveBeenCalledWith('2024-02-29');
  });

  test('cancelling discards the draft selection and does not change the supplied value', () => {
    const component = renderPicker('2024-02-28');
    fireEvent.press(component.getByTestId('date-picker-open'));
    fireEvent.press(component.getByTestId('date-picker-calendar-day-2024-02-29'));
    fireEvent.press(component.getByTestId('date-picker-cancel'));

    expect(component.onChange).not.toHaveBeenCalled();
    expect(component.queryByTestId('date-picker-calendar')).toBeNull();
    expect(component.getByDisplayValue('2024-02-28')).toBeTruthy();
  });

  test('dismisses manual-entry keyboard before opening the calendar without changing the value', () => {
    const dismissKeyboard = jest.spyOn(Keyboard, 'dismiss');
    const component = renderPicker('2024-02-28');

    fireEvent(component.getByTestId('date-picker-input'), 'focus');
    fireEvent.press(component.getByTestId('date-picker-open'));

    expect(dismissKeyboard).toHaveBeenCalledTimes(1);
    expect(component.getByDisplayValue('2024-02-28')).toBeTruthy();
    fireEvent.press(component.getByTestId('date-picker-cancel'));
    expect(component.getByDisplayValue('2024-02-28')).toBeTruthy();

    dismissKeyboard.mockRestore();
  });

  test('uses date-friendly manual keyboard behavior and exposes invalid state', () => {
    const component = renderPicker('2024-02-31', 'en', true);
    const input = component.getByTestId('date-picker-input');
    expect(input.props.keyboardType).toBe('numbers-and-punctuation');
    expect(input.props.autoCapitalize).toBe('none');
    expect(input.props['aria-invalid']).toBe(true);
  });

  test.each([
    ['2024-02-28', '2024-02-29'],
    ['2024-12-31', '2025-01-01'],
    ['2025-01-01', '2024-12-31'],
  ])('supports leap days and month/year boundaries (%s -> %s)', (initial, selected) => {
    const component = renderPicker(initial);
    fireEvent.press(component.getByTestId('date-picker-open'));
    if (selected === '2025-01-01') {
      fireEvent.press(component.getByTestId('date-picker-calendar-next-month'));
      fireEvent.press(component.getByTestId('date-picker-calendar-day-2025-01-01'));
    } else if (selected === '2024-12-31') {
      fireEvent.press(component.getByTestId('date-picker-calendar-previous-month'));
      fireEvent.press(component.getByTestId('date-picker-calendar-day-2024-12-31'));
    } else {
      fireEvent.press(component.getByTestId(`date-picker-calendar-day-${selected}`));
    }
    fireEvent.press(component.getByTestId('date-picker-confirm'));
    expect(component.onChange).toHaveBeenCalledWith(selected);
  });

  test('keeps the date modal content scrollable and calendar navigation at 48dp targets', () => {
    const component = renderPicker('2024-02-28');
    fireEvent.press(component.getByTestId('date-picker-open'));
    expect(component.getByTestId('date-picker-scroll')).toBeTruthy();
    const previous = component.getByTestId('date-picker-calendar-previous-month');
    const next = component.getByTestId('date-picker-calendar-next-month');
    expect(StyleSheet.flatten(previous.props.style).minHeight).toBeGreaterThanOrEqual(48);
    expect(StyleSheet.flatten(next.props.style).minHeight).toBeGreaterThanOrEqual(48);
  });

  test('does not normalize an invalid existing value and requires a valid calendar selection', () => {
    const component = renderPicker('2024-02-31');
    fireEvent.press(component.getByTestId('date-picker-open'));

    expect(component.getByDisplayValue('2024-02-31')).toBeTruthy();
    expect(component.getByTestId('date-picker-confirm').props.accessibilityState.disabled).toBe(true);
    expect(component.onChange).not.toHaveBeenCalled();
    fireEvent.press(component.getByTestId('date-picker-cancel'));
    expect(component.getByDisplayValue('2024-02-31')).toBeTruthy();
  });

  test.each([
    ['fr', 'Annuler', 'Confirmer'],
    ['en', 'Cancel', 'Confirm'],
    ['ar', 'إلغاء', 'تأكيد'],
  ] as const)('localizes actions for %s and mirrors layout for Arabic', (locale, cancel, confirm) => {
    const component = renderPicker('2025-03-08', locale);
    fireEvent.press(component.getByTestId('date-picker-open'));
    expect(component.getByTestId('date-picker-cancel').props.accessibilityLabel).toBe(cancel);
    expect(component.getByTestId('date-picker-confirm').props.accessibilityLabel).toBe(confirm);
    expect(component.getByTestId('date-picker-open').props.accessibilityLabel)
      .toContain(t('datePicker.open', locale));
    if (locale === 'ar') {
      const calendar = component.getByTestId('date-picker-calendar');
      const header = calendar.findByProps({ accessibilityRole: 'header' });
      expect(StyleSheet.flatten(header.props.style).textAlign).toBe('right');
    }
  });

  test('exposes accessible date navigation, selected date, and 48dp touch targets', () => {
    const component = renderPicker('2024-02-29');
    fireEvent.press(component.getByTestId('date-picker-open'));

    const previous = component.getByTestId('date-picker-calendar-previous-month');
    const next = component.getByTestId('date-picker-calendar-next-month');
    const selectedDay = component.getByTestId('date-picker-calendar-day-2024-02-29');
    expect(previous.props.accessibilityLabel).toBe('Previous month');
    expect(next.props.accessibilityLabel).toBe('Next month');
    expect(selectedDay.props.accessibilityState.selected).toBe(true);
    expect(selectedDay.props.accessibilityLabel).toContain('29 February 2024');

    for (const element of [
      previous,
      next,
      selectedDay,
      component.getByTestId('date-picker-open'),
    ]) {
      const style = StyleSheet.flatten(element.props.style);
      expect(style.minHeight ?? style.height).toBeGreaterThanOrEqual(48);
      expect(style.minWidth ?? style.width).toBeGreaterThanOrEqual(48);
    }
  });

  test('uses the live dark theme for the picker surface and day controls', () => {
    const component = renderPicker();
    fireEvent.press(component.getByTestId('set-dark-theme'));
    fireEvent.press(component.getByTestId('date-picker-open'));

    const calendar = component.getByTestId('date-picker-calendar');
    const calendarStyle = StyleSheet.flatten(calendar.props.style);
    expect(calendarStyle.backgroundColor).toBe(getThemeColors(true).card);
  });
});

describe('date-only helpers', () => {
  test.each([
    ['2024-02-29', true],
    ['2023-02-29', false],
    ['2024-02-31', false],
    ['2024-13-01', false],
    ['2024-1-01', false],
    ['', false],
  ])('validates %s as a real ISO date', (value, valid) => {
    expect(Boolean(parseIsoDate(value))).toBe(valid);
  });

  test('keeps ISO calendar dates stable across timezone settings', () => {
    const originalTimezone = process.env.TZ;
    try {
      for (const timezone of ['Pacific/Kiritimati', 'America/Adak']) {
        process.env.TZ = timezone;
        expect(formatIsoDateForLocale('2024-01-01', 'en')).toContain('1 January 2024');
        expect(formatIsoDateForLocale('2024-12-31', 'en')).toContain('31 December 2024');
      }
    } finally {
      if (originalTimezone === undefined) delete process.env.TZ;
      else process.env.TZ = originalTimezone;
    }
  });

  test('formats the local current date without converting through UTC', () => {
    const localDate = new Date(2024, 0, 1, 0, 15);
    expect(formatLocalIsoDate(localDate)).toBe('2024-01-01');
  });
});
