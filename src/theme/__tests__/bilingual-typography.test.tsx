import { StyleSheet } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import React from 'react';
import AppText from '../../components/AppText';
import { AppTextInput } from '../../components/AppTextInput';
import { AesScreenHeader } from '../../features/aes-guardian/components';
import { setLocale } from '../../localization';
import { ThemeProvider } from '../ThemeContext';
import {
  appFontFamilies,
  getAppFontFamily,
  getAppFontWeight,
  getTypographyRoleTokens,
} from '../tokens';

describe('bilingual typography foundation', () => {
  beforeEach(() => setLocale('fr'));

  it('resolves Latin, Arabic, heading, weight, and fallback roles', () => {
    expect(getAppFontFamily('body', 'fr')).toBe(appFontFamilies.latinRegular);
    expect(getAppFontFamily('importantBody', 'en')).toBe(appFontFamilies.latinMedium);
    expect(getAppFontFamily('button', 'fr')).toBe(appFontFamilies.latinMedium);
    expect(getAppFontFamily('body', 'ar')).toBe(appFontFamilies.arabicRegular);
    expect(getAppFontFamily('importantBody', 'ar')).toBe(appFontFamilies.arabicMedium);
    expect(getAppFontFamily('display', 'ar')).toBe(appFontFamilies.arabicBold);
    expect(getAppFontFamily('sectionHeading', 'ar')).toBe(appFontFamilies.readex);
    expect(getAppFontFamily('cardHeading', 'fr')).toBe(appFontFamilies.readex);
    expect(getAppFontWeight('body', 'fr')).toBe('400');
    expect(getAppFontWeight('subheading', 'en')).toBe('600');
    expect(getAppFontWeight('sectionHeading', 'ar')).toBe('600');
    expect(getAppFontFamily('body', 'unknown' as any)).toBe(appFontFamilies.latinRegular);
  });

  it('exposes the approved initial scale and line heights', () => {
    expect(getTypographyRoleTokens('hero', 'en')).toMatchObject({
      fontFamily: appFontFamilies.latinBold,
      fontSize: 36,
      lineHeight: 44,
      fontWeight: '700',
    });
    expect(getTypographyRoleTokens('pageTitle', 'en')).toMatchObject({
      fontSize: 28,
      lineHeight: 36,
      fontWeight: '700',
    });
    expect(getTypographyRoleTokens('sectionHeading', 'en')).toMatchObject({
      fontFamily: appFontFamilies.readex,
      fontSize: 20,
      lineHeight: 28,
      fontWeight: '600',
    });
    expect(getTypographyRoleTokens('body', 'en')).toMatchObject({
      fontSize: 15,
      lineHeight: 24,
      fontWeight: '400',
    });
  });

  it('applies Arabic, Latin, mixed-script, accented, and diacritic text predictably', () => {
    setLocale('fr');
    const fr = render(
      <ThemeProvider>
        <AppText testID="fr-text">
          Déclaration sécurisée — référence 2026
        </AppText>
        <AppText variant="section" testID="fr-section">
          Vue d'ensemble
        </AppText>
        <AppText style={{ fontSize: 16, fontWeight: '500' }} testID="fr-subheading">
          Sous-section
        </AppText>
        <AppText variant="display" testID="fr-hero">
          Bienvenue sur SANAD
        </AppText>
      </ThemeProvider>,
    );
    expect(StyleSheet.flatten(screen.getByTestId('fr-text').props.style).fontFamily)
      .toBe(appFontFamilies.latinRegular);
    expect(StyleSheet.flatten(screen.getByTestId('fr-section').props.style)).toMatchObject({
      fontFamily: appFontFamilies.readex,
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    });
    expect(StyleSheet.flatten(screen.getByTestId('fr-subheading').props.style)).toMatchObject({
      fontFamily: appFontFamilies.readex,
      fontWeight: '600',
    });
    expect(StyleSheet.flatten(screen.getByTestId('fr-hero').props.style)).toMatchObject({
      fontFamily: appFontFamilies.latinBold,
      fontSize: 36,
      fontWeight: '700',
      lineHeight: 44,
    });
    fr.unmount();

    setLocale('ar');
    const ar = render(
      <ThemeProvider>
        <AppText typographyRole="body" testID="ar-text">
          تصريح آمن — رقم 2026 / Mixed Latin
        </AppText>
        <AppTextInput testID="ar-input" placeholder="الاسم مَع الدلالة" />
      </ThemeProvider>,
    );
    expect(StyleSheet.flatten(screen.getByTestId('ar-text').props.style).fontFamily)
      .toBe(appFontFamilies.arabicRegular);
    expect(StyleSheet.flatten(screen.getByTestId('ar-input').props.style).fontFamily)
      .toBe(appFontFamilies.arabicRegular);
    ar.unmount();
  });

  it('strips Latin tracking, uppercase, and italic transforms from Arabic runs without changing Latin text', () => {
    setLocale('fr');
    const fr = render(
      <ThemeProvider>
        <AppText
          testID="fr-overline"
          style={{ letterSpacing: 1.2, textTransform: 'uppercase', fontStyle: 'italic' }}
        >
          LANGUE DU SYSTÈME
        </AppText>
      </ThemeProvider>,
    );
    expect(StyleSheet.flatten(screen.getByTestId('fr-overline').props.style)).toMatchObject({
      letterSpacing: 1.2,
      textTransform: 'uppercase',
      fontStyle: 'italic',
    });
    fr.unmount();

    setLocale('ar');
    const ar = render(
      <ThemeProvider>
        <AppText
          testID="ar-overline"
          style={{ letterSpacing: 1.2, textTransform: 'uppercase', fontStyle: 'italic' }}
        >
          لغة النظام
        </AppText>
        <AppText
          testID="ar-explicit-ltr-brand"
          style={{ letterSpacing: 1.1, writingDirection: 'ltr' }}
        >
          SANAD
        </AppText>
        <AppTextInput
          testID="ar-tracked-input"
          style={{ letterSpacing: 0.8 }}
          placeholder="ملاحظة"
        />
      </ThemeProvider>,
    );
    expect(StyleSheet.flatten(screen.getByTestId('ar-overline').props.style)).toMatchObject({
      fontFamily: appFontFamilies.arabicRegular,
      letterSpacing: 0,
      textTransform: 'none',
      fontStyle: 'normal',
    });
    expect(StyleSheet.flatten(screen.getByTestId('ar-explicit-ltr-brand').props.style)).toMatchObject({
      letterSpacing: 1.1,
      writingDirection: 'ltr',
    });
    expect(StyleSheet.flatten(screen.getByTestId('ar-tracked-input').props.style)).toMatchObject({
      fontFamily: appFontFamilies.arabicRegular,
      letterSpacing: 0,
    });
    ar.unmount();
  });

  it('expands Arabic display and page-title line heights for tall hamza glyphs while preserving Latin scale', () => {
    expect(getTypographyRoleTokens('pageTitle', 'en')).toMatchObject({ fontSize: 28, lineHeight: 36 });
    expect(getTypographyRoleTokens('pageTitle', 'ar')).toMatchObject({
      fontFamily: appFontFamilies.arabicBold,
      fontSize: 28,
      lineHeight: 44,
    });
    expect(getTypographyRoleTokens('hero', 'ar').lineHeight).toBe(50);
    expect(getTypographyRoleTokens('secondaryPageTitle', 'ar').lineHeight).toBe(40);
    expect(getTypographyRoleTokens('display', 'ar').lineHeight).toBe(44);
  });

  it('gives Arabic AesScreenHeader titles such as أكاديمية SANAD extra top clearance without fixed widths', () => {
    setLocale('ar');
    const view = render(
      <ThemeProvider>
        <AesScreenHeader title="أكاديمية SANAD" wrapText testID="arabic-academy-header" />
      </ThemeProvider>,
    );
    const titleNode = view.getByText('أكاديمية SANAD');
    expect(titleNode.props.allowFontScaling).not.toBe(false);
    expect(StyleSheet.flatten(titleNode.props.style)).toMatchObject({
      lineHeight: 44,
      paddingTop: 4,
      letterSpacing: 0,
      textTransform: 'none',
      textAlign: 'right',
      writingDirection: 'rtl',
    });
    view.unmount();
  });
});
