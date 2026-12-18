import type { TranslationKey } from '../../localization';
import { t } from '../../localization';
import type { AcademyContentPack, AcademyLocale, SourceEvidenceClassification } from './types';
import { localizedAcademyText } from './usePublishedAcademy';
import {
  compareAcademyLocalizedText,
  matchesNormalizedAcademyQuery,
  normalizeAcademySearchComparable,
  normalizeAcademySearchText,
} from './search-utils';
import { getGlossaryTermSearchValues, getPublishedAcademyGlossaryTerms } from './glossary';

export type AcademySearchResultType = 'module' | 'lesson' | 'glossary' | 'reference';

export const ACADEMY_SEARCH_CATEGORIES: readonly AcademySearchResultType[] = [
  'module',
  'lesson',
  'glossary',
  'reference',
];

type AcademySearchTarget =
  | { kind: 'module'; moduleId: string }
  | { kind: 'lesson'; moduleId: string; lessonId: string }
  | { kind: 'glossary'; termId: string }
  | { kind: 'reference'; moduleId: string; lessonId: string };

export interface AcademySearchResult {
  stableId: string;
  type: AcademySearchResultType;
  title: string;
  description: string;
  searchFields: string[];
  normalizedSearchFields: string[];
  comparableSearchFields: string[];
  target: AcademySearchTarget;
}

type AcademySearchEntry = Omit<
  AcademySearchResult,
  'normalizedSearchFields' | 'comparableSearchFields'
>;

export function getAcademySearchTypeKey(type: AcademySearchResultType): TranslationKey {
  switch (type) {
    case 'module': return 'academy.search.type.module';
    case 'lesson': return 'academy.search.type.lesson';
    case 'glossary': return 'academy.search.type.glossary';
    case 'reference': return 'academy.search.type.reference';
  }
}

export function buildAcademySearchIndex(
  pack: AcademyContentPack,
  locale: AcademyLocale,
): AcademySearchResult[] {
  const index = new Map<string, AcademySearchResult>();
  const modules = pack.modules.filter((module) =>
    module.status === 'published' &&
    localizedAcademyText(module.title, locale) &&
    localizedAcademyText(module.description, locale));
  const publishedModuleIds = new Set(modules.map(({ id }) => id));
  const lessons = pack.lessons.filter((lesson) => {
    if (lesson.status !== 'published' || !publishedModuleIds.has(lesson.moduleId)) return false;
    const parentModule = modules.find(({ id }) => id === lesson.moduleId);
    const accessible = lesson.curriculumScope === 'supplementary'
      ? pack.supplementaryLessonIds?.includes(lesson.id) === true
      : parentModule?.lessonIds.includes(lesson.id) === true;
    return accessible && Boolean(localizedAcademyText(lesson.title, locale));
  });

  const add = (result: AcademySearchEntry) => {
    if (!index.has(result.stableId)) {
      index.set(result.stableId, {
        ...result,
        normalizedSearchFields: result.searchFields.map(normalizeAcademySearchText),
        comparableSearchFields: result.searchFields.map(normalizeAcademySearchComparable),
      });
    }
  };

  for (const module of modules) {
    const title = localizedAcademyText(module.title, locale);
    const description = localizedAcademyText(module.description, locale);
    if (!title || !description) continue;
    add({
      stableId: `module:${module.id}`,
      type: 'module',
      title,
      description,
      searchFields: [title, description],
      target: { kind: 'module', moduleId: module.id },
    });
  }

  for (const lesson of lessons) {
    const module = modules.find((item) => item.id === lesson.moduleId);
    const title = localizedAcademyText(lesson.title, locale);
    const summarySection = lesson.sections.find((section) =>
      section.status === 'published' &&
      section.type === 'summary' &&
      localizedAcademyText(section.body, locale));
    const summary = summarySection && 'body' in summarySection
      ? localizedAcademyText(summarySection.body, locale)
      : undefined;
    const parentTitle = module ? localizedAcademyText(module.title, locale) : undefined;
    const animationSearchFields = lesson.sections.flatMap((section) => {
      if (section.status !== 'published' || section.type !== 'educational_animation') return [];
      const animation = pack.educationalAnimations?.find((item) =>
        item.id === section.animationId && item.status === 'published');
      if (!animation) return [];
      return [
        localizedAcademyText(animation.title, locale),
        localizedAcademyText(animation.description, locale),
        ...animation.scenes.flatMap((scene) => [
          localizedAcademyText(scene.label, locale),
          localizedAcademyText(scene.explanation, locale),
        ]),
      ].filter((field): field is string => Boolean(field));
    });
    if (!title) continue;
    add({
      stableId: `lesson:${lesson.id}`,
      type: 'lesson',
      title,
      description: summary ?? parentTitle ?? title,
      searchFields: summary
        ? [title, summary, ...animationSearchFields]
        : [title, ...animationSearchFields],
      target: { kind: 'lesson', moduleId: lesson.moduleId, lessonId: lesson.id },
    });

    for (const section of lesson.sections) {
      if (section.status !== 'published' || section.type !== 'reference_card') continue;
      for (const sourceId of section.sourceReferenceIds) {
        const source = pack.sourceReferences?.find((item) => item.id === sourceId);
        if (!source) continue;
        const sourceDescription = source.relevantContext ??
          source.authorityOrAuthor ??
          t(sourceClassificationKey(source.evidenceClassification), locale);
        add({
          stableId: `reference:${source.id}`,
          type: 'reference',
          title: source.title,
          description: sourceDescription,
          searchFields: [source.title, sourceDescription, source.authorityOrAuthor ?? ''],
          target: { kind: 'reference', moduleId: lesson.moduleId, lessonId: lesson.id },
        });
      }
    }
  }

  for (const term of getPublishedAcademyGlossaryTerms(pack, locale)) {
    const title = localizedAcademyText(term.term, locale);
    const definition = localizedAcademyText(term.definition, locale);
    if (term.status !== 'published' || !title || !definition) continue;
    const searchFields = getGlossaryTermSearchValues(term, locale);
    add({
      stableId: `glossary:${term.id}`,
      type: 'glossary',
      title,
      description: definition,
      searchFields,
      target: { kind: 'glossary', termId: term.id },
    });
  }

  const typeOrder: Record<AcademySearchResultType, number> = {
    module: 0,
    lesson: 1,
    glossary: 2,
    reference: 3,
  };
  return [...index.values()].sort((left, right) =>
    typeOrder[left.type] - typeOrder[right.type] ||
    compareAcademyLocalizedText(left.title, right.title, locale) ||
    left.stableId.localeCompare(right.stableId));
}

export interface AcademySearchFilterOptions {
  categories?: readonly AcademySearchResultType[];
}

export function searchAcademyIndex(
  index: AcademySearchResult[],
  query: string,
  options?: AcademySearchFilterOptions,
): AcademySearchResult[] {
  const categories = options?.categories;
  const hasCategories = Boolean(categories && categories.length > 0);
  const categorySet = hasCategories ? new Set(categories) : undefined;
  const hasQuery = Boolean(normalizeAcademySearchText(query));

  if (!hasQuery && !hasCategories) return [];

  return index.filter((result) => {
    if (categorySet && !categorySet.has(result.type)) return false;
    if (!hasQuery) return true;
    return matchesNormalizedAcademyQuery(
      result.normalizedSearchFields,
      result.comparableSearchFields,
      query,
    );
  });
}

function sourceClassificationKey(type: SourceEvidenceClassification): TranslationKey {
  switch (type) {
    case 'guideline': return 'academy.reference.type.guideline';
    case 'systematic_review': return 'academy.reference.type.systematicReview';
    case 'primary_study': return 'academy.reference.type.primaryStudy';
    case 'policy': return 'academy.reference.type.policy';
    case 'technical': return 'academy.reference.type.technical';
    case 'other': return 'academy.reference.type.other';
  }
}
