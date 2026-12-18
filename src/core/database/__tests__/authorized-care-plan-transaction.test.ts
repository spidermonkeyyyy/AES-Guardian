import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import type { DatabaseService } from '../DatabaseService';
import type {
  CarePlanDraft,
  NurseIncidentDraft,
  TransactionExecutor,
} from '../types';

describe('file-backed authorized care-plan transaction boundaries', () => {
  let directory: string;
  let adapter: NativeSQLiteAdapter;
  let db: AesGuardianDatabase;

  beforeEach(async () => {
    directory = mkdtempSync(join(tmpdir(), 'sanad-care-plan-transaction-'));
    adapter = new NativeSQLiteAdapter(join(directory, 'authorization.db'));
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();
    await adapter.execute(
      `INSERT INTO protocol_approval_records
       (protocol_version, reviewer_name, reviewer_role, approval_date)
       VALUES ('PV-TX-TEST', 'Dr Transaction', 'Physician', '2026-12-01')`,
    );
    await db.verifyStartupProtocolApproval({
      protocolVersion: 'PV-TX-TEST',
      reviewerName: 'Dr Transaction',
      reviewerRole: 'Physician',
      approvalDate: '2026-12-01',
    });
  });

  afterEach(async () => {
    await adapter.close();
    rmSync(directory, { recursive: true, force: true });
  });

  async function createScenario(prefix: string): Promise<{
    clinicianId: number;
    incidentId: number;
    draft: CarePlanDraft;
  }> {
    const ownerId = await db.insertDemoUser({
      username: `${prefix}-owner`,
      display_name: `${prefix} owner`,
      role: 'exposed_professional',
    });
    const clinicianId = await db.insertDemoUser({
      username: `${prefix}-clinician`,
      display_name: `${prefix} clinician`,
      role: 'oh_professional',
    });
    const incidentDraft: NurseIncidentDraft = {
      incident_date: '2026-12-10',
      incident_time: '09:00',
      incident_date_precision: 'exact',
      incident_time_precision: 'exact',
      circumstances: `${prefix} file-backed transaction`,
      circumstances_certainty: 'known',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
    };
    const incidentId = await db.createNurseIncident(ownerId, incidentDraft, `${prefix}-incident`);
    await db.updateNurseIncident(incidentId, ownerId, incidentDraft, 'recorded');
    return {
      clinicianId,
      incidentId,
      draft: {
        incident_id: incidentId,
        plan_version: 'PV-TX-TEST',
        protocol_reviewer_name: 'Dr Transaction',
        protocol_reviewer_role: 'Physician',
        protocol_approval_date: '2026-12-01',
        referent_type: 'occupational_health_physician',
        milestones: [
          { milestone_code: 'J0', target_date: null, status: 'not_applicable' },
          { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
          { milestone_code: 'M1_5', target_date: null, status: 'not_applicable' },
          { milestone_code: 'M3', target_date: null, status: 'not_applicable' },
        ],
      },
    };
  }

  async function carePlanCount(incidentId: number): Promise<number> {
    const result = await adapter.query<{ count: number }>(
      'SELECT COUNT(*) AS count FROM care_plans WHERE incident_id = ?',
      [incidentId],
    );
    return result.rows[0]?.count ?? 0;
  }

  it('does not expose a nested transaction operation and expires transaction state after completion', async () => {
    let captured: TransactionExecutor | undefined;
    await adapter.transaction(async tx => {
      captured = tx;
      const nested = Reflect.get(tx, 'transaction');
      expect(nested).toBeUndefined();
      expect(() => Reflect.apply(nested, tx, [])).toThrow(TypeError);
      await tx.execute(
        'CREATE TABLE IF NOT EXISTS transaction_scope_probe (value INTEGER NOT NULL)',
      );
      await tx.execute('INSERT INTO transaction_scope_probe (value) VALUES (1)');
    });

    expect(captured?.isCompleted()).toBe(true);
    await expect(captured?.execute('INSERT INTO transaction_scope_probe (value) VALUES (2)'))
      .rejects.toThrow('completed or rolled back transaction');
    await expect(captured?.query('SELECT value FROM transaction_scope_probe'))
      .rejects.toThrow('completed or rolled back transaction');

    await adapter.transaction(async tx => {
      await tx.execute('INSERT INTO transaction_scope_probe (value) VALUES (3)');
    });
    const rows = await adapter.query<{ value: number }>(
      'SELECT value FROM transaction_scope_probe ORDER BY value',
    );
    expect(rows.rows.map(row => row.value)).toEqual([1, 3]);
  });

  it('serializes competing creations for one incident and commits concurrent different incidents', async () => {
    const sameTarget = await createScenario('same-target');
    const sameTargetAttempts = await Promise.allSettled([
      db.createCarePlan(sameTarget.clinicianId, sameTarget.draft),
      db.createCarePlan(sameTarget.clinicianId, sameTarget.draft),
    ]);
    expect(sameTargetAttempts.filter(result => result.status === 'fulfilled')).toHaveLength(1);
    expect(await carePlanCount(sameTarget.incidentId)).toBe(1);

    const first = await createScenario('different-target-a');
    const second = await createScenario('different-target-b');
    const differentTargetAttempts = await Promise.allSettled([
      db.createCarePlan(first.clinicianId, first.draft),
      db.createCarePlan(second.clinicianId, second.draft),
    ]);
    expect(differentTargetAttempts.every(result => result.status === 'fulfilled')).toBe(true);
    expect(await carePlanCount(first.incidentId)).toBe(1);
    expect(await carePlanCount(second.incidentId)).toBe(1);
  });

  it('rolls back a plan after milestone failure and leaves later ordinary transactions usable', async () => {
    const scenario = await createScenario('milestone-rollback');
    await adapter.execute(
      `CREATE TRIGGER reject_transaction_milestone
       BEFORE INSERT ON follow_up_milestones
       BEGIN SELECT RAISE(ABORT, 'forced file-backed milestone failure'); END`,
    );

    await expect(db.createCarePlan(scenario.clinicianId, scenario.draft))
      .rejects.toThrow('forced file-backed milestone failure');
    expect(await carePlanCount(scenario.incidentId)).toBe(0);
    const milestoneCount = await adapter.query<{ count: number }>(
      `SELECT COUNT(*) AS count FROM follow_up_milestones
       WHERE care_plan_id IN (SELECT id FROM care_plans WHERE incident_id = ?)`,
      [scenario.incidentId],
    );
    expect(milestoneCount.rows[0]?.count).toBe(0);

    await adapter.execute('DROP TRIGGER reject_transaction_milestone');
    await adapter.transaction(async tx => {
      await tx.execute(
        'CREATE TABLE IF NOT EXISTS post_failure_probe (value INTEGER NOT NULL)',
      );
      await tx.execute('INSERT INTO post_failure_probe (value) VALUES (7)');
    });
    const probe = await adapter.query<{ value: number }>(
      'SELECT value FROM post_failure_probe',
    );
    expect(probe.rows).toEqual([{ value: 7 }]);

    await expect(db.createCarePlan(scenario.clinicianId, scenario.draft)).resolves.toBeGreaterThan(0);
    expect(await carePlanCount(scenario.incidentId)).toBe(1);
  });
});
