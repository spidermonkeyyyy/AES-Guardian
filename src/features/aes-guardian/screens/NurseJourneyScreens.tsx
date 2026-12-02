import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppState,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../../../components/AppText';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { CircleProgress } from '../../../components/saved/CircleProgress';
import { AppIcon, type AppIconName } from '../../../components/AppIcon';
import {
  canAccessClinicianCare,
  canAccessNurseWorkspace,
  getDatabase,
  useDemoRoleStore,
  type NurseIncident,
  type NurseFirstAidStepRecord,
  type FollowUpReminder,
} from '../../../core';
import { CLINICAL_PROTOCOL_CONFIG } from '../config/clinicalProtocolConfig';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { resolveFollowUpReminderNavigation } from '../navigation/notification-navigation-resolver';
import type { RootStackParamList } from '../../../navigation/routes';
import type { AesGuardianTabParamList } from '../../../navigation/AesGuardianTabNavigator';

type TabNavigation = BottomTabNavigationProp<AesGuardianTabParamList>;
type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

interface ActionCardProps {
  icon: AppIconName;
  title: string;
  description: string;
  onPress: () => void;
  testID: string;
}

function ActionCard({ icon, title, description, onPress, testID }: ActionCardProps) {
  const palette = useAesThemePalette();
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress}
      activeOpacity={0.82}
      style={[styles.actionCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
      testID={testID}
    >
      <AppIcon name={icon} size={22} color={palette.accentGreen} />
      <View style={styles.actionCopy}>
        <AppText style={[styles.actionTitle, { color: palette.textPrimary }]}>{title}</AppText>
        <AppText style={[styles.actionDescription, { color: palette.textSecondary }]}>{description}</AppText>
      </View>
      <AppIcon name="forward-chevron" size={18} color={palette.textSecondary} decorative />
    </TouchableOpacity>
  );
}

export const NurseHomeScreen: React.FC = () => {
  const tabNavigation = useNavigation<TabNavigation>();
  const rootNavigation = tabNavigation.getParent<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const [dueReminders, setDueReminders] = useState<FollowUpReminder[]>([]);
  const [reminderLoadError, setReminderLoadError] = useState(false);
  const reminderRequest = useRef(0);
  const nurseId = activeContext.userId;
  const canLoadReminders = canAccessNurseWorkspace(activeContext) && typeof nurseId === 'number';

  useEffect(() => {
    const request = ++reminderRequest.current;
    if (!canLoadReminders || nurseId == null) {
      setDueReminders([]);
      setReminderLoadError(false);
      return () => { reminderRequest.current += 1; };
    }
    let db: ReturnType<typeof getDatabase>;
    try {
      db = getDatabase();
    } catch {
      setDueReminders([]);
      setReminderLoadError(false);
      return () => { reminderRequest.current += 1; };
    }
    void db.refreshFollowUpReminders(nurseId).then(reminders => {
      const current = useDemoRoleStore.getState().activeContext;
      if (request === reminderRequest.current && current.userId === nurseId && canAccessNurseWorkspace(current)) {
        setDueReminders(reminders);
        setReminderLoadError(false);
      }
    }).catch(() => {
      if (request === reminderRequest.current) {
        setDueReminders([]);
        setReminderLoadError(true);
      }
    });
    return () => { reminderRequest.current += 1; };
  }, [canLoadReminders, nurseId, activeContext.role]);

  const openReminder = async (reminderId: number) => {
    const currentContext = useDemoRoleStore.getState().activeContext;
    try {
      const result = await resolveFollowUpReminderNavigation(reminderId, currentContext, getDatabase());
      if (result.status !== 'success') {
        setReminderLoadError(true);
        return;
      }
      const latestContext = useDemoRoleStore.getState().activeContext;
      if (
        latestContext.userId !== currentContext.userId ||
        latestContext.role !== currentContext.role ||
        !canAccessNurseWorkspace(latestContext)
      ) return;
      if (!rootNavigation) return;
      rootNavigation.navigate('personalCare');
      if (currentContext.userId != null) {
        await getDatabase().markFollowUpReminderRead(reminderId, currentContext.userId);
      }
    } catch {
      setReminderLoadError(true);
    }
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-home-screen">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.home.title', locale)}
        </AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.home.subtitle', locale)}
        </AppText>
        {dueReminders.length > 0 ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={t('care.reminder.title', locale)}
            onPress={() => void openReminder(dueReminders[0].id)}
            style={[styles.actionCard, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}
            testID="nurse-home-follow-up-reminder"
          >
            <AppText style={[styles.actionTitle, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.reminder.title', locale)}
            </AppText>
            <AppText style={[styles.actionDescription, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
              {t(`care.reminder.${dueReminders[0].category}`, locale)}
            </AppText>
          </TouchableOpacity>
        ) : null}
        {reminderLoadError ? (
          <AppText accessibilityRole="alert" style={[styles.actionDescription, { color: palette.banners.error.text }]}>
            {t('care.followup.loadError', locale)}
          </AppText>
        ) : null}

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('nurse.home.urgentTitle', locale)}
          accessibilityHint={t('nurse.home.urgentDescription', locale)}
          onPress={() => rootNavigation?.navigate('urgentFirstAid')}
          activeOpacity={0.82}
          style={[styles.urgentCard, { backgroundColor: palette.primaryAction, flexDirection: getLayoutRowDirection(direction) }]}
          testID="nurse-home-urgent-cta"
        >
          <AppIcon name="alert-triangle" size={28} color={palette.textInverse} decorative />
          <View style={styles.urgentCopy}>
            <AppText style={[styles.urgentTitle, { color: palette.textInverse, textAlign: getLayoutTextAlign(direction) }]}>
              {t('nurse.home.urgentTitle', locale)}
            </AppText>
            <AppText style={[styles.urgentDescription, { color: palette.textInverse, textAlign: getLayoutTextAlign(direction) }]}>
              {t('nurse.home.urgentDescription', locale)}
            </AppText>
          </View>
          <AppIcon name="forward-chevron" size={22} color={palette.textInverse} decorative />
        </TouchableOpacity>

        <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.home.quickAccess', locale)}
        </AppText>
        <ActionCard
          icon="book"
          title={t('navigation.tab.education', locale)}
          description={t('nurse.education.description', locale)}
          onPress={() => tabNavigation.navigate('education')}
          testID="nurse-home-education"
        />
        <ActionCard
          icon="document-add"
          title={t('navigation.tab.report', locale)}
          description={t('nurse.report.description', locale)}
          onPress={() => tabNavigation.navigate('report')}
          testID="nurse-home-report"
        />
        <ActionCard
          icon="activity"
          title={t('navigation.tab.care', locale)}
          description={t('nurse.care.description', locale)}
          onPress={() => tabNavigation.navigate('care')}
          testID="nurse-home-care"
        />
        <AppText
          style={[styles.disclaimer, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}
          testID="nurse-home-prototype-disclaimer"
        >
          {t('nurse.home.disclaimer', locale)}
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
};

export const NurseReportScreen: React.FC = () => {
  const navigation = useNavigation<TabNavigation>();
  const rootNavigation = navigation.getParent<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-report-screen">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.report.title', locale)}
        </AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.report.description', locale)}
        </AppText>
        <ActionCard
          icon="alert-triangle"
          title={t('nurse.home.urgentTitle', locale)}
          description={t('nurse.home.urgentDescription', locale)}
          onPress={() => rootNavigation?.navigate('urgentFirstAid')}
          testID="nurse-report-urgent-entry"
        />
        <ActionCard
          icon="document-add"
          title={t('nurse.report.captureTitle', locale)}
          description={t('nurse.report.captureDescription', locale)}
          onPress={() => rootNavigation?.navigate('incidentCapture')}
          testID="nurse-report-capture-entry"
        />
        <AppText style={[styles.disclaimer, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.home.disclaimer', locale)}
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
};

export const NurseEducationHomeScreen: React.FC = () => {
  const navigation = useNavigation<TabNavigation>();
  const rootNavigation = navigation.getParent<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-education-screen">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.education.title', locale)}
        </AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.education.description', locale)}
        </AppText>
        <View style={[styles.notice, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}>
          <AppText style={[styles.noticeText, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('nurse.education.reviewNotice', locale)}
          </AppText>
        </View>
        <ActionCard
          icon="book-open"
          title={t('nurse.education.glossaryTitle', locale)}
          description={t('nurse.education.glossaryDescription', locale)}
          onPress={() => rootNavigation?.navigate('helpGlossary', { initialSection: 'glossary' })}
          testID="nurse-education-glossary"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export const NurseCareHubScreen: React.FC = () => {
  const navigation = useNavigation<TabNavigation>();
  const rootNavigation = navigation.getParent<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const focused = useIsFocused();
  const { activeContext } = useDemoRoleStore();
  const [records, setRecords] = useState<NurseIncident[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);
  const allowed = canAccessNurseWorkspace(activeContext) && typeof activeContext.userId === 'number';

  const loadRecords = useCallback(async () => {
    const request = ++requestId.current;
    if (!allowed || activeContext.userId == null) {
      setRecords([]);
      setLoadError(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError(false);
    try {
      const result = await getDatabase().listNurseIncidents(activeContext.userId);
      if (request === requestId.current && canAccessNurseWorkspace(useDemoRoleStore.getState().activeContext)) {
        setRecords(result);
      }
    } catch {
      if (request === requestId.current) setLoadError(true);
    } finally {
      if (request === requestId.current) setLoading(false);
    }
  }, [activeContext.role, activeContext.userId, allowed]);

  useEffect(() => {
    if (focused) void loadRecords();
    return () => {
      requestId.current += 1;
    };
  }, [focused, loadRecords]);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="nurse-care-screen">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.care.title', locale)}
        </AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.care.description', locale)}
        </AppText>
        <View style={[styles.notice, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}>
          <AppText style={[styles.noticeText, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('nurse.care.orientation', locale)}
          </AppText>
        </View>
        <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.care.recordsTitle', locale)}
        </AppText>
        {loading ? (
          <AppText style={[styles.stateText, { color: palette.textSecondary }]} accessibilityRole="alert">
            {t('app.loading', locale)}
          </AppText>
        ) : loadError ? (
          <AppText style={[styles.stateText, { color: palette.banners.error.text }]} accessibilityRole="alert">
            {t('nurse.care.loadError', locale)}
          </AppText>
        ) : records.length === 0 ? (
          <AppText style={[styles.stateText, { color: palette.textSecondary }]}>
            {t('nurse.care.empty', locale)}
          </AppText>
        ) : records.map((record) => (
          <View key={record.id} style={[styles.recordRow, { backgroundColor: palette.surface, borderColor: palette.borderSubdued, flexDirection: getLayoutRowDirection(direction) }]}>
            <View style={styles.actionCopy}>
              <AppText style={[styles.actionTitle, { color: palette.textPrimary }]}>
                {t('nurse.care.recorded', locale)}
              </AppText>
              <AppText style={[styles.actionDescription, { color: palette.textSecondary }]}>
                {record.incident_date}
              </AppText>
            </View>
            <AppText style={[styles.recordStatus, { color: palette.accentGreen }]}>
              {record.status === 'recorded'
                ? t('nurse.care.savedLocally', locale)
                : t('incident.draft', locale)}
            </AppText>
          </View>
        ))}
        {allowed ? (
          <ActionCard
            icon="document-add"
            title={t('nurse.report.captureTitle', locale)}
            description={t('nurse.report.captureDescription', locale)}
            onPress={() => rootNavigation?.navigate('incidentCapture')}
            testID="nurse-care-new-record"
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

export const UrgentFirstAidScreen: React.FC = () => {
  const navigation = useNavigation<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const [steps, setSteps] = useState<NurseFirstAidStepRecord[]>(() =>
    (['wash', 'rinse', 'antiseptic'] as const).map(step => ({
      step,
      status: 'not_completed',
      recordedAt: new Date().toISOString(),
    })),
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds);
  const [running, setRunning] = useState(false);
  const [interrupted, setInterrupted] = useState(false);
  const timerEndAt = useRef<number | null>(null);

  useEffect(() => {
    if (!running || timerEndAt.current == null) return undefined;
    const timer = setInterval(() => {
      const next = Math.max(0, Math.ceil((timerEndAt.current! - Date.now()) / 1000));
      setRemainingSeconds(next);
      if (next === 0) {
        timerEndAt.current = null;
        setRunning(false);
      }
    }, 250);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state !== 'active' && timerEndAt.current != null) {
        setRemainingSeconds(Math.max(0, Math.ceil((timerEndAt.current - Date.now()) / 1000)));
        timerEndAt.current = null;
        setRunning(false);
        setInterrupted(true);
      }
    });
    return () => subscription.remove();
  }, []);

  const chooseStepState = (step: NurseFirstAidStepRecord['step'], status: NurseFirstAidStepRecord['status']) => {
    const timestamp = new Date().toISOString();
    setSteps(current => current.map(item => item.step === step
      ? { step, status, recordedAt: timestamp }
      : item));
  };
  const timerLabel = `${String(Math.floor(remainingSeconds / 60)).padStart(2, '0')}:${String(remainingSeconds % 60).padStart(2, '0')}`;
  const startTimer = () => {
    timerEndAt.current = Date.now() + remainingSeconds * 1000;
    setInterrupted(false);
    setRunning(true);
  };
  const pauseTimer = () => {
    if (timerEndAt.current != null) {
      setRemainingSeconds(Math.max(0, Math.ceil((timerEndAt.current - Date.now()) / 1000)));
    }
    timerEndAt.current = null;
    setRunning(false);
  };
  const resetTimer = () => {
    timerEndAt.current = null;
    setRunning(false);
    setInterrupted(false);
    setRemainingSeconds(CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="urgent-first-aid-screen">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.pageTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.urgent.title', locale)}
        </AppText>
        <View style={[styles.notice, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}>
          <AppText accessibilityRole="alert" style={[styles.urgentTitle, { color: palette.banners.warning.text, textAlign: getLayoutTextAlign(direction) }]} testID="urgent-first-aid-do-not-squeeze">
            {t('nurse.urgent.doNotSqueeze', locale)}
          </AppText>
          <AppText style={[styles.noticeText, { color: palette.banners.warning.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('nurse.urgent.pendingDisclaimer', locale)}
          </AppText>
        </View>
        {([
          ['wash', 'nurse.urgent.wash'],
          ['rinse', 'nurse.urgent.rinse'],
          ['antiseptic', 'nurse.urgent.antiseptic'],
        ] as const).map(([step, labelKey]) => (
          <View key={step} style={[styles.checklistItem, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
            <AppText style={[styles.actionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t(labelKey, locale)}
            </AppText>
            <View style={[styles.checklistActions, { flexDirection: getLayoutRowDirection(direction) }]}>
              {(['completed', 'not_completed'] as const).map(status => {
                const selected = steps.find(item => item.step === step)?.status === status;
                const statusLabel = t(
                  status === 'completed' ? 'nurse.urgent.completed' : 'nurse.urgent.notCompleted',
                  locale,
                );
                return (
                  <TouchableOpacity
                    key={status}
                    accessibilityRole="button"
                    accessibilityLabel={`${t(labelKey, locale)}: ${statusLabel}`}
                    accessibilityState={{ selected }}
                    onPress={() => chooseStepState(step, status)}
                    style={[styles.checklistButton, {
                      backgroundColor: selected ? palette.primaryAction : palette.surface,
                      borderColor: palette.borderSubdued,
                    }]}
                    testID={`urgent-checklist-${step}-${status}`}
                  >
                    {selected ? <AnimatedAppIcon name="check" size={16} color={palette.textInverse} animationName="check-draw" active /> : null}
                    <AppText style={{ color: selected ? palette.textInverse : palette.textPrimary }}>
                      {t(status === 'completed' ? 'nurse.urgent.completed' : 'nurse.urgent.notCompleted', locale)}
                    </AppText>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}
        <View style={[styles.notice, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}>
          <AppText style={[styles.actionTitle, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('nurse.urgent.timerTitle', locale)}
          </AppText>
          <AppText style={[styles.noticeText, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('nurse.urgent.timerDisclaimer', locale)}
          </AppText>
          <View style={styles.timer}>
            <CircleProgress
              value={CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds - remainingSeconds}
              maxValue={CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds}
              size={76}
              strokeWidth={6}
              accessibilityLabel={t('nurse.urgent.timerTitle', locale)}
              accessibilityValueText={timerLabel}
              testID="urgent-first-aid-timer-progress"
            />
            <AppText
              accessibilityLabel={t('nurse.urgent.timerTitle', locale)}
              style={[styles.timerValue, { color: palette.textPrimary }]}
              testID="urgent-first-aid-timer-value"
            >
              {timerLabel}
            </AppText>
          </View>
          {interrupted ? (
            <AppText accessibilityRole="alert" style={[styles.noticeText, { color: palette.banners.warning.text }]}>
              {t('nurse.urgent.timerInterrupted', locale)}
            </AppText>
          ) : null}
          <View style={[styles.checklistActions, { flexDirection: getLayoutRowDirection(direction) }]}>
            <TouchableOpacity accessibilityRole="button" onPress={running ? pauseTimer : startTimer} style={[styles.checklistButton, { backgroundColor: palette.primaryAction }]} testID="urgent-timer-toggle">
              <AppText style={{ color: palette.textInverse }}>{t(running ? 'nurse.urgent.pause' : 'nurse.urgent.start', locale)}</AppText>
            </TouchableOpacity>
            <TouchableOpacity accessibilityRole="button" onPress={resetTimer} style={[styles.checklistButton, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]} testID="urgent-timer-reset">
              <AppText style={{ color: palette.textPrimary }}>{t('nurse.urgent.reset', locale)}</AppText>
            </TouchableOpacity>
          </View>
        </View>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.urgent.contact', locale)}
        </AppText>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('incident.save', locale)}
          onPress={() => navigation.navigate('incidentCapture', { firstAidSteps: steps })}
          style={[styles.secondaryButton, { backgroundColor: palette.primaryAction, borderColor: palette.primaryAction }]}
          testID="urgent-first-aid-record"
        >
          <AppText style={[styles.actionTitle, { color: palette.textInverse }]}>{t('incident.save', locale)}</AppText>
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('nurse.care.title', locale)}
          onPress={() => navigation.navigate('personalCare')}
          style={[styles.secondaryButton, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
          testID="urgent-first-aid-care"
        >
          <AppText style={[styles.actionTitle, { color: palette.textPrimary }]}>{t('nurse.care.title', locale)}</AppText>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export const ClinicianModeHomeScreen: React.FC = () => {
  const navigation = useNavigation<RootNavigation>();
  const locale = useLocale();
  const palette = useAesThemePalette();
  const { activeContext, setRole } = useDemoRoleStore();
  const allowed = canAccessClinicianCare(activeContext);

  if (!allowed) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="clinician-mode-restricted">
        <AppText style={[styles.pageTitle, { color: palette.textPrimary }]}>{t('role.accessDenied', locale)}</AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="clinician-mode-home">
      <View style={styles.content}>
        <AppText style={[styles.pageTitle, { color: palette.textPrimary }]}>{t('nurse.clinician.title', locale)}</AppText>
        <AppText style={[styles.pageSubtitle, { color: palette.textSecondary }]}>{t('nurse.clinician.description', locale)}</AppText>
        <ActionCard
          icon="activity"
          title={t('nurse.clinician.openQueue', locale)}
          description={t('nurse.clinician.queueDescription', locale)}
          onPress={() => {
            if (canAccessClinicianCare(useDemoRoleStore.getState().activeContext)) {
              navigation.navigate('clinicianCareQueue');
            }
          }}
          testID="clinician-mode-open-queue"
        />
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('nurse.clinician.exit', locale)}
          onPress={() => setRole('exposed_professional')}
          style={[styles.secondaryButton, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
          testID="clinician-mode-exit"
        >
          <AppText style={[styles.actionTitle, { color: palette.textPrimary }]}>{t('nurse.clinician.exit', locale)}</AppText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export const AesGuardianWorkspaceScreen = NurseHomeScreen;

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 14, paddingBottom: 36 },
  pageTitle: { fontSize: 26, fontWeight: '700', lineHeight: 34 },
  pageSubtitle: { fontSize: 15, lineHeight: 22 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 10 },
  urgentCard: {
    minHeight: 116,
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    gap: 14,
    marginVertical: 8,
  },
  urgentCopy: { flex: 1, gap: 6 },
  urgentTitle: { fontSize: 18, fontWeight: '700', lineHeight: 24 },
  urgentDescription: { fontSize: 14, lineHeight: 20 },
  actionCard: {
    minHeight: 76,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  actionCopy: { flex: 1, gap: 3 },
  actionTitle: { fontSize: 15, fontWeight: '700', lineHeight: 21 },
  actionDescription: { fontSize: 13, lineHeight: 19 },
  disclaimer: { fontSize: 12, lineHeight: 18, marginTop: 8 },
  notice: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 8, marginVertical: 6 },
  noticeText: { fontSize: 14, lineHeight: 21 },
  stateText: { fontSize: 14, lineHeight: 21, paddingVertical: 10 },
  recordRow: { minHeight: 68, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, padding: 14, alignItems: 'center', gap: 10 },
  recordStatus: { fontSize: 12, fontWeight: '600' },
  checklistItem: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 12 },
  checklistActions: { alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  checklistButton: { minHeight: 48, minWidth: 112, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 6 },
  timer: { alignSelf: 'center', alignItems: 'center', justifyContent: 'center', minHeight: 92 },
  timerValue: { fontSize: 25, fontVariant: ['tabular-nums'], fontWeight: '700', position: 'absolute' },
  secondaryButton: { minHeight: 52, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16 },
});
