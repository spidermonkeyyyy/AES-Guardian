import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, Pressable, StyleSheet, Text } from 'react-native';
import { act, fireEvent, render, waitFor, within } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SanadPressable, { getSanadRippleConfig } from '../../../components/SanadPressable';
import { AppButton } from '../../../components/AppButton';
import { AesButton, AesScreenHeader } from '../components';
import { AccessScreen } from '../screens/AccessScreen';
import { NurseIncidentDetailScreen } from '../screens/NurseJourneyScreens';
import { PersonalCareScreen } from '../screens/PersonalCareScreen';
import { DeclarationDetailsScreen } from '../screens/DeclarationDetailsScreen';
import { NotificationCentreScreen } from '../screens/NotificationCentreScreen';
import { DirectionalStackBackButton } from '../../../navigation/DirectionalStackBackButton';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import { AesToastProvider } from '../../../components/saved/AesToast';
import { setLocale, t } from '../../../localization';
import {
  getDatabase,
  initializeDatabase,
  useAcademyAccessStore,
  useDemoRoleStore,
  type AesDeclaration,
  type NurseCarePlanProjection,
  type NurseIncident,
} from '../../../core';
import { resetDatabaseForTesting } from '../../../core/testing';
import { exportNurseIncidentPdf, shareSanadPdf } from '../incident-summary-pdf';
import { triggerTactileFeedback } from '../../../utils/haptics';

const { clearAllMockStores } = require('../../../../__mocks__/@op-engineering/op-sqlite');

jest.mock('../../../utils/haptics', () => ({
  triggerTactileFeedback: jest.fn(),
}));

jest.mock('../incident-summary-pdf', () => ({
  exportNurseIncidentPdf: jest.fn(),
  shareSanadPdf: jest.fn(),
}));

const mockNavigate = jest.fn();
const mockReplace = jest.fn();
const mockGoBack = jest.fn();
const mockSetOptions = jest.fn();
let mockCanGoBackValue = true;
let mockRouteParams: Record<string, unknown> = { incidentId: 101 };
let mockIsFocused = true;

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockNavigate,
      replace: mockReplace,
      goBack: mockGoBack,
      setOptions: mockSetOptions,
      canGoBack: () => mockCanGoBackValue,
      getParent: () => undefined,
    }),
    useRoute: () => ({
      params: mockRouteParams,
    }),
    useIsFocused: () => mockIsFocused,
  };
});

const INITIAL_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 24, left: 0, right: 0, bottom: 34 },
};

const ThemeModeSwitch: React.FC = () => {
  const { setThemeMode, isDark } = useTheme();
  return (
    <SanadPressable
      testID="n5-theme-toggle"
      onPress={() => setThemeMode(isDark ? 'light' : 'dark')}
    >
      <Text>{isDark ? 'dark' : 'light'}</Text>
    </SanadPressable>
  );
};

async function renderWithProviders(ui: React.ReactElement) {
  const rendered = render(
    <SafeAreaProvider initialMetrics={INITIAL_METRICS}>
      <ThemeProvider>
        <AesToastProvider>
          <ThemeModeSwitch />
          {ui}
        </AesToastProvider>
      </ThemeProvider>
    </SafeAreaProvider>,
  );
  await act(async () => {
    await Promise.resolve();
  });
  return rendered;
}

function findPressableByTestId(view: ReturnType<typeof render>, testID: string) {
  const match = view.UNSAFE_getAllByType(Pressable).find((node) => node.props.testID === testID);
  if (!match) {
    throw new Error(`Pressable with testID "${testID}" not found`);
  }
  return match;
}

describe('SANAD N5 — Interaction Quality, Touch Feedback & Navigation Polish', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    await AsyncStorage.clear();
    clearAllMockStores();
    resetDatabaseForTesting();
    setLocale('fr');
    mockCanGoBackValue = true;
    mockIsFocused = true;
    mockRouteParams = { incidentId: 101 };
    useAcademyAccessStore.getState().exitGuest();
    useDemoRoleStore.getState().setRole('exposed_professional');
    await initializeDatabase({ seedDemoScenario: false });
  });

  describe('Shared SanadPressable & button press/ripple semantics', () => {
    it('computes Light and Dark theme-aware Android ripple configs and suppresses them when disabled', () => {
      expect(getSanadRippleConfig({ isDark: false, tone: 'surface' })).toEqual({
        color: 'rgba(62, 39, 35, 0.10)',
        borderless: false,
        foreground: true,
      });
      expect(getSanadRippleConfig({ isDark: true, tone: 'surface' })).toEqual({
        color: 'rgba(255, 255, 255, 0.14)',
        borderless: false,
        foreground: true,
      });
      expect(getSanadRippleConfig({ isDark: false, tone: 'accent', radius: 24 })).toEqual({
        color: 'rgba(46, 125, 50, 0.14)',
        borderless: false,
        radius: 24,
        foreground: true,
      });
      expect(getSanadRippleConfig({ isDark: true, tone: 'inverse', borderless: true, radius: 24 })).toEqual({
        color: 'rgba(255, 255, 255, 0.22)',
        borderless: true,
        radius: 24,
        foreground: false,
      });
      expect(getSanadRippleConfig({ isDark: false, tone: 'surface', disabled: true })).toBeUndefined();
    });

    it('exposes flattenable style array, clipRipple overflow, pressed opacity, and disabled guard on SanadPressable', async () => {
      const onPress = jest.fn();
      const view = await renderWithProviders(
        <SanadPressable
          testID="n5-pressable"
          onPress={onPress}
          clipRipple
          pressedOpacity={0.75}
          disabledOpacity={0.45}
          rippleTone="accent"
        >
          <Text>Action</Text>
        </SanadPressable>,
      );

      const pressable = view.getByTestId('n5-pressable');
      const pressableNode = findPressableByTestId(view, 'n5-pressable');
      expect(StyleSheet.flatten(pressable.props.style)).toEqual(
        expect.objectContaining({ overflow: 'hidden' }),
      );
      expect(pressableNode.props.android_ripple).toEqual(
        expect.objectContaining({ color: 'rgba(46, 125, 50, 0.14)', foreground: true }),
      );

      fireEvent(pressable, 'pressIn');
      expect(StyleSheet.flatten(view.getByTestId('n5-pressable').props.style)).toEqual(
        expect.objectContaining({ opacity: 0.75 }),
      );

      fireEvent(pressable, 'pressOut');
      expect(StyleSheet.flatten(view.getByTestId('n5-pressable').props.style)?.opacity).toBeUndefined();

      fireEvent.press(pressable);
      expect(onPress).toHaveBeenCalledTimes(1);

      fireEvent.press(view.getByTestId('n5-theme-toggle'));
      expect(findPressableByTestId(view, 'n5-pressable').props.android_ripple).toEqual(
        expect.objectContaining({ color: 'rgba(129, 199, 132, 0.20)' }),
      );

      view.rerender(
        <SafeAreaProvider initialMetrics={INITIAL_METRICS}>
          <ThemeProvider>
            <AesToastProvider>
              <ThemeModeSwitch />
              <SanadPressable
                testID="n5-pressable"
                onPress={onPress}
                disabled
                disabledOpacity={0.45}
              >
                <Text>Action</Text>
              </SanadPressable>
            </AesToastProvider>
          </ThemeProvider>
        </SafeAreaProvider>,
      );

      const disabledNode = view.getByTestId('n5-pressable');
      expect(findPressableByTestId(view, 'n5-pressable').props.android_ripple).toBeUndefined();
      expect(disabledNode.props.accessibilityState).toEqual({ disabled: true });
      expect(StyleSheet.flatten(disabledNode.props.style)).toEqual(
        expect.objectContaining({ opacity: 0.45 }),
      );
      fireEvent.press(disabledNode);
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('configures ripple when enabled and suppresses ripple/press when AppButton or AesButton is disabled or loading', async () => {
      const appPress = jest.fn();
      const aesPress = jest.fn();
      const view = await renderWithProviders(
        <>
          <AppButton title="Actif" onPress={jest.fn()} variant="primary" testID="n5-app-enabled" />
          <AesButton title="Secondaire" onPress={jest.fn()} variant="outline" testID="n5-aes-enabled" />
          <AppButton title="Enregistrer" onPress={appPress} loading testID="n5-app-btn" />
          <AesButton title="Continuer" onPress={aesPress} disabled testID="n5-aes-btn" />
        </>,
      );

      expect(findPressableByTestId(view, 'n5-app-enabled').props.android_ripple).toEqual(
        expect.objectContaining({ color: 'rgba(255, 255, 255, 0.22)', foreground: true }),
      );
      expect(findPressableByTestId(view, 'n5-aes-enabled').props.android_ripple).toEqual(
        expect.objectContaining({ color: 'rgba(46, 125, 50, 0.14)', foreground: true }),
      );

      const appBtn = view.getByTestId('n5-app-btn');
      const aesBtn = view.getByTestId('n5-aes-btn');
      expect(findPressableByTestId(view, 'n5-app-btn').props.android_ripple).toBeUndefined();
      expect(findPressableByTestId(view, 'n5-aes-btn').props.android_ripple).toBeUndefined();
      expect(appBtn.props.accessibilityState).toEqual(expect.objectContaining({ disabled: true, busy: true }));
      expect(aesBtn.props.accessibilityState).toEqual(expect.objectContaining({ disabled: true }));

      fireEvent.press(appBtn);
      fireEvent.press(aesBtn);
      expect(appPress).not.toHaveBeenCalled();
      expect(aesPress).not.toHaveBeenCalled();
      expect(triggerTactileFeedback).not.toHaveBeenCalled();

      const aesText = view.getByText('Continuer');
      expect(aesText.props.allowFontScaling).not.toBe(false);
    });

    it('configures borderless circular ripple on AesScreenHeader and DirectionalStackBackButton in LTR and RTL', async () => {
      const onBack = jest.fn();
      setLocale('ar');
      const view = await renderWithProviders(
        <>
          <AesScreenHeader title="العنوان" onBack={onBack} testID="n5-header" />
          <DirectionalStackBackButton side="right" />
        </>,
      );

      const headerBack = within(view.getByTestId('n5-header-top-row')).getByRole('button');
      const headerPressable = view.UNSAFE_getAllByType(Pressable).find(
        (node) => node.props.accessibilityLabel === t('app.back', 'ar'),
      );
      expect(headerPressable?.props.android_ripple).toEqual(
        expect.objectContaining({ borderless: true, radius: 24 }),
      );

      const stackBack = view.getByTestId('stack-back-right');
      const stackPressable = findPressableByTestId(view, 'stack-back-right');
      expect(stackPressable.props.android_ripple).toEqual(
        expect.objectContaining({ borderless: true, radius: 24 }),
      );

      fireEvent.press(headerBack);
      fireEvent.press(stackBack);
      expect(onBack).toHaveBeenCalledTimes(1);
      expect(mockGoBack).toHaveBeenCalledTimes(1);
    });
  });

  describe('AccessScreen offline authentication clarity & back fallback', () => {
    it('shows honest inline offline notice in FR, EN, and AR RTL without sign-in dead-end button', async () => {
      const alertSpy = jest.spyOn(Alert, 'alert');
      setLocale('ar');
      const view = await renderWithProviders(<AccessScreen />);

      const notice = view.getByTestId('sanad-access-offline-notice');
      expect(notice.props.accessibilityRole).toBe('summary');
      expect(view.getByText(t('access.signInNoticeTitle', 'ar'))).toBeTruthy();
      expect(view.getByText(t('access.signInNoticeBody', 'ar'))).toBeTruthy();
      expect(view.queryByTestId('sanad-access-sign-in')).toBeNull();
      expect(alertSpy).not.toHaveBeenCalled();

      const arTitleStyle = StyleSheet.flatten(view.getByText(t('access.signInNoticeTitle', 'ar')).props.style);
      expect(arTitleStyle).toEqual(expect.objectContaining({ writingDirection: 'rtl', textAlign: 'right' }));

      // Dark mode banner semantics remain readable
      fireEvent.press(view.getByTestId('n5-theme-toggle'));
      expect(StyleSheet.flatten(view.getByTestId('sanad-access-offline-notice').props.style)).toEqual(
        expect.objectContaining({ backgroundColor: '#102A38', borderColor: '#64B5F6' }),
      );

      await act(async () => {
        setLocale('en');
      });
      expect(view.getByText(t('access.signInNoticeTitle', 'en'))).toBeTruthy();
      alertSpy.mockRestore();
    });

    it('falls back to aesSplash when AccessScreen has no prior back stack, and uses goBack when stack exists', async () => {
      mockCanGoBackValue = false;
      const view = await renderWithProviders(<AccessScreen />);
      const backButton = within(view.getByTestId('sanad-access-header-top-row')).getByRole('button');

      fireEvent.press(backButton);
      expect(mockReplace).toHaveBeenCalledWith('aesSplash');
      expect(mockGoBack).not.toHaveBeenCalled();

      mockCanGoBackValue = true;
      fireEvent.press(backButton);
      expect(mockGoBack).toHaveBeenCalledTimes(1);
    });
  });

  describe('NurseIncidentDetailScreen header, back fallback, retry recovery & PDF lock', () => {
    const sampleIncident: NurseIncident = {
      id: 101,
      owner_user_id: 1,
      is_synthetic: 1,
      idempotency_key: 'n5-inc-101',
      incident_date: '2026-12-01',
      incident_time: '09:30',
      incident_date_precision: 'exact',
      incident_date_start: null,
      incident_date_end: null,
      incident_time_precision: 'exact',
      incident_time_start: null,
      incident_time_end: null,
      circumstances_certainty: 'known',
      timezone_id: 'UTC',
      timezone_offset_minutes: 0,
      exposure_type: 'percutaneous_exposure',
      anatomical_location: null,
      device_or_mechanism: null,
      nursing_activity: null,
      circumstances: 'Piqûre lors du retrait du cathéter.',
      source_context_status: 'unknown',
      source_context_ref: null,
      first_aid_steps_json: '[]',
      status: 'recorded',
      created_at: '2026-12-01T10:00:00Z',
      updated_at: '2026-12-01T10:00:00Z',
    };

    it('renders visible AesScreenHeader back action and falls back to nurseIncidentList when stack is empty', async () => {
      const db = getDatabase();
      jest.spyOn(db, 'getNurseIncidentById').mockResolvedValue(sampleIncident);
      jest.spyOn(db, 'listNurseCarePlans').mockResolvedValue([]);
      mockCanGoBackValue = false;
      mockRouteParams = { incidentId: 101 };

      const view = await renderWithProviders(<NurseIncidentDetailScreen />);
      await waitFor(() => expect(view.getByText('#101', { exact: false })).toBeTruthy());

      const header = view.getByTestId('nurse-incident-detail-header');
      const backBtn = within(header).getByRole('button');
      fireEvent.press(backBtn);
      expect(mockNavigate).toHaveBeenCalledWith('nurseIncidentList');

      mockCanGoBackValue = true;
      fireEvent.press(backBtn);
      expect(mockGoBack).toHaveBeenCalledTimes(1);
    });

    it('recovers via nurse-incident-detail-retry after a load failure', async () => {
      const db = getDatabase();
      const getSpy = jest
        .spyOn(db, 'getNurseIncidentById')
        .mockRejectedValueOnce(new Error('sqlite busy'))
        .mockResolvedValueOnce(sampleIncident);
      jest.spyOn(db, 'listNurseCarePlans').mockResolvedValue([]);
      mockRouteParams = { incidentId: 101 };

      const view = await renderWithProviders(<NurseIncidentDetailScreen />);
      await waitFor(() => expect(view.getByTestId('nurse-incident-detail-retry')).toBeTruthy());

      const retryBtn = view.getByTestId('nurse-incident-detail-retry');
      expect(StyleSheet.flatten(retryBtn.props.style)).toEqual(
        expect.objectContaining({ minHeight: 52 }),
      );

      await act(async () => {
        fireEvent.press(retryBtn);
      });

      await waitFor(() => expect(view.getByText('#101', { exact: false })).toBeTruthy());
      expect(getSpy).toHaveBeenCalledTimes(2);
    });

    it('disables PDF export action with busy state and blocks double-tap while export is pending, with RTL/Dark support', async () => {
      setLocale('ar');
      const db = getDatabase();
      jest.spyOn(db, 'getNurseIncidentById').mockResolvedValue(sampleIncident);
      jest.spyOn(db, 'listNurseCarePlans').mockResolvedValue([]);
      jest.spyOn(db, 'getNurseIncidentExportSnapshot').mockResolvedValue({} as never);

      let resolvePdf!: (value: { filePath: string }) => void;
      (exportNurseIncidentPdf as jest.Mock).mockImplementation(
        () => new Promise<{ filePath: string }>((resolve) => {
          resolvePdf = resolve;
        }),
      );
      (shareSanadPdf as jest.Mock).mockResolvedValue(undefined);
      mockRouteParams = { incidentId: 101 };

      const view = await renderWithProviders(<NurseIncidentDetailScreen />);
      fireEvent.press(view.getByTestId('n5-theme-toggle'));
      await waitFor(() => expect(view.getByTestId('nurse-incident-export-pdf')).toBeTruthy());

      const exportBtn = view.getByTestId('nurse-incident-export-pdf');
      expect(findPressableByTestId(view, 'nurse-incident-export-pdf').props.android_ripple).toBeDefined();
      fireEvent.press(exportBtn);

      await waitFor(() => {
        const pendingBtn = view.getByTestId('nurse-incident-export-pdf');
        expect(pendingBtn.props.accessibilityState).toEqual({ disabled: true, busy: true });
        expect(findPressableByTestId(view, 'nurse-incident-export-pdf').props.android_ripple).toBeUndefined();
      });

      fireEvent.press(view.getByTestId('nurse-incident-export-pdf'));
      expect(exportNurseIncidentPdf).toHaveBeenCalledTimes(1);

      await act(async () => {
        resolvePdf({ filePath: '/tmp/incident-101.pdf' });
      });

      await waitFor(() => {
        expect(view.getByTestId('nurse-incident-export-pdf').props.accessibilityState).toEqual({
          disabled: false,
          busy: false,
        });
        expect(findPressableByTestId(view, 'nurse-incident-export-pdf').props.android_ripple).toBeDefined();
      });
      expect(shareSanadPdf).toHaveBeenCalledWith('/tmp/incident-101.pdf');
    });
  });

  describe('Nurse Care, Details, Help & Notifications interaction and hit-target polish', () => {
    it('prevents concurrent consultation updates and exposes busy/disabled feedback in PersonalCareScreen', async () => {
      const db = getDatabase();
      const carePlan: NurseCarePlanProjection = {
        id: 7,
        incident_id: 101,
        owner_user_id: 1,
        plan_version: '1',
        referent_type: 'occupational_health_physician',
        orientation_status: 'provided',
        consultation_occurred: 'pending',
        consultation_date: null,
        consultation_provenance: null,
        j0_serology_status: 'pending',
        j0_completed_at: null,
        j0_provenance: null,
        j15_indicated: 0,
        j15_condition_note: null,
        milestones: [{
          id: 8,
          care_plan_id: 7,
          milestone_code: 'J0',
          target_date: '2026-12-15',
          status: 'planned',
          completed_at: null,
          updated_by_role: null,
          updated_by_user_id: null,
          created_at: '2026-12-01T10:00:00Z',
          updated_at: '2026-12-01T10:00:00Z',
        }],
      };
      const recordedIncident: NurseIncident = {
        id: 101,
        owner_user_id: 1,
        is_synthetic: 1,
        idempotency_key: 'n5-inc-care-101',
        incident_date: '2026-12-01',
        incident_time: null,
        incident_date_precision: 'exact',
        incident_date_start: null,
        incident_date_end: null,
        incident_time_precision: 'unknown',
        incident_time_start: null,
        incident_time_end: null,
        circumstances_certainty: 'unknown',
        timezone_id: 'UTC',
        timezone_offset_minutes: 0,
        exposure_type: 'percutaneous_exposure',
        anatomical_location: null,
        device_or_mechanism: null,
        nursing_activity: null,
        circumstances: null,
        source_context_status: 'unknown',
        source_context_ref: null,
        first_aid_steps_json: '[]',
        status: 'recorded',
        created_at: '2026-12-01T10:00:00Z',
        updated_at: '2026-12-01T10:00:00Z',
      };

      jest.spyOn(db, 'listNurseIncidents').mockResolvedValue([recordedIncident]);
      jest.spyOn(db, 'listNurseCarePlans').mockResolvedValue([carePlan]);
      const refreshReminders = jest.spyOn(db, 'refreshFollowUpReminders').mockResolvedValue([]);

      let resolveUpdate!: () => void;
      const updateSpy = jest.spyOn(db, 'updateConsultationStatus').mockImplementation(
        () => new Promise<void>((resolve) => {
          resolveUpdate = resolve;
        }),
      );

      const view = await renderWithProviders(<PersonalCareScreen />);
      await waitFor(() => expect(view.getByTestId('care-consult-yes-7')).toBeTruthy());
      expect(refreshReminders).not.toHaveBeenCalled();
      expect(view.getByTestId('care-plan-schedule-unavailable-7')).toBeTruthy();
      expect(view.queryByTestId('personal-care-followup-summary-7')).toBeNull();
      expect(view.queryByText('2026-12-15')).toBeNull();

      fireEvent.press(view.getByTestId('care-consult-yes-7'));

      await waitFor(() => {
        expect(view.getByTestId('care-consult-yes-7').props.accessibilityState).toEqual(
          expect.objectContaining({ disabled: true, busy: true }),
        );
        expect(view.getByTestId('care-consult-no-7').props.accessibilityState).toEqual(
          expect.objectContaining({ disabled: true }),
        );
      });

      fireEvent.press(view.getByTestId('care-consult-no-7'));
      expect(updateSpy).toHaveBeenCalledTimes(1);

      await act(async () => {
        resolveUpdate();
      });

      await waitFor(() => {
        expect(view.getByTestId('care-consult-yes-7').props.accessibilityState).toEqual(
          expect.objectContaining({ disabled: false, busy: false }),
        );
      });
    });

    it('routes DeclarationDetailsScreen back fallback safely and enforces 48dp action heights', async () => {
      const db = getDatabase();
      const draftDeclaration: AesDeclaration = {
        id: 55,
        reference_number: 'AES-DRAFT-55',
        declared_by_user_id: 1,
        incident_date: '2026-12-01',
        created_at: '2026-12-01T10:00:00Z',
        updated_at: '2026-12-01T10:00:00Z',
        submitted_at: null,
        status: 'draft',
        incident_type: 'percutaneous_exposure',
        circumstances: null,
        exposure_description: 'Exposition percutanée',
        protective_measures_taken: 'Port de gants',
        department_code: 'URG',
        notes: null,
      };
      jest.spyOn(db, 'getDeclarationById').mockResolvedValue(draftDeclaration);
      jest.spyOn(db, 'getDeclarationReviewHistory').mockResolvedValue([]);
      jest.spyOn(db, 'getOhCoordinationByDeclaration').mockResolvedValue(null);
      mockCanGoBackValue = false;
      mockRouteParams = { declarationId: 55 };

      const view = await renderWithProviders(<DeclarationDetailsScreen />);
      await waitFor(() => expect(view.getByTestId('edit-draft-button')).toBeTruthy());

      expect(StyleSheet.flatten(view.getByTestId('edit-draft-button').props.style)).toEqual(
        expect.objectContaining({ minHeight: 48 }),
      );
      expect(view.getByTestId('tab-summary').props.accessibilityRole).toBe('tab');

      const backButtons = view.getAllByLabelText(t('app.back', 'fr'));
      fireEvent.press(backButtons[0]);
      expect(mockNavigate).toHaveBeenCalledWith('declarations');
    });

    it('enforces 48dp touch targets on NotificationCentre retry controls', async () => {
      const db = getDatabase();
      jest.spyOn(db, 'getNotifications').mockRejectedValueOnce(new Error('db read failed')).mockResolvedValueOnce([]);
      jest.spyOn(db, 'getUnreadNotificationCount').mockResolvedValue(0);

      const notifView = await renderWithProviders(<NotificationCentreScreen />);
      await waitFor(() => expect(notifView.getByTestId('notification-centre-retry')).toBeTruthy());

      const retryBtn = notifView.getByTestId('notification-centre-retry');
      expect(StyleSheet.flatten(retryBtn.props.style)).toEqual(
        expect.objectContaining({ minHeight: 48 }),
      );
      fireEvent.press(retryBtn);
      await waitFor(() => expect(db.getNotifications).toHaveBeenCalledTimes(2));
    });
  });
});
