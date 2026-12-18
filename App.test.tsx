import React from 'react';
import { act, render, waitFor } from '@testing-library/react-native';
import * as ReactNative from 'react-native';
import { StatusBar } from 'react-native';
import App from './App';
import { initializeDatabase } from './src/core';
import { appNavigationRef } from './src/navigation/AppNavigator';

jest.mock('react-native-safe-area-context', () => {
  const ReactRuntime = require('react');
  const ReactNative = require('react-native');
  const insets = { top: 24, left: 0, right: 0, bottom: 34 };
  const SafeAreaInsetsContext = ReactRuntime.createContext(insets);
  return {
    SafeAreaView: ReactNative.View,
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) =>
      ReactRuntime.createElement(
        SafeAreaInsetsContext.Provider,
        { value: insets },
        ReactRuntime.createElement(ReactNative.View, null, children),
      ),
    SafeAreaInsetsContext,
    initialWindowMetrics: { frame: { x: 0, y: 0, width: 360, height: 640 }, insets },
    SafeAreaFrameContext: ReactRuntime.createContext({ x: 0, y: 0, width: 360, height: 640 }),
    useSafeAreaInsets: () => ReactRuntime.useContext(SafeAreaInsetsContext),
    useSafeAreaFrame: () => ({ x: 0, y: 0, width: 360, height: 640 }),
  };
});

jest.mock('./src/core', () => ({
  initializeDatabase: jest.fn(() => new Promise(() => {})),
  logAuditEvent: jest.fn(),
  SYNTHETIC_DEMO_CONTEXT: { userId: 1 },
  useDemoRoleStore: (selector?: (state: {
    activeContext: { isAuthenticated: boolean; role: string; userId: number };
    activeRole: string;
    demoRoleSelected: boolean;
    clearRoleSelection: () => void;
  }) => unknown) => {
    const state = {
      activeContext: { isAuthenticated: true, role: 'exposed_professional', userId: 1 },
      activeRole: 'exposed_professional',
      demoRoleSelected: true,
      clearRoleSelection: jest.fn(),
    };
    return selector ? selector(state) : state;
  },
  canAccessClinicianCare: jest.fn(() => false),
  canAccessNurseWorkspace: jest.fn(() => true),
  useAcademyAccessStore: (selector: (state: { isGuest: boolean }) => unknown) =>
    selector({ isGuest: false }),
}));

jest.mock('./src/features/aes-guardian', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  const StubScreen = () => ReactRuntime.createElement(View);
  const { SplashScreen } = jest.requireActual(
    './src/features/aes-guardian/screens/SplashScreen',
  );
  const exports: Record<string, unknown> = { SplashScreen, __esModule: true };

  [
    'AccessScreen',
    'AdminReviewActionScreen',
    'AdminReviewQueueScreen',
    'AesGuardianProfileScreen',
    'AesGuardianWorkspaceScreen',
    'CorrectionResponseScreen',
    'CreateCoordinationScreen',
    'DeclarationCoordinationStatusScreen',
    'DeclarationDetailsScreen',
    'DeclarationFormScreen',
    'DeclarationListScreen',
    'DemoAccountPickerScreen',
    'LanguageSelectionScreen',
    'NotificationCentreScreen',
    'NurseIncidentCaptureScreen',
    'NurseCareHubScreen',
    'PersonalCareScreen',
    'ClinicianCarePlanQueueScreen',
    'ClinicianCarePlanDetailScreen',
    'OhCoordinationDetailScreen',
    'OhCoordinationQueueScreen',
    'OhFollowUpEventScreen',
    'PreventionActionCreateScreen',
    'PreventionActionDetailScreen',
    'PreventionActionRegisterScreen',
    'PreventionOverviewScreen',
    'PrototypeDisclaimerScreen',
    'SubmissionConfirmationScreen',
    'SurveillanceDashboardScreen',
    'UrgentFirstAidScreen',
    'AcademyFavoritesScreen',
    'AcademyLandingWithFavoritesScreen',
    'AcademyModuleScreen',
    'AcademyLessonWithFavoriteScreen',
    'AcademyGlossaryWithFavoriteScreen',
    'AcademyProgressScreen',
    'AcademySearchScreen',
    'AcademyReferencesScreen',
  ].forEach((name) => {
    exports[name] = StubScreen;
  });

  return exports;
});

jest.mock('./src/navigation/AesGuardianTabNavigator', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  return {
    AesGuardianTabNavigator: () => ReactRuntime.createElement(View),
  };
});

describe('Application startup entry', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.mocked(initializeDatabase).mockImplementation(() => new Promise(() => {}));
  });

  it('renders the canonical SANAD welcome while SQLite initializes', async () => {
    const { getByText, getByTestId } = render(<App />);

    await waitFor(() => {
      expect(getByTestId('aes-splash-screen')).toBeTruthy();
    });
    expect(getByTestId('keyboard-provider')).toBeTruthy();
    expect(getByText('SANAD')).toBeTruthy();
    expect(getByText('Déclarer. Suivre. Prévenir.')).toBeTruthy();
    expect(getByTestId('aes-splash-enter-button').props.accessibilityState.disabled).toBe(true);
    expect(getByTestId('welcome-db-loading')).toBeTruthy();
  });

  it.each([
    ['light', 'dark-content'],
    ['dark', 'light-content'],
  ] as const)('keeps one theme-aware status bar through %s-theme routes', async (scheme, routeBarStyle) => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(scheme);
    jest.mocked(initializeDatabase).mockImplementation(() => Promise.resolve());
    const component = render(<App />);
    const expectBarStyle = async (style: 'light-content' | 'dark-content') => {
      await waitFor(() => {
        expect(component.UNSAFE_getAllByType(StatusBar)).toHaveLength(1);
        expect(component.UNSAFE_getAllByType(StatusBar)[0].props.barStyle).toBe(style);
      });
    };

    await waitFor(() => expect(appNavigationRef.isReady()).toBe(true));
    await expectBarStyle(routeBarStyle);

    await act(async () => appNavigationRef.navigate('aesAccess'));
    await waitFor(() => expect(appNavigationRef.getCurrentRoute()?.name).toBe('aesAccess'));
    await expectBarStyle(routeBarStyle);

    await act(async () => appNavigationRef.navigate('aesGuardianWorkspace'));
    await waitFor(() => expect(appNavigationRef.getCurrentRoute()?.name).toBe('aesGuardianWorkspace'));
    await expectBarStyle(routeBarStyle);

    await act(async () => appNavigationRef.navigate('incidentCapture'));
    await waitFor(() => expect(appNavigationRef.getCurrentRoute()?.name).toBe('incidentCapture'));
    await expectBarStyle(routeBarStyle);

    await act(async () => appNavigationRef.navigate('newDeclaration'));
    await waitFor(() => expect(appNavigationRef.getCurrentRoute()?.name).toBe('newDeclaration'));
    await expectBarStyle(routeBarStyle);

    await act(async () => appNavigationRef.goBack());
    await waitFor(() => expect(appNavigationRef.getCurrentRoute()?.name).toBe('incidentCapture'));
    await expectBarStyle(routeBarStyle);

    await act(async () => appNavigationRef.goBack());
    await waitFor(() => expect(appNavigationRef.getCurrentRoute()?.name).toBe('aesGuardianWorkspace'));
    await expectBarStyle(routeBarStyle);

    await act(async () => appNavigationRef.goBack());
    await waitFor(() => expect(appNavigationRef.getCurrentRoute()?.name).toBe('aesAccess'));
    await expectBarStyle(routeBarStyle);

    await act(async () => appNavigationRef.goBack());
    await waitFor(() => expect(appNavigationRef.getCurrentRoute()?.name).toBe('aesSplash'));
    await expectBarStyle(routeBarStyle);
  });
});
