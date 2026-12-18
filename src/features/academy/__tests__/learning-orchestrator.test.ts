import {
  EMPTY_ACADEMY_PROGRESS,
  getAcademyProgressContentKey,
  type AcademyProgressSnapshot,
} from '../learner-progress';
import {
  createEmptyObjectiveProgress,
  type ObjectiveProgress,
} from '../learning-engine';
import {
  selectNextLearningStep,
  type LearningStepRecommendation,
} from '../learning-orchestrator';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import type {
  AcademyActivity,
  ScenarioBranchActivity,
} from '../activities';
import type { AcademyContentPack, AcademyLesson } from '../types';

const localized = (fr: string, en: string, ar: string) => ({ fr, en, ar });

function createMultiActivityPack(): {
  pack: AcademyContentPack;
  lesson: AcademyLesson;
  first: AcademyActivity;
  second: AcademyActivity;
} {
  const pack = PREVIEW_ACADEMY_CONTENT;
  const lesson = pack.lessons.find((item) => item.id === 'preview-lesson-identify');
  const objective = pack.objectives?.find((item) => item.id === 'preview-objective-identify');
  const original = pack.activities.find((item) => item.id === 'preview-activity-identify');
  if (!lesson || !objective || !original) {
    throw new Error('The published synthetic preview activity fixture is incomplete.');
  }

  const first: AcademyActivity = { ...original, objectiveIds: [objective.id] };
  const second: AcademyActivity = {
    ...original,
    id: 'preview-activity-identify-followup',
    prompt: localized('Question de suivi', 'Follow-up question', 'سؤال متابعة'),
    objectiveIds: [objective.id],
  };
  const sequence = lesson.learningSequence ?? [
    ...lesson.sections.map(({ id }) => ({ type: 'section' as const, id })),
    ...lesson.activityIds.map((id) => ({ type: 'activity' as const, id })),
  ];
  const updatedLesson: AcademyLesson = {
    ...lesson,
    activityIds: [...lesson.activityIds, second.id],
    learningSequence: [...sequence, { type: 'activity', id: second.id }],
  };
  const updatedObjective = {
    ...objective,
    assessmentActivityIds: [...objective.assessmentActivityIds, second.id],
  };
  return {
    pack: {
      ...pack,
      lessons: pack.lessons.map((item) => item.id === lesson.id ? updatedLesson : item),
      activities: [...pack.activities.map((item) => item.id === first.id ? first : item), second],
      objectives: pack.objectives?.map((item) =>
        item.id === objective.id ? updatedObjective : item),
    },
    lesson: updatedLesson,
    first,
    second,
  };
}

function createScenarioPack(): {
  pack: AcademyContentPack;
  lesson: AcademyLesson;
  scenario: ScenarioBranchActivity;
  next: AcademyActivity;
} {
  const fixture = createMultiActivityPack();
  const scenario: ScenarioBranchActivity = {
    id: fixture.first.id,
    type: 'scenario_branch',
    prompt: localized('Scénario fictif', 'Fictional scenario', 'سيناريو افتراضي'),
    feedback: localized('Retour', 'Feedback', 'ملاحظات'),
    scenarioLabel: localized('Cas fictif', 'Fictional case', 'حالة افتراضية'),
    branches: [{
      id: 'synthetic-terminal',
      label: localized('Terminé', 'Complete', 'مكتمل'),
      outcomeText: localized('Fin', 'End', 'النهاية'),
    }],
    initialBranchId: 'synthetic-terminal',
    terminalBranchIds: ['synthetic-terminal'],
    fictionalCase: true,
    status: 'published',
  };
  const next = {
    ...fixture.second,
    objectiveIds: undefined,
  };
  return {
    pack: {
      ...fixture.pack,
      activities: fixture.pack.activities.map((activity) =>
        activity.id === scenario.id
          ? scenario
          : activity.id === next.id
            ? next
            : activity),
      objectives: fixture.pack.objectives?.map((objective) =>
        objective.id === 'preview-objective-identify'
          ? { ...objective, assessmentActivityIds: [fixture.second.id] }
          : objective),
    },
    lesson: {
      ...fixture.lesson,
      objectiveIds: [],
    },
    scenario,
    next,
  };
}

function progressWith(
  overrides: Partial<AcademyProgressSnapshot> = {},
): AcademyProgressSnapshot {
  return { ...EMPTY_ACADEMY_PROGRESS, ...overrides };
}

function recommendation(
  pack: AcademyContentPack,
  lesson: AcademyLesson,
  progress: AcademyProgressSnapshot,
  nowIso = '2026-04-05T10:00:00.000Z',
): LearningStepRecommendation | null {
  return selectNextLearningStep({
    pack,
    lesson,
    progressContentKey: getAcademyProgressContentKey(pack.id, pack.version),
    progress,
    nowIso,
  });
}

function observedObjective(revisionDueAt: string): ObjectiveProgress {
  return {
    ...createEmptyObjectiveProgress('preview-objective-identify'),
    state: 'correct_response_observed',
    attemptCount: 1,
    correctCount: 1,
    lastOutcome: 'correct',
    lastAttemptAt: '2026-04-01T10:00:00.000Z',
    revisionDueAt,
  };
}

describe('session-local learning orchestration', () => {
  it('starts with the first published activity in authored order', () => {
    const { pack, lesson, first } = createMultiActivityPack();
    const result = recommendation(pack, lesson, EMPTY_ACADEMY_PROGRESS);

    expect(result).toMatchObject({
      activityId: first.id,
      reason: 'next_in_sequence',
      kind: 'continue',
    });
    expect(first.prompt.fr).toBe('Une difficulté précise est plus facile à réviser qu’une impression générale.');
    expect(first.prompt.ar).toBe('الصعوبة المحددة أسهل للمراجعة من الانطباع العام.');
  });

  it('offers an authored same-objective activity after the latest incorrect response without altering evidence', () => {
    const { pack, lesson, first, second } = createMultiActivityPack();
    const progress = progressWith({
      completedActivityIds: [first.id],
      activityOutcomes: { [first.id]: 'incorrect' },
      firstAttemptOutcomes: { [first.id]: { outcome: 'correct', hintUsed: false } },
      retryOutcomes: { [first.id]: [{ outcome: 'incorrect', hintUsed: false }] },
    });
    const before = {
      firstAttemptOutcomes: { ...progress.firstAttemptOutcomes },
      retryOutcomes: { ...progress.retryOutcomes },
      activityOutcomes: { ...progress.activityOutcomes },
    };
    const result = recommendation(pack, lesson, progress);

    expect(result).toMatchObject({
      activityId: second.id,
      objectiveId: 'preview-objective-identify',
      reason: 'after_incorrect_response',
    });
    expect(progress.firstAttemptOutcomes[first.id].outcome).toBe('correct');
    expect({
      firstAttemptOutcomes: progress.firstAttemptOutcomes,
      retryOutcomes: progress.retryOutcomes,
      activityOutcomes: progress.activityOutcomes,
    }).toEqual(before);
  });

  it('does not route on one incorrect response when objective links are absent or contradictory', () => {
    const { pack, lesson, first, second } = createMultiActivityPack();
    const withoutObjective = {
      ...pack,
      objectives: [],
      activities: pack.activities.map((activity) =>
        activity.id === first.id || activity.id === second.id
          ? { ...activity, objectiveIds: undefined }
          : activity),
    };
    const progress = progressWith({
      completedActivityIds: [first.id],
      activityOutcomes: { [first.id]: 'incorrect' },
    });
    expect(recommendation(withoutObjective, lesson, progress)).toMatchObject({
      activityId: second.id,
      reason: 'next_in_sequence',
    });
    const contradictoryObjective = {
      ...pack,
      objectives: pack.objectives?.map((objective) =>
        objective.id === 'preview-objective-identify'
          ? { ...objective, lessonId: 'preview-lesson-retrieve' }
          : objective),
    };
    expect(recommendation(contradictoryObjective, lesson, progress)).toMatchObject({
      activityId: second.id,
      reason: 'next_in_sequence',
    });
  });

  it('uses the latest response while retaining the historical first attempt', () => {
    const { pack, lesson, first, second } = createMultiActivityPack();
    const progress = progressWith({
      completedActivityIds: [first.id],
      activityOutcomes: { [first.id]: 'correct' },
      firstAttemptOutcomes: { [first.id]: { outcome: 'incorrect', hintUsed: false } },
      retryOutcomes: { [first.id]: [{ outcome: 'correct', hintUsed: false }] },
    });
    expect(recommendation(pack, lesson, progress)).toMatchObject({
      activityId: second.id,
      reason: 'next_in_sequence',
    });
    expect(progress.firstAttemptOutcomes[first.id].outcome).toBe('incorrect');
  });

  it('treats hint use as optional evidence and does not infer a learner state', () => {
    const { pack, lesson, first, second } = createMultiActivityPack();
    const progress = progressWith({
      completedActivityIds: [first.id],
      activityOutcomes: { [first.id]: 'correct' },
      firstAttemptOutcomes: { [first.id]: { outcome: 'correct', hintUsed: true } },
    });
    expect(recommendation(pack, lesson, progress)).toMatchObject({
      activityId: second.id,
      reason: 'after_hint',
    });
  });

  it('continues after ungraded scenario participation without treating it as correctness evidence', () => {
    const { pack, lesson, scenario, next } = createScenarioPack();
    const progress = progressWith({
      completedActivityIds: [scenario.id],
      activityOutcomes: { [scenario.id]: 'ungraded' },
      firstAttemptOutcomes: { [scenario.id]: { outcome: 'ungraded', hintUsed: false } },
    });
    expect(recommendation(pack, lesson, progress)).toMatchObject({
      activityId: next.id,
      reason: 'after_ungraded_participation',
    });
  });

  it('offers an optional revisit only when the existing session reminder is due', () => {
    const { pack, lesson, first, second } = createMultiActivityPack();
    const progress = progressWith({
      completedActivityIds: [first.id],
      activityOutcomes: { [first.id]: 'correct' },
      objectiveProgress: {
        'preview-objective-identify': observedObjective('2026-04-04T10:00:00.000Z'),
      },
    });
    expect(recommendation(pack, lesson, progress)).toMatchObject({
      activityId: first.id,
      objectiveId: 'preview-objective-identify',
      reason: 'revision_due',
      kind: 'revisit',
    });
    expect(recommendation(pack, lesson, {
      ...progress,
      objectiveProgress: {
        'preview-objective-identify': observedObjective('2026-04-06T10:00:00.000Z'),
      },
    })).toMatchObject({
      activityId: second.id,
      reason: 'next_in_sequence',
      kind: 'continue',
    });
  });

  it('does not recommend missing activities, completed work, or evidence from another content version', () => {
    const { pack, lesson, first } = createMultiActivityPack();
    const onlyFirstActivity = {
      ...pack,
      activities: pack.activities.filter((activity) => activity.id !== 'preview-activity-identify-followup'),
    };
    expect(recommendation(onlyFirstActivity, lesson, progressWith({
      completedActivityIds: [first.id],
    }))).toBeNull();
    expect(recommendation(pack, lesson, progressWith({
      completedActivityIds: [first.id, 'preview-activity-identify-followup'],
    }))).toBeNull();
    expect(selectNextLearningStep({
      pack: { ...pack, version: 'preview-2' },
      lesson,
      progressContentKey: getAcademyProgressContentKey(pack.id, pack.version),
      progress: EMPTY_ACADEMY_PROGRESS,
      nowIso: '2026-04-05T10:00:00.000Z',
    })).toBeNull();
  });

  it('rejects invalid current-time input rather than returning a success-shaped fallback', () => {
    const { pack, lesson } = createMultiActivityPack();
    expect(() => recommendation(pack, lesson, EMPTY_ACADEMY_PROGRESS, 'not-a-date'))
      .toThrow('A valid ISO timestamp is required');
  });
});
