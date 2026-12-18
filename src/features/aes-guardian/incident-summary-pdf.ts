import { NativeModules } from 'react-native';
import type {
  ClinicianIncidentExportSnapshot,
  NurseIncidentExportSnapshot,
} from '../../core/database/types';
import type { SupportedLocale } from '../../localization';
import {
  formatIncidentCircumstances,
  formatIncidentPrecisionDate,
  formatIncidentPrecisionTime,
} from './incident-precision-format';

export interface PdfGenerationResult {
  filePath: string;
  filename: string;
}

interface PdfLine {
  label: string;
  value: string;
}

interface PdfSection {
  heading: string;
  lines: PdfLine[];
}

interface PdfDocumentPayload {
  locale: SupportedLocale;
  title: string;
  watermark: 'DEMO - UNOFFICIAL';
  generatedLabel: string;
  generatedDate: string;
  referenceLabel: string;
  referenceValue: string;
  personalRecordLabel: string;
  sections: PdfSection[];
  limitationsHeading: string;
  limitations: string[];
}

const COPY: Record<SupportedLocale, Record<string, string>> = {
  fr: {
    title: 'Synthese informelle de l\'incident',
    incident: 'Informations sur l\'incident',
    circumstances: 'Circonstances rapportees',
    care: 'Soins et suivi',
    limitations: 'Limites du document',
    reference: 'Reference locale',
    date: 'Date de l\'incident',
    time: 'Heure de l\'incident',
    exposure: 'Type d\'exposition',
    location: 'Localisation anatomique',
    device: 'Dispositif ou mecanisme',
    activity: 'Activite infirmiere',
    description: 'Description rapportee',
    status: 'Statut de la situation',
    generated: 'Date de generation',
    unknown: 'Non renseigne',
    approximate: 'Approximative ou inconnue',
    orientation: 'Orientation',
    consultation: 'Consultation',
    consultationDate: 'Date de consultation',
    serologyJ0: 'Serologie J0',
    j15: 'J15',
    milestone: 'Etape',
    targetDate: 'Date prevue',
    milestoneStatus: 'Statut',
    planVersion: 'Version du plan',
    referent: 'Referent',
    personalRecord: 'Document personnel — pas un rapport institutionnel',
  },
  en: {
    title: 'Unofficial incident summary',
    incident: 'Incident information',
    circumstances: 'Reported circumstances',
    care: 'Care and follow-up',
    limitations: 'Document limitations',
    reference: 'Local reference',
    date: 'Incident date',
    time: 'Incident time',
    exposure: 'Exposure type',
    location: 'Anatomical location',
    device: 'Device or mechanism',
    activity: 'Nursing activity',
    description: 'Reported description',
    status: 'Incident status',
    generated: 'Export generation date',
    unknown: 'Not recorded',
    approximate: 'Approximate or unknown',
    orientation: 'Orientation',
    consultation: 'Consultation',
    consultationDate: 'Consultation date',
    serologyJ0: 'J0 serology',
    j15: 'J15',
    milestone: 'Milestone',
    targetDate: 'Target date',
    milestoneStatus: 'Status',
    planVersion: 'Plan version',
    referent: 'Referent',
    personalRecord: 'Personal record — not an institutional report',
  },
  ar: {
    title: 'ملخص غير رسمي للواقعة',
    incident: 'معلومات الواقعة',
    circumstances: 'الظروف المبلغ عنها',
    care: 'الرعاية والمتابعة',
    limitations: 'قيود المستند',
    reference: 'المرجع المحلي',
    date: 'تاريخ الواقعة',
    time: 'وقت الواقعة',
    exposure: 'نوع التعرض',
    location: 'الموقع التشريحي',
    device: 'الجهاز أو الآلية',
    activity: 'النشاط التمريضي',
    description: 'الوصف المبلغ عنه',
    status: 'حالة الواقعة',
    generated: 'تاريخ إنشاء المستند',
    unknown: 'غير مسجل',
    approximate: 'تقريبي أو غير معروف',
    orientation: 'التوجيه',
    consultation: 'الاستشارة',
    consultationDate: 'تاريخ الاستشارة',
    serologyJ0: 'مصل J0',
    j15: 'J15',
    milestone: 'مرحلة المتابعة',
    targetDate: 'التاريخ المستهدف',
    milestoneStatus: 'الحالة',
    planVersion: 'نسخة الخطة',
    referent: 'المرجع الطبي',
    personalRecord: 'سجل شخصي — وليس تقريراً مؤسسياً',
  },
};

function safeText(value: string | null | undefined, locale: SupportedLocale): string {
  const text = typeof value === 'string' ? value.trim() : '';
  return text || COPY[locale].unknown;
}

function exposureLabel(value: string | null, locale: SupportedLocale): string {
  if (value === 'percutaneous_exposure') {
    return locale === 'fr' ? 'Percutanée' : locale === 'ar' ? 'تعرض جلدي نافذ' : 'Percutaneous';
  }
  if (value === 'mucocutaneous_exposure') {
    return locale === 'fr' ? 'Mucocutanée' : locale === 'ar' ? 'مخاطي جلدي' : 'Mucocutaneous';
  }
  if (value === 'other') {
    return locale === 'fr' ? 'Autre' : locale === 'ar' ? 'أخرى' : 'Other';
  }
  return COPY[locale].unknown;
}

function localValue(value: string | null | undefined, locale: SupportedLocale): string {
  if (!value) return COPY[locale].unknown;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const date = new Date(`${value}T00:00:00`);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString(locale === 'fr' ? 'fr-FR' : locale === 'ar' ? 'ar-TN' : 'en-GB', {
        day: '2-digit', month: '2-digit', year: 'numeric',
      });
    }
  }
  return value;
}

function limitationText(locale: SupportedLocale): string[] {
  if (locale === 'fr') {
    return [
      'Ce document est un résumé informel, non officiel.',
      'Il ne constitue pas une déclaration statutaire ou institutionnelle.',
      'Il ne remplace pas les avis médicaux, les dossiers cliniques ni les procédures institutionnelles.',
      'Les informations reflètent les données enregistrées dans SANAD au moment de l’export.',
    ];
  }
  if (locale === 'ar') {
    return [
      'هذا المستند ملخص معلوماتي غير رسمي.',
      'لا يُعد تصريداً نظامياً أو إيداعاً مؤسسياً رسمياً.',
      'لا يحل محل النصائح الطبية أو السجلات السريرية أو الإجراءات المؤسسية.',
      'تعكس المعلومات ما كان مسجلاً في SANAD وقت إنشاء المستند.',
    ];
  }
  return [
    'This is an unofficial informational summary.',
    'It is not an official statutory or institutional filing.',
    'It does not replace medical advice, clinical records or institutional procedures.',
    'It reflects information recorded in SANAD at the time of export.',
  ];
}

export function buildIncidentPdfPayload(
  incidentSnapshot: NurseIncidentExportSnapshot | ClinicianIncidentExportSnapshot,
  locale: SupportedLocale,
  generatedAt: Date,
): PdfDocumentPayload {
  const copy = COPY[locale];
  const { incident, carePlan } = incidentSnapshot;
  const sections: PdfSection[] = [
    {
      heading: copy.incident,
      lines: [
        { label: copy.reference, value: `#${incident.id}` },
        { label: copy.date, value: formatIncidentPrecisionDate(incident, locale) },
        { label: copy.time, value: formatIncidentPrecisionTime(incident, locale) },
        { label: copy.exposure, value: exposureLabel(incident.exposure_type, locale) },
        { label: copy.location, value: safeText(incident.anatomical_location, locale) },
        { label: copy.device, value: safeText(incident.device_or_mechanism, locale) },
        { label: copy.activity, value: safeText(incident.nursing_activity, locale) },
        { label: copy.status, value: incident.status === 'recorded'
          ? (locale === 'fr' ? 'Enregistre' : locale === 'ar' ? 'مسجلة' : 'Recorded')
          : (locale === 'fr' ? 'Brouillon' : locale === 'ar' ? 'مسودة' : 'Draft') },
      ],
    },
  ];

  if (incident.circumstances?.trim() || incident.circumstances_certainty) {
    sections.push({
      heading: copy.circumstances,
      lines: [{
        label: copy.description,
        value: formatIncidentCircumstances(
          incident.circumstances_certainty,
          incident.circumstances,
          locale,
        ),
      }],
    });
  }

  if (carePlan) {
    const careLines: PdfLine[] = [
      { label: copy.planVersion, value: carePlan.plan_version },
      { label: copy.referent, value: localValue(carePlan.referent_type, locale) },
      { label: copy.orientation, value: carePlan.orientation_status },
      { label: copy.consultation, value: carePlan.consultation_occurred },
      { label: copy.consultationDate, value: localValue(carePlan.consultation_date, locale) },
      { label: copy.serologyJ0, value: carePlan.j0_serology_status },
      { label: copy.j15, value: carePlan.j15_indicated === 1
        ? (locale === 'fr' ? 'Indique' : locale === 'ar' ? 'مؤشر' : 'Indicated')
        : (locale === 'fr' ? 'Non indique' : locale === 'ar' ? 'غير مؤشر' : 'Not indicated') },
    ];
    for (const milestone of carePlan.milestones) {
      careLines.push(
        { label: `${copy.milestone} ${milestone.milestone_code}`, value: milestone.status },
        { label: copy.targetDate, value: localValue(milestone.target_date, locale) },
      );
    }
    sections.push({ heading: copy.care, lines: careLines });
  }

  return {
    locale,
    title: copy.title,
    watermark: 'DEMO - UNOFFICIAL',
    generatedLabel: copy.generated,
    generatedDate: generatedAt.toISOString(),
    referenceLabel: copy.reference,
    referenceValue: `#${incident.id}`,
    personalRecordLabel: copy.personalRecord,
    sections,
    limitationsHeading: copy.limitations,
    limitations: limitationText(locale),
  };
}

function safeFilename(incidentId: number, generatedAt: Date): string {
  const stamp = generatedAt.toISOString().replace(/[:.]/g, '-');
  return `sanad-incident-${incidentId}-${stamp}.pdf`;
}

export async function exportNurseIncidentPdf(
  snapshot: NurseIncidentExportSnapshot,
  locale: SupportedLocale,
  generatedAt: Date = new Date(),
): Promise<PdfGenerationResult> {
  if (!NativeModules.SanadPdfExporter) {
    throw new Error('PDF export is unavailable on this platform.');
  }
  const filename = safeFilename(snapshot.incident.id, generatedAt);
  const filePath = await NativeModules.SanadPdfExporter.generateIncidentSummary(
    buildIncidentPdfPayload(snapshot, locale, generatedAt),
  );
  return { filePath, filename };
}

export async function exportClinicianIncidentPdf(
  snapshot: ClinicianIncidentExportSnapshot,
  locale: SupportedLocale,
  generatedAt: Date = new Date(),
): Promise<PdfGenerationResult> {
  if (!NativeModules.SanadPdfExporter) {
    throw new Error('PDF export is unavailable on this platform.');
  }
  const filename = safeFilename(snapshot.incident.id, generatedAt);
  const filePath = await NativeModules.SanadPdfExporter.generateIncidentSummary(
    buildIncidentPdfPayload(snapshot, locale, generatedAt),
  );
  return { filePath, filename };
}

export async function shareSanadPdf(filePath: string): Promise<void> {
  if (!NativeModules.SanadPdfExporter) {
    throw new Error('PDF sharing is unavailable on this platform.');
  }
  await NativeModules.SanadPdfExporter.sharePdf(filePath);
}

export async function cleanupSanadPdf(filePath: string): Promise<void> {
  if (!NativeModules.SanadPdfExporter) return;
  await NativeModules.SanadPdfExporter.cleanupPdf(filePath);
}
