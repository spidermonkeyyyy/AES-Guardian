import { BUNDLED_ACADEMY_CONTENT } from './modules';
import type {
  AcademyContentPack,
  AcademyLocale,
  AcademyModule,
} from './types';
import {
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

  const pack: AcademyContentPack = {
    ...sourcePack,
    modules: activeContent.modules,
    lessons: activeContent.lessons,
    activities: activeContent.activities,
    objectives: activeContent.objectives,
    glossaryTerms: activeContent.glossaryTerms,
    sourceReferences: activeContent.sourceReferences,
  };
  const locale = options.locale;
  const missingLocaleModules = locale
    ? pack.modules
        .filter((module) => !module.title[locale] || !module.description[locale])
        .map((module) => module.id)
    : [];

  return {
    pack,
    modules: pack.modules,
    missingLocaleModules,
    warnings: missingLocaleModules.length > 0
      ? [`${missingLocaleModules.length} module(s) have missing ${locale ?? 'requested'} locale fields.`]
      : [],
  };
}
