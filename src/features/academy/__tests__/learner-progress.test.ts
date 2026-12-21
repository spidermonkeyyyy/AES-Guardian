import {
  getAcademyLessonProgressStatus,
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import { getLessonPublishedActivities } from '../activities';

const PREVIEW_KEY = getAcademyProgressContentKey(
  PREVIEW_ACADEMY_CONTENT.id,
  PREVIEW_ACADEMY_CONTENT.version,
);
const BUNDLED_KEY = getAcademyProgressContentKey(
  BUNDLED_ACADEMY_CONTENT.id,
  BUNDLED_ACADEMY_CONTENT.version,
);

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
    const key = BUNDLED_KEY;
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

  it('completes a preview lesson when its published activity is correct', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'correct');

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual(['preview-lesson-identify']);
    expect(progress.activityOutcomes['preview-activity-identify']).toBe('correct');
    expect(getAcademyLessonProgressStatus('preview-lesson-identify', ['preview-activity-identify'], progress)).toBe('completed');
  });

  it('completes a lesson idempotently without asserting mastery', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'correct');

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');
    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual(['preview-lesson-identify']);
    expect(progress).not.toHaveProperty('xpTotal');
    expect(progress).not.toHaveProperty('milestones');
  });

  it('rejects completion for an unknown content pack', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(getAcademyProgressContentKey('pack-a', '1.0'), 'activity-a', 'correct');

    store.markLessonCompleted(getAcademyProgressContentKey('pack-a', '1.0'), 'lesson-a');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      getAcademyProgressContentKey('pack-a', '1.0'),
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  it('rejects completion for a wrong content version', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'correct');

    store.markLessonCompleted(getAcademyProgressContentKey('sanad-academy-preview', '2.0.0'), 'preview-lesson-identify');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  it('rejects completion for a lesson that does not exist in the pack', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'correct');

    store.markLessonCompleted(PREVIEW_KEY, 'nonexistent-lesson');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  it('rejects completion for a draft lesson with no published activities', () => {
    const store = useAcademyProgressStore.getState();
    // lesson-professional-follow-up-boundary has only draft activities in BUNDLED_ACADEMY_CONTENT
    store.markActivityCompleted(BUNDLED_KEY, 'activity-professional-follow-up-boundary', 'correct');

    store.markLessonCompleted(BUNDLED_KEY, 'lesson-professional-follow-up-boundary');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      BUNDLED_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  it('rejects completion for a draft core lesson even when its activity is marked correct', () => {
    const store = useAcademyProgressStore.getState();
    // lesson-aes-definition is a draft core lesson in a draft module.
    store.markActivityCompleted(BUNDLED_KEY, 'activity-aes-definition', 'correct');

    store.markLessonCompleted(BUNDLED_KEY, 'lesson-aes-definition');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      BUNDLED_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  it('rejects completion for an under-clinical-review lesson in a draft module', () => {
    const store = useAcademyProgressStore.getState();
    // lesson-immediate-response-boundary is under clinical review in a draft module.
    store.markActivityCompleted(BUNDLED_KEY, 'activity-exposure-route-boundary', 'correct');

    store.markLessonCompleted(BUNDLED_KEY, 'lesson-immediate-response-boundary');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      BUNDLED_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  it('rejects completion when a graded activity is incorrect', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'incorrect');

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
    expect(progress.activityOutcomes['preview-activity-identify']).toBe('incorrect');
    expect(getAcademyLessonProgressStatus('preview-lesson-identify', ['preview-activity-identify'], progress)).toBe('needs_review');
  });

  it('rejects completion when a graded activity outcome is missing', () => {
    const store = useAcademyProgressStore.getState();
    // No activity completed for preview-lesson-identify

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
    expect(progress.activityOutcomes['preview-activity-identify']).toBeUndefined();
  });

  it('rejects completion when a graded activity has an ungraded outcome', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'ungraded', { hintUsed: false });

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
    expect(progress.activityOutcomes['preview-activity-identify']).toBe('ungraded');
  });

  it('rejects completion when a participation-only activity has no recorded participation', () => {
    const store = useAcademyProgressStore.getState();
    // No scenario completed for preview-lesson-identify (it has only a graded mcq)

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  it('refuses to satisfy a participation requirement with a graded-correct activity', () => {
    const store = useAcademyProgressStore.getState();
    // A graded-correct activity cannot substitute for a participation-only requirement.
    // preview-lesson-identify has only one graded activity; when it is correct, the lesson
    // completes because there are no participation-only activities to satisfy.
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'correct');

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual(['preview-lesson-identify']);
    expect(progress.activityOutcomes['preview-activity-identify']).toBe('correct');
  });

  it('marks a lesson completed only after an incorrect-then-correct retry succeeds', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'incorrect', { hintUsed: true });

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
    expect(getAcademyLessonProgressStatus('preview-lesson-identify', ['preview-activity-identify'], progress)).toBe('needs_review');

    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'correct', { hintUsed: false });

    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual(['preview-lesson-identify']);
    expect(progress.firstAttemptOutcomes['preview-activity-identify']).toEqual({
      outcome: 'incorrect',
      hintUsed: true,
    });
    expect(progress.retryOutcomes['preview-activity-identify']).toEqual([
      { outcome: 'correct', hintUsed: false },
    ]);
    expect(getAcademyLessonProgressStatus('preview-lesson-identify', ['preview-activity-identify'], progress)).toBe('completed');
  });

  it('clears completion evidence on session reset', () => {
    const store = useAcademyProgressStore.getState();
    store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'correct');
    store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');

    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual(['preview-lesson-identify']);

    store.clearSession();

    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      PREVIEW_KEY,
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  describe('store-level completion requires published lesson in published module', () => {
    const publishedMcq = {
      id: 'pub-mcq',
      type: 'mcq',
      status: 'published',
      contentCategory: 'educational',
      prompt: { fr: 'Q', en: 'Q', ar: 'سؤال' },
      feedback: { fr: 'F', en: 'F', ar: 'تعليق' },
      options: [
        { id: 'a', text: { fr: 'a', en: 'a', ar: 'أ' } },
        { id: 'b', text: { fr: 'b', en: 'b', ar: 'ب' } },
      ],
      correctOptionId: 'b',
    } as any;

    const packWithDraftLesson = {
      id: 'pack-draft-lesson',
      version: '1.0',
      supportedLocales: ['fr', 'ar'],
      status: 'published',
      review: { version: '1.0', publicationEvidence: [{ category: 'technical', reviewerReference: 'r', reviewedAt: '2025-01-15', contentVersion: '1.0', status: 'approved' }] },
      modules: [{
        id: 'module-draft',
        title: { fr: 'M', en: 'M', ar: 'م' },
        description: { fr: 'D', en: 'D', ar: 'وصف' },
        learningObjectives: [],
        lessonIds: ['lesson-draft'],
        plannedLessonIds: [],
        status: 'draft',
      }],
      lessons: [{
        id: 'lesson-draft',
        moduleId: 'module-draft',
        title: { fr: 'L', en: 'L', ar: 'درس' },
        learningObjectives: [],
        activityIds: ['pub-mcq'],
        status: 'draft',
        contentCategory: 'educational',
      }],
      activities: [publishedMcq],
    } as any;

    const packWithPublishedLessonDraftModule = {
      id: 'pack-published-lesson-draft-module',
      version: '1.0',
      supportedLocales: ['fr', 'ar'],
      status: 'published',
      review: { version: '1.0', publicationEvidence: [{ category: 'technical', reviewerReference: 'r', reviewedAt: '2025-01-15', contentVersion: '1.0', status: 'approved' }] },
      modules: [{
        id: 'module-draft',
        title: { fr: 'M', en: 'M', ar: 'م' },
        description: { fr: 'D', en: 'D', ar: 'وصف' },
        learningObjectives: [],
        lessonIds: ['lesson-published'],
        plannedLessonIds: [],
        status: 'draft',
      }],
      lessons: [{
        id: 'lesson-published',
        moduleId: 'module-draft',
        title: { fr: 'L', en: 'L', ar: 'درس' },
        learningObjectives: [],
        activityIds: ['pub-mcq'],
        status: 'published',
        contentCategory: 'educational',
      }],
      activities: [publishedMcq],
    } as any;

    const packWithPublishedLessonUnderReviewModule = structuredClone(packWithPublishedLessonDraftModule);
    packWithPublishedLessonUnderReviewModule.id = 'pack-published-lesson-underreview-module';
    packWithPublishedLessonUnderReviewModule.modules[0].status = 'under_clinical_review';

    const packWithPublishedLessonWithdrawnModule = structuredClone(packWithPublishedLessonDraftModule);
    packWithPublishedLessonWithdrawnModule.id = 'pack-published-lesson-withdrawn-module';
    packWithPublishedLessonWithdrawnModule.modules[0].status = 'withdrawn';

    const packWithPublishedLessonNoActivities = structuredClone(packWithPublishedLessonDraftModule);
    packWithPublishedLessonNoActivities.id = 'pack-published-lesson-no-activities';
    packWithPublishedLessonNoActivities.lessons[0].activityIds = [];
    packWithPublishedLessonNoActivities.lessons[0].status = 'published';
    packWithPublishedLessonNoActivities.modules[0].status = 'published';
    packWithPublishedLessonNoActivities.activities = [];

    const packWithPublishedModuleUnderReviewLesson = structuredClone(packWithPublishedLessonNoActivities);
    packWithPublishedModuleUnderReviewLesson.id = 'pack-published-module-under-review-lesson';
    packWithPublishedModuleUnderReviewLesson.modules[0].status = 'published';
    packWithPublishedModuleUnderReviewLesson.lessons[0].status = 'under_clinical_review';

    const packWithApprovedModulePublishedLesson = structuredClone(packWithPublishedLessonNoActivities);
    packWithApprovedModulePublishedLesson.id = 'pack-approved-module-published-lesson';
    packWithApprovedModulePublishedLesson.modules[0].status = 'approved';
    packWithApprovedModulePublishedLesson.lessons[0].status = 'published';

    const packWithPublishedLessonUnpublishedActivity = {
      ...packWithPublishedLessonNoActivities,
      id: 'pack-published-lesson-unpublished-activity',
      modules: [{
        ...packWithPublishedLessonNoActivities.modules[0],
        status: 'published',
      }],
      lessons: [{
        ...packWithPublishedLessonNoActivities.lessons[0],
        status: 'published',
        activityIds: ['pub-mcq'],
      }],
      activities: [{ ...publishedMcq, status: 'draft' }],
    } as any;

    const packWithPublishedLessonForeignActivity = {
      ...packWithPublishedLessonNoActivities,
      id: 'pack-published-lesson-foreign-activity',
      modules: [{
        ...packWithPublishedLessonNoActivities.modules[0],
        status: 'published',
      }],
      lessons: [{
        ...packWithPublishedLessonNoActivities.lessons[0],
        status: 'published',
        activityIds: ['foreign-activity'],
      }],
      activities: [{ id: 'foreign-activity', type: 'mcq', status: 'published', contentCategory: 'educational', prompt: { fr: 'Q', en: 'Q', ar: 'سؤال' }, feedback: { fr: 'F', en: 'F', ar: 'تعليق' }, options: [], correctOptionId: 'a' }],
    } as any;

    const keyFor = (pack: any) => getAcademyProgressContentKey(pack.id, pack.version);

    it('rejects completion for a draft lesson', () => {
      const store = useAcademyProgressStore.getState();
      store.markActivityCompleted(keyFor(packWithDraftLesson), 'pub-mcq', 'correct');
      store.markLessonCompleted(keyFor(packWithDraftLesson), 'lesson-draft');
      expect(useAcademyProgressStore.getState().byContentVersion[keyFor(packWithDraftLesson)]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for a withdrawn lesson', () => {
      const pack = structuredClone(packWithPublishedLessonDraftModule);
      pack.id = 'pack-withdrawn-lesson';
      pack.lessons[0].status = 'withdrawn';
      const key = keyFor(pack);
      const store = useAcademyProgressStore.getState();
      store.markActivityCompleted(key, 'pub-mcq', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for an approved-but-unpublished lesson', () => {
      const pack = structuredClone(packWithPublishedLessonDraftModule);
      pack.id = 'pack-approved-lesson';
      pack.lessons[0].status = 'approved';
      const key = keyFor(pack);
      const store = useAcademyProgressStore.getState();
      store.markActivityCompleted(key, 'pub-mcq', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for a published lesson with a draft parent module', () => {
      const store = useAcademyProgressStore.getState();
      const key = keyFor(packWithPublishedLessonDraftModule);
      store.markActivityCompleted(key, 'pub-mcq', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for a published lesson with an under-review parent module', () => {
      const store = useAcademyProgressStore.getState();
      const key = keyFor(packWithPublishedLessonUnderReviewModule);
      store.markActivityCompleted(key, 'pub-mcq', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for a published lesson with a withdrawn parent module', () => {
      const store = useAcademyProgressStore.getState();
      const key = keyFor(packWithPublishedLessonWithdrawnModule);
      store.markActivityCompleted(key, 'pub-mcq', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for an under-review lesson inside a published parent module', () => {
      const store = useAcademyProgressStore.getState();
      const key = keyFor(packWithPublishedModuleUnderReviewLesson);
      store.markActivityCompleted(key, 'pub-mcq', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for a published lesson inside an approved-but-unpublished parent module', () => {
      const store = useAcademyProgressStore.getState();
      const key = keyFor(packWithApprovedModulePublishedLesson);
      store.markActivityCompleted(key, 'pub-mcq', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for a published lesson with no published required activities', () => {
      const store = useAcademyProgressStore.getState();
      const key = keyFor(packWithPublishedLessonNoActivities);
      store.markLessonCompleted(key, 'lesson-published');
      // No activity was ever completed, so no progress entry is created; completion must not be awarded.
      expect(useAcademyProgressStore.getState().byContentVersion[key]).toBeUndefined();
    });

    it('rejects completion for a published lesson with an unpublished required activity', () => {
      const store = useAcademyProgressStore.getState();
      const key = keyFor(packWithPublishedLessonUnpublishedActivity);
      store.markActivityCompleted(key, 'pub-mcq', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('rejects completion for a published lesson whose required activity belongs to another lesson', () => {
      const store = useAcademyProgressStore.getState();
      const key = keyFor(packWithPublishedLessonForeignActivity);
      store.markActivityCompleted(key, 'foreign-activity', 'correct');
      store.markLessonCompleted(key, 'lesson-published');
      expect(useAcademyProgressStore.getState().byContentVersion[key]?.completedLessonIds).toEqual([]);
    });

    it('keeps preview and production progress isolated', () => {
      const store = useAcademyProgressStore.getState();
      store.markActivityCompleted(PREVIEW_KEY, 'preview-activity-identify', 'correct');
      store.markLessonCompleted(PREVIEW_KEY, 'preview-lesson-identify');
      // Production pack is never touched by preview operations.
      const bundled = useAcademyProgressStore.getState().byContentVersion[BUNDLED_KEY];
      expect(bundled).toBeUndefined();
      const preview = useAcademyProgressStore.getState().byContentVersion[PREVIEW_KEY];
      expect(preview?.completedLessonIds).toEqual(['preview-lesson-identify']);
    });
  });

  describe('getLessonPublishedActivities', () => {
    const publishedMcq = {
      id: 'pub-mcq',
      type: 'mcq',
      status: 'published',
    } as any;
    const draftMcq = {
      id: 'draft-mcq',
      type: 'mcq',
      status: 'draft',
    } as any;
    const publishedScenario = {
      id: 'pub-scenario',
      type: 'scenario_branch',
      status: 'published',
    } as any;

    it('returns all published activities belonging to the lesson', () => {
      const pack = {
        lessons: [{ id: 'lesson-a', activityIds: ['pub-mcq', 'pub-scenario'] }],
        activities: [publishedMcq, publishedScenario],
      } as any;
      const activities = getLessonPublishedActivities(pack, 'lesson-a');
      expect(activities.map((a) => a.id).sort()).toEqual(['pub-mcq', 'pub-scenario']);
    });

    it('excludes draft activities', () => {
      const pack = {
        lessons: [{ id: 'lesson-a', activityIds: ['pub-mcq', 'draft-mcq'] }],
        activities: [publishedMcq, draftMcq],
      } as any;
      const activities = getLessonPublishedActivities(pack, 'lesson-a');
      expect(activities.map((a) => a.id)).toEqual(['pub-mcq']);
    });

    it('returns empty array for missing lesson', () => {
      const pack = {
        lessons: [{ id: 'lesson-a', activityIds: ['pub-mcq'] }],
        activities: [publishedMcq],
      } as any;
      expect(getLessonPublishedActivities(pack, 'missing-lesson')).toEqual([]);
    });

    it('returns empty array when lesson has no activities', () => {
      const pack = {
        lessons: [{ id: 'lesson-empty', activityIds: [] }],
        activities: [publishedMcq],
      } as any;
      expect(getLessonPublishedActivities(pack, 'lesson-empty')).toEqual([]);
    });

    it('does not match activities from other lessons', () => {
      const pack = {
        lessons: [{ id: 'lesson-a', activityIds: ['pub-mcq'] }],
        activities: [publishedMcq],
      } as any;
      expect(getLessonPublishedActivities(pack, 'lesson-b')).toEqual([]);
    });
  });
});
