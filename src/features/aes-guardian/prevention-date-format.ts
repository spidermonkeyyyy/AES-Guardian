import type { SupportedLocale } from '../../localization';
import { datePartsToUtcDate, parseIsoDate } from '../../components/saved/dateOnly';

const LOCALE_TAGS: Record<SupportedLocale, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  ar: 'ar',
};

const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,9})?)?(?:Z|[+-]\d{2}:\d{2})$/i;

export function formatPreventionDate(
  value: string | null | undefined,
  locale: SupportedLocale,
  includeTime = false,
): string | null {
  if (!value) return null;

  let date: Date;
  if (DATE_ONLY_PATTERN.test(value)) {
    const parts = parseIsoDate(value);
    if (!parts) return null;
    date = datePartsToUtcDate(parts);
  } else {
    if (!TIMESTAMP_PATTERN.test(value) || !parseIsoDate(value.slice(0, 10))) return null;
    date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;
  }

  return new Intl.DateTimeFormat(LOCALE_TAGS[locale], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(includeTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    timeZone: 'UTC',
  }).format(date);
}
