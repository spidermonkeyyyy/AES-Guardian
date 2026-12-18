import React from 'react';
import { StyleSheet } from 'react-native';
import { act, render, screen } from '@testing-library/react-native';
import { AppText } from '../AppText';
import { AppTextInput } from '../AppTextInput';
import { AppButton } from '../AppButton';
import { AppHeader } from '../AppHeader';
import { setLocale } from '../../localization';
import { ThemeProvider } from '../../theme/ThemeContext';
import { getThemeColors } from '../../theme/tokens/colors';

function contrastRatio(foreground: string, background: string): number {
  const luminance = (hex: string) => {
    const channels = [1, 3, 5].map((index) => {
      const channel = parseInt(hex.slice(index, index + 2), 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7212 * channels[1] + 0.0722 * channels[2];
  };
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

describe('P04 practical accessibility foundations', () => {
  afterEach(() => {
    act(() => {
      setLocale('fr');
    });
  });

  it('enables OS font scaling by default on shared AppText and AppTextInput while honoring explicit bounds', () => {
    render(
      <ThemeProvider>
        <AppText testID="p04-app-text">SANAD</AppText>
        <AppText maxFontSizeMultiplier={1.35} testID="p04-bounded-text">Navigation</AppText>
        <AppText allowFontScaling={false} testID="p04-opted-out-text">Fixed</AppText>
        <AppTextInput testID="p04-app-input" placeholder="Input" />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('p04-app-text').props.allowFontScaling).toBe(true);
    expect(screen.getByTestId('p04-app-text').props.maxFontSizeMultiplier).toBeUndefined();
    expect(screen.getByTestId('p04-bounded-text').props.allowFontScaling).toBe(true);
    expect(screen.getByTestId('p04-bounded-text').props.maxFontSizeMultiplier).toBe(1.35);
    expect(screen.getByTestId('p04-opted-out-text').props.allowFontScaling).toBe(false);
    expect(screen.getByTestId('p04-app-input').props.allowFontScaling).toBe(true);
  });

  it('keeps small AppButton at 48dp and AppHeader RTL-aware with two-line heading wrapping', () => {
    act(() => {
      setLocale('ar');
    });
    render(
      <ThemeProvider>
        <AppButton title="Small" size="small" onPress={() => {}} testID="p04-small-button" />
        <AppHeader title="عنوان طويل" subtitle="تفاصيل" showBack onBackPress={() => {}} />
      </ThemeProvider>,
    );
    expect(StyleSheet.flatten(screen.getByTestId('p04-small-button').props.style).minHeight).toBe(48);
    const headerTitle = screen.getByText('عنوان طويل');
    expect(headerTitle.props.numberOfLines).toBe(2);
    expect(StyleSheet.flatten(headerTitle.props.style)).toMatchObject({
      textAlign: 'right',
      writingDirection: 'rtl',
    });
  });

  it('meets WCAG AA for primary text and primary button foreground in both themes', () => {
    for (const dark of [false, true]) {
      const colors = getThemeColors(dark);
      expect(contrastRatio(colors.foreground, colors.background)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(colors.primaryForeground, colors.primary)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(colors.mutedForeground, colors.background)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(colors.danger, colors.card)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('uses localized labels and 48dp touch targets for P03 appearance controls', () => {
    render(
      <ThemeProvider>
        <AppButton title="Clair" onPress={() => {}} accessibilityLabel="Mode clair" testID="p04-appearance-light" />
      </ThemeProvider>,
    );
    const control = screen.getByTestId('p04-appearance-light');
    expect(control.props.accessibilityRole).toBe('button');
    expect(control.props.accessibilityLabel).toBe('Mode clair');
    expect(StyleSheet.flatten(control.props.style).minHeight).toBe(48);
  });
});
