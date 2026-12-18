import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase, MIGRATIONS } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import type { DatabaseService } from '../DatabaseService';

describe('Migration 15 genuine file-backed relationship rebuild', () => {
  let directory: string;
  let databasePath: string;
  let adapter: NativeSQLiteAdapter | null;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'sanad-b08b-migration15-'));
    databasePath = join(directory, 'migration15.db');
    adapter = null;
  });

  afterEach(() => {
    adapter?.close();
    rmSync(directory, { recursive: true, force: true });
  });

  test('upgrades a real v14 database and safely decouples deletion', async () => {
    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    let db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 14));
    await db.initialize();

    const nurse = await db.insertDemoUser({
      username: 'b08b.file-nurse',
      display_name: 'Synthetic File Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'b08b.file-clinician',
      display_name: 'Synthetic File Clinician',
      role: 'oh_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-10',
      incident_time: '10:30',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic file-backed exposure',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      body_fluid_category: 'blood',
      exposure_setting: 'patient_care',
    }, 'b08b:file:v14');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-12-10',
      incident_time: '10:30',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic file-backed exposure',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded');

    const plan = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred,
        j0_serology_status, j15_indicated, clinician_private_note,
        created_at, updated_at
      ) VALUES (?, ?, ?, 'PV-14-legacy', 'occupational_health_physician',
        'provided', 'pending', 'pending', 0, 'Clinician-only historical note',
        '2026-12-10T10:30:00.000Z', '2026-12-10T10:30:00.000Z')`,
      [incidentId, nurse, clinician],
    );
    const planId = plan.insertId!;
    await db.execute(
      `INSERT INTO follow_up_milestones (
        care_plan_id, milestone_code, target_date, status, completed_at,
        updated_by_role, updated_by_user_id, created_at, updated_at
      ) VALUES
        (?, 'J0', '2026-12-10', 'planned', NULL, NULL, NULL, '2026-12-10T10:30:00.000Z', '2026-12-10T10:30:00.000Z'),
        (?, 'J15', NULL, 'not_applicable', NULL, NULL, NULL, '2026-12-10T10:30:00.000Z', '2026-12-10T10:30:00.000Z'),
        (?, 'M1_5', '2027-01-24', 'planned', NULL, NULL, NULL, '2026-12-10T10:30:00.000Z', '2026-12-10T10:30:00.000Z'),
        (?, 'M3', '2027-03-10', 'planned', NULL, NULL, NULL, '2026-12-10T10:30:00.000Z', '2026-12-10T10:30:00.000Z')`,
      [planId, planId, planId, planId],
    );
    const milestone = await db.query<{ id: number }>(
      `SELECT id FROM follow_up_milestones WHERE care_plan_id = ? AND milestone_code = 'M1_5'`,
      [planId],
    );
    await db.execute(
      `INSERT INTO care_follow_up_reminders (
        owner_user_id, milestone_id, category, target_date, title_key,
        message_key, is_read, created_at, read_at, idempotency_key
      ) VALUES (?, ?, 'due_today', '2027-01-24', 'care.reminder.title',
        'care.reminder.due_today', 0, '2026-12-10T10:30:00.000Z', NULL, 'b08b-read'),
        (?, ?, 'upcoming_soon', '2027-01-24', 'care.reminder.title',
        'care.reminder.upcoming_soon', 1, '2026-12-10T10:30:00.000Z',
        '2026-12-11T10:30:00.000Z', 'b08b-unread')`,
      [nurse, milestone.rows[0].id, nurse, milestone.rows[0].id],
    );
    adapter.close();
    adapter = null;

    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();

    expect((await db.getAppliedVersions()).map(row => row.version)).toEqual(
      MIGRATIONS.map(migration => migration.version),
    );
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);
    expect((await db.getNurseIncidentById(incidentId, nurse))).not.toBeNull();
    expect(await db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM care_plans WHERE id = ?`,
      [planId],
    )).toEqual({ rows: [{ count: 1 }] });
    expect(await db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM follow_up_milestones WHERE care_plan_id = ?`,
      [planId],
    )).toEqual({ rows: [{ count: 4 }] });
    expect(await db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM care_follow_up_reminders WHERE owner_user_id = ?`,
      [nurse],
    )).toEqual({ rows: [{ count: 2 }] });

    const unrelatedPlan = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred,
        j0_serology_status, j15_indicated, created_at, updated_at
      ) VALUES (NULL, ?, ?, 'PV-UNRELATED',
        'occupational_health_physician', 'pending', 'pending',
        'pending', 0, '2026-12-10T10:30:00Z', '2026-12-10T10:30:00Z')`,
      [nurse, clinician],
    );
    await db.execute(
      `INSERT INTO follow_up_milestones (
        care_plan_id, milestone_code, target_date, status, completed_at,
        created_at, updated_at
      ) VALUES (?, 'M3', NULL, 'not_applicable', NULL,
        '2026-12-10T10:30:00Z', '2026-12-10T10:30:00Z')`,
      [unrelatedPlan.insertId!],
    );

    await db.createPillarAtoBExposureHandoff(incidentId, nurse, true);
    expect(await db.getPillarAtoBExposureHandoff(incidentId, nurse)).not.toBeNull();

    await db.deletePersonalExposureRecord(incidentId, nurse, true);
    expect(await db.getNurseIncidentById(incidentId, nurse)).toBeNull();
    expect(await db.get<{ incident_id: number | null }>(
      `SELECT incident_id FROM care_plans WHERE id = ?`,
      [planId],
    )).toEqual({ incident_id: null });
    expect(await db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM care_follow_up_reminders WHERE owner_user_id = ?`,
      [nurse],
    )).toEqual({ count: 0 });
    expect(await db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM follow_up_milestones WHERE care_plan_id = ?`,
      [planId],
    )).toEqual({ count: 4 });
    expect(await db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM care_plans WHERE id = ?`,
      [unrelatedPlan.insertId!],
    )).toEqual({ count: 1 });
    expect(await db.getPillarAtoBExposureHandoff(incidentId, nurse)).toBeNull();
    expect(await db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM pillar_a_b_handoff
       WHERE owner_user_id = ? AND incident_id = ?`,
      [nurse, incidentId],
    )).toEqual({ count: 0 });
    expect(await db.all(
      `SELECT exposure_type, anatomical_location, device_or_mechanism,
              user_pep_note, body_fluid_category
       FROM nurse_incidents WHERE id = ?`,
      [incidentId],
    )).toEqual([]);
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);

    await expect(db.deletePersonalExposureRecord(incidentId, nurse, true)).resolves.toBeUndefined();
  });

  test('rolls back migration 15 atomically when its rebuild fails', async () => {
    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    let db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 14));
    await db.initialize();

    const migrations = MIGRATIONS.map(migration =>
      migration.version === 15
        ? { ...migration, up: [...migration.up, `INVALID SQL STATEMENT FOR B08-B ROLLBACK TEST`] }
        : migration,
    );
    Reflect.set(db, 'MIGRATIONS', migrations);

    await expect(db.initialize()).rejects.toThrow();

    expect((await db.query<{ name: string }>(
      `SELECT name FROM sqlite_master WHERE type='table' AND name='care_plans_legacy_v15'`,
    )).rows).toHaveLength(0);
    expect((await db.getAppliedVersions()).map(row => row.version)).not.toContain(15);
  });

  test('rolls back migration 16 atomically when handoff table creation fails', async () => {
    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    let db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 15));
    await db.initialize();

    const migrations = MIGRATIONS.map(migration =>
      migration.version === 16
        ? { ...migration, up: [...migration.up, `INVALID SQL STATEMENT FOR B08-B MIGRATION16 ROLLBACK TEST`] }
        : migration,
    );
    Reflect.set(db, 'MIGRATIONS', migrations);

    await expect(db.initialize()).rejects.toThrow();

    expect((await db.query<{ name: string }>(
      `SELECT name FROM sqlite_master WHERE type='table' AND name='pillar_a_b_handoff'`,
    )).rows).toHaveLength(0);
    expect((await db.getAppliedVersions()).map(row => row.version)).not.toContain(16);
  });

  test('repeated close reopen and initialize preserve rows indexes and foreign keys', async () => {
    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    let db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();
    await db.initialize();

    const plan = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred,
        j0_serology_status, j15_indicated, created_at, updated_at
      ) VALUES (NULL, 1, 2, 'PV-HISTORICAL',
        'occupational_health_physician', 'pending', 'pending',
        'pending', 0, '2026-12-01T00:00:00Z', '2026-12-01T00:00:00Z')`,
    );
    await db.execute(
      `INSERT INTO follow_up_milestones (
        care_plan_id, milestone_code, target_date, status, completed_at,
        created_at, updated_at
      ) VALUES (?, 'M3', NULL, 'not_applicable', NULL,
        '2026-12-01T00:00:00Z', '2026-12-01T00:00:00Z')`,
      [plan.insertId!],
    );

    const planCountBefore = await db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM care_plans`,
    );
    const milestoneCountBefore = await db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM follow_up_milestones`,
    );
    const indexesBefore = await db.query<{ name: string }>(
      `SELECT name FROM sqlite_master WHERE type='index'
       AND name IN (
         'idx_care_plans_owner_updated',
         'idx_care_plans_clinician_updated',
         'idx_follow_up_milestones_plan_status_date',
         'idx_care_reminders_owner_unread',
         'idx_pillar_a_b_handoff_owner'
       )`,
    );
    adapter.close();
    adapter = null;

    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();
    await db.initialize();

    expect((await db.getAppliedVersions()).map(row => row.version))
      .toEqual(MIGRATIONS.map(migration => migration.version));
    expect(await db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM care_plans`,
    )).toEqual(planCountBefore);
    expect(await db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM follow_up_milestones`,
    )).toEqual(milestoneCountBefore);
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);

    const indexesAfter = await db.query<{ name: string }>(
      `SELECT name FROM sqlite_master WHERE type='index'
       AND name IN (
         'idx_care_plans_owner_updated',
         'idx_care_plans_clinician_updated',
         'idx_follow_up_milestones_plan_status_date',
         'idx_care_reminders_owner_unread',
         'idx_pillar_a_b_handoff_owner'
       )`,
    );
    expect(indexesAfter.rows.map(row => row.name).sort())
      .toEqual(indexesBefore.rows.map(row => row.name).sort());
  });
});
