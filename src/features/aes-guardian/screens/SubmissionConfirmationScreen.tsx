import React, { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import {
  AesButton,
  AesCard,
  AesScreenContainer,
  DeclarationReviewSummary,
  type DeclarationReviewSummaryData,
} from '../components';import {
  canAccessNurseWorkspace,
  canDeclare,
  getDatabase,
  useDemoRoleStore,
  type AesDeclaration,
  type AesIncidentType,
} from '../../../core';
import { t, useLocale } from '../../../localization';
import { RootStackParamList } from '../../../navigation/routes';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { SanadFeedbackIndicator } from '../../../components/SanadFeedbackIndicator';

type ConfirmationRoute = RouteProp<RootStackParamList, 'submissionConfirmation'>;
type ConfirmationNavigation = NativeStackNavigationProp<RootStackParamList>;

/**
 * Maps a persisted declaration record to the read-only review summary shape.
 * Fields are nullable in storage; missing values become empty strings so the
 * summary renders the neutral placeholder instead of a blank row.
 */
const mapDeclarationToReviewData = (decl: AesDeclaration | null): DeclarationReviewSummaryData => ({
  incidentDate: decl?.incident_date ?? '',
  incidentType: ((decl?.incident_type === 'sexual_assault' ? 'other' : decl?.incident_type) ??
    'percutaneous_exposure') as AesIncidentType,
  departmentCode: decl?.department_code ?? '',
  circumstances: decl?.circumstances ?? '',
  exposureDescription: decl?.exposure_description ?? '',
  protectiveMeasures: decl?.protective_measures_taken ?? '',
  notes: decl?.notes ?? '',
});

export const SubmissionConfirmationScreen: React.FC = () => {
  const route = useRoute<ConfirmationRoute>();
  const navigation = useNavigation<ConfirmationNavigation>();
  const locale = useLocale();
  const palette = useAesThemePalette();
  const { activeContext } = useDemoRoleStore();
  const incidentId = route.params?.incidentId;
  const declarationId = route.params?.declarationId;
  const referenceNumber = route.params?.referenceNumber;
  const isDeclarationTrack = declarationId != null || (!incidentId && (referenceNumber != null));
  const [state, setState] = useState<'loading' | 'ready' | 'unavailable'>(
    incidentId != null || declarationId != null ? 'loading' : 'ready',
  );
  const [record, setRecord] = useState<AesDeclaration | null>(null);

  const returnHome = () => {
    navigation.reset({ index: 0, routes: [{ name: 'aesGuardianWorkspace' }] });
  };

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      returnHome();
      return true;
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    const userId = activeContext.userId;
    let active = true;
    if (!incidentId && !declarationId) {
      setState('ready');
      return () => { active = false; };
    }
    if (declarationId != null) {
      if (!canDeclare(activeContext) || userId == null) {
        setState('unavailable');
        return () => { active = false; };
      }
      void getDatabase().getDeclarationById(declarationId, userId).then((declRecord) => {
        const current = useDemoRoleStore.getState().activeContext;
        if (!active) return;
        setRecord(declRecord ?? null);
        setState(declRecord?.status === 'submitted' && canDeclare(current) && current.userId === userId
          ? 'ready'
          : 'unavailable');
      }).catch(() => {
        if (active) setState('unavailable');
      });
      return () => { active = false; };
    }
    if (!canAccessNurseWorkspace(activeContext) || userId == null) {
      setState('unavailable');
      return () => { active = false; };
    }
    if (incidentId == null) return () => { active = false; };
    void getDatabase().getNurseIncidentById(incidentId, userId).then(record => {
      const current = useDemoRoleStore.getState().activeContext;
      if (!active) return;
      setState(record?.status === 'recorded' && canAccessNurseWorkspace(current) && current.userId === userId
        ? 'ready'
        : 'unavailable');
    }).catch(() => {
      if (active) setState('unavailable');
    });
    return () => { active = false; };
  }, [activeContext.role, activeContext.userId, declarationId, incidentId]);

  return (
    <AesScreenContainer testID="aes-submission-confirmation-screen">
      <View style={styles.content}>
        <AesCard style={[styles.card, { backgroundColor: palette.surface }]}>
          {state === 'loading' ? (
            <SanadFeedbackIndicator
              variant="loading"
              accessibilityLabel={t('app.loading', locale)}
              size={48}
              testID="submission-confirmation-loading"
            />
          ) : state === 'unavailable' ? (
            <>
              <AppText accessibilityRole="alert" style={[styles.title, { color: palette.textPrimary }]}>
                {isDeclarationTrack ? t('confirm.unavailableTitle', locale) : t('incident.unavailableTitle', locale)}
              </AppText>
              <AppText style={[styles.body, { color: palette.textSecondary }]}>
                {isDeclarationTrack ? t('confirm.unavailable', locale) : t('incident.unavailable', locale)}
              </AppText>
            </>
          ) : (
            <>
              <View style={[styles.icon, { backgroundColor: palette.primaryAction }]}>
                <SanadFeedbackIndicator
                  variant="success"
                  accessibilityLabel={isDeclarationTrack ? t('confirm.title', locale) : t('incident.savedLocally', locale)}
                  size={68}
                  testID="submission-confirmation-feedback"
                />
              </View>
              <AppText style={[styles.title, { color: palette.textPrimary }]}>
                {isDeclarationTrack ? t('confirm.title', locale) : t('incident.savedLocally', locale)}
              </AppText>
              <AppText style={[styles.body, { color: palette.textSecondary }]}>
                {isDeclarationTrack ? t('confirm.subtitle', locale) : t('incident.confirmation', locale)}
              </AppText>
              {referenceNumber ? (
                <AppText
                  testID="confirmation-reference-value"
                  style={[styles.reference, { color: palette.textPrimary }]}
                >
                  {`${t('confirm.refNumber', locale)} ${referenceNumber}`}
                </AppText>
              ) : null}
              {incidentId != null ? (
                <AppText testID="confirmation-reference-value" style={[styles.reference, { color: palette.textPrimary }]}>
                  {`#${incidentId}`}
                </AppText>
              ) : null}
              <AppText style={[styles.body, { color: palette.textSecondary }]}>
                {isDeclarationTrack ? t('confirm.disclaimer', locale) : t('incident.disclaimer', locale)}
              </AppText>
              {isDeclarationTrack && record ? (
                <DeclarationReviewSummary
                  data={mapDeclarationToReviewData(record)}
                  compact
                  testID="confirmation-declaration-summary"
                />
              ) : null}
            </>
          )}
        </AesCard>
        {state === 'ready' ? (
          <>
            {isDeclarationTrack ? (
              <>
                <AesButton
                  title={t('confirm.openDeclaration', locale)}
                  onPress={() => {
                    if (declarationId != null) {
                      navigation.navigate('declarationDetails', { declarationId });
                    } else {
                      navigation.navigate('declarations');
                    }
                  }}
                  variant="primary"
                  testID="confirmation-open-case"
                />
                <AesButton
                  title={t('confirm.returnHome', locale)}
                  onPress={returnHome}
                  variant="outline"
                  testID="confirmation-return-home"
                />
              </>
            ) : (
              <>
                <AesButton
                  title={t('incident.care', locale)}
                  onPress={() => navigation.navigate('personalCare')}
                  variant="primary"
                  testID="incident-confirmation-care"
                />
                {incidentId != null ? (
                  <AesButton
                    title={t('confirm.openIncident', locale)}
                    onPress={() => navigation.navigate('nurseIncidentDetail', { incidentId })}
                    variant="outline"
                    testID="confirmation-open-case"
                  />
                ) : null}
                <AesButton
                  title={t('confirm.returnHome', locale)}
                  onPress={returnHome}
                  variant="outline"
                  testID="confirmation-return-home"
                />
              </>
            )}
          </>
        ) : null}
      </View>
    </AesScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center', padding: 20, gap: 20 },
  card: { alignItems: 'center', padding: 24, gap: 14 },
  icon: { width: 68, height: 68, borderRadius: 34, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 23, fontWeight: '700', textAlign: 'center' },
  body: { fontSize: 14, lineHeight: 21, textAlign: 'center' },
  reference: { fontSize: 16, lineHeight: 22, fontWeight: '700', textAlign: 'center' },
});

export default SubmissionConfirmationScreen;
