import type {
  NurseIncident,
  NurseIncidentCircumstancesCertainty,
  NurseIncidentDatePrecision,
  NurseIncidentTimePrecision,
} from '../../core/database/types';
import type { SupportedLocale } from '../../localization';
import { formatIsoDateForLocale } from '../../components/saved/dateOnly';

export interface IncidentPrecisionLabels {
  date: string;
  time: string;
  circumstances: string;
}

export function formatIncidentPrecisionDate(
  incident: Pick<NurseIncident,
    'incident_date' | 'incident_date_precision' | 'incident_date_start' | 'incident_date_end'>,
  locale: SupportedLocale,
): string {
  const precision: NurseIncidentDatePrecision = incident.incident_date_precision ?? 'legacy';
  if (precision === 'exact') {
    if (!incident.incident_date) return localizedLegacy(locale);
    return `${formatIsoDateForLocale(incident.incident_date, locale) ?? incident.incident_date} ${localizedExact(locale)}`;
  }
  if (precision === 'approximate') {
    if (!incident.incident_date_start || !incident.incident_date_end) return localizedLegacy(locale);
    const start = formatIsoDateForLocale(incident.incident_date_start, locale) ?? incident.incident_date_start;
    const end = formatIsoDateForLocale(incident.incident_date_end, locale) ?? incident.incident_date_end;
    return `${localizedApprox(locale)} ${start}–${end}`;
  }
  if (precision === 'unknown') return localizedUnknownDate(locale);
  return incident.incident_date
    ? (formatIsoDateForLocale(incident.incident_date, locale) ?? incident.incident_date)
    : localizedLegacy(locale);
}

export function formatIncidentPrecisionTime(
  incident: Pick<NurseIncident,
    'incident_time' | 'incident_time_precision' | 'incident_time_start' | 'incident_time_end'>,
  locale: SupportedLocale,
): string {
  const precision: NurseIncidentTimePrecision = incident.incident_time_precision ?? 'legacy';
  if (precision === 'exact') {
    return incident.incident_time
      ? `${incident.incident_time} ${localizedExact(locale)}`
      : localizedLegacy(locale);
  }
  if (precision === 'approximate') {
    if (!incident.incident_time_start || !incident.incident_time_end) return localizedLegacy(locale);
    return `${localizedApprox(locale)} ${incident.incident_time_start}–${incident.incident_time_end}`;
  }
  if (precision === 'unknown') return localizedUnknownTime(locale);
  return incident.incident_time
    ? incident.incident_time
    : localizedLegacy(locale);
}

export function formatIncidentCircumstances(
  certainty: NurseIncidentCircumstancesCertainty | null | undefined,
  narrative: string | null | undefined,
  locale: SupportedLocale,
): string {
  const value = narrative?.trim();
  const certaintyText =
    certainty === 'known'
      ? localizedKnown(locale)
      : certainty === 'partial'
        ? localizedPartial(locale)
        : certainty === 'unknown'
          ? localizedUnknownCircumstances(locale)
          : localizedUnanswered(locale);
  return value ? `${certaintyText} — ${value}` : certaintyText;
}

function localizedExact(locale: SupportedLocale): string {
  return locale === 'fr' ? '(exact tel que rapporté)' : locale === 'ar' ? '(دقيق كما سُجل)' : '(exact as recorded)';
}
function localizedApprox(locale: SupportedLocale): string {
  return locale === 'fr' ? 'Approx.' : locale === 'ar' ? 'تقريبي:' : 'Approx.';
}
function localizedUnknownDate(locale: SupportedLocale): string {
  return locale === 'fr' ? 'Date inconnue' : locale === 'ar' ? 'التاريخ غير معروف' : 'Date unknown';
}
function localizedUnknownTime(locale: SupportedLocale): string {
  return locale === 'fr' ? 'Heure inconnue' : locale === 'ar' ? 'الوقت غير معروف' : 'Time unknown';
}
function localizedLegacy(locale: SupportedLocale): string {
  return locale === 'fr' ? 'Non renseigné (héritage)' : locale === 'ar' ? 'غير مسجل (سابق)' : 'Not recorded (legacy)';
}
function localizedKnown(locale: SupportedLocale): string {
  return locale === 'fr' ? 'Circonstances connues' : locale === 'ar' ? 'الظروف معروفة' : 'Circumstances known';
}
function localizedPartial(locale: SupportedLocale): string {
  return locale === 'fr' ? 'Circonstances partiellement connues' : locale === 'ar' ? 'الظروف معروفة جزئياً' : 'Circumstances partly known';
}
function localizedUnknownCircumstances(locale: SupportedLocale): string {
  return locale === 'fr' ? 'Circonstances inconnues' : locale === 'ar' ? 'الظروف غير معروفة' : 'Circumstances unknown';
}
function localizedUnanswered(locale: SupportedLocale): string {
  return locale === 'fr' ? 'Circonstances non répondues' : locale === 'ar' ? 'الظروف بلا إجابة' : 'Circumstances unanswered';
}
