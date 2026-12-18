import type {
  AcademyContentPack,
  AcademyGlossaryTerm,
  AcademyLesson,
  AcademyLocale,
  LocalizedText,
} from './types';
import { localizedAcademyText } from './usePublishedAcademy';
import {
  compareAcademyLocalizedText,
  matchesNormalizedAcademyQuery,
  normalizeAcademySearchComparable,
  normalizeAcademySearchText,
} from './search-utils';

const SEARCH_LOCALES: AcademyLocale[] = ['fr', 'en', 'ar'];

export function isPublishedGlossaryTerm(
  term: AcademyGlossaryTerm,
  locale: AcademyLocale,
): boolean {
  return term.status === 'published' &&
    Boolean(localizedAcademyText(term.term, locale)) &&
    Boolean(localizedAcademyText(term.definition, locale));
}

export function getPublishedAcademyGlossaryTerms(
  pack: AcademyContentPack,
  locale: AcademyLocale,
): AcademyGlossaryTerm[] {
  return (pack.glossaryTerms ?? [])
    .filter((term) => isPublishedGlossaryTerm(term, locale))
    .sort((left, right) =>
      compareAcademyLocalizedText(
        localizedAcademyText(left.term, locale) ?? '',
        localizedAcademyText(right.term, locale) ?? '',
        locale,
      ) ||
      left.id.localeCompare(right.id));
}

export function findPublishedAcademyGlossaryTerm(
  pack: AcademyContentPack,
  termId: string,
  locale: AcademyLocale,
): AcademyGlossaryTerm | undefined {
  const term = pack.glossaryTerms?.find((item) => item.id === termId);
  return term && isPublishedGlossaryTerm(term, locale) ? term : undefined;
}

export function resolveLocalizedGlossaryTerm(
  term: AcademyGlossaryTerm,
  locale: AcademyLocale,
): { title: string; definition: string; aliases: string[] } | null {
  const title = localizedAcademyText(term.term, locale);
  const definition = localizedAcademyText(term.definition, locale);
  if (!title || !definition) return null;
  return {
    title,
    definition,
    aliases: term.aliases?.[locale] ?? [],
  };
}

export function getLocalizedGlossaryText(
  value: LocalizedText | undefined,
  locale: AcademyLocale,
): string | undefined {
  return localizedAcademyText(value, locale);
}

export function getPublishedAcademyGlossaryVisual(
  term: AcademyGlossaryTerm,
  locale: AcademyLocale,
): NonNullable<AcademyGlossaryTerm['visual']> | undefined {
  const visual = term.visual;
  if (!isPublishedGlossaryTerm(term, locale) || !visual) return undefined;
  if (visual.status !== 'published') return undefined;
  if (!visual.assetReference.trim() || !localizedAcademyText(visual.altText, locale)) return undefined;
  return visual;
}

export function getGlossaryTermSearchValues(
  term: AcademyGlossaryTerm,
  locale: AcademyLocale,
): string[] {
  const activeTitle = localizedAcademyText(term.term, locale);
  const activeDefinition = localizedAcademyText(term.definition, locale);
  if (term.status !== 'published' || !activeTitle || !activeDefinition) {
    return [];
  }
  const activeAliases = term.aliases?.[locale] ?? [];
  const activeAbbreviations = term.abbreviations?.[locale] ?? [];
  const crossLocaleTitlesAndAbbreviations = SEARCH_LOCALES.flatMap((entryLocale) => {
    if (entryLocale === locale) return [];
    const crossTitle = localizedAcademyText(term.term, entryLocale);
    const crossAbbrs = term.abbreviations?.[entryLocale] ?? [];
    return [crossTitle, ...crossAbbrs].filter((item): item is string => Boolean(item?.trim()));
  });
  return [
    activeTitle,
    activeDefinition,
    ...activeAliases,
    ...activeAbbreviations,
    ...crossLocaleTitlesAndAbbreviations,
  ];
}

export function filterPublishedAcademyGlossaryTerms(
  terms: AcademyGlossaryTerm[],
  query: string,
  locale: AcademyLocale,
): AcademyGlossaryTerm[] {
  if (!normalizeAcademySearchText(query)) {
    return terms;
  }
  return terms.filter((term) => {
    const values = getGlossaryTermSearchValues(term, locale);
    if (values.length === 0) return false;
    return matchesNormalizedAcademyQuery(
      values.map(normalizeAcademySearchText),
      values.map(normalizeAcademySearchComparable),
      query,
    );
  });
}

export function getPublishedRelatedGlossaryLessons(
  pack: AcademyContentPack,
  term: AcademyGlossaryTerm,
  locale: AcademyLocale,
): AcademyLesson[] {
  if (!term.relatedLessonIds?.length) return [];
  const publishedModuleMap = new Map(
    pack.modules.filter((item) => item.status === 'published').map((item) => [item.id, item]),
  );
  const supplementaryIds = new Set(pack.supplementaryLessonIds ?? []);
  return term.relatedLessonIds.flatMap((lessonId) => {
    const lesson = pack.lessons.find((item) => item.id === lessonId);
    if (!lesson || lesson.status !== 'published') return [];
    const parentModule = publishedModuleMap.get(lesson.moduleId);
    if (!parentModule) return [];
    const accessible = lesson.curriculumScope === 'supplementary'
      ? supplementaryIds.has(lesson.id)
      : parentModule.lessonIds.includes(lesson.id);
    if (!accessible || !localizedAcademyText(lesson.title, locale)) return [];
    return [lesson];
  });
}
