import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { HelpGlossaryScreen } from '../screens/HelpGlossaryScreen';
import { AesGuardianProfileScreen } from '../screens/AesGuardianProfileScreen';
import { useDemoRoleStore } from '../../../core';
import {
  getLocale,
  setLocale,
  t,
  translations,
  SUPPORTED_LOCALES,
} from '../../../localization';
import { ThemeProvider } from '../../../theme/ThemeContext';

let mockRouteParams: { initialSection?: 'help' | 'glossary' } = {};
const mockNavigate = jest.fn();
const mockGoBack = jest.fn();

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: { View, createAnimatedComponent: (component: React.ComponentType) => component },
    Easing: { cubic: 'cubic', quad: 'quad', out: (easing: unknown) => easing },
    useAnimatedStyle: (factory: () => object) => factory(),
    useAnimatedProps: (factory: () => object) => factory(),
    useReducedMotion: () => false,
    useSharedValue: (value: number) => {
      const state = ReactRuntime.useRef({ value });
      return state.current;
    },
    withDelay: (_delay: number, value: unknown) => value,
    withSequence: (...values: unknown[]) => values[values.length - 1],
    withSpring: (value: number) => value,
    withTiming: (value: unknown) => value,
  };
});

jest.mock('react-native-svg', () => {
  const { View } = require('react-native');
  return { Path: View, Svg: View };
});

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({ navigate: mockNavigate, goBack: mockGoBack }),
    useRoute: () => ({ params: mockRouteParams }),
  };
});

function renderScreen(screen: React.ReactNode) {
  return render(<ThemeProvider>{screen}</ThemeProvider>);
}

describe('Phase 1 nurse education and profile', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockRouteParams = {};
    setLocale('fr');
    useDemoRoleStore.getState().setRole('exposed_professional');
  });

  it('provides complete French, English, and Arabic strings for new nurse navigation', () => {
    const keys = [
      'navigation.tab.education',
      'navigation.tab.report',
      'navigation.tab.care',
      'nurse.home.urgentTitle',
      'nurse.home.urgentDescription',
      'nurse.clinician.queueDescription',
      'nurse.urgent.reviewPending',
      'profile.nurse.title',
      'profile.nurse.clinicianMode',
    ] as const;
    for (const locale of SUPPORTED_LOCALES) {
      for (const key of keys) {
        expect(translations[locale][key].trim()).not.toBe('');
      }
    }
  });

  it('limits the nurse glossary to exposure terms and retains localized search', () => {
    mockRouteParams = { initialSection: 'glossary' };
    const screen = renderScreen(<HelpGlossaryScreen />);
    expect(screen.getByTestId('tab-glossary')).toBeTruthy();
    expect(screen.getByTestId('chip-exposure')).toBeTruthy();
    expect(screen.queryByTestId('chip-admin')).toBeNull();
    expect(screen.queryByTestId('chip-quality')).toBeNull();
    expect(screen.getByTestId('glossary-search-box')).toBeTruthy();
    expect(screen.queryByTestId('glossary-t6')).toBeNull();
  });

  it('does not present legacy HR workflows as nurse education content', () => {
    const screen = renderScreen(<HelpGlossaryScreen />);
    expect(screen.getByText(t('nurse.education.reviewNotice', 'fr'))).toBeTruthy();
    expect(screen.queryByText(/revue administrative/i)).toBeNull();
    expect(screen.queryByText(/Responsable Qualité/i)).toBeNull();
  });

  it('keeps profile role controls limited to explicit clinician mode and hides reset tools', () => {
    const screen = renderScreen(<AesGuardianProfileScreen />);
    expect(screen.getByTestId('nurse-profile-screen')).toBeTruthy();
    expect(screen.getByTestId('nurse-profile-clinician-mode')).toBeTruthy();
    expect(screen.queryByTestId('workspace-role-selector')).toBeNull();
    expect(screen.queryByText(/Réinitialiser les données de démonstration/i)).toBeNull();
    fireEvent.press(screen.getByTestId('nurse-profile-clinician-mode'));
    expect(useDemoRoleStore.getState().activeContext.role).toBe('oh_professional');
  });

  it('provides 48 dp language controls and applies Arabic RTL localization', async () => {
    const screen = renderScreen(<AesGuardianProfileScreen />);
    const frenchButton = screen.getByTestId('nurse-profile-language-fr');
    expect(StyleSheet.flatten(frenchButton.props.style).minHeight).toBe(48);
    fireEvent.press(screen.getByTestId('nurse-profile-language-ar'));
    await waitFor(() => expect(getLocale()).toBe('ar'));
    expect(screen.getByText(t('profile.nurse.title', 'ar'))).toBeTruthy();
    expect(StyleSheet.flatten(screen.getByTestId('nurse-profile-language-ar').props.style).minHeight).toBe(48);
  });

  it('renders the glossary shell in English and Arabic without administrative categories', () => {
    for (const locale of ['en', 'ar'] as const) {
      setLocale(locale);
      mockRouteParams = { initialSection: 'glossary' };
      const screen = renderScreen(<HelpGlossaryScreen />);
      expect(screen.getByText(t('helpGlossary.tabGlossary', locale))).toBeTruthy();
      expect(screen.queryByTestId('chip-admin')).toBeNull();
      screen.unmount();
    }
  });
});
