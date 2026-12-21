import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesButton, AesScreenHeader } from '../../aes-guardian/components';
import {
  getLayoutRowDirection,
  t,
  TranslationKey,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import type {
  AcademyContentPack,
  AcademyContentSection,
  AcademyLearningSequenceEntry,
  AcademyLocale,
  LocalizedText,
} from '../types';
import { AcademyActivityRenderer } from '../activities/AcademyActivityRenderer';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import {
  getAcademyTextLayout,
  getPublishedModuleLessons,
  isPublishedLessonAccessible,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';
import { findPublishedAcademyGlossaryTerm, getPublishedAcademyGlossaryTerms } from '../glossary';
import { getPublishedAcademyGlossaryVisual } from '../glossary';
import { getPracticeEligibleQuestions } from '../practice';
import { AcademyGlossaryVisualView } from '../components/AcademyGlossaryVisual';
import { AcademyStaticImageView } from '../components/AcademyStaticImageView';
import { AcademySourceCard } from '../components/AcademySourceCard';
import { AcademyEducationalAnimationRenderer } from '../components/AcademyEducationalAnimationRenderer';
import {
  createAcademyLearningEvent,
  EMPTY_ACADEMY_PROGRESS,
  getAcademyLessonProgressStatus,
  getAcademyProgressContentKey,
  useAcademyProgressStore,
} from '../learner-progress';
import {
  selectNextLearningStep,
  type LearningStepReason,
} from '../learning-orchestrator';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import { useAcademySessionStore } from '../session';

type Navigation = NativeStackNavigationProp<RootStackParamList>;
type LessonRoute = RouteProp<RootStackParamList, 'academyLesson'>;

const recommendationReasonKeys: Record<LearningStepReason, TranslationKey> = {
  next_in_sequence: 'academy.orchestrator.reason.next',
  after_incorrect_response: 'academy.orchestrator.reason.incorrect',
  after_hint: 'academy.orchestrator.reason.hint',
  after_ungraded_participation: 'academy.orchestrator.reason.ungraded',
  revision_due: 'academy.orchestrator.reason.revision',
};

export const AcademyLessonReaderScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const { params } = useRoute<LessonRoute>();
  const previewMode = params.preview === true;
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy({
    previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined,
  });
  const markLessonOpened = useAcademyProgressStore((value) => value.markLessonOpened);
  const markActivityCompleted = useAcademyProgressStore((value) => value.markActivityCompleted);
  const recordObjectiveAssessment = useAcademyProgressStore((value) => value.recordObjectiveAssessment);
  const markLessonCompleted = useAcademyProgressStore((value) => value.markLessonCompleted);
  const recordMeaningfulRevision = useAcademyProgressStore((value) => value.recordMeaningfulRevision);
  const markActivityAttempted = useAcademyProgressStore((value) => value.markActivityAttempted);
  const sessionHistory = useAcademySessionStore((value) => value.history);
  const sessionForward = useAcademySessionStore((value) => value.forward);
  const markScenarioCompleted = useAcademyProgressStore((value) => value.markScenarioCompleted);
  const packForProgress = state.status === 'ready' ? state.content.pack : undefined;
  const [contextGlossaryTermId, setContextGlossaryTermId] = useState<string | null>(null);
  const progressContentKey = packForProgress
    ? getAcademyProgressContentKey(packForProgress.id, packForProgress.version)
    : undefined;
  const progressSnapshot = useAcademyProgressStore((value) =>
    progressContentKey ? value.byContentVersion[progressContentKey] : undefined);

  useEffect(() => {
    setContextGlossaryTermId(null);
  }, [params.lessonId, params.moduleId]);

  useEffect(() => {
    if (!packForProgress || !progressContentKey) return;
    const lesson = packForProgress.lessons.find((item) =>
      item.id === params.lessonId &&
      item.moduleId === params.moduleId &&
      item.status === 'published');
    if (lesson && isPublishedLessonAccessible(packForProgress, lesson)) {
      markLessonOpened(progressContentKey, lesson.id);
      useAcademySessionStore.getState().openLesson(
        lesson.moduleId,
        lesson.id,
      );
    }
  }, [markLessonOpened, packForProgress, params.lessonId, params.moduleId, progressContentKey]);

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

  const moduleRecord = state.content.pack.modules.find((item) => item.id === params.moduleId);
  const module = moduleRecord?.status === 'published' ? moduleRecord : undefined;
  const lesson = state.content.pack.lessons.find((item) =>
    item.id === params.lessonId &&
    item.moduleId === params.moduleId &&
    item.status === 'published');
  const lessonIsAccessible = lesson
    ? isPublishedLessonAccessible(state.content.pack, lesson)
    : false;
  if (!lesson || !lessonIsAccessible) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.title', locale)} wrapText onBack={backToCatalogue} />
        <View style={styles.notFound} accessibilityRole="alert">
          <AppText style={[styles.notFoundText, getAcademyTextLayout(direction)]}>
            {t('academy.lesson.notFound', locale)}
          </AppText>
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={t('academy.backToCatalogue', locale)}
            onPress={backToCatalogue}
            pressedOpacity={0.86}
            rippleTone="surface"
            clipRipple
            style={styles.backButton}
            testID="academy-lesson-not-found-back"
          >
            <AppText style={[{ color: palette.primaryAction }, getAcademyTextLayout(direction)]}>
              {t('academy.backToCatalogue', locale)}
            </AppText>
          </SanadPressable>
        </View>
      </SafeAreaView>
    );
  }

  const activeLesson = lesson;
  const title = localizedAcademyText(lesson.title, locale);
  const moduleTitle = module ? localizedAcademyText(module.title, locale) : undefined;
  const recommendation = progressContentKey
    ? selectNextLearningStep({
        pack: state.content.pack,
        lesson,
        progressContentKey,
        progress: progressSnapshot ?? EMPTY_ACADEMY_PROGRESS,
        nowIso: new Date().toISOString(),
      })
    : null;
  const recordStandardSubmission = (
    activity: import('../activities').AcademyActivity,
    correct: boolean,
    context?: import('../learner-progress').ActivitySubmissionContext,
  ) => {
    if (!progressContentKey) return;
    const event = createAcademyLearningEvent(
      state.content.pack,
      activity,
      progressSnapshot ?? EMPTY_ACADEMY_PROGRESS,
      {
        type: 'graded_submission',
        outcome: correct ? 'correct' : 'incorrect',
        hintUsed: context?.hintUsed === true,
      },
    );
    markActivityCompleted(event.contentKey, event.activityId, event.outcome, {
      hintUsed: event.hintUsed,
      attemptNumber: event.attemptNumber,
    });
    if (params.revision && params.objectiveId) {
      recordMeaningfulRevision(
        event.contentKey,
        params.objectiveId,
        correct ? 'correct' : 'incorrect',
      );
    } else {
      for (const objectiveId of event.objectiveIds) {
        recordObjectiveAssessment(event.contentKey, objectiveId, correct ? 'correct' : 'incorrect');
      }
    }
    completeLessonIfDone();
  };
  const recordActivityAttempt = (activityId: string) => {
    if (!progressContentKey) return;
    markActivityAttempted(progressContentKey, activityId);
  };
  const recordActivityHint = (activity: import('../activities').AcademyActivity) => {
    const event = createAcademyLearningEvent(
      state.content.pack,
      activity,
      progressSnapshot ?? EMPTY_ACADEMY_PROGRESS,
      { type: 'hint_viewed' },
    );
    useAcademyProgressStore.getState().markActivityHintViewed(
      event.contentKey,
      event.activityId,
      event.attemptNumber,
    );
  };
  const recordScenarioCompletion = (
    activity: import('../activities').AcademyActivity,
    context?: import('../learner-progress').ActivitySubmissionContext,
  ) => {
    if (!progressContentKey) return;
    const event = createAcademyLearningEvent(
      state.content.pack,
      activity,
      progressSnapshot ?? EMPTY_ACADEMY_PROGRESS,
      {
        type: 'scenario_completed',
        hintUsed: context?.hintUsed === true,
      },
    );
    markScenarioCompleted(event.contentKey, event.activityId, {
      hintUsed: event.hintUsed,
      attemptNumber: event.attemptNumber,
    });
    completeLessonIfDone();
  };
  const recordUngradedCompletion = (
    activity: import('../activities').AcademyActivity,
    context?: import('../learner-progress').ActivitySubmissionContext,
  ) => {
    if (!progressContentKey) return;
    const event = createAcademyLearningEvent(
      state.content.pack,
      activity,
      progressSnapshot ?? EMPTY_ACADEMY_PROGRESS,
      {
        type: 'ungraded_activity_completed',
        hintUsed: context?.hintUsed === true,
      },
    );
    markActivityCompleted(event.contentKey, event.activityId, event.outcome, {
      hintUsed: event.hintUsed,
      attemptNumber: event.attemptNumber,
    });
    completeLessonIfDone();
  };
  function completeLessonIfDone() {
    if (!progressContentKey) return;
    const updatedProgress = useAcademyProgressStore.getState().byContentVersion[progressContentKey];
    if (!updatedProgress) return;
    const publishedActivityIds = activeLesson.activityIds.flatMap((activityId) => {
      const activity = packForProgress?.activities.find((item) =>
        item.id === activityId && item.status === 'published');
      return activity ? [activity.id] : [];
    });
    const status = getAcademyLessonProgressStatus(
      activeLesson.id,
      publishedActivityIds,
      updatedProgress,
    );
    if (status === 'completed' || status === 'explored_ungraded') {
      markLessonCompleted(progressContentKey, activeLesson.id);
    }
  };
  const learningSequence: AcademyLearningSequenceEntry[] = lesson.learningSequence ?? [
    ...lesson.sections.map(({ id }) => ({ type: 'section' as const, id })),
    ...lesson.activityIds.map((id) => ({ type: 'activity' as const, id })),
  ];
  const contextGlossaryTerm = contextGlossaryTermId && packForProgress
    ? findPublishedAcademyGlossaryTerm(packForProgress, contextGlossaryTermId, locale)
    : undefined;
  const contextGlossaryTitle = contextGlossaryTerm
    ? localizedAcademyText(contextGlossaryTerm.term, locale)
    : undefined;
  const contextGlossaryDefinition = contextGlossaryTerm
    ? localizedAcademyText(contextGlossaryTerm.definition, locale)
    : undefined;
  const sectionGlossaryIds = new Set(
    lesson.sections.flatMap((section) =>
      section.status === 'published' && section.type === 'glossary_term'
        ? [section.glossaryTermId]
        : []),
  );
  const publishedActivityIds = activeLesson.activityIds.filter((activityId) =>
    state.content.pack.activities.some((item) =>
      item.id === activityId && item.status === 'published'));
  const lessonProgressStatus = getAcademyLessonProgressStatus(
    activeLesson.id,
    publishedActivityIds,
    progressSnapshot ?? EMPTY_ACADEMY_PROGRESS,
  );
  const isLessonCompleted = publishedActivityIds.length > 0 && (
    lessonProgressStatus === 'completed' ||
    lessonProgressStatus === 'explored_ungraded'
  );
  const moduleLessons = module
    ? getPublishedModuleLessons(module, state.content.pack.lessons)
    : [];
  const currentLessonIndex = moduleLessons.findIndex((item) => item.id === activeLesson.id);
  const nextLesson = currentLessonIndex >= 0 && currentLessonIndex + 1 < moduleLessons.length
    ? moduleLessons[currentLessonIndex + 1]
    : undefined;
  const nextLessonTitle = nextLesson
    ? localizedAcademyText(nextLesson.title, locale)
    : undefined;
  const hasPublishedPractice = getPracticeEligibleQuestions(
    state.content.pack,
    locale as AcademyLocale,
  ).length > 0;
  const canOpenGlossaryDetail = !previewMode &&
    Boolean(contextGlossaryTerm) &&
    getPublishedAcademyGlossaryTerms(state.content.pack, locale).some(
      (item) => item.id === contextGlossaryTerm?.id,
    );
  const openNextLesson = () => {
    if (!nextLesson) return;
    const nextParams = {
      moduleId: nextLesson.moduleId,
      lessonId: nextLesson.id,
      preview: previewMode,
    };
    if (typeof navigation.replace === 'function') {
      navigation.replace('academyLesson', nextParams);
    } else {
      navigation.navigate('academyLesson', nextParams);
    }
  };
  const navigateSessionCursor = (cursor: {
    moduleId?: string;
    lessonId?: string;
  }) => {
    if (cursor.lessonId && cursor.moduleId) {
      navigation.navigate('academyLesson', {
        moduleId: cursor.moduleId,
        lessonId: cursor.lessonId,
        preview: previewMode,
      });
    } else if (cursor.moduleId) {
      navigation.navigate('academyModule', {
        moduleId: cursor.moduleId,
        preview: previewMode,
      });
    }
  };
  const navigateSessionBack = () => {
    const cursor = useAcademySessionStore.getState().goBack();
    if (cursor) navigateSessionCursor(cursor);
  };
  const navigateSessionForward = () => {
    const cursor = useAcademySessionStore.getState().goForward();
    if (cursor) navigateSessionCursor(cursor);
  };
  const backToModule = () => {
    if (!module) {
      backToCatalogue();
      return;
    }
    if (typeof navigation.canGoBack === 'function' && navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('academyModule', {
        moduleId: module.id,
        preview: previewMode,
      });
    }
  };
  const backToRevision = () => {
    if (typeof navigation.canGoBack === 'function' && navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('academyRevision', previewMode ? { preview: true } : undefined);
    }
  };
  const linkedGlossaryTerms = (lesson.glossaryTermIds ?? []).flatMap((termId) => {
    if (sectionGlossaryIds.has(termId)) return [];
    const found = findPublishedAcademyGlossaryTerm(state.content.pack, termId, locale);
    const termTitle = found ? localizedAcademyText(found.term, locale) : undefined;
    return found && termTitle ? [{ term: found, title: termTitle }] : [];
  });
  const revisionObjective = params.revision && params.objectiveId
    ? state.content.pack.objectives?.find((item) =>
      item.id === params.objectiveId && item.status === 'published')
    : undefined;
  const revisionObjectiveStatement = revisionObjective
    ? localizedAcademyText(revisionObjective.statement, locale)
    : undefined;
  const lessonPositionLabel = currentLessonIndex >= 0 && moduleLessons.length > 0
    ? t('academy.lesson.position', locale)
      .replace('{current}', String(currentLessonIndex + 1))
      .replace('{total}', String(moduleLessons.length))
    : undefined;

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-lesson-reader">
      <AesScreenHeader
        title={title ?? t('academy.section.contentUnavailable', locale)}
        overline={moduleTitle}
        wrapText
        onBack={params.revision ? backToRevision : backToModule}
        testID="academy-lesson-header"
      />
      <KeyboardAwareScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        accessibilityLabel={title ?? t('academy.title', locale)}
        testID="academy-lesson-scroll"
      >
        {previewMode ? (
          <View
            style={[styles.previewBanner, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}
            testID="academy-lesson-preview-banner"
          >
            <AppText style={[styles.previewText, { color: palette.banners.warning.text }, getAcademyTextLayout(direction)]}>
              {t('academy.preview.banner', locale)}
            </AppText>
          </View>
        ) : null}
        <View
          style={[
            styles.disclaimer,
            {
              backgroundColor: palette.banners.info.bg,
              borderColor: palette.banners.info.border,
              flexDirection: getLayoutRowDirection(direction),
            },
          ]}
          testID="academy-lesson-disclaimer"
        >
          <AppIcon name="info" size={20} color={palette.banners.info.text} decorative />
          <AppText style={[styles.disclaimerText, { color: palette.banners.info.text }, getAcademyTextLayout(direction)]}>
            {t('academy.reader.disclaimer', locale)}
          </AppText>
        </View>
        {revisionObjectiveStatement ? (
          <View
            style={[
              styles.recommendation,
              {
                backgroundColor: palette.banners.info.bg,
                borderColor: palette.banners.info.border,
                flexDirection: getLayoutRowDirection(direction),
              },
            ]}
            accessibilityRole="summary"
            testID="academy-lesson-revision-banner"
          >
            <AppIcon name="info" size={20} color={palette.banners.info.text} decorative />
            <View style={styles.recommendationContent}>
              <AppText variant="label" style={[{ color: palette.banners.info.text }, getAcademyTextLayout(direction)]}>
                {t('academy.lesson.revisionContext', locale)}
              </AppText>
              <AppText style={[{ color: palette.banners.info.text }, getAcademyTextLayout(direction)]}>
                {revisionObjectiveStatement}
              </AppText>
            </View>
          </View>
        ) : null}
        {lessonPositionLabel || (lesson.estimatedMinutes && lesson.estimatedMinutes > 0) ? (
          <View
            style={[styles.metaRow, { flexDirection: getLayoutRowDirection(direction) }]}
            accessibilityRole="summary"
            testID="academy-lesson-estimated-time"
          >
            {lessonPositionLabel ? (
              <AppText
                variant="metadata"
                tone="secondary"
                style={getAcademyTextLayout(direction)}
                testID="academy-lesson-position"
              >
                {lessonPositionLabel}
              </AppText>
            ) : null}
            {lessonPositionLabel && lesson.estimatedMinutes && lesson.estimatedMinutes > 0 ? (
              <AppText variant="metadata" tone="secondary" accessible={false}>
                ·
              </AppText>
            ) : null}
            {lesson.estimatedMinutes && lesson.estimatedMinutes > 0 ? (
              <>
                <AppIcon name="clock" size={16} color={palette.textSecondary} decorative />
                <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                  {t('academy.lesson.estimatedRead', locale).replace('{minutes}', String(lesson.estimatedMinutes))}
                </AppText>
              </>
            ) : null}
          </View>
        ) : null}
        {learningSequence.map((entry, index) => {
          if (entry.type === 'section') {
            const section = lesson.sections.find((item) =>
              item.id === entry.id && item.status === 'published');
            return section ? (
              <AcademySection
                key={`section-${section.id}`}
                section={section}
                locale={locale}
                direction={direction}
                pack={state.content.pack}
                onOpenGlossary={(termId) => setContextGlossaryTermId(termId)}
              />
            ) : null;
          }
          const activity = state.content.pack.activities.find((item) =>
            item.id === entry.id && item.status === 'published');
          return activity ? (
            <React.Fragment key={`activity-${entry.id}-${index}`}>
              {recommendation?.activityId === activity.id ? (
                <View
                  style={[
                    styles.recommendation,
                    {
                      backgroundColor: palette.banners.info.bg,
                      borderColor: palette.banners.info.border,
                      flexDirection: getLayoutRowDirection(direction),
                    },
                  ]}
                  accessibilityRole="summary"
                  testID="academy-next-step-suggestion"
                >
                  <AppIcon name="info" size={20} color={palette.banners.info.text} decorative />
                  <View style={styles.recommendationContent}>
                    <AppText variant="label" style={[{ color: palette.banners.info.text }, getAcademyTextLayout(direction)]}>
                      {t('academy.orchestrator.title', locale)}
                    </AppText>
                    <AppText style={[getAcademyTextLayout(direction), { color: palette.banners.info.text }]}>
                      {t(recommendationReasonKeys[recommendation.reason], locale)}
                    </AppText>
                  </View>
                </View>
              ) : null}
              <AcademyActivityRenderer
                activity={activity}
                onSubmitted={(correct, context) => recordStandardSubmission(activity, correct, context)}
                onAttempt={() => recordActivityAttempt(activity.id)}
                onHintUsed={() => recordActivityHint(activity)}
                onCompleted={(context) => activity.type === 'scenario_branch'
                  ? recordScenarioCompletion(activity, context)
                  : recordUngradedCompletion(activity, context)}
              />
            </React.Fragment>
          ) : (
            <View
              key={`unavailable-activity-${index}`}
              style={[
                styles.unavailable,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.borderSubdued,
                  flexDirection: getLayoutRowDirection(direction),
                },
              ]}
              accessibilityRole="summary"
              testID={`academy-activity-unavailable-${index}`}
            >
              <AppIcon name="info" size={20} color={palette.primaryAction} decorative />
              <AppText style={[styles.unavailableText, getAcademyTextLayout(direction)]}>
                {t('academy.activity.unavailable', locale)}
              </AppText>
            </View>
          );
        })}
        {linkedGlossaryTerms.length > 0 ? (
          <View
            style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-lesson-glossary-links"
          >
            <AppText variant="label" tone="secondary" style={getAcademyTextLayout(direction)}>
              {t('academy.lesson.glossaryTerms', locale)}
            </AppText>
            <View style={[styles.glossaryChipList, { flexDirection: getLayoutRowDirection(direction) }]}>
              {linkedGlossaryTerms.map(({ term, title: chipTitle }) => (
                <SanadPressable
                  key={term.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${chipTitle}. ${t('academy.glossary.openTerm', locale)}`}
                  onPress={() => setContextGlossaryTermId(term.id)}
                  pressedOpacity={0.86}
                  rippleTone="surface"
                  clipRipple
                  style={[styles.glossaryChip, { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued }]}
                  testID={`academy-lesson-glossary-chip-${term.id}`}
                >
                  <AppText variant="label" style={[{ color: palette.primaryAction }, getAcademyTextLayout(direction)]}>
                    {chipTitle}
                  </AppText>
                </SanadPressable>
              ))}
            </View>
          </View>
        ) : null}
        {isLessonCompleted || params.revision || (publishedActivityIds.length === 0 && (nextLesson || module)) ? (
          <View
            style={[
              styles.continuityCard,
              {
                backgroundColor: isLessonCompleted ? palette.banners.success.bg : palette.surface,
                borderColor: isLessonCompleted ? palette.banners.success.border : palette.borderSubdued,
              },
            ]}
            accessibilityRole="summary"
            testID="academy-lesson-continuity-card"
          >
            {isLessonCompleted ? (
              <>
                <AppText
                  variant="section"
                  accessibilityRole="header"
                  style={[
                    { color: palette.banners.success.text },
                    getAcademyTextLayout(direction),
                  ]}
                  testID="academy-lesson-completed-summary"
                >
                  {t('academy.lesson.completedSummary', locale)}
                </AppText>
                <AppText
                  tone="secondary"
                  style={[
                    styles.continuityHint,
                    { color: palette.banners.success.text },
                    getAcademyTextLayout(direction),
                  ]}
                >
                  {t('academy.lesson.completedHint', locale)}
                </AppText>
              </>
            ) : null}
            {params.revision ? (
              <AesButton
                title={t('academy.lesson.backToRevision', locale)}
                onPress={backToRevision}
                testID="academy-lesson-back-to-revision"
              />
            ) : (
              <View style={styles.continuityActions}>
                {sessionHistory.length > 0 ? (
                  <AesButton
                    title={t('academy.session.back', locale)}
                    onPress={navigateSessionBack}
                    variant="outline"
                    testID="academy-session-back"
                  />
                ) : null}
                {sessionForward.length > 0 ? (
                  <AesButton
                    title={t('academy.session.forward', locale)}
                    onPress={navigateSessionForward}
                    variant="outline"
                    testID="academy-session-forward"
                  />
                ) : null}
                {nextLesson && nextLessonTitle ? (
                  <AesButton
                    title={t('academy.lesson.nextLesson', locale).replace('{lesson}', nextLessonTitle)}
                    onPress={openNextLesson}
                    testID="academy-lesson-next-lesson"
                  />
                ) : null}
                {!nextLesson && hasPublishedPractice ? (
                  <AesButton
                    title={t('academy.landing.openPracticeAction', locale)}
                    onPress={() => navigation.navigate('academyPractice', { preview: previewMode })}
                    variant={nextLesson ? 'outline' : 'primary'}
                    testID="academy-lesson-open-practice"
                  />
                ) : null}
                {module ? (
                  <AesButton
                    title={t('academy.lesson.backToModule', locale)}
                    onPress={backToModule}
                    variant={nextLesson || hasPublishedPractice ? 'outline' : 'primary'}
                    testID="academy-lesson-back-to-module"
                  />
                ) : (
                  <AesButton
                    title={t('academy.lesson.backToAcademy', locale)}
                    onPress={() => navigation.navigate('academy', previewMode ? { preview: true } : undefined)}
                    variant="outline"
                    testID="academy-lesson-back-to-academy"
                  />
                )}
              </View>
            )}
          </View>
        ) : null}
      </KeyboardAwareScrollView>
      <Modal
        visible={Boolean(contextGlossaryTermId && contextGlossaryTerm)}
        transparent
        animationType="fade"
        onRequestClose={() => setContextGlossaryTermId(null)}
        testID="academy-context-glossary-modal"
      >
        <Pressable
          onPress={() => setContextGlossaryTermId(null)}
          style={styles.glossaryModalBackdrop}
          testID="academy-context-glossary-backdrop"
        >
          <View
            accessibilityViewIsModal
            style={[
              styles.glossaryModal,
              { backgroundColor: palette.surface, borderColor: palette.borderSubdued },
            ]}
            testID="academy-context-glossary-card"
          >
            {contextGlossaryTitle ? (
              <AppText
                variant="section"
                accessibilityRole="header"
                style={[styles.glossaryModalTitle, getAcademyTextLayout(direction)]}
                testID="academy-context-glossary-title"
              >
                {contextGlossaryTitle}
              </AppText>
            ) : null}
            {contextGlossaryDefinition ? (
              <AppText
                style={[styles.glossaryModalDefinition, getAcademyTextLayout(direction)]}
                testID="academy-context-glossary-definition"
              >
                {contextGlossaryDefinition}
              </AppText>
            ) : null}
            {contextGlossaryTerm && getPublishedAcademyGlossaryVisual(contextGlossaryTerm, locale) ? (
              <AcademyGlossaryVisualView
                term={contextGlossaryTerm}
                visual={getPublishedAcademyGlossaryVisual(contextGlossaryTerm, locale)!}
                testID="academy-context-glossary-visual"
              />
            ) : null}
            {canOpenGlossaryDetail && contextGlossaryTerm ? (
              <AesButton
                title={t('academy.glossary.viewFullTerm', locale)}
                variant="outline"
                onPress={() => {
                  const targetTermId = contextGlossaryTerm.id;
                  setContextGlossaryTermId(null);
                  navigation.navigate('academyGlossary', { termId: targetTermId });
                }}
                testID="academy-context-glossary-open-full"
              />
            ) : null}
            <SanadPressable
              accessibilityRole="button"
              accessibilityLabel={t('toast.close', locale)}
              onPress={() => setContextGlossaryTermId(null)}
              pressedOpacity={0.86}
              rippleTone="inverse"
              clipRipple
              style={[styles.glossaryModalClose, { backgroundColor: palette.primaryAction }]}
              testID="academy-context-glossary-close"
            >
              <AppText style={{ color: palette.textInverse }}>
                {t('toast.close', locale)}
              </AppText>
            </SanadPressable>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

interface AcademySectionProps {
  section: AcademyContentSection;
  locale: AcademyLocale;
  direction: 'ltr' | 'rtl';
  pack: AcademyContentPack;
  onOpenGlossary: (termId: string) => void;
}

const AcademySection: React.FC<AcademySectionProps> = ({
  section,
  locale,
  direction,
  pack,
  onOpenGlossary,
}) => {
  const palette = useAesThemePalette();
  const text = (value: LocalizedText | undefined) =>
    localizedAcademyText(value, locale) ?? t('academy.section.contentUnavailable', locale);
  const title = section.title ? localizedAcademyText(section.title, locale) : undefined;
  const body = 'body' in section ? text(section.body) : undefined;
  const sourceReferences = 'sourceReferenceIds' in section
    ? section.sourceReferenceIds.flatMap((id) => {
      const source = pack.sourceReferences?.find((item) => item.id === id);
      return source ? [source] : [];
    })
    : [];
  const glossaryTerm = section.type === 'glossary_term'
    ? pack.glossaryTerms?.find((term) =>
      term.id === section.glossaryTermId && term.status === 'published')
    : undefined;
  const objective = section.type === 'learning_objective'
    ? pack.objectives?.find((item) =>
      item.id === section.objectiveId && item.status === 'published')
    : undefined;
  const animation = section.type === 'educational_animation'
    ? pack.educationalAnimations?.find((item) =>
      item.id === section.animationId && item.status === 'published')
    : undefined;

  const sectionTone = section.type === 'warning'
    ? {
      bg: palette.banners.warning.bg,
      border: palette.banners.warning.border,
      iconColor: palette.banners.warning.text,
      icon: 'alert-triangle' as const,
      labelKey: 'academy.section.label.warning' as TranslationKey,
    }
    : section.type === 'summary'
      ? {
        bg: palette.banners.success.bg,
        border: palette.banners.success.border,
        iconColor: palette.banners.success.text,
        icon: 'check-circle' as const,
        labelKey: 'academy.section.label.summary' as TranslationKey,
      }
      : section.type === 'reflection_prompt'
        ? {
          bg: palette.surface,
          border: palette.borderSubdued,
          iconColor: palette.primaryAction,
          icon: 'help-circle' as const,
          labelKey: 'academy.section.label.reflection' as TranslationKey,
        }
        : section.type === 'reference_card'
          ? {
            bg: palette.surface,
            border: palette.borderSubdued,
            iconColor: palette.textSecondary,
            icon: 'book-open' as const,
            labelKey: 'academy.section.label.source' as TranslationKey,
          }
          : null;

  return (
    <View
      style={[
        styles.sectionCard,
        {
          backgroundColor: sectionTone?.bg ?? palette.surface,
          borderColor: sectionTone?.border ?? palette.borderSubdued,
        },
      ]}
      testID={`academy-section-${section.id}`}
    >
      {sectionTone ? (
        <View style={[styles.sectionEyebrow, { flexDirection: getLayoutRowDirection(direction) }]}>
          <AppIcon name={sectionTone.icon} size={16} color={sectionTone.iconColor} decorative />
          <AppText
            variant="label"
            style={[{ color: sectionTone.iconColor }, getAcademyTextLayout(direction)]}
          >
            {t(sectionTone.labelKey, locale)}
          </AppText>
        </View>
      ) : null}
      {title ? (
        <AppText variant="section" style={getAcademyTextLayout(direction)}>
          {title}
        </AppText>
      ) : null}

      {body !== undefined ? (
        <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
          {body}
        </AppText>
      ) : null}
      {section.type === 'structured_list' && section.items ? section.items.map((item, index) => (
        <View key={`${section.id}-item-${index}`} style={[styles.stepRow, { flexDirection: getLayoutRowDirection(direction) }]}>
          <AppText variant="label" style={[styles.stepNumber, { color: palette.primaryAction }]}>
            •
          </AppText>
          <AppText style={[styles.body, styles.stepText, getAcademyTextLayout(direction)]}>
            {text(item)}
          </AppText>
        </View>
      )) : null}

      {section.type === 'learning_objective' ? (
        <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
          {objective ? text(objective.statement) : t('academy.section.objectiveUnavailable', locale)}
        </AppText>
      ) : null}

      {section.type === 'image' ? (
        <AcademyStaticImageView
          section={section}
          locale={locale}
          direction={direction}
        />
      ) : null}

      {section.type === 'comparison' ? section.items.map((item) => (
        <View key={item.id} style={[styles.comparisonItem, { borderColor: palette.borderSubdued }]}>
          <AppText variant="card" style={getAcademyTextLayout(direction)}>
            {text(item.label)}
          </AppText>
          <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
            {text(item.body)}
          </AppText>
        </View>
      )) : null}

      {section.type === 'action_sequence' ? section.steps.map((step, index) => (
        <View
          key={step.id}
          style={[styles.stepRow, { flexDirection: getLayoutRowDirection(direction) }]}
        >
          <AppText variant="label" style={[styles.stepNumber, { color: palette.primaryAction }]}>
            {index + 1}.
          </AppText>
          <AppText style={[styles.body, styles.stepText, getAcademyTextLayout(direction)]}>
            {text(step.text)}
          </AppText>
        </View>
      )) : null}

      {section.type === 'reference_card' ? (
        <View style={styles.referenceList}>
          <AppText tone="secondary" style={getAcademyTextLayout(direction)}>
            {t('academy.reference.listed', locale)}
          </AppText>
          {sourceReferences.map((source) => (
            <AcademySourceCard
              key={source.id}
              source={source}
              locale={locale}
              direction={direction}
            />
          ))}
        </View>
      ) : null}

      {section.type === 'glossary_term' ? (
        glossaryTerm ? (
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={`${text(glossaryTerm.term)}. ${t('academy.glossary.openTerm', locale)}`}
            onPress={() => onOpenGlossary(glossaryTerm.id)}
            pressedOpacity={0.86}
            rippleTone="surface"
            clipRipple
            style={[styles.glossaryItem, { backgroundColor: palette.surfaceSubdued }]}
            testID={`academy-glossary-${glossaryTerm.id}`}
          >
            <AppText variant="card" style={getAcademyTextLayout(direction)}>
              {text(glossaryTerm.term)}
            </AppText>
            <AppText tone="secondary" style={getAcademyTextLayout(direction)}>
              {t('academy.glossary.openTerm', locale)}
            </AppText>
          </SanadPressable>
        ) : (
          <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
            {t('academy.section.contentUnavailable', locale)}
          </AppText>
        )
      ) : null}

      {section.type === 'reflection_prompt' ? (
        <AppText style={[styles.reflection, { borderColor: palette.primaryAction }, getAcademyTextLayout(direction)]}>
          {text(section.prompt)}
        </AppText>
      ) : null}

      {section.type === 'educational_animation' ? (
        animation ? (
          <AcademyEducationalAnimationRenderer
            animation={animation}
            testID={`academy-animation-${animation.id}`}
          />
        ) : (
          <AppText
            style={[styles.body, getAcademyTextLayout(direction)]}
            testID={`academy-animation-unavailable-${section.animationId}`}
          >
            {t('academy.educationalAnimation.unavailable', locale)}
          </AppText>
        )
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  glossaryModalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(18, 18, 18, 0.52)',
  },
  glossaryModal: {
    width: '100%',
    maxWidth: 480,
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    gap: 12,
  },
  glossaryModalTitle: { lineHeight: 26 },
  glossaryModalDefinition: { fontSize: 16, lineHeight: 24 },
  glossaryModalClose: {
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  content: { padding: 20, gap: 16, paddingBottom: 36 },
  previewBanner: { borderWidth: 1, borderRadius: 14, padding: 14 },
  previewText: { lineHeight: 24 },
  disclaimer: {
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
  },
  disclaimerText: { flex: 1, lineHeight: 24 },
  metaRow: { alignItems: 'center', gap: 6, paddingHorizontal: 4 },
  recommendation: { alignItems: 'flex-start', gap: 12, borderWidth: 1, borderRadius: 14, padding: 16 },
  recommendationContent: { flex: 1, gap: 8 },
  continuityCard: { borderWidth: 1, borderRadius: 16, padding: 18, gap: 12 },
  continuityHint: { lineHeight: 22 },
  continuityActions: { gap: 10 },
  sectionCard: { borderWidth: 1, borderRadius: 16, padding: 18, gap: 14 },
  sectionEyebrow: { alignItems: 'center', gap: 6 },
  body: { fontSize: 16, lineHeight: 27 },
  comparisonItem: { borderWidth: 1, borderRadius: 12, padding: 14, gap: 8 },
  stepRow: { alignItems: 'flex-start', gap: 10 },
  stepNumber: { minWidth: 28 },
  stepText: { flex: 1 },
  referenceList: { gap: 10 },
  glossaryItem: { borderRadius: 12, padding: 14, gap: 8 },
  glossaryChipList: { flexWrap: 'wrap', gap: 8 },
  glossaryChip: { borderWidth: 1, borderRadius: 999, minHeight: 48, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 8 },
  reflection: { borderStartWidth: 3, paddingStart: 14, fontSize: 17, lineHeight: 28 },
  unavailable: { alignItems: 'flex-start', gap: 12, borderWidth: 1, borderRadius: 14, padding: 16 },
  unavailableText: { flex: 1, lineHeight: 24 },
  notFound: { flex: 1, justifyContent: 'center', padding: 24, gap: 24 },
  notFoundText: { lineHeight: 24 },
  backButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', padding: 12 },
});
