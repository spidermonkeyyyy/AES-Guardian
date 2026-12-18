import React, { useEffect, useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesButton, AesScreenHeader } from '../components';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import {
  getLayoutRowDirection,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAcademyAccessStore, useDemoRoleStore } from '../../../core';
import type { RootStackParamList } from '../../../navigation/routes';
import { ACADEMY_MODULE_IDS } from '../../academy/modules';
import { AcademyLoadStateView } from '../../academy/screens/AcademyLoadStateView';
import {
  getAcademyTextLayout,
  getPublishedEligibleAcademyLessons,
  getPublishedModuleLessons,
  isPublishedLessonAccessible,
  localizedAcademyText,
  usePublishedAcademy,
} from '../../academy/usePublishedAcademy';
import { PREVIEW_ACADEMY_CONTENT } from '../../academy/preview';
import { getPublishedAcademyGlossaryTerms } from '../../academy/glossary';
import { getPracticeEligibleQuestions } from '../../academy/practice';
import { buildAcademySearchIndex } from '../../academy/search-index';
import type { AcademyLocale } from '../../academy/types';
import {
  getAcademyLessonProgressStatus,
  getAcademyLessonProgressStatusKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../../academy';
import { getRevisionRecommendations } from '../../academy/learning-engine';
import { getAcademyProgressContentKey } from '../../academy/learner-progress';
import { useAcademySessionStore } from '../../academy/session';

type Navigation = NativeStackNavigationProp<RootStackParamList>;
type AcademyRoute = RouteProp<RootStackParamList, 'academy'>;

export const AcademyLandingScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<AcademyRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { isGuest, exitGuest } = useAcademyAccessStore();
  const clearRoleSelection = useDemoRoleStore((state) => state.clearRoleSelection);
  const previewMode = route.params?.preview === true;
  const { state, retry } = usePublishedAcademy({
    previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined,
  });
  const byContentVersion = useAcademyProgressStore((value) => value.byContentVersion);

  useEffect(() => {
    const session = useAcademySessionStore.getState();
    if (session.lifecycle === 'ended') {
      session.startSession(locale as AcademyLocale);
    } else {
      useAcademySessionStore.setState({ locale: locale as AcademyLocale });
    }
  }, [locale]);

  const resetAcademySession = () => {
    useAcademyProgressStore.getState().clearSession();
    useAcademySessionStore.getState().resetSession(locale as AcademyLocale);
  };

  const modules = useMemo(() => {
    if (state.status !== 'ready') return [];
    return state.content.modules
      .filter((module) => module.status === 'published')
      .sort((left, right) => {
        const leftIndex = ACADEMY_MODULE_IDS.findIndex((id) => id === left.id);
        const rightIndex = ACADEMY_MODULE_IDS.findIndex((id) => id === right.id);
        return (leftIndex < 0 ? Number.MAX_SAFE_INTEGER : leftIndex)
          - (rightIndex < 0 ? Number.MAX_SAFE_INTEGER : rightIndex);
      });
  }, [state]);

  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const contentKey = pack ? getAcademyProgressContentKey(pack.id, pack.version) : undefined;
  const progress = contentKey
    ? getAcademyProgressSnapshot(byContentVersion, contentKey)
    : undefined;
  const publishedEligibleLessons = pack
    ? getPublishedEligibleAcademyLessons(pack)
    : [];
  const completedPublishedLessons = pack
    ? publishedEligibleLessons.filter((lesson) => {
      const publishedActivityIds = lesson.activityIds.flatMap((activityId) => {
        const activity = pack.activities.find((item) =>
          item.id === activityId && item.status === 'published');
        return activity ? [activity.id] : [];
      });
      return progress
        ? getAcademyLessonProgressStatus(lesson.id, publishedActivityIds, progress) === 'completed'
        : false;
    }).length
    : 0;
  const supplementaryLessons = pack
    ? pack.lessons.filter((lesson) =>
      lesson.curriculumScope === 'supplementary' &&
      isPublishedLessonAccessible(pack, lesson) &&
      Boolean(localizedAcademyText(lesson.title, locale)))
    : [];
  const revisions = progress
    ? getRevisionRecommendations(progress.objectiveProgress, new Date().toISOString())
    : [];
  const continueTarget = pack && progress
    ? [
      ...modules.flatMap((module) =>
        getPublishedModuleLessons(module, pack.lessons)
          .map((lesson) => ({ moduleId: module.id, lesson }))),
      ...supplementaryLessons.map((lesson) => ({ moduleId: lesson.moduleId, lesson })),
    ]
      .find(({ lesson }) => {
        const publishedActivityIds = lesson.activityIds.filter((activityId) =>
          pack.activities.some((activity) =>
            activity.id === activityId && activity.status === 'published'));
        const lessonStatus = getAcademyLessonProgressStatus(
          lesson.id,
          publishedActivityIds,
          progress,
        );
        return (
          lessonStatus !== 'completed' &&
          lessonStatus !== 'explored_ungraded' &&
          !(progress.completedLessonIds.includes(lesson.id) && lessonStatus !== 'needs_review')
        );
      })
    : undefined;

  const handleExitGuest = () => {
    if (!isGuest) return;
    exitGuest();
    clearRoleSelection();
    navigation.replace('aesAccess');
  };

  const academyLocale = locale as AcademyLocale;
  const hasAnyLearningContent = modules.length > 0 || supplementaryLessons.length > 0;
  const hasStartedSession = Boolean(
    progress &&
      (progress.openedLessonIds.length > 0 ||
        progress.attemptedActivityIds.length > 0 ||
        progress.completedLessonIds.length > 0),
  );
  const continueActionLabel = t(
    hasStartedSession ? 'academy.dashboard.continue' : 'academy.landing.start',
    locale,
  );
  const continueTargetTitle = continueTarget
    ? localizedAcademyText(continueTarget.lesson.title, locale)
    : undefined;

  const availability = useMemo(() => {
    if (state.status !== 'ready' || !pack) {
      return {
        hasPractice: false,
        hasSearch: false,
        hasGlossary: false,
        hasProgress: false,
      };
    }
    return {
      hasPractice: getPracticeEligibleQuestions(pack, academyLocale).length > 0,
      hasSearch: !previewMode && buildAcademySearchIndex(pack, academyLocale).length > 0,
      hasGlossary: !previewMode && getPublishedAcademyGlossaryTerms(pack, academyLocale).length > 0,
      hasProgress: !previewMode && (modules.length > 0 || publishedEligibleLessons.length > 0),
    };
  }, [academyLocale, modules.length, pack, previewMode, publishedEligibleLessons.length, state.status]);

  const secondaryTools = [
    ...(availability.hasSearch ? [{
      key: 'search',
      icon: 'search' as const,
      label: t('academy.search.title', locale),
      testID: 'academy-open-search',
      onPress: () => navigation.navigate('academySearch'),
    }] : []),
    ...(availability.hasGlossary ? [{
      key: 'glossary',
      icon: 'book' as const,
      label: t('academy.glossary', locale),
      testID: 'academy-open-glossary',
      onPress: () => navigation.navigate('academyGlossary'),
    }] : []),
    ...(((pack?.lessons.length ?? 0) > 0 && (pack?.sourceReferences?.length ?? 0) > 0) ? [{
      key: 'references',
      icon: 'document' as const,
      label: t('academy.references.title', locale),
      testID: 'academy-open-references',
      onPress: () => navigation.navigate('academyReferences', { preview: previewMode }),
    }] : []),
    ...(availability.hasPractice ? [{
      key: 'practice',
      icon: 'target' as const,
      label: t('academy.practice.title', locale),
      testID: 'academy-open-practice',
      onPress: () => navigation.navigate('academyPractice', { preview: previewMode }),
    }] : []),
    ...(availability.hasProgress ? [{
      key: 'progress',
      icon: 'bar-chart-2' as const,
      label: t('academy.progress.title', locale),
      testID: 'academy-open-progress',
      onPress: () => navigation.navigate('academyProgress'),
    }] : []),
  ];

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-landing-screen">
      <AesScreenHeader
        title={t('academy.title', locale)}
        subtitle={t('academy.description', locale)}
        wrapText
        onBack={isGuest ? handleExitGuest : () => navigation.goBack()}
        testID="academy-landing-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[
            styles.independentNotice,
            { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border },
            { flexDirection: getLayoutRowDirection(direction) },
          ]}
        >
          <AppIcon name="book-open" size={24} color={palette.banners.info.text} decorative />
          <AppText
            style={[
              styles.noticeText,
              { color: palette.banners.info.text, ...getAcademyTextLayout(direction) },
            ]}
          >
            {t('academy.independentNotice', locale)}
          </AppText>
        </View>

        {previewMode ? (
          <View
            style={[styles.previewBanner, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}
            testID="academy-preview-banner"
          >
            <AppText style={[styles.previewText, { color: palette.banners.warning.text }, getAcademyTextLayout(direction)]}>
              {t('academy.preview.banner', locale)}
            </AppText>
            <SanadPressable
              accessibilityRole="button"
              accessibilityLabel={t('academy.preview.exit', locale)}
              onPress={() => navigation.replace('academy')}
              pressedOpacity={0.82}
              rippleTone="surface"
              clipRipple
              style={styles.previewExit}
              testID="academy-preview-exit"
            >
              <AppText style={{ color: palette.primaryAction }}>
                {t('academy.preview.exit', locale)}
              </AppText>
            </SanadPressable>
          </View>
        ) : null}

        {progress ? (
          <View
            style={[styles.dashboard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-dashboard"
          >
            <AppText variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.dashboard.title', locale)}
            </AppText>
            {publishedEligibleLessons.length > 0 ? (
              <View testID="academy-published-progress-summary">
                <AppText
                  variant="bodyEmphasis"
                  style={[getAcademyTextLayout(direction), { marginBottom: 8 }]}
                  testID="academy-published-progress-count"
                >
                  {t('academy.progress.moduleCoverage', locale)
                    .replace('{completed}', String(completedPublishedLessons))
                    .replace('{total}', String(publishedEligibleLessons.length))}
                </AppText>
                <View
                  style={[styles.progressBar, { flexDirection: getLayoutRowDirection(direction), backgroundColor: palette.surfaceSubdued }]}
                  testID="academy-published-progress-bar"
                  accessibilityRole="progressbar"
                  accessibilityValue={{
                    min: 0,
                    max: publishedEligibleLessons.length,
                    now: completedPublishedLessons,
                    text: `${completedPublishedLessons}/${publishedEligibleLessons.length}`,
                  }}
                >
                  {publishedEligibleLessons.map((lesson) => {
                    const publishedActivityIds = lesson.activityIds.flatMap((activityId) => {
                      const activity = pack?.activities.find((item) =>
                        item.id === activityId && item.status === 'published');
                      return activity ? [activity.id] : [];
                    });
                    const status = progress
                      ? getAcademyLessonProgressStatus(lesson.id, publishedActivityIds, progress)
                      : 'not_started';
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
                        testID={`academy-published-progress-segment-${lesson.id}`}
                      />
                    );
                  })}
                </View>
              </View>
            ) : null}
            <View style={[styles.dashboardGrid, { flexDirection: getLayoutRowDirection(direction) }]}>
              <View style={styles.metric}>
                <AppText variant="title">{progress.completedLessonIds.length}</AppText>
                <AppText tone="secondary" style={getAcademyTextLayout(direction)}>{t('academy.dashboard.lessons', locale)}</AppText>
              </View>
              <View style={styles.metric}>
                <AppText variant="title">
                  {Object.values(progress.objectiveProgress)
                    .filter((item) => item.state === 'correct_response_observed').length}
                </AppText>
                <AppText tone="secondary" style={getAcademyTextLayout(direction)}>{t('academy.dashboard.objectivesLatestResponseCorrect', locale)}</AppText>
              </View>
            </View>
            {continueTarget ? (
              <SanadPressable
                accessibilityRole="button"
                accessibilityLabel={continueTargetTitle
                  ? `${continueActionLabel}: ${continueTargetTitle}`
                  : continueActionLabel}
                onPress={() => navigation.navigate('academyLesson', {
                  moduleId: continueTarget.moduleId,
                  lessonId: continueTarget.lesson.id,
                  preview: previewMode,
                })}
                pressedOpacity={0.86}
                rippleTone="inverse"
                clipRipple
                style={[styles.continueButton, { backgroundColor: palette.primaryAction }]}
                testID="academy-dashboard-continue"
              >
                <AppText variant="button" style={{ color: palette.textInverse }}>
                  {continueActionLabel}
                </AppText>
              </SanadPressable>
            ) : publishedEligibleLessons.length > 0 && revisions.length === 0 ? (
              <View style={styles.completedDashboardBox} testID="academy-dashboard-completed">
                <AppText tone="secondary" style={[styles.completedDashboardText, getAcademyTextLayout(direction)]}>
                  {t('academy.landing.allCompletedNote', locale)}
                </AppText>
                {availability.hasPractice ? (
                  <AesButton
                    title={t('academy.landing.openPracticeAction', locale)}
                    onPress={() => navigation.navigate('academyPractice', { preview: previewMode })}
                    variant="outline"
                    testID="academy-dashboard-practice"
                  />
                ) : null}
              </View>
            ) : null}
            {revisions.length > 0 ? (
              <SanadPressable
                accessibilityRole="button"
                accessibilityLabel={t('academy.dashboard.revisionDue', locale).replace('{count}', String(revisions.length))}
                onPress={() => navigation.navigate('academyRevision', { preview: previewMode })}
                pressedOpacity={0.86}
                rippleTone="surface"
                clipRipple
                style={[styles.revisionButton, { borderColor: palette.primaryAction }]}
                testID="academy-dashboard-revision"
              >
                <AppText style={{ color: palette.primaryAction }}>
                  {t('academy.dashboard.revisionDue', locale).replace('{count}', String(revisions.length))}
                </AppText>
              </SanadPressable>
            ) : null}
            <AesButton
              title={t('academy.session.reset', locale)}
              onPress={resetAcademySession}
              variant="outline"
              testID="academy-session-reset"
            />
          </View>
        ) : null}

        {state.status === 'loading' || state.status === 'error' ? (
          <AcademyLoadStateView state={state.status} onRetry={retry} />
        ) : state.content.localeDeferred ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID="academy-locale-deferred-notice"
          >
            <AppIcon name="globe" size={32} color={palette.primaryAction} decorative />
            <AppText variant="section" style={[styles.emptyTitle, getAcademyTextLayout(direction)]}>
              {t('academy.section.contentUnavailable', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.emptyBody, getAcademyTextLayout(direction)]}>
              {t('academy.empty.body', locale)}
            </AppText>
          </View>
        ) : modules.length === 0 && supplementaryLessons.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID="academy-empty-state"
          >
            <AppIcon name="book-open" size={32} color={palette.primaryAction} decorative />
            <AppText variant="section" style={[styles.emptyTitle, getAcademyTextLayout(direction)]}>
              {t('academy.empty.title', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.emptyBody, getAcademyTextLayout(direction)]}>
              {t('academy.empty.body', locale)}
            </AppText>
          </View>
        ) : (
          <>
            {modules.length > 0 ? (
              <AppText
                accessibilityRole="header"
                variant="section"
                style={[styles.sectionHeading, getAcademyTextLayout(direction)]}
                testID="academy-curriculum-title"
              >
                {t('academy.landing.curriculumTitle', locale)}
              </AppText>
            ) : !previewMode && supplementaryLessons.length > 0 ? (
              <View
                style={[styles.pendingCurriculumCard, { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued }]}
                accessibilityRole="summary"
                testID="academy-curriculum-pending-note"
              >
                <AppText
                  accessibilityRole="header"
                  variant="section"
                  style={getAcademyTextLayout(direction)}
                  testID="academy-curriculum-title"
                >
                  {t('academy.landing.curriculumTitle', locale)}
                </AppText>
                <AppText tone="secondary" style={[styles.moduleDescription, getAcademyTextLayout(direction)]}>
                  {t('academy.landing.corePendingNote', locale)}
                </AppText>
              </View>
            ) : null}
            {modules.map((module) => {
          const title = localizedAcademyText(module.title, locale);
          const description = localizedAcademyText(module.description, locale);
          if (!title || !description) return null;
          return (
            <SanadPressable
              key={module.id}
              accessibilityRole="button"
              accessibilityLabel={`${t('academy.module.open', locale)}: ${title}; ${t(previewMode ? 'academy.preview.label' : 'academy.module.published', locale)}`}
              accessibilityHint={description}
              accessibilityState={{ disabled: false }}
              onPress={() => navigation.navigate('academyModule', {
                moduleId: module.id,
                preview: previewMode,
              })}
              pressedOpacity={0.86}
              rippleTone="surface"
              clipRipple
              style={[styles.moduleCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-module-${module.id}`}
            >
              <View style={[styles.moduleHeader, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AppText variant="card" style={[styles.moduleTitle, getAcademyTextLayout(direction)]}>
                  {title}
                </AppText>
                <View
                  style={[styles.statusBadge, { backgroundColor: previewMode ? palette.banners.warning.bg : palette.banners.success.bg }]}
                  testID={`academy-module-badge-${module.id}`}
                >
                  <AppText variant="metadata" style={{ color: previewMode ? palette.banners.warning.text : palette.banners.success.text }}>
                    {previewMode ? t('academy.preview.label', locale) : t('academy.module.published', locale)}
                  </AppText>
                </View>
              </View>
              <AppText tone="secondary" style={[styles.moduleDescription, getAcademyTextLayout(direction)]}>
                {description}
              </AppText>
              <View style={[styles.openLabel, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AppText variant="label" style={{ color: palette.primaryAction }}>
                  {t('academy.module.open', locale)}
                </AppText>
                <AppIcon name="forward-chevron" size={18} color={palette.primaryAction} decorative />
              </View>
            </SanadPressable>
          );
        })}
          </>
        )}

        {supplementaryLessons.length > 0 ? (
          <View
            style={[styles.supplementaryCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-supplementary-lessons"
          >
            <AppText accessibilityRole="header" variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.supplementary.title', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.moduleDescription, getAcademyTextLayout(direction)]}>
              {t('academy.supplementary.description', locale)}
            </AppText>
            {supplementaryLessons.map((lesson) => {
              const lessonTitle = localizedAcademyText(lesson.title, locale);
              if (!lessonTitle) return null;
              const publishedActivityIds = lesson.activityIds.filter((activityId) =>
                pack?.activities.some((activity) =>
                  activity.id === activityId && activity.status === 'published'));
              const status = progress
                ? getAcademyLessonProgressStatus(lesson.id, publishedActivityIds, progress)
                : 'not_started';
              const statusText = t(getAcademyLessonProgressStatusKey(status), locale);
              return (
                <SanadPressable
                  key={lesson.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${t('academy.lesson.open', locale)}: ${lessonTitle}`}
                  accessibilityHint={statusText}
                  onPress={() => navigation.navigate('academyLesson', {
                    moduleId: lesson.moduleId,
                    lessonId: lesson.id,
                    preview: previewMode,
                  })}
                  pressedOpacity={0.86}
                  rippleTone="surface"
                  clipRipple
                  style={[styles.supplementaryLesson, { borderColor: palette.borderSubdued }]}
                  testID={`academy-supplementary-lesson-${lesson.id}`}
                >
                  <AppText variant="card" style={getAcademyTextLayout(direction)}>
                    {lessonTitle}
                  </AppText>
                  <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                    {statusText}
                  </AppText>
                </SanadPressable>
              );
            })}
          </View>
        ) : null}

        {state.status === 'ready' && secondaryTools.length > 0 ? (
          <View
            style={[styles.toolsSection, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-tools-section"
          >
            <AppText
              accessibilityRole="header"
              variant="section"
              style={getAcademyTextLayout(direction)}
              testID="academy-tools-title"
            >
              {t('academy.landing.toolsTitle', locale)}
            </AppText>
            {secondaryTools.map((tool) => (
              <SanadPressable
                key={tool.key}
                accessibilityRole="button"
                accessibilityLabel={tool.label}
                onPress={tool.onPress}
                pressedOpacity={0.86}
                rippleTone="surface"
                clipRipple
                style={[
                  styles.toolRow,
                  {
                    borderColor: palette.borderSubdued,
                    flexDirection: getLayoutRowDirection(direction),
                  },
                ]}
                testID={tool.testID}
              >
                <View style={[styles.toolLabelGroup, { flexDirection: getLayoutRowDirection(direction) }]}>
                  <AppIcon name={tool.icon} size={18} color={palette.primaryAction} decorative />
                  <AppText style={[styles.toolText, { color: palette.primaryAction }, getAcademyTextLayout(direction)]}>
                    {tool.label}
                  </AppText>
                </View>
                <AppIcon name="forward-chevron" size={16} color={palette.textSecondary} decorative />
              </SanadPressable>
            ))}
            {!previewMode && hasAnyLearningContent && !availability.hasGlossary ? (
              <AppText
                variant="metadata"
                tone="secondary"
                style={getAcademyTextLayout(direction)}
                testID="academy-tools-unavailable-note"
              >
                {t('academy.landing.toolsPreparingNote', locale)}
              </AppText>
            ) : null}
          </View>
        ) : null}

        {!previewMode && state.status !== 'loading' ? (
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={t('academy.preview.open', locale)}
            onPress={() => navigation.replace('academy', { preview: true })}
            pressedOpacity={0.86}
            rippleTone="surface"
            clipRipple
            style={[styles.previewEntry, { borderColor: palette.borderSubdued, backgroundColor: palette.surface }]}
            testID="academy-preview-open"
          >
            <AppText tone="secondary" style={[styles.previewEntryText, getAcademyTextLayout(direction)]}>
              {t('academy.preview.open', locale)}
            </AppText>
          </SanadPressable>
        ) : null}

        {isGuest ? (
          <AesButton
            title={t('academy.backToAccess', locale)}
            variant="outline"
            onPress={handleExitGuest}
            testID="academy-back-to-access"
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 32 },
  independentNotice: {
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  noticeText: { flex: 1, lineHeight: 22 },
  previewBanner: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 8 },
  previewText: { lineHeight: 22 },
  previewExit: { alignSelf: 'flex-start', minHeight: 48, justifyContent: 'center', paddingHorizontal: 8 },
  previewEntry: { borderWidth: 1, borderRadius: 14, minHeight: 48, justifyContent: 'center', alignItems: 'center', padding: 12 },
  previewEntryText: { fontWeight: '600' },
  dashboard: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 12 },
  supplementaryCard: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 10 },
  supplementaryLesson: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 },
  dashboardGrid: { gap: 10, justifyContent: 'space-between' },
  metric: { flex: 1, alignItems: 'center', gap: 4 },
  progressBar: {
    minHeight: 12,
    width: '100%',
    gap: 4,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressSegment: {
    flex: 1,
    minWidth: 8,
    minHeight: 12,
  },
  continueButton: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 12 },
  completedDashboardBox: { gap: 10 },
  completedDashboardText: { lineHeight: 22 },
  revisionButton: { minHeight: 48, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 12 },
  pendingCurriculumCard: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 6 },
  emptyCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  emptyTitle: { textAlign: 'center' },
  emptyBody: { textAlign: 'center', lineHeight: 24 },
  sectionHeading: { marginTop: 4 },
  moduleCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 12, minHeight: 48 },
  moduleHeader: { alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' },
  moduleTitle: { flex: 1 },
  moduleDescription: { lineHeight: 24 },
  statusBadge: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6 },
  openLabel: { alignItems: 'center', justifyContent: 'space-between', minHeight: 48 },
  toolsSection: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 10 },
  toolRow: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  toolLabelGroup: { flex: 1, alignItems: 'center', gap: 10 },
  toolText: { flex: 1, fontWeight: '600' },
});
