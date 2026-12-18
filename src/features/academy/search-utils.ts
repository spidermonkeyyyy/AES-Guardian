const BIDI_AND_INVISIBLE_MARKS = /[\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
const COMBINING_DIACRITICS_AND_TATWEEL = /[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;
const SEPARATOR_PUNCTUATION = /['"’‘ʼ.,;:!?،؛؟()«»[\]·•/-]+/g;

export function normalizeAcademySearchText(value: string): string {
  return value
    .replace(BIDI_AND_INVISIBLE_MARKS, '')
    .toLocaleLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(COMBINING_DIACRITICS_AND_TATWEEL, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[٠١٢٣٤٥٦٧٨٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[۰۱۲۳۴۵۶۷۸۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[’‘ʼ]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeAcademySearchComparable(value: string): string {
  return normalizeAcademySearchText(value)
    .replace(SEPARATOR_PUNCTUATION, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function compareAcademyLocalizedText(
  left: string,
  right: string,
  locale: string,
): number {
  const localeComparison = left.localeCompare(right, locale, {
    usage: 'sort',
    sensitivity: 'variant',
  });
  if (localeComparison !== 0) return localeComparison;
  const normalizedLeft = normalizeAcademySearchText(left);
  const normalizedRight = normalizeAcademySearchText(right);
  if (normalizedLeft !== normalizedRight) {
    return normalizedLeft.localeCompare(normalizedRight, locale);
  }
  return left.localeCompare(right);
}

export function matchesNormalizedAcademyQuery(
  normalizedFields: string[],
  comparableFields: string[],
  query: string,
): boolean {
  const normalizedQuery = normalizeAcademySearchText(query);
  if (!normalizedQuery) return false;
  if (normalizedFields.some((field) => field.includes(normalizedQuery))) {
    return true;
  }
  const comparableQuery = normalizeAcademySearchComparable(query);
  if (!comparableQuery) return false;
  if (comparableFields.some((field) => field.includes(comparableQuery))) {
    return true;
  }
  const queryTokens = comparableQuery.split(' ').filter(Boolean);
  if (queryTokens.length >= 2) {
    return queryTokens.every((token) =>
      comparableFields.some((field) => field.includes(token)));
  }
  return false;
}

export function matchesAcademySearch(query: string, values: string[]): boolean {
  return matchesNormalizedAcademyQuery(
    values.map(normalizeAcademySearchText),
    values.map(normalizeAcademySearchComparable),
    query,
  );
}
