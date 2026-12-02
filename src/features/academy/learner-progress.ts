import { create } from 'zustand';

export interface AcademyProgressSnapshot {
  viewedModuleIds: string[];
  openedLessonIds: string[];
  attemptedActivityIds: string[];
  completedActivityIds: string[];
  completedScenarioIds: string[];
}

interface AcademyProgressState {
  byContentVersion: Record<string, AcademyProgressSnapshot>;
  markModuleViewed: (contentKey: string, moduleId: string) => void;
  markLessonOpened: (contentKey: string, lessonId: string) => void;
  markActivityAttempted: (contentKey: string, activityId: string) => void;
  markActivityCompleted: (contentKey: string, activityId: string) => void;
  markScenarioCompleted: (contentKey: string, activityId: string) => void;
  clearSession: () => void;
}

export const EMPTY_ACADEMY_PROGRESS: AcademyProgressSnapshot = {
  viewedModuleIds: [],
  openedLessonIds: [],
  attemptedActivityIds: [],
  completedActivityIds: [],
  completedScenarioIds: [],
};

export function getAcademyProgressContentKey(packId: string, version: string): string {
  return `${packId}@${version}`;
}

function updateIds(
  current: AcademyProgressSnapshot,
  field: keyof AcademyProgressSnapshot,
  id: string,
): AcademyProgressSnapshot {
  const ids = current[field];
  if (ids.includes(id)) return current;
  return { ...current, [field]: [...ids, id] };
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
  markActivityCompleted: (contentKey, activityId) => set((state) => {
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    const attempted = updateIds(current, 'attemptedActivityIds', activityId);
    const updated = updateIds(attempted, 'completedActivityIds', activityId);
    return updated === current ? state : {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  markScenarioCompleted: (contentKey, activityId) => set((state) => {
    const current = state.byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
    const attempted = updateIds(current, 'attemptedActivityIds', activityId);
    const completed = updateIds(attempted, 'completedActivityIds', activityId);
    const updated = updateIds(completed, 'completedScenarioIds', activityId);
    return updated === current ? state : {
      byContentVersion: { ...state.byContentVersion, [contentKey]: updated },
    };
  }),
  clearSession: () => set({ byContentVersion: {} }),
}));

export function getAcademyProgressSnapshot(
  byContentVersion: Record<string, AcademyProgressSnapshot>,
  contentKey: string,
): AcademyProgressSnapshot {
  return byContentVersion[contentKey] ?? EMPTY_ACADEMY_PROGRESS;
}

export type AcademyLessonProgressStatus = 'not_started' | 'in_progress' | 'completed';

export function getAcademyLessonProgressStatus(
  lessonId: string,
  lessonActivityIds: string[],
  progress: AcademyProgressSnapshot,
): AcademyLessonProgressStatus {
  const publishedActivityIds = lessonActivityIds;
  if (publishedActivityIds.length > 0 &&
      publishedActivityIds.every((id) => progress.completedActivityIds.includes(id))) {
    return 'completed';
  }
  if (progress.openedLessonIds.includes(lessonId) ||
      publishedActivityIds.some((id) => progress.attemptedActivityIds.includes(id))) {
    return 'in_progress';
  }
  return 'not_started';
}
