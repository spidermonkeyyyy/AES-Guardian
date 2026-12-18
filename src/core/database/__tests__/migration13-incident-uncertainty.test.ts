import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase, MIGRATIONS } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import type { DatabaseService } from '../DatabaseService';

describe('Migration 13 - nurse incident uncertainty', () => {
  let directory: string;
  let adapter: NativeSQLiteAdapter;
  let db: AesGuardianDatabase;

  beforeEach(async () => {
    directory = mkdtempSync(join(tmpdir(), 'sanad-v13-'));
    adapter = new NativeSQLiteAdapter(join(directory, 'uncertainty.db'));
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
  });

  afterEach(() => {
    adapter.close();
    rmSync(directory, { recursive: true, force: true });
  });

  test('upgrades v12 rows with legacy precision and unanswered certainty without loss', async () => {
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 12));
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v13.nurse',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-01',
      incident_time: '10:15',
      circumstances: 'Existing exact legacy narrative',
    }, 'v12-legacy-preserve');

    Reflect.set(db, 'MIGRATIONS', MIGRATIONS);
    await db.initialize();
    await db.initialize();

    expect((await db.getAppliedVersions()).map(row => row.version).at(-1)).toBe(17);
    expect(await db.getNurseIncidentById(incidentId, nurse)).toMatchObject({
      incident_date_precision: 'legacy',
      incident_time_precision: 'legacy',
      circumstances_certainty: 'unanswered',
    });
  });

  test('round-trips approximate and unknown ranges with no midpoint', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v13.ranges',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const approximateId = await db.createNurseIncident(nurse, {
      incident_date_precision: 'approximate',
      incident_date_start: '2026-12-01',
      incident_date_end: '2026-12-02',
      incident_time_precision: 'approximate',
      incident_time_start: '22:30',
      incident_time_end: '01:15',
      circumstances_certainty: 'partial',
      circumstances: null,
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'v13-approximate');
    await db.updateNurseIncident(approximateId, nurse, {
      incident_date_precision: 'approximate',
      incident_date_start: '2026-12-01',
      incident_date_end: '2026-12-02',
      incident_time_precision: 'approximate',
      incident_time_start: '22:30',
      incident_time_end: '01:15',
      circumstances_certainty: 'partial',
      circumstances: null,
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded');
    expect(await db.getNurseIncidentById(approximateId, nurse)).toMatchObject({
      incident_date_precision: 'approximate',
      incident_date_start: '2026-12-01',
      incident_date_end: '2026-12-02',
      incident_time_precision: 'approximate',
      incident_time_start: '22:30',
      incident_time_end: '01:15',
      circumstances_certainty: 'partial',
    });

    const unknownId = await db.createNurseIncident(nurse, {
      incident_date_precision: 'unknown',
      incident_time_precision: 'unknown',
      circumstances_certainty: 'unknown',
      circumstances: null,
    }, 'v13-unknown');
    await db.updateNurseIncident(unknownId, nurse, {
      incident_date_precision: 'unknown',
      incident_time_precision: 'unknown',
      circumstances_certainty: 'unknown',
      circumstances: null,
      exposure_type: 'mucocutaneous_exposure',
      anatomical_location: 'eye',
      device_or_mechanism: 'splash',
      nursing_activity: 'patient_care',
    }, 'recorded');
    expect(await db.getNurseIncidentById(unknownId, nurse)).toMatchObject({
      incident_date: null,
      incident_date_start: null,
      incident_date_end: null,
      incident_time: null,
      incident_time_start: null,
      incident_time_end: null,
      circumstances_certainty: 'unknown',
    });
  });

  test('rejects inverted ranges and source-patient references', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v13.invalid',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    await expect(db.createNurseIncident(nurse, {
      incident_date_precision: 'approximate',
      incident_date_start: '2026-12-03',
      incident_date_end: '2026-12-01',
    }, 'v13-inverted-date')).rejects.toThrow('date range is inverted');
    await expect(db.createNurseIncident(nurse, {
      incident_time_precision: 'approximate',
      incident_time_start: '13:00',
      incident_time_end: '09:00',
      incident_date_precision: 'exact',
    }, 'v13-inverted-time')).rejects.toThrow('time range is inverted');
    await expect(db.createNurseIncident(nurse, {
      source_context_ref: 'patient name',
    }, 'v13-source-ref')).rejects.toThrow('references are disabled');
  });

  test('seed and reset preserve exact and known v13 demo values', async () => {
    await db.initialize();
    await db.seedStandardScenario();
    const nurse = await db.query<{ id: number }>(
      `SELECT id FROM demo_users WHERE role = 'exposed_professional' LIMIT 1`,
    );
    const incident = await db.query<any>(
      `SELECT incident_date_precision, incident_time_precision, circumstances_certainty
       FROM nurse_incidents WHERE owner_user_id = ?`,
      [nurse.rows[0].id],
    );
    expect(incident.rows[0]).toMatchObject({
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances_certainty: 'known',
    });
  });

  test('rejects legacy precision on a newly recorded incident', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v13.legacy-record',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const id = await db.createNurseIncident(nurse, {
      incident_date_precision: 'legacy',
      incident_time_precision: 'legacy',
      circumstances_certainty: 'partial',
    }, 'v13-legacy-record');
    await expect(db.updateNurseIncident(id, nurse, {
      incident_date_precision: 'legacy',
      incident_time_precision: 'legacy',
      circumstances_certainty: 'partial',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded')).rejects.toThrow('Required nurse incident details are incomplete');
  });

  test('allows empty approximate bounds in draft and projects v13 precision for clinician unassigned queue', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v13.approx-draft',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'v13.clinician',
      display_name: 'Synthetic Clinician',
      role: 'oh_professional',
    });
    const id = await db.createNurseIncident(nurse, {
      incident_date_precision: 'approximate',
      incident_time_precision: 'approximate',
      circumstances_certainty: 'partial',
    }, 'v13-approx-draft');
    await expect(db.updateNurseIncident(id, nurse, {
      incident_date_precision: 'approximate',
      incident_date_start: '2026-12-01',
      incident_date_end: '2026-12-02',
      incident_time_precision: 'approximate',
      incident_time_start: '22:30',
      incident_time_end: '01:15',
      circumstances_certainty: 'partial',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded')).resolves.toBeUndefined();

    const unassigned = await db.listUnassignedRecordedIncidentsForClinician(clinician);
    const match = unassigned.find(item => item.id === id);
    expect(match).toMatchObject({
      incident_date_precision: 'approximate',
      incident_date_start: '2026-12-01',
      incident_date_end: '2026-12-02',
      incident_time_precision: 'approximate',
      incident_time_start: '22:30',
      incident_time_end: '01:15',
      circumstances_certainty: 'partial',
    });
  });
});
