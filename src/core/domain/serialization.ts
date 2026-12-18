import type { PersonalExposureRecord } from './pillarA';

export function serializePersonalExposureRecord(
  record: PersonalExposureRecord,
): string {
  const forbidden = new Set([
    'sourcePatient',
    'sourcePatientIdentity',
    'referenceNumber',
    'reviewerIdentity',
    't0Identifier',
    't1Identifier',
  ]);
  const asObject = record as unknown as Record<string, unknown>;
  for (const key of Object.keys(asObject)) {
    if (forbidden.has(key)) {
      throw new Error(`Forbidden personal exposure field: ${key}`);
    }
  }
  if (record.legacySexualAssaultValue === 'sexual_assault') {
    throw new Error('Legacy sexual_assault values cannot be serialized as new records.');
  }
  return JSON.stringify({
    id: record.id,
    ownerUserId: record.ownerUserId,
    lifecycle: record.lifecycle,
    exposureDate: record.exposureDate,
    exposureTime: record.exposureTime,
    exposureType: record.exposureType,
    bodyFluidCategory: record.bodyFluidCategory,
    sourceStatus: record.sourceStatus,
    exposureSetting: record.exposureSetting,
    pepNote: record.pepNote,
    isSynthetic: record.isSynthetic,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  });
}

export function deserializePersonalExposureRecord(
  serialized: string,
): PersonalExposureRecord {
  const parsed = JSON.parse(serialized) as Record<string, unknown>;
  const forbidden = [
    'sourcePatient',
    'sourcePatientIdentity',
    'referenceNumber',
    'reviewerIdentity',
    't0Identifier',
    't1Identifier',
  ];
  for (const key of forbidden) {
    if (key in parsed) {
      throw new Error(`Forbidden personal exposure field in serialized data: ${key}`);
    }
  }
  return parsed as unknown as PersonalExposureRecord;
}

export function deserializeLegacyExposureType(
  value: unknown,
): 'percutaneous_exposure' | 'mucocutaneous_exposure' | 'other' | 'sexual_assault' | null {
  if (value === 'sexual_assault') return 'sexual_assault';
  if (value === 'percutaneous_exposure') return 'percutaneous_exposure';
  if (value === 'mucocutaneous_exposure') return 'mucocutaneous_exposure';
  if (value === 'other') return 'other';
  return null;
}
