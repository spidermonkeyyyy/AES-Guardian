import type { AcademyActivity } from './activities';
import {
  getAcademyProgressContentKey,
  type AcademyProgressSnapshot,
} from './learner-progress';
import type {
  AcademyContentPack,
  AcademyLesson,
} from './types';
import { getObjectiveDisplayState } from './learning-engine';

export type LearningStepReason =
  | 'next_in_sequence'
  | 'after_incorrect_response'
  | 'after_hint'
  | 'after_ungraded_participation'
  | 'revision_due';

export interface LearningStepRecommendation {
  activityId: string;
  objectiveId?: string;
  reason: LearningStepReason;
  kind: 'continue' | 'revisit';
}

interface SelectNextLearningStepInput {
  pack: AcademyContentPack;
  lesson: AcademyLesson;
  progressContentKey: string;
  progress: AcademyProgressSnapshot;
  nowIso: string;
}

function getAuthoredActivityOrder(lesson: AcademyLesson): string[] {
  const entries = lesson.learningSequence ?? [
    ...lesson.sections.map(({ id }) => ({ type: 'section' as const, id })),
    ...lesson.activityIds.map((id) => ({ type: 'activity' as const, id })),
  ];
  const lessonActivityIds = new Set(lesson.activityIds);
  const seen = new Set<string>();
  return entries.flatMap((entry) => {
    if (entry.type !== 'activity' || !lessonActivityIds.has(entry.id) || seen.has(entry.id)) {
      return [];
    }
    seen.add(entry.id);
    return [entry.id];
  });
}

function getPublishedLessonActivities(
  pack: AcademyContentPack,
  lesson: AcademyLesson,
): AcademyActivity[] {
  const orderedIds = getAuthoredActivityOrder(lesson);
  return orderedIds.flatMap((id) => {
    const activity = pack.activities.find((item) => item.id === id && item.status === 'published');
    return activity ? [activity] : [];
  });
}

function shareAuthoredObjective(
  pack: AcademyContentPack,
  lesson: AcademyLesson,
  previous: AcademyActivity,
  next: AcademyActivity,
): boolean {
  return (previous.objectiveIds ?? []).some((objectiveId) => {
    if (!next.objectiveIds?.includes(objectiveId)) return false;
    const objective = pack.objectives?.find((item) =>
      item.id === objectiveId &&
      item.status === 'published' &&
      item.moduleId === lesson.moduleId &&
      (!item.lessonId || item.lessonId === lesson.id) &&
      item.assessmentActivityIds.includes(previous.id) &&
      item.assessmentActivityIds.includes(next.id));
    return Boolean(objective);
  });
}

function hasHintEvidence(progress: AcademyProgressSnapshot, activityId: string): boolean {
  return progress.hintedActivityIds.includes(activityId) ||
    progress.firstAttemptOutcomes[activityId]?.hintUsed === true ||
    (progress.retryOutcomes[activityId] ?? []).some((attempt) => attempt.hintUsed);
}

function findDueRevision(
  pack: AcademyContentPack,
  lesson: AcademyLesson,
  activities: AcademyActivity[],
  progress: AcademyProgressSnapshot,
  nowIso: string,
): LearningStepRecommendation | null {
  const lessonObjectiveIds = new Set([
    ...(lesson.objectiveIds ?? []),
    ...(pack.objectives ?? [])
      .filter((objective) => objective.lessonId === lesson.id)
      .map((objective) => objective.id),
  ]);
  const dueObjectives = (pack.objectives ?? [])
    .filter((objective) => {
      const objectiveProgress = progress.objectiveProgress[objective.id];
      return lessonObjectiveIds.has(objective.id) &&
        objective.status === 'published' &&
        objective.moduleId === lesson.moduleId &&
        (!objective.lessonId || objective.lessonId === lesson.id) &&
        objectiveProgress !== undefined &&
        getObjectiveDisplayState(objectiveProgress, nowIso) === 'due_for_revision';
    })
    .sort((left, right) =>
      (progress.objectiveProgress[left.id].revisionDueAt ?? '')
        .localeCompare(progress.objectiveProgress[right.id].revisionDueAt ?? '') ||
      left.id.localeCompare(right.id));

  for (const objective of dueObjectives) {
    const activity = activities.find((candidate) =>
      objective.assessmentActivityIds.includes(candidate.id) &&
      (!candidate.objectiveIds || candidate.objectiveIds.includes(objective.id)));
    if (activity) {
      return {
        activityId: activity.id,
        objectiveId: objective.id,
        reason: 'revision_due',
        kind: 'revisit',
      };
    }
  }
  return null;
}

export function selectNextLearningStep({
  pack,
  lesson,
  progressContentKey,
  progress,
  nowIso,
}: SelectNextLearningStepInput): LearningStepRecommendation | null {
  if (progressContentKey !== getAcademyProgressContentKey(pack.id, pack.version)) return null;

  const publishedLesson = pack.lessons.find((item) =>
    item.id === lesson.id &&
    item.moduleId === lesson.moduleId &&
    item.status === 'published');
  if (!publishedLesson) return null;

  const module = pack.modules.find((item) =>
    item.id === lesson.moduleId && item.status === 'published');
  if (!module) return null;
  const isSupplementary = lesson.curriculumScope === 'supplementary' &&
    pack.supplementaryLessonIds?.includes(lesson.id) === true;
  if (!isSupplementary && !module.lessonIds.includes(lesson.id)) return null;

  if (Number.isNaN(new Date(nowIso).getTime())) {
    throw new Error('A valid ISO timestamp is required to select a learning step.');
  }

  const activities = getPublishedLessonActivities(pack, publishedLesson);
  const dueRevision = findDueRevision(pack, publishedLesson, activities, progress, nowIso);
  if (dueRevision) return dueRevision;

  const isActivityResolvedInSequence = (activityId: string): boolean =>
    progress.activityOutcomes[activityId] !== undefined ||
    progress.completedActivityIds.includes(activityId) ||
    (progress.participatedUngradedActivityIds ?? []).includes(activityId) ||
    progress.completedScenarioIds.includes(activityId);

  const nextIndex = activities.findIndex((activity) =>
    !isActivityResolvedInSequence(activity.id));
  if (nextIndex < 0) return null;

  const nextActivity = activities[nextIndex];
  const previousIncorrect = activities
    .slice(0, nextIndex)
    .reverse()
    .find((activity) => progress.activityOutcomes[activity.id] === 'incorrect');
  if (previousIncorrect) {
    const sameObjectiveActivity = activities
      .slice(nextIndex)
      .find((activity) =>
        !isActivityResolvedInSequence(activity.id) &&
        shareAuthoredObjective(pack, publishedLesson, previousIncorrect, activity));
    if (sameObjectiveActivity) {
      return {
        activityId: sameObjectiveActivity.id,
        objectiveId: (previousIncorrect.objectiveIds ?? []).find((objectiveId) =>
          sameObjectiveActivity.objectiveIds?.includes(objectiveId)),
        reason: 'after_incorrect_response',
        kind: 'continue',
      };
    }
  }

  const previousSubmitted = activities
    .slice(0, nextIndex)
    .reverse()
    .find((activity) => progress.activityOutcomes[activity.id] !== undefined);
  if (!previousSubmitted) {
    return {
      activityId: nextActivity.id,
      reason: 'next_in_sequence',
      kind: 'continue',
    };
  }

  const previousOutcome = progress.activityOutcomes[previousSubmitted.id];
  const reason = previousOutcome === 'ungraded'
    ? 'after_ungraded_participation'
    : hasHintEvidence(progress, previousSubmitted.id)
      ? 'after_hint'
      : 'next_in_sequence';

  return {
    activityId: nextActivity.id,
    reason,
    kind: 'continue',
  };
}
