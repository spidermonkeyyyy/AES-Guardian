import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import { setLocale, t } from '../../../localization';
import { ClinicianModeHomeScreen, NurseCareHubScreen, NurseHomeScreen } from '../screens/NurseJourneyScreens';
import * as core from '../../../core';
import { AesGuardianDatabase } from '../../../core/database/AesGuardianDatabase';
import { resetDatabaseForTesting } from '../../../core/testing';

const { useDemoRoleStore } = core;

const mockRootNavigate = jest.fn();
const mockNavigate = jest.fn();
const mockDispatch = jest.fn();
let mockHasParent = true;

jest.mock('@react-navigation/native', () => ({
  CommonActions: {
    reset: (payload: unknown) => ({ type: 'RESET', payload }),
  },
  useIsFocused: () => true,
  useNavigation: () => ({
    getParent: () => (mockHasParent ? { navigate: mockRootNavigate } : undefined),
    navigate: mockNavigate,
    getState: () => ({
      index: 0,
      routes: [{ key: 'nurseIncidentList-1', name: 'nurseIncidentList' }],
    }),
    dispatch: mockDispatch,
  }),
}));

const SetThemeMode: React.FC<{ mode: 'light' | 'dark' }> = ({ mode }) => {
  const { setThemeMode } = useTheme();
  React.useEffect(() => setThemeMode(mode), [mode, setThemeMode]);
  return null;
};

describe('Nurse Home', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockHasParent = true;
    setLocale('fr');
    useDemoRoleStore.getState().setRole('exposed_professional');
  });

  it('places the urgent first-aid entry on the first screen without a form or role-picker gate', () => {
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    const urgentEntry = screen.getByTestId('nurse-home-urgent-cta');
    expect(urgentEntry.props.accessibilityLabel).toBe(t('nurse.home.urgentTitle', 'fr'));
    expect(screen.queryByTestId('workspace-role-selector')).toBeNull();
    expect(screen.queryByText(/ID #1|Administrateur RH|Responsable Qualité|Administrateur Technique/)).toBeNull();

    fireEvent.press(urgentEntry);
    expect(mockRootNavigate).toHaveBeenCalledWith('urgentFirstAid');
  });

  it('removes duplicated bottom-tab and favorites-notice rows while providing independent direct Academy access', () => {
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.queryByTestId('nurse-home-education')).toBeNull();
    expect(screen.queryByTestId('nurse-home-my-favorites')).toBeNull();
    expect(screen.queryByTestId('nurse-home-report')).toBeNull();
    expect(screen.queryByTestId('nurse-home-care')).toBeNull();

    expect(screen.getByText(t('nurse.home.academySection', 'fr'))).toBeTruthy();
    const academyCard = screen.getByTestId('nurse-home-academy');
    expect(screen.getByText(t('nurse.education.academyTitle', 'fr'))).toBeTruthy();
    expect(screen.queryByTestId('app-icon-sparkles', { includeHiddenElements: true })).toBeNull();
    expect(screen.getByTestId('app-icon-book-open', { includeHiddenElements: true })).toBeTruthy();

    fireEvent.press(academyCard);
    expect(mockRootNavigate).toHaveBeenCalledWith('academy');
  });

  it('keeps Urgent CTA visually primary over balanced secondary incident tiles', () => {
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    const urgentBg = StyleSheet.flatten(screen.getByTestId('nurse-home-urgent-cta').props.style).backgroundColor;
    const newReportBg = StyleSheet.flatten(screen.getByTestId('nurse-home-new-report').props.style).backgroundColor;
    const myIncidentsBg = StyleSheet.flatten(screen.getByTestId('nurse-home-my-incidents').props.style).backgroundColor;

    expect(newReportBg).toBe(myIncidentsBg);
    expect(urgentBg).not.toBe(newReportBg);
  });

  it('does not refresh or present plan-derived reminders while clinical guidance is unapproved', async () => {
    await core.initializeDatabase();
    const refreshSpy = jest
      .spyOn(AesGuardianDatabase.prototype, 'refreshFollowUpReminders')
      .mockResolvedValue([]);
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(screen.queryByTestId('nurse-home-follow-up-reminder')).toBeNull();
      expect(refreshSpy).not.toHaveBeenCalled();
    });
    expect(screen.queryByText(t('care.reminder.due_today', 'fr'))).toBeNull();
    expect(mockRootNavigate).not.toHaveBeenCalledWith('nurseIncidentDetail', expect.anything());
    refreshSpy.mockRestore();
    resetDatabaseForTesting();
  });

  it('provides distinct New report and My incidents shortcuts with correct routes', () => {
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('nurse-home-new-report')).toBeTruthy();
    expect(screen.getByTestId('nurse-home-my-incidents')).toBeTruthy();

    fireEvent.press(screen.getByTestId('nurse-home-new-report'));
    expect(mockRootNavigate).toHaveBeenCalledWith('newDeclaration');
    expect(mockRootNavigate).not.toHaveBeenCalledWith('nurseIncidentList');

    mockRootNavigate.mockClear();
    fireEvent.press(screen.getByTestId('nurse-home-my-incidents'));
    expect(mockRootNavigate).toHaveBeenCalledWith('nurseIncidentList');
    expect(mockRootNavigate).not.toHaveBeenCalledWith('newDeclaration');
  });

  it.each(['fr', 'en', 'ar'] as const)('localizes and preserves RTL structure for P20 shortcuts in %s', (locale) => {
    setLocale(locale);
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByText(t('nurse.home.newReport', locale))).toBeTruthy();
    expect(screen.getByText(t('nurse.home.myIncidents', locale))).toBeTruthy();
    expect(screen.getByText(t('nurse.home.academySection', locale))).toBeTruthy();
    expect(screen.getByText(t('nurse.education.academyTitle', locale))).toBeTruthy();

    if (locale === 'ar') {
      const titleNode = screen.getByText(t('nurse.home.title', 'ar'));
      const titleStyle = StyleSheet.flatten(titleNode.props.style);
      expect(titleStyle).toMatchObject({
        textAlign: 'right',
        writingDirection: 'rtl',
      });
      expect(titleStyle.letterSpacing ?? 0).toBe(0);
      expect(StyleSheet.flatten(screen.getByTestId('nurse-home-urgent-cta').props.style).flexDirection).toBe('row-reverse');
      expect(StyleSheet.flatten(screen.getByTestId('nurse-home-academy').props.style).flexDirection).toBe('row-reverse');
      for (const textNode of screen.UNSAFE_getAllByType(Text)) {
        expect(textNode.props.allowFontScaling).not.toBe(false);
      }
    }
  });

  it('keeps repeated shortcut taps on the same explicit destination', () => {
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    fireEvent.press(screen.getByTestId('nurse-home-new-report'));
    fireEvent.press(screen.getByTestId('nurse-home-new-report'));
    expect(mockRootNavigate.mock.calls.map(call => call[0])).toEqual([
      'newDeclaration',
      'newDeclaration',
    ]);
  });

  it.each(['fr', 'en', 'ar'] as const)('renders urgent action with localized content for %s', (locale) => {
    setLocale(locale);
    const screen = render(
      <ThemeProvider>
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByText(t('nurse.home.urgentTitle', locale))).toBeTruthy();
    expect(screen.getByTestId('nurse-home-prototype-disclaimer')).toBeTruthy();
    expect(screen.getByText(t('nurse.home.disclaimer', locale))).toBeTruthy();
    expect(screen.getByText(t('nurse.home.subtitle', locale))).toBeTruthy();
  });

  it.each(['light', 'dark'] as const)('retains the themed Home shell in %s mode', (mode) => {
    const screen = render(
      <ThemeProvider>
        <SetThemeMode mode={mode} />
        <NurseHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('nurse-home-screen')).toBeTruthy();
    expect(screen.getByTestId('nurse-home-urgent-cta')).toBeTruthy();
  });

  it('keeps clinician home copy distinct and preserves role exit controls', () => {
    useDemoRoleStore.getState().setRole('oh_professional');
    const screen = render(
      <ThemeProvider>
        <ClinicianModeHomeScreen />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('clinician-mode-open-queue')).toBeTruthy();
    expect(screen.getByText(t('nurse.clinician.queueDescription', 'fr'))).toBeTruthy();
    expect(screen.queryByText(t('nurse.clinician.description', 'fr'), { exact: false })).toBeTruthy();
    expect(screen.queryByTestId('nurse-home-my-favorites')).toBeNull();
    expect(screen.getByTestId('clinician-mode-exit')).toBeTruthy();
    fireEvent.press(screen.getByTestId('clinician-mode-academy'));
    expect(mockNavigate).toHaveBeenCalledWith('academy');
  });

  it('navigates from NurseCareHubScreen when hosted directly on the root stack and formats approximate precision ranges', async () => {
    mockHasParent = false;
    await core.initializeDatabase();
    const dbSpy = jest.spyOn(core.getDatabase(), 'listNurseIncidents').mockResolvedValue([
      {
        id: 4,
        owner_user_id: 1,
        is_synthetic: 1,
        idempotency_key: 'test-nurse-care-hub-4',
        incident_date: null,
        incident_time: null,
        incident_date_precision: 'approximate',
        incident_date_start: '2026-12-03',
        incident_date_end: '2026-12-04',
        incident_time_precision: 'approximate',
        incident_time_start: '23:10',
        incident_time_end: '01:20',
        circumstances_certainty: 'partial',
        timezone_id: 'UTC',
        timezone_offset_minutes: 0,
        exposure_type: 'percutaneous_exposure',
        anatomical_location: 'finger',
        device_or_mechanism: 'hollow_bore_needle',
        nursing_activity: 'patient_care',
        circumstances: null,
        source_context_status: 'unspecified',
        source_context_ref: null,
        first_aid_steps_json: '[]',
        status: 'recorded',
        created_at: '2026-12-09T10:00:00.000Z',
        updated_at: '2026-12-09T10:00:00.000Z',
      },
    ]);

    try {
      const screen = render(
        <ThemeProvider>
          <NurseCareHubScreen />
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByTestId('nurse-incident-record-4')).toBeTruthy();
      });

      expect(screen.getByText(/Approx\. .*23:10–01:20/)).toBeTruthy();

      fireEvent.press(screen.getByTestId('nurse-incident-record-4'));
      expect(mockNavigate).toHaveBeenCalledWith('nurseIncidentDetail', { incidentId: 4 });

      fireEvent.press(screen.getByTestId('nurse-care-new-record'));
      expect(mockDispatch).toHaveBeenCalledTimes(1);
    } finally {
      dbSpy.mockRestore();
      resetDatabaseForTesting();
    }
  });

  it('virtualizes growing NurseCareHubScreen incident records with FlatList, supports retry recovery, and preserves N1 font scaling and Arabic RTL', async () => {
    mockHasParent = false;
    await core.initializeDatabase();
    const database = core.getDatabase();
    const manyRecords: core.NurseIncident[] = Array.from({ length: 25 }, (_, index) => {
      const id = index + 1;
      return {
        id,
        owner_user_id: 1,
        is_synthetic: 1,
        idempotency_key: `n4-care-${id}`,
        incident_date: '2026-12-08',
        incident_time: '09:30',
        incident_date_precision: 'exact',
        incident_date_start: '2026-12-08',
        incident_date_end: '2026-12-08',
        incident_time_precision: 'exact',
        incident_time_start: '09:30',
        incident_time_end: '09:30',
        circumstances_certainty: 'known',
        timezone_id: 'UTC',
        timezone_offset_minutes: 0,
        exposure_type: 'percutaneous_exposure',
        anatomical_location: 'finger',
        device_or_mechanism: 'hollow_bore_needle',
        nursing_activity: 'patient_care',
        circumstances: `Record ${id}`,
        source_context_status: 'not_recorded',
        source_context_ref: null,
        first_aid_steps_json: '[]',
        status: id % 2 === 0 ? 'draft' : 'recorded',
        created_at: '2026-12-08T09:30:00.000Z',
        updated_at: '2026-12-08T09:30:00.000Z',
      };
    });

    const listSpy = jest
      .spyOn(database, 'listNurseIncidents')
      .mockRejectedValueOnce(new Error('SQLite list fault'))
      .mockResolvedValue(manyRecords);

    try {
      const screen = render(
        <ThemeProvider>
          <NurseCareHubScreen />
        </ThemeProvider>,
      );

      expect(await screen.findByTestId('nurse-care-retry')).toBeTruthy();
      expect(screen.getByText(t('nurse.care.loadError', 'fr'))).toBeTruthy();

      await act(async () => {
        fireEvent.press(screen.getByTestId('nurse-care-retry'));
      });

      await waitFor(() => {
        expect(screen.getByTestId('nurse-incident-record-1')).toBeTruthy();
      });

      const list = screen.getByTestId('nurse-care-records-list');
      expect(screen.UNSAFE_getByType(FlatList)).toBeTruthy();
      expect(list.props.data).toHaveLength(25);
      expect(list.props.initialNumToRender).toBe(12);
      expect(list.props.getItemLayout).toBeUndefined();
      expect(manyRecords.map((item, idx) => list.props.keyExtractor(item, idx)))
        .toEqual(manyRecords.map((item) => String(item.id)));

      fireEvent.press(screen.getByTestId('nurse-incident-record-1'));
      expect(mockNavigate).toHaveBeenCalledWith('nurseIncidentDetail', { incidentId: 1 });
      screen.unmount();

      // Arabic RTL + N1 font scaling verification
      setLocale('ar');
      const arScreen = render(
        <ThemeProvider>
          <NurseCareHubScreen />
        </ThemeProvider>,
      );
      const arRow = await arScreen.findByTestId('nurse-incident-record-1');
      expect(StyleSheet.flatten(arRow.props.style).flexDirection).toBe('row-reverse');
      for (const textNode of arScreen.UNSAFE_getAllByType(Text)) {
        expect(textNode.props.allowFontScaling).not.toBe(false);
      }
      arScreen.unmount();
    } finally {
      listSpy.mockRestore();
      resetDatabaseForTesting();
    }
  });
});
