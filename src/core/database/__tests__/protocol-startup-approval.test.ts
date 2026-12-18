import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase, MIGRATIONS } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import { DatabaseService } from '../DatabaseService';
import type { CarePlanDraft, NurseIncidentDraft } from '../types';

describe('Clinical protocol startup approval verification', () => {
  let adapter: NativeSQLiteAdapter;
  let db: AesGuardianDatabase;

  beforeEach(async () => {
    adapter = new NativeSQLiteAdapter();
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();
  });

  afterEach(async () => {
    await adapter.close();
  });

  test('accepts exact valid approval metadata', async () => {
    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-TEST-1', 'Dr Approved', 'Physician', '2026-12-01')`,
    );
    await expect(db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-TEST-1',
      reviewerName: 'Dr Approved',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    })).resolves.toEqual({ active: true, protocolVersion: 'PV-TEST-1' });
  });

  test('rejects missing record, version mismatch, invalid metadata and invalid date', async () => {
    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-TEST-1', 'Dr Approved', 'Physician', '2026-12-01')`,
    );

    await expect(db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-MISSING',
      reviewerName: 'Dr Approved',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    })).resolves.toEqual({ active: false, protocolVersion: null });
    await expect(db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-TEST-1',
      reviewerName: '',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    })).resolves.toEqual({ active: false, protocolVersion: null });
    await expect(db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-TEST-1',
      reviewerName: 'Dr Approved',
      reviewerRole: 'Physician',
      approvalDate: '2026-02-30',
    })).resolves.toEqual({ active: false, protocolVersion: null });
  });

  test('fails closed when approval table is unavailable', async () => {
    const isolatedAdapter = new NativeSQLiteAdapter();
    await isolatedAdapter.open();
    const isolatedDb = new AesGuardianDatabase(isolatedAdapter as unknown as DatabaseService);
    Reflect.set(isolatedDb, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version < 15));
    await isolatedDb.initialize();
    await expect(isolatedDb.verifyStartupProtocolApproval({
      protocolVersion: 'PV-TEST-1',
      reviewerName: 'Dr Approved',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    })).resolves.toEqual({ active: false, protocolVersion: null });
    await isolatedAdapter.close();
  });

  test('blocks care-plan activation on startup failure and alternate activation path', async () => {
    const nurse = await db.insertDemoUser({
      username: 'protocol-nurse',
      display_name: 'Protocol Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'protocol-clinician',
      display_name: 'Protocol Clinician',
      role: 'oh_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-01',
      incident_time: '09:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic protocol test',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'protocol-care-plan');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-12-01',
      incident_time: '09:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic protocol test',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded');

    await expect(db.createCarePlan(clinician, {
      incident_id: incidentId,
      plan_version: 'PV-PENDING',
      protocol_reviewer_name: 'Any Name',
      protocol_reviewer_role: 'Any Role',
      protocol_approval_date: '2026-12-01',
      referent_type: 'occupational_health_physician',
      milestones: [
        { milestone_code: 'J0', target_date: null, status: 'not_applicable' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
      ],
    })).rejects.toThrow('startup protocol approval');
  });

  test('historical care-plan reads and reminders are neutralized when approval is absent', async () => {
    const nurse = await db.insertDemoUser({
      username: 'historical-nurse',
      display_name: 'Historical Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'historical-clinician',
      display_name: 'Historical Clinician',
      role: 'oh_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-11-01',
      incident_time: '10:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Historical synthetic care',
      circumstances_certainty: 'known',
    }, 'historical-projection');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-11-01',
      incident_time: '10:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Historical synthetic care',
      circumstances_certainty: 'known',
    }, 'recorded');
    const planResult = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred, consultation_date,
        consultation_provenance, j0_serology_status, j0_completed_at, j0_provenance,
        j15_indicated, j15_condition_note, clinician_private_note,
        created_at, updated_at
      ) VALUES (?, ?, ?, 'PV-HISTORICAL', 'occupational_health_physician',
        'provided', 'yes', '2026-11-02', 'clinician',
        'completed', '2026-11-02', 'clinician',
        1, 'Historical J15 note', 'Historical clinician private note',
        '2026-11-01T10:00:00Z', '2026-11-01T10:00:00Z')`,
      [incidentId, nurse, clinician],
    );
    const planId = planResult.insertId!;
    await db.execute(
      `INSERT INTO follow_up_milestones (
        care_plan_id, milestone_code, target_date, status, completed_at,
        updated_by_role, updated_by_user_id, created_at, updated_at
      ) VALUES (?, 'M1_5', '2026-12-15', 'planned', NULL,
        'clinician', ?, '2026-11-01T10:00:00Z', '2026-11-01T10:00:00Z')`,
      [planId, clinician],
    );

    const nurseProjection = await db.getNurseCarePlanByIncident(incidentId, nurse);
    expect(nurseProjection?.plan_version).toBe('HISTORICAL_UNVERIFIED');
    expect(nurseProjection?.consultation_occurred).toBe('pending');
    expect(nurseProjection?.consultation_date).toBeNull();
    expect(nurseProjection?.j0_serology_status).toBe('pending');
    expect(nurseProjection?.j15_indicated).toBe(0);
    expect(nurseProjection?.milestones[0]).toMatchObject({
      target_date: null,
      status: 'not_applicable',
      completed_at: null,
    });

    const clinicianProjection = await db.getClinicianCarePlan(planId, clinician);
    expect(clinicianProjection?.plan_version).toBe('HISTORICAL_UNVERIFIED');
    expect(clinicianProjection?.clinician_private_note).toBeNull();
    expect(await db.refreshFollowUpReminders(nurse, '2026-12-15')).toEqual([]);
    expect(await db.getP24NurseReminderTargets(nurse)).toEqual([]);
    expect(await db.getP24ClinicianReminderTargets(clinician)).toEqual([]);
  });

  test('later approval does not retroactively authorize a matching historical care plan', async () => {
    const nurse = await db.insertDemoUser({
      username: 'same-version-historical-nurse',
      display_name: 'Same Version Historical Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'same-version-historical-clinician',
      display_name: 'Same Version Historical Clinician',
      role: 'oh_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-10-01',
      incident_time: '08:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'same-version-historical');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-10-01',
      incident_time: '08:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Historical same-version circumstances',
      circumstances_certainty: 'known',
    }, 'recorded');
    const planResult = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred,
        consultation_provenance, j0_serology_status, j0_completed_at, j0_provenance,
        j15_indicated, created_at, updated_at
      ) VALUES (?, ?, ?, 'PV-X',
        'designated_medical_referent', 'provided', 'yes',
        'clinician', 'completed', '2026-10-01', 'clinician',
        1, '2026-10-01T08:00:00Z', '2026-10-01T08:00:00Z')`,
      [incidentId, nurse, clinician],
    );
    const planId = planResult.insertId!;
    await db.execute(
      `INSERT INTO follow_up_milestones (
        care_plan_id, milestone_code, target_date, status, completed_at,
        created_at, updated_at
      ) VALUES (?, 'M3', '2027-01-01', 'planned', NULL,
        '2026-10-01T08:00:00Z', '2026-10-01T08:00:00Z')`,
      [planId],
    );

    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-X', 'Dr Later Approval', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-X',
      reviewerName: 'Dr Later Approval',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });

    const nurseProjection = await db.getNurseCarePlanByIncident(incidentId, nurse);
    expect(nurseProjection?.plan_version).toBe('HISTORICAL_UNVERIFIED');
    expect(nurseProjection?.referent_type).toBeNull();
    expect(nurseProjection?.consultation_occurred).toBe('pending');
    expect(nurseProjection?.milestones[0]).toMatchObject({
      target_date: null,
      status: 'not_applicable',
    });
    expect(await db.getP24NurseReminderTargets(nurse)).toEqual([]);
  });

  test('different-version and synthetic plans remain excluded', async () => {
    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-ACTIVE', 'Dr Active', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-ACTIVE',
      reviewerName: 'Dr Active',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });
    const nurse = await db.insertDemoUser({
      username: 'excluded-plans-nurse',
      display_name: 'Excluded Plans Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'excluded-plans-clinician',
      display_name: 'Excluded Plans Clinician',
      role: 'oh_professional',
    });
    const differentPlan = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred,
        consultation_provenance,
        j0_serology_status, j0_completed_at, j0_provenance, j15_indicated,
        approved_protocol_version, approval_reviewer_name, approval_reviewer_role,
        approval_date, creation_approval_authorized, created_at, updated_at
      ) VALUES (NULL, ?, ?, 'PV-DIFFERENT',
        'occupational_health_physician', 'provided', 'yes',
        'clinician',
        'completed', '2026-11-01', 'clinician', 1,
        'PV-DIFFERENT', 'Dr Different', 'Physician', '2026-11-01', 1,
        '2026-11-01T00:00:00Z', '2026-11-01T00:00:00Z')`,
      [nurse, clinician],
    );
    const syntheticPlan = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred,
        consultation_provenance,
        j0_serology_status, j0_completed_at, j0_provenance,
        j15_indicated, is_synthetic,
        approved_protocol_version, approval_reviewer_name, approval_reviewer_role,
        approval_date, creation_approval_authorized, created_at, updated_at
      ) VALUES (NULL, ?, ?, 'PV-ACTIVE',
        'occupational_health_physician', 'provided', 'yes',
        'clinician',
        'completed', '2026-12-01', 'clinician', 1, 1,
        'PV-ACTIVE', 'Dr Active', 'Physician', '2026-12-01', 1,
        '2026-12-01T00:00:00Z', '2026-12-01T00:00:00Z')`,
      [nurse, clinician],
    );
    expect((await db.getClinicianCarePlan(differentPlan.insertId!, clinician))?.plan_version)
      .toBe('HISTORICAL_UNVERIFIED');
    expect((await db.getClinicianCarePlan(syntheticPlan.insertId!, clinician))?.plan_version)
      .toBe('HISTORICAL_UNVERIFIED');
  });

  test('genuinely approved new care plan retains creation-time provenance', async () => {
    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-NEW', 'Dr Genuine', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-NEW',
      reviewerName: 'Dr Genuine',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });
    const nurse = await db.insertDemoUser({
      username: 'approved-new-nurse',
      display_name: 'Approved New Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'approved-new-clinician',
      display_name: 'Approved New Clinician',
      role: 'oh_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-10',
      incident_time: '09:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'approved-new-plan');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-12-10',
      incident_time: '09:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Genuinely approved new plan',
      circumstances_certainty: 'known',
    }, 'recorded');
    const draft: CarePlanDraft = {
      incident_id: incidentId,
      plan_version: 'PV-NEW',
      protocol_reviewer_name: 'Dr Genuine',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
      referent_type: 'occupational_health_physician',
      milestones: [
        { milestone_code: 'J0', target_date: null, status: 'not_applicable' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
      ],
    };
    await db.execute(
      `CREATE TRIGGER reject_test_milestone
       BEFORE INSERT ON follow_up_milestones
       BEGIN SELECT RAISE(ABORT, 'forced milestone failure'); END`,
    );
    await expect(db.createCarePlan(clinician, draft))
      .rejects.toThrow('forced milestone failure');
    await db.execute('DROP TRIGGER reject_test_milestone');
    await expect(db.get<{ count: number }>(
      'SELECT COUNT(*) AS count FROM care_plans WHERE incident_id = ?',
      [incidentId],
    )).resolves.toEqual({ count: 0 });

    const attempts = await Promise.allSettled([
      db.createCarePlan(clinician, draft),
      db.createCarePlan(clinician, draft),
    ]);
    const fulfilled = attempts.filter(
      (attempt): attempt is PromiseFulfilledResult<number> => attempt.status === 'fulfilled',
    );
    expect(fulfilled).toHaveLength(1);
    const planId = fulfilled[0].value;
    const provenance = await db.get<{
      creation_approval_authorized: number;
      approved_protocol_version: string;
      approval_reviewer_name: string;
      approval_reviewer_role: string;
      approval_date: string;
    }>(
      `SELECT creation_approval_authorized, approved_protocol_version,
              approval_reviewer_name, approval_reviewer_role, approval_date
       FROM care_plans WHERE id = ?`,
      [planId],
    );
    expect(provenance).toEqual({
      creation_approval_authorized: 1,
      approved_protocol_version: 'PV-NEW',
      approval_reviewer_name: 'Dr Genuine',
      approval_reviewer_role: 'Physician',
      approval_date: '2026-12-01',
    });
    await expect(db.createCarePlan(clinician, {
      incident_id: incidentId,
      plan_version: 'PV-NEW',
      protocol_reviewer_name: 'Dr Genuine',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
      referent_type: 'occupational_health_physician',
      milestones: [
        { milestone_code: 'J0', target_date: null, status: 'not_applicable' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
      ],
    })).rejects.toThrow('A care plan already exists for this incident.');
    await expect(db.get<{ count: number }>(
      'SELECT COUNT(*) AS count FROM care_plans WHERE incident_id = ?',
      [incidentId],
    )).resolves.toEqual({ count: 1 });
    await expect(db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM follow_up_milestones
       WHERE care_plan_id = ?`,
      [planId],
    )).resolves.toEqual({ count: 4 });
  });

  test('applies identical synthetic-incident authorization across production and file-backed adapters', async () => {
    const directory = mkdtempSync(join(tmpdir(), 'sanad-auth-parity-'));
    const fileAdapter = new NativeSQLiteAdapter(join(directory, 'auth-parity.db'));
    await fileAdapter.open();
    const fileDb = new AesGuardianDatabase(fileAdapter as unknown as DatabaseService);
    await fileDb.initialize();

    const service = DatabaseService.getInstance({
      name: 'sanad-auth-parity.db',
      enableWAL: false,
    });
    try {
      await service.open();
      const productionDb = new AesGuardianDatabase(service);
      await productionDb.initialize();
      const attemptCreation = async (targetDb: AesGuardianDatabase, prefix: string) => {
        const protocolVersion = `PV-${prefix}`;
        Reflect.set(targetDb, 'startupProtocolVerification', {
          active: true,
          protocolVersion,
          reviewerName: 'Dr Adapter Parity',
          reviewerRole: 'Physician',
          approvalDate: '2026-12-01',
        });
        const nurse = await targetDb.insertDemoUser({
          username: `${prefix}-nurse`,
          display_name: 'Adapter Parity Nurse',
          role: 'exposed_professional',
        });
        const clinician = await targetDb.insertDemoUser({
          username: `${prefix}-clinician`,
          display_name: 'Adapter Parity Clinician',
          role: 'oh_professional',
        });
        const incidentId = await targetDb.createNurseIncident(nurse, {
          incident_date: '2026-12-10',
          incident_time: '09:00',
          incident_date_precision: 'exact',
          incident_time_precision: 'exact',
          circumstances: 'Adapter parity synthetic incident',
          circumstances_certainty: 'known',
          exposure_type: 'percutaneous_exposure',
          anatomical_location: 'finger',
          device_or_mechanism: 'hollow_bore_needle',
          nursing_activity: 'patient_care',
        }, `${prefix}-incident`);
        await targetDb.updateNurseIncident(incidentId, nurse, {
          incident_date: '2026-12-10',
          incident_time: '09:00',
          incident_date_precision: 'exact',
          incident_time_precision: 'exact',
          circumstances: 'Adapter parity synthetic incident',
          circumstances_certainty: 'known',
          exposure_type: 'percutaneous_exposure',
          anatomical_location: 'finger',
          device_or_mechanism: 'hollow_bore_needle',
          nursing_activity: 'patient_care',
        }, 'recorded');
        await targetDb.execute(
          'UPDATE nurse_incidents SET is_synthetic = 1 WHERE id = ?',
          [incidentId],
        );
        const errorMessage = await targetDb.createCarePlan(clinician, {
          incident_id: incidentId,
          plan_version: protocolVersion,
          protocol_reviewer_name: 'Dr Adapter Parity',
          protocol_reviewer_role: 'Physician',
          protocol_approval_date: '2026-12-01',
          referent_type: 'occupational_health_physician',
          milestones: [
            { milestone_code: 'J0', target_date: null, status: 'not_applicable' },
            { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
            { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
            { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
          ],
        }).then(
          () => null,
          error => error instanceof Error ? error.message : String(error),
        );
        return {
          errorMessage,
          carePlanCount: (await targetDb.get<{ count: number }>(
            'SELECT COUNT(*) AS count FROM care_plans WHERE incident_id = ?',
            [incidentId],
          ))?.count,
          milestoneCount: (await targetDb.get<{ count: number }>(
            `SELECT COUNT(*) AS count FROM follow_up_milestones
             WHERE care_plan_id IN (SELECT id FROM care_plans WHERE incident_id = ?)`,
            [incidentId],
          ))?.count,
        };
      };

      const nativeResult = await attemptCreation(fileDb, 'native-parity');
      const productionResult = await attemptCreation(productionDb, 'production-parity');
      expect(nativeResult).toEqual({
        errorMessage: 'Synthetic incidents cannot receive clinician-derived care plans.',
        carePlanCount: 0,
        milestoneCount: 0,
      });
      expect(productionResult).toEqual(nativeResult);
    } finally {
      DatabaseService.resetForTesting();
      fileAdapter.close();
      rmSync(directory, { recursive: true, force: true });
    }
  });

  test('revalidates clinician role and the exact approval record inside the write transaction', async () => {
    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-TRANSACTIONAL', 'Dr Transactional', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-TRANSACTIONAL',
      reviewerName: 'Dr Transactional',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });
    const nurse = await db.insertDemoUser({
      username: 'transactional-auth-nurse',
      display_name: 'Transactional Auth Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'transactional-auth-clinician',
      display_name: 'Transactional Auth Clinician',
      role: 'oh_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-10',
      incident_time: '09:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Transactional authorization check',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'transactional-authorization');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-12-10',
      incident_time: '09:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Transactional authorization check',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'recorded');
    const draft: CarePlanDraft = {
      incident_id: incidentId,
      plan_version: 'PV-TRANSACTIONAL',
      protocol_reviewer_name: 'Dr Transactional',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
      referent_type: 'occupational_health_physician',
      milestones: [
        { milestone_code: 'J0', target_date: null, status: 'not_applicable' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
      ],
    };

    const transaction = adapter.transaction.bind(adapter);
    const roleChange = jest.spyOn(adapter, 'transaction').mockImplementation(
      async (callback, options) => {
        await adapter.execute(
          `UPDATE demo_users SET role = 'exposed_professional' WHERE id = ?`,
          [clinician],
        );
        return transaction(callback, options);
      },
    );
    await expect(db.createCarePlan(clinician, draft))
      .rejects.toThrow('authenticated clinician');
    roleChange.mockRestore();
    await adapter.execute(
      `UPDATE demo_users SET role = 'oh_professional' WHERE id = ?`,
      [clinician],
    );

    await adapter.execute(
      `DELETE FROM protocol_approval_records WHERE protocol_version = 'PV-TRANSACTIONAL'`,
    );
    await expect(db.createCarePlan(clinician, draft))
      .rejects.toThrow('exact protocol approval record');
    await expect(db.get<{ count: number }>(
      'SELECT COUNT(*) AS count FROM care_plans WHERE incident_id = ?',
      [incidentId],
    )).resolves.toEqual({ count: 0 });
    await expect(db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM follow_up_milestones
       WHERE care_plan_id IN (SELECT id FROM care_plans WHERE incident_id = ?)`,
      [incidentId],
    )).resolves.toEqual({ count: 0 });
  });

  test('a later failed verification clears stale startup activation state', async () => {
    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-STALE', 'Dr Approved', 'Physician', '2026-12-01')`,
    );
    await expect(db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-STALE',
      reviewerName: 'Dr Approved',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    })).resolves.toEqual({ active: true, protocolVersion: 'PV-STALE' });

    await expect(db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-STALE',
      reviewerName: 'Wrong Reviewer',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    })).resolves.toEqual({ active: false, protocolVersion: null });
    expect(db.getStartupProtocolVerification()).toEqual({ active: false, protocolVersion: null });
  });

  test('rejects synthetic incident creation and care-plan activation, isolating exports and provenance', async () => {
    await db.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-SYNTHETIC-GATE', 'Dr Synthetic Gate', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-SYNTHETIC-GATE',
      reviewerName: 'Dr Synthetic Gate',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });

    const nurse = await db.insertDemoUser({
      username: 'synthetic-gate-nurse',
      display_name: 'Synthetic Gate Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'synthetic-gate-clinician',
      display_name: 'Synthetic Gate Clinician',
      role: 'oh_professional',
    });
    await expect(db.createNurseIncident(nurse, {
      incident_date: '2026-12-10',
      incident_time: '09:00',
      is_synthetic: 1,
    } as NurseIncidentDraft, 'synthetic-gate-public-create'))
      .rejects.toThrow('cannot set ownership, synthetic status or lifecycle');
    await expect(db.get<{ count: number }>(
      `SELECT COUNT(*) AS count FROM nurse_incidents
       WHERE idempotency_key = 'synthetic-gate-public-create'`,
    )).resolves.toEqual({ count: 0 });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-12-10',
      incident_time: '09:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: 'Synthetic incident gate',
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    }, 'synthetic-gate-incident');
    await db.execute(
      `UPDATE nurse_incidents SET is_synthetic = 1, status = 'recorded' WHERE id = ?`,
      [incidentId],
    );

    await expect(db.createCarePlan(clinician, {
      incident_id: incidentId,
      plan_version: 'PV-SYNTHETIC-GATE',
      protocol_reviewer_name: 'Dr Synthetic Gate',
      protocol_reviewer_role: 'Physician',
      protocol_approval_date: '2026-12-01',
      referent_type: 'occupational_health_physician',
      milestones: [
        { milestone_code: 'J0', target_date: null, status: 'not_applicable' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
      ],
    })).rejects.toThrow('Synthetic incidents cannot receive');

    const syntheticAttachedPlan = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred,
        j0_serology_status, j15_indicated, is_synthetic,
        approved_protocol_version, approval_reviewer_name, approval_reviewer_role,
        approval_date, creation_approval_authorized, created_at, updated_at
      ) VALUES (?, ?, ?, 'PV-SYNTHETIC-GATE',
        'occupational_health_physician', 'provided', 'pending',
        'pending', 1, 0,
        'PV-SYNTHETIC-GATE', 'Dr Synthetic Gate', 'Physician', '2026-12-01',
        1, '2026-12-01T00:00:00Z', '2026-12-01T00:00:00Z')`,
      [incidentId, nurse, clinician],
    );
    const attachedProjection = await db.getClinicianCarePlan(
      syntheticAttachedPlan.insertId!,
      clinician,
    );
    expect(attachedProjection?.plan_version).toBe('HISTORICAL_UNVERIFIED');
    expect(await db.listUnassignedRecordedIncidentsForClinician(clinician))
      .not.toContainEqual(expect.objectContaining({ id: incidentId }));
    expect(await db.getNurseIncidentExportSnapshot(incidentId, nurse)).toBeNull();
    expect(await db.getClinicianIncidentExportSnapshot(incidentId, clinician)).toBeNull();
    expect(await db.getP24NurseReminderTargets(nurse)).toEqual([]);
    expect(await db.getP24ClinicianReminderTargets(clinician)).toEqual([]);

    const detachedPlan = await db.execute(
      `INSERT INTO care_plans (
        incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
        referent_type, orientation_status, consultation_occurred,
        j0_serology_status, j15_indicated, is_synthetic,
        approved_protocol_version, approval_reviewer_name, approval_reviewer_role,
        approval_date, creation_approval_authorized, created_at, updated_at
      ) VALUES (NULL, ?, ?, 'PV-SYNTHETIC-GATE',
        'occupational_health_physician', 'provided', 'pending',
        'pending', 1, 0,
        'PV-SYNTHETIC-GATE', 'Dr Synthetic Gate', 'Physician', '2026-12-01',
        1, '2026-12-01T00:00:00Z', '2026-12-01T00:00:00Z')`,
      [nurse, clinician],
    );
    const detachedProjection = await db.getClinicianCarePlan(
      detachedPlan.insertId!,
      clinician,
    );
    expect(detachedProjection?.plan_version).toBe('PV-SYNTHETIC-GATE');

    await db.initialize();
    await db.initialize();
    expect((await db.getClinicianCarePlan(syntheticAttachedPlan.insertId!, clinician))
      ?.plan_version).toBe('HISTORICAL_UNVERIFIED');
  });

});
