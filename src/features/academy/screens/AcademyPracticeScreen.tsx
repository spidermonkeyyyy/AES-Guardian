import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../../../components/AppText';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesButton, AesScreenHeader } from '../../aes-guardian/components';
import { AppIcon } from '../../../components/AppIcon';
import { getLayoutRowDirection, t, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import { getAcademyTextLayout, isPublishedLessonAccessible, localizedAcademyText, usePublishedAcademy } from '../usePublishedAcademy';
import { AcademyActivityRenderer } from '../activities/AcademyActivityRenderer';
import { getPracticeEligibleQuestions, shufflePracticeQuestions, type PracticeQuestion } from '../practice';
import { AcademyLoadStateView } from './AcademyLoadStateView';

type Navigation = NativeStackNavigationProp<RootStackParamList>;
type PracticeRoute = RouteProp<RootStackParamList, 'academyPractice'>;

export const AcademyPracticeScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<PracticeRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const previewMode = route.params?.preview === true;
  const { state, retry } = usePublishedAcademy({
    previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined,
  });
  const [session, setSession] = useState<PracticeQuestion[]>([]);
  const [sessionIndex, setSessionIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [previousOrder, setPreviousOrder] = useState<string[]>([]);

  const eligible = useMemo(() => {
    if (state.status !== 'ready') return [];
    return getPracticeEligibleQuestions(state.content.pack, locale);
  }, [locale, state]);

  useEffect(() => {
    setSession([]);
    setSessionIndex(0);
    setSubmitted(false);
    setFinished(false);
    setPreviousOrder([]);
  }, [locale, previewMode]);

  useEffect(() => {
    if (state.status === 'ready' && eligible.length > 0 && session.length === 0) {
      const next = shufflePracticeQuestions(eligible, Math.random, previousOrder);
      setSession(next);
      setPreviousOrder(next.map((question) => question.activity.id));
    }
  }, [eligible, previousOrder, session.length, state.status]);

  const backToAcademy = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy', previewMode ? { preview: true } : undefined);
  };

  const restart = () => {
    if (eligible.length === 0) return;
    const next = shufflePracticeQuestions(eligible, Math.random, previousOrder);
    setPreviousOrder(next.map((question) => question.activity.id));
    setSession(next);
    setSessionIndex(0);
    setSubmitted(false);
    setFinished(false);
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader
          title={t('academy.practice.title', locale)}
          wrapText
          onBack={backToAcademy}
          testID="academy-practice-header"
        />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  if (eligible.length === 0) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader
          title={t('academy.practice.title', locale)}
          wrapText
          onBack={backToAcademy}
          testID="academy-practice-header"
        />
        <View style={styles.emptyState}>
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-practice-empty"
          >
            <AppIcon name="book-open" size={32} color={palette.primaryAction} decorative />
            <AppText accessibilityRole="header" variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.practice.emptyTitle', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.body, getAcademyTextLayout(direction)]}>
              {t('academy.practice.emptyBody', locale)}
            </AppText>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (finished) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader
          title={t('academy.practice.title', locale)}
          wrapText
          onBack={backToAcademy}
          testID="academy-practice-header"
        />
        <View style={styles.emptyState}>
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-practice-finished"
          >
            <AppText accessibilityRole="header" variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.practice.finishedTitle', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.body, getAcademyTextLayout(direction)]}>
              {t('academy.practice.finishedBody', locale)}
            </AppText>
            <AesButton
              title={t('academy.practice.restart', locale)}
              onPress={restart}
              testID="academy-practice-restart"
            />
            <AesButton
              title={t('academy.practice.leave', locale)}
              onPress={backToAcademy}
              variant="outline"
              testID="academy-practice-leave"
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const current = session[sessionIndex];
  if (!current) return null;

  const lesson = state.content.pack.lessons.find((item) => item.id === current.lessonId);
  const module = state.content.pack.modules.find((item) => item.id === current.moduleId);
  const canReviewLesson = Boolean(
    lesson && module && isPublishedLessonAccessible(state.content.pack, lesson),
  );
  const sourceRefs = current.sourceReferenceIds
    .map((id) => state.content.pack.sourceReferences?.find((source) => source.id === id))
    .filter((source) => source !== undefined);

  const nextQuestion = () => {
    if (!submitted) return;
    if (sessionIndex + 1 < session.length) {
      setSessionIndex((index) => index + 1);
      setSubmitted(false);
    } else {
      setFinished(true);
    }
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={[styles.screen, { backgroundColor: palette.canvas }]}>
      <AesScreenHeader
        title={t('academy.practice.title', locale)}
        subtitle={t('academy.practice.subtitle', locale)}
        wrapText
        onBack={backToAcademy}
        testID="academy-practice-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        {previewMode ? (
          <View
            style={[styles.previewBanner, { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border }]}
            testID="academy-practice-preview-banner"
          >
            <AppText style={[styles.body, { color: palette.banners.warning.text }, getAcademyTextLayout(direction)]}>
              {t('academy.preview.banner', locale)}
            </AppText>
          </View>
        ) : null}
        <View
          style={[styles.contextCard, { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued }]}
          testID="academy-practice-context"
        >
          <AppText tone="secondary" variant="metadata" style={getAcademyTextLayout(direction)}>
            {module ? localizedAcademyText(module.title, locale) : current.moduleId}
            {lesson ? ` · ${localizedAcademyText(lesson.title, locale) ?? current.lessonId}` : ''}
          </AppText>
          {sourceRefs.map((source) => (
            <AppText key={source.id} tone="secondary" variant="metadata" style={getAcademyTextLayout(direction)}>
              {source.title}
            </AppText>
          ))}
        </View>

        <AppText tone="secondary" variant="metadata" style={[styles.position, getAcademyTextLayout(direction)]} testID="academy-practice-position">
          {t('academy.practice.questionPosition', locale)
            .replace('{current}', String(sessionIndex + 1))
            .replace('{total}', String(session.length))}
        </AppText>
        <View
          style={[styles.progressBar, { flexDirection: getLayoutRowDirection(direction), backgroundColor: palette.surfaceSubdued }]}
          accessibilityRole="progressbar"
          accessibilityValue={{
            min: 0,
            max: session.length,
            now: sessionIndex + 1,
            text: `${sessionIndex + 1}/${session.length}`,
          }}
          testID="academy-practice-progress-bar"
        >
          {session.map((item, idx) => (
            <View
              key={`${idx}-${item.activity.id}`}
              style={[
                styles.progressSegment,
                {
                  backgroundColor: idx < sessionIndex || (idx === sessionIndex && submitted)
                    ? palette.accentGreen
                    : idx === sessionIndex
                      ? palette.primaryAction
                      : palette.borderSubdued,
                },
              ]}
            />
          ))}
        </View>

        <AcademyActivityRenderer
          key={`${sessionIndex}-${current.activity.id}`}
          activity={current.activity}
          onSubmitted={() => setSubmitted(true)}
          onCompleted={() => setSubmitted(true)}
        />

        {submitted ? (
          <View style={styles.postSubmitActions}>
            <AesButton
              title={sessionIndex + 1 < session.length
                ? t('academy.practice.next', locale)
                : t('academy.practice.finish', locale)}
              onPress={nextQuestion}
              testID="academy-practice-next"
            />
            {canReviewLesson && lesson && module ? (
              <AesButton
                title={t('academy.practice.reviewLesson', locale)}
                variant="outline"
                onPress={() => navigation.navigate('academyLesson', {
                  moduleId: module.id,
                  lessonId: lesson.id,
                  preview: previewMode,
                })}
                testID="academy-practice-review-lesson"
              />
            ) : null}
          </View>
        ) : (
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={t('academy.practice.leave', locale)}
            onPress={backToAcademy}
            pressedOpacity={0.86}
            rippleTone="surface"
            clipRipple
            style={[styles.leaveButton, { borderColor: palette.borderSubdued }]}
            testID="academy-practice-leave"
          >
            <AppText style={[styles.leaveButtonText, { color: palette.primaryAction, writingDirection: direction }]}>
              {t('academy.practice.leave', locale)}
            </AppText>
          </SanadPressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 36 },
  emptyState: { flex: 1, justifyContent: 'center', padding: 20 },
  emptyCard: { borderWidth: 1, borderRadius: 16, padding: 20, gap: 12, alignItems: 'stretch' },
  previewBanner: { borderWidth: 1, borderRadius: 14, padding: 14 },
  body: { lineHeight: 24 },
  contextCard: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 4 },
  position: { marginBottom: 2 },
  progressBar: { minHeight: 8, width: '100%', gap: 4, borderRadius: 4, overflow: 'hidden' },
  progressSegment: { flex: 1, minWidth: 6, minHeight: 8 },
  postSubmitActions: { gap: 10 },
  leaveButton: { minHeight: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 14 },
  leaveButtonText: { textAlign: 'center', fontWeight: '600' },
});
