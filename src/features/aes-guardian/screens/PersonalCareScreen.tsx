import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AesDatePicker } from '../../../components/saved/AesDatePicker';
import { AesEventTimeline } from '../../../components/saved/AesEventTimeline';
import AppText from '../../../components/AppText';
import { AesButton, AesCard } from '../components';
import {
  canAccessNurseWorkspace,
  getDatabase,
  useDemoRoleStore,
  type FollowUpMilestone,
  type FollowUpReminder,
  type NurseCarePlanProjection,
  type NurseIncident,
} from '../../../core';
import {
  formatIsoDateForLocale,
  formatLocalIsoDate,
} from '../../../components/saved/dateOnly';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { AesGuardianTabParamList } from '../../../navigation/AesGuardianTabNavigator';
import type { RootStackParamList } from '../../../navigation/routes';

type TabNavigation = BottomTabNavigationProp<AesGuardianTabParamList>;
type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

interface PersonalCareScreenProps {
  includeBottomSafeArea?: boolean;
}

function milestoneTitle(code: FollowUpMilestone['milestone_code'], locale: ReturnType<typeof useLocale>): string {
  return t(`care.milestone.${code}`, locale);
}

function milestoneStatus(status: FollowUpMilestone['status'], locale: ReturnType<typeof useLocale>): string {
  const key = status === 'not_applicable'
    ? 'care.milestone.notApplicable'
    : `care.milestone.${status}` as const;
  return t(key, locale);
}

export const PersonalCareScreen: React.FC<PersonalCareScreenProps> = ({
  includeBottomSafeArea = true,
}) => {
  const navigation = useNavigation<TabNavigation>();
  const rootNavigation = navigation.getParent<RootNavigation>();
  const focused = useIsFocused();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const userId = activeContext.userId;
  const allowed = canAccessNurseWorkspace(activeContext) && typeof userId === 'number';
  const [incidents, setIncidents] = useState<NurseIncident[]>([]);
  const [plans, setPlans] = useState<NurseCarePlanProjection[]>([]);
  const [reminders, setReminders] = useState<FollowUpReminder[]>([]);
  const [consultationDates, setConsultationDates] = useState<Record<number, string>>({});
  const [error, setError] = useState(false);
  const [actionError, setActionError] = useState(false);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  const loadCare = useCallback(async () => {
    const request = ++requestId.current;
    if (!allowed || userId == null) {
      setIncidents([]);
      setPlans([]);
      setReminders([]);
      setError(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    try {
      const db = getDatabase();
      const [nextIncidents, nextPlans, nextReminders] = await Promise.all([
        db.listNurseIncidents(userId),
        db.listNurseCarePlans(userId),
        db.refreshFollowUpReminders(userId),
      ]);
      const current = useDemoRoleStore.getState().activeContext;
      if (request === requestId.current && current.userId === userId && canAccessNurseWorkspace(current)) {
        setIncidents(nextIncidents);
        setPlans(nextPlans);
        setReminders(nextReminders);
      }
    } catch {
      if (request === requestId.current) {
        setIncidents([]);
        setPlans([]);
        setReminders([]);
        setError(true);
      }
    } finally {
      if (request === requestId.current) setLoading(false);
    }
  }, [allowed, userId]);

  useEffect(() => {
    if (focused) void loadCare();
    return () => { requestId.current += 1; };
  }, [focused, loadCare, activeContext.role]);

  const saveConsultation = async (plan: NurseCarePlanProjection, status: 'pending' | 'yes' | 'no') => {
    if (!allowed || userId == null || useDemoRoleStore.getState().activeContext.userId !== userId) return;
    setActionError(false);
    try {
      const date = consultationDates[plan.id] ?? formatLocalIsoDate();
      await getDatabase().updateConsultationStatus(
        plan.id,
        userId!,
        status,
        status === 'pending' ? null : date,
      );
      await loadCare();
    } catch {
      setActionError(true);
    }
  };

  const saveJ0 = async (plan: NurseCarePlanProjection, status: 'pending' | 'completed' | 'not_applicable') => {
    if (!allowed || userId == null || useDemoRoleStore.getState().activeContext.userId !== userId) return;
    setActionError(false);
    try {
      await getDatabase().updateJ0SerologyStatus(
        plan.id,
        userId!,
        status,
        'nurse',
        status === 'completed' ? formatLocalIsoDate() : null,
      );
      await loadCare();
    } catch {
      setActionError(true);
    }
  };

  const planByIncident = new Map(plans.map(plan => [plan.incident_id, plan]));
  const timelineItems = plans.flatMap(plan => plan.milestones)
    .filter(item => item.status !== 'not_applicable')
    .map(item => ({
      id: `${item.care_plan_id}-${item.milestone_code}`,
      title: milestoneTitle(item.milestone_code, locale),
      subtitle: `${milestoneStatus(item.status, locale)}${item.milestone_code === 'J15' && !plans.find(plan => plan.id === item.care_plan_id)?.j15_indicated ? ` · ${t('care.j15.conditional', locale)}` : ''}`,
      dateLabel: item.target_date
        ? formatIsoDateForLocale(item.target_date, locale) ?? item.target_date
        : t('care.milestone.planned', locale),
      tone: item.status === 'completed' ? 'success' as const : 'info' as const,
      icon: item.status === 'completed' ? 'check' as const : 'clock' as const,
    }));

  return (
    <SafeAreaView
      edges={includeBottomSafeArea ? ['top', 'left', 'right', 'bottom'] : ['top', 'left', 'right']}
      style={[styles.screen, { backgroundColor: palette.canvas }]}
      testID="personal-care-screen"
    >
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.title, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('nurse.care.title', locale)}
        </AppText>
        <AesCard testID="care-orientation-card">
          <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
            {t('care.orientation.heading', locale)}
          </AppText>
          <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
            {t('care.orientation.body', locale)}
          </AppText>
          <AppText style={[styles.notice, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
            {t('care.orientation.inPersonOnly', locale)}
          </AppText>
        </AesCard>

        {error ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('care.followup.loadError', locale)}
          </AppText>
        ) : null}
        {loading ? (
          <AppText style={[styles.body, { color: palette.textSecondary }]}>{t('app.loading', locale)}</AppText>
        ) : null}

        {reminders.length > 0 ? (
          <AesCard testID="care-due-reminders">
            <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.reminder.title', locale)}
            </AppText>
            {reminders.map(reminder => (
              <AppText
                key={reminder.id}
                style={[styles.body, { color: reminder.category === 'overdue' ? palette.banners.warning.text : palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}
                testID={`care-reminder-${reminder.category}`}
              >
                {t(`care.reminder.${reminder.category}`, locale)}
              </AppText>
            ))}
          </AesCard>
        ) : null}

        <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.followup.heading', locale)}
        </AppText>
        {incidents.length === 0 && !loading && !error ? (
          <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
            {t('nurse.care.empty', locale)}
          </AppText>
        ) : null}
        {incidents.map(incident => {
          const plan = planByIncident.get(incident.id);
          return (
            <AesCard key={incident.id} testID={`personal-care-incident-${incident.id}`}>
              <View style={[styles.row, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                  {t('nurse.care.recorded', locale)}
                </AppText>
                <AppText style={[styles.date, { color: palette.textSecondary, writingDirection: 'ltr' }]}>
                  {incident.incident_date ?? '—'}
                </AppText>
              </View>
              {!plan ? (
                <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                  {t('care.followup.noPlan', locale)}
                </AppText>
              ) : (
                <>
                  <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                    {t('care.consultation.heading', locale)}
                  </AppText>
                  <AesDatePicker
                    value={consultationDates[plan.id] ?? plan.consultation_date ?? formatLocalIsoDate()}
                    onChange={value => setConsultationDates(current => ({ ...current, [plan.id]: value }))}
                    label={t('incident.date', locale)}
                    testID={`care-consultation-date-${plan.id}`}
                  />
                  <View style={[styles.buttonRow, { flexDirection: getLayoutRowDirection(direction) }]}>
                    <AesButton title={t('care.consultation.yes', locale)} onPress={() => void saveConsultation(plan, 'yes')} fullWidth={false} testID={`care-consult-yes-${plan.id}`} />
                    <AesButton title={t('care.consultation.no', locale)} onPress={() => void saveConsultation(plan, 'no')} variant="outline" fullWidth={false} testID={`care-consult-no-${plan.id}`} />
                    <AesButton title={t('care.consultation.pending', locale)} onPress={() => void saveConsultation(plan, 'pending')} variant="outline" fullWidth={false} testID={`care-consult-pending-${plan.id}`} />
                  </View>
                  {plan.consultation_provenance ? (
                    <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]} testID={`care-consult-provenance-${plan.id}`}>
                      {t(plan.consultation_provenance === 'clinician' ? 'care.consultation.provenanceClinician' : 'care.consultation.provenanceNurse', locale)}
                    </AppText>
                  ) : null}
                  <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                    {t('care.j0.heading', locale)}
                  </AppText>
                  <View style={[styles.buttonRow, { flexDirection: getLayoutRowDirection(direction) }]}>
                    <AesButton title={t('care.j0.completed', locale)} onPress={() => void saveJ0(plan, 'completed')} fullWidth={false} testID={`care-j0-completed-${plan.id}`} />
                    <AesButton title={t('care.j0.pending', locale)} onPress={() => void saveJ0(plan, 'pending')} variant="outline" fullWidth={false} testID={`care-j0-pending-${plan.id}`} />
                    <AesButton title={t('care.j0.notApplicable', locale)} onPress={() => void saveJ0(plan, 'not_applicable')} variant="outline" fullWidth={false} testID={`care-j0-na-${plan.id}`} />
                  </View>
                  <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]} testID={`care-j0-provenance-${plan.id}`}>
                    {plan.j0_provenance
                      ? t(plan.j0_provenance === 'clinician' ? 'care.consultation.provenanceClinician' : 'care.consultation.provenanceNurse', locale)
                      : t(`care.j0.${plan.j0_serology_status === 'not_applicable' ? 'notApplicable' : plan.j0_serology_status}`, locale)}
                  </AppText>
                  <AppText style={[styles.notice, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                    {plan.j15_indicated
                      ? t('care.j15.indicated', locale)
                      : t('care.j15.conditional', locale)}
                  </AppText>
                </>
              )}
            </AesCard>
          );
        })}
        <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.followup.heading', locale)}
        </AppText>
        {timelineItems.length ? (
          <AesEventTimeline items={timelineItems} testID="care-follow-up-timeline" />
        ) : (
          <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
            {t('care.followup.noPlan', locale)}
          </AppText>
        )}
        <AppText style={[styles.notice, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.reminder.backgroundNotice', locale)}
        </AppText>
        {actionError ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('care.followup.loadError', locale)}
          </AppText>
        ) : null}
        {allowed ? (
          <AesButton
            title={t('nurse.report.captureTitle', locale)}
            onPress={() => rootNavigation?.navigate('incidentCapture')}
            variant="green"
            testID="care-record-new-incident"
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 14, paddingBottom: 36 },
  title: { fontSize: 24, fontWeight: '700' },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginTop: 4 },
  body: { fontSize: 14, lineHeight: 21 },
  bodyEmphasis: { flex: 1, fontSize: 15, fontWeight: '600' },
  notice: { fontSize: 13, lineHeight: 19, marginTop: 8 },
  row: { alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  date: { writingDirection: 'ltr', fontVariant: ['tabular-nums'] },
  buttonRow: { gap: 8, flexWrap: 'wrap' },
});
