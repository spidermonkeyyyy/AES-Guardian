import React from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  getDatabase,
  initializeDatabase,
  useDemoRoleStore,
  type ClinicianCarePlanProjection,
  type ClinicianUnassignedIncident,
} from '../../../core';
import { resetDatabaseForTesting } from '../../../core/testing';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale, t } from '../../../localization';
import {
  ClinicianCarePlanDetailScreen,
  ClinicianCarePlanQueueScreen,
} from '../screens/ClinicianCarePlanScreens';
import { ClinicianModeHomeScreen } from '../screens/NurseJourneyScreens';

const mockNavigate = jest.fn();
let mockRouteParams: { carePlanId?: number; incidentId?: number } = {};
const { clearAllMockStores } = require('@op-engineering/op-sqlite');

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useIsFocused: () => true,
    useNavigation: () => ({ navigate: mockNavigate }),
    useRoute: () => ({ params: mockRouteParams }),
  };
});

const incidents: Array<ClinicianUnassignedIncident & {
  source_patient_name: string;
  employee_identifier: string;
}> = [
  {
    id: 701,
    incident_date: '2026-12-02',
    exposure_type: 'percutaneous_exposure',
    is_synthetic: 1,
    source_patient_name: 'SYNTHETIC_SOURCE_PATIENT_SENTINEL',
    employee_identifier: 'SYNTHETIC_EMPLOYEE_SENTINEL',
  },
  {
    id: 702,
    incident_date: '2026-12-02',
    incident_time: '10:15',
    circumstances: 'Synthetic circumstance for plan orientation',
    exposure_type: 'percutaneous_exposure',
    is_synthetic: 1,
    source_patient_name: 'SYNTHETIC_SOURCE_PATIENT_SENTINEL',
    employee_identifier: 'SYNTHETIC_EMPLOYEE_SENTINEL',
  },
];

function renderScreen(screen: React.ReactElement) {
  return render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 24, left: 0, right: 0, bottom: 34 },
      }}
    >
      <ThemeProvider>{screen}</ThemeProvider>
    </SafeAreaProvider>,
  );
}

describe('clinician incident disambiguation', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    clearAllMockStores();
    resetDatabaseForTesting();
    await initializeDatabase();
    jest.spyOn(getDatabase(), 'getStartupProtocolVerification')
      .mockReturnValue({ active: false, protocolVersion: null });
    jest.spyOn(getDatabase(), 'listClinicianCarePlans').mockResolvedValue([]);
    jest.spyOn(getDatabase(), 'listUnassignedRecordedIncidentsForClinician')
      .mockResolvedValue(incidents);
    act(() => useDemoRoleStore.getState().setRole('oh_professional'));
    setLocale('fr');
    mockRouteParams = {};
  });

  afterEach(() => {
    act(() => useDemoRoleStore.getState().setRole('exposed_professional'));
    clearAllMockStores();
    resetDatabaseForTesting();
  });

  it('distinguishes same-date generic incidents with local references and safe descriptors', async () => {
    const screen = renderScreen(<ClinicianCarePlanQueueScreen />);

    await waitFor(() => {
      expect(screen.getByTestId('clinician-unassigned-event-701')).toBeTruthy();
      expect(screen.getByTestId('clinician-unassigned-event-702')).toBeTruthy();
    });

    expect(screen.getByText('#701')).toBeTruthy();
    expect(screen.getByText('#702')).toBeTruthy();
    expect(screen.getAllByText(/2 décembre 2026/)).toHaveLength(2);
    expect(screen.getAllByText('Type d’exposition: Percutanée')).toHaveLength(2);
    expect(screen.queryByText('SYNTHETIC_SOURCE_PATIENT_SENTINEL')).toBeNull();
    expect(screen.queryByText('SYNTHETIC_EMPLOYEE_SENTINEL')).toBeNull();
  });

  it('opens the exact selected incident and shows that same reference in detail', async () => {
    const queue = renderScreen(<ClinicianCarePlanQueueScreen />);
    await waitFor(() => expect(queue.getByTestId('clinician-unassigned-event-702')).toBeTruthy());

    fireEvent.press(queue.getByTestId('clinician-unassigned-event-702'));
    expect(mockNavigate).toHaveBeenCalledWith('clinicianCarePlanDetail', { incidentId: 702 });

    queue.unmount();
    mockRouteParams = { incidentId: 702 };
    const detail = renderScreen(<ClinicianCarePlanDetailScreen />);
    await waitFor(() => expect(detail.getByTestId('clinician-incident-reference-702')).toBeTruthy());

    expect(detail.getByText('#702')).toBeTruthy();
    expect(detail.getByText('2026-12-02')).toBeTruthy();
    expect(detail.getByText('Type d’exposition: Percutanée')).toBeTruthy();
    expect(detail.queryByText('SYNTHETIC_SOURCE_PATIENT_SENTINEL')).toBeNull();
    expect(detail.queryByText('SYNTHETIC_EMPLOYEE_SENTINEL')).toBeNull();
  });

  it('keeps pending protocol guidance read-only and does not expose plan or schedule activation', async () => {
    mockRouteParams = { incidentId: 702 };
    const createPlan = jest.spyOn(getDatabase(), 'createCarePlan').mockResolvedValue(901);
    const detail = renderScreen(<ClinicianCarePlanDetailScreen />);

    await waitFor(() => expect(detail.getByTestId('clinician-incident-reference-702')).toBeTruthy());
    expect(detail.getByText(/10:15/)).toBeTruthy();
    expect(detail.getByText(/Synthetic circumstance for plan orientation/)).toBeTruthy();
    expect(detail.getByText(t('care.guidance.awaitingApproval', 'fr'))).toBeTruthy();
    expect(detail.queryByTestId('care-plan-create')).toBeNull();
    expect(detail.queryByTestId('care-plan-j0-date')).toBeNull();
    expect(detail.queryByTestId('clinician-j15-date')).toBeNull();
    expect(detail.queryByTestId('clinician-milestone-date-J0')).toBeNull();
    expect(detail.queryByText(/PV-7-pending-physician-approval/)).toBeNull();
    expect(createPlan).not.toHaveBeenCalled();
  });

  it('preserves assigned-plan navigation alongside the unassigned incident queue', async () => {
    const assignedPlan: Pick<
      ClinicianCarePlanProjection,
      'id' | 'incident_id' | 'plan_version' | 'referent_type' | 'orientation_status'
    > = {
      id: 51,
      incident_id: 701,
      plan_version: 'PV-test',
      referent_type: 'occupational_health_physician',
      orientation_status: 'provided',
    };
    jest.spyOn(getDatabase(), 'listClinicianCarePlans').mockResolvedValue([assignedPlan]);

    const screen = renderScreen(<ClinicianCarePlanQueueScreen />);
    await waitFor(() => expect(screen.getByTestId('clinician-assigned-plan-51')).toBeTruthy());
    expect(screen.getAllByText(t('care.clinician.queueTitle', 'fr')).length).toBe(1);

    fireEvent.press(screen.getByTestId('clinician-assigned-plan-51'));
    expect(mockNavigate).toHaveBeenCalledWith('clinicianCarePlanDetail', { carePlanId: 51 });
    expect(screen.getByTestId('clinician-unassigned-event-701')).toBeTruthy();
    expect(screen.getByTestId('clinician-unassigned-event-702')).toBeTruthy();
  });

  it('does not present a pending-protocol dashboard as active clinical follow-up', async () => {
    jest.spyOn(getDatabase(), 'listClinicianCarePlans').mockResolvedValue([
      {
        id: 51,
        incident_id: 701,
        plan_version: 'PV-7-pending-physician-approval',
        referent_type: 'occupational_health_physician',
        orientation_status: 'provided',
      },
    ]);

    const screen = renderScreen(<ClinicianModeHomeScreen />);
    await waitFor(() => expect(screen.getByText(t('care.guidance.awaitingApproval', 'fr'))).toBeTruthy());
    expect(screen.queryByTestId('clinician-dashboard-cards')).toBeNull();
    expect(screen.queryByText(/PV-7-pending-physician-approval/)).toBeNull();
  });

  it('renders v13 approximate precision date, time, and circumstances certainty in clinician queue and detail', async () => {
    jest.spyOn(getDatabase(), 'listUnassignedRecordedIncidentsForClinician').mockResolvedValue([
      {
        id: 703,
        incident_date: null,
        incident_date_precision: 'approximate',
        incident_date_start: '2026-12-01',
        incident_date_end: '2026-12-02',
        incident_time: null,
        incident_time_precision: 'approximate',
        incident_time_start: '22:30',
        incident_time_end: '01:15',
        circumstances: null,
        circumstances_certainty: 'partial',
        exposure_type: 'percutaneous_exposure',
        is_synthetic: 1,
      },
    ]);

    const queue = renderScreen(<ClinicianCarePlanQueueScreen />);
    await waitFor(() => expect(queue.getByTestId('clinician-unassigned-event-703')).toBeTruthy());
    expect(queue.getByText(/Approx\./)).toBeTruthy();
    expect(queue.queryByText(/héritage/)).toBeNull();
    queue.unmount();

    mockRouteParams = { incidentId: 703 };
    const detail = renderScreen(<ClinicianCarePlanDetailScreen />);
    await waitFor(() => expect(detail.getByTestId('clinician-incident-reference-703')).toBeTruthy());
    expect(detail.getByText(/Approx\..*2026/)).toBeTruthy();
    expect(detail.getByText(/22:30–01:15/)).toBeTruthy();
    expect(detail.getByText(/Partiellement connues|partiellement connues/i)).toBeTruthy();
  });
});
