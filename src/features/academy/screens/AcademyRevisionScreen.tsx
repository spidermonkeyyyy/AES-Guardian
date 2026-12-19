import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../../../components/AppText';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesButton, AesScreenHeader } from '../../aes-guardian/components';
import { t, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import { getRevisionRecommendations, type RevisionRecommendation } from '../learning-engine';
import { getAcademyProgressContentKey, getAcademyProgressSnapshot, useAcademyProgressStore } from '../learner-progress';
import { getPracticeEligibleQuestions } from '../practice';
import {
  getAcademyTextLayout,
  getPublishedEligibleAcademyLessons,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';
import type { AcademyLocale } from '../types';

type Navigation = NativeStackNavigationProp<RootStackParamList>;
type RevisionRoute = RouteProp<RootStackParamList, 'academyRevision'>;

function getRevisionReasonKey(reason: RevisionRecommendation['reason']) {
  if (reason === 'incorrect') return 'academy.revision.reasonIncorrect';
  if (reason === 'weak_objective') return 'academy.revision.reasonWeak';
  return 'academy.revision.reasonScheduled';
}

export const AcademyRevisionScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<RevisionRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const previewMode = route.params?.preview === true;
  const { state, retry } = usePublishedAcademy({
    previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined,
  });
  const byContentVersion = useAcademyProgressStore((value) => value.byContentVersion);

  const dueRecommendations = useMemo(() => {
    if (state.status !== 'ready') return [];
    const pack = state.content.pack;
    const contentKey = getAcademyProgressContentKey(pack.id, pack.version);
    const progress = getAcademyProgressSnapshot(byContentVersion, contentKey);
    return getRevisionRecommendations(progress.objectiveProgress, new Date().toISOString(), false);
  }, [byContentVersion, state]);

  const upcomingRecommendations = useMemo(() => {
    if (state.status !== 'ready') return [];
    const pack = state.content.pack;
    const contentKey = getAcademyProgressContentKey(pack.id, pack.version);
    const progress = getAcademyProgressSnapshot(byContentVersion, contentKey);
    const nowMs = Date.now();
    return getRevisionRecommendations(progress.objectiveProgress, new Date(nowMs).toISOString(), true)
      .filter((item) => new Date(item.dueAt).getTime() > nowMs);
  }, [byContentVersion, state]);

  const backToAcademy = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy', previewMode ? { preview: true } : undefined);
  };

  const pack = state.status === 'ready' ? state.content.pack : undefined;
  if (state.status !== 'ready' || !pack) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader
          title={t('academy.revision.title', locale)}
          wrapText
          onBack={backToAcademy}
          testID="academy-revision-header"
        />
        <AcademyLoadStateView
          state={state.status === 'ready' ? 'error' : state.status}
          onRetry={retry}
          testID="academy-revision-load-state"
        />
      </SafeAreaView>
    );
  }

  const eligibleLessons = getPublishedEligibleAcademyLessons(pack);
  const resolveRevisionTarget = (objectiveId: string) => {
    const objective = pack.objectives?.find((item) => item.id === objectiveId);
    if (!objective || objective.status !== 'published') return null;
    const lesson = eligibleLessons.find((item) =>
      objective.assessmentActivityIds.some((activityId) => item.activityIds.includes(activityId)) &&
      item.moduleId === objective.moduleId);
    const objectiveStatement = localizedAcademyText(objective.statement, locale);
    if (!lesson || !objectiveStatement) return null;
    return { objective, lesson, objectiveStatement };
  };
  const resolvedUpcomingRecommendations = upcomingRecommendations.flatMap((upcoming) => {
    const target = resolveRevisionTarget(upcoming.objectiveId);
    return target ? [{ upcoming, ...target }] : [];
  });
  const now = new Date().toISOString();
  const hasPracticeQuestions = getPracticeEligibleQuestions(
    pack,
    locale as AcademyLocale,
  ).length > 0;

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.screen, { backgroundColor: palette.canvas }]}>
      <AesScreenHeader
        title={t('academy.revision.title', locale)}
        subtitle={t('academy.revision.subtitle', locale)}
        wrapText
        onBack={backToAcademy}
        testID="academy-revision-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        {previewMode ? (
          <View
            style={[styles.previewBanner, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}
            testID="academy-revision-preview-banner"
          >
            <AppText style={[styles.body, { color: palette.banners.warning.text }, getAcademyTextLayout(direction)]}>
              {t('academy.preview.banner', locale)}
            </AppText>
          </View>
        ) : null}
        <AppText
          accessibilityRole="summary"
          tone="secondary"
          style={[styles.body, getAcademyTextLayout(direction)]}
          testID="academy-revision-explanation"
        >
          {t('academy.revision.explanation', locale)}
        </AppText>
        {dueRecommendations.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-revision-empty"
          >
            <AppText accessibilityRole="header" variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.revision.emptyTitle', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.body, getAcademyTextLayout(direction)]}>
              {t('academy.revision.emptyBody', locale)}
            </AppText>
            {hasPracticeQuestions ? (
              <AesButton
                title={t('academy.landing.openPracticeAction', locale)}
                onPress={() => navigation.navigate('academyPractice', { preview: previewMode })}
                testID="academy-revision-open-practice"
              />
            ) : null}
            <AesButton
              title={t('academy.backToCatalogue', locale)}
              variant="outline"
              onPress={backToAcademy}
              testID="academy-revision-back-to-catalogue"
            />
          </View>
        ) : dueRecommendations.map((recommendation) => {
          const objective = pack.objectives?.find((item) => item.id === recommendation.objectiveId);
          if (!objective) return null;
          const target = resolveRevisionTarget(recommendation.objectiveId);
          if (!target) {
            const safeStatement = objective.status === 'published'
              ? localizedAcademyText(objective.statement, locale)
              : undefined;
            return (
              <View
                key={recommendation.objectiveId}
                style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
                testID={`academy-revision-unavailable-${recommendation.objectiveId}`}
              >
                <AppText variant="card" style={getAcademyTextLayout(direction)}>
                  {safeStatement ?? t('academy.section.contentUnavailable', locale)}
                </AppText>
                <AppText tone="secondary" style={[styles.body, getAcademyTextLayout(direction)]}>
                  {t('academy.revision.unavailable', locale)}
                </AppText>
              </View>
            );
          }
          const { objective: resolvedObjective, lesson, objectiveStatement } = target;
          const reasonKey = getRevisionReasonKey(recommendation.reason);
          const due = new Date(recommendation.dueAt).getTime() <= new Date(now).getTime();
          return (
            <View
              key={recommendation.objectiveId}
              style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-revision-${recommendation.objectiveId}`}
            >
              <AppText accessibilityRole="header" variant="card" style={getAcademyTextLayout(direction)}>
                {objectiveStatement}
              </AppText>
              <AppText tone="secondary" style={[styles.body, getAcademyTextLayout(direction)]}>
                {t(reasonKey, locale)}
              </AppText>
              <AppText tone="secondary" style={[styles.body, getAcademyTextLayout(direction)]}>
                {due
                  ? t('academy.revision.dueNow', locale)
                  : t('academy.revision.scheduled', locale)}
              </AppText>
              <SanadPressable
                accessibilityRole="button"
                accessibilityLabel={t('academy.revision.open', locale)}
                onPress={() => navigation.navigate('academyLesson', {
                  moduleId: resolvedObjective.moduleId,
                  lessonId: lesson.id,
                  preview: previewMode,
                  revision: true,
                  objectiveId: recommendation.objectiveId,
                })}
                pressedOpacity={0.86}
                rippleTone="inverse"
                clipRipple
                style={[styles.openButton, { backgroundColor: palette.primaryAction }]}
                testID={`academy-revision-open-${recommendation.objectiveId}`}
              >
                <AppText variant="button" style={[{ color: palette.textInverse }, getAcademyTextLayout(direction)]}>
                  {t('academy.revision.open', locale)}
                </AppText>
              </SanadPressable>
            </View>
          );
        })}
        {resolvedUpcomingRecommendations.length > 0 ? (
          <View
            style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-revision-upcoming"
          >
            <AppText accessibilityRole="header" variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.revision.upcomingTitle', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.body, getAcademyTextLayout(direction)]}>
              {t('academy.revision.upcomingBody', locale)}
            </AppText>
            {resolvedUpcomingRecommendations.map(({ upcoming, objective, lesson, objectiveStatement }) => (
              <View key={upcoming.objectiveId} style={{ gap: 8 }}>
                <AppText variant="card" style={getAcademyTextLayout(direction)}>
                  {objectiveStatement}
                </AppText>
                <AppText
                  tone="secondary"
                  style={[styles.body, getAcademyTextLayout(direction)]}
                  testID={`academy-revision-upcoming-reason-${upcoming.objectiveId}`}
                >
                  {t(getRevisionReasonKey(upcoming.reason), locale)}
                </AppText>
                <AesButton
                  title={t('academy.revision.reviewEarly', locale)}
                  variant="outline"
                  onPress={() => navigation.navigate('academyLesson', {
                    moduleId: objective.moduleId,
                    lessonId: lesson.id,
                    preview: previewMode,
                    revision: true,
                    objectiveId: upcoming.objectiveId,
                  })}
                  testID={`academy-revision-early-${upcoming.objectiveId}`}
                />
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 36 },
  previewBanner: { borderWidth: 1, borderRadius: 14, padding: 14 },
  emptyCard: { borderWidth: 1, borderRadius: 16, padding: 20, gap: 10 },
  card: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 10 },
  body: { lineHeight: 24 },
  openButton: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 12 },
});
