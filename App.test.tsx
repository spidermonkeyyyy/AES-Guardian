import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import App from './App';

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
    'HelpGlossaryScreen',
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
    'AcademyLandingScreen',
    'AcademyModuleScreen',
    'AcademyLessonReaderScreen',
    'AcademyGlossaryScreen',
    'AcademyProgressScreen',
    'AcademyMissionsScreen',
    'AcademySearchScreen',
  ].forEach((name) => {
    exports[name] = StubScreen;
  });

  return exports;
});

describe('Application startup entry', () => {
  it('renders the canonical SANAD welcome while SQLite initializes', async () => {
    const { getByText, getByRole, getByTestId } = render(<App />);

    await waitFor(() => {
      expect(getByTestId('aes-splash-screen')).toBeTruthy();
    });
    expect(getByText('SANAD')).toBeTruthy();
    expect(getByText('Déclarer. Suivre. Prévenir.')).toBeTruthy();
    expect(getByRole('button').props.accessibilityState.disabled).toBe(true);
    expect(getByTestId('welcome-db-loading')).toBeTruthy();
  });
});
