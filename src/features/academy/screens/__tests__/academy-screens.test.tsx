import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  fireEvent,
  render,
  waitFor,
} from '@testing-library/react-native';
import { Alert, Linking, StyleSheet } from 'react-native';
import { ThemeProvider } from '../../../../theme/ThemeContext';
import { setLocale } from '../../../../localization';
import type { RootStackParamList } from '../../../../navigation/routes';
import * as AcademyLoader from '../../loader';
import { AcademyContentLoadError, loadPublishedAcademyContent } from '../..';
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
import { AcademyMissionsScreen } from '../AcademyMissionsScreen';
import { AcademySearchScreen } from '../AcademySearchScreen';
import {
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../../learner-progress';
import { buildAcademyMissions, getAcademyMissionStatus } from '../../missions';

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
            feedback: { rationale: allLocalized('Synthetic route B feedback') },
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
    }],
  };
}

function renderAcademy(
  initialRoute: keyof RootStackParamList = 'academy',
  routeParams?: Record<string, string>,
) {
  return render(
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
          <Stack.Screen name="academy" component={AcademyLandingScreen} />
          <Stack.Screen
            name="academyModule"
            component={AcademyModuleScreen}
            initialParams={routeParams as RootStackParamList['academyModule']}
          />
          <Stack.Screen
            name="academyLesson"
            component={AcademyLessonReaderScreen}
            initialParams={routeParams as RootStackParamList['academyLesson']}
          />
          <Stack.Screen
            name="academyGlossary"
            component={AcademyGlossaryScreen}
            initialParams={routeParams as RootStackParamList['academyGlossary']}
          />
          <Stack.Screen name="academyProgress" component={AcademyProgressScreen} />
          <Stack.Screen name="academyMissions" component={AcademyMissionsScreen} />
          <Stack.Screen name="academySearch" component={AcademySearchScreen} />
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

  it('opens the session-only progress overview publicly and lists published content only', async () => {
    const landing = renderAcademy();
    expect(await landing.findByText('Synthetic published module')).toBeTruthy();
    fireEvent.press(landing.getByTestId('academy-open-progress'));

    expect(await landing.findByTestId('academy-progress-screen')).toBeTruthy();
    expect(landing.getByTestId('academy-progress-privacy-notice').props.accessibilityRole).toBe('summary');
    expect(landing.getByText(/Cette progression est temporaire/)).toBeTruthy();
    expect(landing.getByTestId('academy-progress-module-module-synthetic-published')).toBeTruthy();
    expect(landing.queryByText('Hidden draft module')).toBeNull();
    expect(landing.queryByText('Hidden withdrawn module')).toBeNull();
    expect(landing.getByTestId('academy-progress-reset')).toBeTruthy();
  });

  it('requires confirmation before clearing session progress', async () => {
    const key = getAcademyProgressContentKey('synthetic-academy', '1.0');
    useAcademyProgressStore.getState().markLessonOpened(key, 'lesson-b');
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    const screen = renderAcademy('academyProgress');
    await screen.findByTestId('academy-progress-screen');
    fireEvent.press(screen.getByTestId('academy-progress-reset'));

    expect(alert).toHaveBeenCalled();
    const buttons = alert.mock.calls[0]?.[2];
    buttons?.find((button) => button.style === 'destructive')?.onPress?.();
    expect(useAcademyProgressStore.getState().byContentVersion).toEqual({});
    alert.mockRestore();
  });

  it('offers glossary terms as optional resources without creating mission completion', async () => {
    const screen = renderAcademy();
    await screen.findByTestId('academy-open-missions');
    fireEvent.press(screen.getByTestId('academy-open-missions'));
    expect(await screen.findByTestId('academy-learning-suggestions')).toBeTruthy();
    expect(screen.queryByTestId('academy-mission-explore-glossary:term-synthetic')).toBeNull();
    fireEvent.press(screen.getByTestId('academy-suggestion-glossary-suggestion:term-synthetic'));

    expect(await screen.findByTestId('academy-glossary-detail')).toBeTruthy();
    expect(screen.getByText('Synthetic glossary definition')).toBeTruthy();
    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      getAcademyProgressContentKey('synthetic-academy', '1.0'),
    );
    expect(progress.completedActivityIds).toEqual([]);
    expect(progress).not.toHaveProperty('exploredGlossaryTermIds');
  });

  it('shows an honest empty mission state when the published pack has no eligible content', async () => {
    const pack = createContentPack();
    pack.modules.forEach((module) => { module.status = 'draft'; });
    pack.lessons.forEach((lesson) => { lesson.status = 'draft'; });
    pack.activities.forEach((activity) => { activity.status = 'draft'; });
    pack.objectives?.forEach((objective) => { objective.status = 'draft'; });
    pack.glossaryTerms?.forEach((term) => { term.status = 'draft'; });
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack),
    );
    const screen = renderAcademy('academyMissions');

    expect(await screen.findByTestId('academy-missions-empty')).toBeTruthy();
    expect(screen.queryByTestId(/^academy-mission-/)).toBeNull();
    expect(screen.getByTestId('academy-missions-progress-link')).toBeTruthy();
  });

  it('searches published content locally, clears the query, and opens glossary results by stable ID', async () => {
    setLocale('en');
    const screen = renderAcademy();
    await screen.findByTestId('academy-open-search');
    fireEvent.press(screen.getByTestId('academy-open-search'));
    expect(await screen.findByTestId('academy-search-prompt')).toBeTruthy();

    fireEvent.changeText(screen.getByTestId('academy-search-input'), 'not a published term');
    expect(await screen.findByTestId('academy-search-empty')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-search-clear'));
    expect(await screen.findByTestId('academy-search-prompt')).toBeTruthy();

    fireEvent.changeText(screen.getByTestId('academy-search-input'), 'Synthetic alias');
    const result = await screen.findByTestId('academy-search-result-glossary:term-synthetic');
    expect(result.props.accessibilityLabel).toBe('Glossary: Synthetic glossary term');
    expect(screen.queryByText('Hidden draft term')).toBeNull();
    fireEvent.press(result);

    expect(await screen.findByTestId('academy-glossary-detail')).toBeTruthy();
    expect(screen.getByText('Synthetic glossary definition')).toBeTruthy();
  });

  it('distinguishes an empty published pack from a search with no matches', async () => {
    const pack = createContentPack();
    pack.modules.forEach((module) => { module.status = 'draft'; });
    pack.lessons.forEach((lesson) => { lesson.status = 'draft'; });
    pack.activities.forEach((activity) => { activity.status = 'draft'; });
    pack.objectives?.forEach((objective) => { objective.status = 'draft'; });
    pack.glossaryTerms?.forEach((term) => { term.status = 'draft'; });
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
    expect(progress.completedActivityIds).toContain('activity-hidden-answer');
    expect(progress).not.toHaveProperty('correctAnswers');
    const activityMission = buildAcademyMissions(createContentPack(), 'en')
      .find((mission) => mission.kind === 'activity' && mission.activityId === 'activity-hidden-answer');
    if (!activityMission) throw new Error('Expected published activity mission fixture');
    expect(getAcademyMissionStatus(activityMission, progress)).toBe('completed');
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
    expect(await screen.findByTestId('academy-glossary-detail')).toBeTruthy();
    expect(screen.getByText('Synthetic glossary definition')).toBeTruthy();

    screen.unmount();
    const missing = renderAcademy('academyGlossary', { termId: 'missing-term' });
    expect(missing.getAllByText('Ce terme publié est indisponible dans la langue sélectionnée.'))
      .toHaveLength(2);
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

  it('shows the empty learner catalogue for the actual bundled draft-only pack', async () => {
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockRestore();
    const screen = renderAcademy();
    expect(await screen.findByTestId('academy-empty-state')).toBeTruthy();
    expect(screen.queryByText('Comprendre les AES')).toBeNull();
    expect(screen.queryByText('Structure éducative en cours de préparation.')).toBeNull();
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
    expect(screen.getByText('Synthetic glossary definition')).toBeTruthy();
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

  it('resets ordering to the supplied order when retry is authorized', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-order-down-activity-ordering-order-a');
    fireEvent.press(screen.getByTestId('academy-order-down-activity-ordering-order-a'));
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

  it('reorders items using labeled tap controls', async () => {
    const screen = renderAcademy('academyLesson', {
      moduleId: 'module-synthetic-published',
      lessonId: 'lesson-b',
    });
    await screen.findByTestId('academy-order-down-activity-ordering-order-a');
    const down = screen.getByTestId('academy-order-down-activity-ordering-order-a');
    expect(down.props.accessibilityLabel).toBe('Descendre: Synthetic order A');
    fireEvent.press(down);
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
    expect(screen.getByText('Associez chaque élément de gauche à un élément distinct de droite.')).toBeTruthy();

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
    expect(screen.getByText('Associez chaque élément de gauche à un élément de droite ; un même élément de droite peut être réutilisé.'))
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
});
