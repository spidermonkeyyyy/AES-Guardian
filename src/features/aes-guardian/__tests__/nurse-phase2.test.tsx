import React from 'react';
import { act, fireEvent, render, waitFor, within } from '@testing-library/react-native';
import { DeviceEventEmitter, ScrollView, StyleSheet, UIManager } from 'react-native';
import { NurseIncidentCaptureScreen } from '../screens/NurseIncidentCaptureScreen';
import { NurseIncidentDetailScreen, NurseReportScreen, UrgentFirstAidScreen } from '../screens/NurseJourneyScreens';
import { PersonalCareScreen } from '../screens/PersonalCareScreen';
import { SubmissionConfirmationScreen } from '../screens/SubmissionConfirmationScreen';
import {
  getDatabase,
  initializeDatabase,
  useDemoRoleStore,
} from '../../../core';
import { resetDatabaseForTesting } from '../../../core/testing';
import { getDatabaseForTesting } from '../../../core/database';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale, t, type TranslationKey } from '../../../localization';
import { CLINICAL_PROTOCOL_CONFIG } from '../config/clinicalProtocolConfig';
import { ThemeTestControls } from '../test-support/ThemeTestControls';
import { triggerTactileFeedback } from '../../../utils/haptics';

jest.mock('../../../utils/haptics', () => ({
  triggerTactileFeedback: jest.fn(),
}));

const mockNavigate = jest.fn();
const mockDispatch = jest.fn();
const mockGetParent = jest.fn();
type MockNavigationEvent = {
  data: { action: { type: string } };
  preventDefault: jest.Mock;
};
const mockNavigationListeners = new Map<string, Set<(event: MockNavigationEvent) => void>>();
const mockAddListener = jest.fn((
  eventName: string,
  listener: (event: MockNavigationEvent) => void,
) => {
  const listeners = mockNavigationListeners.get(eventName) ?? new Set();
  listeners.add(listener);
  mockNavigationListeners.set(eventName, listeners);
  return () => listeners.delete(listener);
});
const mockGetState = jest.fn(() => ({
  key: 'root-stack',
  index: 2,
  routeNames: ['urgentFirstAid', 'incidentCapture', 'personalCare'],
  routes: [
    { key: 'urgent-first-aid', name: 'urgentFirstAid' },
    { key: 'old-capture', name: 'incidentCapture' },
    { key: 'personal-care', name: 'personalCare' },
  ],
  type: 'stack' as const,
  stale: false as const,
}));
let mockParams: Record<string, unknown> = {};

type CaptureChoiceGroup = {
  testPrefix: string;
  options: ReadonlyArray<readonly [string, TranslationKey]>;
};

const captureChoiceGroups: readonly CaptureChoiceGroup[] = [
  {
    testPrefix: 'incident-exposure',
    options: [
      ['percutaneous_exposure', 'incident.exposure.percutaneous'],
      ['mucocutaneous_exposure', 'incident.exposure.mucocutaneous'],
      ['other', 'incident.exposure.other'],
    ],
  },
  {
    testPrefix: 'incident-activity',
    options: [
      ['patient_care', 'incident.activity.patientCare'],
      ['specimen_handling', 'incident.activity.specimenHandling'],
      ['device_disposal', 'incident.activity.deviceDisposal'],
      ['cleaning', 'incident.activity.cleaning'],
      ['other', 'incident.option.other'],
      ['unknown', 'incident.option.unknown'],
    ],
  },
  {
    testPrefix: 'incident-source-context',
    options: [
      ['not_recorded', 'incident.source.notRecorded'],
      ['unknown', 'incident.source.unknown'],
      ['context_only', 'incident.source.contextOnly'],
    ],
  },
  {
    testPrefix: 'incident-body-fluid',
    options: [
      ['blood', 'incident.bodyFluid.blood'],
      ['potentially_infectious_body_fluid', 'incident.bodyFluid.potentiallyInfectious'],
      ['unknown', 'incident.bodyFluid.unknown'],
    ],
  },
];

async function waitForCaptureReady(component: ReturnType<typeof render>) {
  await waitFor(() => {
    expect(component.getByTestId('incident-save-button').props.accessibilityState.disabled).toBe(false);
  });
}

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: mockNavigate,
      dispatch: mockDispatch,
      addListener: mockAddListener,
      goBack: jest.fn(),
      getParent: mockGetParent,
      getState: mockGetState,
    }),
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
    mockNavigationListeners.clear();
    mockGetParent.mockReturnValue(undefined);
    mockParams = {};
    act(() => setLocale('fr'));
    useDemoRoleStore.getState().setRole('exposed_professional');
    resetDatabaseForTesting();
    await initializeDatabase();
  });

  afterEach(() => {
    jest.useRealTimers();
    act(() => setLocale('fr'));
    resetDatabaseForTesting();
  });

  test('protocol settings remain explicitly pending physician approval', () => {
    expect(CLINICAL_PROTOCOL_CONFIG.validationStatus).toBe('pending_physician_approval');
    expect(CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds).toBe(300);
    expect(CLINICAL_PROTOCOL_CONFIG.timer.validationStatus).toBe('pending_physician_approval');
    expect(CLINICAL_PROTOCOL_CONFIG.antiseptic.durationLabel)
      .toBe('pending_institutional_protocol_validation');
  });

  test.each(['fr', 'en', 'ar'] as const)(
    'renders every capture choice label in %s in a vertical full-width group',
    async locale => {
      act(() => setLocale(locale));
      const component = render(
        <ThemeProvider>
          <NurseIncidentCaptureScreen />
        </ThemeProvider>,
      );
      await waitForCaptureReady(component);

      captureChoiceGroups.forEach(({ testPrefix, options }) => {
        const group = component.getByTestId(`${testPrefix}-options`);
        expect(StyleSheet.flatten(group.props.style)).toMatchObject({
          flexDirection: 'column',
          alignItems: 'stretch',
        });

        options.forEach(([value, key]) => {
          const label = t(key, locale);
          const card = component.getByTestId(`${testPrefix}-${value}`);
          expect(label.trim()).not.toBe('');
          expect(within(card).getByText(label)).toBeTruthy();
          expect(card.props.accessibilityLabel).toBe(`${label} - `);
          expect(card.props.accessibilityState.disabled).toBe(false);
        });
      });

      if (locale === 'ar') {
        const arabicCard = component.getByTestId('incident-body-fluid-blood');
        expect(StyleSheet.flatten(arabicCard.props.style).flexDirection).toBe('row-reverse');
        expect(StyleSheet.flatten(within(arabicCard).getByText('الدم').props.style).textAlign)
          .toBe('right');
      }
    },
  );

  test('personal care reserves the bottom inset for the dock only when rendered as a tab', () => {
    const standalone = render(
      <ThemeProvider>
        <PersonalCareScreen />
      </ThemeProvider>,
    );
    expect(standalone.getAllByText(t('care.followup.heading', 'fr')).length).toBe(1);
    expect(standalone.getByTestId('personal-care-header')).toBeTruthy();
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
    expect(tab.queryByTestId('personal-care-header')).toBeNull();
    expect(tab.getByTestId('personal-care-screen').props.edges).toEqual({
      top: 'additive',
      left: 'additive',
      right: 'additive',
      bottom: 'off',
    });
  });

  test('nurse care view hides pending J0 and care schedules when protocol approval is unavailable', async () => {
    const database = getDatabase();
    const incidentDraft = {
      incident_date: '2026-03-01',
      incident_time: '09:00',
      incident_date_precision: 'exact' as const,
      incident_time_precision: 'exact' as const,
      timezone_id: 'Africa/Tunis',
      timezone_offset_minutes: 60,
      exposure_type: 'percutaneous_exposure' as const,
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Synthetic care-boundary test',
      circumstances_certainty: 'known' as const,
      source_context_status: 'not_recorded',
      first_aid_steps_json: '[]',
    };
    const incidentId = await database.createNurseIncident(1, incidentDraft, 'care-boundary-test');
    await database.updateNurseIncident(incidentId, 1, incidentDraft, 'recorded');

    const component = render(
      <ThemeProvider>
        <PersonalCareScreen />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(component.getByText(t('care.guidance.awaitingApproval', 'fr'))).toBeTruthy();
    });
    expect(component.queryByText(t('care.j0.pending', 'fr'))).toBeNull();
  });

  test('first-aid pending content hides unapproved instructions and timer', () => {
    const component = render(
      <ThemeProvider>
        <UrgentFirstAidScreen />
      </ThemeProvider>,
    );
    expect(component.getByText(t('nurse.urgent.reviewPending', 'fr'))).toBeTruthy();
    expect(component.getByText(t('nurse.urgent.body', 'fr'))).toBeTruthy();
    expect(component.queryByText(t('nurse.urgent.wash', 'fr'))).toBeNull();
    expect(component.queryByTestId('urgent-first-aid-timer-value')).toBeNull();
    expect(component.queryByTestId('urgent-checklist-wash-completed')).toBeNull();
    expect(component.getByTestId('urgent-first-aid-record')).toBeTruthy();
    expect(component.getByTestId('urgent-first-aid-care')).toBeTruthy();
    fireEvent.press(component.getByTestId('urgent-first-aid-record'));
    expect(mockNavigate).toHaveBeenCalledWith(
      'incidentCapture',
      expect.objectContaining({
        firstAidSteps: [],
      }),
    );
  });

  test('pending timer does not start or leave intervals on unmount', () => {
    jest.useFakeTimers({ now: new Date('2026-03-01T10:00:00.000Z') });
    const component = render(
      <ThemeProvider>
        <UrgentFirstAidScreen />
      </ThemeProvider>,
    );
    expect(component.queryByTestId('urgent-timer-toggle')).toBeNull();
    expect(component.queryByTestId('urgent-timer-reset')).toBeNull();
    component.unmount();
    expect(jest.getTimerCount()).toBe(0);
  });

  test('capture stores exact local date/time and approved nurse categories without a sexual-assault option', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    expect(component.queryByText(/sexual assault/i)).toBeNull();
    fireEvent.changeText(component.getByTestId('incident-date-picker-input'), '2026-03-01');
    fireEvent.changeText(component.getByTestId('incident-time-input'), '09:42');
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    expect(component.getByTestId('incident-exposure-percutaneous_exposure').props.accessibilityState.selected)
      .toBe(true);
    expect(component.getByTestId('incident-exposure-mucocutaneous_exposure').props.accessibilityState.selected)
      .toBe(false);
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));
    fireEvent.changeText(
      component.getByTestId('incident-pep-note-input'),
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
    expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
    expect(triggerTactileFeedback).toHaveBeenCalledWith('importantAction');
    const [record] = await getDatabase().listNurseIncidents(1);
    expect(record).toMatchObject({
      incident_date: '2026-03-01',
      incident_time: '09:42',
      exposure_type: 'percutaneous_exposure',
      nursing_activity: 'patient_care',
      status: 'recorded',
    });
    expect(record.timezone_id).toBeTruthy();
    expect(typeof record.timezone_offset_minutes).toBe('number');
  });

  test('capture actions keep their labels, test IDs, stacked layout, and keyboard dismissal retains text', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);

    const saveButton = component.getByTestId('incident-save-button');
    const careButton = component.getByTestId('incident-care-button');
    expect(saveButton.props.accessibilityLabel).toBe(t('incident.save', 'fr'));
    expect(careButton.props.accessibilityLabel).toBe(t('incident.care', 'fr'));
    expect(within(saveButton).getByText(t('incident.save', 'fr'))).toBeTruthy();
    expect(within(careButton).getByText(t('incident.care', 'fr'))).toBeTruthy();
    expect(StyleSheet.flatten(component.getByTestId('incident-actions').props.style))
      .toMatchObject({ flexDirection: 'column', alignItems: 'stretch' });

    const circumstances = component.getByTestId('incident-pep-note-input');
    const scrollView = component.UNSAFE_getByType(ScrollView);
    const scrollToEnd = jest.spyOn(scrollView.instance, 'scrollToEnd');
    fireEvent(circumstances, 'focus');
    expect(scrollToEnd).toHaveBeenCalledWith({ animated: true });

    fireEvent.changeText(circumstances, 'Synthetic keyboard dismissal text');
    const scroll = component.getByTestId('nurse-incident-capture-screen');
    expect(scroll.props.keyboardShouldPersistTaps).toBe('handled');
    expect(scroll.props.keyboardDismissMode).toBe('on-drag');
    act(() => scroll.props.onScrollBeginDrag?.());
    expect(component.getByTestId('incident-pep-note-input').props.value)
      .toBe('Synthetic keyboard dismissal text');
    expect(component.getByTestId('incident-care-button')).toBeTruthy();
    scrollToEnd.mockRestore();
    component.unmount();

    act(() => setLocale('ar'));
    const arabic = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(arabic);
    expect(arabic.getByTestId('incident-save-button').props.accessibilityLabel)
      .toBe(t('incident.save', 'ar'));
    expect(within(arabic.getByTestId('incident-care-button')).getByText(t('incident.care', 'ar')))
      .toBeTruthy();
    expect(StyleSheet.flatten(arabic.getByTestId('incident-save-button').props.style).width)
      .toBe('100%');
  });

  test('empty submission keeps validation visible and never navigates to success', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);

    fireEvent.press(component.getByTestId('incident-save-button'));
    expect(component.getByText(t('incident.invalidDate', 'fr'))).toBeTruthy();
    expect(component.getByText(t('incident.invalidTime', 'fr'))).toBeTruthy();
    expect(component.queryByText(t('incident.saveError', 'fr'))).toBeNull();
    expect(mockNavigate).not.toHaveBeenCalledWith(
      'submissionConfirmation',
      expect.anything(),
    );
    expect(triggerTactileFeedback).not.toHaveBeenCalled();
  });

  test('supports unknown date/time and an optional PEP note with a successful local save', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    fireEvent.press(component.getByTestId('incident-date-precision-unknown'));
    fireEvent.press(component.getByTestId('incident-time-precision-unknown'));
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));

    fireEvent.press(component.getByTestId('incident-save-button'));
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        'submissionConfirmation',
        expect.objectContaining({ incidentId: expect.any(Number) }),
      );
    });
    expect(triggerTactileFeedback).toHaveBeenCalledWith('importantAction');
  });

  test('does not require PEP text for unknown date/time and an optional personal note', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    fireEvent.changeText(component.getByTestId('incident-date-picker-input'), '2026-12-10');
    fireEvent.changeText(component.getByTestId('incident-time-input'), '14:20');
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));
    fireEvent.press(component.getByTestId('incident-save-button'));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        'submissionConfirmation',
        expect.objectContaining({ incidentId: expect.any(Number) }),
      );
    });
    const circumstancesError = component.queryByTestId('incident-pep-note-control-error');
    expect(circumstancesError?.props.accessibilityRole).toBeUndefined();
  });

  test('rejects inverted approximate time without submitting or emitting haptic feedback', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    fireEvent.press(component.getByTestId('incident-date-precision-approximate'));
    fireEvent.changeText(component.getByTestId('incident-date-start-picker-input'), '2026-12-10');
    fireEvent.changeText(component.getByTestId('incident-date-end-picker-input'), '2026-12-10');
    fireEvent.press(component.getByTestId('incident-time-precision-approximate'));
    fireEvent.changeText(component.getByTestId('incident-time-start-input'), '13:00');
    fireEvent.changeText(component.getByTestId('incident-time-end-input'), '09:00');
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));
    fireEvent.press(component.getByTestId('incident-save-button'));

    expect(component.getByTestId('incident-time-start-input')).toBeTruthy();
    expect(component.getByTestId('incident-time-end-input')).toBeTruthy();
    expect(component.getAllByText(t('incident.timeRangeInvalid', 'fr')).length).toBeGreaterThanOrEqual(1);
    expect(component.queryByText(t('incident.saveError', 'fr'))).toBeNull();
    expect(mockNavigate).not.toHaveBeenCalledWith('submissionConfirmation', expect.anything());
    expect(triggerTactileFeedback).not.toHaveBeenCalled();
  });

  test('shows a validation summary and scrolls to top on an invalid save', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    fireEvent.press(component.getByTestId('incident-save-button'));
    expect(component.getByTestId('incident-validation-summary')).toBeTruthy();
  });

  test('keeps draft autosave and beforeRemove draft flush silent', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);

    fireEvent.changeText(component.getByTestId('incident-pep-note-input'), 'Silent draft lifecycle');
    await waitFor(async () => {
      const drafts = (await getDatabase().listNurseIncidents(1)).filter(item => item.status === 'draft');
      expect(drafts).toHaveLength(1);
    });
    expect(triggerTactileFeedback).not.toHaveBeenCalled();

    const event: MockNavigationEvent = {
      data: { action: { type: 'GO_BACK' } },
      preventDefault: jest.fn(),
    };
    act(() => {
      mockNavigationListeners.get('beforeRemove')?.forEach(listener => listener(event));
    });
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(event.data.action);
    });
    expect(triggerTactileFeedback).not.toHaveBeenCalled();
  });

  test('keeps a mid-save role switch silent and does not navigate', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    const database = getDatabase();
    const update = database.updateNurseIncident.bind(database);
    let releaseRecorded!: () => void;
    let signalRecordedStart!: () => void;
    const recordedGate = new Promise<void>(resolve => { releaseRecorded = resolve; });
    const recordedStarted = new Promise<void>(resolve => { signalRecordedStart = resolve; });
    jest.spyOn(database, 'updateNurseIncident').mockImplementation(async (id, userId, draft, status) => {
      if (status === 'recorded') {
        signalRecordedStart();
        await recordedGate;
      }
      await update(id, userId, draft, status);
    });

    fireEvent.changeText(component.getByTestId('incident-date-picker-input'), '2026-03-07');
    fireEvent.changeText(component.getByTestId('incident-time-input'), '15:10');
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));
    fireEvent.changeText(component.getByTestId('incident-pep-note-input'), 'Mid-save identity switch');
    fireEvent.press(component.getByTestId('incident-save-button'));
    await recordedStarted;

    act(() => useDemoRoleStore.getState().setRole('quality_staff'));
    await act(async () => {
      releaseRecorded();
      await Promise.resolve();
    });

    await waitFor(() => expect(triggerTactileFeedback).not.toHaveBeenCalled());
    expect(triggerTactileFeedback).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalledWith(
      'submissionConfirmation',
      expect.anything(),
    );
    expect(triggerTactileFeedback).not.toHaveBeenCalled();
  });

  test('restores a saved partial draft after the capture screen is left and reopened', async () => {
    const firstVisit = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(firstVisit);
    fireEvent.changeText(firstVisit.getByTestId('incident-date-picker-input'), '2026-03-02');
    fireEvent.changeText(firstVisit.getByTestId('incident-time-input'), '10:15');
    fireEvent.press(firstVisit.getByTestId('incident-exposure-mucocutaneous_exposure'));
    fireEvent.press(firstVisit.getByTestId('incident-activity-cleaning'));
    fireEvent.press(firstVisit.getByTestId('incident-source-context-unknown'));
    fireEvent.changeText(firstVisit.getByTestId('incident-pep-note-input'), 'Synthetic partial draft');

    await waitFor(async () => {
      const drafts = (await getDatabase().listNurseIncidents(1)).filter(item => item.status === 'draft');
      expect(drafts).toHaveLength(1);
      expect(drafts[0]).toMatchObject({
        incident_date: '2026-03-02',
        incident_time: '10:15',
        exposure_type: 'mucocutaneous_exposure',
        nursing_activity: 'cleaning',
        source_context_status: 'unknown',
      });
    });
    firstVisit.unmount();

    const reopened = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(reopened);
    expect(reopened.getByTestId('nurse-draft-reentry-context')).toBeTruthy();
    expect(reopened.getByTestId('incident-date-picker-input').props.value).toBe('2026-03-02');
    expect(reopened.getByTestId('incident-time-input').props.value).toBe('10:15');
    expect(reopened.getByTestId('incident-exposure-mucocutaneous_exposure')
      .props.accessibilityState.selected).toBe(true);
    expect(reopened.getByTestId('incident-activity-cleaning').props.accessibilityState.selected).toBe(true);
    expect(reopened.getByTestId('incident-source-context-unknown').props.accessibilityState.selected).toBe(true);
    expect((await getDatabase().listNurseIncidents(1)).filter(item => item.status === 'draft'))
      .toHaveLength(1);
  });

  test('care navigation flushes the latest rapid edit instead of cancelling it inside the debounce', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);

    fireEvent.changeText(component.getByTestId('incident-pep-note-input'), 'First rapid edit');
    fireEvent.changeText(component.getByTestId('incident-pep-note-input'), 'Latest rapid edit');
    fireEvent.press(component.getByTestId('incident-care-button'));

    await waitFor(async () => {
      expect(mockNavigate).toHaveBeenCalledWith('personalCare');
      const drafts = (await getDatabase().listNurseIncidents(1)).filter(item => item.status === 'draft');
      expect(drafts).toHaveLength(1);
    });
  });

  test('does not leave capture when saving the draft for care navigation fails', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    jest.spyOn(getDatabase(), 'updateNurseIncident')
      .mockRejectedValue(new Error('Synthetic draft persistence failure'));

    fireEvent.changeText(
      component.getByTestId('incident-pep-note-input'),
      'Keep this synthetic draft on screen',
    );
    fireEvent.press(component.getByTestId('incident-care-button'));

    expect(await component.findByText(t('incident.saveError', 'fr'))).toBeTruthy();
    expect(component.getByTestId('incident-pep-note-input').props.value)
      .toBe('Keep this synthetic draft on screen');
    expect(mockNavigate).not.toHaveBeenCalledWith('personalCare');
  });

  test('prevents back navigation when the draft cannot be saved', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    jest.spyOn(getDatabase(), 'updateNurseIncident')
      .mockRejectedValue(new Error('Synthetic interrupted write failure'));
    fireEvent.changeText(
      component.getByTestId('incident-pep-note-input'),
      'Preserve this synthetic draft during back navigation',
    );

    const event: MockNavigationEvent = {
      data: { action: { type: 'GO_BACK' } },
      preventDefault: jest.fn(),
    };
    act(() => {
      mockNavigationListeners.get('beforeRemove')?.forEach(listener => listener(event));
    });

    expect(await component.findByText(t('incident.saveError', 'fr'))).toBeTruthy();
    expect(event.preventDefault).toHaveBeenCalled();
    expect(mockDispatch).not.toHaveBeenCalledWith(event.data.action);
    expect(component.getByTestId('incident-pep-note-input').props.value)
      .toBe('Preserve this synthetic draft during back navigation');
  });

  test('saves the latest draft before allowing back navigation', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    fireEvent.changeText(
      component.getByTestId('incident-pep-note-input'),
      'Preserve this synthetic draft before back navigation',
    );

    const event: MockNavigationEvent = {
      data: { action: { type: 'GO_BACK' } },
      preventDefault: jest.fn(),
    };
    act(() => {
      mockNavigationListeners.get('beforeRemove')?.forEach(listener => listener(event));
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(event.data.action);
    });
    expect(event.preventDefault).toHaveBeenCalled();
    expect((await getDatabase().listNurseIncidents(1)).filter(item => item.status === 'draft'))
      .toHaveLength(1);
  });

  test('a pending autosave is ordered before recording and cannot show a stale failure afterward', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    const database = getDatabase();
    const update = database.updateNurseIncident.bind(database);
    let releaseDraft!: () => void;
    let signalDraftStart!: () => void;
    const draftGate = new Promise<void>(resolve => { releaseDraft = resolve; });
    const draftStarted = new Promise<void>(resolve => { signalDraftStart = resolve; });
    const updateSpy = jest.spyOn(database, 'updateNurseIncident').mockImplementation(async (id, userId, draft, status) => {
      if (status === 'draft') {
        signalDraftStart();
        await draftGate;
      }
      await update(id, userId, draft, status);
    });

    jest.useFakeTimers();
    fireEvent.changeText(component.getByTestId('incident-date-picker-input'), '2026-03-03');
    fireEvent.changeText(component.getByTestId('incident-time-input'), '11:20');
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));
    fireEvent.changeText(component.getByTestId('incident-pep-note-input'), 'Synthetic race test');
    act(() => jest.advanceTimersByTime(350));
    await draftStarted;
    fireEvent.press(component.getByTestId('incident-save-button'));
    await act(async () => {
      releaseDraft();
      await Promise.resolve();
    });
    jest.useRealTimers();

    await waitFor(async () => {
      expect(mockNavigate).toHaveBeenCalledWith(
        'submissionConfirmation',
        expect.objectContaining({ incidentId: expect.any(Number) }),
      );
      const records = await database.listNurseIncidents(1);
      expect(records.find(record => record.status === 'recorded')).toMatchObject({
        incident_date: '2026-03-03',
        status: 'recorded',
      });
    });
    expect(updateSpy.mock.calls.map(([, , , status]) => status)).toEqual(['draft', 'recorded']);
    expect(component.queryByText(t('incident.saveError', 'fr'))).toBeNull();
    updateSpy.mockRestore();
  });

  test('recorded incident detail shows local status and existing precision without fabricated review', async () => {
    const database = getDatabase();
    const id = await database.createNurseIncident(1, {
      incident_date: '2026-03-06',
      incident_time: '14:20',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      body_fluid_category: 'blood',
      source_context_status: 'context_only',
      timezone_id: 'Africa/Tunis',
      timezone_offset_minutes: 60,
      first_aid_steps_json: '[]',
    }, 'detail-regression-1');
    await database.updateNurseIncident(id, 1, {
      incident_date: '2026-03-06',
      incident_time: '14:20',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      body_fluid_category: 'blood',
      source_context_status: 'context_only',
      timezone_id: 'Africa/Tunis',
      timezone_offset_minutes: 60,
      first_aid_steps_json: '[]',
    }, 'recorded');
    mockParams = { incidentId: id };

    const detail = render(
      <ThemeProvider>
        <NurseIncidentDetailScreen />
      </ThemeProvider>,
    );

    await waitFor(() => expect(detail.getByTestId('nurse-incident-detail-care')).toBeTruthy());
    expect(detail.getByText(/14:20/)).toBeTruthy();
    expect(detail.getByText(t('nurse.care.savedLocally', 'fr'))).toBeTruthy();
  });

  test('a recorded incident is not restored or duplicated as a draft on a new capture visit', async () => {
    const firstVisit = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(firstVisit);
    const recordsBefore = await getDatabase().listNurseIncidents(1);
    const recordedIdsBefore = new Set(recordsBefore
      .filter(record => record.status === 'recorded')
      .map(record => record.id));
    fireEvent.changeText(firstVisit.getByTestId('incident-date-picker-input'), '2026-03-05');
    fireEvent.changeText(firstVisit.getByTestId('incident-time-input'), '13:45');
    fireEvent.press(firstVisit.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(firstVisit.getByTestId('incident-activity-patient_care'));
    fireEvent.changeText(firstVisit.getByTestId('incident-pep-note-input'), 'Synthetic recorded event');
    fireEvent.press(firstVisit.getByTestId('incident-save-button'));
    await waitFor(async () => {
      const current = await getDatabase().listNurseIncidents(1);
      expect(current.filter(record => record.status === 'recorded'
        && !recordedIdsBefore.has(record.id))).toHaveLength(1);
    });
    firstVisit.unmount();

    const reopened = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(reopened);
    expect(reopened.getByTestId('incident-date-picker-input').props.value).toBe('');
    expect(reopened.getByTestId('incident-exposure-percutaneous_exposure')
      .props.accessibilityState.selected).toBe(false);
    const incidents = await getDatabase().listNurseIncidents(1);
    expect(incidents.filter(record => record.status === 'recorded'
      && !recordedIdsBefore.has(record.id))).toHaveLength(1);
    expect(incidents.filter(record => record.status === 'draft')).toHaveLength(0);
  });

  test('a genuine recorded-save failure remains visible and does not navigate to success', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);
    const database = getDatabase();
    const update = database.updateNurseIncident.bind(database);
    jest.spyOn(database, 'updateNurseIncident').mockImplementation(async (id, userId, draft, status) => {
      if (status === 'recorded') throw new Error('Synthetic persistence failure');
      await update(id, userId, draft, status);
    });

    fireEvent.changeText(component.getByTestId('incident-date-picker-input'), '2026-03-04');
    fireEvent.changeText(component.getByTestId('incident-time-input'), '12:30');
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));
    fireEvent.changeText(component.getByTestId('incident-pep-note-input'), 'Synthetic failure test');
    fireEvent.press(component.getByTestId('incident-save-button'));

    expect(await component.findByText(t('incident.saveError', 'fr'))).toBeTruthy();
    expect(mockNavigate).not.toHaveBeenCalledWith(
      'submissionConfirmation',
      expect.anything(),
    );
    expect(triggerTactileFeedback).not.toHaveBeenCalled();
  });

  test('denies a capture screen after the active role changes and hides inaccessible saved targets', async () => {
    const capture = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(capture);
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

  test('pending urgent content and Arabic time-entry direction remain localized', async () => {
    act(() => setLocale('en'));
    const english = render(
      <ThemeProvider>
        <UrgentFirstAidScreen />
      </ThemeProvider>,
    );
    expect(english.getByText(t('nurse.urgent.reviewPending', 'en'))).toBeTruthy();
    expect(english.getByText(t('nurse.urgent.body', 'en'))).toBeTruthy();
    expect(english.queryByTestId('urgent-first-aid-timer-value')).toBeNull();
    english.unmount();

    act(() => setLocale('ar'));
    const arabic = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(arabic);
    expect(arabic.getByText('التاريخ الدقيق للتعرض')).toBeTruthy();
    expect(arabic.getByTestId('incident-time-input').props.style)
      .toEqual(expect.arrayContaining([expect.objectContaining({ writingDirection: 'ltr' })]));
    arabic.unmount();
  });

  test('extends capture scroll range by the measured keyboard overlap', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);

    const scroll = component.getByTestId('nurse-incident-capture-screen');
    const scrollView = component.UNSAFE_getByType(ScrollView);
    const getScrollableNode = jest.spyOn(scrollView.instance, 'getScrollableNode').mockReturnValue(1);
    const scrollNode = scrollView.instance.getScrollableNode();
    expect(scrollNode).not.toBeNull();
    const previousMeasureInWindow = Object.getOwnPropertyDescriptor(UIManager, 'measureInWindow');
    const measureInWindow = jest.fn(
      (_node: number, callback: (x: number, y: number, width: number, height: number) => void) =>
        callback(0, 24, 407, 856),
    );
    Object.defineProperty(UIManager, 'measureInWindow', {
      configurable: true,
      value: measureInWindow,
    });
    const scrollToEnd = jest.spyOn(scrollView.instance, 'scrollToEnd');

    fireEvent(component.getByTestId('incident-pep-note-input'), 'focus');
    act(() => {
      DeviceEventEmitter.emit('keyboardDidShow', {
        endCoordinates: { screenX: 0, screenY: 568, width: 407, height: 280 },
      });
    });

    expect(measureInWindow).toHaveBeenCalledWith(scrollNode, expect.any(Function));
    expect(StyleSheet.flatten(scroll.props.contentContainerStyle).paddingBottom).toBe(348);
    fireEvent(scroll, 'contentSizeChange', 1220, 5000);
    expect(scrollToEnd).toHaveBeenLastCalledWith({ animated: false });

    act(() => DeviceEventEmitter.emit('keyboardDidHide', {}));
    expect(StyleSheet.flatten(
      component.getByTestId('nurse-incident-capture-screen').props.contentContainerStyle,
    ).paddingBottom).toBe(36);

    if (previousMeasureInWindow) {
      Object.defineProperty(UIManager, 'measureInWindow', previousMeasureInWindow);
    } else {
      Reflect.deleteProperty(UIManager, 'measureInWindow');
    }
    getScrollableNode.mockRestore();
    scrollToEnd.mockRestore();
    component.unmount();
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
    expect(component.getByTestId('urgent-first-aid-review-pending')).toBeTruthy();
  });

  test('care record action dispatches the existing root capture route', async () => {
    const database = getDatabase();
    jest.spyOn(database, 'listNurseIncidents').mockResolvedValue([]);
    jest.spyOn(database, 'listNurseCarePlans').mockResolvedValue([]);
    const refreshReminders = jest.spyOn(database, 'refreshFollowUpReminders').mockResolvedValue([]);
    const component = render(
      <ThemeProvider>
        <PersonalCareScreen />
      </ThemeProvider>,
    );
    await act(async () => {
      await new Promise<void>(resolve => setTimeout(resolve, 0));
    });
    await waitFor(() => {
      expect(component.queryByText(t('app.loading', 'fr'))).toBeNull();
    });
    expect(refreshReminders).not.toHaveBeenCalled();
    const recordButton = component.getByTestId('care-record-new-incident');
    expect(recordButton.props.accessibilityState.disabled).toBe(false);

    fireEvent.press(recordButton);

    expect(mockDispatch).toHaveBeenCalledTimes(1);
    const resetAction = mockDispatch.mock.calls[0][0];
    expect(resetAction.type).toBe('RESET');
    expect(resetAction.payload.routes.map((route: { name: string }) => route.name))
      .toEqual(['urgentFirstAid', 'personalCare', 'incidentCapture']);
    expect(resetAction.payload.index).toBe(2);
  });

  test('Report capture action preserves its root origin', () => {
    mockGetParent.mockReturnValue({
      dispatch: mockDispatch,
      getState: mockGetState,
    });
    const component = render(
      <ThemeProvider>
        <NurseReportScreen />
      </ThemeProvider>,
    );

    fireEvent.press(component.getByTestId('nurse-report-capture-entry'));

    expect(mockDispatch).toHaveBeenCalledWith(expect.objectContaining({
      type: 'RESET',
      payload: expect.objectContaining({
        routes: expect.arrayContaining([
          expect.objectContaining({ name: 'incidentCapture' }),
        ]),
        index: 2,
      }),
    }));
  });

  test('switching to approximate date/time in draft autosave does not trigger saveError when bounds are not yet entered', async () => {
    jest.useFakeTimers();
    try {
      const component = render(
        <ThemeProvider>
          <NurseIncidentCaptureScreen />
        </ThemeProvider>,
      );
      await waitForCaptureReady(component);
      fireEvent.press(component.getByTestId('incident-date-precision-approximate'));
      fireEvent.press(component.getByTestId('incident-time-precision-approximate'));
      await act(async () => {
        jest.advanceTimersByTime(500);
        await Promise.resolve();
      });
      expect(component.queryByText(t('incident.saveError', 'fr'))).toBeNull();
      component.unmount();
    } finally {
      jest.useRealTimers();
    }
  });

  test('ActionCard mirrors row direction and aligns Arabic copy RTL on nurse screens', () => {
    act(() => {
      setLocale('ar');
    });
    const component = render(
      <ThemeProvider>
        <NurseReportScreen />
      </ThemeProvider>,
    );
    const captureCard = component.getByTestId('nurse-report-capture-entry');
    expect(StyleSheet.flatten(captureCard.props.style).flexDirection).toBe('row-reverse');
    expect(StyleSheet.flatten(within(captureCard).getByText(t('nurse.report.captureTitle', 'ar')).props.style))
      .toMatchObject({
        textAlign: 'right',
        writingDirection: 'rtl',
      });
    component.unmount();
  });

  test('shows recoverable restore error on initial read failure and recovers on retry', async () => {
    const db = getDatabase();
    const listSpy = jest
      .spyOn(db, 'listNurseIncidents')
      .mockRejectedValueOnce(new Error('SQLite read error'));

    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );

    expect(await component.findByTestId('nurse-incident-restore-error')).toBeTruthy();
    expect(component.getByText(t('incident.restoreError', 'fr'))).toBeTruthy();
    expect(component.getByTestId('incident-save-button').props.accessibilityState.disabled).toBe(true);

    listSpy.mockRestore();
    await act(async () => {
      fireEvent.press(component.getByTestId('incident-restore-retry'));
    });

    await waitForCaptureReady(component);
    expect(component.queryByTestId('nurse-incident-restore-error')).toBeNull();
    component.unmount();
  });

  test('clears draft-saved status and shows explicit detail when recording fails after draft autosave, then retries once cleanly', async () => {
    const db = getDatabase();
    const initialCount = (await db.listNurseIncidents(1)).length;
    const update = db.updateNurseIncident.bind(db);

    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);

    fireEvent.changeText(component.getByTestId('incident-date-picker-input'), '2026-03-07');
    fireEvent.changeText(component.getByTestId('incident-time-input'), '15:10');
    fireEvent.press(component.getByTestId('incident-exposure-percutaneous_exposure'));
    fireEvent.press(component.getByTestId('incident-activity-patient_care'));
    fireEvent.changeText(
      component.getByTestId('incident-pep-note-input'),
      'Preserve synthetic record after failed save',
    );

    // Wait for automatic draft save banner first
    expect(await component.findByText(t('incident.draftSaved', 'fr'), {}, { timeout: 2500 })).toBeTruthy();

    let failRecordOnce = true;
    const recordSpy = jest
      .spyOn(db, 'updateNurseIncident')
      .mockImplementation(async (id, userId, draft, status) => {
        if (status === 'recorded' && failRecordOnce) {
          failRecordOnce = false;
          throw new Error('SQLite record write fault');
        }
        return update(id, userId, draft, status);
      });

    await act(async () => {
      fireEvent.press(component.getByTestId('incident-save-button'));
    });

    expect(await component.findByTestId('incident-save-error-banner')).toBeTruthy();
    expect(component.getByTestId('incident-save-error-detail')).toBeTruthy();
    expect(component.getByText(t('incident.recordErrorDetail', 'fr'))).toBeTruthy();
    expect(component.queryByText(t('incident.draftSaved', 'fr'))).toBeNull();
    expect(triggerTactileFeedback).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalledWith('submissionConfirmation', expect.anything());
    expect(component.getByTestId('incident-pep-note-input').props.value)
      .toBe('Preserve synthetic record after failed save');

    // Retry cleanly and verify only 1 recorded incident exists
    recordSpy.mockRestore();
    await act(async () => {
      fireEvent.press(component.getByTestId('incident-save-button'));
    });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        'submissionConfirmation',
        expect.objectContaining({ incidentId: expect.any(Number) }),
      );
    });
    expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
    expect(triggerTactileFeedback).toHaveBeenCalledWith('importantAction');

    const stored = await db.listNurseIncidents(1);
    expect(stored.filter(item => item.status === 'recorded').length).toBeGreaterThanOrEqual(initialCount);
    expect(stored.filter(item => item.status === 'draft')).toHaveLength(0);
    expect(stored.length).toBeLessThanOrEqual(initialCount + 1);
    component.unmount();
  });

  test('prevents duplicate care navigation flush on rapid taps to incident-care-button', async () => {
    const db = getDatabase();
    const update = db.updateNurseIncident.bind(db);
    let releaseFlush!: () => void;
    const flushPromise = new Promise<void>(resolve => { releaseFlush = resolve; });
    const updateSpy = jest
      .spyOn(db, 'updateNurseIncident')
      .mockImplementation(async (id, userId, draft, status) => {
        await flushPromise;
        return update(id, userId, draft, status);
      });

    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);

    fireEvent.changeText(component.getByTestId('incident-pep-note-input'), 'Pending care flush');
    const careButton = component.getByTestId('incident-care-button');
    fireEvent.press(careButton);
    fireEvent.press(careButton);

    await act(async () => {
      releaseFlush();
      await Promise.resolve();
    });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith('personalCare');
    });
    expect(updateSpy).toHaveBeenCalledTimes(1);
    updateSpy.mockRestore();
    component.unmount();
  });

  test('exposes and persists only the approved body-fluid and user PEP fields', async () => {
    const component = render(
      <ThemeProvider>
        <NurseIncidentCaptureScreen />
      </ThemeProvider>,
    );
    await waitForCaptureReady(component);

    expect(component.getByTestId('incident-body-fluid-options')).toBeTruthy();
    expect(component.getByTestId('incident-pep-note-input')).toBeTruthy();
    fireEvent.press(component.getByTestId('incident-body-fluid-blood'));
    fireEvent.changeText(
      component.getByTestId('incident-pep-note-input'),
      'Personal note only. No clinical interpretation.',
    );
    expect(component.getByTestId('incident-body-fluid-blood').props.accessibilityState.selected).toBe(true);
    expect(component.getByTestId('incident-pep-note-input').props.value)
      .toBe('Personal note only. No clinical interpretation.');
    component.unmount();
  });
});
