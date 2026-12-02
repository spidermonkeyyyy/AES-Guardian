import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AesGuardianDatabase, MIGRATIONS } from '../AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../NativeSQLiteAdapter';
import type { DatabaseService } from '../DatabaseService';
import { resolveFollowUpReminderNavigation } from '../../../features/aes-guardian/navigation/notification-navigation-resolver';

describe('Migration 12 - confidential care plans and local follow-up reminders', () => {
  let directory: string;
  let adapter: NativeSQLiteAdapter;
  let db: AesGuardianDatabase;

  beforeEach(async () => {
    directory = mkdtempSync(join(tmpdir(), 'sanad-v12-'));
    adapter = new NativeSQLiteAdapter(join(directory, 'care-plans.db'));
    await adapter.open();
    db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
  });

  afterEach(() => {
    adapter.close();
    rmSync(directory, { recursive: true, force: true });
  });

  test.each([10, 11])('upgrades a file-backed v%s database without losing older incident data', async version => {
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS.filter(migration => migration.version <= version));
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: `v${version}.nurse`,
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const declaration = await db.run(
      `INSERT INTO aes_declarations (reference_number, declared_by_user_id, incident_date, incident_type)
       VALUES (?, ?, '2026-11-10', 'other')`,
      [`AES-V${version}-PRESERVE`, nurse],
    );
    let incidentId: number | null = null;
    if (version === 11) {
      incidentId = await db.createNurseIncident(nurse, {
        incident_date: '2026-11-11',
        incident_time: '10:25',
      }, 'pre-v12-preserve');
    }
    const declarationsBefore = await db.query(`SELECT * FROM aes_declarations`);
    Reflect.set(db, 'MIGRATIONS', MIGRATIONS);
    await db.initialize();
    await db.initialize();

    expect((await db.getAppliedVersions()).map(row => row.version)).toEqual(
      Array.from({ length: 12 }, (_, index) => index + 1),
    );
    expect(await db.query(`SELECT * FROM aes_declarations`)).toEqual(declarationsBefore);
    expect((await db.get(`SELECT id FROM aes_declarations WHERE id = ?`, [declaration.insertId])).id)
      .toBe(declaration.insertId);
    if (incidentId != null) {
      expect(await db.get(`SELECT is_synthetic FROM nurse_incidents WHERE id = ?`, [incidentId]))
        .toEqual({ is_synthetic: 0 });
    }
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);
  });

  test('enforces owner, assigned clinician, provenance, and confidential projections', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v12.nurse',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const otherNurse = await db.insertDemoUser({
      username: 'v12.other',
      display_name: 'Other Synthetic Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'v12.clinician',
      display_name: 'Synthetic Clinician',
      role: 'oh_professional',
    });
    const otherClinician = await db.insertDemoUser({
      username: 'v12.other-clinician',
      display_name: 'Other Clinician',
      role: 'oh_professional',
    });
    const quality = await db.insertDemoUser({
      username: 'v12.quality',
      display_name: 'Synthetic Quality',
      role: 'quality_staff',
    });
    const tech = await db.insertDemoUser({
      username: 'v12.tech',
      display_name: 'Synthetic Tech',
      role: 'tech_admin',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-11-28',
      incident_time: '09:00',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Synthetic test case.',
    }, 'v12-case');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-11-28',
      incident_time: '09:00',
      exposure_type: 'percutaneous_exposure',
      anatomical_location: 'finger',
      device_or_mechanism: 'hollow_bore_needle',
      nursing_activity: 'patient_care',
      circumstances: 'Synthetic test case.',
    }, 'recorded');
    const carePlanId = await db.createCarePlan(clinician, {
      incident_id: incidentId,
      plan_version: 'PV-7-pending-test',
      referent_type: 'occupational_health_physician',
      clinician_private_note: 'Private clinician-only note.',
      j15_indicated: 0,
      milestones: [
        { milestone_code: 'J0', target_date: '2026-11-28', status: 'planned' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: '2026-12-10', status: 'planned' },
        { milestone_code: 'M3', target_date: '2027-02-26', status: 'planned' },
      ],
    });

    const nursePlan = await db.getNurseCarePlanByIncident(incidentId, nurse);
    expect(nursePlan?.consultation_occurred).toBe('pending');
    expect(nursePlan?.j15_indicated).toBe(0);
    expect(nursePlan).not.toHaveProperty('clinician_private_note');
    expect(nursePlan).not.toHaveProperty('assigned_clinician_user_id');
    expect((await db.getNurseCarePlanByIncident(incidentId, otherNurse))).toBeNull();
    expect(await db.listClinicianCarePlans(otherClinician)).toEqual([]);
    expect(await db.getClinicianCarePlan(carePlanId, otherClinician)).toBeNull();
    await expect(db.listNurseCarePlans(quality)).rejects.toThrow('Unauthorized');
    await expect(db.getClinicianCarePlan(carePlanId, quality)).rejects.toThrow('Unauthorized');
    await expect(db.getClinicianCarePlan(carePlanId, tech)).rejects.toThrow('Unauthorized');

    await db.updateConsultationStatus(carePlanId, nurse, 'yes', '2026-11-28');
    expect(await db.getNurseCarePlanByIncident(incidentId, nurse)).toMatchObject({
      consultation_occurred: 'yes',
      consultation_date: '2026-11-28',
      consultation_provenance: 'nurse',
    });
    await db.updateConsultationStatusByClinician(carePlanId, clinician, 'no', '2026-11-28');
    expect(await db.getNurseCarePlanByIncident(incidentId, nurse)).toMatchObject({
      consultation_occurred: 'no',
      consultation_provenance: 'clinician',
    });
    const clinicianProjection = await db.getClinicianCarePlan(carePlanId, clinician);
    expect(clinicianProjection?.clinician_private_note).toBe('Private clinician-only note.');
    await expect(db.updateConsultationStatus(carePlanId, otherNurse, 'yes', '2026-11-28'))
      .rejects.toThrow('not found or is inaccessible');
    await expect(db.updateClinicianMilestone(carePlanId, clinician, 'J15', 'planned', '2026-12-13'))
      .rejects.toThrow('remains conditional');
    await expect(db.setJ15Indication(carePlanId, clinician, true))
      .rejects.toThrow('target date is required');

    await db.setJ15Indication(carePlanId, clinician, true, '2026-12-13');
    expect(await db.getNurseCarePlanByIncident(incidentId, nurse)).toMatchObject({
      j15_indicated: 1,
      milestones: expect.arrayContaining([
        expect.objectContaining({ milestone_code: 'J15', status: 'planned', target_date: '2026-12-13' }),
      ]),
    });
    await db.updateJ0SerologyStatus(carePlanId, nurse, 'completed', 'nurse', '2026-11-28');
    const j0Result = await db.getNurseCarePlanByIncident(incidentId, nurse);
    expect(j0Result).toMatchObject({
      j0_serology_status: 'completed',
      j0_provenance: 'nurse',
      j0_completed_at: '2026-11-28',
    });
    expect(j0Result).not.toHaveProperty('laboratory_result');
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);
  });

  test('generates idempotent generic local reminders and scopes reminder resolution to the nurse owner', async () => {
    await db.initialize();
    const nurse = await db.insertDemoUser({
      username: 'v12.reminder-nurse',
      display_name: 'Synthetic Nurse',
      role: 'exposed_professional',
    });
    const otherNurse = await db.insertDemoUser({
      username: 'v12.reminder-other',
      display_name: 'Other Synthetic Nurse',
      role: 'exposed_professional',
    });
    const clinician = await db.insertDemoUser({
      username: 'v12.reminder-clinician',
      display_name: 'Synthetic Clinician',
      role: 'oh_professional',
    });
    const incidentId = await db.createNurseIncident(nurse, {
      incident_date: '2026-11-20',
      incident_time: '08:00',
    }, 'v12-reminder-case');
    await db.updateNurseIncident(incidentId, nurse, {
      incident_date: '2026-11-20',
      incident_time: '08:00',
      exposure_type: 'other',
      anatomical_location: 'other',
      device_or_mechanism: 'other_sharp',
      nursing_activity: 'patient_care',
      circumstances: 'Synthetic reminder test.',
    }, 'recorded');
    await db.createCarePlan(clinician, {
      incident_id: incidentId,
      plan_version: 'PV-7-reminder-test',
      referent_type: 'designated_medical_referent',
      milestones: [
        { milestone_code: 'J0', target_date: '2026-11-28', status: 'planned' },
        { milestone_code: 'J15', target_date: null, status: 'not_applicable' },
        { milestone_code: 'M1_5', target_date: '2026-12-03', status: 'planned' },
        { milestone_code: 'M3', target_date: '2027-02-18', status: 'planned' },
      ],
    });
    const first = await db.refreshFollowUpReminders(nurse, '2026-11-28');
    const second = await db.refreshFollowUpReminders(nurse, '2026-11-28');
    expect(first.map(item => item.category)).toEqual(['due_today', 'upcoming_soon']);
    expect(second).toHaveLength(first.length);
    expect(await db.get(`SELECT COUNT(*) AS count FROM care_follow_up_reminders`)).toEqual({ count: 2 });
    expect(first.every(item => !item.title_key.includes('patient') && !item.message_key.includes('lab'))).toBe(true);
    expect(await db.getFollowUpReminderById(first[0].id, otherNurse)).toBeNull();
    const nurseContext = {
      isAuthenticated: true,
      role: 'exposed_professional' as const,
      displayName: 'Synthetic Nurse',
      userId: nurse,
    };
    expect(await resolveFollowUpReminderNavigation(first[0].id, nurseContext, db)).toMatchObject({
      status: 'success',
      route: 'personalCare',
    });
    expect(await resolveFollowUpReminderNavigation(first[0].id, {
      ...nurseContext,
      userId: otherNurse,
    }, db)).toMatchObject({ status: 'not_found' });
    expect(await resolveFollowUpReminderNavigation(first[0].id, {
      ...nurseContext,
      role: 'tech_admin',
      userId: await db.insertDemoUser({
        username: 'v12.reminder-tech',
        display_name: 'Synthetic Tech',
        role: 'tech_admin',
      }),
    }, db)).toMatchObject({ status: 'unauthorized' });
    await db.markFollowUpReminderRead(first[0].id, nurse);
    expect((await db.refreshFollowUpReminders(nurse, '2026-11-28'))).toHaveLength(1);
    await expect(db.refreshFollowUpReminders(nurse, 'bad-date')).rejects.toThrow('YYYY-MM-DD');
    expect((await db.query(`PRAGMA foreign_key_check`)).rows).toHaveLength(0);
  });
});
