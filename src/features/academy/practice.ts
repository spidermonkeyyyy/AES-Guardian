import type { AcademyActivity } from './activities';
import { isRenderableActivity } from './activities/activity-utils';
import { getPublishedEligibleAcademyLessons } from './usePublishedAcademy';
import type { AcademyContentPack, AcademyLocale } from './types';

export interface PracticeQuestion {
  activity: AcademyActivity;
  moduleId: string;
  lessonId: string;
  sourceReferenceIds: string[];
}

export function getPracticeEligibleQuestions(
  pack: AcademyContentPack,
  locale: AcademyLocale,
): PracticeQuestion[] {
  const eligibleLessons = getPublishedEligibleAcademyLessons(pack);
  const seen = new Set<string>();
  const questions: PracticeQuestion[] = [];

  for (const lesson of eligibleLessons) {
    for (const activityId of lesson.activityIds) {
      if (seen.has(activityId)) continue;
      const activity = pack.activities.find((item) =>
        item.id === activityId &&
        item.status === 'published');
      if (!activity || !isRenderableActivity(activity, locale)) continue;

      seen.add(activityId);
      questions.push({
        activity,
        moduleId: lesson.moduleId,
        lessonId: lesson.id,
        sourceReferenceIds: [
          ...new Set([
            ...(lesson.review?.sourceReferences ?? []),
            ...(activity.review?.sourceReferences ?? []),
            ...(activity.feedbackSpec?.sourceReferenceIds ?? []),
          ]),
        ],
      });
    }
  }

  return questions.sort((left, right) => {
    const lessonComparison = left.lessonId.localeCompare(right.lessonId);
    return lessonComparison !== 0
      ? lessonComparison
      : left.activity.id.localeCompare(right.activity.id);
  });
}

export function shufflePracticeQuestions(
  questions: readonly PracticeQuestion[],
  random: () => number = Math.random,
  previousOrder: readonly string[] = [],
): PracticeQuestion[] {
  const shuffled = [...questions];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  if (shuffled.length > 1 &&
      previousOrder.length === shuffled.length &&
      shuffled.every((question, index) => question.activity.id === previousOrder[index])) {
    const [first, ...rest] = shuffled;
    return [...rest, first];
  }

  return shuffled;
}
