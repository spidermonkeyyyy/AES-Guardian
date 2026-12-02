import type { AcademyActivity } from '../activities';
import type { AcademyContentPack } from '../types';
import {
  buildAcademyLearningSuggestions,
  buildAcademyMissions,
  getAcademyMissionStatus,
} from '../missions';
import {
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';

const localized = (value: string) => ({ fr: value, en: value, ar: `عربي ${value}` });

function createMissionPack(): AcademyContentPack {
  const moduleId = 'module-a';
  const lessonId = 'lesson-a';
  const activity: AcademyActivity = {
    id: 'activity-a',
    type: 'mcq',
    prompt: localized('Synthetic activity prompt'),
    feedback: localized('Synthetic feedback'),
    status: 'published',
    options: [{ id: 'option-a', text: localized('Synthetic option') }],
    correctOptionId: 'option-a',
  };
  const scenario: AcademyActivity = {
    id: 'scenario-a',
    type: 'scenario_branch',
    prompt: localized('Synthetic scenario prompt'),
    feedback: localized('Synthetic scenario feedback'),
    scenarioLabel: localized('Synthetic fictional scenario'),
    status: 'published',
    branches: [],
    initialBranchId: 'initial',
    terminalBranchIds: ['terminal'],
  };
  return {
    id: 'synthetic-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    status: 'published',
    modules: [
      {
        id: moduleId,
        title: localized('Synthetic module'),
        description: localized('Synthetic description'),
        learningObjectives: [],
        lessonIds: [lessonId],
        status: 'published',
      },
      {
        id: 'draft-module',
        title: localized('Draft module'),
        description: localized('Draft description'),
        learningObjectives: [],
        lessonIds: ['draft-lesson'],
        status: 'draft',
      },
    ],
    lessons: [
      {
        id: lessonId,
        moduleId,
        title: localized('Synthetic lesson'),
        learningObjectives: [],
        sections: [],
        activityIds: [activity.id, scenario.id],
        status: 'published',
      },
      {
        id: 'draft-lesson',
        moduleId: 'draft-module',
        title: localized('Draft lesson'),
        learningObjectives: [],
        sections: [],
        activityIds: [],
        status: 'draft',
      },
    ],
    activities: [activity, scenario],
    glossaryTerms: [
      {
        id: 'term-a',
        term: localized('Synthetic term'),
        definition: localized('Synthetic definition'),
        status: 'published',
      },
      {
        id: 'draft-term',
        term: localized('Draft term'),
        definition: localized('Draft definition'),
        status: 'draft',
      },
    ],
  };
}

describe('content-driven Academy missions', () => {
  beforeEach(() => {
    useAcademyProgressStore.getState().clearSession();
  });

  it('creates stable localized missions only from published linked content', () => {
    const missions = buildAcademyMissions(createMissionPack(), 'en');
    expect(missions.map(({ kind }) => kind)).toEqual(['module', 'lesson', 'activity', 'scenario']);
    expect(missions.map(({ id }) => id)).toEqual([
      'discover-module:module-a',
      'complete-lesson:lesson-a',
      'submit-activity:activity-a',
      'complete-scenario:scenario-a',
    ]);
    expect(missions.map(({ resourceTitle }) => resourceTitle)).not.toContain('Draft module');
    expect(buildAcademyLearningSuggestions(createMissionPack(), 'en')).toEqual([
      {
        id: 'glossary-suggestion:term-a',
        kind: 'glossary',
        termId: 'term-a',
        resourceTitle: 'Synthetic term',
      },
    ]);
    expect(buildAcademyLearningSuggestions(createMissionPack(), 'en')
      .map(({ resourceTitle }) => resourceTitle)).not.toContain('Draft term');
  });

  it('requires educational activity engagement for module and lesson completion', () => {
    const pack = createMissionPack();
    const missions = buildAcademyMissions(pack, 'fr');
    const key = getAcademyProgressContentKey(pack.id, pack.version);
    const actions = useAcademyProgressStore.getState();
    actions.markModuleViewed(key, 'module-a');

    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getAcademyMissionStatus(missions[0], progress)).toBe('not_started');
    expect(getAcademyMissionStatus(missions[1], progress)).toBe('not_started');
    expect(getAcademyMissionStatus(missions[2], progress)).toBe('not_started');
    expect(getAcademyMissionStatus(missions[3], progress)).toBe('not_started');

    actions.markLessonOpened(key, 'lesson-a');
    actions.markActivityAttempted(key, 'scenario-a');
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getAcademyMissionStatus(missions[0], progress)).toBe('in_progress');
    expect(getAcademyMissionStatus(missions[1], progress)).toBe('in_progress');
    expect(getAcademyMissionStatus(missions[2], progress)).toBe('not_started');
    expect(getAcademyMissionStatus(missions[3], progress)).toBe('in_progress');

    // Submitting the published activity completes it regardless of answer correctness.
    actions.markActivityCompleted(key, 'activity-a');
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getAcademyMissionStatus(missions[0], progress)).toBe('completed');
    expect(getAcademyMissionStatus(missions[1], progress)).toBe('in_progress');
    expect(getAcademyMissionStatus(missions[2], progress)).toBe('completed');
    expect(getAcademyMissionStatus(missions[3], progress)).toBe('in_progress');
    expect(progress).not.toHaveProperty('correctAnswers');

    actions.markScenarioCompleted(key, 'scenario-a');
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getAcademyMissionStatus(missions[1], progress)).toBe('completed');
    expect(getAcademyMissionStatus(missions[3], progress)).toBe('completed');
  });

  it('builds localized missions in FR, EN, and AR without falling back across locales', () => {
    const pack = createMissionPack();
    expect(buildAcademyMissions(pack, 'fr')[0]?.resourceTitle).toBe('Synthetic module');
    expect(buildAcademyMissions(pack, 'en')[0]?.resourceTitle).toBe('Synthetic module');
    expect(buildAcademyMissions(pack, 'ar')[0]?.resourceTitle).toBe('عربي Synthetic module');
    expect(buildAcademyLearningSuggestions(pack, 'ar')[0]?.resourceTitle).toBe('عربي Synthetic term');
    delete pack.modules[0].title.ar;
    delete pack.lessons[0].title.ar;
    if (pack.glossaryTerms?.[0]) {
      delete pack.glossaryTerms[0].term.ar;
      delete pack.glossaryTerms[0].definition.ar;
    }
    for (const activity of pack.activities) {
      delete activity.prompt.ar;
      if (activity.type === 'scenario_branch') delete activity.scenarioLabel.ar;
    }
    expect(buildAcademyMissions(pack, 'ar')).toEqual([]);
    expect(buildAcademyLearningSuggestions(pack, 'ar')).toEqual([]);
    expect(buildAcademyMissions({ ...pack, modules: [], lessons: [], activities: [], glossaryTerms: [] }, 'fr'))
      .toEqual([]);
  });

  it('excludes draft and unpublished linked activities and clears derived completion on reset', () => {
    const pack = createMissionPack();
    const unpublishedStatuses: AcademyActivity['status'][] = [
      'draft',
      'under_clinical_review',
      'approved',
      'withdrawn',
    ];
    const unpublishedActivities: AcademyActivity[] = unpublishedStatuses.map((status, index) => ({
      ...pack.activities[0]!,
      id: `unpublished-activity-${index}`,
      status,
    }));
    pack.activities.push(...unpublishedActivities);
    pack.lessons[0]!.activityIds.push(...unpublishedActivities.map(({ id }) => id));
    const mission = buildAcademyMissions(pack, 'en')[0];
    const key = getAcademyProgressContentKey(pack.id, pack.version);
    useAcademyProgressStore.getState().markModuleViewed(key, 'module-a');
    for (const activity of unpublishedActivities) {
      useAcademyProgressStore.getState().markActivityCompleted(key, activity.id);
    }
    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getAcademyMissionStatus(mission, progress)).toBe('not_started');

    useAcademyProgressStore.getState().markActivityCompleted(key, 'activity-a');
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getAcademyMissionStatus(mission, progress)).toBe('completed');

    useAcademyProgressStore.getState().clearSession();
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getAcademyMissionStatus(mission, progress)).toBe('not_started');
  });
});
