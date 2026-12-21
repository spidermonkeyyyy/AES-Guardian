import { create } from 'zustand';
import {
  createEmptyObjectiveProgress,
  markObjectiveRevisionCompleted,
  recordObjectiveAssessment,
  type AssessmentOutcome,
  type ObjectiveProgress,
} from './learning-engine';
import {
  getLessonPublishedActivities,
  isGradedActivityType,
  type AcademyActivity,
} from './activities';
import { BUNDLED_ACADEMY_CONTENT } from './modules';
import { PREVIEW_ACADEMY_CONTENT } from './preview';
import type { AcademyContentPack } from './types';
import { useAcademyFavoritesStore } from './favorites';

export type ActivityProgressOutcome = AssessmentOutcome | 'ungraded';

export interface ActivitySubmissionContext {
  hintUsed?: boolean;
  attemptNumber?: number;
}

export interface ActivityAttemptEvidence {
  outcome: ActivityProgressOutcome;
  hintUsed: boolean;
}

// Known content packs that the store can resolve canonically from a content key
// (`packId@version`). The store never trusts caller-supplied activity lists;
// it derives the required activities directly from the canonical pack.
const KNOWN_CONTENT_PACKS: AcademyContentPack[] = [
  BUNDLED_ACADEMY_CONTENT,
  PREVIEW_ACADEMY_CONTENT,
];

function resolveCanonicalPack(contentKey: string): AcademyContentPack | undefined {
  const atIndex = contentKey.lastIndexOf('@');
  if (atIndex === -1) return undefined;
  const packId = contentKey.slice(0, atIndex);
  const version = contentKey.slice(atIndex + 1);
  return KNOWN_CONTENT_PACKS.find((pack) => pack.id === packId && pack.version === version);
}

interface AcademyLearningEventBase {
  contentKey: string;
  contentVersion: string;
  activityId: string;
  objectiveIds: string[];
  attemptNumber: number;
}

export type AcademyLearningEvent =
  | (AcademyLearningEventBase & { type: 'hint_viewed'; graded: false; hintUsed: true })
  | (AcademyLearningEventBase & {
      type: 'graded_submission';
      outcome: AssessmentOutcome;
      graded: true;
      hintUsed: boolean;
    })
  | (AcademyLearningEventBase & {
      type: 'scenario_completed';
      outcome: 'ungraded';
      graded: false;
      hintUsed: boolean;
    })
  | (AcademyLearningEventBase & {
      type: 'ungraded_activity_completed';
      outcome: 'ungraded';
      graded: false;
      hintUsed: boolean;
    });

type AcademyLearningEventInput =
  | { type: 'hint_viewed' }
  | { type: 'graded_submission'; outcome: AssessmentOutcome; hintUsed: boolean }
  | { type: 'scenario_completed' | 'ungraded_activity_completed'; hintUsed: boolean };

export interface AcademyAssessmentEvidenceSummary {
  attemptedCount: number;
  submittedCount: number;
  firstAttemptCorrectCount: number;
  firstAttemptIncorrectCount: number;
  firstAttemptUngradedCount: number;
  firstAttemptHintUsedCount: number;
  latestCorrectCount: number;
  latestIncorrectCount: number;
  latestUngradedCount: number;
  retryCount: number;
  retryCorrectCount: number;
  hintedActivityCount: number;
}

export interface AcademyProgressSnapshot {
  viewedModuleIds: string[];
  openedLessonIds: string[];
  completedLessonIds: string[];
  attemptedActivityIds: string[];
  /** Graded activities whose latest observed outcome is `'correct'`. */
  completedActivityIds: string[];
  /** Ungraded activities/scenarios explicitly explored or finished by the learner. */
  participatedUngradedActivityIds: string[];
  /** Latest submitted/completed outcome per activity (A29 semantics). */
  activityOutcomes: Record<string, ActivityProgressOutcome>;
  /** Immutable first submitted/completed attempt evidence per activity within this content version. */
  firstAttemptOutcomes: Record<string, ActivityAttemptEvidence>;
  /** Chronological retry submissions/completions after the first attempt. */
  retryOutcomes: Record<string, ActivityAttemptEvidence[]>;
  /** Session-local activity IDs where an optional hint was opened. */
  hintedActivityIds: string[];
  completedScenarioIds: string[];
  objectiveProgress: Record<string, ObjectiveProgress>;
}

interface AcademyProgressState {
  byContentVersion: Record<string, AcademyProgressSnapshot>;
  markModuleViewed: (contentKey: string, moduleId: string) => void;
  markLessonOpened: (contentKey: string, lessonId: string) => void;
  markActivityAttempted: (contentKey: string, activityId: string) => void;
  markActivityHintViewed: (contentKey: string, activityId: string, attemptNumber?: number) => void;
  markActivityCompleted: (
    contentKey: string,
    activityId: string,
    outcome?: ActivityProgressOutcome,
    context?: ActivitySubmissionContext,
  ) => void;
  markScenarioCompleted: (
    contentKey: string,
    activityId: string,
    context?: ActivitySubmissionContext,
  ) => void;
  markLessonCompleted: (
    contentKey: string,
    lessonId: string,
  ) => void;
  recordObjectiveAssessment: (
    contentKey: string,
    objectiveId: string,
    outcome: AssessmentOutcome,
    attemptedAt?: string,
  ) => void;
  recordMeaningfulRevision: (
    contentKey: string,
    objectiveId: string,
    outcome: AssessmentOutcome,
    attemptedAt?: string,
  ) => void;
  clearSession: () => void;
}

export const EMPTY_ACADEMY_PROGRESS: AcademyProgressSnapshot = {
  viewedModuleIds: [],
  openedLessonIds: [],
  completedLessonIds: [],
  attemptedActivityIds: [],
  completedActivityIds: [],
  participatedUngradedActivityIds: [],
  activityOutcomes: {},
  firstAttemptOutcomes: {},
  retryOutcomes: {},
  hintedActivityIds: [],
  completedScenarioIds: [],
  objectiveProgress: {},
};

export function getAcademyProgressContentKey(packId: string, version: string): string {
  return `${packId}@${version}`;
}

export function createAcademyLearningEvent(
  pack: Pick<AcademyContentPack, 'id' | 'version'>,
  activity: Pick<AcademyActivity, 'id' | 'objectiveIds'>,
  progress: AcademyProgressSnapshot,
  event: { type: 'hint_viewed' },
): Extract<AcademyLearningEvent, { type: 'hint_viewed' }>;
export function createAcademyLearningEvent(
  pack: Pick<AcademyContentPack, 'id' | 'version'>,
  activity: Pick<AcademyActivity, 'id' | 'objectiveIds'>,
  progress: AcademyProgressSnapshot,
  event: { type: 'graded_submission'; outcome: AssessmentOutcome; hintUsed: boolean },
): Extract<AcademyLearningEvent, { type: 'graded_submission' }>;
export function createAcademyLearningEvent(
  pack: Pick<AcademyContentPack, 'id' | 'version'>,
  activity: Pick<AcademyActivity, 'id' | 'objectiveIds'>,
  progress: AcademyProgressSnapshot,
  event: { type: 'scenario_completed'; hintUsed: boolean },
): Extract<AcademyLearningEvent, { type: 'scenario_completed' }>;
export function createAcademyLearningEvent(
  pack: Pick<AcademyContentPack, 'id' | 'version'>,
  activity: Pick<AcademyActivity, 'id' | 'objectiveIds'>,
  progress: AcademyProgressSnapshot,
  event: { type: 'ungraded_activity_completed'; hintUsed: boolean },
): Extract<AcademyLearningEvent, { type: 'ungraded_activity_completed' }>;
export function createAcademyLearningEvent(
  pack: Pick<AcademyContentPack, 'id' | 'version'>,
  activity: Pick<AcademyActivity, 'id' | 'objectiveIds'>,
  progress: AcademyProgressSnapshot,
  event: AcademyLearningEventInput,
): AcademyLearningEvent {
  const base: AcademyLearningEventBase = {
    contentKey: getAcademyProgressContentKey(pack.id, pack.version),
    contentVersion: pack.version,
    activityId: activity.id,
    objectiveIds: [...(activity.objectiveIds ?? [])],
    attemptNumber: getAcademyNextAttemptNumber(progress, activity.id),
  };

  if (event.type === 'hint_viewed') {
    return { ...base, type: event.type, graded: false, hintUsed: true };
  }
  if (event.type === 'graded_submission') {
    return {
      ...base,
      type: event.type,
      outcome: event.outcome,
      graded: true,
      hintUsed: event.hintUsed,
    };
  }
  return {
    ...base,
    type: event.type,
    outcome: 'ungraded',
    graded: false,
    hintUsed: event.hintUsed,
  };
}

export function getAcademyNextAttemptNumber(
  progress: AcademyProgressSnapshot,
  activityId: string,
): number {
  const hasFirstAttempt = Object.prototype.hasOwnProperty.call(
    progress.firstAttemptOutcomes,
    activityId,
  );
  return hasFirstAttempt
    ? (progress.retryOutcomes[activityId]?.length ?? 0) + 2
    : 1;
}

type ProgressIdField =
  | 'viewedModuleIds'
  | 'openedLessonIds'
  | 'completedLessonIds'
  | 'attemptedActivityIds'
  | 'completedActivityIds'
  | 'participatedUngradedActivityIds'
  | 'hintedActivityIds'
  | 'completedScenarioIds';

function updateIds(
  current: AcademyProgressSnapshot,
  field: ProgressIdField,
  id: string,
): AcademyProgressSnapshot {
  const ids = current[field];
  if (ids.includes(id)) return current;
  return { ...current, [field]: [...ids, id] };
}

function removeId(
  current: AcademyProgressSnapshot,
  field: ProgressIdField,
  id: string,
): AcademyProgressSnapshot {
  const ids = current[field];
  if (!ids.includes(id)) return current;
  return { ...current, [field]: ids.filter((item) => item !== id) };
}

function recordSubmissionEvidence(
  current: AcademyProgressSnapshot,
  activityId: string,
  outcome: ActivityProgressOutcome,
  context?: ActivitySubmissionContext,
): AcademyProgressSnapshot {
  const hintUsed = context?.hintUsed === true;
  const attempted = updateIds(current, 'attemptedActivityIds', activityId);
  const categorized = outcome === 'correct'
    ? removeId(updateIds(attempted, 'completedActivityIds', activityId), 'participatedUngradedActivityIds', activityId)
    : outcome === 'ungraded'
      ? updateIds(removeId(attempted, 'completedActivityIds', activityId), 'participatedUngradedActivityIds', activityId)
      : removeId(removeId(attempted, 'completedActivityIds', activityId), 'participatedUngradedActivityIds', activityId);
  const withHint = hintUsed ? updateIds(categorized, 'hintedActivityIds', activityId) : categorized;
  const evidence: ActivityAttemptEvidence = { outcome, hintUsed };
  const hasFirstAttempt = Object.prototype.hasOwnProperty.call(
    withHint.firstAttemptOutcomes,
    activityId,
  );

  const firstAttemptOutcomes = hasFirstAttempt
    ? withHint.firstAttemptOutcomes
    : { ...withHint.firstAttemptOutcomes, [activityId]: evidence };

  const retryOutcomes = hasFirstAttempt
    ? {
        ...withHint.retryOutcomes,
        [activityId]: [...(withHint.retryOutcomes[activityId] ?? []), evidence],
      }
    : withHint.retryOutcomes;
  const expectedAttemptNumber = getAcademyNextAttemptNumber(current, activityId);
  if (context?.attemptNumber !== undefined && context.attemptNumber !== expectedAttemptNumber) {
    throw new Error(`Activity ${activityId} expected submission attempt ${expectedAttemptNumber}.`);
  }

  const activityOutcomes =
    withHint.activityOutcomes[activityId] === outcome
      ? withHint.activityOutcomes
      : { ...withHint.activityOutcomes, [activityId]: outcome };

  return {
    ...withHint,
    activityOutcomes,
    firstAttemptOutcomes,
    retryOutcomes,
  };
}

export const useAcademyProgressStore = create<AcademyProgressState>((set) => ({
  byContentVersion: {},
  markModuleViewed: (contentKey, moduleId) => set((state) => {
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    const updated = updateIds(current, 'viewedModuleIds', moduleId);
    return updated === current ? state : {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  markLessonOpened: (contentKey, lessonId) => set((state) => {
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    const updated = updateIds(current, 'openedLessonIds', lessonId);
    return updated === current ? state : {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  markActivityAttempted: (contentKey, activityId) => set((state) => {
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    const updated = updateIds(current, 'attemptedActivityIds', activityId);
    return updated === current ? state : {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  markActivityHintViewed: (contentKey, activityId, attemptNumber) => set((state) => {
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    const expectedAttemptNumber = getAcademyNextAttemptNumber(current, activityId);
    if (attemptNumber !== undefined && attemptNumber !== expectedAttemptNumber) {
      throw new Error(`Activity ${activityId} expected hint attempt ${expectedAttemptNumber}.`);
    }
    const updated = updateIds(current, 'hintedActivityIds', activityId);
    return updated === current ? state : {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  markActivityCompleted: (contentKey, activityId, outcome = 'ungraded', context) => set((state) => {
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    const updated = recordSubmissionEvidence(current, activityId, outcome, context);
    return {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  markScenarioCompleted: (contentKey, activityId, context) => set((state) => {
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    const recorded = recordSubmissionEvidence(current, activityId, 'ungraded', context);
    const updated = updateIds(recorded, 'completedScenarioIds', activityId);
    return {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  markLessonCompleted: (contentKey, lessonId) => set((state) => {
    const pack = resolveCanonicalPack(contentKey);
    if (!pack) return state;
    const lesson = pack.lessons.find((item) => item.id === lessonId);
    if (!lesson || lesson.status !== 'published') return state;
    const module = pack.modules.find((item) => item.id === lesson.moduleId);
    if (!module || module.status !== 'published') return state;
    const activities = getLessonPublishedActivities(pack, lessonId);
    if (activities.length === 0) return state;
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    for (const activity of activities) {
      if (isGradedActivityType(activity.type)) {
        if (current.activityOutcomes[activity.id] !== 'correct') return state;
      } else if (!current.participatedUngradedActivityIds.includes(activity.id)) {
        return state;
      }
    }
    const updated = updateIds(current, 'completedLessonIds', lessonId);
    return updated === current ? state : {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  recordObjectiveAssessment: (contentKey, objectiveId, outcome, attemptedAt = new Date().toISOString()) =>
    set((state) => {
      const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
      const previous = current.objectiveProgress[objectiveId] ?? createEmptyObjectiveProgress(objectiveId);
      const updated = recordObjectiveAssessment(previous, outcome, attemptedAt);
      return {
        byContentVersion: {
          ...state.byContentVersion,
          [contentKey]: {
            ...current,
            objectiveProgress: {
              ...current.objectiveProgress,
              [objectiveId]: updated,
            },
          },
        },
      };
    }),
  recordMeaningfulRevision: (contentKey, objectiveId, outcome, attemptedAt = new Date().toISOString()) =>
    set((state) => {
      const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
      const previous = current.objectiveProgress[objectiveId];
      if (!previous?.revisionDueAt) return state;

      const dueTime = new Date(previous.revisionDueAt).getTime();
      const attemptTime = new Date(attemptedAt).getTime();
      if (Number.isNaN(dueTime) || Number.isNaN(attemptTime)) {
        throw new Error('Valid ISO timestamps are required to record a revision.');
      }
      if (dueTime > attemptTime) return state;

      const updated = markObjectiveRevisionCompleted(previous, outcome, attemptedAt);
      return {
        byContentVersion: {
          ...state.byContentVersion,
          [contentKey]: {
            ...current,
            objectiveProgress: {
              ...current.objectiveProgress,
              [objectiveId]: updated,
            },
          },
        },
      };
    }),
  clearSession: () => {
    set({ byContentVersion: {} });
    useAcademyFavoritesStore.getState().clearSession();
  },
}));

export function getAcademyProgressSnapshot(
  byContentVersion: Record<string, AcademyProgressSnapshot>,
  contentKey: string,
): AcademyProgressSnapshot {
  return byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
}

export type AcademyLessonProgressStatus =
  | 'not_started'
  | 'in_progress'
  | 'needs_review'
  | 'explored_ungraded'
  | 'completed';

export function getAcademyLessonProgressStatusKey(
  status: AcademyLessonProgressStatus,
): import('../../localization').TranslationKey {
  switch (status) {
    case 'completed':
      return 'academy.progress.lessonCompleted';
    case 'needs_review':
      return 'academy.progress.lessonNeedsReview';
    case 'explored_ungraded':
      return 'academy.progress.lessonUngradedExplored';
    case 'in_progress':
      return 'academy.progress.lessonInProgress';
    case 'not_started':
      return 'academy.progress.lessonNotStarted';
  }
}

export function getAcademyLessonProgressStatus(
  lessonId: string,
  lessonActivityIds: string[],
  progress: AcademyProgressSnapshot,
): AcademyLessonProgressStatus {
  const ungradedIds = progress.participatedUngradedActivityIds ?? [];
  const publishedActivityIds = lessonActivityIds;

  if (publishedActivityIds.some((id) => progress.activityOutcomes[id] === 'incorrect')) {
    return 'needs_review';
  }

  const isCorrectActivity = (id: string) =>
    progress.completedActivityIds.includes(id) &&
    progress.activityOutcomes[id] !== 'incorrect' &&
    progress.activityOutcomes[id] !== 'ungraded';

  const isUngradedExplored = (id: string) =>
    progress.activityOutcomes[id] === 'ungraded' ||
    ungradedIds.includes(id) ||
    progress.completedScenarioIds.includes(id);

  if (
    publishedActivityIds.length > 0 &&
    publishedActivityIds.every((id) => isCorrectActivity(id))
  ) {
    return 'completed';
  }
  if (
    publishedActivityIds.length > 0 &&
    publishedActivityIds.every((id) => isCorrectActivity(id) || isUngradedExplored(id))
  ) {
    return 'explored_ungraded';
  }
  if (
    progress.openedLessonIds.includes(lessonId) ||
    publishedActivityIds.some((id) => progress.attemptedActivityIds.includes(id))
  ) {
    return 'in_progress';
  }
  return 'not_started';
}

export function getAcademyAssessmentEvidenceSummary(
  progress: AcademyProgressSnapshot,
): AcademyAssessmentEvidenceSummary {
  const firstAttempts = Object.values(progress.firstAttemptOutcomes);
  const latestOutcomes = Object.values(progress.activityOutcomes);
  const retries = Object.values(progress.retryOutcomes).flat();
  const hintedSet = new Set(progress.hintedActivityIds);

  for (const [activityId, evidence] of Object.entries(progress.firstAttemptOutcomes)) {
    if (evidence.hintUsed) hintedSet.add(activityId);
  }
  for (const [activityId, retryList] of Object.entries(progress.retryOutcomes)) {
    if (retryList.some((entry) => entry.hintUsed)) hintedSet.add(activityId);
  }

  return {
    attemptedCount: progress.attemptedActivityIds.length,
    submittedCount: firstAttempts.length,
    firstAttemptCorrectCount: firstAttempts.filter((entry) => entry.outcome === 'correct').length,
    firstAttemptIncorrectCount: firstAttempts.filter((entry) => entry.outcome === 'incorrect').length,
    firstAttemptUngradedCount: firstAttempts.filter((entry) => entry.outcome === 'ungraded').length,
    firstAttemptHintUsedCount: firstAttempts.filter((entry) => entry.hintUsed).length,
    latestCorrectCount: latestOutcomes.filter((outcome) => outcome === 'correct').length,
    latestIncorrectCount: latestOutcomes.filter((outcome) => outcome === 'incorrect').length,
    latestUngradedCount: latestOutcomes.filter((outcome) => outcome === 'ungraded').length,
    retryCount: retries.length,
    retryCorrectCount: retries.filter((entry) => entry.outcome === 'correct').length,
    hintedActivityCount: hintedSet.size,
  };
}
