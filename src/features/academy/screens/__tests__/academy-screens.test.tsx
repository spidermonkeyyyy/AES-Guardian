import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  fireEvent,
  render,
  waitFor,
} from '@testing-library/react-native';
import { Alert, FlatList, Linking, StyleSheet, Text } from 'react-native';
import { ThemeProvider } from '../../../../theme/ThemeContext';
import { setLocale, t } from '../../../../localization';
import { getLocalizedStackTitle } from '../../../../navigation/DirectionalStackBackButton';
import type { RootStackParamList } from '../../../../navigation/routes';
import * as AcademyLoader from '../../loader';
import * as UsePublishedAcademy from '../../usePublishedAcademy';
import { AcademyContentLoadError, BUNDLED_ACADEMY_CONTENT, loadPublishedAcademyContent } from '../..';
import type { AcademyActivity } from '../../activities';
import type {
  AcademyContentPack,
  AcademyContentSection,
  AcademyLesson,
  AcademyModule,
  ContentLifecycle,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from '../../types';
import { AcademyLandingScreen } from '../../../aes-guardian/screens/AcademyLandingScreen';
import { AcademyLessonReaderScreen } from '../AcademyLessonReaderScreen';
import { AcademyModuleScreen } from '../AcademyModuleScreen';
import { AcademyGlossaryScreen } from '../AcademyGlossaryScreen';
import { AcademyProgressScreen } from '../AcademyProgressScreen';
import { AcademySearchScreen } from '../AcademySearchScreen';
import { AcademyRevisionScreen } from '../AcademyRevisionScreen';
import {
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../../learner-progress';
import { getRevisionRecommendations } from '../../learning-engine';

const Stack = createNativeStackNavigator<RootStackParamList>();
const allLocalized = (value: string) => ({ fr: value, en: value, ar: `عربي ${value}` });

const reviewEvidence = (categories: ReviewEvidenceCategory[]): PublicationReviewEvidence[] =>
  categories.map((category) => ({
    category,
    reviewerReference: `synthetic-${category}`,
    reviewedAt: '2025-01-15',
    contentVersion: '1.0',
    status: 'approved',
  }));

const withReview = <T extends { status: ContentLifecycle }>(
  item: T,
  category: 'educational' | 'technical' = 'educational',
) => ({
  ...item,
  contentCategory: category,
  review: {
    version: '1.0',
    publicationEvidence: reviewEvidence(
      category === 'technical'
        ? ['technical', 'bilingual_linguistic']
        : ['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational'],
    ),
  },
});

const publishedSection = (
  section: AcademyContentSection,
): AcademyContentSection => withReview(section);

function createContentPack(): AcademyContentPack {
  const firstLessonId = 'lesson-b';
  const secondLessonId = 'lesson-a';
  const moduleId = 'module-synthetic-published';
  const activity: AcademyActivity = withReview({
    id: 'activity-hidden-answer',
    type: 'mcq',
    prompt: allLocalized('Synthetic activity prompt'),
    instructions: allLocalized('Choose one synthetic option.'),
    feedback: allLocalized('Synthetic general feedback'),
    feedbackSpec: {
      rationale: allLocalized('Synthetic rationale'),
      distractorExplanation: allLocalized('Synthetic distractor explanation'),
      correctiveTakeaway: allLocalized('Synthetic corrective takeaway'),
      retryGuidance: allLocalized('Synthetic retry guidance'),
    },
    retryPolicy: { allowRetry: true },
    optionFeedback: [
      { optionId: 'synthetic-option-visible', explanation: allLocalized('Synthetic selected-option explanation') },
      { optionId: 'synthetic-option-secret', explanation: allLocalized('Synthetic chosen-option explanation') },
    ],
    status: 'published',
    options: [
      { id: 'synthetic-option-visible', text: allLocalized('Synthetic option') },
      { id: 'synthetic-option-secret', text: allLocalized('Synthetic option B') },
    ],
    correctOptionId: 'synthetic-option-secret',
  });
  const trueFalseActivity: AcademyActivity = withReview({
    id: 'activity-true-false',
    type: 'true_false',
    prompt: allLocalized('Synthetic true or false statement'),
    feedback: allLocalized('Synthetic true/false feedback'),
    feedbackSpec: { retryGuidance: allLocalized('Synthetic retry guidance without authorization') },
    retryPolicy: { allowRetry: false },
    trueLabel: allLocalized('Synthetic true'),
    falseLabel: allLocalized('Synthetic false'),
    correctAnswer: false,
    status: 'published',
  });
  const multiSelectActivity: AcademyActivity = withReview({
    id: 'activity-multi-select',
    type: 'multi_select',
    prompt: allLocalized('Synthetic multiple selection'),
    feedback: allLocalized('Synthetic multi-select feedback'),
    instructions: allLocalized('Select two synthetic options.'),
    options: [
      { id: 'multi-a', text: allLocalized('Synthetic multi A') },
      { id: 'multi-b', text: allLocalized('Synthetic multi B') },
      { id: 'multi-c', text: allLocalized('Synthetic multi C') },
    ],
    correctOptionIds: ['multi-b', 'multi-c'],
    optionFeedback: [
      { optionId: 'multi-b', explanation: allLocalized('Synthetic multi B explanation') },
      { optionId: 'multi-c', explanation: allLocalized('Synthetic multi C explanation') },
    ],
    minimumSelections: 2,
    maximumSelections: 2,
    status: 'published',
  });
  const orderingActivity: AcademyActivity = withReview({
    id: 'activity-ordering',
    type: 'ordering',
    prompt: allLocalized('Synthetic ordering'),
    feedback: allLocalized('Synthetic ordering feedback'),
    items: [
      { id: 'order-a', text: allLocalized('Synthetic order A') },
      { id: 'order-b', text: allLocalized('Synthetic order B') },
      { id: 'order-c', text: allLocalized('Synthetic order C') },
    ],
    correctOrder: ['order-b', 'order-a', 'order-c'],
    retryPolicy: { allowRetry: true },
    status: 'published',
  });
  const matchingActivity: AcademyActivity = withReview({
    id: 'activity-matching',
    type: 'matching',
    prompt: allLocalized('Synthetic matching'),
    feedback: allLocalized('Synthetic matching feedback'),
    leftItems: [
      { id: 'left-a', text: allLocalized('Synthetic left A') },
      { id: 'left-b', text: allLocalized('Synthetic left B') },
    ],
    rightItems: [
      { id: 'right-a', text: allLocalized('Synthetic right A') },
      { id: 'right-b', text: allLocalized('Synthetic right B') },
    ],
    correctPairs: [
      { leftId: 'left-a', rightId: 'right-b' },
      { leftId: 'left-b', rightId: 'right-a' },
    ],
    pairingPolicy: 'one_to_one',
    retryPolicy: { allowRetry: true },
    status: 'published',
  });
  const scenarioActivity: AcademyActivity = withReview({
    id: 'activity-scenario',
    type: 'scenario_branch',
    prompt: allLocalized('Synthetic scenario prompt'),
    feedback: allLocalized('Synthetic scenario feedback'),
    scenarioLabel: allLocalized('Synthetic scenario'),
    branches: [{ id: 'legacy-terminal', label: allLocalized('Hidden branch'), outcomeText: allLocalized('Hidden outcome') }],
    initialBranchId: 'legacy-terminal',
    terminalBranchIds: ['legacy-terminal'],
    fictionalCase: true,
    initialNodeId: 'scenario-start',
    nodes: [
      {
        id: 'scenario-start',
        text: allLocalized('Synthetic scenario start'),
        choices: [
          {
            id: 'scenario-route-a',
            text: allLocalized('Synthetic route A'),
            feedback: { outcome: allLocalized('Synthetic route A feedback') },
            nextNodeId: 'scenario-terminal-a',
          },
          {
            id: 'scenario-route-b',
            text: allLocalized('Synthetic route B'),
            feedback: {
              rationale: allLocalized('Synthetic route B feedback'),
              correctiveTakeaway: allLocalized('Synthetic route B takeaway'),
            },
            nextNodeId: 'scenario-middle',
          },
        ],
      },
      {
        id: 'scenario-terminal-a',
        text: allLocalized('Synthetic terminal A'),
        choices: [],
        terminal: { state: 'completed', debrief: allLocalized('Synthetic debrief A') },
      },
      {
        id: 'scenario-middle',
        text: allLocalized('Synthetic middle node'),
        choices: [{
          id: 'scenario-route-b-continue',
          text: allLocalized('Synthetic route B continue'),
          feedback: { rationale: allLocalized('Synthetic continuation feedback') },
          nextNodeId: 'scenario-terminal-b',
        }],
      },
      {
        id: 'scenario-terminal-b',
        text: allLocalized('Synthetic terminal B'),
        choices: [],
        terminal: { state: 'not_completed', debrief: allLocalized('Synthetic debrief B') },
      },
    ],
    status: 'published',
  });
  const draftActivity: AcademyActivity = {
    ...activity,
    id: 'activity-draft-hidden',
    status: 'draft',
  };
  const withdrawnActivity: AcademyActivity = {
    ...activity,
    id: 'activity-withdrawn-hidden',
    status: 'withdrawn',
  };
  const activities = [
    activity,
    trueFalseActivity,
    multiSelectActivity,
    orderingActivity,
    matchingActivity,
    scenarioActivity,
    draftActivity,
    withdrawnActivity,
  ];
  const sections: AcademyContentSection[] = [
    publishedSection({
      id: 'section-intro',
      type: 'explanatory_text',
      title: allLocalized('Synthetic introduction'),
      body: allLocalized('Synthetic lesson body'),
      status: 'published',
    }),
    publishedSection({
      id: 'section-list',
      type: 'structured_list',
      body: allLocalized('Synthetic list introduction'),
      items: [allLocalized('Synthetic list item one'), allLocalized('Synthetic list item two')],
      status: 'published',
    }),
    publishedSection({
      id: 'section-objective',
      type: 'learning_objective',
      objectiveId: 'objective-synthetic',
      status: 'published',
    }),
    publishedSection({
      id: 'section-comparison',
      type: 'comparison',
      items: [
        { id: 'comparison-a', label: allLocalized('Left'), body: allLocalized('Left content') },
        { id: 'comparison-b', label: allLocalized('Right'), body: allLocalized('Right content') },
      ],
      status: 'published',
    }),
    publishedSection({
      id: 'section-sequence',
      type: 'action_sequence',
      steps: [{ id: 'step-a', text: allLocalized('Synthetic step') }],
      status: 'published',
    }),
    publishedSection({
      id: 'section-reference',
      type: 'reference_card',
      sourceReferenceIds: ['source-synthetic'],
      body: allLocalized('Synthetic citation note'),
      status: 'published',
    }),
    publishedSection({
      id: 'section-glossary',
      type: 'glossary_term',
      glossaryTermId: 'term-synthetic',
      status: 'published',
    }),
    publishedSection({
      id: 'section-reflection',
      type: 'reflection_prompt',
      prompt: allLocalized('Synthetic reflection prompt'),
      status: 'published',
    }),
    publishedSection({
      id: 'section-image',
      type: 'image',
      assetReference: 'local/synthetic-image',
      altText: allLocalized('Synthetic illustration'),
      caption: allLocalized('Synthetic caption'),
      status: 'published',
    }),
  ];
  const firstLesson: AcademyLesson = withReview({
    id: firstLessonId,
    moduleId,
    title: allLocalized('Lesson B'),
    learningObjectives: [],
    objectiveIds: ['objective-synthetic'],
    sections,
    activityIds: activities
      .filter(({ status }) => status === 'published')
      .map(({ id }) => id),
    glossaryTermIds: ['term-synthetic'],
    estimatedMinutes: 5,
    status: 'published',
  });
  const secondLesson: AcademyLesson = withReview({
    id: secondLessonId,
    moduleId,
    title: allLocalized('Lesson A'),
    learningObjectives: [],
    sections: [],
    activityIds: [],
    status: 'published',
  });
  const module: AcademyModule = withReview({
    id: moduleId,
    title: allLocalized('Synthetic published module'),
    description: allLocalized('Synthetic module description'),
    learningObjectives: [],
    lessonIds: [firstLessonId, secondLessonId],
    status: 'published',
  });
  const draftModule: AcademyModule = {
    id: 'module-hidden-draft',
    title: allLocalized('Hidden draft module'),
    description: allLocalized('Hidden draft description'),
    learningObjectives: [],
    lessonIds: ['lesson-hidden-draft'],
    plannedLessonIds: [],
    status: 'draft',
  };
  const withdrawnModule: AcademyModule = {
    id: 'module-hidden-withdrawn',
    title: allLocalized('Hidden withdrawn module'),
    description: allLocalized('Hidden withdrawn description'),
    learningObjectives: [],
    lessonIds: ['lesson-hidden-withdrawn'],
    plannedLessonIds: [],
    status: 'withdrawn',
  };
  return {
    id: 'synthetic-academy',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    status: 'published',
    contentCategory: 'technical',
    review: {
      version: '1.0',
      publicationEvidence: reviewEvidence(['technical']),
    },
    modules: [module, draftModule, withdrawnModule],
    lessons: [
      secondLesson,
      {
        id: 'lesson-hidden-draft',
        moduleId: draftModule.id,
        title: allLocalized('Hidden draft lesson'),
        learningObjectives: [],
        sections: [],
        activityIds: [],
        status: 'draft',
      },
      firstLesson,
      {
        id: 'lesson-hidden-withdrawn',
        moduleId: withdrawnModule.id,
        title: allLocalized('Hidden withdrawn lesson'),
        learningObjectives: [],
        sections: [],
        activityIds: [],
        status: 'withdrawn',
      },
    ],
    activities,
    objectives: [{
      id: 'objective-synthetic',
      statement: allLocalized('Synthetic objective'),
      cognitiveLevel: 'understand',
      moduleId,
      lessonId: firstLessonId,
      assessmentActivityIds: [activity.id],
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: reviewEvidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
      },
    }],
    sourceReferences: [{
      id: 'source-synthetic',
      title: 'Synthetic source title',
      authorityOrAuthor: 'Synthetic authority',
      publicationDate: '2025-01-15',
      sectionOrPage: 'Section 1',
      evidenceClassification: 'guideline',
      relevantContext: 'Synthetic cited context',
      limitations: 'Synthetic stated limitation',
      url: 'https://example.test/synthetic-reference',
      localArtifact: 'synthetic-reference.pdf',
    }],
    glossaryTerms: [{
      id: 'term-synthetic',
      term: allLocalized('Synthetic glossary term'),
      definition: allLocalized('Synthetic glossary definition'),
      aliases: {
        fr: ['Terme synthétique'],
        en: ['Synthetic alias'],
        ar: ['مصطلح بديل'],
      },
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: reviewEvidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
      },
      visual: {
        id: 'visual-synthetic',
        assetType: 'diagram',
        assetReference: 'bundled://ppe-components',
        altText: allLocalized('Synthetic educational diagram'),
        title: allLocalized('Synthetic visual title'),
        caption: allLocalized('Synthetic visual caption'),
        status: 'published',
        contentCategory: 'educational',
        review: {
          version: '1.0',
          publicationEvidence: reviewEvidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
        },
      },
    }],
  };
}

function renderAcademy(
  initialRoute: keyof RootStackParamList = 'academy',
  routeParams?: Record<string, unknown>,
) {
  return render(
    <ThemeProvider>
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
            initialParams={routeParams as RootStackParamList['academyGlossary']}
          />
          <Stack.Screen name="academyProgress" component={AcademyProgressScreen} />
          <Stack.Screen name="academySearch" component={AcademySearchScreen} />
          <Stack.Screen
            name="academyRevision"
            component={AcademyRevisionScreen}
            initialParams={routeParams as unknown as RootStackParamList['academyRevision']}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>,
  );
}

describe('Academy catalogue, module and lesson reader', () => {
  beforeEach(() => {
    setLocale('fr');
    useAcademyProgressStore.getState().clearSession();
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(createContentPack()),
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('opens a clearly labeled synthetic preview without merging it into the production catalogue', async () => {
    const screen = renderAcademy();
    expect(await screen.findByTestId('academy-preview-open')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-preview-open'));

    expect(await screen.findByTestId('academy-preview-banner')).toBeTruthy();
    expect(await screen.findByTestId('academy-module-preview-module-learning')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-module-preview-module-learning'));

    expect(await screen.findByTestId('academy-module-preview-banner')).toBeTruthy();
    expect(screen.getByTestId('academy-module-objectives')).toBeTruthy();
  });

  it('shows an objective revision card and opens the linked preview lesson', async () => {
    const key = getAcademyProgressContentKey('sanad-academy-preview', 'preview-1');
    useAcademyProgressStore.getState().recordObjectiveAssessment(
      key,
      'preview-objective-identify',
      'incorrect',
      '2026-12-03T10:00:00.000Z',
    );
    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getRevisionRecommendations(
      progress.objectiveProgress,
      '2026-12-03T12:00:00.000Z',
      true,
    ).map((item) => item.objectiveId)).toContain('preview-objective-identify');
    const screen = renderAcademy('academyRevision', { preview: true });

    expect(await screen.findByTestId('academy-revision-preview-objective-identify')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-revision-open-preview-objective-identify'));

    expect(await screen.findByTestId('academy-lesson-preview-banner')).toBeTruthy();
  });

  it.each([
    [
      'fr',
      'Ces rappels sont des invitations provisoires à revoir un objectif, fondées sur une réponse enregistrée ou un intervalle indicatif non validé. Ils ne signifient ni échec ni jugement sur vos capacités ou votre maîtrise ; une réponse enregistrée reste une observation, pas une preuve de maîtrise. La progression reste disponible pendant cette session de l’application, mais n’est pas enregistrée pour une session ultérieure.',
      'Une réponse précédente incorrecte peut rendre utile une nouvelle tentative ; cette invitation ne constitue pas un jugement.',
      'Vous pouvez reprendre cet objectif',
      'ltr',
    ],
    [
      'en',
      'These reminders are provisional invitations to revisit an objective, based on a recorded response or an indicative interval that has not been validated. They are not judgments of failure or ability; a recorded answer is an observation, not proof of mastery. Progress stays available during this app session, but is not saved for a later session.',
      'A previous incorrect response may make another attempt useful; this invitation is not a judgment.',
      'You can revisit this objective',
      'ltr',
    ],
    [
      'ar',
      'هذه التذكيرات دعوات مؤقتة لمراجعة هدف، استناداً إلى إجابة مسجلة أو فاصل إرشادي لم يُتحقق من صلاحيته. ولا تعني الفشل ولا تصدر حكماً على قدرتك أو إتقانك؛ فالإجابة المسجلة ملاحظة وليست دليلاً على الإتقان. يظل التقدم متاحاً خلال جلسة التطبيق الحالية، لكنه لا يُحفظ لجلسة لاحقة.',
      'قد تجعل إجابة سابقة غير صحيحة محاولة أخرى مفيدة؛ وهذه الدعوة ليست حكماً.',
      'يمكنك مراجعة هذا الهدف',
      'rtl',
    ],
  ] as const)('explains provisional revision and session progress in %s', async (
    locale,
    explanation,
    reason,
    invitation,
    direction,
  ) => {
    setLocale(locale);
    const key = getAcademyProgressContentKey('sanad-academy-preview', 'preview-1');
    useAcademyProgressStore.getState().recordObjectiveAssessment(
      key,
      'preview-objective-identify',
      'incorrect',
      '2000-12-03T10:00:00.000Z',
    );

    const screen = renderAcademy('academyRevision', { preview: true });
    const explanationText = await screen.findByTestId('academy-revision-explanation');
    expect(explanationText.props.children).toBe(explanation);
    expect(await screen.findByText(reason)).toBeTruthy();
    expect(screen.getByText(invitation)).toBeTruthy();
    expect(StyleSheet.flatten(explanationText.props.style).writingDirection).toBe(direction);
    screen.unmount();
  });

  it('records activity coverage and one correct response without XP or mastery claims', async () => {
    const screen = renderAcademy();
    fireEvent.press(await screen.findByTestId('academy-preview-open'));
    fireEvent.press(await screen.findByTestId('academy-module-preview-module-learning'));
    fireEvent.press(await screen.findByTestId('academy-lesson-preview-lesson-identify'));

    expect(await screen.findByTestId('academy-lesson-preview-banner')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-true-preview-activity-identify'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-preview-activity-identify'));

    expect(await screen.findByTestId('academy-activity-feedback-preview-activity-identify')).toBeTruthy();
    expect(screen.queryByTestId('academy-xp-awarded')).toBeNull();
    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      'sanad-academy-preview@preview-1',
    );
    expect(progress.completedLessonIds).toEqual(['preview-lesson-identify']);
    expect(progress.completedActivityIds).toEqual(['preview-activity-identify']);
    expect(progress.activityOutcomes['preview-activity-identify']).toBe('correct');
    expect(progress.objectiveProgress['preview-objective-identify'].state).toBe('correct_response_observed');
    expect(progress.objectiveProgress['preview-objective-identify'].revisionDueAt).not.toBeNull();
    expect(progress).not.toHaveProperty('xpTotal');
    expect(progress).not.toHaveProperty('milestones');
  });

  it('completes constructed recall as ungraded participation without retaining its response', async () => {
    const originalPack = createContentPack();
    const lessonId = 'lesson-b';
    const constructedRecall: AcademyActivity = withReview({
      id: 'activity-constructed-recall',
      type: 'constructed_recall',
      prompt: allLocalized('Reconstruct the sequence.'),
      feedback: allLocalized('Compare your response with the model.'),
      modelAnswer: allLocalized('Recall, check, and correct.'),
      status: 'published',
    });
    const gradedActivityId = 'activity-hidden-answer';
    const lessonActivityIds = [gradedActivityId, constructedRecall.id];
    const pack: AcademyContentPack = {
      ...originalPack,
      activities: [
        ...originalPack.activities.map((activity) => activity.id === gradedActivityId
          ? { ...activity, objectiveIds: ['objective-synthetic'] }
          : activity),
        constructedRecall,
      ],
      lessons: originalPack.lessons.map((lesson) => lesson.id === lessonId
        ? { ...lesson, activityIds: lessonActivityIds }
        : lesson),
      objectives: originalPack.objectives?.map((objective) => objective.id === 'objective-synthetic'
        ? { ...objective, assessmentActivityIds: [gradedActivityId] }
        : objective),
    };
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValueOnce(
      loadPublishedAcademyContent(pack),
    );
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId,
    });
    await screen.findByTestId(`academy-activity-${gradedActivityId}`);
    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-visible'));
    fireEvent.press(screen.getByTestId(`academy-activity-submit-${gradedActivityId}`));
    const input = await screen.findByTestId(
      'academy-constructed-recall-input-activity-constructed-recall',
    );
    const learnerText = 'Private answer that must never enter progress.';
    fireEvent.changeText(input, learnerText);
    fireEvent.press(screen.getByTestId('academy-constructed-recall-reveal-activity-constructed-recall'));

    await waitFor(() => {
      const progress = getAcademyProgressSnapshot(
        useAcademyProgressStore.getState().byContentVersion,
        'synthetic-academy@1.0',
      );
      expect(progress.completedLessonIds).not.toContain(lessonId);
      expect(progress.completedActivityIds).toEqual([]);
      expect(progress.participatedUngradedActivityIds).toEqual([constructedRecall.id]);
      expect(progress.activityOutcomes[gradedActivityId]).toBe('incorrect');
      expect(progress.activityOutcomes[constructedRecall.id]).toBe('ungraded');
      expect(progress.objectiveProgress['objective-synthetic']).toMatchObject({
        state: 'in_progress',
        correctCount: 0,
        incorrectCount: 1,
        lastOutcome: 'incorrect',
      });
      expect(JSON.stringify(progress)).not.toContain(learnerText);
    });
  });

  it('records an incorrect answer and a later correct retry as separate observations', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'preview-module-learning',
      lessonId: 'preview-lesson-identify',
      preview: true,
    });
    await screen.findByTestId('academy-true-preview-activity-identify');
    fireEvent.press(screen.getByTestId('academy-false-preview-activity-identify'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-preview-activity-identify'));
    expect(await screen.findByText('Cette réponse ne correspond pas à la réponse attendue.')).toBeTruthy();

    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      'sanad-academy-preview@preview-1',
    );
    expect(progress.activityOutcomes['preview-activity-identify']).toBe('incorrect');
    expect(progress.objectiveProgress['preview-objective-identify']).toMatchObject({
      state: 'in_progress',
      correctCount: 0,
      incorrectCount: 1,
      lastOutcome: 'incorrect',
    });

    fireEvent.press(screen.getByTestId('academy-activity-retry-preview-activity-identify'));
    fireEvent.press(screen.getByTestId('academy-true-preview-activity-identify'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-preview-activity-identify'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      'sanad-academy-preview@preview-1',
    );
    expect(progress.activityOutcomes['preview-activity-identify']).toBe('correct');
    expect(progress.objectiveProgress['preview-objective-identify']).toMatchObject({
      state: 'correct_response_observed',
      attemptCount: 2,
      correctCount: 1,
      incorrectCount: 1,
      lastOutcome: 'correct',
    });
  });

  it('shows only published module metadata and opens the module lesson list', async () => {
    const screen = renderAcademy();
    expect(await screen.findByText('Synthetic published module')).toBeTruthy();
    expect(screen.queryByText('Hidden draft module')).toBeNull();
    expect(screen.queryByText('Hidden withdrawn module')).toBeNull();
    expect(screen.getByLabelText('Ouvrir le module: Synthetic published module; Publié')).toBeTruthy();

    fireEvent.press(screen.getByTestId('academy-module-module-synthetic-published'));
    expect(await screen.findByText('Synthetic module description')).toBeTruthy();
    expect(screen.getByText('Lesson B')).toBeTruthy();
    expect(screen.getByText('Lesson A')).toBeTruthy();
    expect(screen.queryByText('Hidden draft lesson')).toBeNull();
    expect(screen.queryByText('Hidden withdrawn lesson')).toBeNull();
    expect(screen.getByText('5 min')).toBeTruthy();

    const lessonButtons = screen.getByTestId('academy-module-screen')
      .findAll((node) => typeof node.props.testID === 'string' &&
        node.props.testID.startsWith('academy-lesson-'))
      .map((node) => node.props.testID)
      .filter((testID, index, all) => all.indexOf(testID) === index);
    expect(lessonButtons).toEqual(['academy-lesson-lesson-b', 'academy-lesson-lesson-a']);
  });

  it('shows the next-step suggestion without locking or hiding other lesson activities', async () => {
    const screen = renderAcademy();
    expect(await screen.findByText('Synthetic published module')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-module-module-synthetic-published'));
    expect(await screen.findByText('Synthetic module description')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-lesson-lesson-b'));

    expect(await screen.findByTestId('academy-next-step-suggestion')).toBeTruthy();
    expect(screen.getByText('Suggestion facultative de prochaine étape')).toBeTruthy();
    expect(screen.getByText('Cette activité suit l’ordre pédagogique rédigé. Vous pouvez poursuivre la leçon autrement.')).toBeTruthy();
    expect(screen.getByTestId('academy-activity-activity-hidden-answer')).toBeTruthy();
    expect(screen.getByTestId('academy-activity-activity-true-false')).toBeTruthy();
  });

  it('localizes the next-step suggestion with Arabic right-to-left layout', async () => {
    setLocale('ar');
    const screen = renderAcademy();
    expect(await screen.findByTestId('academy-module-module-synthetic-published')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-module-module-synthetic-published'));
    expect(await screen.findByTestId('academy-module-screen')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-lesson-lesson-b'));

    const title = await screen.findByText('اقتراح اختياري للخطوة التالية');
    expect(StyleSheet.flatten(title.props.style).writingDirection).toBe('rtl');
    expect(screen.getByText('يتبع هذا النشاط الترتيب التعليمي المُعدّ. ويمكنك متابعة الدرس بطريقة أخرى.')).toBeTruthy();
    expect(screen.getByTestId('academy-activity-activity-hidden-answer')).toBeTruthy();
  });

  it('continues at the next incomplete published lesson and shows no gamified progress', async () => {
    const key = getAcademyProgressContentKey('synthetic-academy', '1.0');
    useAcademyProgressStore.getState().markActivityCompleted(key, 'activity-hidden-answer', 'correct');
    // Directly set completedLessonIds to simulate a completed lesson
    // (bypassing canonical pack resolution, which is tested in learner-progress.test.ts)
    useAcademyProgressStore.setState((state) => ({
      byContentVersion: {
        ...state.byContentVersion,
        [key]: {
          ...(state.byContentVersion[key] ?? {}),
          completedLessonIds: ['lesson-b'],
          completedActivityIds: ['activity-hidden-answer'],
          attemptedActivityIds: ['activity-hidden-answer'],
          activityOutcomes: { 'activity-hidden-answer': 'correct' },
        },
      },
    }));
    const screen = renderAcademy();

    expect(await screen.findByTestId('academy-dashboard-continue')).toBeTruthy();
    expect(screen.queryByText('XP')).toBeNull();
    expect(screen.queryByTestId('academy-dashboard-milestones')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-dashboard-continue'));
    expect(await screen.findByTestId('academy-lesson-reader')).toBeTruthy();
    expect(screen.getByText('Lesson A')).toBeTruthy();
  });

  it('opens the session-only progress overview publicly and lists published content only', async () => {
    const landing = renderAcademy();
    expect(await landing.findByText('Synthetic published module')).toBeTruthy();
    fireEvent.press(landing.getByTestId('academy-open-progress'));

    expect(await landing.findByTestId('academy-progress-screen')).toBeTruthy();
    expect(landing.getByTestId('academy-progress-privacy-notice').props.accessibilityRole).toBe('summary');
    expect(landing.getByText(/Cette progression reste disponible/)).toBeTruthy();
    expect(landing.getByTestId('academy-progress-module-module-synthetic-published')).toBeTruthy();
    expect(landing.queryByText('Hidden draft module')).toBeNull();
    expect(landing.queryByText('Hidden withdrawn module')).toBeNull();
    expect(landing.getByTestId('academy-progress-reset')).toBeTruthy();
  });

  it('retains progress when navigating away from and back to the progress screen', async () => {
    const key = getAcademyProgressContentKey('synthetic-academy', '1.0');
    useAcademyProgressStore.getState().markLessonOpened(key, 'lesson-b');
    const screen = renderAcademy('academyProgress');

    expect(await screen.findByText('En cours')).toBeTruthy();
    fireEvent.press(screen.getByLabelText('Synthetic published module'));
    expect(await screen.findByTestId('academy-module-screen')).toBeTruthy();
    fireEvent.press(screen.getByLabelText('Retour'));

    expect(await screen.findByTestId('academy-progress-screen')).toBeTruthy();
    expect(screen.getByText('En cours')).toBeTruthy();
    expect(useAcademyProgressStore.getState().byContentVersion[key].openedLessonIds)
      .toContain('lesson-b');
  });

  it.each([
    [
      'fr',
      'Cette progression reste disponible pendant la session actuelle de l’application, y compris lorsque vous changez d’écran. Elle est conservée uniquement en mémoire, n’est pas enregistrée pour une session ultérieure et sera effacée si vous la réinitialisez. Elle n’est liée à aucun compte, rôle ou donnée de recherche.',
      'Tous les indicateurs d’apprentissage temporaires et rappels de révision de cette session de l’application seront effacés.',
      'ltr',
    ],
    [
      'en',
      'This progress stays available during the current app session, including when you move between screens. It is held only in memory, is not saved for a later session, and will be erased if you reset it. It is not tied to an account, role, or research data.',
      'All temporary learning indicators and revision reminders from this app session will be erased.',
      'ltr',
    ],
    [
      'ar',
      'يظل هذا التقدم متاحاً خلال جلسة التطبيق الحالية، بما في ذلك عند التنقل بين الشاشات. يُحفظ في الذاكرة فقط، ولا يُحفظ لجلسة لاحقة، ويُمسح عند إعادة تعيينه. وهو غير مرتبط بحساب أو دور أو بيانات بحثية.',
      'سيتم مسح جميع مؤشرات التعلم المؤقتة وتذكيرات المراجعة لهذه الجلسة في التطبيق.',
      'rtl',
    ],
  ] as const)('explains session retention and reset in %s', async (
    locale,
    sessionExplanation,
    resetExplanation,
    direction,
  ) => {
    setLocale(locale);
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    const screen = renderAcademy('academyProgress');
    const notice = await screen.findByTestId('academy-progress-session-explanation');

    expect(notice.props.children).toBe(sessionExplanation);
    expect(StyleSheet.flatten(notice.props.style).writingDirection).toBe(direction);
    fireEvent.press(screen.getByTestId('academy-progress-reset'));
    expect(alert.mock.calls[0]?.[1]).toBe(resetExplanation);

    alert.mockRestore();
    screen.unmount();
  });

  it.each([
    ['fr', 'Interaction terminée · réponse correcte observée', 'Tentative enregistrée · à revoir (réponse incorrecte observée)', 'Participation explorée · sans notation', 'ltr'],
    ['en', 'Interaction completed · correct response observed', 'Attempt recorded · needs review (incorrect response observed)', 'Participation explored · not graded', 'ltr'],
    ['ar', 'اكتمل التفاعل · لوحظت إجابة صحيحة', 'محاولة مسجلة · تحتاج إلى مراجعة (لوحظت إجابة غير صحيحة)', 'مشاركة مُستكشفة · غير مقيّمة بدرجة', 'rtl'],
  ] as const)('localizes outcome-specific progress in %s', async (
    locale,
    correctLabel,
    incorrectLabel,
    ungradedLabel,
    direction,
  ) => {
    setLocale(locale);
    const key = getAcademyProgressContentKey('synthetic-academy', '1.0');
    const progressStore = useAcademyProgressStore.getState();
    progressStore.markActivityCompleted(key, 'activity-hidden-answer', 'correct');
    progressStore.markActivityCompleted(key, 'activity-true-false', 'incorrect');
    progressStore.markActivityCompleted(key, 'activity-multi-select', 'ungraded');

    const screen = renderAcademy('academyProgress');
    const correctStatus = await screen.findByTestId('academy-progress-activity-activity-hidden-answer');
    const incorrectStatus = screen.getByTestId('academy-progress-activity-activity-true-false');
    const ungradedStatus = screen.getByTestId('academy-progress-activity-activity-multi-select');
    expect(correctStatus.props.children).toContain(correctLabel);
    expect(incorrectStatus.props.children).toContain(incorrectLabel);
    expect(ungradedStatus.props.children).toContain(ungradedLabel);
    if (direction === 'rtl') {
      expect(StyleSheet.flatten(correctStatus.props.style).writingDirection).toBe('rtl');
    }
    screen.unmount();
  });

  it('requires confirmation before clearing session progress', async () => {
    const key = getAcademyProgressContentKey('synthetic-academy', '1.0');
    useAcademyProgressStore.getState().markLessonOpened(key, 'lesson-b');
    useAcademyProgressStore.getState().recordObjectiveAssessment(
      key,
      'objective-synthetic',
      'incorrect',
      '2000-12-03T10:00:00.000Z',
    );
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    const screen = renderAcademy('academyProgress');
    await screen.findByTestId('academy-progress-screen');
    fireEvent.press(screen.getByTestId('academy-progress-reset'));

    expect(alert).toHaveBeenCalled();
    const buttons = alert.mock.calls[0]?.[2];
    buttons?.find((button) => button.style === 'destructive')?.onPress?.();
    expect(useAcademyProgressStore.getState().byContentVersion).toEqual({});
    expect(getRevisionRecommendations(
      useAcademyProgressStore.getState().byContentVersion[key]?.objectiveProgress ?? {},
      new Date().toISOString(),
    )).toEqual([]);
    alert.mockRestore();
  });

  it('offers in-lesson glossary access without mission completion', async () => {
    const screen = renderAcademy();
    await screen.findByTestId('academy-open-glossary');
    fireEvent.press(screen.getByTestId('academy-open-glossary'));
    expect(await screen.findByTestId('academy-glossary-screen')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-glossary-term-term-synthetic'));
    expect(await screen.findByTestId('academy-glossary-detail')).toBeTruthy();
    expect(screen.getByText('Synthetic glossary definition')).toBeTruthy();
    expect(screen.getByTestId('academy-glossary-detail-visual-term-synthetic-ppe-components'))
      .toBeTruthy();
    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      getAcademyProgressContentKey('synthetic-academy', '1.0'),
    );
    expect(progress.completedActivityIds).toEqual([]);
    expect(progress).not.toHaveProperty('exploredGlossaryTermIds');
  });

  it('searches published content locally, clears the query, and opens glossary results by stable ID', async () => {
    setLocale('en');
    const screen = renderAcademy();
    await screen.findByTestId('academy-open-search');
    fireEvent.press(screen.getByTestId('academy-open-search'));
    expect(await screen.findByTestId('academy-search-prompt')).toBeTruthy();
    expect(screen.getByTestId('academy-search-results').props.keyboardDismissMode).toBe('on-drag');
    expect(screen.getByTestId('academy-search-results').props.keyboardShouldPersistTaps).toBe('handled');

    fireEvent.changeText(screen.getByTestId('academy-search-input'), 'not a published term');
    expect(await screen.findByTestId('academy-search-empty')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-search-clear'));
    expect(await screen.findByTestId('academy-search-prompt')).toBeTruthy();

    fireEvent.changeText(screen.getByTestId('academy-search-input'), '   ');
    expect(await screen.findByTestId('academy-search-prompt')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-search-clear'));
    expect(await screen.findByTestId('academy-search-prompt')).toBeTruthy();

    fireEvent.changeText(screen.getByTestId('academy-search-input'), 'Synthetic alias');
    const result = await screen.findByTestId('academy-search-result-glossary:term-synthetic');
    expect(result.props.accessibilityLabel).toBe('Glossary: Synthetic glossary term');
    expect(screen.queryByText('Hidden draft term')).toBeNull();
    const progressKey = getAcademyProgressContentKey('synthetic-academy', '1.0');
    const progressBeforeSearch = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    fireEvent.press(result);

    expect(await screen.findByTestId('academy-glossary-detail')).toBeTruthy();
    expect(screen.getByText('Synthetic glossary definition')).toBeTruthy();
    const progressAfterSearch = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    expect(progressAfterSearch.completedLessonIds).toEqual(progressBeforeSearch.completedLessonIds);
    expect(progressAfterSearch.completedActivityIds).toEqual(progressBeforeSearch.completedActivityIds);
  });

  it('distinguishes an empty published pack from a search with no matches', async () => {
    const pack = createContentPack();
    pack.modules.forEach((module) => { module.status = 'draft'; });
    pack.lessons.forEach((lesson) => {
      lesson.status = 'draft';
      lesson.sections.forEach((section) => { section.status = 'draft'; });
    });
    pack.activities.forEach((activity) => { activity.status = 'draft'; });
    pack.objectives?.forEach((objective) => { objective.status = 'draft'; });
    pack.glossaryTerms?.forEach((term) => {
      term.status = 'draft';
      if (term.visual) term.visual.status = 'draft';
    });
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack),
    );
    const screen = renderAcademy('academySearch');

    expect(await screen.findByTestId('academy-search-no-published-content')).toBeTruthy();
    expect(screen.queryByTestId('academy-search-prompt')).toBeNull();
  });

  it('records module and lesson views and submitted activity coverage without correctness scoring', async () => {
    const screen = renderAcademy('academyModule', { moduleId: 'module-synthetic-published' });
    await screen.findByText('Synthetic module description');
    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      getAcademyProgressContentKey('synthetic-academy', '1.0'),
    );
    expect(progress.viewedModuleIds).toContain('module-synthetic-published');

    fireEvent.press(screen.getByTestId('academy-lesson-lesson-b'));
    await screen.findByTestId('academy-activity-activity-hidden-answer');
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      getAcademyProgressContentKey('synthetic-academy', '1.0'),
    );
    expect(progress.openedLessonIds).toContain('lesson-b');
    expect(progress.completedActivityIds).not.toContain('activity-hidden-answer');

    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-visible'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    await screen.findByTestId('academy-activity-feedback-activity-hidden-answer');
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      getAcademyProgressContentKey('synthetic-academy', '1.0'),
    );
    expect(progress.attemptedActivityIds).toContain('activity-hidden-answer');
    expect(progress.completedActivityIds).not.toContain('activity-hidden-answer');
    expect(progress).not.toHaveProperty('correctAnswers');

    fireEvent.press(screen.getByTestId('academy-activity-retry-activity-hidden-answer'));
    fireEvent.press(await screen.findByTestId('academy-option-activity-hidden-answer-synthetic-option-secret'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    await waitFor(() => {
      const updated = getAcademyProgressSnapshot(
        useAcademyProgressStore.getState().byContentVersion,
        getAcademyProgressContentKey('synthetic-academy', '1.0'),
      );
      expect(updated.completedActivityIds).toContain('activity-hidden-answer');
    });
  });

  it('opens the independent glossary from Academy and searches terms and aliases locally', async () => {
    setLocale('en');
    const pack = createContentPack();
    pack.glossaryTerms?.push({
      id: 'term-hidden-draft',
      term: allLocalized('Hidden draft term'),
      definition: allLocalized('Hidden draft definition'),
      status: 'draft',
    });
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack),
    );
    const screen = renderAcademy();
    await screen.findByTestId('academy-open-glossary');
    fireEvent.press(screen.getByTestId('academy-open-glossary'));
    expect(await screen.findByTestId('academy-glossary-term-term-synthetic')).toBeTruthy();
    expect(screen.getByTestId('academy-glossary-results').props.keyboardDismissMode).toBe('on-drag');
    expect(screen.getByTestId('academy-glossary-results').props.keyboardShouldPersistTaps).toBe('handled');
    expect(screen.queryByText('Hidden draft term')).toBeNull();

    fireEvent.changeText(screen.getByTestId('academy-glossary-search'), 'synthetic ALIAS');
    expect(screen.getByTestId('academy-glossary-term-term-synthetic')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-glossary-term-term-synthetic'));
    expect(await screen.findByText('Synthetic glossary definition')).toBeTruthy();
    expect(screen.getByText(/Synthetic alias/)).toBeTruthy();
  });

  it('normalizes accents, clears the query and renders Arabic glossary text RTL', async () => {
    setLocale('fr');
    const pack = createContentPack();
    const term = pack.glossaryTerms?.[0];
    if (!term) throw new Error('fixture setup failed');
    term.term.fr = 'Éducation synthétique';
    term.aliases = { ...term.aliases, fr: ['Ecole synthétique'] };
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack),
    );
    const screen = renderAcademy();
    await screen.findByTestId('academy-open-glossary');
    fireEvent.press(screen.getByTestId('academy-open-glossary'));
    fireEvent.changeText(screen.getByTestId('academy-glossary-search'), 'education');
    expect(screen.getByTestId('academy-glossary-term-term-synthetic')).toBeTruthy();
    fireEvent.changeText(screen.getByTestId('academy-glossary-search'), 'no such term');
    expect(screen.getByText('Aucun terme ne correspond à cette recherche.')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-glossary-clear-search'));
    expect(screen.getByTestId('academy-glossary-term-term-synthetic')).toBeTruthy();

    screen.unmount();
    setLocale('ar');
    const arabic = renderAcademy('academyGlossary');
    const arabicTerm = await arabic.findByText('عربي Synthetic glossary term');
    expect(StyleSheet.flatten(arabicTerm.props.style).writingDirection).toBe('rtl');
  });

  it('opens a glossary entry from a lesson by stable ID and fails gracefully for missing references', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-glossary-term-synthetic');
    fireEvent.press(screen.getByTestId('academy-glossary-term-synthetic'));
    expect(await screen.findByTestId('academy-context-glossary-modal')).toBeTruthy();
    expect(screen.getByText('Synthetic glossary definition')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-context-glossary-close'));
    expect(screen.queryByTestId('academy-context-glossary-modal')).toBeNull();

    screen.unmount();
    const missing = renderAcademy('academyGlossary', { termId: 'missing-term' });
    expect(missing.getAllByText('Ce terme publié est indisponible dans la langue sélectionnée.'))
      .toHaveLength(2);
  });

  it('opens and dismisses a published contextual glossary definition without changing progress', async () => {
    setLocale('en');
    const pack = createContentPack();
    const lesson = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    const termButton = await lesson.findByTestId('academy-glossary-term-synthetic');
    const progressKey = getAcademyProgressContentKey(pack.id, pack.version);
    const before = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    fireEvent.press(termButton);
    expect(await lesson.findByTestId('academy-context-glossary-modal')).toBeTruthy();
    expect(lesson.getByTestId('academy-context-glossary-title')).toBeTruthy();
    expect(lesson.getByText('Synthetic glossary definition')).toBeTruthy();
    expect(lesson.getByTestId('academy-context-glossary-visual-ppe-components')).toBeTruthy();
    fireEvent.press(lesson.getByTestId('academy-context-glossary-close'));
    expect(lesson.queryByTestId('academy-context-glossary-modal')).toBeNull();
    const after = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    expect(after.completedLessonIds).toEqual(before.completedLessonIds);
    expect(after.completedActivityIds).toEqual(before.completedActivityIds);
  });

  it('handles missing localized terms and missing lesson glossary references without crashing', async () => {
    setLocale('en');
    const incompleteLocale = loadPublishedAcademyContent(createContentPack());
    const localizedTerm = incompleteLocale.pack.glossaryTerms?.[0];
    if (!localizedTerm) throw new Error('fixture setup failed');
    delete localizedTerm.definition.en;
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(incompleteLocale);
    const glossary = renderAcademy('academyGlossary');
    expect(await glossary.findByText('No published glossary terms are available yet.')).toBeTruthy();

    glossary.unmount();
    const missingReference = loadPublishedAcademyContent(createContentPack());
    missingReference.pack.glossaryTerms = [];
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(missingReference);
    const lesson = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    expect(await lesson.findByText('This content is unavailable in the selected language.')).toBeTruthy();
  });

  it('shows a localized empty state without exposing draft catalogue records', async () => {
    const loaderResult = loadPublishedAcademyContent(createContentPack());
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue({
      ...loaderResult,
      pack: { ...loaderResult.pack, modules: [] },
      modules: [],
    });
    const screen = renderAcademy();
    expect(await screen.findByTestId('academy-empty-state')).toBeTruthy();
    expect(screen.getByText('Les contenus de l’Académie sont en préparation')).toBeTruthy();
    expect(screen.queryByText('Hidden draft module')).toBeNull();
  });

  it('blocks supplementary lessons while parent module is draft (P6-OQ-021) and makes them discoverable only when parent module is published without exposing sibling draft modules', async () => {
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockRestore();
    const blockedScreen = renderAcademy();
    expect(await blockedScreen.findByTestId('academy-empty-state')).toBeTruthy();
    expect(blockedScreen.queryByTestId('academy-supplementary-lesson-lesson-active-retrieval')).toBeNull();
    blockedScreen.unmount();

    const blockedReader = renderAcademy('academyLesson', {
      moduleId: 'module-understand-aes',
      lessonId: 'lesson-active-retrieval',
    });
    expect(await blockedReader.findByTestId('academy-lesson-not-found-back')).toBeTruthy();
    blockedReader.unmount();

    const publishedParentId = 'module-supplementary-published';
    const publishedParentPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      supportedLocales: ['fr', 'en', 'ar'],
      modules: [
        ...BUNDLED_ACADEMY_CONTENT.modules,
        {
          id: publishedParentId,
          title: { fr: 'Méthode d’apprentissage', en: 'Learning method', ar: 'منهجية التعلم' },
          description: { fr: 'Description', en: 'Description', ar: 'وصف' },
          learningObjectives: [],
          objectiveIds: ['objective-active-retrieval'],
          lessonIds: [],
          plannedLessonIds: [],
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: '1.0.0',
            publicationEvidence: [
              { category: 'technical', reviewerReference: 'SCR-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
              { category: 'editorial', reviewerReference: 'SCR-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
              { category: 'bilingual_linguistic', reviewerReference: 'SCR-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
              { category: 'nursing_educational', reviewerReference: 'SCR-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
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
    const parentSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation((opts) =>
      loadPublishedAcademyContent(publishedParentPack, opts));
    try {
      const screen = renderAcademy();
      expect(await screen.findByTestId('academy-supplementary-lesson-lesson-active-retrieval')).toBeTruthy();
      expect(screen.queryByText('Comprendre les AES')).toBeNull();
      expect(screen.queryByText('Qu’est-ce qu’une AES ?')).toBeNull();
      expect(screen.queryByText('Structure éducative en cours de préparation.')).toBeNull();
      expect(screen.queryByTestId('academy-module-module-understand-aes')).toBeNull();

      fireEvent.press(screen.getByTestId('academy-supplementary-lesson-lesson-active-retrieval'));
      expect(await screen.findByTestId('academy-lesson-reader')).toBeTruthy();
      expect(screen.getByText('Se rappeler avant de relire')).toBeTruthy();

      screen.unmount();
      const progress = renderAcademy('academyProgress');
      expect(await progress.findByTestId('academy-progress-supplementary')).toBeTruthy();
      expect(progress.getByTestId('academy-progress-supplementary-lesson-lesson-active-retrieval')).toBeTruthy();
      progress.unmount();
    } finally {
      parentSpy.mockRestore();
    }
  });

  it('uses the selected Arabic content and RTL text alignment without French fallback', async () => {
    setLocale('ar');
    const screen = renderAcademy();
    const title = await screen.findByText('عربي Synthetic published module');
    expect(StyleSheet.flatten(title.props.style).textAlign).toBe('right');
    expect(StyleSheet.flatten(title.props.style).writingDirection).toBe('rtl');
  });

  it('uses Arabic lesson section text and RTL alignment in the reader', async () => {
    setLocale('ar');
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    const body = await screen.findByText('عربي Synthetic lesson body');
    expect(StyleSheet.flatten(body.props.style).textAlign).toBe('right');
    expect(StyleSheet.flatten(body.props.style).writingDirection).toBe('rtl');
  });

  it('renders published static sections in content order without rendering activity answers', async () => {
    setLocale('en');
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    expect(await screen.findByText('Synthetic lesson body')).toBeTruthy();
    expect(screen.getByText('Synthetic list item one')).toBeTruthy();
    expect(screen.getByText('Synthetic list item two')).toBeTruthy();
    expect(screen.getByText('Synthetic objective')).toBeTruthy();
    expect(screen.getByText('Synthetic citation note')).toBeTruthy();
    expect(screen.getByText('Synthetic source title')).toBeTruthy();
    expect(screen.getByText('Guideline')).toBeTruthy();
    expect(screen.getByText(/Synthetic cited context/)).toBeTruthy();
    expect(screen.getByText(/Synthetic stated limitation/)).toBeTruthy();
    expect(screen.getByText(/synthetic-reference.pdf/)).toBeTruthy();
    expect(screen.getByText(/does not constitute clinical approval/)).toBeTruthy();
    expect(screen.getByText(/requires an Internet connection/)).toBeTruthy();
    expect(screen.getByText('Synthetic glossary term')).toBeTruthy();
    expect(screen.getByText('Read definition')).toBeTruthy();
    expect(screen.getByText('Synthetic reflection prompt')).toBeTruthy();
    expect(screen.getByText('This local image is not available in this version.')).toBeTruthy();
    expect(screen.getByTestId('academy-image-unavailable-section-image').props.accessibilityLabel)
      .toContain('Synthetic illustration');
    expect(screen.getByText('Synthetic activity prompt')).toBeTruthy();
    expect(screen.getByText('Synthetic scenario prompt')).toBeTruthy();
    expect(screen.getByText('Synthetic scenario start')).toBeTruthy();
    expect(screen.queryByText('answer-secret')).toBeNull();

    const sections = screen.getByTestId('academy-lesson-scroll')
      .findAll((node) => typeof node.props.testID === 'string' &&
        node.props.testID.startsWith('academy-section-'))
      .map((node) => node.props.testID)
      .filter((testID, index, all) => all.indexOf(testID) === index);
    expect(sections).toEqual([
      'academy-section-section-intro',
      'academy-section-section-list',
      'academy-section-section-objective',
      'academy-section-section-comparison',
      'academy-section-section-sequence',
      'academy-section-section-reference',
      'academy-section-section-glossary',
      'academy-section-section-reflection',
      'academy-section-section-image',
    ]);
  });

  it('opens only an explicitly selected HTTPS source and reports link failures', async () => {
    setLocale('en');
    const openUrl = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-reference-open-source-synthetic');
    expect(openUrl).not.toHaveBeenCalled();
    fireEvent.press(screen.getByTestId('academy-reference-open-source-synthetic'));
    await waitFor(() => expect(openUrl).toHaveBeenCalledWith('https://example.test/synthetic-reference'));

    openUrl.mockRejectedValueOnce(new Error('Synthetic link failure'));
    fireEvent.press(screen.getByTestId('academy-reference-open-source-synthetic'));
    expect(await screen.findByText('Unable to open this external resource.')).toBeTruthy();
  });

  it('keeps reference cards usable when optional source records are unavailable', async () => {
    const loaded = loadPublishedAcademyContent(createContentPack());
    loaded.pack.sourceReferences = [];
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(loaded);
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    expect(await screen.findByText('Synthetic citation note')).toBeTruthy();
    expect(screen.queryByTestId('academy-reference-source-synthetic')).toBeNull();
  });

  it('renders the five established activity types and the scenario entry in lesson order', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    const activityIds = [
      'activity-hidden-answer',
      'activity-true-false',
      'activity-multi-select',
      'activity-ordering',
      'activity-matching',
    ];
    await screen.findByTestId('academy-activity-activity-hidden-answer');
    const renderedActivities = screen.getByTestId('academy-lesson-scroll')
      .findAll((node) => typeof node.props.testID === 'string' &&
        activityIds.some((id) => node.props.testID === `academy-activity-${id}`))
      .map((node) => node.props.testID)
      .filter((testID, index, all) => all.indexOf(testID) === index);
    expect(renderedActivities).toEqual(activityIds.map((id) => `academy-activity-${id}`));
    expect(screen.getByText('Synthetic scenario start')).toBeTruthy();
    expect(screen.queryByTestId('academy-activity-activity-draft-hidden')).toBeNull();
    expect(screen.queryByTestId('academy-activity-activity-withdrawn-hidden')).toBeNull();
    expect(screen.queryByText('Synthetic terminal A')).toBeNull();
    expect(screen.queryByText('Synthetic debrief A')).toBeNull();
    expect(screen.queryByText('Synthetic middle node')).toBeNull();
  });

  it('renders an explicit lesson sequence that interleaves sections and activities', async () => {
    const pack = createContentPack();
    const lesson = pack.lessons.find((item) => item.id === 'lesson-b');
    if (!lesson) throw new Error('Synthetic lesson fixture is unavailable.');
    lesson.learningSequence = [
      { type: 'section', id: 'section-reflection' },
      { type: 'activity', id: 'activity-hidden-answer' },
      ...lesson.sections
        .filter(({ id }) => id !== 'section-reflection')
        .map(({ id }) => ({ type: 'section' as const, id })),
      ...lesson.activityIds
        .filter((id) => id !== 'activity-hidden-answer')
        .map((id) => ({ type: 'activity' as const, id })),
    ];
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack),
    );

    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-activity-activity-hidden-answer');
    const sequenceMarkers = screen.getByTestId('academy-lesson-scroll')
      .findAll((node) => [
        'academy-section-section-reflection',
        'academy-activity-activity-hidden-answer',
        'academy-section-section-intro',
      ].includes(String(node.props.testID)))
      .map((node) => node.props.testID)
      .filter((testID, index, all) => all.indexOf(testID) === index);
    expect(sequenceMarkers).toEqual([
      'academy-section-section-reflection',
      'academy-activity-activity-hidden-answer',
      'academy-section-section-intro',
    ]);
  });

  it('reveals authored corrective answers only after an incorrect attempt across all six renderers', async () => {
    setLocale('en');
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });

    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-visible'));
    expect(screen.queryByTestId('academy-answer-review-activity-hidden-answer')).toBeNull();
    expect(screen.queryByTestId('academy-activity-feedback-activity-hidden-answer-rationale')).toBeNull();
    expect(screen.queryByText('Synthetic selected-option explanation')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByTestId('academy-answer-review-activity-hidden-answer')).toBeTruthy();
    expect(screen.getByTestId('academy-answer-review-activity-hidden-answer-line-0').props.children)
      .toBe('Synthetic option B');
    expect(screen.getByTestId('academy-activity-feedback-activity-hidden-answer-rationale').props.children)
      .toBe('Synthetic rationale');
    expect(screen.getByTestId('academy-activity-feedback-activity-hidden-answer-correctiveTakeaway').props.children)
      .toBe('Synthetic corrective takeaway');
    expect(screen.getByText('Synthetic selected-option explanation')).toBeTruthy();

    fireEvent.press(screen.getByTestId('academy-true-activity-true-false'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-true-false'));
    expect(await screen.findByTestId('academy-answer-review-activity-true-false')).toBeTruthy();
    expect(screen.getByTestId('academy-answer-review-activity-true-false-line-0').props.children)
      .toBe('Synthetic false');

    fireEvent.press(screen.getByTestId('academy-multi-option-activity-multi-select-multi-a'));
    fireEvent.press(screen.getByTestId('academy-multi-option-activity-multi-select-multi-b'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-multi-select'));
    expect(await screen.findByTestId('academy-answer-review-activity-multi-select')).toBeTruthy();
    expect(screen.getByTestId('academy-answer-review-activity-multi-select-line-0').props.children)
      .toBe('Synthetic multi B');
    expect(screen.getByTestId('academy-answer-review-activity-multi-select-line-1').props.children)
      .toBe('Synthetic multi C');

    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-ordering'));
    expect(await screen.findByTestId('academy-answer-review-activity-ordering')).toBeTruthy();
    expect(screen.getByTestId('academy-answer-review-activity-ordering-line-0').props.children)
      .toBe('1. Synthetic order B');
    expect(screen.getByTestId('academy-answer-review-activity-ordering-line-1').props.children)
      .toBe('2. Synthetic order A');

    fireEvent.press(screen.getByTestId('academy-match-activity-matching-left-a-right-a'));
    fireEvent.press(screen.getByTestId('academy-match-activity-matching-left-b-right-b'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-matching'));
    expect(await screen.findByTestId('academy-answer-review-activity-matching')).toBeTruthy();
    expect(screen.getByTestId('academy-answer-review-activity-matching-line-0').props.children)
      .toBe('Match Synthetic left A: Synthetic right B');

    fireEvent.press(screen.getByTestId('academy-scenario-choice-activity-scenario-scenario-route-b'));
    fireEvent.press(screen.getByTestId('academy-scenario-confirm-activity-scenario'));
    expect(await screen.findByText('Synthetic route B feedback')).toBeTruthy();
    expect(screen.getByText('Synthetic route B takeaway')).toBeTruthy();
    expect(screen.queryByTestId('academy-answer-review-activity-scenario')).toBeNull();
  });

  it('localizes explanatory feedback in FR, EN, and AR with RTL text direction', async () => {
    const cases = [
      { locale: 'fr', label: 'Pourquoi', rationale: 'Synthetic rationale' },
      { locale: 'en', label: 'Why', rationale: 'Synthetic rationale' },
      { locale: 'ar', label: 'السبب', rationale: 'عربي Synthetic rationale' },
    ] as const;
    for (const { locale, label, rationale } of cases) {
      setLocale(locale);
      const screen = renderAcademy('academyLesson', {
        moduleId: 'module-synthetic-published',
        lessonId: 'lesson-b',
      });
      fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-visible'));
      fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
      const rationaleText = await screen.findByTestId('academy-activity-feedback-activity-hidden-answer-rationale');
      expect(rationaleText.props.children).toBe(rationale);
      expect(screen.getByText(label)).toBeTruthy();
      if (locale === 'ar') {
        expect(StyleSheet.flatten(rationaleText.props.style).writingDirection).toBe('rtl');
      }
      screen.unmount();
    }
  });

  it('requires explicit choice confirmation, follows the selected stable edge and reviews only the visited path', async () => {
    const progressKey = getAcademyProgressContentKey('synthetic-academy', '1.0');
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-activity-activity-scenario');
    const scenarioChoices = screen.getByTestId('academy-activity-activity-scenario')
      .findAll((node) => typeof node.props.testID === 'string' &&
        node.props.testID.startsWith('academy-scenario-choice-activity-scenario-'))
      .map((node) => node.props.testID)
      .filter((testID, index, all) => all.indexOf(testID) === index);
    expect(scenarioChoices).toEqual([
      'academy-scenario-choice-activity-scenario-scenario-route-a',
      'academy-scenario-choice-activity-scenario-scenario-route-b',
    ]);
    const firstChoice = screen.getByTestId('academy-scenario-choice-activity-scenario-scenario-route-a');
    const secondChoice = screen.getByTestId('academy-scenario-choice-activity-scenario-scenario-route-b');
    expect(firstChoice.props.accessibilityState.selected).toBe(false);
    expect(secondChoice.props.accessibilityState.selected).toBe(false);
    expect(screen.queryByTestId('academy-scenario-confirm-activity-scenario')).toBeNull();

    fireEvent.press(secondChoice);
    expect(secondChoice.props.accessibilityState.selected).toBe(true);
    expect(getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    ).attemptedActivityIds).not.toContain('activity-scenario');
    expect(screen.queryByText('Synthetic middle node')).toBeNull();
    expect(screen.queryByText('Synthetic debrief B')).toBeNull();
    const staleConfirm = screen.getByTestId('academy-scenario-confirm-activity-scenario');
    fireEvent.press(staleConfirm);
    fireEvent.press(staleConfirm);
    expect(await screen.findByText('Synthetic middle node')).toBeTruthy();
    expect(getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    ).attemptedActivityIds).toContain('activity-scenario');
    expect(getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    ).completedScenarioIds).not.toContain('activity-scenario');
    expect(screen.getByText('Synthetic route B feedback')).toBeTruthy();
    expect(screen.queryByTestId('academy-scenario-confirm-activity-scenario')).toBeNull();
    expect(screen.queryByText('Synthetic terminal A')).toBeNull();

    fireEvent.press(screen.getByTestId(
      'academy-scenario-choice-activity-scenario-scenario-route-b-continue',
    ));
    fireEvent.press(screen.getByTestId('academy-scenario-confirm-activity-scenario'));
    expect(await screen.findByTestId('academy-scenario-complete-activity-scenario')).toBeTruthy();
    expect(getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    ).completedScenarioIds).toContain('activity-scenario');
    expect(getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    ).activityOutcomes['activity-scenario']).toBe('ungraded');
    expect(getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    ).objectiveProgress).not.toHaveProperty('objective-synthetic');
    expect(screen.getByText('Synthetic terminal B')).toBeTruthy();
    expect(screen.getByText('Synthetic debrief B')).toBeTruthy();
    expect(screen.queryByText('Synthetic debrief A')).toBeNull();
    expect(screen.queryByTestId('academy-scenario-retry-activity-scenario')).toBeNull();

    fireEvent.press(screen.getByTestId('academy-scenario-review-activity-scenario'));
    expect(screen.getByText('Synthetic scenario start')).toBeTruthy();
    expect(screen.getByText('Synthetic middle node')).toBeTruthy();
    expect(screen.getByText('Synthetic route B')).toBeTruthy();
  });

  it('renders scenario content in Arabic with RTL text direction', async () => {
    setLocale('ar');
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    const start = await screen.findByText('عربي Synthetic scenario start');
    expect(start.props.style).toEqual(expect.arrayContaining([
      expect.objectContaining({ writingDirection: 'rtl' }),
    ]));
    expect(screen.getByText('عربي Synthetic route A')).toBeTruthy();
    expect(screen.getByText('عربي Synthetic route B')).toBeTruthy();
  });

  it('renders scenario instructions and confirmation in English', async () => {
    setLocale('en');
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByText('Synthetic scenario start');
    expect(screen.getByText('Select a choice, then confirm to continue.')).toBeTruthy();
    fireEvent.press(screen.getByTestId(
      'academy-scenario-choice-activity-scenario-scenario-route-a',
    ));
    expect(screen.getByText('Confirm choice')).toBeTruthy();
  });

  it('offers scenario retry only when explicitly authorized and resets local branch state', async () => {
    const retryPack = createContentPack();
    const scenario = retryPack.activities.find((item) => item.id === 'activity-scenario');
    if (!scenario || scenario.type !== 'scenario_branch') throw new Error('fixture setup failed');
    scenario.retryPolicy = { allowRetry: true };
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(retryPack),
    );
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-activity-activity-scenario');
    fireEvent.press(screen.getByTestId(
      'academy-scenario-choice-activity-scenario-scenario-route-a',
    ));
    fireEvent.press(screen.getByTestId('academy-scenario-confirm-activity-scenario'));
    expect(await screen.findByText('Synthetic debrief A')).toBeTruthy();
    const retry = screen.getByTestId('academy-scenario-retry-activity-scenario');
    fireEvent.press(retry);
    expect(await screen.findByText('Synthetic scenario start')).toBeTruthy();
    expect(screen.queryByText('Synthetic debrief A')).toBeNull();
    expect(screen.getByTestId('academy-scenario-choice-activity-scenario-scenario-route-a')
      .props.accessibilityState.selected).toBe(false);

    screen.unmount();
    const reloaded = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    expect(await reloaded.findByText('Synthetic scenario start')).toBeTruthy();
    expect(reloaded.queryByText('Synthetic debrief A')).toBeNull();
  });

  it('keeps scenario retry unavailable when explicitly disabled', async () => {
    const noRetryPack = createContentPack();
    const scenario = noRetryPack.activities.find((item) => item.id === 'activity-scenario');
    if (!scenario || scenario.type !== 'scenario_branch') throw new Error('fixture setup failed');
    scenario.retryPolicy = { allowRetry: false };
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(noRetryPack),
    );
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-activity-activity-scenario');
    fireEvent.press(screen.getByTestId(
      'academy-scenario-choice-activity-scenario-scenario-route-a',
    ));
    fireEvent.press(screen.getByTestId('academy-scenario-confirm-activity-scenario'));
    await screen.findByText('Synthetic debrief A');
    expect(screen.queryByTestId('academy-scenario-retry-activity-scenario')).toBeNull();
  });

  it('fails closed at runtime when a scenario destination is missing', async () => {
    const malformedPack = createContentPack();
    const scenario = malformedPack.activities.find((item) => item.id === 'activity-scenario');
    if (!scenario || scenario.type !== 'scenario_branch') throw new Error('fixture setup failed');
    const loaded = loadPublishedAcademyContent(malformedPack);
    const loadedScenario = loaded.pack.activities.find((item) => item.id === 'activity-scenario');
    if (!loadedScenario || loadedScenario.type !== 'scenario_branch') throw new Error('fixture setup failed');
    loadedScenario.nodes![0].choices[0].nextNodeId = 'missing-destination';
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(loaded);
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    expect(await screen.findByText('Cette activité publiée n’est pas disponible dans la langue sélectionnée.'))
      .toBeTruthy();
    expect(screen.queryByText('Synthetic scenario start')).toBeNull();
  });

  it('requires explicit MCQ submission and reveals localized feedback only afterward', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-activity-activity-hidden-answer');
    expect(screen.getByTestId('academy-activity-submit-activity-hidden-answer').props.accessibilityState.disabled)
      .toBe(true);
    const wrongChoice = screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-visible');
    const correctChoice = screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-secret');
    fireEvent.press(wrongChoice);
    expect(wrongChoice.props.accessibilityState.selected).toBe(true);
    const beforeSubmission = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      'synthetic-academy@1.0',
    );
    expect(beforeSubmission.attemptedActivityIds).toContain('activity-hidden-answer');
    expect(beforeSubmission.completedActivityIds).not.toContain('activity-hidden-answer');
    expect(beforeSubmission.activityOutcomes).toEqual({});
    expect(screen.queryByText('Synthetic general feedback')).toBeNull();
    expect(screen.queryByText('Synthetic selected-option explanation')).toBeNull();
    expect(screen.queryByText('Synthetic chosen-option explanation')).toBeNull();
    fireEvent.press(correctChoice);
    expect(correctChoice.props.accessibilityState.selected).toBe(true);
    expect(screen.queryByText('Synthetic rationale')).toBeNull();

    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();
    expect(screen.getByText('Synthetic general feedback')).toBeTruthy();
    expect(screen.getByText('Synthetic rationale')).toBeTruthy();
    expect(screen.getByText('Synthetic chosen-option explanation')).toBeTruthy();
    expect(screen.queryByText('Synthetic selected-option explanation')).toBeNull();
    expect(screen.queryByText('Synthetic distractor explanation')).toBeNull();
    expect(screen.getByTestId('academy-activity-feedback-activity-hidden-answer').props.accessibilityRole)
      .toBe('alert');
  });

  it('shows distractor explanation only for an incorrect submitted answer', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-activity-activity-hidden-answer');
    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-visible'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByText('Cette réponse ne correspond pas à la réponse attendue.')).toBeTruthy();
    expect(screen.getByText('Synthetic distractor explanation')).toBeTruthy();
  });

  it('supports true/false selection changes and explicit submission', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-true-activity-true-false');
    fireEvent.press(screen.getByTestId('academy-true-activity-true-false'));
    expect(screen.getByTestId('academy-true-activity-true-false').props.accessibilityState.selected).toBe(true);
    expect(screen.queryByText('Synthetic true/false feedback')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-false-activity-true-false'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-true-false'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();
    expect(screen.getByText('Synthetic true/false feedback')).toBeTruthy();
  });

  it('supports multi-select toggling and enforces the declared selection bounds', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-multi-option-activity-multi-select-multi-b');
    expect(screen.getByText('Sélectionnez exactement 2 réponses.')).toBeTruthy();
    const optionB = screen.getByTestId('academy-multi-option-activity-multi-select-multi-b');
    const optionC = screen.getByTestId('academy-multi-option-activity-multi-select-multi-c');
    const optionA = screen.getByTestId('academy-multi-option-activity-multi-select-multi-a');
    fireEvent.press(optionB);
    fireEvent.press(optionC);
    expect(optionB.props.accessibilityState.selected).toBe(true);
    expect(optionA.props.accessibilityState.disabled).toBe(true);
    fireEvent.press(optionB);
    expect(optionB.props.accessibilityState.selected).toBe(false);
    const submit = screen.getByTestId('academy-activity-submit-activity-multi-select');
    expect(submit.props.accessibilityState.disabled).toBe(true);
    fireEvent.press(optionB);
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-multi-select'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();
  });

  it('retries only when authorized and recalculates the result with cleared selections', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-activity-activity-hidden-answer');
    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-secret'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();
    const retry = screen.getByTestId('academy-activity-retry-activity-hidden-answer');
    expect(retry.props.accessibilityRole).toBe('button');
    fireEvent.press(retry);

    expect(screen.queryByTestId('academy-activity-feedback-activity-hidden-answer')).toBeNull();
    expect(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-secret')
      .props.accessibilityState.selected).toBe(false);
    expect(screen.getByTestId('academy-activity-submit-activity-hidden-answer')
      .props.accessibilityState.disabled).toBe(true);

    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-visible'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByText('Cette réponse ne correspond pas à la réponse attendue.')).toBeTruthy();
    expect(screen.getByText('Synthetic selected-option explanation')).toBeTruthy();
    expect(screen.queryByText('Synthetic chosen-option explanation')).toBeNull();
  });

  it('resets ordering to a non-solved order when retry is authorized', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-order-down-activity-ordering-order-a');

    // Arrange rendered items into ['order-b', 'order-a', 'order-c'] using the live move controls.
    while (!screen.getByTestId('academy-order-up-activity-ordering-order-b').props.accessibilityState.disabled) {
      fireEvent.press(screen.getByTestId('academy-order-up-activity-ordering-order-b'));
    }
    while (!screen.getByTestId('academy-order-down-activity-ordering-order-c').props.accessibilityState.disabled) {
      fireEvent.press(screen.getByTestId('academy-order-down-activity-ordering-order-c'));
    }

    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-ordering'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();

    fireEvent.press(screen.getByTestId('academy-activity-retry-activity-ordering'));
    expect(screen.queryByTestId('academy-activity-feedback-activity-ordering')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-ordering'));
    expect(await screen.findByText('Cette réponse ne correspond pas à la réponse attendue.')).toBeTruthy();
  });

  it('does not retain selected answers or feedback after the reader is unmounted', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-option-activity-hidden-answer-synthetic-option-secret');
    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-secret'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByTestId('academy-activity-feedback-activity-hidden-answer')).toBeTruthy();
    screen.unmount();

    const reloaded = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    const choice = await reloaded.findByTestId('academy-option-activity-hidden-answer-synthetic-option-secret');
    expect(choice.props.accessibilityState.selected).toBe(false);
    expect(reloaded.queryByTestId('academy-activity-feedback-activity-hidden-answer')).toBeNull();
  });

  it('does not render retry when policy is false or absent, even with retry guidance', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-true-activity-true-false');
    fireEvent.press(screen.getByTestId('academy-true-activity-true-false'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-true-false'));
    expect(await screen.findByText('Synthetic retry guidance without authorization')).toBeTruthy();
    expect(screen.queryByTestId('academy-activity-feedback-activity-true-false-rationale')).toBeNull();
    expect(screen.queryByTestId('academy-activity-feedback-activity-true-false-correctiveTakeaway')).toBeNull();
    expect(screen.queryByTestId('academy-activity-retry-activity-true-false')).toBeNull();

    fireEvent.press(screen.getByTestId('academy-multi-option-activity-multi-select-multi-b'));
    fireEvent.press(screen.getByTestId('academy-multi-option-activity-multi-select-multi-c'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-multi-select'));
    expect(await screen.findByText('Synthetic multi-select feedback')).toBeTruthy();
    expect(screen.queryByTestId('academy-activity-retry-activity-multi-select')).toBeNull();
  });

  it('shows selected multi-select option explanations only after submission', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-multi-option-activity-multi-select-multi-b');
    fireEvent.press(screen.getByTestId('academy-multi-option-activity-multi-select-multi-b'));
    fireEvent.press(screen.getByTestId('academy-multi-option-activity-multi-select-multi-c'));
    expect(screen.queryByText('Synthetic multi B explanation')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-multi-select'));
    expect(await screen.findByText('Synthetic multi B explanation')).toBeTruthy();
    expect(screen.getByText('Synthetic multi C explanation')).toBeTruthy();
  });

  it('explains omitted correct multi-select options after an incorrect submission', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-multi-option-activity-multi-select-multi-a');
    fireEvent.press(screen.getByTestId('academy-multi-option-activity-multi-select-multi-a'));
    fireEvent.press(screen.getByTestId('academy-multi-option-activity-multi-select-multi-b'));
    expect(screen.queryByText('Synthetic multi C explanation')).toBeNull();

    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-multi-select'));

    expect(await screen.findByText('Synthetic multi B explanation')).toBeTruthy();
    expect(screen.getByText('Synthetic multi C explanation')).toBeTruthy();
  });

  it('reorders items using labeled tap controls from a non-solved initial order', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-order-down-activity-ordering-order-a');
    const downA = screen.getByTestId('academy-order-down-activity-ordering-order-a');
    expect(downA.props.accessibilityLabel).toBe('Descendre: Synthetic order A');

    while (!screen.getByTestId('academy-order-up-activity-ordering-order-b').props.accessibilityState.disabled) {
      fireEvent.press(screen.getByTestId('academy-order-up-activity-ordering-order-b'));
    }
    while (!screen.getByTestId('academy-order-down-activity-ordering-order-c').props.accessibilityState.disabled) {
      fireEvent.press(screen.getByTestId('academy-order-down-activity-ordering-order-c'));
    }

    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-ordering'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();
  });

  it('allows matching pairs to be changed before submission', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-match-activity-matching-left-a-right-a');
    const incorrectPair = screen.getByTestId('academy-match-activity-matching-left-a-right-a');
    fireEvent.press(incorrectPair);
    expect(incorrectPair.props.accessibilityState.selected).toBe(true);
    fireEvent.press(screen.getByTestId('academy-match-activity-matching-left-a-right-b'));
    fireEvent.press(screen.getByTestId('academy-match-activity-matching-left-b-right-a'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-matching'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();
  });

  it('enforces one-to-one matching while allowing a learner to change a pairing', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-match-activity-matching-left-a-right-a');
    expect(screen.getByText('Associez chaque élément à une réponse distincte.')).toBeTruthy();

    fireEvent.press(screen.getByTestId('academy-match-activity-matching-left-a-right-a'));
    fireEvent.press(screen.getByTestId('academy-match-activity-matching-left-a-right-b'));
    expect(screen.getByTestId('academy-match-activity-matching-left-a-right-a')
      .props.accessibilityState.selected).toBe(false);
    expect(screen.getByTestId('academy-match-activity-matching-left-a-right-b')
      .props.accessibilityState.selected).toBe(true);
    expect(screen.getByTestId('academy-match-activity-matching-left-b-right-b')
      .props.accessibilityState.disabled).toBe(true);
  });

  it('allows right-side reuse only when the matching policy explicitly permits it', async () => {
    const reusablePack = createContentPack();
    const matching = reusablePack.activities.find((item) => item.id === 'activity-matching');
    if (!matching || matching.type !== 'matching') throw new Error('fixture setup failed');
    matching.pairingPolicy = 'right_reuse_allowed';
    matching.correctPairs = [
      { leftId: 'left-a', rightId: 'right-a' },
      { leftId: 'left-b', rightId: 'right-a' },
    ];
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(reusablePack),
    );
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-match-activity-matching-left-a-right-a');
    expect(screen.getByText('Associez chaque élément à la réponse adaptée ; une même réponse peut être réutilisée.'))
      .toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-match-activity-matching-left-a-right-a'));
    fireEvent.press(screen.getByTestId('academy-match-activity-matching-left-b-right-a'));
    expect(screen.getByTestId('academy-match-activity-matching-left-b-right-a')
      .props.accessibilityState.disabled).toBe(false);
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-matching'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();
  });

  it('fails safely through publication validation for malformed matching data', async () => {
    const malformedPack = createContentPack();
    const malformedMatching = malformedPack.activities.find((item) => item.id === 'activity-matching');
    if (!malformedMatching || malformedMatching.type !== 'matching') throw new Error('fixture setup failed');
    malformedMatching.correctPairs = [];
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation(() =>
      loadPublishedAcademyContent(malformedPack));
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    expect(await screen.findByText('Le contenu de l’Académie n’a pas pu être chargé. Réessayez.')).toBeTruthy();
    expect(screen.queryByText('Synthetic matching')).toBeNull();
    expect(screen.queryByText('Synthetic right A')).toBeNull();
  });

  it('fails closed when a published lesson references an unavailable activity', async () => {
    const missingReferencePack = createContentPack();
    missingReferencePack.lessons[0].activityIds.push('missing-synthetic-activity');
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation(() =>
      loadPublishedAcademyContent(missingReferencePack));
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    expect(await screen.findByText('Le contenu de l’Académie n’a pas pu être chargé. Réessayez.')).toBeTruthy();
    expect(screen.queryByText('Synthetic option B')).toBeNull();
    expect(screen.queryByText('Synthetic activity prompt')).toBeNull();
  });

  it('renders long localized feedback in the scrollable reader after submission', async () => {
    const longFeedbackPack = createContentPack();
    const mcq = longFeedbackPack.activities.find((item) => item.id === 'activity-hidden-answer');
    if (!mcq || mcq.type !== 'mcq') throw new Error('fixture setup failed');
    mcq.feedbackSpec = {
      rationale: allLocalized(`Synthetic long rationale ${'detail '.repeat(60)}`),
    };
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(longFeedbackPack),
    );
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-activity-activity-hidden-answer');
    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-secret'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByText(`Synthetic long rationale ${'detail '.repeat(60)}`)).toBeTruthy();
    expect(screen.getByTestId('academy-lesson-scroll')).toBeTruthy();
  });

  it('uses localized Arabic instructions and accessible selected states', async () => {
    setLocale('ar');
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByText('عربي Select two synthetic options.');
    const choice = screen.getByTestId('academy-multi-option-activity-multi-select-multi-b');
    fireEvent.press(choice);
    expect(choice.props.accessibilityState.selected).toBe(true);
    expect(StyleSheet.flatten(screen.getByText('عربي Synthetic multi B').props.style).writingDirection).toBe('rtl');
  });

  it('shows explicit empty published lessons for a module', async () => {
    const result = loadPublishedAcademyContent(createContentPack());
    const module = result.pack.modules[0];
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue({
      ...result,
      pack: {
        ...result.pack,
        modules: [{ ...module, lessonIds: [] }],
        lessons: [],
      },
      modules: [{ ...module, lessonIds: [] }],
    });
    const screen = renderAcademy('academyModule', { moduleId: module.id });
    expect(await screen.findByTestId('academy-module-empty-lessons')).toBeTruthy();
  });

  it('handles missing module, missing lesson, and invalid content explicitly', async () => {
    const missingModule = renderAcademy('academyModule', { moduleId: 'not-published' });
    expect(await missingModule.findByText('Ce module publié est introuvable.')).toBeTruthy();
    missingModule.unmount();

    const missingLesson = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'not-published',
    });
    expect(await missingLesson.findByText('Cette leçon publiée est introuvable.')).toBeTruthy();
    missingLesson.unmount();

    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation(() => {
      throw new AcademyContentLoadError(['synthetic invalid content']);
    });
    const invalid = renderAcademy();
    expect(await invalid.findByText('Le contenu de l’Académie n’a pas pu être chargé. Réessayez.')).toBeTruthy();
    expect(invalid.getByTestId('academy-load-state-retry')).toBeTruthy();
  });

  it('keeps lesson navigation controls accessible and at least 48dp high', async () => {
    const screen = renderAcademy();
    fireEvent.press(await screen.findByTestId('academy-module-module-synthetic-published'));
    const lessonButton = await screen.findByTestId('academy-lesson-lesson-b');
    expect(lessonButton.props.accessibilityRole).toBe('button');
    expect(StyleSheet.flatten(lessonButton.props.style).minHeight).toBeGreaterThanOrEqual(48);
    expect(screen.getByLabelText('Ouvrir la leçon: Lesson B')).toBeTruthy();
    fireEvent.press(lessonButton);
    expect(await screen.findByTestId('academy-lesson-reader')).toBeTruthy();
  });

  it('preserves immutable first-attempt evidence, retry hint reset, and participation vs correctness clarity', async () => {
    const basePack = createContentPack();
    const withHints = {
      ...basePack,
      activities: basePack.activities.map((item) => {
        if (item.id === 'activity-hidden-answer') {
          return { ...item, hint: allLocalized('Synthetic MCQ hint') };
        }
        if (item.id === 'activity-scenario') {
          return {
            ...item,
            retryPolicy: { allowRetry: true },
            hint: allLocalized('Synthetic scenario hint'),
          };
        }
        return item;
      }),
    };
    const result = loadPublishedAcademyContent(withHints);
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(result);
    const progressKey = getAcademyProgressContentKey(result.pack.id, result.pack.version);

    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });

    // Opening a hint before answering does not record failure, completion, or objective state.
    await screen.findByTestId('academy-activity-hint-toggle-activity-hidden-answer');
    fireEvent.press(screen.getByTestId('academy-activity-hint-toggle-activity-hidden-answer'));
    expect(screen.getByTestId('academy-activity-hint-activity-hidden-answer')).toBeTruthy();
    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    expect(progress.hintedActivityIds).toEqual(['activity-hidden-answer']);
    expect(progress.completedActivityIds).toEqual([]);
    expect(progress.objectiveProgress).toEqual({});

    // Hide hint? Hint was still opened on attempt 1, and wrong choice records incorrect first attempt with hintUsed: true.
    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-visible'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByText('Cette réponse ne correspond pas à la réponse attendue.')).toBeTruthy();

    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    expect(progress.firstAttemptOutcomes['activity-hidden-answer']).toEqual({
      outcome: 'incorrect',
      hintUsed: true,
    });
    expect(progress.retryOutcomes['activity-hidden-answer']).toBeUndefined();

    // Retry clears hint visibility and records retry independently without opening hint again.
    fireEvent.press(screen.getByTestId('academy-activity-retry-activity-hidden-answer'));
    expect(screen.queryByTestId('academy-activity-hint-activity-hidden-answer')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-option-activity-hidden-answer-synthetic-option-secret'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-hidden-answer'));
    expect(await screen.findByText('Réponse correcte.')).toBeTruthy();

    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    expect(progress.firstAttemptOutcomes['activity-hidden-answer']).toEqual({
      outcome: 'incorrect',
      hintUsed: true,
    });
    expect(progress.retryOutcomes['activity-hidden-answer']).toEqual([
      { outcome: 'correct', hintUsed: false },
    ]);
    expect(progress.activityOutcomes['activity-hidden-answer']).toBe('correct');

    // Scenario branch supports optional hint toggle, remains ungraded, and resets hint on retry.
    fireEvent.press(screen.getByTestId('academy-activity-hint-toggle-activity-scenario'));
    expect(screen.getByTestId('academy-activity-hint-activity-scenario')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-scenario-choice-activity-scenario-scenario-route-a'));
    fireEvent.press(screen.getByTestId('academy-scenario-confirm-activity-scenario'));
    expect(await screen.findByTestId('academy-scenario-complete-activity-scenario')).toBeTruthy();

    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    expect(progress.firstAttemptOutcomes['activity-scenario']).toEqual({
      outcome: 'ungraded',
      hintUsed: true,
    });

    // Submitting a no-retry activity records single immutable first attempt with zero retry records.
    fireEvent.press(screen.getByTestId('academy-true-activity-true-false'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-activity-true-false'));
    expect(await screen.findByText('Synthetic retry guidance without authorization')).toBeTruthy();
    expect(screen.queryByTestId('academy-activity-retry-activity-true-false')).toBeNull();
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    expect(progress.firstAttemptOutcomes['activity-true-false']).toEqual({
      outcome: 'incorrect',
      hintUsed: false,
    });
    expect(progress.retryOutcomes['activity-true-false']).toBeUndefined();

    fireEvent.press(screen.getByTestId('academy-scenario-retry-activity-scenario'));
    expect(screen.queryByTestId('academy-activity-hint-activity-scenario')).toBeNull();
    screen.unmount();

    // Verify Progress screen transparently differentiates first attempt, retry count, and hint viewed in FR, EN, and AR RTL.
    const progressFr = renderAcademy('academyProgress');
    expect(await progressFr.findByTestId('academy-progress-activity-detail-activity-hidden-answer')).toBeTruthy();
    expect(
      progressFr.getByTestId('academy-progress-activity-detail-activity-hidden-answer').props.children,
    ).toBe('1re tentative : incorrecte · Nouvelles tentatives : 1 · Indice facultatif consulté');
    expect(
      progressFr.getByTestId('academy-progress-activity-detail-activity-scenario').props.children,
    ).toBe('Indice facultatif consulté');
    progressFr.unmount();

    setLocale('en');
    const progressEn = renderAcademy('academyProgress');
    expect(
      (await progressEn.findByTestId('academy-progress-activity-detail-activity-hidden-answer')).props.children,
    ).toBe('First attempt: incorrect · Retries: 1 · Optional hint viewed');
    progressEn.unmount();

    setLocale('ar');
    const progressAr = renderAcademy('academyProgress');
    const arDetail = await progressAr.findByTestId('academy-progress-activity-detail-activity-hidden-answer');
    expect(arDetail.props.children).toBe(
      'المحاولة الأولى: غير صحيحة · إعادات المحاولة: 1 · تم عرض التلميح الاختياري',
    );
    expect(StyleSheet.flatten(arDetail.props.style).writingDirection).toBe('rtl');
    progressAr.unmount();
  });

  it('virtualizes large Academy Glossary and Search collections via FlatList without breaking filtering, RTL, or N1 scaling', async () => {
    const pack = createContentPack();
    const extraTerms = Array.from({ length: 24 }, (_, idx) => {
      const n = idx + 1;
      const id = `term-n4-${n}`;
      return {
        id,
        term: allLocalized(`Glossary Item ${n}`),
        definition: allLocalized(`Definition details for item ${n}`),
        aliases: {
          fr: [`Alias FR ${n}`],
          en: [`Alias EN ${n}`],
          ar: [`مصطلح ${n}`],
        },
        status: 'published' as const,
        contentCategory: 'educational' as const,
        review: {
          version: '1.0',
          publicationEvidence: reviewEvidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
        },
      };
    });
    pack.glossaryTerms = [...(pack.glossaryTerms ?? []), ...extraTerms];
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack),
    );

    // 1. Glossary FlatList + filter reaching tail item + RTL + N1 scaling
    setLocale('fr');
    const glossary = renderAcademy('academyGlossary');
    const glossaryList = await glossary.findByTestId('academy-glossary-results');
    expect(glossary.UNSAFE_getByType(FlatList)).toBeTruthy();
    expect(glossaryList.props.data).toHaveLength(25);
    expect(glossaryList.props.initialNumToRender).toBe(12);
    expect(glossaryList.props.getItemLayout).toBeUndefined();
    expect(glossaryList.props.keyboardDismissMode).toBe('on-drag');
    expect(glossaryList.props.keyboardShouldPersistTaps).toBe('handled');
    expect(glossaryList.props.keyExtractor(glossaryList.props.data[0], 0)).toBe('term-n4-1');
    expect(glossaryList.props.keyExtractor(glossaryList.props.data[24], 24)).toBe('term-synthetic');

    fireEvent.changeText(glossary.getByTestId('academy-glossary-search'), 'Item 24');
    expect(await glossary.findByTestId('academy-glossary-term-term-n4-24')).toBeTruthy();
    glossary.unmount();

    // 2. Search FlatList + incremental search reaching tail item + Arabic RTL + N1 scaling
    setLocale('ar');
    const search = renderAcademy('academySearch');
    const searchList = await search.findByTestId('academy-search-results');
    expect(search.UNSAFE_getByType(FlatList)).toBeTruthy();
    expect(searchList.props.data).toEqual([]);
    expect(searchList.props.initialNumToRender).toBe(12);
    expect(searchList.props.getItemLayout).toBeUndefined();
    expect(searchList.props.keyboardDismissMode).toBe('on-drag');
    expect(searchList.props.keyboardShouldPersistTaps).toBe('handled');
    expect(await search.findByTestId('academy-search-prompt')).toBeTruthy();

    fireEvent.changeText(search.getByTestId('academy-search-input'), 'Glossary Item 24');
    const targetCard = await search.findByTestId('academy-search-result-glossary:term-n4-24');
    expect(targetCard).toBeTruthy();
    expect(search.getByTestId('academy-search-results').props.keyExtractor(
      search.getByTestId('academy-search-results').props.data[0],
      0,
    )).toBe('glossary:term-n4-24');

    for (const node of search.UNSAFE_getAllByType(Text)) {
      expect(node.props.allowFontScaling).not.toBe(false);
    }
    search.unmount();
  });

  it('renders loading, recoverable error, retry, and RTL ready states on AcademyRevisionScreen', async () => {
    const retryMock = jest.fn();
    const usePublishedSpy = jest.spyOn(UsePublishedAcademy, 'usePublishedAcademy').mockReturnValue({
      state: { status: 'loading' },
      retry: retryMock,
    });

    const loadingScreen = renderAcademy('academyRevision');
    expect(loadingScreen.getByTestId('academy-revision-header')).toBeTruthy();
    expect(loadingScreen.getByTestId('academy-revision-load-state-loading')).toBeTruthy();
    loadingScreen.unmount();
    usePublishedSpy.mockRestore();

    setLocale('ar');
    const loadError = new AcademyContentLoadError(['Invalid source URL.']);
    const loadedPack = loadPublishedAcademyContent(createContentPack(), { locale: 'ar' });
    let failLoad = true;
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation(() => {
      if (failLoad) throw loadError;
      return loadedPack;
    });

    const recoveryScreen = renderAcademy('academyRevision');
    expect(await recoveryScreen.findByTestId('academy-revision-load-state-error')).toBeTruthy();
    expect(recoveryScreen.getByText('تعذر تحميل محتوى الأكاديمية. حاول مرة أخرى.')).toBeTruthy();

    failLoad = false;
    fireEvent.press(recoveryScreen.getByTestId('academy-revision-load-state-retry'));
    expect(await recoveryScreen.findByTestId('academy-revision-empty')).toBeTruthy();
    expect(loaderSpy).toHaveBeenCalledTimes(2);
    recoveryScreen.unmount();
  });

  it('hides unavailable destination tools on bundled content, omits tools while loading or on error, and places preview after primary learning', async () => {
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockRestore();
    const unapprovedLiveLanding = renderAcademy();
    expect(await unapprovedLiveLanding.findByTestId('academy-empty-state')).toBeTruthy();
    expect(unapprovedLiveLanding.queryByTestId('academy-supplementary-lesson-lesson-active-retrieval')).toBeNull();
    expect(unapprovedLiveLanding.getByTestId('academy-preview-open')).toBeTruthy();
    unapprovedLiveLanding.unmount();

    const publishedParentId = 'module-supplementary-published';
    const publishedParentPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      supportedLocales: ['fr', 'en', 'ar'],
      modules: [
        ...BUNDLED_ACADEMY_CONTENT.modules,
        {
          id: publishedParentId,
          title: { fr: 'Méthode d’apprentissage', en: 'Learning method', ar: 'منهجية التعلم' },
          description: { fr: 'Description', en: 'Description', ar: 'وصف' },
          learningObjectives: [],
          objectiveIds: ['objective-active-retrieval'],
          lessonIds: [],
          plannedLessonIds: [],
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: '1.0.0',
            publicationEvidence: [
              { category: 'technical', reviewerReference: 'SCR-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
              { category: 'editorial', reviewerReference: 'SCR-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
              { category: 'bilingual_linguistic', reviewerReference: 'SCR-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
              { category: 'nursing_educational', reviewerReference: 'SCR-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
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
    const parentSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation((opts) =>
      loadPublishedAcademyContent(publishedParentPack, opts));
    const liveLanding = renderAcademy();
    expect(await liveLanding.findByTestId('academy-supplementary-lesson-lesson-active-retrieval')).toBeTruthy();
    expect(liveLanding.getByTestId('academy-tools-section')).toBeTruthy();
    expect(liveLanding.getByTestId('academy-open-search')).toBeTruthy();
    expect(liveLanding.getByTestId('academy-open-progress')).toBeTruthy();
    expect(liveLanding.getByTestId('academy-tools-unavailable-note')).toBeTruthy();
    expect(liveLanding.queryByTestId('academy-open-glossary')).toBeNull();
    expect(liveLanding.queryByTestId('academy-open-missions')).toBeNull();
    const treeJson = JSON.stringify(liveLanding.toJSON());
    const suppIdx = treeJson.indexOf('academy-supplementary-lesson-lesson-active-retrieval');
    const toolsIdx = treeJson.indexOf('academy-tools-section');
    const previewIdx = treeJson.indexOf('academy-preview-open');
    expect(suppIdx).toBeGreaterThan(-1);
    expect(toolsIdx).toBeGreaterThan(suppIdx);
    expect(previewIdx).toBeGreaterThan(toolsIdx);
    liveLanding.unmount();
    parentSpy.mockRestore();

    const loadingSpy = jest.spyOn(UsePublishedAcademy, 'usePublishedAcademy').mockReturnValue({
      state: { status: 'loading' },
      retry: jest.fn(),
    });
    const loadingLanding = renderAcademy();
    expect(loadingLanding.getByTestId('academy-load-state-loading')).toBeTruthy();
    expect(loadingLanding.queryByTestId('academy-tools-section')).toBeNull();
    expect(loadingLanding.queryByTestId('academy-preview-open')).toBeNull();
    loadingLanding.unmount();
    loadingSpy.mockRestore();

    const loaderResult = loadPublishedAcademyContent(createContentPack());
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue({
      ...loaderResult,
      pack: {
        ...loaderResult.pack,
        modules: [],
        lessons: [],
        activities: [],
        glossaryTerms: [],
        supplementaryLessonIds: [],
      },
      modules: [],
    });
    const emptyLanding = renderAcademy();
    expect(await emptyLanding.findByTestId('academy-empty-state')).toBeTruthy();
    expect(emptyLanding.queryByTestId('academy-tools-section')).toBeNull();
    expect(emptyLanding.getByTestId('academy-preview-open')).toBeTruthy();
    emptyLanding.unmount();
  });

  it('uses clear localized noun titles for Academy Glossary in FR and AR without verb labels', async () => {
    for (const locale of ['fr', 'ar'] as const) {
      setLocale(locale);
      expect(getLocalizedStackTitle('academyGlossary', '', locale)).toBe(
        t('academy.glossary.title', locale),
      );
      const glossary = renderAcademy('academyGlossary');
      expect(await glossary.findByText(t('academy.glossary.title', locale))).toBeTruthy();
      expect(glossary.queryByText('Ouvrir le glossaire')).toBeNull();
      expect(glossary.queryByText('فتح المسرد')).toBeNull();
      glossary.unmount();
    }
  });

  it('displays abbreviations, labeled sources, related published lessons, RTL clear alignment, and key-term lesson chips (A5)', async () => {
    setLocale('en');
    const pack = createContentPack();
    const publishedTerm = pack.glossaryTerms?.[0];
    if (!publishedTerm) throw new Error('fixture setup failed');
    publishedTerm.abbreviations = { fr: ['EPI'], en: ['PPE'], ar: ['\u2066EPI\u2069'] };
    publishedTerm.sourceReferenceIds = ['source-synthetic'];
    publishedTerm.relatedLessonIds = ['lesson-a', 'lesson-hidden-draft'];
    const secondLesson = pack.lessons.find((item) => item.id === 'lesson-a');
    if (!secondLesson) throw new Error('Expected lesson-a in synthetic fixture');
    secondLesson.glossaryTermIds = ['term-synthetic'];

    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack),
    );

    const detail = renderAcademy('academyGlossary', { termId: 'term-synthetic' });
    expect(await detail.findByTestId('academy-glossary-detail-sources')).toBeTruthy();
    expect(detail.getByText(/Synthetic source title/)).toBeTruthy();
    expect(detail.getByText(/Synthetic authority/)).toBeTruthy();
    expect(detail.getByText(/PPE/)).toBeTruthy();
    expect(detail.getByTestId('academy-glossary-detail-related-lessons')).toBeTruthy();
    expect(detail.queryByTestId('academy-glossary-related-lesson-lesson-hidden-draft')).toBeNull();
    fireEvent.press(detail.getByTestId('academy-glossary-related-lesson-lesson-a'));
    expect(await detail.findByTestId('academy-lesson-glossary-links')).toBeTruthy();
    fireEvent.press(detail.getByTestId('academy-lesson-glossary-chip-term-synthetic'));
    expect(await detail.findByTestId('academy-context-glossary-modal')).toBeTruthy();
    expect(detail.getByText('Synthetic glossary definition')).toBeTruthy();
    fireEvent.press(detail.getByTestId('academy-context-glossary-close'));
    detail.unmount();

    setLocale('ar');
    const rtlGlossary = renderAcademy('academyGlossary');
    fireEvent.changeText(await rtlGlossary.findByTestId('academy-glossary-search'), 'EPI');
    expect(await rtlGlossary.findByTestId('academy-glossary-term-term-synthetic')).toBeTruthy();
    const clearBtn = rtlGlossary.getByTestId('academy-glossary-clear-search');
    expect(StyleSheet.flatten(clearBtn.props.style).alignSelf).toBe('flex-end');
    rtlGlossary.unmount();

    jest.restoreAllMocks();
    setLocale('fr');
    const bundledGlossary = renderAcademy('academyGlossary');
    expect(await bundledGlossary.findByText(t('academy.glossary.empty', 'fr'))).toBeTruthy();
    bundledGlossary.unmount();
  });

  it('renders a neutral non-clinical unavailable notice when English is selected on bundled content (P6-OQ-026)', async () => {
    jest.restoreAllMocks();
    setLocale('en');
    const deferredLanding = renderAcademy();
    expect(await deferredLanding.findByTestId('academy-locale-deferred-notice')).toBeTruthy();
    expect(deferredLanding.getByText(t('academy.section.contentUnavailable', 'en'))).toBeTruthy();
    expect(deferredLanding.queryByTestId('academy-supplementary-lesson-lesson-active-retrieval')).toBeNull();
    deferredLanding.unmount();
  });
});
