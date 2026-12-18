import {
  ACADEMY_19_CORE_SLOT_READINESS_RECORDS,
  BUNDLED_ACADEMY_CONTENT,
  getAcademyReadinessAudit,
  validateAcademyContent,
  validateAcademyReadinessRegisters,
  validateLifecycleTransition,
} from '..';
import { isRenderableActivity } from '../activities/activity-utils';
import { getPracticeEligibleQuestions } from '../practice';

describe('B14 19-slot Academy content readiness', () => {
  test('defines exactly 19 unique core slots across the five pillars', () => {
    expect(ACADEMY_19_CORE_SLOT_READINESS_RECORDS).toHaveLength(19);
    expect(new Set(ACADEMY_19_CORE_SLOT_READINESS_RECORDS.map((record) => record.slotId)).size).toBe(19);
    expect(['M1', 'M2', 'M3', 'M4', 'M5'].map((pillar) =>
      ACADEMY_19_CORE_SLOT_READINESS_RECORDS.filter((record) => record.pillar === pillar).length,
    )).toEqual([4, 4, 4, 4, 3]);
  });

  test('maps every core slot to its module and preserves placeholder authorship', () => {
    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);
    expect(audit.coreSlotCount).toBe(19);
    expect(audit.authoredCoreSlotIds).toHaveLength(12);
    expect(audit.placeholderCoreSlotIds).toHaveLength(7);
    expect(audit.missingCoreSlotIds).toEqual([]);
    expect(audit.duplicateCoreSlotIds).toEqual([]);
    expect(validateAcademyReadinessRegisters(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  test('detects missing and duplicate slot assignments without mutating the pack', () => {
    const missing = structuredClone(BUNDLED_ACADEMY_CONTENT);
    missing.modules[0].lessonIds = missing.modules[0].lessonIds.filter(
      (lessonId) => lessonId !== 'lesson-aes-definition',
    );
    expect(validateAcademyReadinessRegisters(missing)).toEqual(
      expect.arrayContaining([expect.stringContaining('lesson-aes-definition')]),
    );

    const duplicate = structuredClone(BUNDLED_ACADEMY_CONTENT);
    duplicate.modules[0].lessonIds.push('lesson-aes-definition');
    expect(validateAcademyContentIssueCount(duplicate)).toBeGreaterThan(0);
  });

  test('preserves core/supplementary classification and orphaned P25 exclusions', () => {
    for (const slot of ACADEMY_19_CORE_SLOT_READINESS_RECORDS) {
      expect(slot.curriculumScope).toBe('core');
      expect(slot.publicationEligible).toBe(false);
    }
    expect(BUNDLED_ACADEMY_CONTENT.supplementaryLessonIds).not.toEqual(
      expect.arrayContaining(ACADEMY_19_CORE_SLOT_READINESS_RECORDS.map((slot) => slot.slotId)),
    );
    for (const activity of BUNDLED_ACADEMY_CONTENT.activities.filter((item) => item.type === 'image_hotspot')) {
      expect(activity.status).toBe('under_clinical_review');
    }
  });

  test('allows only forward lifecycle transitions and keeps withdrawn terminal', () => {
    expect(validateLifecycleTransition('draft', 'under_clinical_review')).toBe(true);
    expect(validateLifecycleTransition('under_clinical_review', 'approved')).toBe(true);
    expect(validateLifecycleTransition('approved', 'published')).toBe(true);
    expect(validateLifecycleTransition('published', 'withdrawn')).toBe(true);
    expect(validateLifecycleTransition('withdrawn', 'draft')).toBe(false);
    expect(validateLifecycleTransition('withdrawn', 'published')).toBe(false);
  });

  test('keeps publication eligibility false and excludes every non-published core lesson', () => {
    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);
    expect(audit.publishedEligibleCoreSlotIds).toEqual([]);
    expect(audit.publishedLessonIds).toEqual([]);
  });
});

describe('B15 activity renderers and P28 safeguards', () => {
  test('selects only renderable approved activity types in FR and AR', () => {
    const publishedActivities = BUNDLED_ACADEMY_CONTENT.activities.filter(
      (activity) => activity.status === 'published',
    );
    for (const activity of publishedActivities) {
      expect(['mcq', 'true_false', 'multi_select', 'ordering', 'matching', 'constructed_recall', 'scenario_branch', 'image_hotspot'])
        .toContain(activity.type);
      expect(isRenderableActivity(activity, 'fr') || isRenderableActivity(activity, 'ar')).toBe(true);
    }
  });

  test('falls back safely for incomplete FR/AR activity definitions', () => {
    const activity = structuredClone(
      BUNDLED_ACADEMY_CONTENT.activities.find((item) => item.status === 'published')
      ?? BUNDLED_ACADEMY_CONTENT.activities[0],
    );
    activity.prompt = { fr: '', ar: '' };
    expect(isRenderableActivity(activity, 'fr')).toBe(false);
    expect(isRenderableActivity(activity, 'ar')).toBe(false);
  });

  test('P28 practice pool excludes all draft, review, approved and withdrawn bundled content', () => {
    expect(getPracticeEligibleQuestions(BUNDLED_ACADEMY_CONTENT, 'fr')).toEqual([]);
    expect(getPracticeEligibleQuestions(BUNDLED_ACADEMY_CONTENT, 'ar')).toEqual([]);
  });

  test('Batch A2 Wave 1 lessons and A40 v1.3.3 expose renderable multi-format FR/AR draft activities', () => {
    for (const [lessonId, expectedTypes] of [
      ['lesson-active-retrieval-v1-3', ['mcq', 'scenario_branch', 'constructed_recall']],
      ['lesson-aes-definition', ['mcq', 'matching']],
      ['lesson-aes-routes-categories', ['mcq', 'matching', 'scenario_branch']],
      ['lesson-aes-fluids-and-risk', ['mcq', 'matching']],
      ['lesson-aes-exposure-and-reporting', ['mcq', 'matching', 'mcq', 'constructed_recall']],
      ['lesson-immediate-response-boundary', ['mcq', 'matching', 'scenario_branch']],
      ['module-react-immediately-lesson-04', ['multi_select', 'scenario_branch']],
      ['lesson-professional-consultation-boundary', ['mcq', 'matching', 'scenario_branch']],
      ['lesson-professional-follow-up-boundary', ['mcq', 'matching', 'scenario_branch']],
      ['lesson-prevention-system-safety', ['mcq', 'matching', 'mcq', 'scenario_branch']],
      ['lesson-prevention-standard-precautions', ['mcq', 'matching', 'scenario_branch']],
      ['lesson-prevention-sharps-workspace', ['mcq', 'multi_select', 'scenario_branch']],
    ] as const) {
      const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) => item.id === lessonId);
      expect(lesson?.status).toBe('draft');
      const lessonActivities = (lesson?.activityIds ?? []).map((id) =>
        BUNDLED_ACADEMY_CONTENT.activities.find((activity) => activity.id === id));
      expect(lessonActivities.map((activity) => activity?.type)).toEqual(expectedTypes);
      for (const activity of lessonActivities) {
        expect(activity?.status).toBe('draft');
        if (!activity) throw new Error(`Missing activity for ${lessonId}`);
        expect(isRenderableActivity(activity, 'fr')).toBe(false);
        const simulatedPublished = { ...activity, status: 'published' as const };
        expect(isRenderableActivity(simulatedPublished, 'fr')).toBe(true);
        expect(isRenderableActivity(simulatedPublished, 'ar')).toBe(true);
        expect(isRenderableActivity(simulatedPublished, 'en')).toBe(true);
      }
    }
  });
});

function validateAcademyContentIssueCount(pack: typeof BUNDLED_ACADEMY_CONTENT): number {
  return validateAcademyContent(pack).length;
}
