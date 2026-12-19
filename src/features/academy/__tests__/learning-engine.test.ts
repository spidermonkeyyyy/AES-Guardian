import {
  DEFAULT_ACADEMY_REVISION_CONFIG,
  addUtcDays,
  createEmptyObjectiveProgress,
  getObjectiveDisplayState,
  getRevisionRecommendations,
  isWeakObjective,
  markObjectiveRevisionCompleted,
  recordObjectiveAssessment,
} from '../learning-engine';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import { validateAcademyContent } from '../validation';

describe('Academy learning and revision support', () => {
  it('records one correct response without claiming mastery', () => {
    let progress = createEmptyObjectiveProgress('objective-a');
    expect(progress.state).toBe('not_started');

    progress = recordObjectiveAssessment(progress, 'correct', '2026-12-03T10:00:00.000Z');
    expect(progress.state).toBe('correct_response_observed');
    expect(progress.revisionDueAt).toBe('2026-12-04T10:00:00.000Z');
    progress = recordObjectiveAssessment(progress, 'correct', '2026-12-03T10:01:00.000Z');
    expect(progress.state).toBe('correct_response_observed');
    expect(progress.successfulRevisionCount).toBe(0);
  });

  it('schedules the configured 1, 3, 7 and 21-day retrieval sequence', () => {
    let progress = createEmptyObjectiveProgress('objective-a');
    progress = recordObjectiveAssessment(progress, 'correct', '2026-12-03T10:00:00.000Z');
    expect(progress.revisionDueAt).toBe('2026-12-04T10:00:00.000Z');

    progress = markObjectiveRevisionCompleted(progress, 'correct', progress.revisionDueAt!);
    expect(progress.revisionDueAt).toBe('2026-12-07T10:00:00.000Z');
    progress = markObjectiveRevisionCompleted(progress, 'correct', progress.revisionDueAt!);
    expect(progress.revisionDueAt).toBe('2026-12-14T10:00:00.000Z');
    progress = markObjectiveRevisionCompleted(progress, 'correct', progress.revisionDueAt!);
    expect(progress.revisionDueAt).toBe('2027-01-04T10:00:00.000Z');
    progress = markObjectiveRevisionCompleted(progress, 'correct', progress.revisionDueAt!);
    expect(progress.revisionDueAt).toBe('2027-01-25T10:00:00.000Z');
  });

  it('restarts the sequence at one day after an incorrect revision', () => {
    let progress = createEmptyObjectiveProgress('objective-a');
    progress = recordObjectiveAssessment(progress, 'incorrect', '2026-12-03T10:00:00.000Z');
    expect(progress.state).toBe('in_progress');
    expect(progress.lastOutcome).toBe('incorrect');
    expect(progress.revisionDueAt).toBe('2026-12-04T10:00:00.000Z');
    progress = markObjectiveRevisionCompleted(progress, 'correct', progress.revisionDueAt!);
    expect(progress.successfulRevisionCount).toBe(1);
    progress = markObjectiveRevisionCompleted(progress, 'incorrect', progress.revisionDueAt!);
    expect(progress.successfulRevisionCount).toBe(0);
    expect(progress.revisionDueAt).toBe('2026-12-08T10:00:00.000Z');
  });

  it('adds UTC days without changing local-time interpretation', () => {
    expect(addUtcDays('2026-12-03T10:00:00.000Z', 1))
      .toBe('2026-12-04T10:00:00.000Z');
  });

  it('identifies weak objectives and returns only due recommendations by default', () => {
    let weak = createEmptyObjectiveProgress('objective-weak');
    weak = recordObjectiveAssessment(weak, 'incorrect', '2026-12-03T10:00:00.000Z');
    expect(isWeakObjective(weak)).toBe(true);

    expect(getRevisionRecommendations(
      { 'objective-weak': weak },
      '2026-12-03T12:00:00.000Z',
    )).toEqual([]);
    expect(getRevisionRecommendations(
      { 'objective-weak': weak },
      '2026-12-04T10:00:00.000Z',
    )).toEqual([{
      objectiveId: 'objective-weak',
      dueAt: '2026-12-04T10:00:00.000Z',
      reason: 'incorrect',
    }]);
  });

  it('can include an upcoming revision only when explicitly requested', () => {
    let progress = createEmptyObjectiveProgress('objective-a');
    progress = recordObjectiveAssessment(progress, 'correct', '2026-12-03T10:00:00.000Z');
    expect(getRevisionRecommendations(
      { 'objective-a': progress },
      '2026-12-03T11:00:00.000Z',
    )).toEqual([]);
    expect(getRevisionRecommendations(
      { 'objective-a': progress },
      '2026-12-03T11:00:00.000Z',
      true,
    )).toHaveLength(1);
  });

  it('shows a due-for-revision state without changing stored objective state', () => {
    let progress = createEmptyObjectiveProgress('objective-a');
    progress = recordObjectiveAssessment(progress, 'correct', '2026-12-03T10:00:00.000Z');

    expect(getObjectiveDisplayState(
      progress,
      '2026-12-03T12:00:00.000Z',
    )).toBe('correct_response_observed');
    expect(getObjectiveDisplayState(
      progress,
      '2026-12-04T10:00:00.000Z',
    )).toBe('due_for_revision');
    expect(progress.state).toBe('correct_response_observed');
  });

  it('uses the established provisional intervals without treating them as validated', () => {
    expect(DEFAULT_ACADEMY_REVISION_CONFIG.intervalsDays).toEqual([1, 3, 7, 21]);
  });

  it('links each core lesson objective to its assessment and localized feedback', () => {
    const coreLessons = BUNDLED_ACADEMY_CONTENT.lessons.filter(
      (lesson) => lesson.curriculumScope !== 'supplementary',
    );
    expect(coreLessons).toHaveLength(15);

    for (const lesson of coreLessons) {
      expect(lesson.objectiveIds?.length).toBeGreaterThan(0);
      expect(lesson.activityIds.length).toBeGreaterThan(0);
      for (const objectiveId of lesson.objectiveIds ?? []) {
        const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find(({ id }) => id === objectiveId);
        expect(objective).toBeDefined();
        expect(objective?.lessonId).toBe(lesson.id);
        if (lesson.id !== 'module-understand-followup-lesson-04') {
          for (const activityId of lesson.activityIds) {
            const activity = BUNDLED_ACADEMY_CONTENT.activities.find(({ id }) => id === activityId);
            expect(activity?.objectiveIds).toContain(objectiveId);
            if (activity?.type !== 'constructed_recall' && activity?.type !== 'scenario_branch') {
              expect(objective?.assessmentActivityIds).toContain(activityId);
            }
            expect(activity?.feedback.fr?.trim()).toBeTruthy();
            expect(activity?.feedback.en?.trim()).toBeTruthy();
            expect(activity?.feedback.ar?.trim()).toBeTruthy();
          }
        }
      }
    }
  });

  it('preserves the supplementary production resource and clinical-gated core lessons', () => {
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(BUNDLED_ACADEMY_CONTENT.status).toBe('published');
    expect(BUNDLED_ACADEMY_CONTENT.lessons).toHaveLength(23);
    expect(BUNDLED_ACADEMY_CONTENT.activities).toHaveLength(56);
    expect(BUNDLED_ACADEMY_CONTENT.modules[0].status).toBe('draft');
    expect(BUNDLED_ACADEMY_CONTENT.modules.slice(1).every((module) => module.status === 'draft')).toBe(true);
    expect(BUNDLED_ACADEMY_CONTENT.lessons
      .filter((lesson) => lesson.status === 'under_clinical_review')
      .map((lesson) => lesson.id))
      .toEqual([
        'lesson-active-retrieval',
        'lesson-p14-reporting-and-prevention-scenario',
        'lesson-immediate-exposure-response',
        'lesson-hand-hygiene-rubbing-movements',
        'lesson-ppe-donning-doffing-cdc-example-1',
      ]);
  });

  it('validates preview content separately and does not merge it into the production pack', () => {
    expect(validateAcademyContent(PREVIEW_ACADEMY_CONTENT)).toEqual([]);
    expect(PREVIEW_ACADEMY_CONTENT.id).toBe('sanad-academy-preview');
    expect(PREVIEW_ACADEMY_CONTENT.lessons).toHaveLength(3);
    expect(PREVIEW_ACADEMY_CONTENT.objectives).toHaveLength(3);
    expect(PREVIEW_ACADEMY_CONTENT.activities).toHaveLength(3);
    expect(BUNDLED_ACADEMY_CONTENT.modules).toHaveLength(5);
    expect(BUNDLED_ACADEMY_CONTENT.modules.some((module) => module.id.startsWith('preview-'))).toBe(false);
  });

  it('rejects activity-to-objective links that reference unknown objectives', () => {
    const pack = {
      ...BUNDLED_ACADEMY_CONTENT,
      status: 'draft' as const,
      activities: [{
        id: 'activity-synthetic',
        type: 'mcq' as const,
        status: 'draft' as const,
        prompt: { fr: 'Question synthétique', en: 'Synthetic question', ar: 'سؤال تركيبي' },
        feedback: { fr: 'Synthétique', en: 'Synthetic', ar: 'تركيبي' },
        options: [{
          id: 'option-a',
          text: { fr: 'A', en: 'A', ar: 'أ' },
        }],
        correctOptionId: 'option-a',
        objectiveIds: ['objective-missing'],
      }],
    };
    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) => issue.includes('objective-missing'))).toBe(true);
  });
});
