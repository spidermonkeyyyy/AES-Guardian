import { useEffect, useState } from 'react';
import { getLayoutTextAlign, useLocale } from '../../localization';
import { AcademyContentLoadError, loadBundledAcademy, loadPublishedAcademyContent } from './loader';
import type { AcademyLoadResult } from './loader';
import type { AcademyContentPack, AcademyLocale, AcademyModule, AcademyLesson, LocalizedText } from './types';

export function getAcademyTextLayout(direction: 'ltr' | 'rtl') {
  return {
    textAlign: getLayoutTextAlign(direction),
    writingDirection: direction,
  } as const;
}

export type PublishedAcademyState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; content: AcademyLoadResult };

export function localizedAcademyText(
  value: LocalizedText | undefined,
  locale: AcademyLocale,
): string | undefined {
  const text = value?.[locale]?.trim();
  return text || undefined;
}

export function getPublishedModuleLessons(
  module: AcademyModule,
  lessons: AcademyLesson[],
): AcademyLesson[] {
  if (module.status !== 'published') return [];
  return module.lessonIds.flatMap((lessonId) => {
    const lesson = lessons.find((item) =>
      item.id === lessonId &&
      item.moduleId === module.id &&
      item.curriculumScope !== 'supplementary' &&
      item.status === 'published');
    return lesson ? [lesson] : [];
  });
}

/**
 * Enforces P6-OQ-021 parent-module publication integrity across both core and
 * supplementary lessons: no published child lesson is accessible unless its
 * parent module is also published.
 */
export function isPublishedLessonAccessible(
  pack: AcademyContentPack,
  lesson: AcademyLesson,
): boolean {
  if (lesson.status !== 'published') return false;
  const parentModule = pack.modules.find((item) =>
    item.id === lesson.moduleId && item.status === 'published');
  if (!parentModule) return false;
  return lesson.curriculumScope === 'supplementary'
    ? pack.supplementaryLessonIds?.includes(lesson.id) === true
    : parentModule.lessonIds.includes(lesson.id);
}

export function getPublishedEligibleAcademyLessons(pack: AcademyContentPack): AcademyLesson[] {
  const lessons = new Map<string, AcademyLesson>();

  pack.modules
    .filter((module) => module.status === 'published')
    .forEach((module) => {
      getPublishedModuleLessons(module, pack.lessons).forEach((lesson) => lessons.set(lesson.id, lesson));
    });

  pack.lessons
    .filter((lesson) =>
      lesson.curriculumScope === 'supplementary' &&
      isPublishedLessonAccessible(pack, lesson))
    .forEach((lesson) => lessons.set(lesson.id, lesson));

  return [...lessons.values()];
}

export function usePublishedAcademy(options: { previewPack?: AcademyContentPack } = {}): {
  state: PublishedAcademyState;
  retry: () => void;
} {
  const locale = useLocale();
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<PublishedAcademyState>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    setState({ status: 'loading' });
    try {
      const content = options.previewPack
        ? loadPublishedAcademyContent(options.previewPack, { locale })
        : loadBundledAcademy({ locale });
      if (active) setState({ status: 'ready', content });
    } catch (error) {
      if (!(error instanceof AcademyContentLoadError)) throw error;
      if (active) setState({ status: 'error' });
    }
    return () => {
      active = false;
    };
  }, [attempt, locale, options.previewPack]);

  return {
    state,
    retry: () => setAttempt((current) => current + 1),
  };
}
