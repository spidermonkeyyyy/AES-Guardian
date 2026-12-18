import { BUNDLED_ACADEMY_CONTENT } from './modules';
import type {
  AcademyContentPack,
  AcademyLocale,
  AcademyModule,
} from './types';
import {
  ACADEMY_RELEASE_LOCALES,
  AcademyContentValidationError,
  filterActiveAcademyContent,
} from './validation';

export interface AcademyLoadOptions {
  locale?: AcademyLocale;
}

export interface AcademyLoadResult {
  pack: AcademyContentPack;
  modules: AcademyModule[];
  missingLocaleModules: string[];
  warnings: string[];
  releaseLocales: AcademyLocale[];
  localeDeferred: boolean;
}

export class AcademyContentLoadError extends Error {
  constructor(public readonly issues: string[]) {
    super(`Academy content validation failed:\n${issues.join('\n')}`);
    this.name = 'AcademyContentLoadError';
  }
}

export function loadBundledAcademy(
  options: AcademyLoadOptions = {},
): AcademyLoadResult {
  return loadPublishedAcademyContent(BUNDLED_ACADEMY_CONTENT, options);
}

export function loadPublishedAcademyContent(
  sourcePack: AcademyContentPack,
  options: AcademyLoadOptions = {},
): AcademyLoadResult {
  let activeContent: ReturnType<typeof filterActiveAcademyContent>;
  try {
    activeContent = filterActiveAcademyContent(sourcePack);
  } catch (error) {
    if (error instanceof AcademyContentValidationError) {
      throw new AcademyContentLoadError(error.issues);
    }
    throw error;
  }

  const locale = options.locale;
  const releaseLocales = ACADEMY_RELEASE_LOCALES.filter((entry) =>
    sourcePack.supportedLocales.includes(entry));
  const localeDeferred = Boolean(locale && !sourcePack.supportedLocales.includes(locale));

  if (localeDeferred) {
    return {
      pack: {
        ...sourcePack,
        modules: [],
        lessons: [],
        activities: [],
        objectives: [],
        glossaryTerms: [],
        educationalAnimations: [],
        supplementaryLessonIds: [],
        sourceReferences: [],
      },
      modules: [],
      missingLocaleModules: [],
      warnings: [
        `Requested locale "${locale}" is deferred; active release languages are: ${releaseLocales.join(', ')}.`,
      ],
      releaseLocales,
      localeDeferred: true,
    };
  }

  const pack: AcademyContentPack = {
    ...sourcePack,
    modules: activeContent.modules,
    lessons: activeContent.lessons,
    activities: activeContent.activities,
    objectives: activeContent.objectives,
    glossaryTerms: activeContent.glossaryTerms,
    educationalAnimations: activeContent.educationalAnimations,
    supplementaryLessonIds: activeContent.supplementaryLessonIds,
    sourceReferences: activeContent.sourceReferences,
  };
  const missingLocaleModules = locale
    ? pack.modules
        .filter((module) => !module.title[locale]?.trim() || !module.description[locale]?.trim())
        .map((module) => module.id)
    : [];
  const missingLocaleLessons = locale
    ? pack.lessons
        .filter((lesson) => !lesson.title[locale]?.trim())
        .map((lesson) => lesson.id)
    : [];
  const warnings: string[] = [];
  if (missingLocaleModules.length > 0) {
    warnings.push(`${missingLocaleModules.length} module(s) have missing ${locale ?? 'requested'} locale fields.`);
  }
  if (missingLocaleLessons.length > 0) {
    warnings.push(`${missingLocaleLessons.length} lesson(s) have missing ${locale ?? 'requested'} locale fields.`);
  }

  return {
    pack,
    modules: pack.modules,
    missingLocaleModules,
    warnings,
    releaseLocales,
    localeDeferred: false,
  };
}
