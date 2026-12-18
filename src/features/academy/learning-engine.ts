import type { AcademyLearningState } from './types';

export type AssessmentOutcome = 'correct' | 'incorrect';

export interface ObjectiveProgress {
  objectiveId: string;
  state: AcademyLearningState;
  attemptCount: number;
  correctCount: number;
  incorrectCount: number;
  successfulRevisionCount: number;
  revisionDueAt: string | null;
  lastOutcome: AssessmentOutcome | null;
  lastAttemptAt: string | null;
}

export interface RevisionRecommendation {
  objectiveId: string;
  dueAt: string;
  reason: 'incorrect' | 'weak_objective' | 'scheduled';
}

export interface AcademyRevisionConfig {
  intervalsDays: readonly number[];
}

export const DEFAULT_ACADEMY_REVISION_CONFIG: AcademyRevisionConfig = {
  intervalsDays: [1, 3, 7, 21],
};

export function createEmptyObjectiveProgress(objectiveId: string): ObjectiveProgress {
  return {
    objectiveId,
    state: 'not_started',
    attemptCount: 0,
    correctCount: 0,
    incorrectCount: 0,
    successfulRevisionCount: 0,
    revisionDueAt: null,
    lastOutcome: null,
    lastAttemptAt: null,
  };
}

export function addUtcDays(isoDate: string, days: number): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) throw new Error('A valid ISO timestamp is required.');
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString();
}

function firstRevisionInterval(config: AcademyRevisionConfig): number {
  return config.intervalsDays[0] ?? 1;
}

export function recordObjectiveAssessment(
  current: ObjectiveProgress,
  outcome: AssessmentOutcome,
  attemptedAt: string,
  config: AcademyRevisionConfig = DEFAULT_ACADEMY_REVISION_CONFIG,
): ObjectiveProgress {
  const revisionDueAt = current.revisionDueAt ??
    addUtcDays(attemptedAt, firstRevisionInterval(config));
  if (outcome === 'incorrect') {
    return {
      ...current,
      state: 'in_progress',
      attemptCount: current.attemptCount + 1,
      incorrectCount: current.incorrectCount + 1,
      revisionDueAt: current.revisionDueAt ?? revisionDueAt,
      lastOutcome: outcome,
      lastAttemptAt: attemptedAt,
    };
  }

  return {
    ...current,
    state: 'correct_response_observed',
    attemptCount: current.attemptCount + 1,
    correctCount: current.correctCount + 1,
    revisionDueAt,
    lastOutcome: outcome,
    lastAttemptAt: attemptedAt,
  };
}

export function markObjectiveRevisionCompleted(
  current: ObjectiveProgress,
  outcome: AssessmentOutcome,
  attemptedAt: string,
  config: AcademyRevisionConfig = DEFAULT_ACADEMY_REVISION_CONFIG,
): ObjectiveProgress {
  if (outcome === 'incorrect') {
    return {
      ...current,
      state: 'in_progress',
      attemptCount: current.attemptCount + 1,
      incorrectCount: current.incorrectCount + 1,
      successfulRevisionCount: 0,
      revisionDueAt: addUtcDays(attemptedAt, firstRevisionInterval(config)),
      lastOutcome: outcome,
      lastAttemptAt: attemptedAt,
    };
  }

  const successfulRevisionCount = current.successfulRevisionCount + 1;
  const intervalIndex = Math.min(successfulRevisionCount, config.intervalsDays.length - 1);
  const interval = config.intervalsDays[intervalIndex] ??
    config.intervalsDays[config.intervalsDays.length - 1] ??
    firstRevisionInterval(config);
  return {
    ...current,
    state: 'correct_response_observed',
    attemptCount: current.attemptCount + 1,
    correctCount: current.correctCount + 1,
    successfulRevisionCount,
    revisionDueAt: addUtcDays(attemptedAt, interval),
    lastOutcome: outcome,
    lastAttemptAt: attemptedAt,
  };
}

export function isWeakObjective(progress: ObjectiveProgress): boolean {
  return progress.incorrectCount > 0 &&
    (progress.incorrectCount >= progress.correctCount ||
      progress.state === 'in_progress');
}

export function getObjectiveDisplayState(
  progress: ObjectiveProgress,
  nowIso: string,
): AcademyLearningState {
  if (!progress.revisionDueAt || !progress.lastOutcome) return progress.state;
  const dueTime = new Date(progress.revisionDueAt).getTime();
  const nowTime = new Date(nowIso).getTime();
  if (Number.isNaN(dueTime) || Number.isNaN(nowTime)) {
    throw new Error('A valid ISO timestamp is required.');
  }
  return dueTime <= nowTime ? 'due_for_revision' : progress.state;
}

export function getRevisionRecommendations(
  progressByObjective: Readonly<Record<string, ObjectiveProgress>>,
  nowIso: string,
  includeUpcoming = false,
): RevisionRecommendation[] {
  const now = new Date(nowIso).getTime();
  if (Number.isNaN(now)) throw new Error('A valid ISO timestamp is required.');
  return Object.values(progressByObjective)
    .flatMap((progress): RevisionRecommendation[] => {
      if (progress.lastOutcome === 'incorrect') {
        const dueAt = progress.revisionDueAt ?? nowIso;
        return [{ objectiveId: progress.objectiveId, dueAt, reason: 'incorrect' }];
      }
      if (isWeakObjective(progress)) {
        const dueAt = progress.revisionDueAt ?? nowIso;
        return [{ objectiveId: progress.objectiveId, dueAt, reason: 'weak_objective' }];
      }
      if (progress.revisionDueAt) {
        return [{
          objectiveId: progress.objectiveId,
          dueAt: progress.revisionDueAt,
          reason: 'scheduled',
        }];
      }
      return [];
    })
    .filter((recommendation) =>
      includeUpcoming ||
      new Date(recommendation.dueAt).getTime() <= now)
    .sort((left, right) =>
      new Date(left.dueAt).getTime() - new Date(right.dueAt).getTime() ||
      left.objectiveId.localeCompare(right.objectiveId));
}
