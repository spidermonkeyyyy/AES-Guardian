import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase, MIGRATIONS } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import type { DatabaseService } from '../DatabaseService';

describe('Migration 14 - durable personal exposure records', () => {
  let directory: string;
  let adapter: NativeSQLiteAdapter;
  let db: AesGuardianDatabase;

  beforeEach(async () => {
    directory = mkdtempSync(join(tmpdir(), 'sanad-v14-'));
    adapter = new NativeSQLiteAdapter(join(directory, 'personal-exposure.db'));
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
  });

  afterEach(() => {
    adapter.close();
    rmSync(directory, { recursive: true, force: true });
  });

  test('upgrades v13 without loss and preserves historical declarations and sexual_assault', async () => {
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 13));
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v14.nurse',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-01',
      incident_time: '10:15',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'v13-personal-preserve');
    await db.run(
      `INSERT INTO aes_declarations
       (reference_number, declared_by_user_id, incident_date, incident_type, status)
       VALUES (?, ?, '2026-12-01', 'sexual_assault', 'closed')`,
      ['AES-V13-SEXUAL-ASSAULT', nurse],
    );

    Reflect.set(db, 'MIGRATIONS', MIGRATIONS);
    await db.initialize();
    await db.initialize();

    expect((await db.getAppliedVersions()).at(-1)?.version).toBe(17);
    expect(await db.getNurseIncidentById(incidentId, nurse)).toMatchObject({
      status: 'draft',
      personal_lifecycle: 'draft',
      body_fluid_category: 'unknown',
      exposure_setting: 'patient_care',
      user_pep_note: null,
      pep_note_owner: 'user',
    });
    expect(await db.get(
      `SELECT incident_type FROM aes_declarations WHERE reference_number = ?`,
      ['AES-V13-SEXUAL-ASSAULT'],
    )).toEqual({ incident_type: 'sexual_assault' });
  });

  test('round-trips lifecycle, known/unknown fields and user-owned PEP note', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v14.personal',
      display_name: 'Synthetic Personal Nurse',
      role: 'exposed_professional',
    });
    const id = await db.createNurseIncident(nurse, {
      incident_date_precision: 'exact',
      incident_date: '2026-12-14',
      incident_time_precision: 'unknown',
      circumstances_certainty: 'unknown',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      body_fluid_category: 'blood',
      exposure_setting: 'patient_care',
      user_pep_note: 'Personal note only.',
      pep_note_owner: 'user',
    }, 'v14-round-trip');

    await db.updateNurseIncident(id, nurse, {
      incident_date_precision: 'exact',
      incident_date: '2026-12-14',
      incident_time_precision: 'unknown',
      circumstances_certainty: 'unknown',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      body_fluid_category: 'blood',
      exposure_setting: 'patient_care',
      user_pep_note: 'Personal note only.',
      pep_note_owner: 'user',
    }, 'recorded');

    expect(await db.getNurseIncidentById(id, nurse)).toMatchObject({
      status: 'recorded',
      personal_lifecycle: 'recorded',
      incident_time: null,
      incident_time_start: null,
      incident_time_end: null,
      body_fluid_category: 'blood',
      exposure_setting: 'patient_care',
      user_pep_note: 'Personal note only.',
      pep_note_owner: 'user',
    });

    await db.transitionPersonalExposureRecord(id, nurse, 'under_follow_up');
    expect(await db.getNurseIncidentById(id, nurse)).toMatchObject({
      personal_lifecycle: 'under_follow_up',
      closed_at: null,
    });

    await db.transitionPersonalExposureRecord(id, nurse, 'closed');
    const closed = await db.getNurseIncidentById(id, nurse);
    expect(closed).toMatchObject({ personal_lifecycle: 'closed' });
    expect(closed?.closed_at).toBeTruthy();
  });

  test('preserves personal lifecycle on unrelated partial updates and creates one-way handoff', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v14.partial',
      display_name: 'Synthetic Partial Nurse',
      role: 'exposed_professional',
    });
    const id = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-14',
      incident_time: '10:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Synthetic circumstances.',
      circumstances_certainty: 'known',
    }, 'v14-partial');
    await db.updateNurseIncident(id, nurse, { user_pep_note: 'User-owned note.' }, 'recorded');
    await db.transitionPersonalExposureRecord(id, nurse, 'under_follow_up');
    await db.updateNurseIncident(id, nurse, { circumstances: 'Updated circumstances.' });
    expect(await db.getNurseIncidentById(id, nurse)).toMatchObject({
      personal_lifecycle: 'under_follow_up',
      user_pep_note: 'User-owned note.',
    });
    await expect(db.createPillarAtoBExposureHandoff(id, nurse, false))
      .rejects.toThrow('explicit user confirmation');
    const handoff = await db.createPillarAtoBExposureHandoff(id, nurse, true);
    expect(handoff).toEqual({
      confirmedByUser: true,
      exposureType: 'percutaneous_exposure',
      exposureDate: { state: 'exact', value: '2026-12-14' },
      bodyFluidCategory: 'unknown',
    });
    await db.createPillarAtoBExposureHandoff(id, nurse, true);
    expect(await db.getPillarAtoBExposureHandoff(id, nurse)).toEqual(handoff);
    expect((await db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM pillar_a_b_handoff WHERE owner_user_id = ? AND incident_id = ?`,
      [nurse, id],
    )).rows[0]?.count).toBe(1);
  });

  test('maps exposure setting and blocks ordinary updates to closed records', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v14.closed-update',
      display_name: 'Synthetic Closed Nurse',
      role: 'exposed_professional',
    });
    const id = await db.createNurseIncident(nurse, {
      incident_date_precision: 'exact',
      incident_date: '2026-12-14',
      incident_time_precision: 'exact',
      incident_time: '10:30',
      exposure_type: 'percutaneous_exposure',
      nursing_activity: 'specimen_handling',
      exposure_setting: 'specimen_handling',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      circumstances: 'Synthetic test circumstances.',
      circumstances_certainty: 'unknown',
      body_fluid_category: 'blood',
    }, 'v14-exposure-setting');

    expect((await db.getNurseIncidentById(id, nurse))?.exposure_setting).toBe('specimen_handling');
    await db.updateNurseIncident(id, nurse, { user_pep_note: 'User-only note.' }, 'recorded');
    await db.transitionPersonalExposureRecord(id, nurse, 'closed');
    await expect(db.updateNurseIncident(id, nurse, {
      user_pep_note: 'Attempted post-close edit.',
    })).rejects.toThrow('Closed personal exposure records are archived');
  });

  test('preserves approximate exposure-date precision in handoff', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v14.approximate-handoff',
      display_name: 'Synthetic Approximate Handoff',
      role: 'exposed_professional',
    });
    const id = await db.createNurseIncident(nurse, {
      incident_date_precision: 'approximate',
      incident_date_start: '2026-12-10',
      incident_date_end: '2026-12-12',
      incident_time_precision: 'unknown',
      circumstances_certainty: 'unknown',
      exposure_type: 'mucocutaneous_exposure',
      body_fluid_category: 'unknown',
    }, 'v14-approximate-handoff');

    const handoff = await db.createPillarAtoBExposureHandoff(id, nurse, true);
    expect(handoff.exposureDate).toEqual({
      state: 'approximate',
      start: '2026-12-10',
      end: '2026-12-12',
    });
    expect(await db.getPillarAtoBExposureHandoff(id, nurse)).toEqual(handoff);
  });

  test('rejects invalid transitions and unconfirmed deletion, and closes without deleting', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v14.deletion',
      display_name: 'Synthetic Deletion User',
      role: 'exposed_professional',
    });
    const id = await db.createNurseIncident(nurse, {
      incident_date_precision: 'unknown',
      incident_time_precision: 'unknown',
      circumstances_certainty: 'unknown',
    }, 'v14-deletion');

    await expect(db.transitionPersonalExposureRecord(id, nurse, 'closed'))
      .rejects.toThrow('Invalid personal exposure');

    await expect(db.deletePersonalExposureRecord(id, nurse, false))
      .rejects.toThrow('explicit user confirmation');

    await db.transitionPersonalExposureRecord(id, nurse, 'recorded');
    await db.transitionPersonalExposureRecord(id, nurse, 'closed');
    expect(await db.getNurseIncidentById(id, nurse)).toMatchObject({
      personal_lifecycle: 'closed',
    });

    await db.deletePersonalExposureRecord(id, nurse, true);
    expect(await db.getNurseIncidentById(id, nurse)).toBeNull();
    await expect(db.deletePersonalExposureRecord(id, nurse, true)).resolves.toBeUndefined();
    expect(await db.getPillarAtoBExposureHandoff(id, nurse)).toBeNull();
  });

  test('deletes personal data while preserving and decoupling clinician care data', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v14.dep-nurse',
      display_name: 'Synthetic Dependent Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'v14.dep-clinician',
      display_name: 'Synthetic Dependent Clinician',
      role: 'oh_professional',
    });
    const id = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-14',
      incident_time: '10:00',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'v14-dependent');
    await db.updateNurseIncident(id, nurse, {
      incident_date: '2026-12-14',
      incident_time: '10:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances_certainty: 'known',
      circumstances: 'Synthetic dependent care-plan circumstances',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded');
    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-7-test', 'Dr Test', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-7-test',
      reviewerName: 'Dr Test',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });
    await db.createCarePlan(clinician, {
      incident_id: id,
      plan_version: 'PV-7-test',
      protocol_reviewer_name: 'Dr Test',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
      referent_type: 'occupational_health_physician',
      j15_indicated: 0,
      milestones: [
        { milestone_code: 'J0', target_date: '2026-12-14', status: 'planned' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: '2027-01-28', status: 'planned' },
        { milestone_code: 'M3', target_date: '2027-03-14', status: 'planned' },
      ],
    });

    await db.deletePersonalExposureRecord(id, nurse, true);
    expect(await db.getNurseIncidentById(id, nurse)).toBeNull();
    const plan = await db.get<{ incident_id: number | null }>(
      `SELECT incident_id FROM care_plans WHERE assigned_clinician_user_id = ?`,
      [clinician],
    );
    expect(plan?.incident_id).toBeNull();
  });
});
