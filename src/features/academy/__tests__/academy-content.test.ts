import {
  AcademyContentLoadError,
  BUNDLED_ACADEMY_CONTENT,
  filterActiveAcademyContent,
  loadBundledAcademy,
  loadPublishedAcademyContent,
  validateAcademyContent,
  validateLifecycleTransition,
} from '..';
import type {
  AcademyActivity,
  MatchingActivity,
  MatchingPairingPolicy,
  McqActivity,
  ScenarioBranchActivity,
  ScenarioNode,
} from '../activities';
import type {
  AcademyContentPack,
  AcademyLesson,
  AcademyModule,
  ContentLifecycle,
  LocalizedText,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from '../types';

const localized = (value: string): LocalizedText => ({
  fr: value,
  en: value,
  ar: value,
});

const evidence = (
  categories: ReviewEvidenceCategory[],
): PublicationReviewEvidence[] => categories.map((category) => ({
  category,
  reviewerReference: `reviewer-${category}`,
  reviewedAt: '2025-01-15',
  contentVersion: '1.0',
  status: 'approved',
}));

const reviewed = <T extends { status: ContentLifecycle }>(
  item: T,
  categories: ReviewEvidenceCategory[],
): T & { review: { version: string; publicationEvidence: PublicationReviewEvidence[] } } => ({
  ...item,
  review: { version: '1.0', publicationEvidence: evidence(categories) },
});

const activityEvidenceCategories: ReviewEvidenceCategory[] = [
  'technical',
  'editorial',
  'bilingual_linguistic',
  'nursing_educational',
];

const makeMcq = (
  id = 'activity-mcq',
  status: ContentLifecycle = 'draft',
): McqActivity => ({
  id,
  type: 'mcq',
  prompt: localized('Question'),
  feedback: localized('Feedback'),
  status,
  options: [
    { id: `${id}-option-a`, text: localized('Option A') },
    { id: `${id}-option-b`, text: localized('Option B') },
  ],
  correctOptionId: `${id}-option-b`,
});

const makePublishedPack = (): AcademyContentPack => {
  const activity: AcademyActivity = reviewed({
    ...makeMcq('published-activity', 'published'),
    contentCategory: 'educational',
  }, activityEvidenceCategories);
  const lesson: AcademyLesson = reviewed({
    id: 'published-lesson',
    moduleId: 'published-module',
    title: localized('Lesson'),
    learningObjectives: [],
    sections: [],
    activityIds: [activity.id],
    status: 'published',
    contentCategory: 'educational',
  }, activityEvidenceCategories);
  const module: AcademyModule = reviewed({
    id: 'published-module',
    title: localized('Module'),
    description: localized('Description'),
    learningObjectives: [],
    lessonIds: [lesson.id],
    status: 'published',
    contentCategory: 'educational',
  }, activityEvidenceCategories);
  return {
    id: 'test-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    modules: [module],
    lessons: [lesson],
    activities: [activity],
    status: 'published',
    review: { version: '1.0', publicationEvidence: evidence(['technical']) },
  };
};

const makePublishedMatchingPack = (
  pairingPolicy?: MatchingPairingPolicy,
): AcademyContentPack => {
  const pack = makePublishedPack();
  const matching: MatchingActivity = reviewed({
    id: 'published-matching',
    type: 'matching',
    prompt: localized('Synthetic matching prompt'),
    feedback: localized('Synthetic matching feedback'),
    status: 'published',
    contentCategory: 'educational',
    ...(pairingPolicy ? { pairingPolicy } : {}),
    leftItems: [
      { id: 'left-one', text: localized('Synthetic left one') },
      { id: 'left-two', text: localized('Synthetic left two') },
    ],
    rightItems: [
      { id: 'right-one', text: localized('Synthetic right one') },
      { id: 'right-two', text: localized('Synthetic right two') },
    ],
    correctPairs: [
      { leftId: 'left-one', rightId: 'right-one' },
      { leftId: 'left-two', rightId: 'right-two' },
    ],
  }, activityEvidenceCategories);
  pack.activities = [matching];
  pack.lessons[0] = { ...pack.lessons[0], activityIds: [matching.id] };
  return pack;
};

const makeScenario = (nodes: ScenarioNode[] = [{
  id: 'node-start',
  text: localized('Start'),
  choices: [{
    id: 'choice-continue',
    text: localized('Continue'),
    feedback: { outcome: localized('Outcome') },
    nextNodeId: 'node-end',
  }],
}, {
  id: 'node-end',
  text: localized('End'),
  choices: [],
  terminal: { state: 'completed', debrief: localized('Debrief') },
}]): ScenarioBranchActivity => ({
  id: 'activity-scenario',
  type: 'scenario_branch',
  prompt: localized('Question'),
  feedback: localized('Feedback'),
  status: 'draft',
  scenarioLabel: localized('Fictional scenario'),
  branches: [{
    id: 'legacy-start',
    label: localized('Legacy start'),
    outcomeText: localized('Legacy outcome'),
  }],
  initialBranchId: 'legacy-start',
  terminalBranchIds: ['legacy-start'],
  fictionalCase: true,
  initialNodeId: 'node-start',
  nodes,
});

describe('Academy static content foundation and publication boundary', () => {
  it('preserves the five-module Batch 4 draft pack and explicit planned lesson IDs', () => {
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(BUNDLED_ACADEMY_CONTENT.modules).toHaveLength(5);
    expect(BUNDLED_ACADEMY_CONTENT.lessons).toHaveLength(0);
    expect(BUNDLED_ACADEMY_CONTENT.modules[0].plannedLessonIds).toEqual(
      BUNDLED_ACADEMY_CONTENT.modules[0].lessonIds,
    );
    expect(loadBundledAcademy({ locale: 'ar' }).modules).toEqual([]);
  });

  it('returns only published items and strips unpublished pack entries for learners', () => {
    const pack = makePublishedPack();
    pack.modules.push(
      {
        ...BUNDLED_ACADEMY_CONTENT.modules[0],
        id: 'draft-module',
        lessonIds: [],
        plannedLessonIds: [],
      },
      {
        ...BUNDLED_ACADEMY_CONTENT.modules[1],
        id: 'review-module',
        status: 'under_clinical_review',
        lessonIds: [],
        plannedLessonIds: [],
      },
      {
        ...BUNDLED_ACADEMY_CONTENT.modules[2],
        id: 'withdrawn-module',
        status: 'withdrawn',
        lessonIds: [],
        plannedLessonIds: [],
      },
    );
    pack.activities.push(
      makeMcq('draft-activity'),
      makeMcq('review-activity', 'under_clinical_review'),
      makeMcq('withdrawn-activity', 'withdrawn'),
    );

    const result = loadPublishedAcademyContent(pack);
    expect(result.modules.map(({ id }) => id)).toEqual(['published-module']);
    expect(result.pack.modules.map(({ status }) => status)).toEqual(['published']);
    expect(result.pack.lessons.map(({ status }) => status)).toEqual(['published']);
    expect(result.pack.activities.map(({ status }) => status)).toEqual(['published']);
  });

  it('does not expose draft content through the existing bundled learner entry point', () => {
    const result = loadBundledAcademy();
    expect(result.pack.modules).toEqual([]);
    expect(result.pack.lessons).toEqual([]);
    expect(result.pack.activities).toEqual([]);
  });

  it('allows unresolved planned lesson placeholders only for draft modules', () => {
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    const pack = makePublishedPack();
    pack.modules[0] = {
      ...pack.modules[0],
      lessonIds: ['not-created'],
      plannedLessonIds: [],
    };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('references unresolved lesson not-created'))).toBe(true);
  });

  it('rejects duplicate IDs across modules, activities, objectives and sections', () => {
    const crossCollection = {
      ...BUNDLED_ACADEMY_CONTENT,
      activities: [makeMcq(BUNDLED_ACADEMY_CONTENT.modules[0].id)],
    };
    expect(validateAcademyContent(crossCollection).some((issue) =>
      issue.includes('duplicate content id'))).toBe(true);

    const module = {
      ...BUNDLED_ACADEMY_CONTENT.modules[0],
      lessonIds: ['lesson-with-duplicate-sections'],
      plannedLessonIds: [],
    };
    const lesson: AcademyLesson = {
      id: 'lesson-with-duplicate-sections',
      moduleId: module.id,
      title: localized('Lesson'),
      learningObjectives: [],
      sections: [
        { id: 'same-section', type: 'summary', body: localized('One'), status: 'draft' },
        { id: 'same-section', type: 'summary', body: localized('Two'), status: 'draft' },
      ],
      activityIds: [],
      status: 'draft',
    };
    const pack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      modules: [module],
      lessons: [lesson],
    };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('duplicate content id "same-section"'))).toBe(true);
  });

  it('rejects feedback missing any required locale', () => {
    const activity = { ...makeMcq(), feedback: { fr: 'Retour' } };
    const pack = { ...BUNDLED_ACADEMY_CONTENT, activities: [activity] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('missing required locale "en" for feedback'))).toBe(true);
  });

  it('requires explicit pairing policy before matching content can be approved or published', () => {
    const pack = makePublishedMatchingPack();
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('requires an explicit pairingPolicy'))).toBe(true);
    expect(() => loadPublishedAcademyContent(pack)).toThrow(AcademyContentLoadError);
  });

  it('accepts complete correct-pair coverage under either explicit matching policy', () => {
    expect(validateAcademyContent(makePublishedMatchingPack('one_to_one'))).toEqual([]);
    const reusablePack = makePublishedMatchingPack('right_reuse_allowed');
    const matching = reusablePack.activities[0];
    if (!matching || matching.type !== 'matching') throw new Error('fixture setup failed');
    matching.correctPairs[1].rightId = matching.correctPairs[0].rightId;
    expect(validateAcademyContent(reusablePack)).toEqual([]);
  });

  it('rejects incomplete, duplicate-left, and unknown matching references', () => {
    const incompletePack = makePublishedMatchingPack('right_reuse_allowed');
    const incomplete = incompletePack.activities[0];
    if (!incomplete || incomplete.type !== 'matching') throw new Error('fixture setup failed');
    incomplete.correctPairs.pop();
    expect(validateAcademyContent(incompletePack).some((issue) =>
      issue.includes('cover every left item exactly once'))).toBe(true);

    const duplicateLeftPack = makePublishedMatchingPack('right_reuse_allowed');
    const duplicateLeft = duplicateLeftPack.activities[0];
    if (!duplicateLeft || duplicateLeft.type !== 'matching') throw new Error('fixture setup failed');
    duplicateLeft.correctPairs[1].leftId = duplicateLeft.correctPairs[0].leftId;
    const duplicateIssues = validateAcademyContent(duplicateLeftPack);
    expect(duplicateIssues.some((issue) => issue.includes('duplicate left mapping'))).toBe(true);
    expect(duplicateIssues.some((issue) => issue.includes('cover every left item exactly once'))).toBe(true);

    const unknownPack = makePublishedMatchingPack('one_to_one');
    const unknown = unknownPack.activities[0];
    if (!unknown || unknown.type !== 'matching') throw new Error('fixture setup failed');
    unknown.correctPairs[0].rightId = 'unknown-right';
    expect(validateAcademyContent(unknownPack).some((issue) =>
      issue.includes('contains an unknown item'))).toBe(true);
  });

  it('rejects reused correct right items in one-to-one matching', () => {
    const pack = makePublishedMatchingPack('one_to_one');
    const matching = pack.activities[0];
    if (!matching || matching.type !== 'matching') throw new Error('fixture setup failed');
    matching.correctPairs[1].rightId = matching.correctPairs[0].rightId;
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('one_to_one matching cannot reuse'))).toBe(true);
  });

  it('keeps legacy draft matching without an explicit policy compatible', () => {
    const legacy = {
      id: 'legacy-draft-matching',
      type: 'matching' as const,
      prompt: localized('Synthetic legacy prompt'),
      feedback: localized('Synthetic legacy feedback'),
      status: 'draft' as const,
      leftItems: [{ id: 'legacy-left', text: localized('Synthetic left') }],
      rightItems: [{ id: 'legacy-right', text: localized('Synthetic right') }],
      correctPairs: [{ leftId: 'legacy-left', rightId: 'legacy-right' }],
    };
    expect(validateAcademyContent({
      ...BUNDLED_ACADEMY_CONTENT,
      activities: [legacy],
    })).toEqual([]);
  });

  it('validates retry-policy values and defaults missing policy to valid legacy content', () => {
    const pack = makePublishedPack();
    expect(validateAcademyContent(pack)).toEqual([]);
    const activity = pack.activities[0];
    Object.assign(activity, { retryPolicy: { allowRetry: 'yes' } });
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('retryPolicy.allowRetry must be a boolean'))).toBe(true);
  });

  it('validates the additive scenario retry policy without requiring one for existing scenarios', () => {
    const scenario = makeScenario();
    const pack = { ...BUNDLED_ACADEMY_CONTENT, activities: [scenario] };
    expect(validateAcademyContent(pack)).toEqual([]);
    scenario.retryPolicy = { allowRetry: false };
    expect(validateAcademyContent(pack)).toEqual([]);
    Object.assign(scenario, { retryPolicy: { allowRetry: 'yes' } });
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('retryPolicy.allowRetry must be a boolean'))).toBe(true);
  });

  it('validates stable per-option feedback references and publishable locale completeness', () => {
    const validPack = makePublishedPack();
    const validActivity = validPack.activities[0];
    if (!validActivity || validActivity.type !== 'mcq') throw new Error('fixture setup failed');
    validActivity.optionFeedback = [{
      optionId: validActivity.options[0].id,
      explanation: localized('Synthetic option explanation'),
    }];
    expect(validateAcademyContent(validPack)).toEqual([]);

    const unknownPack = makePublishedPack();
    const unknownActivity = unknownPack.activities[0];
    if (!unknownActivity || unknownActivity.type !== 'mcq') throw new Error('fixture setup failed');
    unknownActivity.optionFeedback = [{
      optionId: 'unknown-option',
      explanation: localized('Synthetic explanation'),
    }];
    expect(validateAcademyContent(unknownPack).some((issue) =>
      issue.includes('optionFeedback references unknown option'))).toBe(true);

    const incompletePack = makePublishedPack();
    const incompleteActivity = incompletePack.activities[0];
    if (!incompleteActivity || incompleteActivity.type !== 'mcq') throw new Error('fixture setup failed');
    incompleteActivity.optionFeedback = [{
      optionId: incompleteActivity.options[0].id,
      explanation: { fr: 'Synthetic explanation' },
    }];
    const issues = validateAcademyContent(incompletePack);
    expect(issues.some((issue) => issue.includes('missing required locale "en" for optionFeedback'))).toBe(true);
    expect(issues.some((issue) => issue.includes('missing required locale "ar" for optionFeedback'))).toBe(true);
  });

  it('requires category-appropriate publication evidence', () => {
    const pack = makePublishedPack();
    pack.modules[0] = {
      ...pack.modules[0],
      review: { version: '1.0' },
    };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('published-module: missing required nursing_educational'))).toBe(true);
  });

  it('validates a deterministic scenario graph with resolved choices and terminal debrief', () => {
    const pack = { ...BUNDLED_ACADEMY_CONTENT, activities: [makeScenario()] };
    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('rejects unreachable scenario nodes', () => {
    const nodes = [
      ...(makeScenario().nodes ?? []),
      {
        id: 'node-unreachable',
        text: localized('Unused'),
        choices: [],
        terminal: { state: 'completed' as const, debrief: localized('Unused debrief') },
      },
    ];
    const pack = { ...BUNDLED_ACADEMY_CONTENT, activities: [makeScenario(nodes)] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('scenario node "node-unreachable" is unreachable'))).toBe(true);
  });

  it('rejects cyclic scenario graphs', () => {
    const nodes: ScenarioNode[] = [{
      id: 'node-start',
      text: localized('Start'),
      choices: [{
        id: 'choice-forward',
        text: localized('Forward'),
        feedback: { rationale: localized('Reason') },
        nextNodeId: 'node-loop',
      }],
    }, {
      id: 'node-loop',
      text: localized('Loop'),
      choices: [{
        id: 'choice-back',
        text: localized('Back'),
        feedback: { rationale: localized('Reason') },
        nextNodeId: 'node-start',
      }],
    }];
    const pack = { ...BUNDLED_ACADEMY_CONTENT, activities: [makeScenario(nodes)] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('scenario graph must be acyclic'))).toBe(true);
  });

  it('rejects missing terminal debrief locales and unknown choice destinations', () => {
    const nodes = makeScenario().nodes ?? [];
    nodes[0].choices[0].nextNodeId = 'missing-node';
    const terminal = nodes[1].terminal;
    if (terminal) terminal.debrief = { fr: 'Debrief' };
    const pack = { ...BUNDLED_ACADEMY_CONTENT, activities: [makeScenario(nodes)] };
    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) => issue.includes('unknown nextNodeId'))).toBe(true);
    expect(issues.some((issue) => issue.includes('terminal.debrief'))).toBe(true);
  });

  it('validates objective module, lesson and assessment relationships', () => {
    const activity = makeMcq();
    const module: AcademyModule = {
      ...BUNDLED_ACADEMY_CONTENT.modules[0],
      lessonIds: ['objective-lesson'],
      plannedLessonIds: [],
      objectiveIds: ['objective-1'],
    };
    const lesson: AcademyLesson = {
      id: 'objective-lesson',
      moduleId: module.id,
      title: localized('Lesson'),
      learningObjectives: [],
      objectiveIds: ['objective-1'],
      sections: [{ id: 'objective-section', type: 'learning_objective', objectiveId: 'objective-1', status: 'draft' }],
      activityIds: [activity.id],
      status: 'draft',
    };
    const pack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      modules: [module],
      lessons: [lesson],
      activities: [activity],
      objectives: [{
        id: 'objective-1',
        statement: localized('Demonstrate the objective'),
        cognitiveLevel: 'apply',
        moduleId: module.id,
        lessonId: lesson.id,
        assessmentActivityIds: [activity.id],
        status: 'draft',
      }],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
    pack.objectives![0] = { ...pack.objectives![0], assessmentActivityIds: ['unknown-activity'] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('references unknown assessment activity'))).toBe(true);
  });

  it('validates glossary and source relationships without embedding learner state', () => {
    const activity = {
      ...makeMcq(),
      feedbackSpec: {
        rationale: localized('Rationale'),
        glossaryTermIds: ['term-1'],
        sourceReferenceIds: ['source-1'],
      },
    };
    const pack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      activities: [activity],
      sourceReferences: [{
        id: 'source-1',
        title: 'Synthetic reference',
        evidenceClassification: 'technical',
      }],
      glossaryTerms: [{
        id: 'term-1',
        term: localized('Synthetic term'),
        definition: localized('Synthetic definition'),
        status: 'draft',
      }],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
    pack.glossaryTerms = [];
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('references unknown glossary term term-1'))).toBe(true);
  });

  it('accepts optional HTTPS source links and rejects unsafe external URL schemes', () => {
    const pack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      sourceReferences: [{
        id: 'source-url-synthetic',
        title: 'Synthetic source title',
        evidenceClassification: 'other',
        url: 'https://example.test/resource',
      }],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
    pack.sourceReferences![0].url = 'javascript:alert(1)';
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('source url must be a valid HTTPS URL'))).toBe(true);
  });

  it('does not require clinical approval for neutral technical content', () => {
    const pack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      status: 'published',
      version: '1.0',
      review: { version: '1.0', publicationEvidence: evidence(['technical']) },
      modules: [],
      lessons: [],
      activities: [],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('requires clinical boundaries and clinical approval only for clinical content', () => {
    const clinicalActivity = {
      ...makeMcq('synthetic-clinical-activity'),
      contentCategory: 'clinical' as const,
      feedbackSpec: { rationale: localized('Synthetic rationale') },
    };
    const draftPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      activities: [clinicalActivity],
    };
    expect(validateAcademyContent(draftPack).some((issue) =>
      issue.includes('feedback.clinicalBoundary'))).toBe(true);

    const pack = makePublishedPack();
    const activity = pack.activities[0] as McqActivity;
    pack.activities[0] = {
      ...activity,
      contentCategory: 'clinical',
      feedbackSpec: { clinicalBoundary: localized('Synthetic boundary') },
      review: {
        ...activity.review!,
        sourceReferences: ['synthetic-source'],
      },
    };
    pack.sourceReferences = [{
      id: 'synthetic-source',
      title: 'Synthetic source',
      evidenceClassification: 'other',
    }];
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('missing required clinical publication evidence'))).toBe(true);
  });

  it('preserves all six Batch 4 activity contracts', () => {
    const activities: AcademyActivity[] = [
      makeMcq(),
      {
        id: 'activity-boolean',
        type: 'true_false',
        prompt: localized('Question'),
        feedback: localized('Feedback'),
        status: 'draft',
        correctAnswer: true,
        trueLabel: localized('True'),
        falseLabel: localized('False'),
      },
      {
        id: 'activity-multi',
        type: 'multi_select',
        prompt: localized('Question'),
        feedback: localized('Feedback'),
        status: 'draft',
        options: [{ id: 'multi-a', text: localized('A') }],
        correctOptionIds: ['multi-a'],
      },
      {
        id: 'activity-order',
        type: 'ordering',
        prompt: localized('Question'),
        feedback: localized('Feedback'),
        status: 'draft',
        items: [{ id: 'order-a', text: localized('A') }],
        correctOrder: ['order-a'],
      },
      {
        id: 'activity-match',
        type: 'matching',
        prompt: localized('Question'),
        feedback: localized('Feedback'),
        status: 'draft',
        leftItems: [{ id: 'match-left', text: localized('Left') }],
        rightItems: [{ id: 'match-right', text: localized('Right') }],
        correctPairs: [{ leftId: 'match-left', rightId: 'match-right' }],
      },
      makeScenario(),
    ];
    const pack = { ...BUNDLED_ACADEMY_CONTENT, activities };
    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('rejects invalid activity answers and reports loader validation failures', () => {
    const invalid = { ...makeMcq(), correctOptionId: 'missing' };
    const pack = { ...BUNDLED_ACADEMY_CONTENT, activities: [invalid] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('correctOptionId'))).toBe(true);
    expect(() => filterActiveAcademyContent(pack)).toThrow();
    expect(() => loadPublishedAcademyContent(pack)).toThrow(AcademyContentLoadError);
  });

  it('validates lifecycle transitions', () => {
    expect(validateLifecycleTransition('draft', 'under_clinical_review')).toBe(true);
    expect(validateLifecycleTransition('approved', 'published')).toBe(true);
    expect(validateLifecycleTransition('published', 'draft')).toBe(false);
    expect(validateLifecycleTransition('unknown', 'published')).toBe(false);
  });
});
