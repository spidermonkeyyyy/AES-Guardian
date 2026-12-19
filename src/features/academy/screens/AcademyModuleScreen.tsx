import React, { useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesButton, AesScreenHeader } from '../../aes-guardian/components';
import { t, getLayoutRowDirection, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import {
  getAcademyTextLayout,
  getPublishedModuleLessons,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';
import {
  getAcademyLessonProgressStatus,
  getAcademyLessonProgressStatusKey,
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';
import { getObjectiveDisplayState } from '../learning-engine';
import { getPracticeEligibleQuestions } from '../practice';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import type { AcademyLocale } from '../types';
import { useAcademySessionStore } from '../session';

type Navigation = NativeStackNavigationProp<RootStackParamList>;
type ModuleRoute = RouteProp<RootStackParamList, 'academyModule'>;

export const AcademyModuleScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const { params } = useRoute<ModuleRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const previewMode = params.preview === true;
  const { state, retry } = usePublishedAcademy({
    previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined,
  });
  const markModuleViewed = useAcademyProgressStore((value) => value.markModuleViewed);
  const byContentVersion = useAcademyProgressStore((value) => value.byContentVersion);
  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const contentKey = pack ? getAcademyProgressContentKey(pack.id, pack.version) : undefined;

  useEffect(() => {
    if (!pack || !contentKey) return;
    const module = pack.modules.find((item) =>
      item.id === params.moduleId && item.status === 'published');
    if (module) {
      markModuleViewed(contentKey, module.id);
      useAcademySessionStore.getState().openModule(module.id);
    }
  }, [contentKey, markModuleViewed, pack, params.moduleId]);

  const backToCatalogue = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy', previewMode ? { preview: true } : undefined);
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.title', locale)} wrapText onBack={backToCatalogue} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  const module = state.content.pack.modules.find((item) =>
    item.id === params.moduleId && item.status === 'published');
  if (!module) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.title', locale)} wrapText onBack={backToCatalogue} />
        <View style={styles.notFound} accessibilityRole="alert">
          <AppText style={[styles.notFoundText, getAcademyTextLayout(direction)]}>
            {t('academy.module.notFound', locale)}
          </AppText>
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={t('academy.backToCatalogue', locale)}
            onPress={backToCatalogue}
            pressedOpacity={0.86}
            rippleTone="inverse"
            clipRipple
            style={[styles.backButton, { backgroundColor: palette.primaryAction }]}
            testID="academy-module-not-found-back"
          >
            <AppText variant="button" style={[{ color: palette.textInverse }, getAcademyTextLayout(direction)]}>
              {t('academy.backToCatalogue', locale)}
            </AppText>
          </SanadPressable>
        </View>
      </SafeAreaView>
    );
  }

  const title = localizedAcademyText(module.title, locale);
  const description = localizedAcademyText(module.description, locale);
  const lessons = getPublishedModuleLessons(module, state.content.pack.lessons);
  const progress = contentKey
    ? getAcademyProgressSnapshot(byContentVersion, contentKey)
    : undefined;
  const lessonStatuses = lessons.map((lesson) => {
    const publishedActivityIds = lesson.activityIds.filter((activityId) =>
      state.content.pack.activities.some((activity) =>
        activity.id === activityId && activity.status === 'published'));
    const status = progress
      ? getAcademyLessonProgressStatus(lesson.id, publishedActivityIds, progress)
      : 'not_started';
    return { lesson, status };
  });
  const completedLessonsCount = lessonStatuses.filter(({ status }) => status === 'completed').length;
  const hasAnyModuleProgress = lessonStatuses.some(({ status }) => status !== 'not_started');
  const nextIncompleteLesson = lessonStatuses.find(({ status }) =>
    status !== 'completed' && status !== 'explored_ungraded')?.lesson;
  const nextIncompleteLessonTitle = nextIncompleteLesson
    ? (localizedAcademyText(nextIncompleteLesson.title, locale) ?? nextIncompleteLesson.id)
    : undefined;
  const hasPublishedPractice = getPracticeEligibleQuestions(
    state.content.pack,
    locale as AcademyLocale,
  ).length > 0;

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-module-screen">
      <AesScreenHeader
        title={title ?? t('academy.section.contentUnavailable', locale)}
        subtitle={description}
        wrapText
        onBack={backToCatalogue}
        testID="academy-module-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        {previewMode ? (
          <View
            style={[styles.previewBanner, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}
            testID="academy-module-preview-banner"
          >
            <AppText style={[styles.previewText, { color: palette.banners.warning.text }, getAcademyTextLayout(direction)]}>
              {t('academy.preview.banner', locale)}
            </AppText>
          </View>
        ) : null}
        {module.objectiveIds && module.objectiveIds.length > 0 ? (
          <View
            style={[styles.objectiveCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-module-objectives"
          >
            <AppText variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.module.objectives', locale)}
            </AppText>
            {module.objectiveIds.map((objectiveId) => {
              const objective = state.content.pack.objectives?.find((item) => item.id === objectiveId);
              if (!objective) return null;
              const objectiveProgress = progress?.objectiveProgress[objectiveId];
              const displayState = objectiveProgress
                ? getObjectiveDisplayState(objectiveProgress, new Date().toISOString())
                : undefined;
              return (
                <AppText key={objectiveId} tone="secondary" style={getAcademyTextLayout(direction)}>
                  {localizedAcademyText(objective.statement, locale) ?? t('academy.section.contentUnavailable', locale)}
                  {objectiveProgress && displayState ? ` · ${displayState === 'correct_response_observed'
                      ? t('academy.objective.correctResponseObserved', locale)
                      : displayState === 'due_for_revision'
                        ? t('academy.objective.dueForRevision', locale)
                        : displayState === 'completed'
                          ? t('academy.objective.completed', locale)
                          : displayState === 'in_progress'
                            ? t('academy.objective.inProgress', locale)
                            : t('academy.objective.notStarted', locale)}` : ''}
                </AppText>
              );
            })}
          </View>
        ) : null}
        {lessons.length > 0 ? (
          <View
            style={[styles.progressSummaryCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-module-progress-summary"
          >
            <AppText variant="bodyEmphasis" style={getAcademyTextLayout(direction)}>
              {t('academy.progress.moduleCoverage', locale)
                .replace('{completed}', String(completedLessonsCount))
                .replace('{total}', String(lessons.length))}
            </AppText>
            <View
              style={[styles.progressBar, { flexDirection: getLayoutRowDirection(direction), backgroundColor: palette.surfaceSubdued }]}
              accessibilityRole="progressbar"
              accessibilityValue={{
                min: 0,
                max: lessons.length,
                now: completedLessonsCount,
                text: `${completedLessonsCount}/${lessons.length}`,
              }}
              testID="academy-module-progress-bar"
            >
              {lessonStatuses.map(({ lesson, status }) => (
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
                />
              ))}
            </View>
            {nextIncompleteLesson && nextIncompleteLessonTitle ? (
              <AesButton
                title={t(
                  hasAnyModuleProgress ? 'academy.module.continueLesson' : 'academy.module.startLesson',
                  locale,
                ).replace('{lesson}', nextIncompleteLessonTitle)}
                onPress={() => navigation.navigate('academyLesson', {
                  moduleId: module.id,
                  lessonId: nextIncompleteLesson.id,
                  preview: previewMode,
                })}
                testID="academy-module-continue"
              />
            ) : (
              <>
                <AppText tone="secondary" style={[styles.completedModuleText, getAcademyTextLayout(direction)]}>
                  {t('academy.module.completedSummary', locale)}
                </AppText>
                {hasPublishedPractice ? (
                  <AesButton
                    title={t('academy.landing.openPracticeAction', locale)}
                    variant="outline"
                    onPress={() => navigation.navigate('academyPractice', { preview: previewMode })}
                    testID="academy-module-open-practice"
                  />
                ) : null}
              </>
            )}
          </View>
        ) : null}
        {lessons.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID="academy-module-empty-lessons"
          >
            <AppIcon name="book-open" size={28} color={palette.primaryAction} decorative />
            <AppText tone="secondary" style={[styles.emptyText, getAcademyTextLayout(direction)]}>
              {t('academy.module.noLessons', locale)}
            </AppText>
          </View>
        ) : lessons.map((lesson) => {
          const lessonTitle = localizedAcademyText(lesson.title, locale);
          if (!lessonTitle) return null;
          const duration = typeof lesson.estimatedMinutes === 'number' && lesson.estimatedMinutes > 0
            ? `${lesson.estimatedMinutes} ${t('academy.minutes', locale)}`
            : undefined;
          const lessonStatus = lessonStatuses.find((entry) => entry.lesson.id === lesson.id)?.status ?? 'not_started';
          return (
            <SanadPressable
              key={lesson.id}
              accessibilityRole="button"
              accessibilityLabel={`${t('academy.lesson.open', locale)}: ${lessonTitle}`}
              accessibilityHint={duration}
              onPress={() => navigation.navigate('academyLesson', {
                moduleId: module.id,
                lessonId: lesson.id,
                preview: previewMode,
              })}
              pressedOpacity={0.86}
              rippleTone="surface"
              clipRipple
              style={[styles.lessonCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-lesson-${lesson.id}`}
            >
              <View style={[styles.lessonRow, { flexDirection: getLayoutRowDirection(direction) }]}>
                <View style={styles.lessonText}>
                  <AppText variant="card" style={getAcademyTextLayout(direction)}>
                    {lessonTitle}
                  </AppText>
                  {duration ? (
                    <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                      {duration}
                    </AppText>
                  ) : null}
                  <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                    {lessonStatus === 'not_started'
                      ? t('academy.lesson.open', locale)
                      : t(getAcademyLessonProgressStatusKey(lessonStatus), locale)}
                  </AppText>
                </View>
                <AppIcon name="forward-chevron" size={20} color={palette.primaryAction} decorative />
              </View>
            </SanadPressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 32 },
  previewBanner: { borderWidth: 1, borderRadius: 14, padding: 14 },
  previewText: { lineHeight: 22 },
  objectiveCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 8 },
  progressSummaryCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 12 },
  progressBar: {
    minHeight: 12,
    width: '100%',
    gap: 4,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressSegment: { flex: 1, minWidth: 8, minHeight: 12 },
  completedModuleText: { lineHeight: 22 },
  emptyCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  emptyText: { textAlign: 'center', lineHeight: 24 },
  lessonCard: { borderWidth: 1, borderRadius: 14, padding: 16, minHeight: 56, gap: 8 },
  lessonRow: { alignItems: 'center', gap: 12 },
  lessonText: { flex: 1, gap: 6 },
  notFound: { flex: 1, justifyContent: 'center', padding: 24, gap: 24 },
  notFoundText: { lineHeight: 24 },
  backButton: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 12 },
});
