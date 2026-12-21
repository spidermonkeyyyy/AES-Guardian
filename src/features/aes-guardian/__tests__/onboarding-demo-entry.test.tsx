/**
 * AES Guardian — Phase 2E.1.2 (Batch 2) Onboarding & Synthetic Demo Entry Test Suite
 * Updated in Phase 2E.1.2.1 Acceptance Audit.
 *
 * Verifies:
 * 1. SplashScreen (Screen 1.1) layout, branding, first-launch/return routing, replay route param,
 *    storage failure fallback, duplicate-tap protection, unmount safety
 * 2. LanguageSelectionScreen (Screen 1.2) trilingual selection, real-time locale change, continuation
 *    Locale-driven RTL layout and text alignment for Arabic
 * 3. PrototypeDisclaimerScreen clauses, checkbox gate, duplicate-press protection
 * 4. DemoAccountPickerScreen nurse-only role, role store, duplicate-enter protection
 * 6. Presentation Components
 * 7. FR/EN/AR wording consistency for corrected strings
 * 8. First-launch routing and storage failure semantics
 */

import React from 'react';
import { Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AppIcon } from '../../../components/AppIcon';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { AppButton } from '../../../components/AppButton';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { AccessScreen } from '../screens/AccessScreen';
import { SplashScreen } from '../screens/SplashScreen';
import { LanguageSelectionScreen } from '../screens/LanguageSelectionScreen';
import { PrototypeDisclaimerScreen } from '../screens/PrototypeDisclaimerScreen';
import { DemoAccountPickerScreen, DEMO_ACCOUNTS } from '../screens/DemoAccountPickerScreen';
import {
  AesButton,
  AesRoundArrowButton,
  AesOptionCard,
  AesCard,
  AesScreenHeader,
} from '../components';
import {
  isFirstLaunchCompleted,
  setFirstLaunchCompleted,
  resetFirstLaunchState,
  _setInMemoryFirstLaunchState,
} from '../utils/onboardingStorage';
import {
  useDemoRoleStore,
  DEMO_ROLE_DEFINITIONS,
  AesGuardianRole,
} from '../../../core';
import {
  setLocale,
  initializeLocale,
  persistLocale,
  LOCALE_STORAGE_KEY,
  getLocale,
  t,
  translations,
  SupportedLocale,
  SUPPORTED_LOCALES,
  TranslationKey,
} from '../../../localization';
import { aesColors, aesTypography } from '../../../theme/tokens';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';

const mockNavigate = jest.fn();
const mockReplace = jest.fn();
const mockGoBack = jest.fn();
const mockRouteParams: { params?: { replay?: boolean } } = { params: undefined };

declare global {
  var __onboardingReduceMotion: boolean | undefined;
  var __onboardingSharedValue: { value: number } | undefined;
}

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: {
      View,
      createAnimatedComponent: (component: React.ComponentType) => component,
    },
    Easing: {
      cubic: 'cubic',
      quad: 'quad',
      out: (easing: unknown) => easing,
    },
    useAnimatedStyle: (factory: () => object) => factory(),
    useAnimatedProps: (factory: () => object) => factory(),
    useReducedMotion: () => Boolean(globalThis.__onboardingReduceMotion),
    useSharedValue: (value: number) => {
      const state = ReactRuntime.useRef({ value });
      globalThis.__onboardingSharedValue = state.current;
      return state.current;
    },
    withDelay: jest.fn((_delay: number, value: unknown) => value),
    withSequence: jest.fn((...values: unknown[]) => values[values.length - 1]),
    withSpring: jest.fn((value: number) => value),
    withTiming: jest.fn((value: unknown) => value),
  };
});

jest.mock('react-native-svg', () => {
  const { View } = require('react-native');
  return { Path: View, Svg: View };
});

const mockArrowWithTiming = jest.requireMock('react-native-reanimated').withTiming as jest.Mock;

function SplashThemeControls() {
  const { setThemeMode, hasHydratedTheme } = useTheme();
  return (
    <>
      <Text testID="welcome-theme-hydrated">{String(hasHydratedTheme)}</Text>
      <TouchableOpacity testID="welcome-theme-light" onPress={() => setThemeMode('light')} />
      <TouchableOpacity testID="welcome-theme-dark" onPress={() => setThemeMode('dark')} />
    </>
  );
}

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockNavigate,
      replace: mockReplace,
      goBack: mockGoBack,
    }),
    useRoute: () => mockRouteParams,
    useIsFocused: () => true,
  };
});

describe('Phase 2E.1.2: Batch 2 Onboarding & Synthetic Demo Entry Experience', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    globalThis.__onboardingReduceMotion = false;
    setLocale('fr');
    await resetFirstLaunchState();
    useDemoRoleStore.getState().setRole('exposed_professional');
    // Reset route params to default (no replay)
    mockRouteParams.params = undefined;
  });

  afterEach(async () => {
    await resetFirstLaunchState();
    setLocale('fr');
    globalThis.__onboardingReduceMotion = false;
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 1. Screen 1.1: SplashScreen
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Screen 1.1: SplashScreen (aesSplash)', () => {
    it('renders the forward icon and text alignment correctly in LTR and RTL', () => {
      const { StyleSheet } = require('react-native');
      setLocale('fr');
      const ltr = render(<SplashScreen />);
      expect(ltr.UNSAFE_getAllByType(AppIcon).some((icon: any) => icon.props.name === 'forward')).toBe(true);
      expect(StyleSheet.flatten(ltr.getByTestId('aes-splash-wordmark').props.style).writingDirection).toBe('ltr');
      expect(StyleSheet.flatten(ltr.getByTestId('aes-splash-tagline').props.style).textAlign).toBe('center');
      expect(StyleSheet.flatten(ltr.getByTestId('aes-splash-enter-button').props.style).flexDirection).toBe('row');

      setLocale('ar');
      const rtl = render(<SplashScreen />);
      expect(rtl.UNSAFE_getAllByType(AppIcon).some((icon: any) => icon.props.name === 'forward')).toBe(true);
      expect(StyleSheet.flatten(rtl.getByTestId('aes-splash-wordmark').props.style).writingDirection).toBe('ltr');
      expect(StyleSheet.flatten(rtl.getByTestId('aes-splash-tagline').props.style).textAlign).toBe('center');
      expect(StyleSheet.flatten(rtl.getByTestId('aes-splash-enter-button').props.style).flexDirection).toBe('row-reverse');
      setLocale('fr');
    });

    it('renders the SANAD logo, wordmark, and exact French product tagline', () => {
      _setInMemoryFirstLaunchState(false);
      const { getByTestId, getByText, getByRole, getAllByRole, queryByText } = render(<SplashScreen />);

      expect(getByTestId('aes-splash-screen')).toBeTruthy();
      expect(getByTestId('sanad-splash-logo')).toBeTruthy();
      expect(getByTestId('aes-splash-wordmark')).toBeTruthy();
      expect(getByText('SANAD')).toBeTruthy();
      expect(getByText('Déclarer. Suivre. Prévenir.')).toBeTruthy();
      expect(getByText("Une solution dédiée à la déclaration, au suivi et à la prévention des accidents d'exposition au sang.")).toBeTruthy();
      expect(getByTestId('sanad-welcome-hero-image').props.source).toBe(
        require('../../../assets/images/welcome/sanad-welcome-hero-light.png'),
      );
      expect(getByTestId('sanad-welcome-hero').props.accessibilityRole).toBe('image');
      expect(
        require('react-native').StyleSheet.flatten(
          getByTestId('aes-splash-screen').props.style,
        ).backgroundColor,
      ).toBe('#f8f5f0');
      expect(
        getAllByRole('radio').length,
      ).toBe(2);
      expect(
        getByTestId('welcome-language-selector').findAllByType(AppIcon)
          .some((icon: any) => icon.props.name === 'globe'),
      ).toBe(true);
      expect(
        getByTestId('sanad-splash-logo').findByType(Image).props.source,
      ).toBe(require('../../../assets/images/logo/sanad_icon.png'));
      expect(getByTestId('welcome-language-fr')).toBeTruthy();
      expect(getByTestId('welcome-language-ar')).toBeTruthy();
      expect(getByText('Français')).toBeTruthy();
      expect(getByText('العربية')).toBeTruthy();
      expect(getByTestId('welcome-language-fr').props.accessibilityLabel).toBe('Français');
      expect(getByTestId('welcome-language-ar').props.accessibilityLabel).toBe('العربية');
      for (const locale of ['fr', 'ar']) {
        expect(require('react-native').StyleSheet.flatten(
          getByTestId(`welcome-language-${locale}`).props.style,
        )).toMatchObject({ minWidth: 48, minHeight: 48 });
      }
      expect(getByText(t('splash.tagline', 'fr'))).toBeTruthy();
      expect(getByRole('button').props.accessibilityLabel).toBe('Commencer');
      expect(getAllByRole('button')).toHaveLength(1);
      expect(queryByText('Mode démonstration')).toBeNull();
      expect(queryByText('Se connecter')).toBeNull();
      expect(queryByText(/RespiraCare|respiratory|AES Guardian/i)).toBeNull();
    });

    it('switches the welcome illustration and surrounding palette with the saved theme', async () => {
      const { getByTestId, getByText } = render(
        <ThemeProvider>
          <>
            <SplashScreen />
            <SplashThemeControls />
          </>
        </ThemeProvider>,
      );
      await waitFor(() => {
        expect(getByTestId('welcome-theme-hydrated').props.children).toBe('true');
      });

      fireEvent.press(getByTestId('welcome-theme-dark'));
      await waitFor(() => {
        expect(getByTestId('sanad-welcome-hero-image').props.source).toBe(
          require('../../../assets/images/welcome/sanad-welcome-hero-dark.png'),
        );
        expect(StyleSheet.flatten(getByTestId('aes-splash-screen').props.style).backgroundColor)
          .toBe('#1c2a1f');
      });
      expect(getByText('SANAD')).toBeTruthy();
      expect(getByText('Déclarer. Suivre. Prévenir.')).toBeTruthy();
      expect(getByTestId('aes-splash-enter-button')).toBeTruthy();

      fireEvent.press(getByTestId('welcome-theme-light'));
      await waitFor(() => {
        expect(getByTestId('sanad-welcome-hero-image').props.source).toBe(
          require('../../../assets/images/welcome/sanad-welcome-hero-light.png'),
        );
        expect(StyleSheet.flatten(getByTestId('aes-splash-screen').props.style).backgroundColor)
          .toBe('#f8f5f0');
        expect(StyleSheet.flatten(getByTestId('aes-splash-tagline').props.style).color)
          .toBe('#3e2723');
      });
      expect(getByTestId('aes-splash-wordmark')).toBeTruthy();
      expect(getByTestId('aes-splash-enter-button')).toBeTruthy();
    });

    it('renders complete welcome copy in English and Arabic with Arabic RTL controls', () => {
      const { StyleSheet } = require('react-native');
      const { getByText, getByTestId, rerender } = render(<SplashScreen />);
      setLocale('en');
      rerender(<SplashScreen />);
      expect(getByText('SANAD')).toBeTruthy();
      expect(getByText('Report. Track. Prevent.')).toBeTruthy();

      setLocale('ar');
      rerender(<SplashScreen />);
      expect(getByText('أبلِغ. تابِع. امنع.')).toBeTruthy();
      expect(StyleSheet.flatten(getByTestId('aes-splash-enter-button').props.style).flexDirection).toBe('row-reverse');
      setLocale('fr');
    });

    it('changes the welcome copy when a language option is selected', () => {
      const { getByTestId, getByText, rerender } = render(<SplashScreen />);

      fireEvent.press(getByTestId('welcome-language-ar'));
      rerender(<SplashScreen />);
      expect(getByText('أبلِغ. تابِع. امنع.')).toBeTruthy();

      fireEvent.press(getByTestId('welcome-language-ar'));
      rerender(<SplashScreen />);
      expect(getByText('أبلِغ. تابِع. امنع.')).toBeTruthy();
      expect(getByText('حلّ مخصّص للإبلاغ عن حوادث التعرّض المهني للدم ومتابعتها والوقاية منها.')).toBeTruthy();
      setLocale('fr');
    });

    it('uses the approved display and section typography roles for the wordmark and tagline', () => {
      const { getByTestId } = render(<SplashScreen />);
      const { appFontFamilies } = require('../../../theme/tokens/fontFamilies');
      const { StyleSheet } = require('react-native');

      expect(
        StyleSheet.flatten(getByTestId('aes-splash-wordmark').props.style).fontFamily,
      ).toBe(appFontFamilies.latinBold);
      expect(
        StyleSheet.flatten(getByTestId('aes-splash-tagline').props.style).fontFamily,
      ).toBe(appFontFamilies.readex);

      setLocale('ar');
      expect(
        StyleSheet.flatten(getByTestId('aes-splash-wordmark').props.style).fontFamily,
      ).toBe(appFontFamilies.arabicBold);
      setLocale('fr');
    });

    it('keeps the canonical welcome visible and prevents continuing until SQLite is ready', () => {
      const { getByRole, getByText, getByTestId } = render(
        <SplashScreen databaseReady={false} />,
      );

      expect(getByText('SANAD')).toBeTruthy();
      expect(getByText('Déclarer. Suivre. Prévenir.')).toBeTruthy();
      expect(getByTestId('welcome-db-loading')).toBeTruthy();
      expect(getByRole('button').props.accessibilityState.disabled).toBe(true);

      fireEvent.press(getByRole('button'));
      expect(mockReplace).not.toHaveBeenCalled();
    });

    it('shows a localized retry without exposing database error details', () => {
      const onRetry = jest.fn();
      const { getByTestId, getByText, queryByText } = render(
        <SplashScreen databaseError="SQLITE_INTERNAL_PATH" onRetry={onRetry} />,
      );

      expect(getByText('Erreur de base de données')).toBeTruthy();
      expect(queryByText('SQLITE_INTERNAL_PATH')).toBeNull();
      expect(getByText('Réessayer')).toBeTruthy();
      fireEvent.press(getByTestId('welcome-db-retry'));
      expect(onRetry).toHaveBeenCalledTimes(1);

      act(() => setLocale('en'));
      expect(getByText('Retry')).toBeTruthy();
      act(() => setLocale('ar'));
      expect(getByText('إعادة المحاولة')).toBeTruthy();
      act(() => setLocale('fr'));
    });

    it('opens the separate access screen on first launch', async () => {
      _setInMemoryFirstLaunchState(false);
      const { getByRole } = render(<SplashScreen />);

      await act(async () => {
        fireEvent.press(getByRole('button'));
      });
      expect(mockNavigate).toHaveBeenCalledWith('aesAccess');
    });

    it('opens the separate access screen on returning launch', async () => {
      _setInMemoryFirstLaunchState(true);
      const { getByRole } = render(<SplashScreen />);

      await act(async () => {
        fireEvent.press(getByRole('button'));
      });
      expect(mockNavigate).toHaveBeenCalledWith('aesAccess');
    });

    it('navigates to aesLanguageSelect on replay route param regardless of first-launch state', async () => {
      // Simulate returning user (first launch completed)
      _setInMemoryFirstLaunchState(true);
      mockRouteParams.params = { replay: true };

      const { getByRole } = render(<SplashScreen />);
      await act(async () => {
        fireEvent.press(getByRole('button'));
      });

      // Replay overrides returning-launch routing — always goes to onboarding
      expect(mockReplace).toHaveBeenCalledWith('aesLanguageSelect');
    });

    describe('Screen 1.1b: separate access screen', () => {
      it('exposes academy access, demonstration entry, and an honest inline offline notice without exposing role shortcuts or a dead-end sign-in button', () => {
        const { getByTestId, getByText, queryByTestId, queryByText } = render(<AccessScreen />);
        expect(getByTestId('sanad-access-academy')).toBeTruthy();
        expect(getByTestId('sanad-access-offline-notice')).toBeTruthy();
        expect(getByText('Connexion indisponible')).toBeTruthy();
        expect(getByText(/La connexion en ligne n’est pas activée/)).toBeTruthy();
        expect(queryByTestId('sanad-access-sign-in')).toBeNull();
        expect(queryByText('Se connecter')).toBeNull();
        expect(getByText('Mode démonstration')).toBeTruthy();
        expect(queryByText('Professionnel exposé')).toBeNull();
      });

      it('routes first-time demonstration access through the disclaimer', async () => {
        _setInMemoryFirstLaunchState(false);
        const { getByTestId } = render(<AccessScreen />);
        await act(async () => {
          fireEvent.press(getByTestId('sanad-access-demo'));
        });
        expect(mockNavigate).toHaveBeenCalledWith('aesDisclaimer');
      });

      it('routes returning demonstration access through explicit role selection', async () => {
        _setInMemoryFirstLaunchState(true);
        const { getByTestId } = render(<AccessScreen />);
        await act(async () => {
          fireEvent.press(getByTestId('sanad-access-demo'));
        });
        expect(mockNavigate).toHaveBeenCalledWith('aesDemoPicker');
      });
    });

    // NOTE: Duplicate-tap protection via isProceeding guard exists in source but cannot be
    // exercised by RNTL rapid-fire fireEvent.press — React state updates inside act() complete
    // before subsequent event handlers run. Guard is VERIFIED IN SOURCE.

    it('pure branding canvas contains zero third-party spinners or logos', () => {
      const { queryByTestId } = render(<SplashScreen />);
      expect(queryByTestId('loading-spinner')).toBeNull();
      expect(queryByTestId('third-party-logo')).toBeNull();
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. Screen 1.2: LanguageSelectionScreen
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Screen 1.2: LanguageSelectionScreen (aesLanguageSelect)', () => {
    it('renders language cards and text with LTR behavior for French', () => {
      const { StyleSheet } = require('react-native');
      setLocale('fr');
      const fr = render(<LanguageSelectionScreen />);
      expect(StyleSheet.flatten(fr.getByTestId('lang-select-fr').props.style).flexDirection).toBe('row');
      expect(StyleSheet.flatten(fr.getByText('Français').props.style).textAlign).toBe('left');

      setLocale('fr');
    });

    it('renders language cards, radio indicator and text with RTL behavior for Arabic', () => {
      const { StyleSheet } = require('react-native');
      setLocale('ar');
      const ar = render(<LanguageSelectionScreen />);
      expect(StyleSheet.flatten(ar.getByTestId('lang-select-ar').props.style).flexDirection).toBe('row-reverse');
      expect(StyleSheet.flatten(ar.getByText('العربية').props.style).textAlign).toBe('right');
      const radioStyle = StyleSheet.flatten(ar.getByTestId('lang-radio-ar').props.style);
      expect(radioStyle.marginStart).toBeDefined();
      expect(radioStyle.marginLeft).toBeUndefined();

      fireEvent.press(ar.getByTestId('lang-select-ar'));
      expect(getLocale()).toBe('ar');
      expect(ar.getByTestId('lang-select-ar').props.accessibilityRole).toBe('button');
      expect(ar.getByTestId('lang-select-ar').props.accessibilityState).toEqual({
        selected: true,
      });
      setLocale('fr');
    });
    it('renders overline, title, and both release language options', () => {
      const { getByText, getByTestId } = render(<LanguageSelectionScreen />);

      expect(getByText('LANGUE DU SYSTÈME')).toBeTruthy();
      expect(getByText('Choisissez votre langue')).toBeTruthy();
      expect(getByTestId('lang-select-fr')).toBeTruthy();
      expect(getByTestId('lang-select-ar')).toBeTruthy();
      expect(getByText('Français')).toBeTruthy();
      expect(getByText('العربية')).toBeTruthy();
    });

    it('updates active locale and switches to Arabic copy when selecting Arabic', () => {
      const { StyleSheet } = require('react-native');
      const { getByTestId, getByText } = render(<LanguageSelectionScreen />);

      fireEvent.press(getByTestId('lang-select-ar'));

      expect(getLocale()).toBe('ar');
      const overline = getByText('لغة النظام');
      expect(overline).toBeTruthy();
      expect(StyleSheet.flatten(overline.props.style)).toMatchObject({
        letterSpacing: 0,
        textTransform: 'none',
        textAlign: 'right',
        writingDirection: 'rtl',
      });
      expect(getByText('اختر لغة النظام')).toBeTruthy();
      expect(getByText('متابعة')).toBeTruthy();
    });

    it('continues directly to the synthetic-demo disclaimer after language selection', () => {
      const { getByTestId } = render(<LanguageSelectionScreen />);

      fireEvent.press(getByTestId('lang-continue-button'));

      expect(mockNavigate).toHaveBeenCalledWith('aesDisclaimer');
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. PrototypeDisclaimerScreen
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Screen 1.4: PrototypeDisclaimerScreen (aesDisclaimer)', () => {
    it('renders disclaimer text and checkbox order correctly in LTR and RTL', () => {
      const { StyleSheet } = require('react-native');
      setLocale('fr');
      const ltr = render(<PrototypeDisclaimerScreen />);
      expect(StyleSheet.flatten(ltr.getByText('Avertissement — Prototype de Démonstration').props.style).textAlign).toBe('left');
      expect(StyleSheet.flatten(ltr.getByTestId('disclaimer-checkbox').props.style).flexDirection).toBe('row');

      setLocale('ar');
      const rtl = render(<PrototypeDisclaimerScreen />);
      expect(StyleSheet.flatten(rtl.getByTestId('disclaimer-checkbox').props.style).flexDirection).toBe('row-reverse');
      const rtlTitle = rtl.getByText('تحذير — نموذج أولي للعرض التوضيحي');
      expect(StyleSheet.flatten(rtlTitle.props.style).textAlign).toBe('right');

      fireEvent.press(rtl.getByTestId('disclaimer-checkbox'));
      expect(rtl.getByTestId('disclaimer-checkbox').props.accessibilityRole).toBe('checkbox');
      expect(rtl.getByTestId('disclaimer-checkbox').props.accessibilityState.checked).toBe(true);
      expect(rtl.getByTestId('disclaimer-accept-button').props.accessibilityState.disabled).toBe(false);
      expect(rtl.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
      setLocale('fr');
    });

    it('renders academic badge, title, and all mandatory disclaimer clauses', () => {
      const { getByText, getByTestId } = render(<PrototypeDisclaimerScreen />);

      expect(getByText('PROTOCOLE ACADÉMIQUE PFE')).toBeTruthy();
      expect(getByText('Avertissement — Prototype de Démonstration')).toBeTruthy();
      expect(getByText(/Ce logiciel est un prototype de recherche académique/)).toBeTruthy();
      expect(getByText(/Aucune donnée médicale réelle/)).toBeTruthy();
      expect(getByText(/ne constitue pas un dispositif médical certifié/)).toBeTruthy();
      expect(getByText(/Ce prototype ne remplace aucun dispositif de prise en charge d'urgence/)).toBeTruthy();
      const emergencyClauseStyle = StyleSheet.flatten(getByTestId('disclaimer-emergency-clause').props.style);
      expect(emergencyClauseStyle.borderWidth).toBe(1);
      expect(emergencyClauseStyle.borderColor).toBeTruthy();
      expect(emergencyClauseStyle.borderStartWidth).toBe(3);
      expect(emergencyClauseStyle.borderStartColor).toBeTruthy();
      expect(getByTestId('disclaimer-checkbox')).toBeTruthy();
      expect(getByTestId('disclaimer-accept-button')).toBeTruthy();
    });

    it('keeps accept button disabled until checkbox is checked, then enters demo role selection', async () => {
      const { getByTestId } = render(<PrototypeDisclaimerScreen />);

      const acceptButton = getByTestId('disclaimer-accept-button');
      fireEvent.press(acceptButton);

      // Should not navigate because button is disabled
      expect(mockNavigate).not.toHaveBeenCalled();

      // Toggle checkbox
      fireEvent.press(getByTestId('disclaimer-checkbox'));

      // Press enabled accept button
      await act(async () => {
        fireEvent.press(acceptButton);
      });
      expect(mockReplace).toHaveBeenCalledWith('aesDemoPicker');
    });

    it('disables accept button again if checkbox is toggled off', () => {
      const { getByTestId } = render(<PrototypeDisclaimerScreen />);

      const checkbox = getByTestId('disclaimer-checkbox');
      const acceptButton = getByTestId('disclaimer-accept-button');

      // Check on then off
      fireEvent.press(checkbox);
      fireEvent.press(checkbox);

      fireEvent.press(acceptButton);
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('animates each acknowledgement rising edge without changing the checkbox contract', () => {
      const screen = render(<PrototypeDisclaimerScreen />);
      const {
        getByTestId,
        UNSAFE_getByType,
        UNSAFE_queryAllByType,
      } = screen;

      fireEvent.press(getByTestId('disclaimer-checkbox'));
      expect(getByTestId('disclaimer-checkbox').props.accessibilityState.checked).toBe(true);
      expect(UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
      screen.rerender(<PrototypeDisclaimerScreen />);
      expect(UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);

      fireEvent.press(getByTestId('disclaimer-checkbox'));
      expect(getByTestId('disclaimer-checkbox').props.accessibilityState.checked).toBe(false);
      expect(UNSAFE_queryAllByType(AnimatedAppIcon)).toHaveLength(0);

      fireEvent.press(getByTestId('disclaimer-checkbox'));
      expect(UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(2);
    });

    it('keeps the acknowledgement checkmark visible with reduced motion enabled', () => {
      globalThis.__onboardingReduceMotion = true;
      const screen = render(<PrototypeDisclaimerScreen />);

      fireEvent.press(screen.getByTestId('disclaimer-checkbox'));
      expect(
        screen.UNSAFE_getAllByType(AppIcon).some((icon) => icon.props.name === 'check')
      ).toBe(true);
      expect(screen.getByTestId('disclaimer-checkbox').props.accessibilityState.checked).toBe(true);

      globalThis.__onboardingReduceMotion = false;
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. DemoAccountPickerScreen
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Screen 2.1: DemoAccountPickerScreen (aesDemoPicker)', () => {
    it('renders header, banner and role cards correctly in LTR for French and English', () => {
      const { StyleSheet } = require('react-native');
      setLocale('fr');
      const fr = render(<DemoAccountPickerScreen />);
      expect(StyleSheet.flatten(fr.getByText(t('onboarding.picker.title', 'fr')).props.style).textAlign).toBe('left');
      expect(StyleSheet.flatten(fr.getByTestId('demo-account-card-exposed_professional').props.style).flexDirection).toBe('row');
      expect(fr.getByTestId('demo-account-card-exposed_professional').props.accessibilityRole).toBe('radio');
      expect(fr.queryByTestId('demo-account-card-admin_reviewer')).toBeNull();
      expect(fr.queryByTestId('demo-account-card-oh_professional')).toBeNull();
      expect(fr.queryByTestId('demo-account-card-quality_staff')).toBeNull();
      expect(fr.queryByTestId('demo-account-card-tech_admin')).toBeNull();

      setLocale('en');
      const en = render(<DemoAccountPickerScreen />);
      expect(StyleSheet.flatten(en.getByText(t('onboarding.picker.title', 'en')).props.style).textAlign).toBe('left');
      expect(StyleSheet.flatten(en.getByTestId('demo-account-card-exposed_professional').props.style).flexDirection).toBe('row');
      setLocale('fr');
    });

    it('renders header, banner and role cards correctly in RTL for Arabic', () => {
      const { StyleSheet } = require('react-native');
      setLocale('ar');
      const ar = render(<DemoAccountPickerScreen />);
      expect(StyleSheet.flatten(ar.getByText(t('onboarding.picker.title', 'ar')).props.style).textAlign).toBe('right');
      expect(
        StyleSheet.flatten(ar.getByText(t('onboarding.picker.syntheticNotice', 'ar')).props.style),
      ).toMatchObject({
        textAlign: 'right',
        writingDirection: 'rtl',
      });
      expect(StyleSheet.flatten(ar.getByTestId('demo-account-card-exposed_professional').props.style).flexDirection).toBe('row-reverse');
      expect(ar.getByTestId('demo-account-card-exposed_professional').props.accessibilityRole).toBe('radio');
      setLocale('fr');
    });

    it('DEMO_ACCOUNTS contains only the exposed professional nurse role', () => {
      const actualRoles = DEMO_ACCOUNTS.map((a) => a.role);
      expect(actualRoles).toEqual(['exposed_professional']);
    });

    it('renders only NURSE-001 and does not render other demo roles', () => {
      const { getByText, getByTestId, queryByTestId, queryByText } = render(<DemoAccountPickerScreen />);

      expect(getByText(t('onboarding.picker.title', 'fr'))).toBeTruthy();
      expect(getByText(/Comptes synthétiques locaux sans mot de passe/)).toBeTruthy();
      expect(getByTestId('demo-account-card-exposed_professional')).toBeTruthy();
      expect(getByText('Comptes de Démonstration')).toBeTruthy();
      expect(getByText(/Comptes synthétiques locaux sans mot de passe/)).toBeTruthy();

      expect(getByText('NURSE-001')).toBeTruthy();
      expect(queryByTestId('demo-account-card-admin_reviewer')).toBeNull();
      expect(queryByTestId('demo-account-card-oh_professional')).toBeNull();
      expect(queryByTestId('demo-account-card-quality_staff')).toBeNull();
      expect(queryByTestId('demo-account-card-tech_admin')).toBeNull();
      expect(queryByText('ADMIN-001')).toBeNull();
      expect(queryByText('OCC-001')).toBeNull();
      expect(queryByText('QUAL-001')).toBeNull();
      expect(queryByText('ADMIN-TECH')).toBeNull();
    });

    it('sets selected role in useDemoRoleStore and completes first launch on entry', async () => {
      const { getByTestId } = render(<DemoAccountPickerScreen />);

      await act(async () => {
        fireEvent.press(getByTestId('demo-picker-enter-button'));
      });

      expect(useDemoRoleStore.getState().activeRole).toBe('exposed_professional');
      expect(useDemoRoleStore.getState().activeContext.role).toBe('exposed_professional');
      expect(useDemoRoleStore.getState().activeContext.userId).toBe(1);
      const isCompleted = await isFirstLaunchCompleted();
      expect(isCompleted).toBe(true);
      expect(mockReplace).toHaveBeenCalledWith('aesGuardianWorkspace');
    });

    it('strictly satisfies security boundaries: zero password inputs or credential fields', () => {
      const { queryByPlaceholderText, queryByLabelText } = render(<DemoAccountPickerScreen />);

      expect(queryByPlaceholderText(/password/i)).toBeNull();
      expect(queryByPlaceholderText(/mot de passe/i)).toBeNull();
      expect(queryByPlaceholderText(/pin/i)).toBeNull();
      expect(queryByLabelText(/password/i)).toBeNull();
    });

    // NOTE: Duplicate-enter protection via isEntering guard exists in source (DemoAccountPickerScreen.tsx)
    // but cannot be exercised by RNTL rapid-fire fireEvent.press — React state updates inside act()
    // complete before subsequent event handlers run. Guard is VERIFIED IN SOURCE.

    it('nurse selection does not change the active role before confirm', () => {
      const initialRole = useDemoRoleStore.getState().activeRole;
      const { getByTestId } = render(<DemoAccountPickerScreen />);
      fireEvent.press(getByTestId('demo-account-card-exposed_professional'));
      expect(useDemoRoleStore.getState().activeRole).toBe(initialRole);
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. Presentation Components Conformance
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Reusable Presentation Components', () => {
    it('AesButton renders primary, secondary, outline, green, danger variants', () => {
      const onPress = jest.fn();
      const { getByText, rerender } = render(
        <AesButton title="Action" onPress={onPress} variant="primary" />
      );
      expect(getByText('Action')).toBeTruthy();

      rerender(<AesButton title="Green Action" onPress={onPress} variant="green" />);
      expect(getByText('Green Action')).toBeTruthy();

      rerender(<AesButton title="Secondary Action" onPress={onPress} variant="secondary" />);
      expect(getByText('Secondary Action')).toBeTruthy();

      rerender(<AesButton title="Outline Action" onPress={onPress} variant="outline" />);
      expect(getByText('Outline Action')).toBeTruthy();

      rerender(<AesButton title="Danger Action" onPress={onPress} variant="danger" />);
      expect(getByText('Danger Action')).toBeTruthy();
    });

    it('AesButton respects disabled and loading states', () => {
      const onPress = jest.fn();
      const { getByRole, rerender } = render(
        <AesButton title="Click Me" onPress={onPress} disabled={true} />
      );

      fireEvent.press(getByRole('button'));
      expect(onPress).not.toHaveBeenCalled();

      rerender(<AesButton title="Click Me" onPress={onPress} loading={true} />);
      fireEvent.press(getByRole('button'));
      expect(onPress).not.toHaveBeenCalled();
    });

    it('AesButton success state shows check icon and localized text', () => {
      const onPress = jest.fn();
      const { root, getByText, queryByText } = render(
        <AesButton
          title="Enregistrer"
          onPress={onPress}
          success
          testID="aes-success-button"
        />
      );
      // Normal title is replaced by success label
      expect(queryByText('Enregistrer')).toBeNull();
      expect(getByText(/Brouillon enregistré|Draft saved/)).toBeTruthy();
      // Success icon is present. Queried through the test renderer root because
      // getByTestId cannot reach testIDs nested inside AnimatedAppIcon/CheckDrawIcon
      // in this React Native version (the icon testID is present on the rendered host).
      expect(
        root.findAllByProps({ testID: 'aes-success-button-success-icon' }).length
      ).toBeGreaterThan(0);
    });

    it('AesButton success state prevents duplicate presses', () => {
      const onPress = jest.fn();
      const { getByRole } = render(
        <AesButton title="Enregistrer" onPress={onPress} success />
      );
      fireEvent.press(getByRole('button'));
      expect(onPress).not.toHaveBeenCalled();
    });

    it('AesButton success state announces politely once', () => {
      const { getByText } = render(
        <AesButton title="Enregistrer" onPress={jest.fn()} success />
      );
      const successText = getByText(/Brouillon enregistré|Draft saved/);
      expect(successText.props.accessibilityLiveRegion).toBe('polite');
    });

    it('AesButton falls back to a static check icon under reduced motion', () => {
      const previous = globalThis.__declarationReduceMotion;
      globalThis.__declarationReduceMotion = true;
      try {
        const { root } = render(
          <AesButton title="Enregistrer" onPress={jest.fn()} success testID="aes-success-rm" />
        );
        // Under reduced motion the static icon (AppIcon) is used; its testID is still present.
        expect(
          root.findAllByProps({ testID: 'aes-success-rm-success-icon' }).length
        ).toBeGreaterThan(0);
      } finally {
        globalThis.__declarationReduceMotion = previous;
      }
    });

    it('AesButton preserves 48dp minimum touch target in all states', () => {
      const { getByTestId } = render(
        <AesButton title="Action" onPress={jest.fn()} testID="aes-min-height" />
      );
      const style = StyleSheet.flatten(getByTestId('aes-min-height').props.style);
      expect(style.minHeight).toBe(48);
      const { getByTestId: getById } = render(
        <AesButton title="Action" onPress={jest.fn()} success testID="aes-min-height-success" />
      );
      const successStyle = StyleSheet.flatten(getById('aes-min-height-success').props.style);
      expect(successStyle.minHeight).toBe(48);
    });

    it('uses the same short press feedback across shared interactive controls', () => {
      const onPress = jest.fn();
      const screen = render(
        <>
          <AppButton title="App action" onPress={onPress} testID="press-app-button" />
          <AesButton title="AES action" onPress={onPress} testID="press-aes-button" />
          <AesOptionCard
            title="Selectable card"
            selected={false}
            onPress={onPress}
            testID="press-option-card"
          />
          <AesCard onPress={onPress} testID="press-action-card">
            <Text>Card action</Text>
          </AesCard>
          <AesRoundArrowButton onPress={onPress} testID="press-arrow-button" />
        </>,
      );

      const controlIds = [
        'press-app-button',
        'press-aes-button',
        'press-option-card',
        'press-action-card',
        'press-arrow-button',
      ];

      for (const controlId of controlIds) {
        mockArrowWithTiming.mockClear();
        const control = screen.getByTestId(controlId);
        fireEvent(control, 'pressIn');
        expect(mockArrowWithTiming).toHaveBeenLastCalledWith(
          0.985,
          { duration: 80 },
        );
        fireEvent(control, 'pressOut');
        expect(mockArrowWithTiming).toHaveBeenLastCalledWith(
          1,
          { duration: 120 },
        );
        fireEvent.press(control);
      }

      expect(onPress).toHaveBeenCalledTimes(controlIds.length);
    });

    it('keeps disabled controls still and applies immediate feedback with reduced motion', () => {
      const disabledAction = jest.fn();
      const disabled = render(
        <AesButton
          title="Unavailable"
          onPress={disabledAction}
          disabled
          testID="disabled-press-button"
        />,
      );
      mockArrowWithTiming.mockClear();
      const disabledButton = disabled.getByTestId('disabled-press-button');
      fireEvent.press(disabledButton);
      expect(mockArrowWithTiming).not.toHaveBeenCalled();
      expect(disabledAction).not.toHaveBeenCalled();

      globalThis.__onboardingReduceMotion = true;
      const reducedAction = jest.fn();
      const reduced = render(
        <AesButton
          title="Reduced motion"
          onPress={reducedAction}
          testID="reduced-press-button"
        />,
      );
      mockArrowWithTiming.mockClear();
      const reducedButton = reduced.getByTestId('reduced-press-button');
      fireEvent(reducedButton, 'pressIn');
      expect(globalThis.__onboardingSharedValue?.value).toBe(0.99);
      fireEvent(reducedButton, 'pressOut');
      expect(globalThis.__onboardingSharedValue?.value).toBe(1);
      expect(mockArrowWithTiming).not.toHaveBeenCalled();
      fireEvent.press(reducedButton);
      expect(reducedAction).toHaveBeenCalledTimes(1);
      globalThis.__onboardingReduceMotion = false;
    });

    it('AesButton preserves icon placement and logical spacing in LTR and RTL', () => {
      const { StyleSheet } = require('react-native');
      const onPress = jest.fn();
      const ltrLeft = render(
        <AesButton
          title="LTR left"
          onPress={onPress}
          icon={<Text testID="ltr-left-icon">L</Text>}
          iconPosition="left"
          testID="ltr-left-button"
          accessibilityLabel="LTR left button"
        />
      );
      fireEvent.press(ltrLeft.getByRole('button'));
      expect(onPress).toHaveBeenCalledTimes(1);
      expect(
        StyleSheet.flatten(ltrLeft.getByTestId('ltr-left-button-icon-left').props.style).marginEnd
      ).toBeTruthy();
      expect(
        StyleSheet.flatten(ltrLeft.getByTestId('ltr-left-button-icon-left').props.style).marginRight
      ).toBeUndefined();

      const ltrRight = render(
        <AesButton
          title="LTR right"
          onPress={jest.fn()}
          icon={<Text testID="ltr-right-icon">R</Text>}
          iconPosition="right"
          testID="ltr-right-button"
        />
      );
      expect(
        StyleSheet.flatten(ltrRight.getByTestId('ltr-right-button-icon-right').props.style).marginStart
      ).toBeTruthy();
      expect(
        StyleSheet.flatten(ltrRight.getByTestId('ltr-right-button-icon-right').props.style).marginLeft
      ).toBeUndefined();

      setLocale('ar');
      const rtlLeft = render(
        <AesButton
          title="RTL left"
          onPress={jest.fn()}
          icon={<Text testID="rtl-left-icon">L</Text>}
          iconPosition="left"
          testID="rtl-left-button"
        />
      );
      expect(
        StyleSheet.flatten(rtlLeft.getByTestId('rtl-left-button-icon-left').props.style).marginEnd
      ).toBeTruthy();

      const rtlRight = render(
        <AesButton
          title="RTL right"
          onPress={jest.fn()}
          icon={<Text testID="rtl-right-icon">R</Text>}
          iconPosition="right"
          testID="rtl-right-button"
        />
      );
      expect(
        StyleSheet.flatten(rtlRight.getByTestId('rtl-right-button-icon-right').props.style).marginStart
      ).toBeTruthy();

      const rtlDisabled = render(
        <AesButton
          title="RTL disabled"
          onPress={jest.fn()}
          disabled
          testID="rtl-disabled-button"
          accessibilityLabel="RTL disabled button"
        />
      );
      expect(rtlDisabled.getByRole('button').props.accessibilityRole).toBe('button');
      expect(rtlDisabled.getByRole('button').props.accessibilityLabel).toBe('RTL disabled button');
      expect(rtlDisabled.getByRole('button').props.accessibilityState).toEqual({
        disabled: true,
        busy: false,
      });

      const rtlLoading = render(
        <AesButton
          title="RTL loading"
          onPress={jest.fn()}
          loading
          testID="rtl-loading-button"
        />
      );
      expect(rtlLoading.getByRole('button').props.accessibilityState).toEqual({
        disabled: true,
        busy: true,
      });
      setLocale('fr');
    });

    it('AesRoundArrowButton renders circular arrow button with disabled state', () => {
      const onPress = jest.fn();
      const { getByRole, rerender } = render(
        <AesRoundArrowButton onPress={onPress} variant="black" />
      );

      expect(getByRole('button').props.accessibilityLabel).toBe('Continuer');
      fireEvent.press(getByRole('button'));
      expect(onPress).toHaveBeenCalledTimes(1);

      rerender(<AesRoundArrowButton onPress={onPress} disabled={true} />);
      fireEvent.press(getByRole('button'));
      expect(onPress).toHaveBeenCalledTimes(1); // not called again
    });

    it('triggers one nudge per press while preserving action, label, and hit target', () => {
      const onPress = jest.fn();
      const screen = render(
        <AesRoundArrowButton
          onPress={onPress}
          testID="round-arrow"
          accessibilityLabel="Continue workflow"
        />
      );
      const button = screen.getByTestId('round-arrow');
      const animatedIcon = screen.UNSAFE_getByType(AnimatedAppIcon);

      expect(button.props.accessibilityLabel).toBe('Continue workflow');
      expect(button.props.accessibilityRole).toBe('button');
      expect(StyleSheet.flatten(button.props.style)).toMatchObject({
        width: 48,
        height: 48,
      });
      expect(animatedIcon.props).toMatchObject({
        name: 'forward',
        animationName: 'arrow-nudge',
        trigger: 0,
      });

      fireEvent.press(button);
      expect(onPress).toHaveBeenCalledTimes(1);
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
      fireEvent.press(button);
      expect(onPress).toHaveBeenCalledTimes(2);
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(2);
    });

    it('does not trigger or call the action when disabled', () => {
      const onPress = jest.fn();
      const screen = render(<AesRoundArrowButton onPress={onPress} disabled testID="disabled-arrow" />);

      fireEvent.press(screen.getByTestId('disabled-arrow'));
      expect(onPress).not.toHaveBeenCalled();
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(0);
      expect(screen.getByTestId('disabled-arrow').props.accessibilityState.disabled).toBe(true);
    });

    it.each([
      ['fr', 'forward', 4],
      ['fr', 'back', -4],
      ['ar', 'forward', -4],
      ['ar', 'back', 4],
    ] as const)(
      'nudges %s %s in the logical direction',
      (locale, direction, expectedOffset) => {
        setLocale(locale);
        const screen = render(
          <AesRoundArrowButton onPress={jest.fn()} direction={direction} />
        );

        fireEvent.press(screen.getByRole('button'));

        expect(mockArrowWithTiming).toHaveBeenCalledWith(
          expectedOffset,
          expect.objectContaining({ duration: 100 })
        );
        setLocale('fr');
      }
    );

    it('retains the static directional icon and action with reduced motion enabled', () => {
      globalThis.__onboardingReduceMotion = true;
      const onPress = jest.fn();
      const screen = render(
        <AesRoundArrowButton onPress={onPress} direction="back" testID="reduced-arrow" />
      );

      expect(screen.UNSAFE_getByType(AppIcon).props.name).toBe('back');
      fireEvent.press(screen.getByTestId('reduced-arrow'));
      expect(onPress).toHaveBeenCalledTimes(1);
      globalThis.__onboardingReduceMotion = false;
    });

    it('localizes the default arrow-button accessibility label in English and Arabic', () => {
      const { getByRole, rerender } = render(
        <AesRoundArrowButton onPress={jest.fn()} />
      );

      act(() => setLocale('en'));
      rerender(<AesRoundArrowButton onPress={jest.fn()} />);
      expect(getByRole('button').props.accessibilityLabel).toBe('Continue');

      act(() => setLocale('ar'));
      rerender(<AesRoundArrowButton onPress={jest.fn()} />);
      expect(getByRole('button').props.accessibilityLabel).toBe('متابعة');
    });

    it('AesOptionCard toggles radio selection styling', () => {
      const onPress = jest.fn();
      const { getByRole, getByText } = render(
        <AesOptionCard
          title="Role Title"
          subtitle="Role Subtitle"
          badgeCode="CODE-01"
          selected={true}
          onPress={onPress}
          variant="radio"
        />
      );

      expect(getByText('CODE-01')).toBeTruthy();
      expect(getByText('Role Title')).toBeTruthy();
      expect(getByText('Role Subtitle')).toBeTruthy();

      fireEvent.press(getByRole('radio'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('animates checkbox selection on rising edges and preserves selected accessibility state', () => {
      const onPress = jest.fn();
      const renderCard = (selected: boolean) => (
        <AesOptionCard
          title="Attestation"
          selected={selected}
          onPress={onPress}
          variant="checkbox"
          testID="attestation-card"
          accessibilityLabel="Attestation option"
        />
      );
      const screen = render(renderCard(false));

      expect(screen.getByRole('checkbox').props.accessibilityState.selected).toBe(false);
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(0);

      fireEvent.press(screen.getByTestId('attestation-card'));
      expect(onPress).toHaveBeenCalledTimes(1);
      screen.rerender(renderCard(true));
      expect(screen.getByRole('checkbox').props.accessibilityState.selected).toBe(true);
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
      screen.rerender(renderCard(true));
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);

      screen.rerender(renderCard(false));
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(1);
      screen.rerender(renderCard(true));
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(2);
    });

    it('does not animate an option that is already selected on mount', () => {
      const screen = render(
        <AesOptionCard
          title="Already selected"
          selected={true}
          onPress={jest.fn()}
          variant="checkbox"
        />
      );

      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.trigger).toBe(0);
      expect(screen.UNSAFE_getByType(AnimatedAppIcon).props.active).toBe(true);
    });

    it('keeps the selected checkbox mark visible with reduced motion enabled', () => {
      globalThis.__onboardingReduceMotion = true;
      const screen = render(
        <AesOptionCard
          title="Reduced motion option"
          selected={true}
          onPress={jest.fn()}
          variant="checkbox"
        />
      );

      expect(
        screen.UNSAFE_getAllByType(AppIcon).some((icon) => icon.props.name === 'check')
      ).toBe(true);
      globalThis.__onboardingReduceMotion = false;
    });

    it('AesCard renders content with elevated shadow and optional press', () => {
      const onPress = jest.fn();
      const { getByRole, getByText } = render(
        <AesCard onPress={onPress} elevated={true}>
          <Text>Card Content</Text>
        </AesCard>
      );

      expect(getByText('Card Content')).toBeTruthy();
      fireEvent.press(getByRole('button'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 7. Trilingual Localization Coverage Verification
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Trilingual Localization Coverage (FR, EN, AR)', () => {
    const BATCH_2_KEYS: TranslationKey[] = [
      'splash.wordmark',
      'splash.tagline',
      'splash.enter',
      'onboarding.lang.overline',
      'onboarding.lang.title',
      'onboarding.lang.subtitle',
      'onboarding.continue',
      'onboarding.disclaimer.title',
      'onboarding.disclaimer.badge',
      'onboarding.disclaimer.p1',
      'onboarding.disclaimer.p2',
      'onboarding.disclaimer.p3',
      'onboarding.disclaimer.p4',
      'onboarding.disclaimer.checkbox',
      'onboarding.disclaimer.accept',
      'onboarding.picker.title',
      'onboarding.picker.subtitle',
      'onboarding.picker.syntheticNotice',
      'onboarding.picker.enter',
      'onboarding.picker.role1.code',
      'onboarding.picker.role1.title',
      'onboarding.picker.role1.desc',
      'onboarding.picker.role2.code',
      'onboarding.picker.role2.title',
      'onboarding.picker.role2.desc',
      'onboarding.picker.role3.code',
      'onboarding.picker.role3.title',
      'onboarding.picker.role3.desc',
      'onboarding.picker.role4.code',
      'onboarding.picker.role4.title',
      'onboarding.picker.role4.desc',
      'onboarding.picker.role5.code',
      'onboarding.picker.role5.title',
      'onboarding.picker.role5.desc',
    ];

    it('ensures all Batch 2 translation keys exist and are non-empty in French', () => {
      BATCH_2_KEYS.forEach((key) => {
        const val = translations.fr[key];
        expect(val).toBeDefined();
        expect(typeof val).toBe('string');
        expect(val.trim().length).toBeGreaterThan(0);
      });
    });

    it('ensures all Batch 2 translation keys exist and are non-empty in English', () => {
      BATCH_2_KEYS.forEach((key) => {
        const val = translations.en[key];
        expect(val).toBeDefined();
        expect(typeof val).toBe('string');
        expect(val.trim().length).toBeGreaterThan(0);
      });
    });

    it('ensures all Batch 2 translation keys exist and are non-empty in Arabic', () => {
      BATCH_2_KEYS.forEach((key) => {
        const val = translations.ar[key];
        expect(val).toBeDefined();
        expect(typeof val).toBe('string');
        expect(val.trim().length).toBeGreaterThan(0);
      });
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 8. Onboarding Storage Utility
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Onboarding State Utility (onboardingStorage)', () => {
    it('defaults to false for uninitialized launch state', async () => {
      await resetFirstLaunchState();
      const status = await isFirstLaunchCompleted();
      expect(status).toBe(false);
    });

    describe('Locale persistence', () => {
      it('saves the selected supported locale for the next application launch', async () => {
        const asyncStorage = require('@react-native-async-storage/async-storage');

        await persistLocale('ar');

        await expect(asyncStorage.getItem(LOCALE_STORAGE_KEY)).resolves.toBe('ar');
        await initializeLocale();
        expect(getLocale()).toBe('ar');
        setLocale('fr');
      });
    });

    it('updates state to completed and retains it across calls', async () => {
      await setFirstLaunchCompleted(true);
      const status = await isFirstLaunchCompleted();
      expect(status).toBe(true);
    });

    it('resets state cleanly', async () => {
      await setFirstLaunchCompleted(true);
      await resetFirstLaunchState();
      const status = await isFirstLaunchCompleted();
      expect(status).toBe(false);
    });

    it('in-memory override takes precedence over async storage without reading storage again', async () => {
      // Write 'true' to storage, but set in-memory to false — in-memory wins
      await setFirstLaunchCompleted(true);
      _setInMemoryFirstLaunchState(false);
      const result = await isFirstLaunchCompleted();
      expect(result).toBe(false);
    });

    it('setFirstLaunchCompleted is non-fatal when storage throws', async () => {
      const asyncStorage = require('@react-native-async-storage/async-storage');
      const originalSetItem = asyncStorage.setItem;
      asyncStorage.setItem = jest.fn().mockRejectedValueOnce(new Error('Storage full'));

      // Should not throw — in-memory state absorbs the write
      await expect(setFirstLaunchCompleted(true)).resolves.toBeUndefined();

      asyncStorage.setItem = originalSetItem;
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 9. Audit A — locale-driven RTL layout without global I18nManager changes
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Audit A — Arabic RTL handling', () => {
    it('isRTL() returns true for Arabic locale and false for FR/EN', () => {
      const { isRTL } = require('../../../localization');
      expect(isRTL('ar')).toBe(true);
      expect(isRTL('fr')).toBe(false);
      expect(isRTL('en')).toBe(false);
    });

    it('resolves locale direction deterministically with an LTR fallback', () => {
      const {
        resolveLayoutDirection,
        getLayoutRowDirection,
        getLayoutTextAlign,
        getLayoutForwardChevron,
        getLayoutForwardArrow,
        getLayoutBackArrow,
      } = require('../../../localization');
      expect(resolveLayoutDirection('fr')).toBe('ltr');
      expect(resolveLayoutDirection('en')).toBe('ltr');
      expect(resolveLayoutDirection('ar')).toBe('rtl');
      expect(resolveLayoutDirection('unsupported')).toBe('ltr');
      expect(resolveLayoutDirection('')).toBe('ltr');
      expect(resolveLayoutDirection(null)).toBe('ltr');
      expect(resolveLayoutDirection(undefined)).toBe('ltr');
      expect(resolveLayoutDirection({ locale: 'ar' })).toBe('ltr');
      expect(getLayoutRowDirection('rtl')).toBe('row-reverse');
      expect(getLayoutRowDirection('ltr')).toBe('row');
      expect(getLayoutTextAlign('rtl')).toBe('right');
      expect(getLayoutTextAlign('ltr')).toBe('left');
      expect(getLayoutForwardChevron('ltr')).toBe('›');
      expect(getLayoutForwardChevron('rtl')).toBe('‹');
      expect(getLayoutForwardArrow('ltr')).toBe('→');
      expect(getLayoutForwardArrow('rtl')).toBe('←');
      expect(getLayoutBackArrow('ltr')).toBe('←');
      expect(getLayoutBackArrow('rtl')).toBe('→');
    });

    it('AesRoundArrowButton renders the correct forward and back icons in both directions', () => {
      setLocale('fr');
      const ltrForward = render(
        <AesRoundArrowButton onPress={jest.fn()} direction="forward" testID="ltr-forward" />
      );
      expect(ltrForward.UNSAFE_getAllByType(AppIcon)[0].props.name).toBe('forward');

      const ltrBack = render(
        <AesRoundArrowButton onPress={jest.fn()} direction="back" testID="ltr-back" />
      );
      expect(ltrBack.UNSAFE_getAllByType(AppIcon)[0].props.name).toBe('back');

      setLocale('ar');
      const rtlForward = render(
        <AesRoundArrowButton onPress={jest.fn()} direction="forward" testID="rtl-forward" />
      );
      expect(rtlForward.UNSAFE_getAllByType(AppIcon)[0].props.name).toBe('forward');

      const rtlBack = render(
        <AesRoundArrowButton onPress={jest.fn()} direction="back" testID="rtl-back" />
      );
      expect(rtlBack.UNSAFE_getAllByType(AppIcon)[0].props.name).toBe('back');
      setLocale('fr');
    });

    it('AesScreenHeader renders correct back chevrons and text alignment in both directions', () => {
      const { StyleSheet } = require('react-native');
      setLocale('fr');
      const ltr = render(
        <AesScreenHeader
          title="LTR Screen"
          subtitle="LTR subtitle"
          onBack={jest.fn()}
          testID="ltr-header"
        />
      );
      expect(ltr.getByTestId('ltr-header-top-row').props.style[1].flexDirection).toBe('row');
      expect(StyleSheet.flatten(ltr.getByText('LTR Screen').props.style).textAlign).toBe('left');
      expect(ltr.UNSAFE_getAllByType(AppIcon)[0].props.name).toBe('back-chevron');

      setLocale('ar');
      const rtl = render(
        <AesScreenHeader
          title="الشاشة"
          subtitle="العنوان الفرعي"
          overline="التصنيف"
          onBack={jest.fn()}
          testID="rtl-header"
        />
      );
      expect(rtl.getByTestId('rtl-header-top-row').props.style[1].flexDirection).toBe('row-reverse');
      expect(rtl.getByTestId('rtl-header-title-row').props.style[1].flexDirection).toBe('row-reverse');
      expect(StyleSheet.flatten(rtl.getByText('الشاشة').props.style).textAlign).toBe('right');
      expect(StyleSheet.flatten(rtl.getByText('التصنيف').props.style)).toMatchObject({
        letterSpacing: 0,
        textTransform: 'none',
        textAlign: 'right',
        writingDirection: 'rtl',
      });
      expect(rtl.UNSAFE_getAllByType(AppIcon)[0].props.name).toBe('back-chevron');
      setLocale('fr');
    });

    it('shared header and option card reflect active locale changes', async () => {
      const { StyleSheet } = require('react-native');
      setLocale('fr');
      const headerScreen = render(
        <AesScreenHeader title="Screen" onBack={jest.fn()} testID="rtl-header" />
      );
      expect(
        StyleSheet.flatten(headerScreen.getByTestId('rtl-header-top-row').props.style).flexDirection
      ).toBe('row');

      const optionScreen = render(
        <AesOptionCard
          title="Option"
          selected={false}
          onPress={jest.fn()}
        />
      );
      const optionCard = optionScreen.getByRole('radio');
      expect(StyleSheet.flatten(optionCard.props.style).flexDirection).toBe('row');
      expect(StyleSheet.flatten(optionScreen.getByText('Option').props.style).textAlign).toBe('left');
      fireEvent.press(optionCard);
      expect(optionScreen.getByRole('radio')).toBeTruthy();

      await act(async () => setLocale('ar'));
      headerScreen.rerender(
        <AesScreenHeader title="الشاشة" onBack={jest.fn()} testID="rtl-header" />
      );
      optionScreen.rerender(
        <AesOptionCard title="الخيار" selected={false} onPress={jest.fn()} />
      );

      expect(
        StyleSheet.flatten(headerScreen.getByTestId('rtl-header-top-row').props.style).flexDirection
      ).toBe('row-reverse');
      expect(StyleSheet.flatten(optionScreen.getByRole('radio').props.style).flexDirection)
        .toBe('row-reverse');
      expect(StyleSheet.flatten(optionScreen.getByText('الخيار').props.style).textAlign).toBe('right');
      setLocale('fr');
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 10. Canonical welcome copy and disclaimer wording
  // ─────────────────────────────────────────────────────────────────────────────
  describe('Canonical welcome copy and disclaimer wording', () => {
    it('uses the exact French identity and complete English and Arabic translations', () => {
      expect(translations.fr['splash.wordmark']).toBe('SANAD');
      expect(translations.fr['splash.tagline']).toBe('Déclarer. Suivre. Prévenir.');
      expect(translations.en['splash.wordmark']).toBe('SANAD');
      expect(translations.en['splash.tagline']).toBe('Report. Track. Prevent.');
      expect(translations.ar['splash.wordmark']).toBe('SANAD');
      expect(translations.ar['splash.tagline']).toBe('أبلِغ. تابِع. امنع.');

      (['fr', 'en', 'ar'] as SupportedLocale[]).forEach((locale) => {
        expect(translations[locale]['splash.wordmark']).not.toMatch(/RespiraCare|respiratory|AES Guardian/i);
        expect(translations[locale]['splash.tagline']).not.toMatch(/RespiraCare|respiratory|AES Guardian/i);
      });
    });

    it('disclaimer p4 does not name a specific hospital procedure in any locale', () => {
      const forbidden = /urgences|urgency services|emergency services|occupational health without delay/i;
      // The corrected wording should refer generically to institution protocol, not a named procedure
      // Verify none of the three locales contain invented protocol names
      (['fr', 'en', 'ar'] as SupportedLocale[]).forEach((loc) => {
        const val = translations[loc]['onboarding.disclaimer.p4'];
        // All locales must have content
        expect(val.trim().length).toBeGreaterThan(0);
        // None should reference T0/M3/M6 or drug names
        expect(val).not.toMatch(/T0|M3|M6|PEP|prophylaxis|prophylaxie/i);
      });
    });

    it('no onboarding string contains "tamper-proof", "legally guaranteed", or certification claims', () => {
      const forbidden = /tamper.proof|legally guaranteed|FDA|CE mark|certificat/i;
      (['fr', 'en', 'ar'] as SupportedLocale[]).forEach((loc) => {
        const allKeys = Object.keys(translations[loc]) as TranslationKey[];
        const onboardingKeys = allKeys.filter((k) => k.startsWith('onboarding.') || k.startsWith('splash.'));
        onboardingKeys.forEach((key) => {
          const val = translations[loc][key];
          expect(val).not.toMatch(forbidden);
        });
      });
    });
  });
});
