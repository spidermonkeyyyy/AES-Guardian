import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase, MIGRATIONS } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import type { DatabaseService } from '../DatabaseService';

describe('Migration 11 - owner-scoped nurse incident capture', () => {
  let directory: string;
  let path: string;
  let adapter: NativeSQLiteAdapter;
  let db: AesGuardianDatabase;

  beforeEach(async () => {
    directory = mkdtempSync(join(tmpdir(), 'sanad-v11-'));
    path = join(directory, 'nurse-incidents.db');
    adapter = new NativeSQLiteAdapter(path);
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
  });

  afterEach(() => {
    adapter.close();
    rmSync(directory, { recursive: true, force: true });
  });

  test('upgrades a file-backed v10 database without changing historical rows', async () => {
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 10));
    await db.initialize();
    const user = await db.run(
      `INSERT INTO demo_users (username, display_name, role)
       VALUES ('v11.nurse', 'Synthetic Nurse', 'exposed_professional')`,
    );
    const declaration = await db.run(
      `INSERT INTO aes_declarations (reference_number, declared_by_user_id, incident_date, incident_type, circumstances)
       VALUES ('AES-V10-PRESERVE', ?, '2026-03-01', 'other', 'Synthetic pre-v11 row')`,
      [user.insertId],
    );
    const preUpgradeRows = await db.query(`SELECT * FROM aes_declarations`);
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS);
    await db.initialize();
    await db.initialize();

    expect((await db.getAppliedVersions()).map(row => row.version)).toEqual(
      Array.from({ length: 17 }, (_, index) => index + 1),
    );
    expect(await db.query(`SELECT * FROM aes_declarations`)).toEqual(preUpgradeRows);
    expect((await db.get(`SELECT id FROM aes_declarations WHERE id = ?`, [declaration.insertId])).id)
      .toBe(declaration.insertId);
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);
    expect(await db.get(`SELECT COUNT(*) AS count FROM nurse_incidents`)).toMatchObject({ count: 0 });
  });

  test('is idempotent and isolates create, list, get and update operations to the nurse owner', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v11.owner',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const otherNurse = await db.insertDemoUser({
      username: 'v11.other',
      display_name: 'Other Synthetic Nurse',
      role: 'exposed_professional',
    });
    const quality = await db.insertDemoUser({
      username: 'v11.quality',
      display_name: 'Synthetic Quality',
      role: 'quality_staff',
    });
    const draft = {
      incident_date: '2026-03-01',
      incident_time: '09:42',
      timezone_id: 'Africa/Tunis',
      timezone_offset_minutes: 60,
      exposure_type: 'percutaneous_exposure' as const,
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Synthetic demonstration detail',
      source_context_status: 'unknown',
      first_aid_steps_json: JSON.stringify([
        { step: 'wash', status: 'completed', recordedAt: '2026-03-01T08:42:00.000Z' },
      ]),
    };
    const id = await db.createNurseIncident(nurse, draft, 'stable-operation');
    expect(await db.createNurseIncident(nurse, draft, 'stable-operation')).toBe(id);
    expect(await db.listNurseIncidents(nurse)).toHaveLength(1);
    expect(await db.listNurseIncidents(otherNurse)).toHaveLength(0);
    expect(await db.getNurseIncidentById(id, nurse)).toMatchObject({
      owner_user_id: nurse,
      incident_date: '2026-03-01',
      incident_time: '09:42',
      timezone_id: 'Africa/Tunis',
      status: 'draft',
    });
    expect(await db.getNurseIncidentById(id, otherNurse)).toBeNull();
    await expect(db.listNurseIncidents(quality)).rejects.toThrow('Unauthorized');
    await expect(db.getNurseIncidentById(id, quality)).rejects.toThrow('Unauthorized');
    await expect(db.updateNurseIncident(id, quality, draft, 'recorded')).rejects.toThrow('Unauthorized');

    await db.updateNurseIncident(id, nurse, draft, 'recorded');
    expect(await db.getNurseIncidentById(id, nurse)).toMatchObject({ status: 'recorded' });
    await expect(db.updateNurseIncident(id, nurse, draft, 'draft'))
      .rejects.toThrow('cannot return to draft');
    await expect(db.createNurseIncident(nurse, { incident_time: '25:88' }, 'invalid-time'))
      .rejects.toThrow('HH:MM');
    await expect(db.createNurseIncident(nurse, { exposure_type: 'sexual_assault' as never }, 'invalid-type'))
      .rejects.toThrow('Unsupported nurse exposure type');
    await expect(db.createNurseIncident(nurse, { source_context_ref: 'patient name' }, 'unsafe-source'))
      .rejects.toThrow('references are disabled');
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);
  });
});
