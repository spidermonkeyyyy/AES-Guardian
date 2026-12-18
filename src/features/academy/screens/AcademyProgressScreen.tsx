import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { AnimatedProgressCard } from '../../../components/saved/AnimatedProgressCard';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesScreenHeader } from '../../aes-guardian/components';
import { t, getLayoutRowDirection, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import {
  getAcademyTextLayout,
  getPublishedModuleLessons,
  getPublishedEligibleAcademyLessons,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';
import {
  ActivityProgressOutcome,
  AcademyProgressSnapshot,
  getAcademyLessonProgressStatus,
  getAcademyLessonProgressStatusKey,
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';
import type { AcademyLocale } from '../types';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export const AcademyProgressScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy();
  const byContentVersion = useAcademyProgressStore((value) => value.byContentVersion);
  const clearSession = useAcademyProgressStore((value) => value.clearSession);

  const backToAcademy = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy');
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.progress.title', locale)} wrapText onBack={backToAcademy} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  const pack = state.content.pack;
  const contentKey = getAcademyProgressContentKey(pack.id, pack.version);
  const progress = getAcademyProgressSnapshot(byContentVersion, contentKey);
  const publishedModules = pack.modules.filter((module) => module.status === 'published');
  const publishedModuleIds = new Set(publishedModules.map((module) => module.id));
  const supplementaryLessons = pack.lessons.filter((lesson) =>
    lesson.status === 'published' &&
    lesson.curriculumScope === 'supplementary' &&
    publishedModuleIds.has(lesson.moduleId) &&
    pack.supplementaryLessonIds?.includes(lesson.id) === true);
  const eligibleLessons = getPublishedEligibleAcademyLessons(pack);
  const completedEligibleLessons = eligibleLessons.filter((lesson) => {
    const publishedActivityIds = lesson.activityIds.flatMap((activityId) => {
      const activity = pack.activities.find((item) =>
        item.id === activityId && item.status === 'published');
      return activity ? [activity.id] : [];
    });
    return getAcademyLessonProgressStatus(lesson.id, publishedActivityIds, progress) === 'completed';
  }).length;
  const eligibleActivityIds = Array.from(new Set(
    eligibleLessons.flatMap((lesson) =>
      lesson.activityIds.filter((activityId) =>
        pack.activities.some((item) => item.id === activityId && item.status === 'published'))),
  ));
  const correctActivitiesCount = eligibleActivityIds.filter((id) =>
    progress.completedActivityIds.includes(id) &&
    progress.activityOutcomes[id] !== 'incorrect' &&
    progress.activityOutcomes[id] !== 'ungraded').length;
  const needsReviewActivitiesCount = eligibleActivityIds.filter((id) =>
    progress.activityOutcomes[id] === 'incorrect').length;
  const ungradedExploredActivitiesCount = eligibleActivityIds.filter((id) =>
    progress.activityOutcomes[id] === 'ungraded' ||
    (progress.participatedUngradedActivityIds ?? []).includes(id) ||
    progress.completedScenarioIds.includes(id)).length;

  const confirmClear = () => Alert.alert(
    t('academy.progress.resetTitle', locale),
    t('academy.progress.resetBody', locale),
    [
      { text: t('academy.progress.cancel', locale), style: 'cancel' },
      {
        text: t('academy.progress.resetConfirm', locale),
        style: 'destructive',
        onPress: clearSession,
      },
    ],
  );

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-progress-screen">
      <AesScreenHeader
        title={t('academy.progress.title', locale)}
        wrapText
        onBack={backToAcademy}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[styles.notice, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
          accessibilityRole="summary"
          testID="academy-progress-privacy-notice"
        >
          <AppText
            style={[styles.noticeText, getAcademyTextLayout(direction)]}
            testID="academy-progress-session-explanation"
          >
            {t('academy.progress.privacyNotice', locale)}
          </AppText>
        </View>
        {eligibleLessons.length > 0 ? (
          <View
            style={[styles.summary, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-progress-summary"
          >
            {eligibleActivityIds.length > 0 ? (
              <AnimatedProgressCard
                icon={<AppIcon name="check-circle" size={18} color={palette.textInverse} decorative />}
                title={t('academy.progress.verifiedCardTitle', locale)}
                progressLabel={t('academy.progress.verifiedCardLabel', locale)}
                progressSubLabel={t('academy.progress.verifiedCardSubLabel', locale)}
                currentValue={correctActivitiesCount}
                maxValue={eligibleActivityIds.length}
                style={styles.verifiedCard}
                testID="academy-progress-verified-card"
              />
            ) : null}
            <AppText variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.progress.title', locale)}
            </AppText>
            <AppText variant="bodyEmphasis" style={getAcademyTextLayout(direction)}>
              {t('academy.progress.moduleCoverage', locale)
                .replace('{completed}', String(completedEligibleLessons))
                .replace('{total}', String(eligibleLessons.length))}
            </AppText>
            {eligibleActivityIds.length > 0 ? (
              <AppText
                variant="metadata"
                tone="secondary"
                style={getAcademyTextLayout(direction)}
                testID="academy-progress-breakdown"
              >
                {t('academy.progress.breakdownSummary', locale)
                  .replace('{correct}', String(correctActivitiesCount))
                  .replace('{needsReview}', String(needsReviewActivitiesCount))
                  .replace('{ungraded}', String(ungradedExploredActivitiesCount))}
              </AppText>
            ) : null}
            <View
              style={[styles.progressBar, { flexDirection: getLayoutRowDirection(direction), backgroundColor: palette.surfaceSubdued }]}
              testID="academy-progress-summary-bar"
              accessibilityRole="progressbar"
              accessibilityValue={{
                min: 0,
                max: eligibleLessons.length,
                now: completedEligibleLessons,
                text: `${completedEligibleLessons}/${eligibleLessons.length}`,
              }}
            >
              {eligibleLessons.map((lesson) => {
                const publishedActivityIds = lesson.activityIds.flatMap((activityId) => {
                  const activity = pack.activities.find((item) =>
                    item.id === activityId && item.status === 'published');
                  return activity ? [activity.id] : [];
                });
                const status = getAcademyLessonProgressStatus(
                  lesson.id,
                  publishedActivityIds,
                  progress,
                );
                return (
                  <View
                    key={lesson.id}
                    style={[
                      styles.progressSegment,
                      {
                        backgroundColor: status === 'completed'
                          ? palette.accentGreen
                          : status === 'needs_review'
                            ? palette.banners.warning.border
                            : status === 'explored_ungraded'
                              ? palette.primaryAction
                              : palette.borderSubdued,
                      },
                    ]}
                    testID={`academy-progress-summary-segment-${lesson.id}`}
                  />
                );
              })}
            </View>
          </View>
        ) : null}
        {publishedModules.length === 0 && supplementaryLessons.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID="academy-progress-empty"
          >
            <AppText style={[styles.noticeText, getAcademyTextLayout(direction)]}>
              {t('academy.progress.empty', locale)}
            </AppText>
          </View>
        ) : null}
        {publishedModules.map((module) => {
          const moduleTitle = localizedAcademyText(module.title, locale);
          if (!moduleTitle) return null;
          const lessons = getPublishedModuleLessons(module, pack.lessons);
          const completedLessons = lessons.filter((lesson) => {
            const activities = lesson.activityIds.filter((activityId) =>
              pack.activities.some((activity) =>
                activity.id === activityId && activity.status === 'published'));
            return getAcademyLessonProgressStatus(lesson.id, activities, progress) === 'completed';
          }).length;
          const viewed = progress.viewedModuleIds.includes(module.id);
          const coverage = t('academy.progress.moduleCoverage', locale)
            .replace('{completed}', String(completedLessons))
            .replace('{total}', String(lessons.length));
          return (
            <View
              key={module.id}
              style={[styles.moduleCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-progress-module-${module.id}`}
            >
              <SanadPressable
                accessibilityRole="button"
                accessibilityLabel={moduleTitle}
                onPress={() => navigation.navigate('academyModule', { moduleId: module.id })}
                pressedOpacity={0.86}
                rippleTone="surface"
                clipRipple
                style={styles.moduleHeader}
              >
                <AppText variant="card" style={[styles.moduleTitle, getAcademyTextLayout(direction)]}>
                  {moduleTitle}
                </AppText>
                <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                  {viewed
                    ? t('academy.progress.moduleViewed', locale)
                    : t('academy.progress.moduleNotViewed', locale)}
                </AppText>
                <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                  {coverage}
                </AppText>
              </SanadPressable>
              {lessons.map((lesson) => {
                const lessonTitle = localizedAcademyText(lesson.title, locale);
                if (!lessonTitle) return null;
                const activities = lesson.activityIds.flatMap((activityId) => {
                  const activity = pack.activities.find((item) =>
                    item.id === activityId && item.status === 'published');
                  return activity ? [activity] : [];
                });
                const lessonStatus = getAcademyLessonProgressStatus(
                  lesson.id,
                  activities.map((activity) => activity.id),
                  progress,
                );
                const lessonStatusText = t(getAcademyLessonProgressStatusKey(lessonStatus), locale);
                return (
                  <View key={lesson.id} style={[styles.lessonBlock, { borderTopColor: palette.borderSubdued }]}>
                    <SanadPressable
                      accessibilityRole="button"
                      accessibilityLabel={`${lessonTitle}, ${lessonStatusText}`}
                      onPress={() => navigation.navigate('academyLesson', {
                        moduleId: module.id,
                        lessonId: lesson.id,
                      })}
                      pressedOpacity={0.86}
                      rippleTone="surface"
                      clipRipple
                      style={[styles.lessonRow, { flexDirection: getLayoutRowDirection(direction) }]}
                    >
                      <AppText style={[styles.lessonTitle, getAcademyTextLayout(direction)]}>
                        {lessonTitle}
                      </AppText>
                      <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                        {lessonStatusText}
                      </AppText>
                    </SanadPressable>
                    {renderActivityProgressItems(activities, progress, locale, direction)}
                  </View>
                );
              })}
            </View>
          );
        })}
        {supplementaryLessons.length > 0 ? (
          <View
            style={[styles.moduleCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-progress-supplementary"
          >
            <AppText accessibilityRole="header" variant="card" style={getAcademyTextLayout(direction)}>
              {t('academy.supplementary.title', locale)}
            </AppText>
            {supplementaryLessons.map((lesson) => {
              const lessonTitle = localizedAcademyText(lesson.title, locale);
              if (!lessonTitle) return null;
              const activities = lesson.activityIds.flatMap((activityId) => {
                const activity = pack.activities.find((item) =>
                  item.id === activityId && item.status === 'published');
                return activity ? [activity] : [];
              });
              const lessonStatus = getAcademyLessonProgressStatus(
                lesson.id,
                activities.map(({ id }) => id),
                progress,
              );
              const lessonStatusText = t(getAcademyLessonProgressStatusKey(lessonStatus), locale);
              return (
                <View key={lesson.id} style={[styles.lessonBlock, { borderTopColor: palette.borderSubdued }]}>
                  <SanadPressable
                    accessibilityRole="button"
                    accessibilityLabel={`${lessonTitle}, ${lessonStatusText}`}
                    onPress={() => navigation.navigate('academyLesson', {
                      moduleId: lesson.moduleId,
                      lessonId: lesson.id,
                    })}
                    pressedOpacity={0.86}
                    rippleTone="surface"
                    clipRipple
                    style={[styles.lessonRow, { flexDirection: getLayoutRowDirection(direction) }]}
                    testID={`academy-progress-supplementary-lesson-${lesson.id}`}
                  >
                    <AppText style={[styles.lessonTitle, getAcademyTextLayout(direction)]}>
                      {lessonTitle}
                    </AppText>
                    <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                      {lessonStatusText}
                    </AppText>
                  </SanadPressable>
                  {renderActivityProgressItems(activities, progress, locale, direction)}
                </View>
              );
            })}
          </View>
        ) : null}
        <SanadPressable
          accessibilityRole="button"
          accessibilityLabel={t('academy.progress.reset', locale)}
          onPress={confirmClear}
          pressedOpacity={0.86}
          rippleTone="inverse"
          clipRipple
          style={[styles.resetButton, { backgroundColor: palette.primaryAction }]}
          testID="academy-progress-reset"
        >
          <AppText variant="button" style={{ color: palette.textInverse }}>
            {t('academy.progress.reset', locale)}
          </AppText>
        </SanadPressable>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 32 },
  notice: { borderWidth: 1, borderRadius: 14, padding: 16 },
  noticeText: { lineHeight: 24 },
  summary: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 10 },
  verifiedCard: { maxWidth: undefined, alignSelf: 'stretch' },
  progressBar: {
    width: '100%',
    minHeight: 12,
    gap: 4,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressSegment: {
    flex: 1,
    minWidth: 8,
    minHeight: 12,
  },
  moduleCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 12 },
  moduleHeader: { gap: 6 },
  moduleTitle: { lineHeight: 24 },
  emptyCard: { borderWidth: 1, borderRadius: 14, padding: 18 },
  lessonBlock: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 10, gap: 8 },
  lessonRow: { minHeight: 48, alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  lessonTitle: { flex: 1, lineHeight: 22 },
  activityEntry: { gap: 2 },
  activityStatus: { paddingStart: 12 },
  activityDetail: { paddingStart: 20 },
  resetButton: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 12 },
});

function formatShortOutcome(outcome: ActivityProgressOutcome, locale: AcademyLocale): string {
  switch (outcome) {
    case 'correct':
      return t('academy.progress.outcomeCorrect', locale);
    case 'incorrect':
      return t('academy.progress.outcomeIncorrect', locale);
    case 'ungraded':
      return t('academy.progress.outcomeUngraded', locale);
  }
}

function getActivityDetailLine(
  activityId: string,
  progress: AcademyProgressSnapshot,
  locale: AcademyLocale,
): string | undefined {
  const firstAttempt = progress.firstAttemptOutcomes[activityId];
  const retries = progress.retryOutcomes[activityId] ?? [];
  const latestOutcome = progress.activityOutcomes[activityId];
  const hintViewed =
    firstAttempt?.hintUsed === true ||
    retries.some((entry) => entry.hintUsed) ||
    progress.hintedActivityIds.includes(activityId);

  const parts: string[] = [];
  if (firstAttempt && (retries.length > 0 || (latestOutcome && firstAttempt.outcome !== latestOutcome))) {
    parts.push(
      t('academy.progress.firstAttempt', locale).replace(
        '{outcome}',
        formatShortOutcome(firstAttempt.outcome, locale),
      ),
    );
    if (retries.length > 0) {
      parts.push(
        t('academy.progress.retriesCount', locale).replace('{count}', String(retries.length)),
      );
    }
  }
  if (hintViewed) {
    parts.push(t('academy.progress.hintViewed', locale));
  }
  return parts.length > 0 ? parts.join(' · ') : undefined;
}

function renderActivityProgressItems(
  activities: { id: string }[],
  progress: AcademyProgressSnapshot,
  locale: AcademyLocale,
  direction: 'ltr' | 'rtl',
) {
  return activities.map((activity, index) => {
    const latestOutcome = progress.activityOutcomes[activity.id];
    const completed = progress.completedActivityIds.includes(activity.id);
    const ungradedExplored =
      (progress.participatedUngradedActivityIds ?? []).includes(activity.id) ||
      progress.completedScenarioIds.includes(activity.id);
    const attempted = progress.attemptedActivityIds.includes(activity.id);
    const activityStatus = latestOutcome === 'incorrect'
      ? t('academy.progress.activityIncorrect', locale)
      : latestOutcome === 'ungraded' || ungradedExplored
        ? t('academy.progress.activityUngraded', locale)
        : latestOutcome === 'correct' || completed
          ? t('academy.progress.activityCorrect', locale)
          : attempted
            ? t('academy.progress.activityAttempted', locale)
            : t('academy.progress.activityNotStarted', locale);
    const labelPrefix = t('academy.progress.activityLabel', locale).replace(
      '{number}',
      String(index + 1),
    );
    const detailLine = getActivityDetailLine(activity.id, progress, locale);
    const summaryText = `${labelPrefix}: ${activityStatus}`;
    const accessibilityText = detailLine ? `${summaryText}. ${detailLine}` : summaryText;

    return (
      <View key={activity.id} style={styles.activityEntry}>
        <AppText
          variant="metadata"
          tone="secondary"
          style={[styles.activityStatus, getAcademyTextLayout(direction)]}
          accessibilityLabel={accessibilityText}
          testID={`academy-progress-activity-${activity.id}`}
        >
          {summaryText}
        </AppText>
        {detailLine ? (
          <AppText
            variant="metadata"
            tone="secondary"
            style={[styles.activityDetail, getAcademyTextLayout(direction)]}
            testID={`academy-progress-activity-detail-${activity.id}`}
          >
            {detailLine}
          </AppText>
        ) : null}
      </View>
    );
  });
}
