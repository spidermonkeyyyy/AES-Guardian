import React from 'react';
import { act, render, waitFor } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { initializeDatabase, useDemoRoleStore } from '../../../core';
import { resetDatabaseForTesting } from '../../../core/testing';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale, t } from '../../../localization';
import { ClinicianCarePlanDetailScreen } from '../screens/ClinicianCarePlanScreens';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useIsFocused: () => true,
    useNavigation: () => ({ navigate: jest.fn() }),
    useRoute: () => ({ params: { carePlanId: 9999 } }),
  };
});

describe('pending protocol clinician screen', () => {
  beforeEach(async () => {
    resetDatabaseForTesting();
    await initializeDatabase({ seedDemoScenario: false });
    act(() => useDemoRoleStore.getState().setRole('oh_professional'));
    setLocale('en');
  });

  afterEach(() => {
    act(() => useDemoRoleStore.getState().setRole('exposed_professional'));
    resetDatabaseForTesting();
  });

  it('communicates pending approval and exposes no plan creation or schedule editing', async () => {
    const screen = render(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 24, left: 0, right: 0, bottom: 34 },
        }}
      >
        <ThemeProvider>
          <ClinicianCarePlanDetailScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText(t('care.guidance.awaitingApproval', 'en'))).toBeTruthy();
    });
    expect(screen.queryByTestId('care-plan-create')).toBeNull();
    expect(screen.queryByTestId('care-plan-j0-date')).toBeNull();
    expect(screen.queryByTestId('clinician-j15-date')).toBeNull();
    expect(screen.queryByTestId('clinician-milestone-date-J0')).toBeNull();
    expect(screen.queryByTestId('clinician-private-note-save')).toBeNull();
  });
});
