import { getPublishedAcademyGlossaryTerms, resolveLocalizedGlossaryTerm } from './glossary';
import { sortAcademyFavoritesByRecency, AcademyFavorite } from './favorites';
import { getPublishedEligibleAcademyLessons } from './usePublishedAcademy';
import type { AcademyContentPack, AcademyLocale } from './types';

export interface VisibleAcademyFavorite {
  favorite: AcademyFavorite;
  title: string;
  subtitle: string;
}

export function getVisibleAcademyFavorites(
  pack: AcademyContentPack,
  favorites: AcademyFavorite[],
  locale: AcademyLocale,
): VisibleAcademyFavorite[] {
  const eligibleLessons = getPublishedEligibleAcademyLessons(pack);
  const eligibleTerms = getPublishedAcademyGlossaryTerms(pack, locale);
  const visible: VisibleAcademyFavorite[] = [];
  const seen = new Set<string>();

  for (const favorite of sortAcademyFavoritesByRecency(favorites)) {
    const key = `${favorite.type}:${favorite.id}`;
    if (seen.has(key)) continue;
    seen.add(key);

    if (favorite.type === 'lesson') {
      const lesson = eligibleLessons.find((item) =>
        item.id === favorite.id && item.moduleId === favorite.moduleId,
      );
      if (!lesson?.title[locale]) continue;
      const parent = pack.modules.find((module) => module.id === lesson.moduleId);
      if (!parent || parent.status !== 'published') continue;
      visible.push({
        favorite,
        title: lesson.title[locale]!,
        subtitle: parent?.title[locale] ?? '',
      });
      continue;
    }

    const term = eligibleTerms.find((item) => item.id === favorite.id);
    if (!term) continue;
    const localizedTerm = resolveLocalizedGlossaryTerm(term, locale);
    if (!localizedTerm) continue;
    visible.push({
      favorite,
      title: localizedTerm.title,
      subtitle: '',
    });
  }
  return visible;
}
