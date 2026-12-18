import { NativeModules } from 'react-native';
import type { NurseIncidentExportSnapshot, ClinicianIncidentExportSnapshot } from '../../../core/database/types';
import {
  buildIncidentPdfPayload,
  exportNurseIncidentPdf,
  shareSanadPdf,
} from '../incident-summary-pdf';
import {
  canAccessNurseWorkspace,
  canAccessClinicianCare,
  UNAUTHENTICATED_CONTEXT,
  SYNTHETIC_DEMO_CONTEXT,
  SYNTHETIC_OH_PROFESSIONAL_CONTEXT,
  SYNTHETIC_QUALITY_STAFF_CONTEXT,
} from '../../../core';

function nurseSnapshot(overrides: Partial<NurseIncidentExportSnapshot['incident']> = {}): NurseIncidentExportSnapshot {
  return {
    incident: {
      id: 17,
      owner_user_id: 1,
      is_synthetic: 1,
      idempotency_key: 'private-idempotency-code',
      incident_date: '2026-12-08',
      incident_time: '10:30',
      timezone_id: 'Africa/Tunis',
      timezone_offset_minutes: 60,
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'Main droite',
      device_or_mechanism: 'Aiguille',
      nursing_activity: 'Injection',
      circumstances: 'Description synthétique de l’incident.',
      source_context_status: 'patient_unknown',
      source_context_ref: 'PROHIBITED-SOURCE-REFERENCE',
      first_aid_steps_json: '[]',
      status: 'recorded',
      created_at: '2026-12-08T09:00:00.000Z',
      updated_at: '2026-12-08T09:30:00.000Z',
      ...overrides,
    },
    carePlan: null,
  };
}

describe('P17 incident summary PDF', () => {
  beforeEach(() => {
    (NativeModules as any).SanadPdfExporter = {
      generateIncidentSummary: jest.fn(async () => '/cache/sanad-p17/sanad-incident-17.pdf'),
      sharePdf: jest.fn(async () => true),
      cleanupPdf: jest.fn(async () => true),
    };
  });

  it('builds a French payload with a neutral missing value and export timestamp', () => {
    const snapshot = nurseSnapshot({ incident_time: null, device_or_mechanism: null });
    const generatedAt = new Date('2026-12-08T17:04:33.000Z');
    const payload = buildIncidentPdfPayload(snapshot, 'fr', generatedAt);
    expect(payload.title).toContain('incident');
    expect(payload.watermark).toBe('DEMO - UNOFFICIAL');
    expect(payload.generatedDate).toBe(generatedAt.toISOString());
    expect(payload.sections[0].lines).toContainEqual({ label: 'Heure de l\'incident', value: 'Non renseigné (héritage)' });
    expect(payload.sections[0].lines).toContainEqual({ label: 'Dispositif ou mecanisme', value: 'Non renseigne' });
  });

  it('builds an Arabic RTL payload and keeps dates/numbers legible', () => {
    const payload = buildIncidentPdfPayload(nurseSnapshot(), 'ar', new Date('2026-12-08T17:04:33.000Z'));
    expect(payload.locale).toBe('ar');
    expect(payload.title).toContain('ملخص');
    expect(payload.referenceValue).toBe('#17');
    expect(payload.limitations.length).toBe(4);
  });

  it.each([
    ['fr', 'exact tel que rapporté'],
    ['en', 'exact as recorded'],
    ['ar', 'دقيق كما سُجل'],
  ] as const)('formats exact incident precision clearly in %s', (locale, exactLabel) => {
    const payload = buildIncidentPdfPayload(nurseSnapshot({
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      incident_date_start: null,
      incident_date_end: null,
      incident_time_start: null,
      incident_time_end: null,
      circumstances_certainty: 'known',
    }), locale, new Date('2026-12-08T17:04:33.000Z'));
    expect(JSON.stringify(payload)).toContain(exactLabel);
  });

  it('formats approximate, unknown and legacy values without midpoints', () => {
    const approximate = buildIncidentPdfPayload(nurseSnapshot({
      incident_date: null,
      incident_date_precision: 'approximate',
      incident_date_start: '2026-12-08',
      incident_date_end: '2026-12-09',
      incident_time: null,
      incident_time_precision: 'approximate',
      incident_time_start: '10:00',
      incident_time_end: '12:00',
      circumstances_certainty: 'partial',
    }), 'en', new Date('2026-12-08T17:04:33.000Z'));
    expect(JSON.stringify(approximate)).toContain('Approx.');
    expect(JSON.stringify(approximate)).toContain('10:00–12:00');
    expect(JSON.stringify(approximate)).not.toContain('11:00');

    const unknown = buildIncidentPdfPayload(nurseSnapshot({
      incident_date: null,
      incident_date_precision: 'unknown',
      incident_time: null,
      incident_time_precision: 'unknown',
      circumstances_certainty: 'unknown',
    }), 'en', new Date('2026-12-08T17:04:33.000Z'));
    expect(JSON.stringify(unknown)).toContain('Date unknown');
    expect(JSON.stringify(unknown)).toContain('Time unknown');

    const legacy = buildIncidentPdfPayload(nurseSnapshot({
      incident_date_precision: 'legacy',
      incident_time_precision: 'legacy',
      incident_time: null,
      circumstances_certainty: 'unanswered',
    }), 'en', new Date('2026-12-08T17:04:33.000Z'));
    expect(JSON.stringify(legacy)).toContain('Not recorded (legacy)');
  });

  it('does not include source references, ids, idempotency codes or private notes', () => {
    const clinicianSnapshot: ClinicianIncidentExportSnapshot = {
      incident: nurseSnapshot().incident,
      carePlan: null,
      carePlanAssignedToClinician: false,
    };
    const payload = buildIncidentPdfPayload(clinicianSnapshot, 'en', new Date('2026-12-08T17:04:33.000Z'));
    const serialized = JSON.stringify(payload);
    expect(serialized).not.toContain('PROHIBITED-SOURCE-REFERENCE');
    expect(serialized).not.toContain('private-idempotency-code');
    expect(serialized).not.toContain('owner_user_id');
    expect(serialized).not.toContain('clinician_private_note');
  });

  it('includes care-plan fields only from the sanitized projection and no private note', () => {
    const snapshot = nurseSnapshot();
    snapshot.carePlan = {
      id: 22,
      incident_id: 17,
      owner_user_id: 1,
      plan_version: 'PV-7-pending-physician-approval',
      referent_type: 'occupational_health_physician',
      orientation_status: 'provided',
      consultation_occurred: 'yes',
      consultation_date: '2026-12-09',
      consultation_provenance: 'clinician',
      j0_serology_status: 'completed',
      j0_completed_at: '2026-12-09T08:00:00.000Z',
      j0_provenance: 'clinician',
      j15_indicated: 1,
      j15_condition_note: null,
      milestones: [
        { id: 1, care_plan_id: 22, milestone_code: 'J0', target_date: '2026-12-09', status: 'completed', completed_at: null, updated_by_role: 'clinician', updated_by_user_id: 3, created_at: '', updated_at: '' },
      ],
    };
    const payload = buildIncidentPdfPayload(snapshot, 'fr', new Date('2026-12-08T17:04:33.000Z'));
    expect(payload.sections.some(section => section.heading === 'Soins et suivi')).toBe(true);
    expect(JSON.stringify(payload)).not.toContain('clinician_private_note');
  });

  it('permits only nurse and clinician export roles and rejects unauthorized roles', () => {
    expect(canAccessNurseWorkspace(SYNTHETIC_DEMO_CONTEXT)).toBe(true);
    expect(canAccessClinicianCare(SYNTHETIC_OH_PROFESSIONAL_CONTEXT)).toBe(true);
    expect(canAccessNurseWorkspace(SYNTHETIC_OH_PROFESSIONAL_CONTEXT)).toBe(false);
    expect(canAccessClinicianCare(SYNTHETIC_DEMO_CONTEXT)).toBe(false);
    expect(canAccessNurseWorkspace(SYNTHETIC_QUALITY_STAFF_CONTEXT)).toBe(false);
    expect(canAccessClinicianCare(UNAUTHENTICATED_CONTEXT)).toBe(false);
  });

  it('generates and opens the native share sheet locally', async () => {
    const snapshot = nurseSnapshot();
    const result = await exportNurseIncidentPdf(snapshot, 'en', new Date('2026-12-08T17:04:33.000Z'));
    expect(result.filePath).toContain('/cache/sanad-p17/');
    await shareSanadPdf(result.filePath);
    expect((NativeModules as any).SanadPdfExporter.generateIncidentSummary).toHaveBeenCalled();
    expect((NativeModules as any).SanadPdfExporter.sharePdf).toHaveBeenCalledWith(result.filePath);
  });
});
