import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase, MIGRATIONS } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import type { DatabaseService } from '../DatabaseService';

describe('Migration 17 genuine file-backed protocol provenance', () => {
  let directory: string;
  let databasePath: string;
  let adapter: NativeSQLiteAdapter | null;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'sanad-b08b-migration17-'));
    databasePath = join(directory, 'migration17.db');
    adapter = null;
  });

  afterEach(() => {
    adapter?.close();
    rmSync(directory, { recursive: true, force: true });
  });

  test('upgrades a real v16 database and defaults every historical care plan to unverifiable', async () => {
    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    let db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 16));
    await db.initialize();

    const nurse = await db.insertDemoUser({
      username: 'm17.nurse',
      display_name: 'Migration 17 Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'm17.clinician',
      display_name: 'Migration 17 Clinician',
      role: 'oh_professional',
    });
    const incidentIds: number[] = [];
    for (const [index, version] of ['PV-HIST-A', 'PV-HIST-B'].entries()) {
      const incidentId = await db.createNurseIncident(nurse, {
        incident_date: `2026-10-${String(index + 1).padStart(2, '0')}`,
        incident_time: '09:00',
        incident_date_precision: 'exact',
        incident_time_precision: 'exact',
        circumstances: `Historical care-plan case ${index + 1}`,
        circumstances_certainty: 'known',
        exposure_type: 'percutaneous_exposure',
        anatomical_location: 'finger',
        device_or_mechanism: 'hollow_bore_needle',
        nursing_activity: 'patient_care',
        body_fluid_category: 'blood',
        exposure_setting: 'patient_care',
      }, `m17-historical-${index}`);
      await db.updateNurseIncident(incidentId, nurse, {
        incident_date: `2026-10-${String(index + 1).padStart(2, '0')}`,
        incident_time: '09:00',
        incident_date_precision: 'exact',
        incident_time_precision: 'exact',
        circumstances: `Historical care-plan case ${index + 1}`,
        circumstances_certainty: 'known',
        exposure_type: 'percutaneous_exposure',
        anatomical_location: 'finger',
        device_or_mechanism: 'hollow_bore_needle',
        nursing_activity: 'patient_care',
      }, 'recorded');
      incidentIds.push(incidentId);
      await db.execute(
        `INSERT INTO care_plans (
          incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
          referent_type, orientation_status, consultation_occurred, consultation_date,
          consultation_provenance, j0_serology_status, j0_completed_at, j0_provenance,
          j15_indicated, j15_condition_note, clinician_private_note, is_synthetic,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, 'occupational_health_physician',
          'provided', 'yes', '2026-10-02', 'clinician',
          'completed', '2026-10-02', 'clinician',
          ?, 'Historical J15 note', 'Historical clinician private note', ?,
          '2026-10-02T09:00:00Z', '2026-10-02T09:00:00Z')`,
        [
          incidentId,
          nurse,
          clinician,
          version,
          index === 0 ? 1 : 0,
          index === 1 ? 1 : 0,
        ],
      );
      const planId = (await db.query<{ id: number }>(
        `SELECT id FROM care_plans WHERE incident_id = ?`,
        [incidentId],
      )).rows[0].id;
      await db.execute(
        `INSERT INTO follow_up_milestones (
          care_plan_id, milestone_code, target_date, status, completed_at,
          updated_by_role, updated_by_user_id, created_at, updated_at
        ) VALUES (?, 'M3', '2027-01-15', 'planned', NULL,
          'clinician', ?, '2026-10-02T09:00:00Z', '2026-10-02T09:00:00Z')`,
        [planId, clinician],
      );
      const milestoneId = (await db.query<{ id: number }>(
        `SELECT id FROM follow_up_milestones WHERE care_plan_id = ?`,
        [planId],
      )).rows[0].id;
      await db.execute(
        `INSERT INTO care_follow_up_reminders (
          owner_user_id, milestone_id, category, target_date, title_key,
          message_key, is_read, created_at, read_at, idempotency_key
        ) VALUES (?, ?, 'upcoming_soon', '2027-01-15',
          'care.reminder.title', 'care.reminder.upcoming_soon',
          ?, '2026-10-02T09:00:00Z', NULL, ?)`,
        [nurse, milestoneId, index, `m17-reminder-${index}`],
      );
    }
    adapter.close();
    adapter = null;

    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();

    expect((await db.getAppliedVersions()).map(row => row.version)).toEqual(
      MIGRATIONS.map(migration => migration.version),
    );
    expect((await db.getAppliedVersions()).at(-1)?.version).toBe(17);

    const plansResult = await db.query<{
      id: number;
      plan_version: string;
      creation_approval_authorized: number;
      approved_protocol_version: string | null;
      approval_reviewer_name: string | null;
      approval_reviewer_role: string | null;
      approval_date: string | null;
      clinician_private_note: string | null;
      referent_type: string;
    }>(
      `SELECT id, plan_version, creation_approval_authorized,
              approved_protocol_version, approval_reviewer_name,
              approval_reviewer_role, approval_date,
              clinician_private_note, referent_type
       FROM care_plans ORDER BY id`,
    );
    const plans = plansResult.rows;
    expect(plans).toHaveLength(2);
    for (const plan of plans) {
      expect(plan.creation_approval_authorized).toBe(0);
      expect(plan.approved_protocol_version).toBeNull();
      expect(plan.approval_reviewer_name).toBeNull();
      expect(plan.approval_reviewer_role).toBeNull();
      expect(plan.approval_date).toBeNull();
      expect(['PV-HIST-A', 'PV-HIST-B']).toContain(plan.plan_version);
      expect(plan.clinician_private_note).toBe('Historical clinician private note');
      expect(plan.referent_type).toBe('occupational_health_physician');
    }

    expect((await db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM follow_up_milestones`,
    )).rows[0].count).toBe(2);
    expect((await db.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM care_follow_up_reminders`,
    )).rows[0].count).toBe(2);
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);
    const indexes = await db.query<{ name: string }>(
      `SELECT name FROM sqlite_master WHERE type='index'
       AND name='idx_care_plans_protocol_provenance'`,
    );
    expect(indexes.rows).toHaveLength(1);

    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-HIST-A', 'Dr Synthetic Later', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-HIST-A',
      reviewerName: 'Dr Synthetic Later',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });

    const historicalPlan = plans.find(plan => plan.plan_version === 'PV-HIST-A')!;
    const historicalProjection = await db.getNurseCarePlanByIncident(
      incidentIds[0],
      nurse,
    );
    expect(historicalProjection?.plan_version).toBe('HISTORICAL_UNVERIFIED');
    expect(historicalProjection?.referent_type).toBeNull();
    expect(historicalProjection?.consultation_occurred).toBe('pending');
    expect(historicalProjection?.milestones[0]).toMatchObject({
      target_date: null,
      status: 'not_applicable',
    });
    expect(await db.getP24NurseReminderTargets(nurse)).toEqual([]);

    const stillStored = await db.get<{
      creation_approval_authorized: number;
      approved_protocol_version: string | null;
    }>(
      `SELECT creation_approval_authorized, approved_protocol_version
       FROM care_plans WHERE id = ?`,
      [historicalPlan.id],
    );
    expect(stillStored).toEqual({
      creation_approval_authorized: 0,
      approved_protocol_version: null,
    });

    const newIncidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-15',
      incident_time: '12:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic approved new plan',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'm17-approved-new');
    await db.updateNurseIncident(newIncidentId, nurse, {
      incident_date: '2026-12-15',
      incident_time: '12:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic approved new plan',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded');
    const newPlanId = await db.createCarePlan(clinician, {
      incident_id: newIncidentId,
      plan_version: 'PV-HIST-A',
      protocol_reviewer_name: 'Dr Synthetic Later',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
      referent_type: 'occupational_health_physician',
      milestones: [
        { milestone_code: 'J0', target_date: null, status: 'not_applicable' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
      ],
    });
    const newProvenance = await db.get<{
      creation_approval_authorized: number;
      approved_protocol_version: string;
      approval_reviewer_name: string;
      approval_reviewer_role: string;
      approval_date: string;
    }>(
      `SELECT creation_approval_authorized, approved_protocol_version,
              approval_reviewer_name, approval_reviewer_role, approval_date
       FROM care_plans WHERE id = ?`,
      [newPlanId],
    );
    expect(newProvenance).toEqual({
      creation_approval_authorized: 1,
      approved_protocol_version: 'PV-HIST-A',
      approval_reviewer_name: 'Dr Synthetic Later',
      approval_reviewer_role: 'Physician',
      approval_date: '2026-12-01',
    });

    await db.initialize();
    await db.initialize();
    const repeatedHistorical = await db.get<{
      creation_approval_authorized: number;
    }>(
      `SELECT creation_approval_authorized FROM care_plans WHERE id = ?`,
      [historicalPlan.id],
    );
    const repeatedNew = await db.get<{
      approval_reviewer_name: string;
      approval_reviewer_role: string;
      approval_date: string;
    }>(
      `SELECT approval_reviewer_name, approval_reviewer_role, approval_date
       FROM care_plans WHERE id = ?`,
      [newPlanId],
    );
    expect(repeatedHistorical?.creation_approval_authorized).toBe(0);
    expect(repeatedNew).toEqual({
      approval_reviewer_name: 'Dr Synthetic Later',
      approval_reviewer_role: 'Physician',
      approval_date: '2026-12-01',
    });
  });

  test('rejects invalid approval variants and stores exact provenance for valid approval', async () => {
    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    const db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 16));
    await db.initialize();
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS);
    await db.initialize();

    const nurse = await db.insertDemoUser({
      username: 'm17-create-nurse',
      display_name: 'Migration 17 Create Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'm17-create-clinician',
      display_name: 'Migration 17 Create Clinician',
      role: 'oh_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-15',
      incident_time: '12:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic creation provenance test',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'm17-create');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-12-15',
      incident_time: '12:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic creation provenance test',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded');

    const baseDraft = {
      incident_id: incidentId,
      referent_type: 'occupational_health_physician' as const,
      milestones: [
        { milestone_code: 'J0' as const, target_date: null, status: 'not_applicable' as const },
        { milestone_code: 'J15' as const, target_date: null, status: 'not_applicable' as const },
        { milestone_code: 'M1_5' as const, target_date: null, status: 'not_applicable' as const },
        { milestone_code: 'M3' as const, target_date: null, status: 'not_applicable' as const },
      ],
    };

    await expect(db.createCarePlan(clinician, {
      ...baseDraft,
      plan_version: 'PV-NONE',
      protocol_reviewer_name: 'Dr Synthetic',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
    })).rejects.toThrow('startup protocol approval');

    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-VALID', 'Dr Valid', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-VALID',
      reviewerName: 'Dr Valid',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });

    await expect(db.createCarePlan(clinician, {
      ...baseDraft,
      plan_version: 'PV-MISMATCH',
      protocol_reviewer_name: 'Dr Valid',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
    })).rejects.toThrow('startup protocol approval');
    await expect(db.createCarePlan(clinician, {
      ...baseDraft,
      plan_version: 'PV-VALID',
      protocol_reviewer_name: 'Dr Wrong',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
    })).rejects.toThrow('startup protocol approval');
    await expect(db.createCarePlan(clinician, {
      ...baseDraft,
      plan_version: 'PV-VALID',
      protocol_reviewer_name: 'Dr Valid',
      protocol_reviewer_role: 'Nurse',
      protocol_approval_date: '2026-12-01',
    })).rejects.toThrow('startup protocol approval');
    await expect(db.createCarePlan(clinician, {
      ...baseDraft,
      plan_version: 'PV-VALID',
      protocol_reviewer_name: 'Dr Valid',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-02-30',
    })).rejects.toThrow('approved protocol version');

    const planId = await db.createCarePlan(clinician, {
      ...baseDraft,
      plan_version: 'PV-VALID',
      protocol_reviewer_name: 'Dr Valid',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
    });
    const provenance = await db.get<{
      approved_protocol_version: string;
      approval_reviewer_name: string;
      approval_reviewer_role: string;
      approval_date: string;
      creation_approval_authorized: number;
    }>(
      `SELECT approved_protocol_version, approval_reviewer_name,
              approval_reviewer_role, approval_date, creation_approval_authorized
       FROM care_plans WHERE id = ?`,
      [planId],
    );
    expect(provenance).toEqual({
      approved_protocol_version: 'PV-VALID',
      approval_reviewer_name: 'Dr Valid',
      approval_reviewer_role: 'Physician',
      approval_date: '2026-12-01',
      creation_approval_authorized: 1,
    });
  });

  test('rolls back migration 17 atomically and leaves a v16 database unchanged', async () => {
    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    let db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= 16));
    await db.initialize();
    adapter.close();
    adapter = null;

    adapter = new NativeSQLiteAdapter(databasePath);
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    const migrations = MIGRATIONS.map(migration =>
      migration.version === 17
        ? { ...migration, up: [...migration.up, `INVALID SQL STATEMENT FOR MIGRATION17 ROLLBACK TEST`] }
        : migration,
    );
    Reflect.set(db, 'MIGRATIONS', migrations);

    await expect(db.initialize()).rejects.toThrow();
    expect((await db.getAppliedVersions()).map(row => row.version).at(-1)).toBe(16);
    expect((await db.query<{ name: string }>(
      `SELECT name FROM pragma_table_info('care_plans') WHERE name='approved_protocol_version'`,
    )).rows).toHaveLength(0);
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);
  });
});
