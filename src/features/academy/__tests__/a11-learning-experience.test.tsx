import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale } from '../../../localization';
import type { RootStackParamList } from '../../../navigation/routes';
import * as AcademyLoader from '../loader';
import { useAcademyFavoritesStore } from '../favorites';
import { useAcademyProgressStore } from '../learner-progress';
import { useAcademySessionStore } from '../session';
import { AcademyLessonReaderScreen } from '../screens/AcademyLessonReaderScreen';
import { AcademyModuleScreen } from '../screens/AcademyModuleScreen';
import { AcademyPracticeScreen } from '../screens/AcademyPracticeScreen';
import { AcademyRevisionScreen } from '../screens/AcademyRevisionScreen';
import { FeedbackDetails } from '../activities/FeedbackDetails';
import { ActivityOptionFeedback } from '../activities/ActivityOptionFeedback';
import { ConstructedRecallActivityRenderer } from '../activities/ConstructedRecallActivityRenderer';
import type { ConstructedRecallActivity, McqActivity } from '../activities';
import type {
  AcademyContentPack,
  ContentLifecycle,
  LocalizedText,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const RecallStack = createNativeStackNavigator();

const localized = (fr: string, en: string, ar: string): LocalizedText => ({ fr, en, ar });

const makeEvidence = (
  version: string,
  categories: ReviewEvidenceCategory[],
): PublicationReviewEvidence[] =>
  categories.map((category) => ({
    category,
    reviewerReference: `A11-SYNTHETIC-${category.toUpperCase()}`,
    reviewedAt: '2026-12-18',
    contentVersion: version,
    status: 'approved',
  }));

const withPublishedReview = <T extends { status: ContentLifecycle }>(item: T) => ({
  ...item,
  contentCategory: 'educational' as const,
  review: {
    version: '1.0',
    publicationEvidence: makeEvidence('1.0', [
      'technical',
      'editorial',
      'bilingual_linguistic',
      'nursing_educational',
    ]),
  },
});

function createA11Pack(): AcademyContentPack {
  const mcq1: McqActivity = withPublishedReview({
    id: 'a11-mcq-1',
    type: 'mcq',
    prompt: localized('Question A11-1', 'Question A11-1', 'سؤال 1'),
    instructions: localized('Choisissez une option.', 'Choose one option.', 'اختر خياراً.'),
    feedback: localized('Explication 1.', 'Explanation 1.', 'تفسير 1.'),
    options: [
      { id: 'opt-1', text: localized('Choix A', 'Choice A', 'خيار أ') },
      { id: 'opt-2', text: localized('Choix B', 'Choice B', 'خيار ب') },
    ],
    correctOptionId: 'opt-2',
    retryPolicy: { allowRetry: true },
    objectiveIds: ['a11-obj-1'],
    status: 'published',
  });

  const mcq2: McqActivity = withPublishedReview({
    id: 'a11-mcq-2',
    type: 'mcq',
    prompt: localized('Question A11-2', 'Question A11-2', 'سؤال 2'),
    instructions: localized('Choisissez une option.', 'Choose one option.', 'اختر خياراً.'),
    feedback: localized('Explication 2.', 'Explanation 2.', 'تفسير 2.'),
    options: [
      { id: 'opt-3', text: localized('Choix C', 'Choice C', 'خيار ج') },
      { id: 'opt-4', text: localized('Choix D', 'Choice D', 'خيار د') },
    ],
    correctOptionId: 'opt-3',
    retryPolicy: { allowRetry: true },
    objectiveIds: ['a11-obj-2'],
    status: 'published',
  });

  return {
    id: 'a11-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    status: 'published',
    review: {
      version: '1.0',
      publicationEvidence: makeEvidence('1.0', ['technical']),
    },
    objectives: [
      withPublishedReview({
        id: 'a11-obj-1',
        moduleId: 'a11-module',
        lessonId: 'a11-lesson-1',
        statement: localized('Objectif révisable 1', 'Revisable objective 1', 'الهدف القابل للمراجعة 1'),
        cognitiveLevel: 'understand' as const,
        prerequisiteObjectiveIds: [],
        assessmentActivityIds: ['a11-mcq-1'],
        status: 'published',
      }),
      withPublishedReview({
        id: 'a11-obj-2',
        moduleId: 'a11-module',
        lessonId: 'a11-lesson-2',
        statement: localized('Objectif 2', 'Objective 2', 'الهدف 2'),
        cognitiveLevel: 'apply' as const,
        prerequisiteObjectiveIds: ['a11-obj-1'],
        assessmentActivityIds: ['a11-mcq-2'],
        status: 'published',
      }),
    ],
    modules: [
      withPublishedReview({
        id: 'a11-module',
        title: localized('Module A11', 'Module A11', 'وحدة A11'),
        description: localized('Parcours test.', 'Test path.', 'مسار اختبار.'),
        learningObjectives: [],
        objectiveIds: ['a11-obj-1', 'a11-obj-2'],
        lessonIds: ['a11-lesson-1', 'a11-lesson-2'],
        plannedLessonIds: [],
        estimatedMinutes: 4,
        status: 'published',
      }),
    ],
    lessons: [
      withPublishedReview({
        id: 'a11-lesson-1',
        moduleId: 'a11-module',
        title: localized('Leçon 1', 'Lesson 1', 'الدرس 1'),
        learningObjectives: [],
        objectiveIds: ['a11-obj-1'],
        sections: [
          withPublishedReview({
            id: 'a11-sec-1',
            type: 'explanatory_text' as const,
            title: localized('Intro', 'Intro', 'مقدمة'),
            body: localized('Texte 1.', 'Text 1.', 'نص 1.'),
            status: 'published' as const,
          }),
        ],
        activityIds: ['a11-mcq-1'],
        estimatedMinutes: 2,
        status: 'published',
      }),
      withPublishedReview({
        id: 'a11-lesson-2',
        moduleId: 'a11-module',
        title: localized('Leçon 2', 'Lesson 2', 'الدرس 2'),
        learningObjectives: [],
        objectiveIds: ['a11-obj-2'],
        sections: [
          withPublishedReview({
            id: 'a11-sec-2',
            type: 'explanatory_text' as const,
            title: localized('Suite', 'Next', 'التالي'),
            body: localized('Texte 2.', 'Text 2.', 'نص 2.'),
            status: 'published' as const,
          }),
        ],
        activityIds: ['a11-mcq-2'],
        estimatedMinutes: 2,
        status: 'published',
      }),
    ],
    activities: [mcq1, mcq2],
  };
}

function renderStack(
  initialRoute: keyof RootStackParamList,
  initialParams?: Record<string, unknown>,
) {
  return render(
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
          <Stack.Screen name="academy" component={AcademyModuleScreen} />
          <Stack.Screen
            name="academyModule"
            component={AcademyModuleScreen}
            initialParams={initialParams as unknown as RootStackParamList['academyModule']}
          />
          <Stack.Screen
            name="academyLesson"
            component={AcademyLessonReaderScreen}
            initialParams={initialParams as unknown as RootStackParamList['academyLesson']}
          />
          <Stack.Screen name="academyRevision" component={AcademyRevisionScreen} />
          <Stack.Screen name="academyPractice" component={AcademyPracticeScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>,
  );
}

describe('SANAD Academy A11 — Learning Experience, Continuity & Feedback', () => {
  const pack = createA11Pack();

  beforeEach(() => {
    setLocale('fr');
    useAcademyProgressStore.getState().clearSession();
    useAcademyFavoritesStore.getState().clearSession();
    useAcademySessionStore.getState().resetSession('fr');
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue({
      pack,
      modules: pack.modules,
      missingLocaleModules: [],
      warnings: [],
      releaseLocales: ['fr', 'ar'],
      localeDeferred: false,
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
    setLocale('fr');
  });

  it('shows lesson position within the module across FR, EN and AR', async () => {
    const fr = renderStack('academyLesson', { moduleId: 'a11-module', lessonId: 'a11-lesson-1' });
    const frPos = await fr.findByTestId('academy-lesson-position');
    expect(frPos.props.children).toBe('Leçon 1 sur 2');
    fr.unmount();

    setLocale('en');
    const en = renderStack('academyLesson', { moduleId: 'a11-module', lessonId: 'a11-lesson-2' });
    const enPos = await en.findByTestId('academy-lesson-position');
    expect(enPos.props.children).toBe('Lesson 2 of 2');
    en.unmount();

    setLocale('ar');
    const ar = renderStack('academyLesson', { moduleId: 'a11-module', lessonId: 'a11-lesson-1' });
    const arPos = await ar.findByTestId('academy-lesson-position');
    expect(arPos.props.children).toBe('الدرس 1 من 2');
  });

  it('shows revision objective banner and back-to-revision action before completion without claiming completion', async () => {
    const screen = renderStack('academyLesson', {
      moduleId: 'a11-module',
      lessonId: 'a11-lesson-1',
      revision: true,
      objectiveId: 'a11-obj-1',
    });

    const banner = await screen.findByTestId('academy-lesson-revision-banner');
    expect(banner).toBeTruthy();
    expect(screen.getByText('Révision ciblée pour cet objectif')).toBeTruthy();
    expect(screen.getByText('Objectif révisable 1')).toBeTruthy();

    expect(screen.getByTestId('academy-lesson-continuity-card')).toBeTruthy();
    expect(screen.getByTestId('academy-lesson-back-to-revision')).toBeTruthy();
    expect(screen.queryByTestId('academy-lesson-completed-summary')).toBeNull();
  });

  it('shows practice progress bar and review-lesson link after submission', async () => {
    const screen = renderStack('academyPractice');

    const progressBar = await screen.findByTestId('academy-practice-progress-bar');
    expect(progressBar.props.accessibilityValue).toMatchObject({ min: 0, max: 2, now: 1 });
    expect(screen.queryByTestId('academy-practice-review-lesson')).toBeNull();

    const firstOption = await screen.findByTestId(/academy-option-a11-mcq-[12]-opt-[13]/);
    fireEvent.press(firstOption);
    const submit = await screen.findByTestId(/academy-activity-submit-a11-mcq-[12]/);
    fireEvent.press(submit);

    const reviewLesson = await screen.findByTestId('academy-practice-review-lesson');
    fireEvent.press(reviewLesson);

    await waitFor(() => {
      expect(screen.getByTestId('academy-lesson-reader')).toBeTruthy();
    });
  });

  it('FeedbackDetails renders structured feedback fields and hides distractorExplanation when disabled', () => {
    const feedbackSpec = {
      outcome: localized('Point clé', 'Key point', 'فكرة أساسية'),
      rationale: localized('Raison', 'Reason', 'سبب'),
      distractorExplanation: localized('Distracteur', 'Distractor', 'مشتت'),
      correctiveTakeaway: localized('À retenir', 'Takeaway', 'خلاصة'),
      clinicalBoundary: localized('Limite', 'Boundary', 'حد'),
    };

    const hidden = render(
      <ThemeProvider>
        <FeedbackDetails
          feedback={feedbackSpec}
          locale="fr"
          includeDistractorExplanation={false}
          testIDPrefix="test-fb"
        />
      </ThemeProvider>,
    );
    expect(hidden.getByTestId('test-fb-rationale')).toBeTruthy();
    expect(hidden.getByTestId('test-fb-correctiveTakeaway')).toBeTruthy();
    expect(hidden.getByTestId('test-fb-clinicalBoundary')).toBeTruthy();
    expect(hidden.queryByTestId('test-fb-distractorExplanation')).toBeNull();
  });

  it('ActivityOptionFeedback safely skips whitespace-only explanations', () => {
    const screen = render(
      <ThemeProvider>
        <ActivityOptionFeedback
          locale="fr"
          selectedOptionIds={['opt-1']}
          options={[{ id: 'opt-1', text: localized('Choix A', 'Choice A', 'خيار أ') }]}
          feedback={[
            {
              optionId: 'opt-1',
              explanation: localized('   ', '   ', '   '),
            },
          ]}
        />
      </ThemeProvider>,
    );
    expect(screen.queryByText('Explication de ce choix')).toBeNull();
  });

  it('ConstructedRecallActivityRenderer labels comparison/reflection sections and aligns RTL in AR', () => {
    setLocale('ar');
    const recallActivity: ConstructedRecallActivity = {
      id: 'a11-recall',
      type: 'constructed_recall',
      prompt: localized('Prompt', 'Prompt', 'سؤال الاستدعاء'),
      feedback: localized('Note', 'Note', 'ملاحظة'),
      modelAnswer: localized('Modèle', 'Model', 'إجابة نموذجية'),
      comparisonGuidance: localized('Comparer', 'Compare', 'قارن إجابتك'),
      reflectionPrompt: localized('Réfléchir', 'Reflect', 'فكّر في السبب'),
      status: 'published',
    };

    const screen = render(
      <ThemeProvider>
        <NavigationContainer>
          <RecallStack.Navigator>
            <RecallStack.Screen name="Test">
              {() => <ConstructedRecallActivityRenderer activity={recallActivity} />}
            </RecallStack.Screen>
          </RecallStack.Navigator>
        </NavigationContainer>
      </ThemeProvider>,
    );

    const promptNode = screen.getByText('سؤال الاستدعاء');
    expect(StyleSheet.flatten(promptNode.props.style)).toMatchObject({
      textAlign: 'right',
      writingDirection: 'rtl',
    });

    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-a11-recall'));
    expect(screen.getByTestId('academy-constructed-recall-comparison-a11-recall')).toBeTruthy();
    expect(screen.getByTestId('academy-constructed-recall-reflection-a11-recall')).toBeTruthy();
    expect(screen.getByText('كيف تقارن')).toBeTruthy();
    expect(screen.getByText('سؤال للتأمل')).toBeTruthy();
  });
});
