import type { SupportedLocale } from '../../localization';

export interface IsoDateParts {
  year: number;
  month: number;
  day: number;
}

export function parseIsoDate(value: string): IsoDateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12) return null;

  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ][month - 1];

  return day >= 1 && day <= daysInMonth ? { year, month, day } : null;
}

export function isValidIsoDate(value: string): boolean {
  return parseIsoDate(value) !== null;
}

export function formatLocalIsoDate(date: Date = new Date()): string {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function datePartsToUtcDate({ year, month, day }: IsoDateParts): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(12, 0, 0, 0);
  return date;
}

export function formatIsoDateForLocale(
  value: string,
  locale: SupportedLocale,
): string | null {
  const parts = parseIsoDate(value);
  if (!parts) return null;

  const localeTag: Record<SupportedLocale, string> = {
    fr: 'fr-FR',
    en: 'en-GB',
    ar: 'ar',
  };
  return new Intl.DateTimeFormat(localeTag[locale], {
    dateStyle: 'full',
    timeZone: 'UTC',
  }).format(datePartsToUtcDate(parts));
}

export function formatIsoMonthForLocale(
  year: number,
  month: number,
  locale: SupportedLocale,
): string {
  return new Intl.DateTimeFormat(
    { fr: 'fr-FR', en: 'en-GB', ar: 'ar' }[locale],
    { month: 'long', year: 'numeric', timeZone: 'UTC' },
  ).format(datePartsToUtcDate({ year, month: month + 1, day: 1 }));
}

export function getIsoWeekday(year: number, month: number, day: number): number {
  const date = datePartsToUtcDate({ year, month, day });
  return date.getUTCDay();
}

export function formatIsoDateParts({ year, month, day }: IsoDateParts): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
