import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  acceptPillarAtoBExposureHandoff,
  addClinicianProvidedInstruction,
  addUserConsultationQuestion,
  createConsultationPreparationState,
  declinePillarAtoBExposureHandoff,
  resetConsultationPreparationState,
  serializePillarAtoBExposureHandoff,
  validatePillarAtoBExposureHandoff,
  type PillarAtoBExposureHandoff,
} from '../../../core';
import { useAcademySessionStore } from '../../academy/session';
import { useAcademyProgressStore } from '../../academy/learner-progress';
import { useAcademyAccessStore, useDemoRoleStore } from '../../../core';
import { BUNDLED_ACADEMY_CONTENT } from '../../academy/modules';
import { loadBundledAcademy } from '../../academy/loader';

const handoff: PillarAtoBExposureHandoff = {
  confirmedByUser: true,
  exposureType: 'percutaneous_exposure',
  exposureDate: { state: 'exact', value: '2026-12-16' },
  bodyFluidCategory: 'blood',
};

describe('B18 cross-pillar integration', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useAcademyAccessStore.getState().exitGuest();
    useDemoRoleStore.getState().clearRoleSelection();
    useAcademyProgressStore.getState().clearSession();
    useAcademySessionStore.getState().resetSession('fr');
  });

  test('A-to-B acceptance retains only the approved four handoff fields', () => {
    const initial = createConsultationPreparationState();
    const accepted = acceptPillarAtoBExposureHandoff(initial, handoff);
    expect(validatePillarAtoBExposureHandoff(accepted.handoff).valid).toBe(true);
    expect(JSON.parse(serializePillarAtoBExposureHandoff(handoff))).toEqual(handoff);
  });

  test('A-to-B rejection removes the handoff and leaves no extra fields', () => {
    const accepted = acceptPillarAtoBExposureHandoff(
      createConsultationPreparationState(),
      handoff,
    );
    const declined = declinePillarAtoBExposureHandoff(accepted);
    expect(declined.handoffDecision).toBe('declined');
    expect(declined.handoff).toBeNull();
    expect(declined).not.toHaveProperty('pepNote');
  });

  test('Pillar B standalone preparation is transient and resettable without a handoff', () => {
    let state = createConsultationPreparationState();
    state = addUserConsultationQuestion(state, {
      id: 'q1',
      text: 'What should I bring?',
      source: 'user',
    });
    state = addClinicianProvidedInstruction(state, {
      id: 'i1',
      text: 'Bring the available incident record.',
      attributedTo: 'Medical referent',
      source: 'clinician',
    });
    expect(state.handoff).toBeNull();
    expect(state.handoffDecision).toBe('pending');
    expect(resetConsultationPreparationState()).toEqual(createConsultationPreparationState());
  });

  test('Academy remains independent of a clinical role or A/B workflow', () => {
    useAcademyAccessStore.getState().enterGuest();
    expect(useAcademyAccessStore.getState().isGuest).toBe(true);
    expect(loadBundledAcademy({ locale: 'fr' }).modules).toEqual([]);
  });

  test('Academy progress and session state remain isolated from Pillar A/B state', async () => {
    const keysBefore = await AsyncStorage.getAllKeys();
    useAcademySessionStore.getState().openLesson(
      'module-understand-aes',
      'lesson-aes-definition',
    );
    useAcademyProgressStore.getState().clearSession();
    expect(useAcademySessionStore.getState().cursor.lessonId).toBe('lesson-aes-definition');
    expect(useAcademyProgressStore.getState().byContentVersion).toEqual({});
    expect(await AsyncStorage.getAllKeys()).toEqual(keysBefore);
  });

  test('P28 practice and Academy loading remain published-only', () => {
    expect(BUNDLED_ACADEMY_CONTENT.status).toBe('published');
    expect(loadBundledAcademy({ locale: 'ar' }).pack.lessons).toEqual([]);
  });

  test('cross-pillar stores emit no persistent identity or external event state', async () => {
    const keysBefore = await AsyncStorage.getAllKeys();
    const state = acceptPillarAtoBExposureHandoff(
      createConsultationPreparationState(),
      handoff,
    );
    useAcademySessionStore.getState().resetSession('ar');
    expect(state.handoff).toEqual(handoff);
    expect(useAcademySessionStore.getState().locale).toBe('ar');
    expect(await AsyncStorage.getAllKeys()).toEqual(keysBefore);
  });
});
