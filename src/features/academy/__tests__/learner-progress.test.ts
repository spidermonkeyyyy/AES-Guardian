import {
  getAcademyLessonProgressStatus,
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';

describe('Academy session-only learner progress', () => {
  beforeEach(() => {
    useAcademyProgressStore.getState().clearSession();
  });

  it('records module views and lesson openings without marking completion', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    const store = useAcademyProgressStore.getState();

    store.markModuleViewed(key, 'module-a');
    store.markLessonOpened(key, 'lesson-a');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.viewedModuleIds).toEqual(['module-a']);
    expect(getAcademyLessonProgressStatus('lesson-a', ['activity-a'], progress)).toBe('in_progress');
    expect(getAcademyLessonProgressStatus('lesson-b', ['activity-a'], progress)).toBe('not_started');
  });

  it('is idempotent and completes submitted activities regardless of correctness', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    const store = useAcademyProgressStore.getState();

    store.markActivityCompleted(key, 'activity-a');
    store.markActivityCompleted(key, 'activity-a');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.attemptedActivityIds).toEqual(['activity-a']);
    expect(progress.completedActivityIds).toEqual(['activity-a']);
    expect(getAcademyLessonProgressStatus('lesson-a', ['activity-a'], progress)).toBe('completed');
  });

  it('completes scenarios only when explicitly marked at a terminal node', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    const store = useAcademyProgressStore.getState();
    store.markActivityAttempted(key, 'scenario-a');

    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.completedScenarioIds).toEqual([]);
    expect(getAcademyLessonProgressStatus('lesson-a', ['scenario-a'], progress)).toBe('in_progress');

    useAcademyProgressStore.getState().markScenarioCompleted(key, 'scenario-a');
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.completedScenarioIds).toEqual(['scenario-a']);
    expect(getAcademyLessonProgressStatus('lesson-a', ['scenario-a'], progress)).toBe('completed');
  });

  it('keeps content versions separate and clears all session progress', () => {
    const versionOne = getAcademyProgressContentKey('pack-a', '1.0');
    const versionTwo = getAcademyProgressContentKey('pack-a', '2.0');
    useAcademyProgressStore.getState().markLessonOpened(versionOne, 'lesson-a');

    const beforeReset = useAcademyProgressStore.getState().byContentVersion;
    expect(getAcademyProgressSnapshot(beforeReset, versionOne).openedLessonIds).toEqual(['lesson-a']);
    expect(getAcademyProgressSnapshot(beforeReset, versionTwo).openedLessonIds).toEqual([]);

    useAcademyProgressStore.getState().clearSession();
    expect(useAcademyProgressStore.getState().byContentVersion).toEqual({});
  });
});
