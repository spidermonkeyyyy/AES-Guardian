/**
 * Normalizes search queries and searchable text values consistently across locales:
 * strips Latin combining marks and Arabic diacritics, lowercases, trims edges,
 * and collapses consecutive whitespace.
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}
