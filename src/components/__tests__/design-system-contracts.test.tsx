import React from 'react';
import { StyleSheet } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import {
  AesButton,
  AesCard,
  AesRoundArrowButton,
  AesScreenHeader,
} from '../../features/aes-guardian/components';
import { setLocale } from '../../localization';
import { ThemeProvider } from '../../theme/ThemeContext';
import { spacing } from '../../theme/tokens';
import {
  AesConfirmDialog,
  AesDatePicker,
  AesFormControl,
  AesSearchBar,
  AesToastProvider,
  AppButton,
  AppCard,
  AppHeader,
  AppIcon,
  AppInput,
  AppText,
  AppTextInput,
  SanadPressable,
} from '../index';

describe('B04 shared design-system canonical contracts', () => {
  beforeEach(() => {
    act(() => {
      setLocale('fr');
    });
  });

  afterEach(() => {
    act(() => {
      setLocale('fr');
    });
  });

  it('exports canonical text, input, button, card, icon, pressable, and saved primitives from src/components', () => {
    expect(AppText).toBeDefined();
    expect(AppTextInput).toBeDefined();
    expect(AppButton).toBeDefined();
    expect(AppCard).toBeDefined();
    expect(AppHeader).toBeDefined();
    expect(AppInput).toBeDefined();
    expect(AppIcon).toBeDefined();
    expect(SanadPressable).toBeDefined();
    expect(AesFormControl).toBeDefined();
    expect(AesSearchBar).toBeDefined();
    expect(AesDatePicker).toBeDefined();
    expect(AesConfirmDialog).toBeDefined();
    expect(AesToastProvider).toBeDefined();
  });

  it('enforces the 48dp minimum touch-target floor across canonical buttons, inputs, and search controls', () => {
    render(
      <ThemeProvider>
        <AppButton title="Petit" size="small" onPress={jest.fn()} testID="b04-app-btn-sm" />
        <AesButton title="Continuer" onPress={jest.fn()} testID="b04-aes-btn" />
        <AesRoundArrowButton onPress={jest.fn()} testID="b04-round-arrow" />
        <AppTextInput testID="b04-text-input" placeholder="Champ" />
        <AesSearchBar
          value="aes"
          onChangeText={jest.fn()}
          accessibilityLabel="Rechercher"
          placeholder="Rechercher"
          clearLabel="Effacer"
          testID="b04-search"
        />
      </ThemeProvider>,
    );

    expect(StyleSheet.flatten(screen.getByTestId('b04-app-btn-sm').props.style).minHeight).toBeGreaterThanOrEqual(
      spacing.minTouchTarget,
    );
    expect(StyleSheet.flatten(screen.getByTestId('b04-aes-btn').props.style).minHeight).toBeGreaterThanOrEqual(
      spacing.minTouchTarget,
    );
    expect(StyleSheet.flatten(screen.getByTestId('b04-round-arrow').props.style).height).toBeGreaterThanOrEqual(
      spacing.minTouchTarget,
    );
    expect(StyleSheet.flatten(screen.getByTestId('b04-text-input').props.style).minHeight).toBeGreaterThanOrEqual(
      spacing.minTouchTarget,
    );
    expect(StyleSheet.flatten(screen.getByTestId('b04-search').props.style).minHeight).toBeGreaterThanOrEqual(
      spacing.minTouchTarget,
    );
    expect(StyleSheet.flatten(screen.getByTestId('b04-search-clear').props.style).height).toBeGreaterThanOrEqual(
      spacing.minTouchTarget,
    );
  });

  it('preserves OS font scaling across text, inputs, buttons, and search bar inputs', () => {
    render(
      <ThemeProvider>
        <AppText testID="b04-scale-text">Texte</AppText>
        <AppTextInput testID="b04-scale-input" placeholder="Saisie" />
        <AppInput label="Libellé" testID="b04-scale-app-input" />
        <AesSearchBar
          value=""
          onChangeText={jest.fn()}
          accessibilityLabel="Recherche"
          placeholder="Recherche"
          clearLabel="Effacer"
          testID="b04-scale-search"
        />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('b04-scale-text').props.allowFontScaling).toBe(true);
    expect(screen.getByTestId('b04-scale-input').props.allowFontScaling).toBe(true);
    expect(screen.getByTestId('b04-scale-app-input').props.allowFontScaling).toBe(true);
    expect(screen.getByTestId('b04-scale-search-input').props.allowFontScaling).toBe(true);
  });

  it('mirrors layout direction cleanly in Arabic RTL across AppButton icons, AppInput, AesButton, and AesScreenHeader', () => {
    act(() => {
      setLocale('ar');
    });

    render(
      <ThemeProvider>
        <AesScreenHeader title="العنوان" onBack={jest.fn()} testID="b04-rtl-header" />
        <AppButton
          title="حفظ"
          onPress={jest.fn()}
          icon={<AppIcon name="check" size={16} decorative />}
          testID="b04-rtl-app-btn"
        />
        <AppInput label="الوصف" testID="b04-rtl-app-input" />
        <AesButton
          title="متابعة"
          onPress={jest.fn()}
          icon={<AppIcon name="forward" size={16} decorative />}
          testID="b04-rtl-aes-btn"
        />
        <AesCard testID="b04-rtl-card">
          <AppText>محتوى</AppText>
        </AesCard>
      </ThemeProvider>,
    );

    expect(StyleSheet.flatten(screen.getByTestId('b04-rtl-header-top-row').props.style).flexDirection).toBe(
      'row-reverse',
    );
    const appBtn = screen.getByTestId('b04-rtl-app-btn');
    const [appBtnContent] = appBtn.findAll(
      (node) => StyleSheet.flatten(node.props?.style)?.flexDirection !== undefined,
    );
    expect(StyleSheet.flatten(appBtnContent.props.style).flexDirection).toBe('row-reverse');
    const aesBtn = screen.getByTestId('b04-rtl-aes-btn');
    const [aesBtnContent] = aesBtn.findAll(
      (node) => node !== aesBtn && StyleSheet.flatten(node.props?.style)?.flexDirection !== undefined,
    );
    expect(StyleSheet.flatten(aesBtnContent.props.style).flexDirection).toBe('row-reverse');
    expect(StyleSheet.flatten(screen.getByTestId('b04-rtl-app-input').props.style)).toMatchObject({
      textAlign: 'right',
      writingDirection: 'rtl',
    });
    expect(screen.getByTestId('b04-rtl-card')).toBeTruthy();
  });

  it('clears AesSearchBar text and exposes the clear button only while text is present', () => {
    const onChangeText = jest.fn();
    const onClear = jest.fn();
    const { rerender } = render(
      <ThemeProvider>
        <AesSearchBar
          value="santé"
          onChangeText={onChangeText}
          onClear={onClear}
          accessibilityLabel="Rechercher"
          placeholder="Rechercher"
          clearLabel="Effacer"
          testID="b04-clear-search"
        />
      </ThemeProvider>,
    );

    fireEvent.press(screen.getByTestId('b04-clear-search-clear'));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onChangeText).not.toHaveBeenCalled();

    rerender(
      <ThemeProvider>
        <AesSearchBar
          value=""
          onChangeText={onChangeText}
          onClear={onClear}
          accessibilityLabel="Rechercher"
          placeholder="Rechercher"
          clearLabel="Effacer"
          testID="b04-clear-search"
        />
      </ThemeProvider>,
    );
    expect(screen.queryByTestId('b04-clear-search-clear')).toBeNull();
  });

  it('prevents press invocation and exposes disabled state across AppButton and AesButton', () => {
    const appPress = jest.fn();
    const aesPress = jest.fn();

    render(
      <ThemeProvider>
        <AppButton title="Désactivé" onPress={appPress} disabled testID="b04-disabled-app" />
        <AesButton title="Bloqué" onPress={aesPress} disabled testID="b04-disabled-aes" />
      </ThemeProvider>,
    );

    const appBtn = screen.getByTestId('b04-disabled-app');
    const aesBtn = screen.getByTestId('b04-disabled-aes');
    expect(appBtn.props.accessibilityState).toMatchObject({ disabled: true });
    expect(aesBtn.props.accessibilityState).toMatchObject({ disabled: true });
    fireEvent.press(appBtn);
    fireEvent.press(aesBtn);
    expect(appPress).not.toHaveBeenCalled();
    expect(aesPress).not.toHaveBeenCalled();
  });
});
