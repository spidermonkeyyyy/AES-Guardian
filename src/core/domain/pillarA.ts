export type PersonalExposureLifecycle =
  | 'draft'
  | 'recorded'
  | 'under_follow_up'
  | 'closed';

export type ActiveExposureType =
  | 'percutaneous_exposure'
  | 'mucocutaneous_exposure'
  | 'other';

export type LegacyExposureType =
  | ActiveExposureType
  | 'sexual_assault';

export type ExposureSetting =
  | 'patient_care'
  | 'specimen_handling'
  | 'device_disposal'
  | 'cleaning'
  | 'other'
  | 'unknown';

export type BodyFluidCategory =
  | 'blood'
  | 'potentially_infectious_body_fluid'
  | 'unknown';

export type SourceStatus =
  | 'known'
  | 'unknown'
  | 'not_recorded';

export type PersonalExposureDatePrecision =
  | 'exact'
  | 'approximate'
  | 'unknown'
  | 'legacy';

export type PersonalExposureTimePrecision =
  | 'exact'
  | 'approximate'
  | 'unknown'
  | 'legacy';

export type PersonalExposureProvenance =
  | 'user_reported'
  | 'clinician_confirmed'
  | 'legacy_unverified';

export type PersonalExposureDateValue =
  | { state: 'exact'; value: string }
  | { state: 'approximate'; start: string; end: string }
  | { state: 'unknown' }
  | { state: 'legacy'; value?: string };

export type PersonalExposureTimeValue =
  | { state: 'exact'; value: string }
  | { state: 'approximate'; start: string; end: string }
  | { state: 'unknown' }
  | { state: 'legacy'; value?: string };

export type DomainValueState<T> =
  | { state: 'known'; value: T }
  | { state: 'unknown' }
  | { state: 'not_provided' };

export interface PersonalPepNote {
  state: 'not_provided' | 'provided';
  note?: string;
  source: 'user';
}

export interface PersonalExposureRecord {
  id: string;
  ownerUserId: number;
  lifecycle: PersonalExposureLifecycle;
  exposureDate: DomainValueState<string>;
  exposureTime: DomainValueState<string>;
  exposureType: DomainValueState<ActiveExposureType>;
  bodyFluidCategory: DomainValueState<BodyFluidCategory>;
  sourceStatus: DomainValueState<SourceStatus>;
  exposureSetting: DomainValueState<ExposureSetting>;
  pepNote: PersonalPepNote;
  legacySexualAssaultValue?: 'sexual_assault';
  isSynthetic: boolean;
  createdAt: string;
  updatedAt: string;
}

export type PersonalExposureValidationKind =
  | 'error'
  | 'warning'
  | 'notice';

export interface PersonalExposureValidationIssue {
  kind: PersonalExposureValidationKind;
  code: string;
  field: string;
  message: string;
}

export interface PersonalExposureValidationResult {
  valid: boolean;
  issues: PersonalExposureValidationIssue[];
}

export const PERSONAL_EXPOSURE_ACTIVE_TYPES: readonly ActiveExposureType[] = [
  'percutaneous_exposure',
  'mucocutaneous_exposure',
  'other',
];

export const PERSONAL_EXPOSURE_LIFECYCLE_TRANSITIONS: Readonly<
  Record<PersonalExposureLifecycle, readonly PersonalExposureLifecycle[]>
> = {
  draft: ['recorded'],
  recorded: ['under_follow_up', 'closed'],
  under_follow_up: ['closed'],
  closed: [],
};

export function isPersonalExposureLifecycleTransition(
  from: PersonalExposureLifecycle,
  to: PersonalExposureLifecycle,
): boolean {
  return PERSONAL_EXPOSURE_LIFECYCLE_TRANSITIONS[from].includes(to);
}

export function isActiveExposureType(value: unknown): value is ActiveExposureType {
  return typeof value === 'string' &&
    PERSONAL_EXPOSURE_ACTIVE_TYPES.includes(value as ActiveExposureType);
}

export function isLegacySexualAssaultValue(value: unknown): boolean {
  return value === 'sexual_assault';
}

export interface PersonalExposureDeletionRequest {
  confirmedByUser: true;
  recordId: string;
  reason?: 'user_initiated';
}

export function validatePersonalExposureDeletion(
  request: PersonalExposureDeletionRequest,
): { valid: boolean; issues: PersonalExposureValidationIssue[] } {
  const issues: PersonalExposureValidationIssue[] = [];
  if (request.confirmedByUser !== true) {
    issues.push({
      kind: 'error',
      code: 'DELETE_NOT_CONFIRMED',
      field: 'confirmedByUser',
      message: 'Personal record deletion requires explicit user confirmation.',
    });
  }
  if (!request.recordId.trim()) {
    issues.push({
      kind: 'error',
      code: 'INVALID_DELETE_RECORD',
      field: 'recordId',
      message: 'Deletion requires a stable personal record identifier.',
    });
  }
  return { valid: issues.length === 0, issues };
}

function validateIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day;
}

function validateIsoTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function validatePersonalExposureDateValue(
  value: PersonalExposureDateValue,
): PersonalExposureValidationResult {
  const issues: PersonalExposureValidationIssue[] = [];
  if (value.state === 'exact') {
    if (!validateIsoDate(value.value)) {
      issues.push({
        kind: 'error',
        code: 'INVALID_EXPOSURE_DATE',
        field: 'exposureDate',
        message: 'Exact exposure date must use a valid YYYY-MM-DD value.',
      });
    }
  } else if (value.state === 'approximate') {
    if (!validateIsoDate(value.start) || !validateIsoDate(value.end)) {
      issues.push({
        kind: 'error',
        code: 'INVALID_EXPOSURE_DATE_RANGE',
        field: 'exposureDate',
        message: 'Approximate exposure date bounds must use valid YYYY-MM-DD values.',
      });
    } else if (value.start > value.end) {
      issues.push({
        kind: 'error',
        code: 'INVERTED_EXPOSURE_DATE_RANGE',
        field: 'exposureDate',
        message: 'Approximate exposure date start cannot follow its end.',
      });
    }
  } else if (value.state === 'legacy' && value.value !== undefined && !validateIsoDate(value.value)) {
    issues.push({
      kind: 'warning',
      code: 'LEGACY_EXPOSURE_DATE_UNVERIFIED',
      field: 'exposureDate',
      message: 'Legacy exposure date value is retained without verification.',
    });
  }
  return { valid: !issues.some((issue) => issue.kind === 'error'), issues };
}

export function validatePersonalExposureTimeValue(
  value: PersonalExposureTimeValue,
): PersonalExposureValidationResult {
  const issues: PersonalExposureValidationIssue[] = [];
  if (value.state === 'exact') {
    if (!validateIsoTime(value.value)) {
      issues.push({
        kind: 'error',
        code: 'INVALID_EXPOSURE_TIME',
        field: 'exposureTime',
        message: 'Exact exposure time must use a valid HH:MM value.',
      });
    }
  } else if (value.state === 'approximate') {
    if (!validateIsoTime(value.start) || !validateIsoTime(value.end)) {
      issues.push({
        kind: 'error',
        code: 'INVALID_EXPOSURE_TIME_RANGE',
        field: 'exposureTime',
        message: 'Approximate exposure time bounds must use valid HH:MM values.',
      });
    }
  } else if (value.state === 'legacy' && value.value !== undefined && !validateIsoTime(value.value)) {
    issues.push({
      kind: 'warning',
      code: 'LEGACY_EXPOSURE_TIME_UNVERIFIED',
      field: 'exposureTime',
      message: 'Legacy exposure time value is retained without verification.',
    });
  }
  return { valid: !issues.some((issue) => issue.kind === 'error'), issues };
}

export function validatePersonalExposureProvenance(
  provenance: PersonalExposureProvenance,
): PersonalExposureValidationResult {
  const valid = ['user_reported', 'clinician_confirmed', 'legacy_unverified'].includes(provenance);
  return {
    valid,
    issues: valid ? [] : [{
      kind: 'error',
      code: 'INVALID_PROVENANCE',
      field: 'provenance',
      message: 'Provenance must distinguish user-reported, clinician-confirmed, or legacy-unverified information.',
    }],
  };
}

export type PersonalExposurePartialPatch = Partial<Pick<
  PersonalExposureRecord,
  | 'exposureDate'
  | 'exposureTime'
  | 'exposureType'
  | 'bodyFluidCategory'
  | 'sourceStatus'
  | 'exposureSetting'
  | 'pepNote'
>>;

const FORBIDDEN_PERSONAL_EXPOSURE_PATCH_FIELDS = new Set([
  'id',
  'ownerUserId',
  'lifecycle',
  'isSynthetic',
  'createdAt',
  'updatedAt',
  'legacySexualAssaultValue',
  'sourcePatient',
  'sourcePatientIdentity',
  'referenceNumber',
  'reviewerIdentity',
  't0Identifier',
  't1Identifier',
  'diagnosis',
  'riskScore',
  'clinicalInterpretation',
]);
const ALLOWED_PERSONAL_EXPOSURE_PATCH_FIELDS = new Set([
  'exposureDate',
  'exposureTime',
  'exposureType',
  'bodyFluidCategory',
  'sourceStatus',
  'exposureSetting',
  'pepNote',
]);

export function applyPersonalExposurePartialPatch(
  record: PersonalExposureRecord,
  patch: PersonalExposurePartialPatch & Record<string, unknown>,
): PersonalExposureRecord {
  if (record.lifecycle === 'closed') {
    throw new Error('Closed personal exposure records are archived and cannot be edited.');
  }
  for (const key of Object.keys(patch)) {
    if (!ALLOWED_PERSONAL_EXPOSURE_PATCH_FIELDS.has(key) ||
        FORBIDDEN_PERSONAL_EXPOSURE_PATCH_FIELDS.has(key)) {
      throw new Error(`Forbidden or lifecycle-controlled personal exposure patch field: ${key}`);
    }
  }
  const updated = {
    ...record,
    ...patch,
    id: record.id,
    ownerUserId: record.ownerUserId,
    lifecycle: record.lifecycle,
    isSynthetic: record.isSynthetic,
    createdAt: record.createdAt,
  };
  const validation = validatePersonalExposureRecord(updated);
  if (!validation.valid) {
    throw new Error(
      `Invalid personal exposure patch: ${validation.issues
        .filter((issue) => issue.kind === 'error')
        .map((issue) => issue.code)
        .join(', ')}`,
    );
  }
  return updated;
}

export function transitionPersonalExposureRecord(
  record: PersonalExposureRecord,
  to: PersonalExposureLifecycle,
): PersonalExposureRecord {
  if (!isPersonalExposureLifecycleTransition(record.lifecycle, to)) {
    throw new Error(`Invalid personal exposure lifecycle transition from "${record.lifecycle}" to "${to}".`);
  }
  return {
    ...record,
    lifecycle: to,
  };
}

export function validatePersonalExposureRecord(
  record: PersonalExposureRecord,
): PersonalExposureValidationResult {
  const issues: PersonalExposureValidationIssue[] = [];

  if (!['draft', 'recorded', 'under_follow_up', 'closed'].includes(record.lifecycle)) {
    issues.push({
      kind: 'error',
      code: 'INVALID_LIFECYCLE',
      field: 'lifecycle',
      message: 'Invalid personal exposure lifecycle.',
    });
  }

  if (record.legacySexualAssaultValue === 'sexual_assault') {
    issues.push({
      kind: 'warning',
      code: 'LEGACY_SEXUAL_ASSAULT',
      field: 'exposureType',
      message: 'Legacy sexual_assault value retained for read compatibility only.',
    });
  }

  if (record.exposureDate.state === 'known' &&
      !validateIsoDate(record.exposureDate.value)) {
    issues.push({
      kind: 'error',
      code: 'INVALID_EXPOSURE_DATE',
      field: 'exposureDate',
      message: 'Exposure date must use valid YYYY-MM-DD.',
    });
  } else if (record.exposureDate.state === 'not_provided') {
    issues.push({
      kind: 'warning',
      code: 'EXPOSURE_DATE_NOT_PROVIDED',
      field: 'exposureDate',
      message: 'Exposure date was not provided.',
    });
  }

  if (record.exposureTime.state === 'known' &&
      !validateIsoTime(record.exposureTime.value)) {
    issues.push({
      kind: 'error',
      code: 'INVALID_EXPOSURE_TIME',
      field: 'exposureTime',
      message: 'Exposure time must use HH:MM.',
    });
  }

  if (record.exposureType.state === 'known' &&
      !isActiveExposureType(record.exposureType.value)) {
    issues.push({
      kind: 'error',
      code: 'INVALID_EXPOSURE_TYPE',
      field: 'exposureType',
      message: 'Exposure type is invalid or retired.',
    });
  }

  if (record.bodyFluidCategory.state === 'known' &&
      !['blood', 'potentially_infectious_body_fluid', 'unknown'].includes(
        record.bodyFluidCategory.value,
      )) {
    issues.push({
      kind: 'error',
      code: 'INVALID_BODY_FLUID_CATEGORY',
      field: 'bodyFluidCategory',
      message: 'Body-fluid category is invalid.',
    });
  }

  if (record.sourceStatus.state === 'known' &&
      !['known', 'unknown', 'not_recorded'].includes(record.sourceStatus.value)) {
    issues.push({
      kind: 'error',
      code: 'INVALID_SOURCE_STATUS',
      field: 'sourceStatus',
      message: 'Source status is invalid.',
    });
  }

  if (record.exposureSetting.state === 'known' &&
      !['patient_care', 'specimen_handling', 'device_disposal', 'cleaning', 'other', 'unknown'].includes(
        record.exposureSetting.value,
      )) {
    issues.push({
      kind: 'error',
      code: 'INVALID_EXPOSURE_SETTING',
      field: 'exposureSetting',
      message: 'Exposure setting is invalid.',
    });
  }

  if (record.pepNote.state === 'provided' &&
      (!record.pepNote.note || !record.pepNote.note.trim())) {
    issues.push({
      kind: 'error',
      code: 'EMPTY_PEP_NOTE',
      field: 'pepNote',
      message: 'A provided personal PEP note cannot be empty.',
    });
  }
  if (record.pepNote.source !== 'user') {
    issues.push({
      kind: 'error',
      code: 'INVALID_PEP_PROVENANCE',
      field: 'pepNote',
      message: 'PEP notes may only be user-reported.',
    });
  }

  return {
    valid: !issues.some((issue) => issue.kind === 'error'),
    issues,
  };
}
