import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { AesEventTimeline, AesTimelineEntry } from '../saved/AesEventTimeline';
import { ThemeProvider, useTheme } from '../../theme/ThemeContext';
import { setLocale } from '../../localization';

const entries: AesTimelineEntry[] = [
  {
    id: 'event-1',
    title: 'Contact établi',
    dateLabel: '2026-03-03',
    subtitle: 'Équipe SST',
    tone: 'info',
  },
  {
    id: 'event-2',
    title: 'Suivi marqué comme terminé',
    dateLabel: '2026-03-05',
    tone: 'success',
  },
];

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <Pressable onPress={toggleTheme} testID="toggle-theme">
      <Text>{isDark ? 'dark' : 'light'}</Text>
    </Pressable>
  );
};

describe('AesEventTimeline', () => {
  afterEach(() => act(() => setLocale('fr')));

  test('renders entries in supplied chronological order with accessible labels', () => {
    const component = render(
      <ThemeProvider>
        <AesEventTimeline items={entries} testID="oh-timeline" />
      </ThemeProvider>,
    );

    expect(
      component.getAllByTestId(/oh-timeline-entry-/).map((entry) => entry.props.testID),
    ).toEqual(['oh-timeline-entry-event-1', 'oh-timeline-entry-event-2']);
    expect(component.getByTestId('oh-timeline-entry-event-1').props.accessibilityLabel).toBe(
      'Contact établi, Information, 2026-03-03, Équipe SST',
    );
    expect(component.getByText('Suivi marqué comme terminé')).toBeTruthy();
  });

  test('flips the timeline row direction for Arabic and restores LTR for English', () => {
    setLocale('ar');
    const component = render(
      <ThemeProvider>
        <AesEventTimeline items={entries} testID="oh-timeline" />
      </ThemeProvider>,
    );
    const arabicStyle = StyleSheet.flatten(
      component.getByTestId('oh-timeline-entry-event-1').props.style,
    );
    expect(arabicStyle.flexDirection).toBe('row-reverse');

    act(() => setLocale('en'));
    const englishStyle = StyleSheet.flatten(
      component.getByTestId('oh-timeline-entry-event-1').props.style,
    );
    expect(englishStyle.flexDirection).toBe('row');
  });

  test('applies the locale writing direction to the timeline date label', () => {
    setLocale('ar');
    const arabicComponent = render(
      <ThemeProvider>
        <AesEventTimeline items={entries} testID="oh-timeline" />
      </ThemeProvider>,
    );
    const arabicDateStyle = StyleSheet.flatten(
      arabicComponent.getByText('2026-03-03').props.style,
    );
    // The date label writing direction follows the locale direction.
    expect(arabicDateStyle.writingDirection).toBe('rtl');

    act(() => setLocale('en'));
    const englishComponent = render(
      <ThemeProvider>
        <AesEventTimeline items={entries} testID="oh-timeline" />
      </ThemeProvider>,
    );
    const englishDateStyle = StyleSheet.flatten(
      englishComponent.getByText('2026-03-03').props.style,
    );
    expect(englishDateStyle.writingDirection).toBe('ltr');
  });

  test('uses the active theme colors when the theme changes', () => {
    const component = render(
      <ThemeProvider>
        <ThemeToggle />
        <AesEventTimeline items={entries} testID="oh-timeline" />
      </ThemeProvider>,
    );

    const lightCard = StyleSheet.flatten(
      component.getByTestId('oh-timeline-card-event-1').props.style,
    );
    expect(lightCard.backgroundColor).toBe('#f8f5f0');

    fireEvent.press(component.getByTestId('toggle-theme'));

    const darkCard = StyleSheet.flatten(
      component.getByTestId('oh-timeline-card-event-1').props.style,
    );
    expect(darkCard.backgroundColor).not.toBe(lightCard.backgroundColor);
    expect(darkCard.borderColor).not.toBe(lightCard.borderColor);
  });

  test('renders an empty timeline without entries', () => {
    const component = render(
      <ThemeProvider>
        <AesEventTimeline items={[]} testID="oh-timeline" />
      </ThemeProvider>,
    );
    expect(component.getByTestId('oh-timeline')).toBeTruthy();
    expect(component.queryByTestId(/oh-timeline-entry-/)).toBeNull();
  });
});
