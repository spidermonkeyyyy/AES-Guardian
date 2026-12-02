import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useIsFocused, useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AesDatePicker } from '../../../components/saved/AesDatePicker';
import { AesEventTimeline } from '../../../components/saved/AesEventTimeline';
import { AppTextInput } from '../../../components/AppTextInput';
import AppText from '../../../components/AppText';
import {
  canAccessClinicianCare,
  getDatabase,
  useDemoRoleStore,
  type CareMilestoneCode,
  type CareMilestoneStatus,
  type ClinicianCarePlanProjection,
  type ClinicianUnassignedIncident,
} from '../../../core';
import { formatIsoDateForLocale, formatLocalIsoDate } from '../../../components/saved/dateOnly';
import {
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { AesButton, AesCard } from '../components';
import type { RootStackParamList } from '../../../navigation/routes';

type ClinicianDetailRoute = RouteProp<RootStackParamList, 'clinicianCarePlanDetail'>;
type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

const MILESTONE_CODES: CareMilestoneCode[] = ['J0', 'J15', 'M1_5', 'M3'];

export const ClinicianCarePlanQueueScreen: React.FC = () => {
  const navigation = useNavigation<RootNavigation>();
  const focused = useIsFocused();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const userId = activeContext.userId;
  const allowed = canAccessClinicianCare(activeContext) && typeof userId === 'number';
  const [assigned, setAssigned] = useState<Array<Pick<ClinicianCarePlanProjection, 'id' | 'incident_id' | 'plan_version' | 'referent_type' | 'orientation_status'>>>([]);
  const [unassigned, setUnassigned] = useState<ClinicianUnassignedIncident[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  const loadQueue = useCallback(async () => {
    const request = ++requestId.current;
    if (!allowed || userId == null) {
      setAssigned([]);
      setUnassigned([]);
      setLoading(false);
      setError(false);
      return;
    }
    setLoading(true);
    setError(false);
    try {
      const db = getDatabase();
      const [plans, incidents] = await Promise.all([
        db.listClinicianCarePlans(userId),
        db.listUnassignedRecordedIncidentsForClinician(userId),
      ]);
      const current = useDemoRoleStore.getState().activeContext;
      if (request === requestId.current && current.userId === userId && canAccessClinicianCare(current)) {
        setAssigned(plans);
        setUnassigned(incidents);
      }
    } catch {
      if (request === requestId.current) {
        setAssigned([]);
        setUnassigned([]);
        setError(true);
      }
    } finally {
      if (request === requestId.current) setLoading(false);
    }
  }, [allowed, userId]);

  useEffect(() => {
    if (focused) void loadQueue();
    return () => { requestId.current += 1; };
  }, [focused, loadQueue, activeContext.role]);

  if (!allowed) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
          {t('role.accessDenied', locale)}
        </AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="clinician-care-plan-queue">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.title, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.clinician.queueTitle', locale)}
        </AppText>
        {loading ? <AppText style={[styles.body, { color: palette.textSecondary }]}>{t('app.loading', locale)}</AppText> : null}
        {error ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('care.followup.loadError', locale)}
          </AppText>
        ) : null}
        <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.clinician.queueTitle', locale)}
        </AppText>
        {assigned.map(plan => (
          <AesCard
            key={`plan-${plan.id}`}
            onPress={() => navigation.navigate('clinicianCarePlanDetail', { carePlanId: plan.id })}
            accessibilityRole="button"
            accessibilityLabel={t('care.clinician.detailTitle', locale)}
            testID={`clinician-assigned-plan-${plan.id}`}
          >
            <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.clinician.detailTitle', locale)}
            </AppText>
            <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
              {plan.plan_version}
            </AppText>
          </AesCard>
        ))}
        <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.clinician.unassignedTitle', locale)}
        </AppText>
        {unassigned.map(incident => (
          <AesCard
            key={`incident-${incident.id}`}
            onPress={() => navigation.navigate('clinicianCarePlanDetail', { incidentId: incident.id })}
            accessibilityRole="button"
            accessibilityLabel={t('care.clinician.assign', locale)}
            testID={`clinician-unassigned-event-${incident.id}`}
          >
            <View style={styles.row}>
              <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('nurse.care.recorded', locale)}
              </AppText>
              <AppText style={[styles.date, { color: palette.textSecondary, writingDirection: 'ltr' }]}>
                {incident.incident_date ?? '—'}
              </AppText>
            </View>
            <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.clinician.assign', locale)}
            </AppText>
          </AesCard>
        ))}
        {!assigned.length && !unassigned.length && !loading && !error ? (
          <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
            {t('care.clinician.empty', locale)}
          </AppText>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

export const ClinicianCarePlanDetailScreen: React.FC = () => {
  const route = useRoute<ClinicianDetailRoute>();
  const navigation = useNavigation<RootNavigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const userId = activeContext.userId;
  const allowed = canAccessClinicianCare(activeContext) && typeof userId === 'number';
  const [plan, setPlan] = useState<ClinicianCarePlanProjection | null>(null);
  const [unassigned, setUnassigned] = useState<ClinicianUnassignedIncident | null>(null);
  const [j0Date, setJ0Date] = useState(formatLocalIsoDate());
  const [consultationDate, setConsultationDate] = useState(formatLocalIsoDate());
  const [j15Date, setJ15Date] = useState('');
  const [dates, setDates] = useState<Partial<Record<CareMilestoneCode, string>>>({});
  const [privateNote, setPrivateNote] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const requestId = useRef(0);
  const busyLockRef = useRef(false);
  const routeParams = route.params;
  const carePlanId = 'carePlanId' in routeParams ? routeParams.carePlanId : undefined;
  const incidentId = 'incidentId' in routeParams ? routeParams.incidentId : undefined;

  const loadPlan = useCallback(async () => {
    const request = ++requestId.current;
    if (!allowed || userId == null) {
      setPlan(null);
      setUnassigned(null);
      setError(false);
      return;
    }
    setError(false);
    try {
      const db = getDatabase();
      if (carePlanId != null) {
        const result = await db.getClinicianCarePlan(carePlanId, userId);
        if (request !== requestId.current || useDemoRoleStore.getState().activeContext.userId !== userId) return;
        setPlan(result);
        setUnassigned(null);
        if (result) {
          setPrivateNote(result.clinician_private_note ?? '');
          const j0 = result.milestones.find(item => item.milestone_code === 'J0')?.target_date;
          if (j0) setJ0Date(j0);
          setDates(Object.fromEntries(result.milestones.flatMap(item =>
            item.target_date ? [[item.milestone_code, item.target_date]] : [],
          )));
        }
      } else if (incidentId != null) {
        const candidates = await db.listUnassignedRecordedIncidentsForClinician(userId);
        if (request !== requestId.current || useDemoRoleStore.getState().activeContext.userId !== userId) return;
        setUnassigned(candidates.find(item => item.id === incidentId) ?? null);
        setPlan(null);
      } else {
        setPlan(null);
        setUnassigned(null);
        setError(true);
      }
    } catch {
      if (request === requestId.current) {
        setPlan(null);
        setUnassigned(null);
        setError(true);
      }
    }
  }, [allowed, carePlanId, incidentId, userId]);

  useEffect(() => {
    void loadPlan();
    return () => { requestId.current += 1; };
  }, [loadPlan, activeContext.role]);

  const withAction = async (action: () => Promise<void>) => {
    if (
      !allowed ||
      userId == null ||
      busyLockRef.current ||
      useDemoRoleStore.getState().activeContext.userId !== userId
    ) return;
    busyLockRef.current = true;
    setBusy(true);
    setError(false);
    try {
      await action();
      await loadPlan();
    } catch {
      setError(true);
    } finally {
      busyLockRef.current = false;
      setBusy(false);
    }
  };

  const createPlan = () => {
    if (!unassigned || userId == null || busyLockRef.current) return;
    busyLockRef.current = true;
    void (async () => {
      setBusy(true);
      setError(false);
      try {
      const createdId = await getDatabase().createCarePlan(userId, {
        incident_id: unassigned.id,
        plan_version: 'PV-7-pending-physician-approval',
        referent_type: 'occupational_health_physician',
        orientation_status: 'provided',
        j15_indicated: 0,
        milestones: [
          { milestone_code: 'J0', target_date: j0Date, status: 'planned' },
          { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
          { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
          { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
        ],
      });
        navigation.replace('clinicianCarePlanDetail', { carePlanId: createdId });
      } catch {
        setError(true);
      } finally {
        busyLockRef.current = false;
        setBusy(false);
      }
    })();
  };

  const changeMilestone = (code: CareMilestoneCode, status: CareMilestoneStatus) => {
    if (!plan || userId == null) return;
    const targetDate = dates[code] ?? plan.milestones.find(item => item.milestone_code === code)?.target_date ?? null;
    void withAction(() => getDatabase().updateClinicianMilestone(
      plan.id,
      userId!,
      code,
      status,
      status === 'not_applicable' ? null : targetDate,
    ));
  };

  if (!allowed) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
          {t('role.accessDenied', locale)}
        </AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.screen, { backgroundColor: palette.canvas }]} testID="clinician-care-plan-detail">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={[styles.title, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.clinician.detailTitle', locale)}
        </AppText>
        {error ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('care.clinician.actionError', locale)}
          </AppText>
        ) : null}
        {unassigned ? (
          <AesCard>
            <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('nurse.care.recorded', locale)}
            </AppText>
            <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
              {unassigned.incident_date ?? '—'}
            </AppText>
            <AesDatePicker
              value={j0Date}
              onChange={setJ0Date}
              label={t('care.milestone.J0', locale)}
              testID="care-plan-j0-date"
            />
            <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.j15.conditional', locale)}
            </AppText>
            <AesButton
              title={t('care.clinician.assign', locale)}
              onPress={createPlan}
              loading={busy}
              testID="care-plan-create"
            />
          </AesCard>
        ) : null}
        {plan ? (
          <>
            <AesCard testID="care-plan-provenance">
              <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('care.consultation.heading', locale)}
              </AppText>
              <AesDatePicker value={consultationDate} onChange={setConsultationDate} label={t('incident.date', locale)} testID="clinician-consult-date" />
              <View style={styles.buttonRow}>
                <AesButton title={t('care.consultation.yes', locale)} onPress={() => void withAction(() => getDatabase().updateConsultationStatusByClinician(plan.id, userId!, 'yes', consultationDate))} fullWidth={false} testID="clinician-consult-yes" />
                <AesButton title={t('care.consultation.no', locale)} onPress={() => void withAction(() => getDatabase().updateConsultationStatusByClinician(plan.id, userId!, 'no', consultationDate))} variant="outline" fullWidth={false} testID="clinician-consult-no" />
                <AesButton title={t('care.consultation.pending', locale)} onPress={() => void withAction(() => getDatabase().updateConsultationStatusByClinician(plan.id, userId!, 'pending'))} variant="outline" fullWidth={false} testID="clinician-consult-pending" />
              </View>
              <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('care.consultation.provenanceClinician', locale)}
              </AppText>
            </AesCard>
            <AesCard>
              <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('care.j0.heading', locale)}
              </AppText>
              <View style={styles.buttonRow}>
                <AesButton title={t('care.j0.completed', locale)} onPress={() => void withAction(() => getDatabase().updateJ0SerologyStatus(plan.id, userId!, 'completed', 'clinician', j0Date))} fullWidth={false} testID="clinician-j0-completed" />
                <AesButton title={t('care.j0.pending', locale)} onPress={() => void withAction(() => getDatabase().updateJ0SerologyStatus(plan.id, userId!, 'pending', 'clinician'))} variant="outline" fullWidth={false} testID="clinician-j0-pending" />
                <AesButton title={t('care.j0.notApplicable', locale)} onPress={() => void withAction(() => getDatabase().updateJ0SerologyStatus(plan.id, userId!, 'not_applicable', 'clinician'))} variant="outline" fullWidth={false} testID="clinician-j0-na" />
              </View>
              <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('care.orientation.inPersonOnly', locale)}
              </AppText>
            </AesCard>
            <AesCard testID="clinician-j15-control">
              <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {plan.j15_indicated ? t('care.j15.indicated', locale) : t('care.j15.conditional', locale)}
              </AppText>
              {!plan.j15_indicated ? (
                <>
                  <AesDatePicker value={j15Date} onChange={setJ15Date} label={t('care.milestone.J15', locale)} testID="clinician-j15-date" />
                  <AesButton title={t('care.clinician.activateJ15', locale)} onPress={() => void withAction(() => getDatabase().setJ15Indication(plan.id, userId!, true, j15Date))} disabled={!j15Date} testID="clinician-j15-activate" />
                </>
              ) : (
                <AesButton title={t('care.clinician.disableJ15', locale)} onPress={() => void withAction(() => getDatabase().setJ15Indication(plan.id, userId!, false))} variant="outline" testID="clinician-j15-disable" />
              )}
            </AesCard>
            <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.followup.heading', locale)}
            </AppText>
            {MILESTONE_CODES.map(code => {
              const milestone = plan.milestones.find(item => item.milestone_code === code);
              if (!milestone || (code === 'J15' && !plan.j15_indicated)) return null;
              return (
                <AesCard key={code} testID={`clinician-milestone-${code}`}>
                  <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                    {t(`care.milestone.${code}`, locale)}
                  </AppText>
                  <AesDatePicker
                    value={dates[code] ?? milestone.target_date ?? ''}
                    onChange={value => setDates(current => ({ ...current, [code]: value }))}
                    label={t(`care.milestone.${code}`, locale)}
                    testID={`clinician-milestone-date-${code}`}
                  />
                  <View style={styles.buttonRow}>
                    <AesButton title={t('care.milestone.planned', locale)} onPress={() => changeMilestone(code, 'planned')} fullWidth={false} testID={`clinician-milestone-plan-${code}`} />
                    <AesButton title={t('care.milestone.completed', locale)} onPress={() => changeMilestone(code, 'completed')} fullWidth={false} testID={`clinician-milestone-complete-${code}`} />
                    <AesButton title={t('care.milestone.deferred', locale)} onPress={() => changeMilestone(code, 'deferred')} variant="outline" fullWidth={false} testID={`clinician-milestone-defer-${code}`} />
                  </View>
                </AesCard>
              );
            })}
            <AesCard testID="clinician-private-note">
              <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('care.clinician.privateNote', locale)}
              </AppText>
              <AppTextInput
                value={privateNote}
                onChangeText={setPrivateNote}
                multiline
                maxLength={1000}
                accessibilityLabel={t('care.clinician.privateNote', locale)}
                style={[styles.privateInput, { borderColor: palette.borderSubdued }]}
                testID="clinician-private-note-input"
              />
              <AesButton
                title={t('care.clinician.savePlan', locale)}
                onPress={() => void withAction(() => getDatabase().updateClinicianPrivateNote(plan.id, userId!, privateNote))}
                loading={busy}
                testID="clinician-private-note-save"
              />
            </AesCard>
            <AesEventTimeline
              items={plan.milestones.map(item => ({
                id: `${plan.id}-${item.milestone_code}`,
                title: t(`care.milestone.${item.milestone_code}`, locale),
                subtitle: t(item.status === 'not_applicable'
                  ? 'care.milestone.notApplicable'
                  : item.status === 'completed'
                    ? 'care.milestone.completed'
                    : item.status === 'deferred'
                      ? 'care.milestone.deferred'
                      : 'care.milestone.planned', locale),
                dateLabel: item.target_date ? formatIsoDateForLocale(item.target_date, locale) ?? item.target_date : '—',
                tone: item.status === 'completed' ? 'success' : item.status === 'deferred' ? 'warning' : 'info',
              }))}
              testID="clinician-care-plan-timeline"
            />
          </>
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
  bodyEmphasis: { fontSize: 15, fontWeight: '600' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  date: { writingDirection: 'ltr', fontVariant: ['tabular-nums'] },
  buttonRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  privateInput: { minHeight: 96, borderWidth: 1, borderRadius: 10, padding: 12, textAlignVertical: 'top' },
});
