import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import { getAesThemePalette } from '../../../theme/useAesThemePalette';
import { getThemeColors } from '../../../theme/tokens/colors';
import { setLocale, t } from '../../../localization';
import type { RootStackParamList } from '../../../navigation/routes';
import * as AcademyLoader from '../loader';
import { loadPublishedAcademyContent } from '../loader';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import type { AcademyContentPack } from '../types';
import {
  getAcademyLessonProgressStatus,
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';
import { AcademyLandingScreen } from '../../aes-guardian/screens/AcademyLandingScreen';
import { AcademyModuleScreen } from '../screens/AcademyModuleScreen';
import { AcademyLessonReaderScreen } from '../screens/AcademyLessonReaderScreen';
import { AcademyProgressScreen } from '../screens/AcademyProgressScreen';
import { AcademyRevisionScreen } from '../screens/AcademyRevisionScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const ForcedThemeHarness: React.FC<{ dark: boolean; children: React.ReactNode }> = ({
  dark,
  children,
}) => {
  const { setThemeMode } = useTheme();
  useEffect(() => {
    setThemeMode(dark ? 'dark' : 'light');
  }, [dark, setThemeMode]);
  return <>{children}</>;
};

function renderProgressApp(
  initialRoute: keyof RootStackParamList = 'academyProgress',
  routeParams?: Record<string, unknown>,
  dark = false,
) {
  return render(
    <ThemeProvider>
      <ForcedThemeHarness dark={dark}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
            <Stack.Screen name="academy" component={AcademyLandingScreen} />
            <Stack.Screen
              name="academyModule"
              component={AcademyModuleScreen}
              initialParams={routeParams as unknown as RootStackParamList['academyModule']}
            />
            <Stack.Screen
              name="academyLesson"
              component={AcademyLessonReaderScreen}
              initialParams={routeParams as unknown as RootStackParamList['academyLesson']}
            />
            <Stack.Screen name="academyProgress" component={AcademyProgressScreen} />
            <Stack.Screen
              name="academyRevision"
              component={AcademyRevisionScreen}
              initialParams={routeParams as unknown as RootStackParamList['academyRevision']}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </ForcedThemeHarness>
    </ThemeProvider>,
  );
}

function makePublishedParentBundledPack(): AcademyContentPack {
  const publishedParentId = 'module-supplementary-published';
  return {
    ...BUNDLED_ACADEMY_CONTENT,
    supportedLocales: ['fr', 'en', 'ar'],
    modules: [
      ...BUNDLED_ACADEMY_CONTENT.modules,
      {
        id: publishedParentId,
        title: { fr: 'Méthode d’apprentissage', en: 'Learning method', ar: 'منهجية التعلم' },
        description: { fr: 'Description synthétique.', en: 'Synthetic description.', ar: 'وصف.' },
        learningObjectives: [],
        objectiveIds: ['objective-active-retrieval'],
        lessonIds: [],
        plannedLessonIds: [],
        status: 'published',
        contentCategory: 'educational',
        review: {
          version: '1.0.0',
          publicationEvidence: [
            { category: 'technical', reviewerReference: 'AE3-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
            { category: 'editorial', reviewerReference: 'AE3-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
            { category: 'bilingual_linguistic', reviewerReference: 'AE3-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
            { category: 'nursing_educational', reviewerReference: 'AE3-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
          ],
        },
      },
    ],
    lessons: BUNDLED_ACADEMY_CONTENT.lessons.map((item) =>
      item.id === 'lesson-active-retrieval'
        ? {
          ...item,
          moduleId: publishedParentId,
          status: 'published',
          sections: item.sections.map((section) => ({ ...section, status: 'published' as const })),
        }
        : item),
    activities: BUNDLED_ACADEMY_CONTENT.activities.map((item) =>
      item.id === 'activity-active-retrieval'
        ? { ...item, status: 'published' as const }
        : item),
    objectives: (BUNDLED_ACADEMY_CONTENT.objectives ?? []).map((item) =>
      item.id === 'objective-active-retrieval'
        ? { ...item, moduleId: publishedParentId, status: 'published' as const }
        : item),
  };
}

describe('SANAD AE3 Workstream C — Progress truth & same-session early revision handling', () => {
  beforeEach(() => {
    setLocale('fr');
    useAcademyProgressStore.getState().clearSession();
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('never marks an incorrect graded response as completed and transitions to completed after retry', async () => {
    const key = getAcademyProgressContentKey('sanad-academy', '1.0.0');
    const store = useAcademyProgressStore.getState();

    // Incorrect submission on live published lesson activity -> needs_review, never completed
    store.markLessonOpened(key, 'lesson-active-retrieval');
    store.markActivityCompleted(key, 'activity-active-retrieval', 'incorrect');

    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.attemptedActivityIds).toEqual(['activity-active-retrieval']);
    expect(progress.completedActivityIds).toEqual([]);
    expect(progress.activityOutcomes['activity-active-retrieval']).toBe('incorrect');
    expect(
      getAcademyLessonProgressStatus('lesson-active-retrieval', ['activity-active-retrieval'], progress),
    ).toBe('needs_review');

    // Progress screen shows AnimatedProgressCard at 0/1, breakdown needsReview=1, warning segment color,
    // and never displays XP, percentages mastery scores, or 'completed' for wrong answers.
    setLocale('en');
    const publishedPack = makePublishedParentBundledPack();
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(publishedPack, { locale: 'en' }),
    );
    const lightPalette = getAesThemePalette(getThemeColors(false));
    const screen = renderProgressApp('academyProgress');
    const verifiedCard = await screen.findByTestId('academy-progress-verified-card');
    expect(verifiedCard.props.accessibilityValue).toMatchObject({ min: 0, max: 1, now: 0 });
    expect(screen.getByTestId('academy-progress-breakdown').props.children).toBe(
      'Correct: 0 · Needs review: 1 · Explored ungraded: 0',
    );
    const seg = screen.getByTestId('academy-progress-summary-segment-lesson-active-retrieval');
    expect(StyleSheet.flatten(seg.props.style).backgroundColor).toBe(
      lightPalette.banners.warning.border,
    );
    expect(screen.getByText(t('academy.progress.lessonNeedsReview', 'en'))).toBeTruthy();
    expect(screen.queryByTestId('academy-xp-awarded')).toBeNull();
    screen.unmount();
    loaderSpy.mockRestore();

    // Retry correctly -> transitions cleanly to 'completed' while preserving immutable firstAttemptOutcomes='incorrect'
    useAcademyProgressStore.getState().markActivityCompleted(key, 'activity-active-retrieval', 'correct');
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.completedActivityIds).toEqual(['activity-active-retrieval']);
    expect(progress.firstAttemptOutcomes['activity-active-retrieval']).toEqual({
      outcome: 'incorrect',
      hintUsed: false,
    });
    expect(progress.retryOutcomes['activity-active-retrieval']).toEqual([
      { outcome: 'correct', hintUsed: false },
    ]);
    expect(
      getAcademyLessonProgressStatus('lesson-active-retrieval', ['activity-active-retrieval'], progress),
    ).toBe('completed');
  });

  it('surfaces upcoming same-session spacing items on AcademyRevisionScreen with early practice without altering intervals', async () => {
    const key = getAcademyProgressContentKey(
      PREVIEW_ACADEMY_CONTENT.id,
      PREVIEW_ACADEMY_CONTENT.version,
    );
    const futureAttempt = new Date().toISOString();
    useAcademyProgressStore.getState().recordObjectiveAssessment(
      key,
      'preview-objective-identify',
      'correct',
      futureAttempt,
    );
    const scheduledBefore =
      useAcademyProgressStore.getState().byContentVersion[key].objectiveProgress['preview-objective-identify']
        .revisionDueAt;

    // Early same-session meaningful revision call does NOT advance future spacing intervals
    useAcademyProgressStore.getState().recordMeaningfulRevision(
      key,
      'preview-objective-identify',
      'correct',
      futureAttempt,
    );
    const scheduledAfter =
      useAcademyProgressStore.getState().byContentVersion[key].objectiveProgress['preview-objective-identify']
        .revisionDueAt;
    expect(scheduledAfter).toBe(scheduledBefore);

    setLocale('ar');
    const revScreen = renderProgressApp('academyRevision', { preview: true }, true);
    expect(await revScreen.findByTestId('academy-revision-empty')).toBeTruthy();
    const upcomingCard = revScreen.getByTestId('academy-revision-upcoming');
    expect(upcomingCard).toBeTruthy();
    expect(revScreen.getByTestId('academy-revision-upcoming-reason-preview-objective-identify')).toBeTruthy();
    const earlyBtn = revScreen.getByTestId('academy-revision-early-preview-objective-identify');
    expect(earlyBtn).toBeTruthy();

    fireEvent.press(earlyBtn);
    expect(await revScreen.findByTestId('academy-lesson-reader')).toBeTruthy();
    fireEvent.press(revScreen.getByTestId('academy-true-preview-activity-identify'));
    fireEvent.press(revScreen.getByTestId('academy-activity-submit-preview-activity-identify'));
    expect(await revScreen.findByTestId('academy-lesson-back-to-revision')).toBeTruthy();
    revScreen.unmount();

    // Verify spacing schedule remained untouched after early review navigation + activity submission
    expect(
      useAcademyProgressStore.getState().byContentVersion[key].objectiveProgress['preview-objective-identify']
        .revisionDueAt,
    ).toBe(scheduledBefore);
  });

  it('never exposes unpublished lessons or raw objectiveIds in upcoming or due revision recommendations', async () => {
    const publishedPack = makePublishedParentBundledPack();
    const key = getAcademyProgressContentKey(publishedPack.id, publishedPack.version);
    const dueFuture = new Date(Date.now() + 86_400_000).toISOString();
    useAcademyProgressStore.getState().recordObjectiveAssessment(
      key,
      'objective-aes-definition',
      'correct',
      dueFuture,
    );
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(publishedPack, { locale: 'fr' }),
    );
    const revScreen = renderProgressApp('academyRevision');
    expect(await revScreen.findByTestId('academy-revision-empty')).toBeTruthy();
    expect(revScreen.queryByTestId('academy-revision-upcoming')).toBeNull();
    expect(revScreen.queryByTestId('academy-revision-early-objective-aes-definition')).toBeNull();
    expect(revScreen.queryByText('objective-aes-definition')).toBeNull();
    revScreen.unmount();
    loaderSpy.mockRestore();
  });

  it('keeps Landing continue target pointing back to lessons needing review until resolved', async () => {
    const publishedPack = makePublishedParentBundledPack();
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(publishedPack, { locale: 'fr' }),
    );
    const key = getAcademyProgressContentKey('sanad-academy', '1.0.0');
    useAcademyProgressStore.getState().markActivityCompleted(key, 'activity-active-retrieval', 'incorrect');
    // lesson-active-retrieval has no published activities in BUNDLED_ACADEMY_CONTENT,
    // so completion is correctly rejected by the canonical pack resolver
    useAcademyProgressStore.getState().markLessonCompleted(key, 'lesson-active-retrieval');

    const landing = renderProgressApp('academy');
    const continueBtn = await landing.findByTestId('academy-dashboard-continue');
    expect(continueBtn).toBeTruthy();
    expect(landing.queryByTestId('academy-dashboard-completed')).toBeNull();

    // Navigating continues into the lesson needing review
    fireEvent.press(continueBtn);
    await waitFor(() => expect(landing.getByTestId('academy-lesson-reader')).toBeTruthy());
    landing.unmount();
    loaderSpy.mockRestore();
  });
});
