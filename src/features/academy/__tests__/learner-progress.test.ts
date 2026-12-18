import {
  createAcademyLearningEvent,
  getAcademyNextAttemptNumber,
  getAcademyAssessmentEvidenceSummary,
  getAcademyLessonProgressStatus,
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';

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

  it('tracks completion separately from graded correctness and updates retries', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    const store = useAcademyProgressStore.getState();

    store.markActivityCompleted(key, 'activity-a', 'incorrect');
    store.markActivityCompleted(key, 'activity-a', 'correct');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.attemptedActivityIds).toEqual(['activity-a']);
    expect(progress.completedActivityIds).toEqual(['activity-a']);
    expect(progress.activityOutcomes).toEqual({ 'activity-a': 'correct' });
    expect(getAcademyLessonProgressStatus('lesson-a', ['activity-a'], progress)).toBe('completed');
  });

  it('keeps target lesson completion separate from latest answer evidence after retries', () => {
    const key = getAcademyProgressContentKey(
      BUNDLED_ACADEMY_CONTENT.id,
      BUNDLED_ACADEMY_CONTENT.version,
    );
    const targets = [{
      lessonId: 'lesson-aes-exposure-and-reporting',
      objectiveId: 'objective-aes-factual-reporting',
      activityIds: ['activity-aes-factual-reporting', 'activity-aes-reporting-filing-boundary'],
    }, {
      lessonId: 'lesson-prevention-system-safety',
      objectiveId: 'objective-system-level-prevention',
      activityIds: ['activity-prevention-system-safety', 'activity-prevention-system-safety-application'],
    }];

    targets.forEach(({ lessonId, objectiveId, activityIds }, targetIndex) => {
      activityIds.forEach((activityId, activityIndex) => {
        const baseMinute = targetIndex * 10 + activityIndex * 2;
        const store = useAcademyProgressStore.getState();
        store.markActivityCompleted(key, activityId, 'incorrect');
        store.recordObjectiveAssessment(
          key,
          objectiveId,
          'incorrect',
          `2026-12-03T10:${String(baseMinute).padStart(2, '0')}:00.000Z`,
        );
        useAcademyProgressStore.getState().markActivityCompleted(key, activityId, 'correct');
        useAcademyProgressStore.getState().recordObjectiveAssessment(
          key,
          objectiveId,
          'correct',
          `2026-12-03T10:${String(baseMinute + 1).padStart(2, '0')}:00.000Z`,
        );
      });

      const progress = getAcademyProgressSnapshot(
        useAcademyProgressStore.getState().byContentVersion,
        key,
      );
      expect(getAcademyLessonProgressStatus(lessonId, activityIds, progress)).toBe('completed');
      expect(activityIds.every((activityId) =>
        progress.activityOutcomes[activityId] === 'correct')).toBe(true);
      expect(progress.objectiveProgress[objectiveId]).toMatchObject({
        state: 'correct_response_observed',
        attemptCount: activityIds.length * 2,
        correctCount: activityIds.length,
        incorrectCount: activityIds.length,
        lastOutcome: 'correct',
      });
      expect(progress.objectiveProgress[objectiveId]).not.toHaveProperty('mastery');
    });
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
    expect(progress.participatedUngradedActivityIds).toEqual(['scenario-a']);
    expect(progress.completedActivityIds).toEqual([]);
    expect(progress.activityOutcomes).toEqual({ 'scenario-a': 'ungraded' });
    expect(getAcademyLessonProgressStatus('lesson-a', ['scenario-a'], progress)).toBe('explored_ungraded');
  });

  it('records lesson completion idempotently without asserting mastery', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    useAcademyProgressStore.getState().markLessonCompleted(key, 'lesson-a');
    useAcademyProgressStore.getState().markLessonCompleted(key, 'lesson-a');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.completedLessonIds).toEqual(['lesson-a']);
    expect(progress).not.toHaveProperty('xpTotal');
    expect(progress).not.toHaveProperty('milestones');
  });

  it('records a correct response without inferring objective mastery', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    const store = useAcademyProgressStore.getState();
    store.recordObjectiveAssessment(key, 'objective-a', 'incorrect', '2026-12-03T10:00:00.000Z');
    store.recordObjectiveAssessment(key, 'objective-a', 'correct', '2026-12-04T10:00:00.000Z');
    store.recordObjectiveAssessment(key, 'objective-a', 'correct', '2026-12-05T10:00:00.000Z');
    store.recordObjectiveAssessment(key, 'objective-a', 'correct', '2026-12-06T10:00:00.000Z');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.objectiveProgress['objective-a'].state).toBe('correct_response_observed');
    expect(progress.objectiveProgress['objective-a'].successfulRevisionCount).toBe(0);
    expect(progress.objectiveProgress['objective-a'].revisionDueAt).toBe('2026-12-04T10:00:00.000Z');
  });

  it('records only due revision attempts and advances successful spacing', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    const store = useAcademyProgressStore.getState();
    store.recordObjectiveAssessment(key, 'objective-a', 'incorrect', '2026-12-03T10:00:00.000Z');
    store.recordMeaningfulRevision(key, 'objective-a', 'correct', '2026-12-04T10:00:00.000Z');
    store.recordMeaningfulRevision(key, 'objective-a', 'correct', '2026-12-05T10:00:00.000Z');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.objectiveProgress['objective-a']).toMatchObject({
      successfulRevisionCount: 1,
      revisionDueAt: '2026-12-07T10:00:00.000Z',
      attemptCount: 2,
    });
  });

  it('does not count an early scheduled revision attempt', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    const store = useAcademyProgressStore.getState();
    store.recordObjectiveAssessment(key, 'objective-a', 'correct', '2026-12-03T10:00:00.000Z');
    store.recordObjectiveAssessment(key, 'objective-a', 'correct', '2026-12-04T10:00:00.000Z');
    store.recordMeaningfulRevision(key, 'objective-a', 'correct', '2026-12-05T10:00:00.000Z');
    store.recordMeaningfulRevision(key, 'objective-a', 'correct', '2026-12-06T10:00:00.000Z');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.objectiveProgress['objective-a']).toMatchObject({
      successfulRevisionCount: 1,
      revisionDueAt: '2026-12-08T10:00:00.000Z',
      attemptCount: 3,
    });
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

  it('keeps firstAttemptOutcomes immutable while appending retryOutcomes cleanly', () => {
    const key = getAcademyProgressContentKey('sanad-academy-core', '1.3.0');
    const store = useAcademyProgressStore.getState();

    // Case 1: First attempt correct -> later retry incorrect.
    store.markActivityCompleted(key, 'activity-first-right', 'correct', { hintUsed: false });
    store.markActivityCompleted(key, 'activity-first-right', 'incorrect', { hintUsed: true });

    // Case 2: First attempt incorrect with hint -> two retries (incorrect, then correct without hint).
    store.markActivityCompleted(key, 'activity-first-wrong', 'incorrect', { hintUsed: true });
    store.markActivityCompleted(key, 'activity-first-wrong', 'incorrect', { hintUsed: true });
    store.markActivityCompleted(key, 'activity-first-wrong', 'correct', { hintUsed: false });

    // Case 3: Ungraded scenario + retry remains ungraded without inflating correct counts.
    store.markScenarioCompleted(key, 'scenario-ungraded', { hintUsed: false });
    store.markScenarioCompleted(key, 'scenario-ungraded', { hintUsed: true });

    const progress = getAcademyProgressSnapshot(useAcademyProgressStore.getState().byContentVersion, key);

    expect(progress.firstAttemptOutcomes['activity-first-right']).toEqual({
      outcome: 'correct',
      hintUsed: false,
    });
    expect(progress.retryOutcomes['activity-first-right']).toEqual([
      { outcome: 'incorrect', hintUsed: true },
    ]);
    expect(progress.activityOutcomes['activity-first-right']).toBe('incorrect');

    expect(progress.firstAttemptOutcomes['activity-first-wrong']).toEqual({
      outcome: 'incorrect',
      hintUsed: true,
    });
    expect(progress.retryOutcomes['activity-first-wrong']).toEqual([
      { outcome: 'incorrect', hintUsed: true },
      { outcome: 'correct', hintUsed: false },
    ]);
    expect(progress.activityOutcomes['activity-first-wrong']).toBe('correct');

    expect(progress.firstAttemptOutcomes['scenario-ungraded']).toEqual({
      outcome: 'ungraded',
      hintUsed: false,
    });
    expect(progress.retryOutcomes['scenario-ungraded']).toEqual([
      { outcome: 'ungraded', hintUsed: true },
    ]);
    expect(progress.activityOutcomes['scenario-ungraded']).toBe('ungraded');

    expect(progress.completedActivityIds).toEqual([
      'activity-first-wrong',
    ]);
    expect(progress.participatedUngradedActivityIds).toEqual([
      'scenario-ungraded',
    ]);
    expect(getAcademyAssessmentEvidenceSummary(progress)).toEqual({
      attemptedCount: 3,
      submittedCount: 3,
      firstAttemptCorrectCount: 1,
      firstAttemptIncorrectCount: 1,
      firstAttemptUngradedCount: 1,
      firstAttemptHintUsedCount: 1,
      latestCorrectCount: 1,
      latestIncorrectCount: 1,
      latestUngradedCount: 1,
      retryCount: 4,
      retryCorrectCount: 1,
      hintedActivityCount: 3,
    });
  });

  it('tracks hint viewing non-punitively without marking completion or objective failure', () => {
    const key = getAcademyProgressContentKey('sanad-academy-core', '1.3.0');
    const store = useAcademyProgressStore.getState();

    store.markActivityHintViewed(key, 'activity-hint-only');
    const progress = getAcademyProgressSnapshot(useAcademyProgressStore.getState().byContentVersion, key);

    expect(progress.hintedActivityIds).toEqual(['activity-hint-only']);
    expect(progress.completedActivityIds).toEqual([]);
    expect(progress.attemptedActivityIds).toEqual([]);
    expect(progress.firstAttemptOutcomes).toEqual({});
    expect(progress.activityOutcomes).toEqual({});
    expect(progress.objectiveProgress).toEqual({});
    expect(getAcademyLessonProgressStatus('lesson-a', ['activity-hint-only'], progress)).toBe('not_started');
  });

  it('creates a typed, content-versioned learning event without learner or response data', () => {
    const pack = { id: 'pack-a', version: '1.0' };
    const activity = { id: 'activity-a', objectiveIds: ['objective-a'] };
    const firstEvent = createAcademyLearningEvent(
      pack,
      activity,
      getAcademyProgressSnapshot({}, 'pack-a@1.0'),
      { type: 'graded_submission', outcome: 'incorrect', hintUsed: true },
    );
    expect(firstEvent).toEqual({
      contentKey: 'pack-a@1.0',
      contentVersion: '1.0',
      activityId: 'activity-a',
      objectiveIds: ['objective-a'],
      attemptNumber: 1,
      type: 'graded_submission',
      outcome: 'incorrect',
      graded: true,
      hintUsed: true,
    });

    useAcademyProgressStore.getState().markActivityCompleted(
      'pack-a@1.0',
      'activity-a',
      'incorrect',
    );
    useAcademyProgressStore.getState().markActivityCompleted(
      'pack-a@1.0',
      'activity-a',
      'correct',
    );
    const current = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      'pack-a@1.0',
    );
    expect(getAcademyNextAttemptNumber(current, 'activity-a')).toBe(3);
    expect(createAcademyLearningEvent(
      pack,
      activity,
      current,
      { type: 'hint_viewed' },
    )).toMatchObject({
      activityId: 'activity-a',
      attemptNumber: 3,
      type: 'hint_viewed',
      graded: false,
      hintUsed: true,
    });
  });

  it('rejects a stale attempt number without mutating progress', () => {
    const key = getAcademyProgressContentKey('pack-a', '1.0');
    expect(() => useAcademyProgressStore.getState().markActivityCompleted(
      key,
      'activity-a',
      'incorrect',
      { attemptNumber: 2 },
    )).toThrow('Activity activity-a expected submission attempt 1.');
    expect(useAcademyProgressStore.getState().byContentVersion[key]).toBeUndefined();
  });

  it('preserves historical objective correctCount on later incorrect attempt per A29', () => {
    const key = getAcademyProgressContentKey('sanad-academy-core', '1.3.0');
    const store = useAcademyProgressStore.getState();

    store.markActivityCompleted(key, 'activity-q1', 'correct');
    store.recordObjectiveAssessment(key, 'obj-1', 'correct', '2026-04-01T10:00:00.000Z');
    store.markActivityCompleted(key, 'activity-q1', 'incorrect');
    store.recordObjectiveAssessment(key, 'obj-1', 'incorrect', '2026-04-01T10:05:00.000Z');

    const progress = getAcademyProgressSnapshot(useAcademyProgressStore.getState().byContentVersion, key);
    expect(progress.firstAttemptOutcomes['activity-q1']).toEqual({
      outcome: 'correct',
      hintUsed: false,
    });
    expect(progress.activityOutcomes['activity-q1']).toBe('incorrect');
    expect(progress.objectiveProgress['obj-1']).toMatchObject({
      attemptCount: 2,
      correctCount: 1,
      incorrectCount: 1,
      lastOutcome: 'incorrect',
      state: 'in_progress',
    });
  });
});
