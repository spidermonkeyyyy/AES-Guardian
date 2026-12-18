import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AesDatePicker } from '../../../components/saved/AesDatePicker';
import AppText from '../../../components/AppText';
import { AesButton, AesCard, AesScreenHeader } from '../components';
import {
  canAccessNurseWorkspace,
  getDatabase,
  useDemoRoleStore,
  type NurseCarePlanProjection,
  type NurseIncident,
} from '../../../core';
import { formatLocalIsoDate } from '../../../components/saved/dateOnly';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { openIncidentCapture } from '../../../navigation/openIncidentCapture';
import { formatIncidentPrecisionDate } from '../incident-precision-format';
import {
  ClinicalGuidanceNotice,
  useVerifiedClinicalGuidance,
} from '../clinical-guidance-state';

type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

interface PersonalCareScreenProps {
  includeBottomSafeArea?: boolean;
}


export const PersonalCareScreen: React.FC<PersonalCareScreenProps> = ({
  includeBottomSafeArea = true,
}) => {
  const navigation = useNavigation<RootNavigation>();
  const rootNavigation = navigation.getParent<RootNavigation>() ?? navigation;
  const focused = useIsFocused();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const guidance = useVerifiedClinicalGuidance();
  const userId = activeContext.userId;
  const allowed = canAccessNurseWorkspace(activeContext) && typeof userId === 'number';
  const [incidents, setIncidents] = useState<NurseIncident[]>([]);
  const [plans, setPlans] = useState<NurseCarePlanProjection[]>([]);
  const [consultationDates, setConsultationDates] = useState<Record<number, string>>({});
  const [error, setError] = useState(false);
  const [actionError, setActionError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [savingConsultation, setSavingConsultation] = useState<{
    planId: number;
    status: 'pending' | 'yes' | 'no';
  } | null>(null);
  const mountedRef = useRef(true);
  const savingConsultationRef = useRef(false);
  const requestId = useRef(0);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadCare = useCallback(async () => {
    const request = ++requestId.current;
    if (!allowed || userId == null) {
      setIncidents([]);
      setPlans([]);
      setError(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    try {
      const db = getDatabase();
      const [nextIncidents, nextPlans] = await Promise.all([
        db.listNurseIncidents(userId),
        db.listNurseCarePlans(userId),
      ]);
      const current = useDemoRoleStore.getState().activeContext;
      if (request === requestId.current && current.userId === userId && canAccessNurseWorkspace(current)) {
        setIncidents(nextIncidents);
        setPlans(nextPlans);
      }
    } catch {
      if (request === requestId.current) {
        setIncidents([]);
        setPlans([]);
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
    if (savingConsultationRef.current) return;
    if (!allowed || userId == null || useDemoRoleStore.getState().activeContext.userId !== userId) return;
    savingConsultationRef.current = true;
    setSavingConsultation({ planId: plan.id, status });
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
      if (mountedRef.current) setActionError(true);
    } finally {
      savingConsultationRef.current = false;
      if (mountedRef.current) setSavingConsultation(null);
    }
  };

  const planByIncident = new Map(plans.map(plan => [plan.incident_id, plan]));
  return (
    <SafeAreaView
      edges={includeBottomSafeArea ? ['top', 'left', 'right', 'bottom'] : ['top', 'left', 'right']}
      style={[styles.screen, { backgroundColor: palette.canvas }]}
      testID="personal-care-screen"
    >
      {includeBottomSafeArea ? (
        <AesScreenHeader
          title=""
          onBack={() => {
            if (navigation.canGoBack()) navigation.goBack();
            else navigation.navigate('aesGuardianWorkspace');
          }}
          testID="personal-care-header"
        />
      ) : null}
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
          <View
            style={[
              styles.infoCallout,
              { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border },
            ]}
          >
            <AppText style={[styles.notice, { color: palette.banners.info.text, textAlign: getLayoutTextAlign(direction) }]}>
              {t('care.orientation.inPersonOnly', locale)}
            </AppText>
          </View>
        </AesCard>
        <ClinicalGuidanceNotice state={guidance.state} />

        {error ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('care.followup.loadError', locale)}
          </AppText>
        ) : null}
        {loading ? (
          <AppText style={[styles.body, { color: palette.textSecondary }]}>{t('app.loading', locale)}</AppText>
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
              {incident.status === 'draft' ? (
                <>
                  <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                    {t('incident.draft', locale)}
                  </AppText>
                  <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                    {t('nurse.care.draftAction', locale)}
                  </AppText>
                  <AesButton
                    title={t('incident.care', locale)}
                    onPress={() => openIncidentCapture(rootNavigation)}
                    variant="outline"
                    fullWidth={false}
                    testID={`personal-care-resume-draft-${incident.id}`}
                  />
                </>
              ) : (
              <>
              <View style={[styles.row, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AppText style={[styles.bodyEmphasis, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                  {t('nurse.care.recorded', locale)}
                </AppText>
                <AppText style={[styles.date, { color: palette.textSecondary, writingDirection: 'ltr' }]}>
                  {formatIncidentPrecisionDate(incident, locale)}
                </AppText>
              </View>
              <AesButton
                title={t('pillarB.openPreparation', locale)}
                onPress={() => rootNavigation.navigate('consultationPreparation', { incidentId: incident.id })}
                variant="outline"
                fullWidth={false}
                testID={`personal-care-preparation-${incident.id}`}
              />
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
                    <AesButton
                      title={t('care.consultation.yes', locale)}
                      onPress={() => void saveConsultation(plan, 'yes')}
                      disabled={savingConsultation !== null}
                      loading={savingConsultation?.planId === plan.id && savingConsultation.status === 'yes'}
                      fullWidth={false}
                      testID={`care-consult-yes-${plan.id}`}
                    />
                    <AesButton
                      title={t('care.consultation.no', locale)}
                      onPress={() => void saveConsultation(plan, 'no')}
                      variant="outline"
                      disabled={savingConsultation !== null}
                      loading={savingConsultation?.planId === plan.id && savingConsultation.status === 'no'}
                      fullWidth={false}
                      testID={`care-consult-no-${plan.id}`}
                    />
                    <AesButton
                      title={t('care.consultation.pending', locale)}
                      onPress={() => void saveConsultation(plan, 'pending')}
                      variant="outline"
                      disabled={savingConsultation !== null}
                      loading={savingConsultation?.planId === plan.id && savingConsultation.status === 'pending'}
                      fullWidth={false}
                      testID={`care-consult-pending-${plan.id}`}
                    />
                  </View>
                  {plan.consultation_provenance ? (
                    <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]} testID={`care-consult-provenance-${plan.id}`}>
                      {t(plan.consultation_provenance === 'clinician' ? 'care.consultation.provenanceClinician' : 'care.consultation.provenanceNurse', locale)}
                    </AppText>
                  ) : null}
                  <AppText style={[styles.sectionTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                    {t('care.j0.heading', locale)}
                  </AppText>
                  <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]} testID={`care-j0-provenance-${plan.id}`}>
                    {t(`care.j0.${plan.j0_serology_status === 'not_applicable' ? 'notApplicable' : plan.j0_serology_status}`, locale)}
                    {plan.j0_provenance
                      ? ` · ${t(plan.j0_provenance === 'clinician' ? 'care.consultation.provenanceClinician' : 'care.consultation.provenanceNurse', locale)}`
                      : ''}
                  </AppText>
                  <AppText style={[styles.notice, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]} testID={`care-plan-schedule-unavailable-${plan.id}`}>
                    {t('care.guidance.noSchedule', locale)}
                  </AppText>
                </>
              )}
              </>
              )}
            </AesCard>
          );
        })}
        {actionError ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('care.followup.loadError', locale)}
          </AppText>
        ) : null}
        {allowed ? (
          <AesButton
            title={t('nurse.report.captureTitle', locale)}
            onPress={() => openIncidentCapture(rootNavigation)}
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
  bodyEmphasis: { flexGrow: 1, flexShrink: 1, minWidth: 140, fontSize: 15, fontWeight: '600' },
  notice: { fontSize: 13, lineHeight: 19, marginTop: 8 },
  infoCallout: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, marginTop: 4 },
  row: { alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  date: { flexShrink: 1, writingDirection: 'ltr', fontVariant: ['tabular-nums'] },
  buttonRow: { gap: 8, flexWrap: 'wrap' },
});
