import {
  acceptPillarAtoBExposureHandoff,
  addClinicianProvidedInstruction,
  addUserConsultationQuestion,
  createConsultationPreparationState,
  declinePillarAtoBExposureHandoff,
  resetConsultationPreparationState,
  validateConsultationPreparationState,
  validatePillarAtoBExposureHandoff,
  serializePillarAtoBExposureHandoff,
  type PillarAtoBExposureHandoff,
} from '..';

const handoff: PillarAtoBExposureHandoff = {
  confirmedByUser: true,
  exposureType: 'percutaneous_exposure',
  exposureDate: { state: 'approximate', start: '2026-12-10', end: '2026-12-12' },
  bodyFluidCategory: 'blood',
};

describe('B11 Pillar B consultation preparation', () => {
  it('accepts only an explicit, validated, allowlisted handoff', () => {
    const initial = createConsultationPreparationState();
    const accepted = acceptPillarAtoBExposureHandoff(initial, handoff);
    expect(accepted.handoffDecision).toBe('accepted');
    expect(accepted.handoff).toEqual(handoff);
    expect(validatePillarAtoBExposureHandoff(accepted.handoff).valid).toBe(true);
  });

  it('declines and removes transferred exposure information', () => {
    const accepted = acceptPillarAtoBExposureHandoff(createConsultationPreparationState(), handoff);
    const declined = declinePillarAtoBExposureHandoff(accepted);
    expect(declined.handoffDecision).toBe('declined');
    expect(declined.handoff).toBeNull();
    expect(validateConsultationPreparationState(declined).valid).toBe(true);
  });

  it('serializes exactly the approved allowlist and no free text', () => {
    const serialized = serializePillarAtoBExposureHandoff(handoff);
    expect(JSON.parse(serialized)).toEqual({
      confirmedByUser: true,
      exposureType: 'percutaneous_exposure',
      exposureDate: { state: 'approximate', start: '2026-12-10', end: '2026-12-12' },
      bodyFluidCategory: 'blood',
    });
    expect(serialized).not.toContain('pepNote');
    expect(serialized).not.toContain('sourcePatient');
  });

  it('rejects extra and free-text handoff fields', () => {
    expect(validatePillarAtoBExposureHandoff({
      ...handoff,
      pepNote: 'private note',
      circumstances: 'free text',
    }).valid).toBe(false);
  });

  it('preserves unknown and uncertain values explicitly', () => {
    expect(validatePillarAtoBExposureHandoff({
      ...handoff,
      exposureType: 'unknown',
      exposureDate: { state: 'unknown' },
      bodyFluidCategory: 'unknown',
    }).valid).toBe(true);
    expect(validatePillarAtoBExposureHandoff({
      ...handoff,
      exposureDate: { state: 'uncertain' },
    }).valid).toBe(true);
  });

  it('keeps questions and clinician instructions transient and attributed', () => {
    let state = createConsultationPreparationState();
    state = addUserConsultationQuestion(state, {
      id: 'q1',
      text: 'What information is missing?',
      source: 'user',
    });
    state = addClinicianProvidedInstruction(state, {
      id: 'i1',
      text: 'Bring the available documents.',
      attributedTo: 'Medical referent',
      source: 'clinician',
    });
    expect(validateConsultationPreparationState(state).valid).toBe(true);
    expect(state.questions[0].source).toBe('user');
    expect(state.clinicianInstructions[0].source).toBe('clinician');
    expect(resetConsultationPreparationState()).toEqual(createConsultationPreparationState());
  });

  it('rejects missing or invalid preparation input', () => {
    const state = addUserConsultationQuestion(createConsultationPreparationState(), {
      id: 'q2',
      text: ' ',
      source: 'user',
    });
    expect(state.questions).toHaveLength(0);
    expect(validateConsultationPreparationState({
      ...state,
      clinicianInstructions: [{
        id: 'i2',
        text: '',
        attributedTo: '',
        source: 'clinician',
      }],
    }).valid).toBe(false);
  });

  it('does not add clinical decisions or schedules to preparation state', () => {
    const state = createConsultationPreparationState();
    expect(state).not.toHaveProperty('diagnosis');
    expect(state).not.toHaveProperty('riskScore');
    expect(state).not.toHaveProperty('pepDecision');
    expect(state).not.toHaveProperty('schedule');
    expect(state).not.toHaveProperty('milestones');
  });
});
