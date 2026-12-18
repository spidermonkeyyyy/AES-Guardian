import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useIsFocused, useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../../../components/AppText';
import {
  canAccessClinicianCare,
  getDatabase,
  useDemoRoleStore,
  type ClinicianCarePlanProjection,
  type ClinicianUnassignedIncident,
} from '../../../core';
import {
  getLayoutTextAlign,
  t,
  type TranslationKey,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { AesButton, AesCard } from '../components';
import type { RootStackParamList } from '../../../navigation/routes';
import { exportClinicianIncidentPdf, shareSanadPdf } from '../incident-summary-pdf';
import {
  formatIncidentCircumstances,
  formatIncidentPrecisionDate,
  formatIncidentPrecisionTime,
} from '../incident-precision-format';
import {
  ClinicalGuidanceNotice,
  useVerifiedClinicalGuidance,
} from '../clinical-guidance-state';

type ClinicianDetailRoute = RouteProp<RootStackParamList, 'clinicianCarePlanDetail'>;
type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

const EXPOSURE_TYPE_LABELS: Record<NonNullable<ClinicianUnassignedIncident['exposure_type']>, TranslationKey> = {
  percutaneous_exposure: 'incident.exposure.percutaneous',
  mucocutaneous_exposure: 'incident.exposure.mucocutaneous',
  other: 'incident.exposure.other',
};

export const ClinicianCarePlanQueueScreen: React.FC = () => {
  const navigation = useNavigation<RootNavigation>();
  const focused = useIsFocused();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const guidance = useVerifiedClinicalGuidance();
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
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <AppText style={[styles.title, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.clinician.queueTitle', locale)}
        </AppText>
        <ClinicalGuidanceNotice state={guidance.state} />
        {loading ? <AppText style={[styles.body, { color: palette.textSecondary }]}>{t('app.loading', locale)}</AppText> : null}
        {error ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('care.followup.loadError', locale)}
          </AppText>
        ) : null}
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
            accessibilityLabel={t('care.clinician.viewIncident', locale)}
            testID={`clinician-unassigned-event-${incident.id}`}
          >
            <View style={styles.row}>
              <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('care.clinician.incidentReference', locale)}
              </AppText>
              <AppText style={[styles.date, { color: palette.textSecondary, writingDirection: 'ltr' }]} testID={`clinician-incident-reference-${incident.id}`}>
                #{incident.id}
              </AppText>
              <AppText style={[styles.date, { color: palette.textSecondary, writingDirection: 'ltr' }]}>
                {formatIncidentPrecisionDate(incident, locale)}
              </AppText>
            </View>
            {incident.exposure_type ? (
              <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('incident.exposureType', locale)}: {t(EXPOSURE_TYPE_LABELS[incident.exposure_type], locale)}
              </AppText>
            ) : null}
            <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.clinician.viewIncident', locale)}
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
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const guidance = useVerifiedClinicalGuidance();
  const userId = activeContext.userId;
  const allowed = canAccessClinicianCare(activeContext) && typeof userId === 'number';
  const [plan, setPlan] = useState<ClinicianCarePlanProjection | null>(null);
  const [unassigned, setUnassigned] = useState<ClinicianUnassignedIncident | null>(null);
  const [error, setError] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);
  const requestId = useRef(0);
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

  const exportIncidentSummary = async () => {
    if (exporting || userId == null) return;
    const exportIncidentId = plan?.incident_id ?? unassigned?.id;
    if (exportIncidentId == null) return;
    setExporting(true);
    setExportFeedback(t('pdf.export.generating', locale));
    try {
      const snapshot = await getDatabase().getClinicianIncidentExportSnapshot(exportIncidentId, userId);
      if (!snapshot) {
        setExportFeedback(t('care.clinician.actionError', locale));
        return;
      }
      const result = await exportClinicianIncidentPdf(snapshot, locale);
      await shareSanadPdf(result.filePath);
      setExportFeedback(t('pdf.export.openingShare', locale));
    } catch {
      setExportFeedback(t('pdf.export.error', locale));
    } finally {
      setExporting(false);
    }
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
      <KeyboardAwareScrollView
        contentContainerStyle={styles.content}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <AppText style={[styles.title, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('care.clinician.detailTitle', locale)}
        </AppText>
        <ClinicalGuidanceNotice state={guidance.state} />
        {error ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('care.clinician.actionError', locale)}
          </AppText>
        ) : null}
        {unassigned ? (
          <AesCard>
            <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.clinician.incidentReference', locale)}
            </AppText>
            <AppText style={[styles.body, { color: palette.textSecondary, writingDirection: 'ltr' }]} testID={`clinician-incident-reference-${unassigned.id}`}>
              #{unassigned.id}
            </AppText>
            <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
              {unassigned.incident_date_precision === 'approximate' || unassigned.incident_date_precision === 'unknown'
                ? formatIncidentPrecisionDate(unassigned, locale)
                : (unassigned.incident_date ?? '—')}
            </AppText>
            {(unassigned.incident_time || unassigned.incident_time_precision === 'approximate' || unassigned.incident_time_precision === 'unknown') ? (
              <AppText style={[styles.body, { color: palette.textSecondary, writingDirection: 'ltr' }]}>
                {t('incident.timeLabel', locale)}: {
                  unassigned.incident_time_precision === 'approximate' || unassigned.incident_time_precision === 'unknown'
                    ? formatIncidentPrecisionTime({ ...unassigned, incident_time: unassigned.incident_time ?? null }, locale)
                    : unassigned.incident_time
                }
              </AppText>
            ) : null}
            {unassigned.exposure_type ? (
              <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('incident.exposureType', locale)}: {t(EXPOSURE_TYPE_LABELS[unassigned.exposure_type], locale)}
              </AppText>
            ) : null}
            {(unassigned.circumstances || (unassigned.circumstances_certainty && unassigned.circumstances_certainty !== 'unanswered')) ? (
              <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('incident.circumstances', locale)}: {
                  unassigned.circumstances_certainty && unassigned.circumstances_certainty !== 'unanswered'
                    ? formatIncidentCircumstances(unassigned.circumstances_certainty, unassigned.circumstances ?? null, locale)
                    : unassigned.circumstances
                }
              </AppText>
            ) : null}
          </AesCard>
        ) : null}
        {plan ? (
          <>
            <AesCard testID="historical-care-plan-read-only">
              <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('care.guidance.noSchedule', locale)}
              </AppText>
            </AesCard>
          </>
        ) : null}
        {(plan || unassigned) ? (
          <AesCard testID="clinician-incident-export-pdf">
            {exportFeedback ? (
              <AppText accessibilityRole="alert" style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {exportFeedback}
              </AppText>
            ) : null}
            <AesButton
              title={t('pdf.export.action', locale)}
              onPress={() => { void exportIncidentSummary(); }}
              loading={exporting}
              testID="clinician-incident-export-pdf-button"
            />
          </AesCard>
        ) : null}
      </KeyboardAwareScrollView>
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
