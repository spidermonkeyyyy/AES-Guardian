import type { ActiveExposureType, BodyFluidCategory } from './pillarA';

export type PillarAtoBExposureType =
  | ActiveExposureType
  | 'unknown';

export interface PillarAtoBExposureHandoff {
  confirmedByUser: true;
  exposureType: PillarAtoBExposureType;
  exposureDate:
    | { state: 'exact'; value: string }
    | { state: 'approximate'; start: string; end: string }
    | { state: 'unknown' }
    | { state: 'uncertain' };
  bodyFluidCategory: BodyFluidCategory;
}

export interface HandoffValidationResult {
  valid: boolean;
  issues: Array<{
    kind: 'error';
    code: string;
    field: string;
    message: string;
  }>;
}

export function validatePillarAtoBExposureHandoff(
  handoff: unknown,
): HandoffValidationResult {
  const issues: HandoffValidationResult['issues'] = [];
  if (!handoff || typeof handoff !== 'object') {
    return {
      valid: false,
      issues: [{
        kind: 'error',
        code: 'INVALID_HANDOFF',
        field: 'handoff',
        message: 'Handoff input is missing.',
      }],
    };
  }

  const value = handoff as Record<string, unknown>;
  if (value.confirmedByUser !== true) {
    issues.push({
      kind: 'error',
      code: 'HANDOFF_NOT_CONFIRMED',
      field: 'confirmedByUser',
      message: 'The user must explicitly confirm the handoff.',
    });
  }

  if (!['percutaneous_exposure', 'mucocutaneous_exposure', 'other', 'unknown'].includes(
    String(value.exposureType),
  )) {
    issues.push({
      kind: 'error',
      code: 'INVALID_HANDOFF_EXPOSURE_TYPE',
      field: 'exposureType',
      message: 'Handoff exposure type is invalid.',
    });
  }

  const exposureDate = value.exposureDate as
    | { state?: unknown; value?: unknown; start?: unknown; end?: unknown }
    | undefined;
  let validExposureDate = false;
  if (exposureDate?.state === 'exact' &&
      typeof exposureDate.value === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(exposureDate.value)) {
    validExposureDate = true;
  } else if (exposureDate?.state === 'approximate' &&
      typeof exposureDate.start === 'string' &&
      typeof exposureDate.end === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(exposureDate.start) &&
      /^\d{4}-\d{2}-\d{2}$/.test(exposureDate.end) &&
      exposureDate.start <= exposureDate.end) {
    validExposureDate = true;
  } else if (
    exposureDate?.state === 'unknown' ||
    exposureDate?.state === 'uncertain'
  ) {
    validExposureDate = true;
  }
  if (!validExposureDate) {
    issues.push({
      kind: 'error',
      code: 'INVALID_HANDOFF_DATE',
      field: 'exposureDate',
      message: 'Handoff exposure date must use YYYY-MM-DD.',
    });
  }

  if (!['blood', 'potentially_infectious_body_fluid', 'unknown'].includes(
    String(value.bodyFluidCategory),
  )) {
    issues.push({
      kind: 'error',
      code: 'INVALID_HANDOFF_BODY_FLUID',
      field: 'bodyFluidCategory',
      message: 'Handoff body-fluid category is invalid.',
    });
  }

  const allowedKeys = new Set([
    'confirmedByUser',
    'exposureType',
    'exposureDate',
    'bodyFluidCategory',
  ]);
  for (const key of Object.keys(value)) {
    if (!allowedKeys.has(key)) {
      issues.push({
        kind: 'error',
        code: 'FORBIDDEN_HANDOFF_FIELD',
        field: key,
        message: 'Only the three approved handoff fields are permitted.',
      });
    }
  }

  return { valid: issues.length === 0, issues };
}

export function serializePillarAtoBExposureHandoff(
  handoff: PillarAtoBExposureHandoff,
): string {
  const validation = validatePillarAtoBExposureHandoff(handoff);
  if (!validation.valid) {
    throw new Error(
      `Invalid Pillar A to B handoff: ${validation.issues.map((issue) => issue.code).join(',')}`,
    );
  }
  return JSON.stringify({
    confirmedByUser: true,
    exposureType: handoff.exposureType,
    exposureDate: handoff.exposureDate,
    bodyFluidCategory: handoff.bodyFluidCategory,
  });
}
