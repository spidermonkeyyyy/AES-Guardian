import React from 'react';
import { act, render, waitFor } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../../theme/ThemeContext';
import {
  useAcademyAccessStore,
  useDemoRoleStore,
} from '../../core';
import AppNavigator, { appNavigationRef, getStackTransitionOptions } from '../AppNavigator';

declare global {
  var __sanadNavigationReduceMotion: boolean | undefined;
}

jest.mock('../../features/aes-guardian', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  const screen = (testID: string) => () => ReactRuntime.createElement(View, { testID });
  return {
    AccessScreen: screen('screen-access'),
    AesGuardianProfileScreen: screen('screen-profile'),
    DeclarationDetailsScreen: screen('screen-declaration-details'),
    DeclarationFormScreen: screen('screen-declaration-form'),
    DeclarationListScreen: screen('screen-declarations'),
    LanguageSelectionScreen: screen('screen-language'),
    NotificationCentreScreen: screen('screen-notifications'),
    NurseIncidentCaptureScreen: screen('screen-incident-capture'),
    NurseIncidentDetailScreen: screen('nurse-incident-detail'),
    NurseCareHubScreen: screen('nurse-care-hub'),
    OhCoordinationDetailScreen: screen('screen-oh-detail'),
    OhCoordinationQueueScreen: screen('screen-oh-queue'),
    OhFollowUpEventScreen: screen('screen-oh-followup'),
    PersonalCareScreen: screen('screen-personal-care'),
    ClinicianCarePlanQueueScreen: screen('screen-clinician-queue'),
    ClinicianCarePlanDetailScreen: screen('screen-clinician-detail'),
    PrototypeDisclaimerScreen: screen('screen-disclaimer'),
    SplashScreen: screen('screen-splash'),
    SubmissionConfirmationScreen: screen('screen-submission'),
    UrgentFirstAidScreen: screen('screen-urgent-first-aid'),
    AcademyLandingScreen: screen('screen-academy'),
    AcademyModuleScreen: screen('screen-academy-module'),
    AcademyLessonReaderScreen: screen('screen-academy-lesson'),
    AcademyGlossaryScreen: screen('screen-academy-glossary'),
    AcademyFavoritesScreen: screen('screen-academy-favorites'),
    AcademyLandingWithFavoritesScreen: screen('screen-academy'),
    AcademyLessonWithFavoriteScreen: screen('screen-academy-lesson'),
    AcademyGlossaryWithFavoriteScreen: screen('screen-academy-glossary'),
    AcademyProgressScreen: screen('screen-academy-progress'),
    AcademySearchScreen: screen('screen-academy-search'),
    AcademyReferencesScreen: screen('screen-academy-references'),
    DemoAccountPickerScreen: screen('screen-demo-picker'),
  };
});

jest.mock('../../features/academy/screens/AcademyRevisionScreen', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  return { AcademyRevisionScreen: () => ReactRuntime.createElement(View, { testID: 'screen-academy-revision' }) };
});

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: { View, createAnimatedComponent: (component: React.ComponentType) => component },
    useReducedMotion: () => Boolean(globalThis.__sanadNavigationReduceMotion),
  };
});

function renderNavigator() {
  return render(
    <SafeAreaProvider
      initialMetrics={{ frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 24, left: 0, right: 0, bottom: 34 } }}
    >
      <ThemeProvider>
        <AppNavigator databaseReady databaseError={null} />
      </ThemeProvider>
    </SafeAreaProvider>,
  );
}

describe('AppNavigator guest navigation boundary', () => {
  beforeEach(() => {
    globalThis.__sanadNavigationReduceMotion = false;
    useAcademyAccessStore.getState().exitGuest();
    useDemoRoleStore.getState().clearRoleSelection();
  });

  it('uses native stack defaults normally and disables stack motion for reduced motion', () => {
    expect(getStackTransitionOptions(false)).toEqual({ animation: 'default' });
    expect(getStackTransitionOptions(true)).toEqual({ animation: 'none' });

    globalThis.__sanadNavigationReduceMotion = true;
    const screen = renderNavigator();
    expect(screen.getByTestId('screen-splash')).toBeTruthy();
  });

  it('renders the public entry without implicit demo-role selection', async () => {
    const screen = renderNavigator();
    await waitFor(() => expect(appNavigationRef.isReady()).toBe(true));
    expect(useDemoRoleStore.getState().demoRoleSelected).toBe(false);
    expect(screen.queryByTestId('screen-academy')).toBeNull();
  });

  it('clears clinical back-stack state when guest mode begins', async () => {
    useDemoRoleStore.getState().setRole('exposed_professional');
    const screen = renderNavigator();
    await waitFor(() => expect(appNavigationRef.isReady()).toBe(true));

    act(() => appNavigationRef.navigate('personalCare'));
    act(() => useAcademyAccessStore.getState().enterGuest());

    await waitFor(() => expect(screen.getByTestId('screen-academy')).toBeTruthy());
  });

  it.each([
    'urgentFirstAid',
    'personalCare',
    'incidentCapture',
    'clinicianCarePlanDetail',
    'ohCoordinationDetail',
  ] as const)('blocks direct guest navigation to %s', async (routeName) => {
    const screen = renderNavigator();
    await waitFor(() => expect(appNavigationRef.isReady()).toBe(true));
    act(() => useAcademyAccessStore.getState().enterGuest());
    await waitFor(() => expect(screen.getByTestId('screen-academy')).toBeTruthy());

    act(() => appNavigationRef.navigate(routeName as never));

    await waitFor(() => expect(screen.getByTestId('screen-academy')).toBeTruthy());
  });

  it.each([
    'urgentFirstAid',
    'personalCare',
    'incidentCapture',
  ] as const)('blocks direct %s navigation for authenticated non-nurse roles', async (routeName) => {
    useDemoRoleStore.getState().setRole('quality_staff');
    const screen = renderNavigator();
    await waitFor(() => expect(appNavigationRef.isReady()).toBe(true));

    act(() => appNavigationRef.navigate(routeName));

    await waitFor(() => expect(screen.getByTestId('restricted-role-route')).toBeTruthy());
  });

  it('allows guests to navigate through Academy detail and lesson routes', async () => {
    const screen = renderNavigator();
    await waitFor(() => expect(appNavigationRef.isReady()).toBe(true));
    act(() => useAcademyAccessStore.getState().enterGuest());
    await waitFor(() => expect(screen.getByTestId('screen-academy')).toBeTruthy());

    act(() => appNavigationRef.navigate('academyModule', { moduleId: 'published-module' }));
    await waitFor(() => expect(screen.getByTestId('screen-academy-module')).toBeTruthy());

    act(() => appNavigationRef.navigate('academyLesson', {
      moduleId: 'published-module',
      lessonId: 'published-lesson',
    }));
    await waitFor(() => expect(screen.getByTestId('screen-academy-lesson')).toBeTruthy());
  });

  it.each([
    ['academyGlossary', 'screen-academy-glossary'],
    ['academyFavorites', 'screen-academy-favorites'],
    ['academyProgress', 'screen-academy-progress'],
    ['academySearch', 'screen-academy-search'],
    ['academyReferences', 'screen-academy-references'],
    ['academyRevision', 'screen-academy-revision'],
  ] as const)('allows guests to open the public %s route', async (routeName, testID) => {
    const screen = renderNavigator();
    await waitFor(() => expect(appNavigationRef.isReady()).toBe(true));
    act(() => useAcademyAccessStore.getState().enterGuest());
    await waitFor(() => expect(screen.getByTestId('screen-academy')).toBeTruthy());

    act(() => appNavigationRef.navigate(routeName));

    await waitFor(() => expect(screen.getByTestId(testID)).toBeTruthy());
  });

  it('keeps guest state separate from the demo-role store', () => {
    useDemoRoleStore.getState().setRole('oh_professional');
    useAcademyAccessStore.getState().enterGuest();
    expect(useAcademyAccessStore.getState().isGuest).toBe(true);
    expect(useDemoRoleStore.getState().activeRole).toBe('oh_professional');
  });

  it('guest-to-demo and demo-to-guest transitions use explicit selection', () => {
    useAcademyAccessStore.getState().enterGuest();
    useDemoRoleStore.getState().clearRoleSelection();
    expect(useDemoRoleStore.getState().demoRoleSelected).toBe(false);

    useAcademyAccessStore.getState().exitGuest();
    useDemoRoleStore.getState().setRole('exposed_professional');
    expect(useDemoRoleStore.getState().demoRoleSelected).toBe(true);

    useAcademyAccessStore.getState().enterGuest();
    useDemoRoleStore.getState().clearRoleSelection();
    expect(useDemoRoleStore.getState().demoRoleSelected).toBe(false);
  });

  it('hides duplicate native stack headers for declarationDetails and nurseIncidentDetail routes', async () => {
    useDemoRoleStore.getState().setRole('exposed_professional');
    const screen = renderNavigator();
    await waitFor(() => expect(appNavigationRef.isReady()).toBe(true));

    act(() => appNavigationRef.navigate('declarationDetails', { declarationId: 1 }));
    await waitFor(() => expect(screen.getByTestId('screen-declaration-details')).toBeTruthy());
    expect(appNavigationRef.getCurrentOptions()).toEqual(
      expect.objectContaining({ headerShown: false }),
    );

    act(() => appNavigationRef.navigate('nurseIncidentDetail', { incidentId: 1 }));
    await waitFor(() => expect(screen.getByTestId('nurse-incident-detail')).toBeTruthy());
    expect(appNavigationRef.getCurrentOptions()).toEqual(
      expect.objectContaining({ headerShown: false }),
    );
  });
});
