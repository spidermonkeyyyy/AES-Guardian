import type { AcademyContentPack } from '../types';
import { getPublishedEligibleAcademyLessons } from '../usePublishedAcademy';
import {
  getAcademyLessonProgressStatus,
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';

const makePack = (): AcademyContentPack => ({
  id: 'tracker-pack',
  version: '1.0',
  status: 'published',
  title: { fr: 'Pack', en: 'Pack', ar: 'حزمة' },
  description: { fr: 'Description', en: 'Description', ar: 'الوصف' },
  modules: [
    {
      id: 'module-published',
      status: 'published',
      title: { fr: 'Publié', en: 'Published', ar: 'منشور' },
      description: { fr: 'Publié', en: 'Published', ar: 'منشور' },
      lessonIds: ['lesson-published', 'lesson-draft'],
      objectiveIds: [],
      sourceReferenceIds: [],
    } as unknown as AcademyContentPack['modules'][number],
  ],
  lessons: [
    {
      id: 'lesson-published',
      moduleId: 'module-published',
      status: 'published',
      title: { fr: 'Leçon publiée', en: 'Published lesson', ar: 'درس منشور' },
      activityIds: ['activity-published'],
      sections: [],
    } as unknown as AcademyContentPack['lessons'][number],
    {
      id: 'lesson-draft',
      moduleId: 'module-published',
      status: 'draft',
      title: { fr: 'Brouillon', en: 'Draft', ar: 'مسودة' },
      activityIds: ['activity-draft'],
      sections: [],
    } as unknown as AcademyContentPack['lessons'][number],
  ],
  activities: [
    {
      id: 'activity-published',
      type: 'true_false',
      status: 'published',
      objectiveIds: [],
    } as unknown as AcademyContentPack['activities'][number],
  ],
  objectives: [],
  sourceReferences: [],
  glossaryTerms: [],
  reviewPackages: [],
  supplementaryLessonIds: [],
} as unknown as AcademyContentPack);

describe('P18 Academy factual progress tracker', () => {
  beforeEach(() => useAcademyProgressStore.getState().clearSession());

  it('includes only published eligible lessons and excludes draft lessons', () => {
    const eligible = getPublishedEligibleAcademyLessons(makePack());
    expect(eligible.map((lesson) => lesson.id)).toEqual(['lesson-published']);
  });

  it('does not complete a lesson by opening or when it has no published activities', () => {
    const key = getAcademyProgressContentKey('tracker-pack', '1.0');
    useAcademyProgressStore.getState().markLessonOpened(key, 'lesson-published');
    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(getAcademyLessonProgressStatus('lesson-published', ['activity-published'], progress))
      .toBe('in_progress');
    expect(getAcademyLessonProgressStatus('lesson-empty', [], progress))
      .toBe('not_started');
  });

  it('keeps incorrect submissions in needs_review until a correct retry and resets cleanly with the session', () => {
    const key = getAcademyProgressContentKey('tracker-pack', '1.0');
    useAcademyProgressStore.getState().markActivityCompleted(key, 'activity-published', 'incorrect');

    let progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.completedActivityIds).toEqual([]);
    expect(getAcademyLessonProgressStatus('lesson-published', ['activity-published'], progress))
      .toBe('needs_review');

    useAcademyProgressStore.getState().markActivityCompleted(key, 'activity-published', 'correct');
    useAcademyProgressStore.getState().markLessonCompleted(key, 'lesson-published');
    useAcademyProgressStore.getState().markLessonCompleted(key, 'lesson-published');

    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.completedLessonIds).toEqual(['lesson-published']);
    expect(getAcademyLessonProgressStatus('lesson-published', ['activity-published'], progress))
      .toBe('completed');

    useAcademyProgressStore.getState().clearSession();
    progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      key,
    );
    expect(progress.completedLessonIds).toEqual([]);
  });

  it('separates progress by pack ID and version', () => {
    const versionOne = getAcademyProgressContentKey('tracker-pack', '1.0');
    const versionTwo = getAcademyProgressContentKey('tracker-pack', '2.0');
    useAcademyProgressStore.getState().markLessonCompleted(versionOne, 'lesson-published');

    expect(getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      versionOne,
    ).completedLessonIds).toEqual(['lesson-published']);
    expect(getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      versionTwo,
    ).completedLessonIds).toEqual([]);
  });
});
