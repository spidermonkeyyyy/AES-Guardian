export type TerminologyReviewStatus =
  | 'pending_owner_bilingual_clinical_review'
  | 'draft_flagged';

export interface TerminologyDecision {
  id: string;
  domain: 'cr-q07' | 'clinical-arabic';
  status: TerminologyReviewStatus;
  disputedForms: string[];
  canonicalForm: string | null;
  rationale: string;
}

export const CANONICAL_TERMINOLOGY: readonly TerminologyDecision[] = [
  {
    id: 'CR-Q07',
    domain: 'cr-q07',
    status: 'pending_owner_bilingual_clinical_review',
    disputedForms: ['التصريح', 'البلاغ'],
    canonicalForm: null,
    rationale: 'No owner decision establishes a preferred institutional term; neither term is promoted in B05.',
  },
  {
    id: 'AR-PERCUTANEOUS',
    domain: 'clinical-arabic',
    status: 'draft_flagged',
    disputedForms: ['حادث جلدي', 'تعرض جلدي'],
    canonicalForm: 'عن طريق الجلد',
    rationale: 'Corrects the live mistranslation while retaining publication under bilingual/clinical review.',
  },
  {
    id: 'AR-SEROLOGY',
    domain: 'clinical-arabic',
    status: 'draft_flagged',
    disputedForms: ['المتابعة المصلية', 'المراقبة المصلية'],
    canonicalForm: 'الفحص المصلي',
    rationale: 'Standardizes examination terminology while preserving a pending-review publication boundary.',
  },
];
