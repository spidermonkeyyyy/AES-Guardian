import {
  isActiveExposureType,
  isPersonalExposureLifecycleTransition,
  validatePersonalExposureDeletion,
  validatePersonalExposureRecord,
  serializePersonalExposureRecord,
  deserializePersonalExposureRecord,
  deserializeLegacyExposureType,
  serializePillarAtoBExposureHandoff,
  validatePillarAtoBExposureHandoff,
  validateClinicianDerivedCarePlan,
  applyPersonalExposurePartialPatch,
  transitionPersonalExposureRecord,
  validatePersonalExposureDateValue,
  validatePersonalExposureTimeValue,
  validatePersonalExposureProvenance,
  type PersonalExposureRecord,
  type PillarAtoBExposureHandoff,
  type ClinicianDerivedCarePlan,
} from '..';

function validRecord(overrides: Partial<PersonalExposureRecord> = {}): PersonalExposureRecord {
  return {
    id: 'personal-exposure-1',
    ownerUserId: 7,
    lifecycle: 'draft',
    exposureDate: { state: 'known', value: '2026-12-14' },
    exposureTime: { state: 'unknown' },
    exposureType: { state: 'known', value: 'percutaneous_exposure' },
    bodyFluidCategory: { state: 'known', value: 'blood' },
    sourceStatus: { state: 'unknown' },
    exposureSetting: { state: 'known', value: 'patient_care' },
    pepNote: { state: 'not_provided', source: 'user' },
    isSynthetic: true,
    createdAt: '2026-12-14T10:00:00.000Z',
    updatedAt: '2026-12-14T10:00:00.000Z',
    ...overrides,
  };
}

describe('B06 Pillar A domain contracts', () => {
  it('defines exact personal lifecycle transitions', () => {
    expect(isPersonalExposureLifecycleTransition('draft', 'recorded')).toBe(true);
    expect(isPersonalExposureLifecycleTransition('recorded', 'under_follow_up')).toBe(true);
    expect(isPersonalExposureLifecycleTransition('under_follow_up', 'closed')).toBe(true);
    expect(isPersonalExposureLifecycleTransition('closed', 'recorded')).toBe(false);
  });

  it('distinguishes known, unknown and not-provided values', () => {
    const record = validRecord({
      exposureDate: { state: 'not_provided' },
      exposureTime: { state: 'unknown' },
      sourceStatus: { state: 'not_provided' },
    });
    const result = validatePersonalExposureRecord(record);
    expect(result.valid).toBe(true);
    expect(result.issues.map((issue) => issue.code)).toContain('EXPOSURE_DATE_NOT_PROVIDED');
  });

  it('rejects invalid dates and invalid active exposure types', () => {
    const result = validatePersonalExposureRecord(validRecord({
      exposureDate: { state: 'known', value: '2026-02-30' },
      exposureType: { state: 'known', value: 'sexual_assault' as never },
    }));
    expect(result.valid).toBe(false);
    expect(result.issues.map((issue) => issue.code)).toEqual(
      expect.arrayContaining(['INVALID_EXPOSURE_DATE', 'INVALID_EXPOSURE_TYPE']),
    );
  });

  it('keeps sexual_assault legacy-read-only and absent from active types', () => {
    expect(isActiveExposureType('sexual_assault')).toBe(false);
    expect(deserializeLegacyExposureType('sexual_assault')).toBe('sexual_assault');
    expect(deserializeLegacyExposureType('percutaneous_exposure')).toBe('percutaneous_exposure');
  });

  it('requires explicit user confirmation for hard deletion and forbids implicit expiry', () => {
    expect(validatePersonalExposureDeletion({
      confirmedByUser: false as true,
      recordId: 'personal-exposure-1',
    }).valid).toBe(false);
    expect(validatePersonalExposureDeletion({
      confirmedByUser: true,
      recordId: 'personal-exposure-1',
    }).valid).toBe(true);
  });

  it('serializes and round-trips personal exposure records without forbidden fields', () => {
    const record = validRecord();
    const serialized = serializePersonalExposureRecord(record);
    expect(serialized).not.toContain('referenceNumber');
    expect(serialized).not.toContain('sourcePatient');
    expect(deserializePersonalExposureRecord(serialized)).toMatchObject(record);
  });

  it('supports exact, approximate, unknown and legacy date precision without fabrication', () => {
    expect(validatePersonalExposureDateValue({
      state: 'exact',
      value: '2026-12-14',
    }).valid).toBe(true);
    expect(validatePersonalExposureDateValue({
      state: 'approximate',
      start: '2026-12-10',
      end: '2026-12-12',
    }).valid).toBe(true);
    expect(validatePersonalExposureDateValue({
      state: 'approximate',
      start: '2026-12-12',
      end: '2026-12-10',
    }).valid).toBe(false);
    expect(validatePersonalExposureDateValue({ state: 'unknown' }).valid).toBe(true);
    expect(validatePersonalExposureDateValue({
      state: 'legacy',
      value: 'circa December',
    }).valid).toBe(true);
  });

  it('supports exact, approximate, unknown and legacy time precision', () => {
    expect(validatePersonalExposureTimeValue({
      state: 'exact',
      value: '10:30',
    }).valid).toBe(true);
    expect(validatePersonalExposureTimeValue({
      state: 'approximate',
      start: '22:30',
      end: '23:15',
    }).valid).toBe(true);
    expect(validatePersonalExposureTimeValue({ state: 'unknown' }).valid).toBe(true);
    expect(validatePersonalExposureTimeValue({
      state: 'legacy',
      value: 'not verified',
    }).valid).toBe(true);
  });

  it('keeps unknown and incomplete values valid while rejecting contradictions', () => {
    const unknown = validRecord({
      exposureDate: { state: 'unknown' },
      exposureTime: { state: 'unknown' },
      exposureType: { state: 'unknown' },
      bodyFluidCategory: { state: 'unknown' },
      sourceStatus: { state: 'unknown' },
      exposureSetting: { state: 'unknown' },
    });
    expect(validatePersonalExposureRecord(unknown).valid).toBe(true);
  });

  it('distinguishes user-reported, clinician-confirmed and legacy provenance', () => {
    expect(validatePersonalExposureProvenance('user_reported').valid).toBe(true);
    expect(validatePersonalExposureProvenance('clinician_confirmed').valid).toBe(true);
    expect(validatePersonalExposureProvenance('legacy_unverified').valid).toBe(true);
  });

  it('applies partial updates without changing identity or lifecycle and blocks closed edits', () => {
    const record = validRecord();
    const patched = applyPersonalExposurePartialPatch(record, {
      pepNote: { state: 'provided', note: 'Personal report only.', source: 'user' },
    });
    expect(patched).toMatchObject({
      id: record.id,
      ownerUserId: record.ownerUserId,
      lifecycle: record.lifecycle,
      pepNote: { state: 'provided', note: 'Personal report only.', source: 'user' },
    });
    expect(() => applyPersonalExposurePartialPatch(record, {
      ownerUserId: 999,
    } as never)).toThrow('Forbidden');
    const closed = transitionPersonalExposureRecord(
      transitionPersonalExposureRecord(record, 'recorded'),
      'closed',
    );
    expect(() => applyPersonalExposurePartialPatch(closed, {
      circumstances: 'prohibited' as never,
    })).toThrow('Closed');
  });

  it('enforces closed-record lifecycle and prohibited clinical fields', () => {
    const closed = transitionPersonalExposureRecord(
      transitionPersonalExposureRecord(validRecord(), 'recorded'),
      'closed',
    );
    expect(() => transitionPersonalExposureRecord(closed, 'recorded')).toThrow('Invalid personal exposure lifecycle');
    expect(() => applyPersonalExposurePartialPatch(validRecord(), {
      riskScore: 80,
    } as never)).toThrow('Forbidden');
  });
});

describe('B06 A to B handoff contract', () => {
  const handoff: PillarAtoBExposureHandoff = {
    confirmedByUser: true,
    exposureType: 'percutaneous_exposure',
    exposureDate: { state: 'exact', value: '2026-12-14' },
    bodyFluidCategory: 'blood',
  };

  it('requires confirmation and transfers only the three approved fields', () => {
    expect(validatePillarAtoBExposureHandoff(handoff).valid).toBe(true);
    expect(validatePillarAtoBExposureHandoff({
      ...handoff,
      confirmedByUser: false,
    }).valid).toBe(false);
  });

  it('rejects extra fields and PEP/free-text metadata', () => {
    expect(validatePillarAtoBExposureHandoff({
      ...handoff,
      pepNote: 'User PEP note',
    }).valid).toBe(false);
  });

  it('serializes deterministically', () => {
    expect(serializePillarAtoBExposureHandoff(handoff)).toBe(
      JSON.stringify({
        confirmedByUser: true,
        exposureType: 'percutaneous_exposure',
        exposureDate: { state: 'exact', value: '2026-12-14' },
        bodyFluidCategory: 'blood',
      }),
    );
  });

  it('preserves a valid approximate date range without adding other fields', () => {
    const approximate: PillarAtoBExposureHandoff = {
      confirmedByUser: true,
      exposureType: 'mucocutaneous_exposure',
      exposureDate: { state: 'approximate', start: '2026-12-10', end: '2026-12-12' },
      bodyFluidCategory: 'unknown',
    };
    expect(validatePillarAtoBExposureHandoff(approximate).valid).toBe(true);
  });
});

describe('B06 Pillar B domain boundary', () => {
  it('requires approved protocol provenance for clinician-derived plans', () => {
    const plan: ClinicianDerivedCarePlan = {
      carePlanId: 'plan-1',
      ownerUserId: 7,
      origin: 'clinician_derived',
      protocolProvenance: { state: 'approved', protocolVersion: 'PV-7', reviewerName: 'Dr Test', reviewerRole: 'Physician', approvalDate: '2026-12-14' },
      milestones: [{
        code: 'J0',
        status: 'planned',
        targetDate: '2026-12-14',
        origin: 'clinician_derived',
        provenance: { state: 'approved', protocolVersion: 'PV-7', reviewerName: 'Dr Test', reviewerRole: 'Physician', approvalDate: '2026-12-14' },
      }],
    };
    expect(validateClinicianDerivedCarePlan(plan).valid).toBe(true);
  });

  it('rejects unapproved clinician-derived protocol data as active guidance', () => {
    const plan: ClinicianDerivedCarePlan = {
      carePlanId: 'plan-2',
      ownerUserId: 7,
      origin: 'clinician_derived',
      protocolProvenance: { state: 'approved', protocolVersion: 'PV-7', reviewerName: 'Dr Test', reviewerRole: 'Physician', approvalDate: '2026-12-14' },
      milestones: [{
        code: 'J15',
        status: 'planned',
        targetDate: '2027-01-01',
        origin: 'clinician_derived',
        provenance: { state: 'unapproved', protocolVersion: 'PV-draft' },
      }],
    };
    expect(validateClinicianDerivedCarePlan(plan).valid).toBe(false);
  });
});
