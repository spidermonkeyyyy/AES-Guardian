export function normalizeAcademySearchText(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .trim();
}

export function matchesAcademySearch(query: string, values: string[]): boolean {
  const normalizedQuery = normalizeAcademySearchText(query);
  return Boolean(normalizedQuery) && values.some((value) =>
    normalizeAcademySearchText(value).includes(normalizedQuery));
}
