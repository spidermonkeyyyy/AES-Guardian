import type { TranslationKey } from '../../localization';
import type { AcademyActivity } from './activities';
import type {
  AcademyContentPack,
  AcademyLocale,
  AcademyLesson,
} from './types';
import { localizedAcademyText } from './usePublishedAcademy';
import {
  getAcademyLessonProgressStatus,
  type AcademyProgressSnapshot,
} from './learner-progress';

export type AcademyMissionKind = 'module' | 'lesson' | 'activity' | 'scenario';

interface MissionBase {
  id: string;
  kind: AcademyMissionKind;
  resourceTitle: string;
}

export interface AcademyLearningSuggestion {
  id: string;
  kind: 'glossary';
  termId: string;
  resourceTitle: string;
}

export type AcademyMission =
  | (MissionBase & {
    kind: 'module';
    moduleId: string;
    lessonIds: string[];
    activityIds: string[];
  })
  | (MissionBase & { kind: 'lesson'; moduleId: string; lessonId: string; activityIds: string[] })
  | (MissionBase & { kind: 'activity'; moduleId: string; lessonId: string; activityId: string })
  | (MissionBase & { kind: 'scenario'; moduleId: string; lessonId: string; activityId: string });

export function getAcademyMissionCopyKeys(
  kind: AcademyMissionKind,
): { title: TranslationKey; purpose: TranslationKey } {
  switch (kind) {
    case 'module':
      return { title: 'academy.mission.module.title', purpose: 'academy.mission.module.purpose' };
    case 'lesson':
      return { title: 'academy.mission.lesson.title', purpose: 'academy.mission.lesson.purpose' };
    case 'activity':
      return { title: 'academy.mission.activity.title', purpose: 'academy.mission.activity.purpose' };
    case 'scenario':
      return { title: 'academy.mission.scenario.title', purpose: 'academy.mission.scenario.purpose' };
  }
}

export function buildAcademyMissions(
  pack: AcademyContentPack,
  locale: AcademyLocale,
): AcademyMission[] {
  const missions: AcademyMission[] = [];
  const modules = pack.modules.filter((module) =>
    module.status === 'published' &&
    Boolean(localizedAcademyText(module.title, locale)));
  const moduleIds = new Set(modules.map(({ id }) => id));
  const lessons = pack.lessons.filter((lesson) =>
    lesson.status === 'published' &&
    moduleIds.has(lesson.moduleId) &&
    Boolean(localizedAcademyText(lesson.title, locale)));

  const lessonActivities = (lesson: AcademyLesson) => lesson.activityIds.flatMap((id) => {
    const activity = pack.activities.find((item) =>
      item.id === id && item.status === 'published');
    return activity ? [activity] : [];
  });

  for (const module of modules) {
    const moduleLessons = lessons.filter((lesson) => lesson.moduleId === module.id);
    const moduleActivities = moduleLessons.flatMap(lessonActivities);
    if (moduleActivities.length === 0) continue;
    missions.push({
      id: `discover-module:${module.id}`,
      kind: 'module',
      moduleId: module.id,
      lessonIds: moduleLessons.map(({ id }) => id),
      activityIds: moduleActivities.map(({ id }) => id),
      resourceTitle: localizedAcademyText(module.title, locale) ?? '',
    });
  }

  for (const lesson of lessons) {
    const activities = lessonActivities(lesson);
    if (activities.length === 0) continue;
    missions.push({
      id: `complete-lesson:${lesson.id}`,
      kind: 'lesson',
      moduleId: lesson.moduleId,
      lessonId: lesson.id,
      activityIds: activities.map(({ id }) => id),
      resourceTitle: localizedAcademyText(lesson.title, locale) ?? '',
    });
  }

  const activityTarget = lessons.flatMap((lesson) => lessonActivities(lesson).map((activity) => ({
    moduleId: lesson.moduleId,
    lessonId: lesson.id,
    activity,
  })));
  const standardTarget = activityTarget.find(({ activity }) =>
    activity.type !== 'scenario_branch' && Boolean(localizedActivityTitle(activity, locale)));
  if (standardTarget) {
    missions.push({
      id: `submit-activity:${standardTarget.activity.id}`,
      kind: 'activity',
      moduleId: standardTarget.moduleId,
      lessonId: standardTarget.lessonId,
      activityId: standardTarget.activity.id,
      resourceTitle: localizedActivityTitle(standardTarget.activity, locale) ?? '',
    });
  }
  const scenarioTarget = activityTarget.find(({ activity }) =>
    activity.type === 'scenario_branch' && Boolean(localizedActivityTitle(activity, locale)));
  if (scenarioTarget) {
    missions.push({
      id: `complete-scenario:${scenarioTarget.activity.id}`,
      kind: 'scenario',
      moduleId: scenarioTarget.moduleId,
      lessonId: scenarioTarget.lessonId,
      activityId: scenarioTarget.activity.id,
      resourceTitle: localizedActivityTitle(scenarioTarget.activity, locale) ?? '',
    });
  }

  return missions;
}

export function buildAcademyLearningSuggestions(
  pack: AcademyContentPack,
  locale: AcademyLocale,
): AcademyLearningSuggestion[] {
  return (pack.glossaryTerms ?? []).flatMap((term) => {
    const resourceTitle = localizedAcademyText(term.term, locale);
    const definition = localizedAcademyText(term.definition, locale);
    return term.status === 'published' && resourceTitle && definition
      ? [{
        id: `glossary-suggestion:${term.id}`,
        kind: 'glossary' as const,
        termId: term.id,
        resourceTitle,
      }]
      : [];
  });
}

export function getAcademyMissionStatus(
  mission: AcademyMission,
  progress: AcademyProgressSnapshot,
): 'not_started' | 'in_progress' | 'completed' {
  switch (mission.kind) {
    case 'module':
      if (mission.activityIds.some((id) => progress.completedActivityIds.includes(id))) {
        return 'completed';
      }
      if (mission.lessonIds.some((lessonId) => progress.openedLessonIds.includes(lessonId)) ||
          mission.activityIds.some((id) => progress.attemptedActivityIds.includes(id))) {
        return 'in_progress';
      }
      return 'not_started';
    case 'lesson':
      return getAcademyLessonProgressStatus(
        mission.lessonId,
        mission.activityIds,
        progress,
      );
    case 'activity':
      return progress.completedActivityIds.includes(mission.activityId)
        ? 'completed'
        : progress.attemptedActivityIds.includes(mission.activityId)
          ? 'in_progress'
          : 'not_started';
    case 'scenario':
      return progress.completedScenarioIds.includes(mission.activityId)
        ? 'completed'
        : progress.attemptedActivityIds.includes(mission.activityId)
          ? 'in_progress'
          : 'not_started';
  }
}

function localizedActivityTitle(
  activity: AcademyActivity,
  locale: AcademyLocale,
): string | undefined {
  return activity.type === 'scenario_branch'
    ? localizedAcademyText(activity.scenarioLabel, locale) ??
      localizedAcademyText(activity.prompt, locale)
    : localizedAcademyText(activity.prompt, locale);
}
