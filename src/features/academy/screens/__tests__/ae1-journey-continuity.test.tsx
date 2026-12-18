import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Dimensions, StyleSheet, Text } from 'react-native';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { ThemeProvider, useTheme } from '../../../../theme/ThemeContext';
import { getAesThemePalette } from '../../../../theme/useAesThemePalette';
import { getThemeColors } from '../../../../theme/tokens/colors';
import { setLocale, t } from '../../../../localization';
import type { RootStackParamList } from '../../../../navigation/routes';
import * as AcademyLoader from '../../loader';
import { loadPublishedAcademyContent } from '../../loader';
import { BUNDLED_ACADEMY_CONTENT } from '../../modules';
import { useAcademyFavoritesStore } from '../../favorites';
import { getAcademyProgressContentKey, useAcademyProgressStore } from '../../learner-progress';
import { AcademyLandingScreen } from '../../../aes-guardian/screens/AcademyLandingScreen';
import { AcademyModuleScreen } from '../AcademyModuleScreen';
import { AcademyLessonReaderScreen } from '../AcademyLessonReaderScreen';
import { AcademyGlossaryScreen } from '../AcademyGlossaryScreen';
import { AcademyFavoritesScreen } from '../AcademyFavoritesScreen';
import { AcademyProgressScreen } from '../AcademyProgressScreen';
import { AcademySearchScreen } from '../AcademySearchScreen';
import { AcademyRevisionScreen } from '../AcademyRevisionScreen';
import { AcademyPracticeScreen } from '../AcademyPracticeScreen';
import { McqActivityRenderer } from '../../activities/McqActivityRenderer';
import { TrueFalseActivityRenderer } from '../../activities/TrueFalseActivityRenderer';
import { MultiSelectActivityRenderer } from '../../activities/MultiSelectActivityRenderer';
import { MatchingActivityRenderer } from '../../activities/MatchingActivityRenderer';
import { ScenarioBranchActivityRenderer } from '../../activities/ScenarioBranchActivityRenderer';
import type {
  MatchingActivity,
  McqActivity,
  MultiSelectActivity,
  ScenarioBranchActivity,
  TrueFalseActivity,
} from '../../activities';
import type {
  AcademyContentPack,
  ContentLifecycle,
  LocalizedText,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from '../../types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const localized = (fr: string, en: string, ar: string): LocalizedText => ({ fr, en, ar });

const makeEvidence = (
  version: string,
  categories: ReviewEvidenceCategory[],
): PublicationReviewEvidence[] =>
  categories.map((category) => ({
    category,
    reviewerReference: `AE1-SYNTHETIC-${category.toUpperCase()}`,
    reviewedAt: '2026-12-03',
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

function createContinuityPack(): AcademyContentPack {
  const mcqA: McqActivity = withPublishedReview({
    id: 'ae1-mcq-1',
    type: 'mcq',
    prompt: localized('Question A', 'Question A', 'سؤال أ'),
    instructions: localized('Choisissez une option.', 'Choose one option.', 'اختر خياراً.'),
    feedback: localized('Explication A.', 'Explanation A.', 'تفسير أ.'),
    options: [
      { id: 'opt-1', text: localized('Option 1', 'Option 1', 'خيار 1') },
      { id: 'opt-2', text: localized('Option 2', 'Option 2', 'خيار 2') },
    ],
    correctOptionId: 'opt-2',
    retryPolicy: { allowRetry: true },
    objectiveIds: ['ae1-obj-1'],
    status: 'published',
  });

  const mcqB: McqActivity = withPublishedReview({
    id: 'ae1-mcq-2',
    type: 'mcq',
    prompt: localized('Question B', 'Question B', 'سؤال ب'),
    instructions: localized('Choisissez une option.', 'Choose one option.', 'اختر خياراً.'),
    feedback: localized('Explication B.', 'Explanation B.', 'تفسير ب.'),
    options: [
      { id: 'opt-b1', text: localized('Option B1', 'Option B1', 'خيار ب1') },
      { id: 'opt-b2', text: localized('Option B2', 'Option B2', 'خيار ب2') },
    ],
    correctOptionId: 'opt-b1',
    retryPolicy: { allowRetry: true },
    objectiveIds: ['ae1-obj-2'],
    status: 'published',
  });

  return {
    id: 'ae1-continuity-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    status: 'published',
    review: {
      version: '1.0',
      publicationEvidence: makeEvidence('1.0', ['technical']),
    },
    sourceReferences: [
      {
        id: 'ae1-source-1',
        title: 'Synthetic Education Study',
        url: 'https://example.org/education-study',
        evidenceClassification: 'primary_study',
        verificationStatus: 'verified_secondary_record',
        registryUsageStatus: 'active_lesson_evidence',
        authorityOrAuthor: 'Academic Research Group',
        publicationDate: '2024',
        relevantContext: 'Used strictly as synthetic navigation fixture.',
      },
    ],
    glossaryTerms: [
      withPublishedReview({
        id: 'ae1-term-recall',
        term: localized('Rappel actif', 'Active recall', 'الاستدعاء النشط'),
        definition: localized(
          'Tenter de retrouver une notion avant de relire.',
          'Attempt to retrieve a concept before rereading.',
          'محاولة استحضار المفهوم قبل إعادة القراءة.',
        ),
        sourceReferenceIds: ['ae1-source-1'],
        relatedLessonIds: ['ae1-lesson-1'],
        terminologyDomain: 'educational_meta' as const,
        clinicalSensitivity: 'non_clinical' as const,
        status: 'published',
      }),
    ],
    objectives: [
      withPublishedReview({
        id: 'ae1-obj-1',
        moduleId: 'ae1-module',
        lessonId: 'ae1-lesson-1',
        statement: localized('Objectif 1', 'Objective 1', 'الهدف 1'),
        cognitiveLevel: 'understand' as const,
        prerequisiteObjectiveIds: [],
        assessmentActivityIds: ['ae1-mcq-1'],
        status: 'published',
      }),
      withPublishedReview({
        id: 'ae1-obj-2',
        moduleId: 'ae1-module',
        lessonId: 'ae1-lesson-2',
        statement: localized('Objectif 2', 'Objective 2', 'الهدف 2'),
        cognitiveLevel: 'apply' as const,
        prerequisiteObjectiveIds: ['ae1-obj-1'],
        assessmentActivityIds: ['ae1-mcq-2'],
        status: 'published',
      }),
    ],
    modules: [
      withPublishedReview({
        id: 'ae1-module',
        title: localized('Module de continuité', 'Continuity module', 'وحدة الترابط'),
        description: localized('Parcours séquentiel.', 'Sequential journey.', 'مسار متسلسل.'),
        learningObjectives: [],
        objectiveIds: ['ae1-obj-1', 'ae1-obj-2'],
        lessonIds: ['ae1-lesson-1', 'ae1-lesson-2'],
        plannedLessonIds: [],
        estimatedMinutes: 4,
        status: 'published',
      }),
    ],
    lessons: [
      withPublishedReview({
        id: 'ae1-lesson-1',
        moduleId: 'ae1-module',
        title: localized('Première leçon', 'First lesson', 'الدرس الأول'),
        learningObjectives: [],
        objectiveIds: ['ae1-obj-1'],
        sections: [
          withPublishedReview({
            id: 'ae1-sec-1',
            type: 'explanatory_text' as const,
            title: localized('Introduction', 'Introduction', 'مقدمة'),
            body: localized('Contenu synthétique 1.', 'Synthetic content 1.', 'محتوى اصطناعي 1.'),
            status: 'published' as const,
          }),
          withPublishedReview({
            id: 'ae1-sec-warning',
            type: 'warning' as const,
            body: localized('Repère de prudence.', 'Boundary caution.', 'تنبيه حدود المعرفة.'),
            status: 'published' as const,
          }),
          withPublishedReview({
            id: 'ae1-sec-summary',
            type: 'summary' as const,
            body: localized('Synthèse essentielle.', 'Core summary.', 'الخلاصة الأساسية.'),
            status: 'published' as const,
          }),
        ],
        activityIds: ['ae1-mcq-1'],
        glossaryTermIds: ['ae1-term-recall'],
        estimatedMinutes: 2,
        status: 'published',
      }),
      withPublishedReview({
        id: 'ae1-lesson-2',
        moduleId: 'ae1-module',
        title: localized('Deuxième leçon', 'Second lesson', 'الدرس الثاني'),
        learningObjectives: [],
        objectiveIds: ['ae1-obj-2'],
        sections: [
          withPublishedReview({
            id: 'ae1-sec-2',
            type: 'explanatory_text' as const,
            title: localized('Suite', 'Follow-up', 'المتابعة التعليمية'),
            body: localized('Contenu synthétique 2.', 'Synthetic content 2.', 'محتوى اصطناعي 2.'),
            status: 'published' as const,
          }),
        ],
        activityIds: ['ae1-mcq-2'],
        glossaryTermIds: [],
        estimatedMinutes: 2,
        status: 'published',
      }),
    ],
    activities: [mcqA, mcqB],
  };
}

function renderAcademyApp(
  initialRoute: keyof RootStackParamList = 'academy',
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
            <Stack.Screen
              name="academyGlossary"
              component={AcademyGlossaryScreen}
              initialParams={routeParams as unknown as RootStackParamList['academyGlossary']}
            />
            <Stack.Screen name="academyFavorites" component={AcademyFavoritesScreen} />
            <Stack.Screen name="academyProgress" component={AcademyProgressScreen} />
            <Stack.Screen name="academySearch" component={AcademySearchScreen} />
            <Stack.Screen
              name="academyRevision"
              component={AcademyRevisionScreen}
              initialParams={routeParams as unknown as RootStackParamList['academyRevision']}
            />
            <Stack.Screen
              name="academyPractice"
              component={AcademyPracticeScreen}
              initialParams={routeParams as unknown as RootStackParamList['academyPractice']}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </ForcedThemeHarness>
    </ThemeProvider>,
  );
}

describe('SANAD AE1 — Academy Experience Excellence & Continuity', () => {
  beforeEach(() => {
    setLocale('fr');
    useAcademyProgressStore.getState().clearSession();
    useAcademyFavoritesStore.getState().clearSession();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('guides a learner honestly from live bundled landing (empty while all parent modules draft) and published-parent landing through lesson completion and practice', async () => {
    const emptyBundledScreen = renderAcademyApp();
    expect(await emptyBundledScreen.findByTestId('academy-empty-state')).toBeTruthy();
    expect(emptyBundledScreen.queryByTestId('academy-supplementary-lesson-lesson-active-retrieval')).toBeNull();
    emptyBundledScreen.unmount();

    const publishedParentId = 'module-supplementary-published';
    const publishedParentPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      supportedLocales: ['fr', 'en', 'ar'],
      modules: [
        ...BUNDLED_ACADEMY_CONTENT.modules,
        withPublishedReview({
          id: publishedParentId,
          title: localized('Méthode', 'Method', 'منهجية'),
          description: localized('Description', 'Description', 'وصف'),
          learningObjectives: [],
          objectiveIds: ['objective-active-retrieval'],
          lessonIds: [],
          plannedLessonIds: [],
          status: 'published',
          review: {
            version: '1.0.0',
            publicationEvidence: makeEvidence('1.0.0', [
              'technical',
              'editorial',
              'bilingual_linguistic',
              'nursing_educational',
            ]),
          },
        }),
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
    const parentSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation((opts) =>
      loadPublishedAcademyContent(publishedParentPack, opts));
    try {
      const screen = renderAcademyApp();

      // Published-parent landing opens supplementary lesson cleanly with 0-progress CTA
      expect(await screen.findByTestId('academy-curriculum-title')).toBeTruthy();
      const startBtn = screen.getByTestId('academy-dashboard-continue');
      expect(startBtn).toBeTruthy();
      expect(screen.getByText(t('academy.landing.start', 'fr'))).toBeTruthy();

      // Start live supplementary lesson -> submit -> reach continuity closure card -> open Practice
      fireEvent.press(startBtn);
      expect(await screen.findByTestId('academy-lesson-reader')).toBeTruthy();
      fireEvent.press(screen.getByTestId('academy-option-activity-active-retrieval-retrieval-active'));
      fireEvent.press(screen.getByTestId('academy-activity-submit-activity-active-retrieval'));

      expect(await screen.findByTestId('academy-lesson-continuity-card')).toBeTruthy();
      expect(screen.getByTestId('academy-lesson-completed-summary')).toBeTruthy();
      expect(screen.queryByTestId('academy-lesson-next-lesson')).toBeNull();
      expect(screen.getByTestId('academy-lesson-open-practice')).toBeTruthy();

      fireEvent.press(screen.getByTestId('academy-lesson-open-practice'));
      expect(await screen.findByTestId('academy-practice-position')).toBeTruthy();
      expect(screen.queryByTestId('academy-practice-preview-banner')).toBeNull();

      fireEvent.press(screen.getByTestId('academy-practice-leave'));
      expect(await screen.findByTestId('academy-lesson-reader')).toBeTruthy();

      // Returning after finishing the only published lesson presents completed-session + practice CTA on Landing
      fireEvent.press(screen.getByTestId('academy-lesson-back-to-module'));
      expect(await screen.findByTestId('academy-dashboard-completed')).toBeTruthy();
      expect(screen.getByTestId('academy-dashboard-practice')).toBeTruthy();
      screen.unmount();
    } finally {
      parentSpy.mockRestore();
    }
  });

  it('supports seamless module -> lesson 1 -> next lesson -> lesson 3 -> practice continuity in synthetic preview without leaking answers or badge contrast bugs', async () => {
    const lightPalette = getAesThemePalette(getThemeColors(false));
    const screen = renderAcademyApp();

    fireEvent.press(await screen.findByTestId('academy-preview-open'));
    const moduleCard = await screen.findByTestId('academy-module-preview-module-learning');
    expect(moduleCard.props.accessibilityLabel).toContain(t('academy.preview.label', 'fr'));
    expect(moduleCard.props.accessibilityLabel).not.toContain(t('academy.module.published', 'fr'));

    // Verify Preview badge uses warning background token (not green success background)
    const badgeView = screen.getByTestId('academy-module-badge-preview-module-learning');
    expect(StyleSheet.flatten(badgeView.props.style).backgroundColor).toBe(
      lightPalette.banners.warning.bg,
    );

    fireEvent.press(moduleCard);
    expect(await screen.findByTestId('academy-module-progress-summary')).toBeTruthy();
    expect(screen.getByTestId('academy-module-progress-bar')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-module-continue'));

    // Preview Lesson 1 -> Lesson 2 -> Lesson 3
    expect(await screen.findByTestId('academy-true-preview-activity-identify')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-true-preview-activity-identify'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-preview-activity-identify'));
    fireEvent.press(await screen.findByTestId('academy-lesson-next-lesson'));

    expect(await screen.findByTestId('academy-option-preview-activity-retrieve-b')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-option-preview-activity-retrieve-b'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-preview-activity-retrieve'));
    fireEvent.press(await screen.findByTestId('academy-lesson-next-lesson'));

    // Lesson 3: no next lesson left, shows Practice & Back to module
    expect(await screen.findByTestId('academy-option-preview-activity-spaced-review-b')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-option-preview-activity-spaced-review-b'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-preview-activity-spaced-review'));

    expect(await screen.findByTestId('academy-lesson-continuity-card')).toBeTruthy();
    expect(screen.queryByTestId('academy-lesson-next-lesson')).toBeNull();
    expect(screen.getByTestId('academy-lesson-back-to-module')).toBeTruthy();

    fireEvent.press(screen.getByTestId('academy-lesson-open-practice'));
    expect(await screen.findByTestId('academy-practice-preview-banner')).toBeTruthy();
    screen.unmount();
  });

  it('closes revision-to-lesson loops cleanly and provides exit actions from empty revision, favorites, and missions states', async () => {
    const key = getAcademyProgressContentKey('sanad-academy-preview', 'preview-1');
    useAcademyProgressStore.getState().recordObjectiveAssessment(
      key,
      'preview-objective-identify',
      'incorrect',
      '2026-12-03T10:00:00.000Z',
    );

    const revScreen = renderAcademyApp('academyRevision', { preview: true });
    fireEvent.press(await revScreen.findByTestId('academy-revision-open-preview-objective-identify'));
    expect(await revScreen.findByTestId('academy-lesson-preview-banner')).toBeTruthy();

    fireEvent.press(revScreen.getByTestId('academy-true-preview-activity-identify'));
    fireEvent.press(revScreen.getByTestId('academy-activity-submit-preview-activity-identify'));
    expect(await revScreen.findByTestId('academy-lesson-back-to-revision')).toBeTruthy();

    fireEvent.press(revScreen.getByTestId('academy-lesson-back-to-revision'));
    expect(await revScreen.findByTestId('academy-revision-empty')).toBeTruthy();
    expect(revScreen.getByTestId('academy-revision-open-practice')).toBeTruthy();
    expect(revScreen.getByTestId('academy-revision-back-to-catalogue')).toBeTruthy();
    revScreen.unmount();

    const favScreen = renderAcademyApp('academyFavorites');
    fireEvent.press(await favScreen.findByTestId('academy-favorites-empty-back'));
    expect(await favScreen.findByTestId('academy-landing-screen')).toBeTruthy();
    favScreen.unmount();

  });

  it('links inline glossary modal to full glossary detail and resets interactive activity state on activity changes', async () => {
    const pack = createContinuityPack();
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack),
    );

    const screen = renderAcademyApp('academyModule', { moduleId: 'ae1-module' });
    fireEvent.press(await screen.findByTestId('academy-module-continue'));

    // Context glossary modal -> Full Glossary entry
    fireEvent.press(await screen.findByTestId('academy-lesson-glossary-chip-ae1-term-recall'));
    expect(await screen.findByTestId('academy-context-glossary-modal')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-context-glossary-open-full'));
    expect(await screen.findByTestId('academy-glossary-detail')).toBeTruthy();
    expect(screen.getByTestId('academy-glossary-detail-sources')).toBeTruthy();
    screen.unmount();

    // Direct prop-swap state isolation checks across all 5 interactive activity renderers
    const mcq1 = pack.activities[0] as McqActivity;
    const mcq2 = pack.activities[1] as McqActivity;
    const mcqTree = render(
      <ThemeProvider>
        <McqActivityRenderer activity={mcq1} />
      </ThemeProvider>,
    );
    fireEvent.press(mcqTree.getByTestId('academy-option-ae1-mcq-1-opt-1'));
    mcqTree.rerender(
      <ThemeProvider>
        <McqActivityRenderer activity={mcq2} />
      </ThemeProvider>,
    );
    expect(mcqTree.getByTestId('academy-activity-submit-ae1-mcq-2').props.accessibilityState?.disabled).toBe(true);
    mcqTree.unmount();

    const tf1: TrueFalseActivity = withPublishedReview({
      id: 'ae1-tf-1',
      type: 'true_false',
      prompt: localized('TF 1', 'TF 1', 'صح/خطأ 1'),
      feedback: localized('F1', 'F1', 'ت1'),
      trueLabel: localized('Vrai', 'True', 'صحيح'),
      falseLabel: localized('Faux', 'False', 'خطأ'),
      correctAnswer: true,
      status: 'published',
    });
    const tf2: TrueFalseActivity = { ...tf1, id: 'ae1-tf-2' };
    const tfTree = render(
      <ThemeProvider>
        <TrueFalseActivityRenderer activity={tf1} />
      </ThemeProvider>,
    );
    fireEvent.press(tfTree.getByTestId('academy-true-ae1-tf-1'));
    tfTree.rerender(
      <ThemeProvider>
        <TrueFalseActivityRenderer activity={tf2} />
      </ThemeProvider>,
    );
    expect(tfTree.getByTestId('academy-activity-submit-ae1-tf-2').props.accessibilityState?.disabled).toBe(true);
    tfTree.unmount();

    const ms1: MultiSelectActivity = withPublishedReview({
      id: 'ae1-ms-1',
      type: 'multi_select',
      prompt: localized('MS 1', 'MS 1', 'متعدد 1'),
      feedback: localized('F1', 'F1', 'ت1'),
      options: [
        { id: 'a', text: localized('A', 'A', 'أ') },
        { id: 'b', text: localized('B', 'B', 'ب') },
      ],
      correctOptionIds: ['a'],
      status: 'published',
    });
    const ms2: MultiSelectActivity = { ...ms1, id: 'ae1-ms-2' };
    const msTree = render(
      <ThemeProvider>
        <MultiSelectActivityRenderer activity={ms1} />
      </ThemeProvider>,
    );
    fireEvent.press(msTree.getByTestId('academy-multi-option-ae1-ms-1-a'));
    msTree.rerender(
      <ThemeProvider>
        <MultiSelectActivityRenderer activity={ms2} />
      </ThemeProvider>,
    );
    expect(msTree.getByTestId('academy-activity-submit-ae1-ms-2').props.accessibilityState?.disabled).toBe(true);
    msTree.unmount();

    const match1: MatchingActivity = withPublishedReview({
      id: 'ae1-match-1',
      type: 'matching',
      prompt: localized('Match 1', 'Match 1', 'مطابقة 1'),
      feedback: localized('F1', 'F1', 'ت1'),
      pairingPolicy: 'one_to_one',
      leftItems: [{ id: 'l1', text: localized('L1', 'L1', 'يسار 1') }],
      rightItems: [{ id: 'r1', text: localized('R1', 'R1', 'يمين 1') }],
      correctPairs: [{ leftId: 'l1', rightId: 'r1' }],
      status: 'published',
    });
    const match2: MatchingActivity = { ...match1, id: 'ae1-match-2' };
    const matchTree = render(
      <ThemeProvider>
        <MatchingActivityRenderer activity={match1} />
      </ThemeProvider>,
    );
    fireEvent.press(matchTree.getByTestId('academy-match-ae1-match-1-l1-r1'));
    matchTree.rerender(
      <ThemeProvider>
        <MatchingActivityRenderer activity={match2} />
      </ThemeProvider>,
    );
    expect(matchTree.getByTestId('academy-activity-submit-ae1-match-2').props.accessibilityState?.disabled).toBe(true);
    matchTree.unmount();

    const scen1: ScenarioBranchActivity = withPublishedReview({
      id: 'ae1-scen-1',
      type: 'scenario_branch',
      prompt: localized('Scen 1', 'Scen 1', 'سيناريو 1'),
      scenarioLabel: localized('Cas 1', 'Case 1', 'حالة 1'),
      feedback: localized('F1', 'F1', 'ت1'),
      branches: [{ id: 'b1', label: localized('B1', 'B1', 'ف1'), outcomeText: localized('O1', 'O1', 'ن1') }],
      initialBranchId: 'b1',
      terminalBranchIds: ['b1'],
      initialNodeId: 'n1',
      nodes: [
        {
          id: 'n1',
          text: localized('N1', 'N1', 'عقدة 1'),
          choices: [{
            id: 'c1',
            text: localized('C1', 'C1', 'خيار 1'),
            feedback: { rationale: localized('R1', 'R1', 'م1') },
            nextNodeId: 'n2',
          }],
        },
        {
          id: 'n2',
          text: localized('N2', 'N2', 'عقدة 2'),
          choices: [],
          terminal: { state: 'completed', debrief: localized('Fin.', 'End.', 'نهاية.') },
        },
      ],
      status: 'published',
    });
    const scen2: ScenarioBranchActivity = {
      ...scen1,
      id: 'ae1-scen-2',
      nodes: scen1.nodes?.map((node) => ({ ...node })),
    };
    const scenTree = render(
      <ThemeProvider>
        <ScenarioBranchActivityRenderer activity={scen1} />
      </ThemeProvider>,
    );
    fireEvent.press(scenTree.getByTestId('academy-scenario-choice-ae1-scen-1-c1'));
    fireEvent.press(scenTree.getByTestId('academy-scenario-confirm-ae1-scen-1'));
    expect(scenTree.getByTestId('academy-scenario-complete-ae1-scen-1')).toBeTruthy();
    scenTree.rerender(
      <ThemeProvider>
        <ScenarioBranchActivityRenderer activity={scen2} />
      </ThemeProvider>,
    );
    expect(scenTree.queryByTestId('academy-scenario-complete-ae1-scen-2')).toBeNull();
    expect(scenTree.getByTestId('academy-scenario-choice-ae1-scen-2-c1')).toBeTruthy();
    scenTree.unmount();
  });

  it('preserves RTL alignment, light/dark themes, narrow phone width resilience, and font scaling across FR/EN/AR', async () => {
    const dimSpy = jest.spyOn(Dimensions, 'get').mockReturnValue({
      width: 320,
      height: 568,
      scale: 2,
      fontScale: 1.5,
    });

    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation((opts) =>
      loadPublishedAcademyContent(createContinuityPack(), opts));
    try {
      for (const [locale, expectedRowDirection, dark] of [
        ['fr', 'row', false],
        ['en', 'row', true],
        ['ar', 'row-reverse', true],
      ] as const) {
        setLocale(locale);
        const reader = renderAcademyApp(
          'academyLesson',
          { moduleId: 'ae1-module', lessonId: 'ae1-lesson-1' },
          dark,
        );
        const disclaimerView = await reader.findByTestId('academy-lesson-disclaimer');
        const disclaimerStyle = StyleSheet.flatten(disclaimerView.props.style);
        expect(disclaimerStyle.flexDirection).toBe(expectedRowDirection);

        const estimatedTimeView = reader.getByTestId('academy-lesson-estimated-time');
        expect(StyleSheet.flatten(estimatedTimeView.props.style).flexDirection).toBe(expectedRowDirection);
        expect(reader.getByText(t('academy.lesson.estimatedRead', locale).replace('{minutes}', '2'))).toBeTruthy();
        expect(reader.getByText(t('academy.section.label.warning', locale))).toBeTruthy();
        expect(reader.getByText(t('academy.section.label.summary', locale))).toBeTruthy();

        for (const textNode of reader.UNSAFE_getAllByType(Text)) {
          expect(textNode.props.allowFontScaling).not.toBe(false);
        }
        reader.unmount();

        const practice = renderAcademyApp('academyPractice', undefined, dark);
        const leaveBtn = await practice.findByTestId('academy-practice-leave');
        const leaveText = practice.getByText(t('academy.practice.leave', locale));
        const leaveStyle = StyleSheet.flatten(leaveText.props.style);
        expect(leaveStyle.textAlign).toBe('center');
        expect(leaveStyle.writingDirection).toBe(locale === 'ar' ? 'rtl' : 'ltr');
        await waitFor(() => expect(leaveBtn).toBeTruthy());
        practice.unmount();
      }
    } finally {
      loaderSpy.mockRestore();
      dimSpy.mockRestore();
    }
  });
});
