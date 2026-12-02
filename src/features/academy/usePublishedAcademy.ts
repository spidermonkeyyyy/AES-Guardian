import { useEffect, useState } from 'react';
import { getLayoutTextAlign, useLocale } from '../../localization';
import { AcademyContentLoadError, loadBundledAcademy } from './loader';
import type { AcademyLoadResult } from './loader';
import type { AcademyLocale, AcademyModule, AcademyLesson, LocalizedText } from './types';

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
  return module.lessonIds.flatMap((lessonId) => {
    const lesson = lessons.find((item) =>
      item.id === lessonId &&
      item.moduleId === module.id &&
      item.status === 'published');
    return lesson ? [lesson] : [];
  });
}

export function usePublishedAcademy(): {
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
      const content = loadBundledAcademy({ locale });
      if (active) setState({ status: 'ready', content });
    } catch (error) {
      if (!(error instanceof AcademyContentLoadError)) throw error;
      if (active) setState({ status: 'error' });
    }
    return () => {
      active = false;
    };
  }, [attempt, locale]);

  return {
    state,
    retry: () => setAttempt((current) => current + 1),
  };
}
