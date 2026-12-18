import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import AppText from '../../../components/AppText';
import AppTextInput from '../../../components/AppTextInput';
import AppIcon from '../../../components/AppIcon';
import {
  addClinicianProvidedInstruction,
  addUserConsultationQuestion,
  acceptPillarAtoBExposureHandoff,
  createConsultationPreparationState,
  declinePillarAtoBExposureHandoff,
  resetConsultationPreparationState,
  canAccessNurseWorkspace,
  getDatabase,
  useDemoRoleStore,
  type PillarAtoBExposureHandoff,
  type NurseIncident,
} from '../../../core';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { AesButton, AesCard, AesScreenHeader } from '../components';

type RootNavigation = NativeStackNavigationProp<RootStackParamList>;
type PreparationRoute = RouteProp<RootStackParamList, 'consultationPreparation'>;

function createHandoffPreview(
  incident: NurseIncident,
): PillarAtoBExposureHandoff {
  const exposureDate = incident.incident_date_precision === 'approximate'
    && incident.incident_date_start
    && incident.incident_date_end
    ? { state: 'approximate' as const, start: incident.incident_date_start, end: incident.incident_date_end }
    : incident.incident_date_precision === 'exact' && incident.incident_date
      ? { state: 'exact' as const, value: incident.incident_date }
      : incident.incident_date_precision === 'unknown'
        ? { state: 'unknown' as const }
        : { state: 'uncertain' as const };
  return {
    confirmedByUser: true,
    exposureType: incident.exposure_type
      ? incident.exposure_type
      : 'unknown',
    exposureDate,
    bodyFluidCategory: incident.body_fluid_category ?? 'unknown',
  };
}

export const ConsultationPreparationScreen: React.FC = () => {
  const navigation = useNavigation<RootNavigation>();
  const route = useRoute<PreparationRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const userId = activeContext.userId;
  const allowed = canAccessNurseWorkspace(activeContext) && typeof userId === 'number';
  const [incident, setIncident] = useState<NurseIncident | null>(null);
  const [handoff, setHandoff] = useState<PillarAtoBExposureHandoff | null>(null);
  const [state, setState] = useState(createConsultationPreparationState);
  const [questionText, setQuestionText] = useState('');
  const [instructionText, setInstructionText] = useState('');
  const [attribution, setAttribution] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const incidentId = route.params?.incidentId;
    if (incidentId == null) {
      setIncident(null);
      setHandoff(null);
      setError(false);
      setLoading(false);
      return () => { active = false; };
    }
    if (!allowed || userId == null) {
      setLoading(false);
      setError(true);
      return () => { active = false; };
    }
    void (async () => {
      try {
        const db = getDatabase();
        const record = await db.getNurseIncidentById(incidentId, userId);
        const existing = await db.getPillarAtoBExposureHandoff(incidentId, userId);
        if (!active || !mountedRef.current) return;
        setIncident(record?.status === 'recorded' ? record : null);
        setHandoff(existing ?? (record?.status === 'recorded' ? createHandoffPreview(record) : null));
        setError(record?.status !== 'recorded');
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [allowed, route.params?.incidentId, userId]);

  const accept = async () => {
    const incidentId = route.params?.incidentId;
    if (!allowed || userId == null || incidentId == null || !incident || !handoff) return;
    try {
      const confirmed = await getDatabase().createPillarAtoBExposureHandoff(
        incidentId,
        userId,
        true,
      );
      if (!mountedRef.current) return;
      setState(current => acceptPillarAtoBExposureHandoff(current, confirmed));
      setHandoff(confirmed);
    } catch {
      if (mountedRef.current) setError(true);
    }
  };

  const decline = () => {
    setState(current => declinePillarAtoBExposureHandoff(current));
  };

  const reset = () => {
    setState(resetConsultationPreparationState());
    setQuestionText('');
    setInstructionText('');
    setAttribution('');
  };

  const leave = () => {
    reset();
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('personalCare');
  };

  const addQuestion = () => {
    if (!questionText.trim()) return;
    setState(current => addUserConsultationQuestion(current, {
      id: `question-${current.questions.length + 1}`,
      text: questionText,
      source: 'user',
    }));
    setQuestionText('');
  };

  const addInstruction = () => {
    if (!instructionText.trim() || !attribution.trim()) return;
    setState(current => addClinicianProvidedInstruction(current, {
      id: `instruction-${current.clinicianInstructions.length + 1}`,
      text: instructionText,
      attributedTo: attribution,
      source: 'clinician',
    }));
    setInstructionText('');
  };

  const formatDate = (value: PillarAtoBExposureHandoff['exposureDate']) => {
    if (value.state === 'exact') return value.value;
    if (value.state === 'approximate') return `${value.start} — ${value.end}`;
    if (value.state === 'unknown') return t('pillarB.unknown', locale);
    return t('pillarB.uncertain', locale);
  };

  const formatExposureType = (value: PillarAtoBExposureHandoff['exposureType']) => {
    if (value === 'unknown') return t('pillarB.unknown', locale);
    if (value === 'percutaneous_exposure') return t('pillarB.percutaneous', locale);
    if (value === 'mucocutaneous_exposure') return t('pillarB.mucocutaneous', locale);
    return t('pillarB.otherExposure', locale);
  };

  const formatBodyFluid = (value: PillarAtoBExposureHandoff['bodyFluidCategory']) => {
    if (value === 'unknown') return t('pillarB.unknown', locale);
    if (value === 'blood') return t('pillarB.blood', locale);
    return t('pillarB.potentialFluid', locale);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.screen, { backgroundColor: palette.canvas }]}>
      <AesScreenHeader
        title={t('pillarB.title', locale)}
        onBack={leave}
        testID="consultation-preparation-header"
      />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <AppText variant="title" style={[styles.title, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('pillarB.title', locale)}
        </AppText>
        <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
          {t('pillarB.purpose', locale)}
        </AppText>
        <AesCard testID="pillar-b-purpose-card">
          <View style={[styles.row, { flexDirection: getLayoutRowDirection(direction) }]}>
            <AppIcon name="clipboard-list" size={24} color={palette.primaryAction} decorative />
            <AppText variant="bodyEmphasis" style={[styles.cardTitle, { color: palette.textPrimary }]}>
              {t('pillarB.notClinicalDecision', locale)}
            </AppText>
          </View>
        </AesCard>

        {loading ? (
          <AppText style={[styles.body, { color: palette.textSecondary }]}>{t('app.loading', locale)}</AppText>
        ) : null}
        {error ? (
          <AppText accessibilityRole="alert" style={[styles.body, { color: palette.banners.error.text }]}>
            {t('pillarB.unavailable', locale)}
          </AppText>
        ) : null}

        {!loading && handoff ? (
          <AesCard testID="pillar-b-handoff-review">
            <AppText variant="section" style={[styles.cardTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
              {t('pillarB.reviewTitle', locale)}
            </AppText>
            <View style={styles.field}>
              <AppText variant="caption" style={[styles.label, { color: palette.textSecondary }]}>
                {t('pillarB.exposureType', locale)}
              </AppText>
              <AppText style={[styles.value, { color: palette.textPrimary }]}>{formatExposureType(handoff.exposureType)}</AppText>
            </View>
            <View style={styles.field}>
              <AppText variant="caption" style={[styles.label, { color: palette.textSecondary }]}>
                {t('pillarB.exposureDate', locale)}
              </AppText>
              <AppText style={[styles.value, { color: palette.textPrimary }]}>{formatDate(handoff.exposureDate)}</AppText>
            </View>
            <View style={styles.field}>
              <AppText variant="caption" style={[styles.label, { color: palette.textSecondary }]}>
                {t('pillarB.bodyFluid', locale)}
              </AppText>
              <AppText style={[styles.value, { color: palette.textPrimary }]}>{formatBodyFluid(handoff.bodyFluidCategory)}</AppText>
            </View>

            {state.handoffDecision === 'pending' ? (
              <View style={[styles.buttonRow, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AesButton title={t('pillarB.accept', locale)} onPress={() => void accept()} testID="pillar-b-handoff-accept" />
                <AesButton title={t('pillarB.decline', locale)} onPress={decline} variant="outline" testID="pillar-b-handoff-decline" />
              </View>
            ) : (
              <AppText style={[styles.notice, {
                color: state.handoffDecision === 'accepted' ? palette.banners.success.text : palette.textSecondary,
                textAlign: getLayoutTextAlign(direction),
              }]}>
                {t(state.handoffDecision === 'accepted' ? 'pillarB.accepted' : 'pillarB.declineComplete', locale)}
              </AppText>
            )}
          </AesCard>
        ) : null}

        <View testID="pillar-b-transient-preparation">
          <>
            <AesCard testID="pillar-b-questions-card">
              <AppText variant="section" style={[styles.cardTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('pillarB.questionsTitle', locale)}
              </AppText>
              {state.questions.map(question => (
                <AppText key={question.id} style={[styles.userItem, { color: palette.textPrimary }]}>
                  {t('pillarB.userProvided', locale)}: {question.text}
                </AppText>
              ))}
              <AppTextInput
                value={questionText}
                onChangeText={setQuestionText}
                placeholder={t('pillarB.questionPlaceholder', locale)}
                testID="pillar-b-question-input"
              />
              <AesButton title={t('pillarB.addQuestion', locale)} onPress={addQuestion} variant="outline" testID="pillar-b-question-add" />
            </AesCard>

            <AesCard testID="pillar-b-clinician-card">
              <AppText variant="section" style={[styles.cardTitle, { color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('pillarB.clinicianTitle', locale)}
              </AppText>
              <AppText style={[styles.body, { color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }]}>
                {t('pillarB.clinicianDisclaimer', locale)}
              </AppText>
              {state.clinicianInstructions.map(instruction => (
                <AppText key={instruction.id} style={[styles.userItem, { color: palette.textPrimary }]}>
                  {t('pillarB.clinicianProvided', locale)} — {instruction.attributedTo}: {instruction.text}
                </AppText>
              ))}
              <AppTextInput
                value={attribution}
                onChangeText={setAttribution}
                placeholder={t('pillarB.attributionPlaceholder', locale)}
                testID="pillar-b-clinician-attribution"
              />
              <AppTextInput
                value={instructionText}
                onChangeText={setInstructionText}
                placeholder={t('pillarB.instructionPlaceholder', locale)}
                multiline
                testID="pillar-b-clinician-instruction"
              />
              <AesButton title={t('pillarB.addInstruction', locale)} onPress={addInstruction} variant="outline" testID="pillar-b-instruction-add" />
            </AesCard>
          </>
        </View>

        <View style={[styles.buttonRow, { flexDirection: getLayoutRowDirection(direction) }]}>
          <AesButton title={t('pillarB.reset', locale)} onPress={reset} variant="outline" testID="pillar-b-reset" />
          <AesButton title={t('pillarB.leave', locale)} onPress={leave} variant="green" testID="pillar-b-leave" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 14, paddingBottom: 36 },
  title: { marginBottom: 2 },
  body: { lineHeight: 22 },
  row: { alignItems: 'center', gap: 10 },
  cardTitle: { flex: 1 },
  field: { marginTop: 12 },
  label: { marginBottom: 3 },
  value: { lineHeight: 21 },
  notice: { marginTop: 14, lineHeight: 21 },
  buttonRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  userItem: { marginTop: 10, lineHeight: 21 },
});
