import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../../theme/ThemeContext';
import {
  SYNTHETIC_ADMIN_REVIEWER_CONTEXT,
  SYNTHETIC_DEMO_CONTEXT,
  SYNTHETIC_OH_PROFESSIONAL_CONTEXT,
  SYNTHETIC_QUALITY_STAFF_CONTEXT,
  SYNTHETIC_TECH_ADMIN_CONTEXT,
  useAcademyAccessStore,
  useDemoRoleStore,
} from '../../core';
import { setLocale, t } from '../../localization';
import {
  AesGuardianTabNavigator,
  getPrimaryDestinations,
} from '../AesGuardianTabNavigator';

jest.mock('../../features/aes-guardian', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  const screen = (testID: string) => () => ReactRuntime.createElement(View, { testID });
  return {
    AesGuardianProfileScreen: screen('screen-profile'),
    ClinicianModeHomeScreen: screen('screen-clinician-mode'),
    PersonalCareScreen: ({ includeBottomSafeArea }: { includeBottomSafeArea?: boolean }) =>
      ReactRuntime.createElement(View, { testID: 'screen-care', bottomSafeArea: includeBottomSafeArea }),
    NurseCareHubScreen: screen('screen-care'),
    NurseEducationHomeScreen: screen('screen-education'),
    NurseHomeScreen: screen('screen-home'),
    NurseReportScreen: screen('screen-report'),
    AcademyLandingScreen: screen('screen-academy'),
  };
});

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

function renderTabs() {
  return render(
    <SafeAreaProvider initialMetrics={{ frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, right: 0, bottom: 0, left: 0 } }}>
      <ThemeProvider>
        <NavigationContainer>
          <AesGuardianTabNavigator />
        </NavigationContainer>
      </ThemeProvider>
    </SafeAreaProvider>,
  );
}

describe('AesGuardianTabNavigator nurse-first architecture', () => {
  beforeEach(() => {
    setLocale('fr');
    useAcademyAccessStore.getState().exitGuest();
    useDemoRoleStore.getState().setRole('exposed_professional');
  });

  it('exposes exactly the five approved nurse tabs in their required order', () => {
    expect(getPrimaryDestinations(SYNTHETIC_DEMO_CONTEXT).map(({ key }) => key))
      .toEqual(['home', 'education', 'report', 'care', 'profile']);
    expect(getPrimaryDestinations(SYNTHETIC_DEMO_CONTEXT).map(({ labelKey }) => t(labelKey, 'fr')))
      .toEqual(['Accueil', 'Éducation', 'Signaler un AES', 'Ma prise en charge', 'Profil']);
  });

  it.each([
    SYNTHETIC_ADMIN_REVIEWER_CONTEXT,
    SYNTHETIC_QUALITY_STAFF_CONTEXT,
    SYNTHETIC_TECH_ADMIN_CONTEXT,
  ])('does not expose operational tabs for excluded roles (%s)', (context) => {
    expect(getPrimaryDestinations(context)).toEqual([]);
  });

  it('keeps occupational-health navigation isolated from the nurse tab set', () => {
    expect(getPrimaryDestinations(SYNTHETIC_OH_PROFESSIONAL_CONTEXT)).toEqual([]);
    act(() => useDemoRoleStore.getState().setRole('oh_professional'));
    const screen = renderTabs();
    expect(screen.getByTestId('screen-clinician-mode')).toBeTruthy();
    expect(screen.queryByTestId('liquid-glass-navigation')).toBeNull();
  });

  it('renders all five actual tab destinations and localized names', () => {
    const screen = renderTabs();
    expect(screen.getByTestId('screen-home')).toBeTruthy();
    for (const key of ['education', 'report', 'care', 'profile']) {
      fireEvent.press(screen.getByTestId(`liquid-nav-item-${key}`));
      expect(screen.getByTestId(`screen-${key}`)).toBeTruthy();
    }
    fireEvent.press(screen.getByTestId('liquid-nav-item-care'));
    expect(screen.getByTestId('screen-care').props.bottomSafeArea).toBe(false);

    setLocale('ar');
    expect(t('navigation.tab.education', 'ar')).toBe('التثقيف');
    expect(t('navigation.tab.report', 'ar')).toBe('الإبلاغ عن تعرض');
    expect(t('navigation.tab.care', 'ar')).toBe('رعايتي');
  });

  it('renders the Academy without assigning a clinical role in guest mode', () => {
    act(() => useAcademyAccessStore.getState().enterGuest());
    const screen = renderTabs();
    expect(screen.getByTestId('screen-academy')).toBeTruthy();
    expect(screen.queryByTestId('liquid-glass-navigation')).toBeNull();
  });
});
