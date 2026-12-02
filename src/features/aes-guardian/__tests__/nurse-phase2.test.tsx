import React from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { NurseIncidentCaptureScreen } from '../screens/NurseIncidentCaptureScreen';
import { UrgentFirstAidScreen } from '../screens/NurseJourneyScreens';
import { PersonalCareScreen } from '../screens/PersonalCareScreen';
import { SubmissionConfirmationScreen } from '../screens/SubmissionConfirmationScreen';
import {
  getDatabase,
  initializeDatabase,
  resetDatabaseForTesting,
  useDemoRoleStore,
} from '../../../core';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale } from '../../../localization';
import { CLINICAL_PROTOCOL_CONFIG } from '../config/clinicalProtocolConfig';
import { ThemeTestControls } from '../test-support/ThemeTestControls';

const mockNavigate = jest.fn();
let mockParams: Record<string, unknown> = {};

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({ navigate: mockNavigate, goBack: jest.fn(), getParent: jest.fn() }),
    useIsFocused: () => true,
    useRoute: () => ({ params: mockParams }),
  };
});

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: { View, createAnimatedComponent: (component: React.ComponentType) => component },
    Easing: { quad: 'quad', out: (value: unknown) => value },
    useAnimatedProps: (factory: () => object) => factory(),
    useAnimatedStyle: (factory: () => object) => factory(),
    useReducedMotion: () => false,
    useSharedValue: (value: number) => ReactRuntime.useRef({ value }).current,
    withTiming: (value: unknown) => value,
  };
});

jest.mock('react-native-svg', () => {
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: View,
    Circle: View,
    Defs: View,
    LinearGradient: View,
    Path: View,
    Stop: View,
    Svg: View,
  };
});

describe('SANAD Phase 2 nurse first-aid and incident capture', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    mockParams = {};
    setLocale('fr');
    useDemoRoleStore.getState().setRole('exposed_professional');
    resetDatabaseForTesting();
    await initializeDatabase();
  });

  afterEach(() => {
    jest.useRealTimers();
    setLocale('fr');
    resetDatabaseForTesting();
  });

  test('protocol settings remain explicitly pending physician approval', () => {
    expect(CLINICAL_PROTOCOL_CONFIG.validationStatus).toBe('pending_physician_approval');
    expect(CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds).toBe(300);
    expect(CLINICAL_PROTOCOL_CONFIG.timer.validationStatus).toBe('pending_physician_approval');
    expect(CLINICAL_PROTOCOL_CONFIG.antiseptic.durationLabel)
      .toBe('pending_institutional_protocol_validation');
  });

  test('personal care reserves the bottom inset for the dock only when rendered as a tab', () => {
    const standalone = render(
      <ThemeProvider>
        <PersonalCareScreen />
      </ThemeProvider>,
    );
    expect(standalone.getByTestId('personal-care-screen').props.edges).toEqual({
      top: 'additive',
      left: 'additive',
      right: 'additive',
      bottom: 'additive',
    });
    standalone.unmount();

    const tab = render(
      <ThemeProvider>
        <PersonalCareScreen includeBottomSafeArea={false} />
      </ThemeProvider>,
    );
    expect(tab.getByTestId('personal-care-screen').props.edges).toEqual({
      top: 'additive',
      left: 'additive',
      right: 'additive',
      bottom: 'off',
    });
  });

  test('first-aid guidance includes the warning, actionable checklist, optional timer and recovery actions', () => {
    const component = render(
      <ThemeProvider>
        <UrgentFirstAidScreen />
      </ThemeProvider>,
    );
    expect(component.getByText('Attention : ne pas faire saigner la plaie.')).toBeTruthy();
    expect(component.getByText('Laver soigneusement à l’eau et au savon.')).toBeTruthy();
    expect(component.getByTestId('urgent-checklist-wash-completed')).toBeTruthy();
    expect(component.getByTestId('urgent-checklist-wash-not_completed')).toBeTruthy();
    expect(component.getByTestId('urgent-first-aid-timer-value').props.children).toBe('05:00');
    expect(component.getByTestId('urgent-first-aid-record')).toBeTruthy();
    expect(component.getByTestId('urgent-first-aid-care')).toBeTruthy();

    fireEvent.press(component.getByTestId('urgent-checklist-wash-completed'));
    fireEvent.press(component.getByTestId('urgent-first-aid-record'));
    expect(mockNavigate).toHaveBeenCalledWith(
      'incidentCapture',
      expect.objectContaining({
        firstAidSteps: expect.arrayContaining([
          expect.objectContaining({ step: 'wash', status: 'completed' }),
        ]),
      }),
    );
  });

  test('timer starts, pauses, resets and clears its interval on unmount', () => {
    jest.useFakeTimers({ now: new Date('2026-03-01T10:00:00.000Z') });
    const component = render(
      <ThemeProvider>
        <UrgentFirstAidScreen />
      </ThemeProvider>,
    );
    fireEvent.press(component.getByTestId('urgent-timer-toggle'));
    act(() => jest.advanceTimersByTime(2000));
    expect(component.getByTestId('urgent-first-aid-timer-value').props.children).toBe('04:58');
    fireEvent.press(component.getByTestId('urgent-timer-toggle'));
    act(() => jest.advanceTimersByTime(2000));
    expect(component.getByTestId('urgent-first-aid-timer-value').props.children).toBe('04:58');
    fireEvent.press(component.getByTestId('urgent-timer-reset'));
    expect(component.getByTestId('urgent-first-aid-timer-value').props.children).toBe('05:00');
    component.unmount();
    expect(jest.getTimerCount()).toBe(0);
  });

  test('capture stores exact local date/time and approved nurse categories without a sexual-assault option', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    expect(component.queryByText(/sexual assault/i)).toBeNull();
    fireEvent.changeText(component.getByTestId('incident-date-picker-input'), '2026-03-01');
    fireEvent.changeText(component.getByTestId('incident-time-input'), '09:42');
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(component.getByTestId('incident-location-finger'));
    fireEvent.press(component.getByTestId('incident-mechanism-hollow_bore_needle'));
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));
    fireEvent.changeText(
      component.getByTestId('incident-circumstances-input'),
      'Synthetic training detail without identifiers',
    );

    await waitFor(async () => {
      expect(await getDatabase().listNurseIncidents(1)).toHaveLength(1);
    });
    await act(async () => {
      fireEvent.press(component.getByTestId('incident-save-button'));
      fireEvent.press(component.getByTestId('incident-save-button'));
    });
    expect(mockNavigate).toHaveBeenCalledWith(
      'submissionConfirmation',
      expect.objectContaining({ incidentId: expect.any(Number) }),
    );
    const [record] = await getDatabase().listNurseIncidents(1);
    expect(record).toMatchObject({
      incident_date: '2026-03-01',
      incident_time: '09:42',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      status: 'recorded',
    });
    expect(record.timezone_id).toBeTruthy();
    expect(typeof record.timezone_offset_minutes).toBe('number');
  });

  test('denies a capture screen after the active role changes and hides inaccessible saved targets', async () => {
    const capture = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    act(() => useDemoRoleStore.getState().setRole('quality_staff'));
    expect(await capture.findByText('Ce mode ne dispose pas d’un accès à cet écran.')).toBeTruthy();
    capture.unmount();

    useDemoRoleStore.getState().setRole('exposed_professional');
    mockParams = { incidentId: 999999 };
    const confirmation = render(
      <ThemeProvider>
        <SubmissionConfirmationScreen />
      </ThemeProvider>,
    );
    expect(await confirmation.findByText('Enregistrement indisponible')).toBeTruthy();
    expect(confirmation.queryByText('999999')).toBeNull();
  });

  test('urgent warning and time-entry direction remain localized in English and Arabic', () => {
    setLocale('en');
    const english = render(
      <ThemeProvider>
        <UrgentFirstAidScreen />
      </ThemeProvider>,
    );
    expect(english.getByText('Warning: do not make the wound bleed.')).toBeTruthy();
    english.unmount();

    setLocale('ar');
    const arabic = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    expect(arabic.getByText('التاريخ الدقيق للتعرض')).toBeTruthy();
    expect(arabic.getByTestId('incident-time-input').props.style)
      .toEqual(expect.arrayContaining([expect.objectContaining({ writingDirection: 'ltr' })]));
    arabic.unmount();
  });

  test('urgent first-aid surfaces respond to light and dark theme changes', () => {
    const component = render(
      <ThemeProvider>
        <ThemeTestControls />
        <UrgentFirstAidScreen />
      </ThemeProvider>,
    );
    fireEvent.press(component.getByTestId('theme-light'));
    expect(component.getByTestId('urgent-first-aid-screen')).toBeTruthy();
    fireEvent.press(component.getByTestId('theme-dark'));
    expect(component.getByTestId('urgent-first-aid-do-not-squeeze')).toBeTruthy();
  });
});
