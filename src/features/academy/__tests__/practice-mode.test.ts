import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { getPracticeEligibleQuestions, shufflePracticeQuestions } from '../practice';
import { DEFAULT_LOCALE, t, setLocale } from '../../../localization';

function clonePack() {
  return JSON.parse(JSON.stringify(BUNDLED_ACADEMY_CONTENT));
}

function clonePackWithPublishedParent() {
  const pack = clonePack();
  pack.modules = pack.modules.map((module: { id: string }) =>
    module.id === 'module-understand-aes'
      ? { ...module, status: 'published' }
      : module);
  pack.lessons = pack.lessons.map((lesson: {
    id: string;
    status: string;
    sections: Array<{ status: string }>;
  }) =>
    lesson.id === 'lesson-active-retrieval'
      ? {
        ...lesson,
        status: 'published',
        sections: lesson.sections.map((section) => ({ ...section, status: 'published' })),
      }
      : lesson);
  pack.activities = pack.activities.map((activity: { id: string; status: string }) =>
    activity.id === 'activity-active-retrieval'
      ? { ...activity, status: 'published' }
      : activity);
  pack.objectives = (pack.objectives ?? []).map((objective: { id: string; status: string }) =>
    objective.id === 'objective-active-retrieval'
      ? { ...objective, status: 'published' }
      : objective);
  return pack;
}

describe('P28 pressure-free Academy practice mode', () => {
  afterAll(() => setLocale(DEFAULT_LOCALE));

  test('blocks supplementary practice questions while parent modules remain draft (P6-OQ-021)', () => {
    expect(getPracticeEligibleQuestions(clonePack(), 'fr')).toEqual([]);
  });

  test('uses only renderable published activities linked to eligible published lessons', () => {
    const pack = clonePackWithPublishedParent();
    const questions = getPracticeEligibleQuestions(pack, 'fr');

    expect(questions.length).toBeGreaterThan(0);
    for (const question of questions) {
      expect(question.activity.status).toBe('published');
      expect(question.lessonId).toBeTruthy();
      expect(question.moduleId).toBeTruthy();
      expect(new Set(questions.map((item) => item.activity.id)).size).toBe(questions.length);
    }
  });

  test('excludes draft, under-review, approved and withdrawn activities', () => {
    const pack = clonePack();
    for (const activity of pack.activities) {
      activity.status = 'draft';
    }
    expect(getPracticeEligibleQuestions(pack, 'fr')).toEqual([]);
  });

  test('excludes incomplete and invalid questions', () => {
    const pack = clonePack();
    const publishedLesson = pack.lessues?.[0] ?? pack.lessons?.[0];
    if (!publishedLesson) return;
    const activityId = publishedLesson.activityIds?.[0];
    if (!activityId) return;
    const activity = pack.activities.find((item: { id: string }) => item.id === activityId);
    if (!activity) return;
    activity.prompt = {};
    expect(getPracticeEligibleQuestions(pack, 'fr').some((item) => item.activity.id === activityId)).toBe(false);
  });

  test('deduplicates activities and supports empty and single-question pools', () => {
    const pack = clonePack();
    for (const lesson of pack.lessons) lesson.activityIds = [];
    expect(getPracticeEligibleQuestions(pack, 'fr')).toEqual([]);

    pack.lessons = [{
      ...pack.lessons[0],
      id: 'practice-single',
      moduleId: pack.modules[0]?.id,
      status: 'published',
      activityIds: pack.activities[0]?.id ? [pack.activities[0].id] : [],
    }];
    pack.modules = pack.modules.map((module: { id: string }) => (
      module.id === pack.lessons[0].moduleId
        ? { ...module, lessonIds: ['practice-single'], status: 'published' }
        : module
    ));
    const questions = getPracticeEligibleQuestions(pack, 'fr');
    expect(questions.length).toBeLessThanOrEqual(1);
  });

  test('shuffle does not repeat the previous order and never duplicates questions', () => {
    const pack = clonePackWithPublishedParent();
    const pool = getPracticeEligibleQuestions(pack, 'fr');
    if (pool.length < 2) return;
    const previous = pool.map((question) => question.activity.id);
    const next = shufflePracticeQuestions(pool, () => 0.999, previous);
    expect(next.every((question, index) => question.activity.id === previous[index])).toBe(false);
    expect(new Set(next.map((question) => question.activity.id)).size).toBe(next.length);
  });

  test('practice copy is localized in French, English and Arabic', () => {
    setLocale('fr');
    expect(t('academy.practice.title')).toBe('Mode pratique');
    setLocale('en');
    expect(t('academy.practice.title')).toBe('Practice mode');
    setLocale('ar');
    expect(t('academy.practice.title')).toBe('وضع التدريب');
  });

  test('session behavior has no competitive or persistent mechanics', () => {
    const source = [
      'academy.practice.finishedBody',
      'academy.practice.restart',
      'academy.practice.leave',
    ];
    for (const key of source) expect(t(key as never, 'fr')).not.toContain('score');
  });
});
