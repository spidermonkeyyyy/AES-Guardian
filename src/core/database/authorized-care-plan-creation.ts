import type {
  AuthorizedCarePlanCreationInput,
  CareMilestoneCode,
  TransactionExecutor,
} from './types';

const REQUIRED_MILESTONES: CareMilestoneCode[] = ['J0', 'J15', 'M1_5', 'M3'];

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value;
}

function validateCreationInput(input: AuthorizedCarePlanCreationInput): void {
  const { requestingClinicianId, startupApproval, draft } = input;
  if (!Number.isSafeInteger(requestingClinicianId) || requestingClinicianId <= 0 ||
      !Number.isSafeInteger(draft.incident_id) || draft.incident_id <= 0) {
    throw new Error('Care plan activation requires valid clinician and incident identifiers.');
  }
  if (!startupApproval.active ||
      !startupApproval.protocolVersion ||
      startupApproval.protocolVersion !== draft.plan_version ||
      startupApproval.reviewerName !== draft.protocol_reviewer_name ||
      startupApproval.reviewerRole !== draft.protocol_reviewer_role ||
      startupApproval.approvalDate !== draft.protocol_approval_date) {
    throw new Error('Care plan activation unavailable: startup protocol approval is not active for this exact plan.');
  }
  if (!startupApproval.reviewerName?.trim() ||
      !startupApproval.reviewerRole?.trim() ||
      !startupApproval.approvalDate ||
      !isValidDate(startupApproval.approvalDate)) {
    throw new Error('Care plan activation requires valid reviewer and approval metadata.');
  }
  if (draft.milestones.length !== REQUIRED_MILESTONES.length) {
    throw new Error('Care plan must define each supported milestone exactly once.');
  }
  const seen = new Set<CareMilestoneCode>();
  for (const milestone of draft.milestones) {
    if (!REQUIRED_MILESTONES.includes(milestone.milestone_code) ||
        seen.has(milestone.milestone_code)) {
      throw new Error('Care plan milestones must use each supported code exactly once.');
    }
    seen.add(milestone.milestone_code);
    if (milestone.target_date != null && !isValidDate(milestone.target_date)) {
      throw new Error('Milestone date must use a valid YYYY-MM-DD local date.');
    }
    if (milestone.status === 'planned' && !milestone.target_date) {
      throw new Error('A planned milestone requires a local target date.');
    }
    if (milestone.status === 'completed') {
      throw new Error('New milestone plans cannot assert completion without clinician provenance.');
    }
    if (milestone.milestone_code === 'J15' &&
        draft.j15_indicated !== 1 &&
        milestone.status !== 'not_applicable') {
      throw new Error('J15 must remain not applicable until a clinician explicitly indicates it.');
    }
    if (milestone.milestone_code === 'J15' &&
        draft.j15_indicated === 1 &&
        milestone.status === 'not_applicable') {
      throw new Error('An indicated J15 milestone needs an explicit target status.');
    }
  }
}

export async function insertAuthorizedCarePlan(
  tx: TransactionExecutor,
  input: AuthorizedCarePlanCreationInput,
): Promise<number> {
  validateCreationInput(input);
  const { requestingClinicianId, startupApproval, draft, createdAt } = input;

  const clinician = await tx.query<{ role: string }>(
    `SELECT role FROM demo_users WHERE id = ?`,
    [requestingClinicianId],
  );
  if (clinician.rows[0]?.role !== 'oh_professional') {
    throw new Error('Unauthorized: clinician care access requires an authenticated clinician.');
  }

  const incident = await tx.query<{
    id: number;
    owner_user_id: number;
    status: string;
    is_synthetic: number;
    owner_role: string | null;
  }>(
    `SELECT ni.id, ni.owner_user_id, ni.status, ni.is_synthetic, owner.role AS owner_role
     FROM nurse_incidents ni
     LEFT JOIN demo_users owner ON owner.id = ni.owner_user_id
     WHERE ni.id = ?`,
    [draft.incident_id],
  );
  const target = incident.rows[0];
  if (!target || target.status !== 'recorded') {
    throw new Error('Care target is unavailable or not yet recorded.');
  }
  if (target.is_synthetic !== 0) {
    throw new Error('Synthetic incidents cannot receive clinician-derived care plans.');
  }
  if (target.owner_role !== 'exposed_professional') {
    throw new Error('Care target ownership is unavailable or invalid.');
  }

  const approval = await tx.query<{ protocol_version: string }>(
    `SELECT protocol_version FROM protocol_approval_records
     WHERE protocol_version = ? AND reviewer_name = ? AND reviewer_role = ? AND approval_date = ?`,
    [
      startupApproval.protocolVersion,
      startupApproval.reviewerName,
      startupApproval.reviewerRole,
      startupApproval.approvalDate,
    ],
  );
  if (!approval.rows[0]) {
    throw new Error('Care plan activation rejected: the exact protocol approval record is missing or unapproved.');
  }

  const existing = await tx.query<{ id: number }>(
    `SELECT id FROM care_plans WHERE incident_id = ?`,
    [draft.incident_id],
  );
  if (existing.rows[0]) {
    throw new Error('A care plan already exists for this incident.');
  }

  const inserted = await tx.execute(
    `INSERT INTO care_plans (
      incident_id, owner_user_id, assigned_clinician_user_id, plan_version,
      referent_type, orientation_status, consultation_occurred,
      consultation_date, consultation_provenance, j0_serology_status,
      j0_completed_at, j0_provenance, j15_indicated, j15_condition_note,
      clinician_private_note, approved_protocol_version,
      approval_reviewer_name, approval_reviewer_role, approval_date,
      creation_approval_authorized, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      draft.incident_id,
      target.owner_user_id,
      requestingClinicianId,
      draft.plan_version,
      draft.referent_type,
      'pending',
      'pending',
      null,
      null,
      'pending',
      null,
      null,
      0,
      null,
      null,
      startupApproval.protocolVersion,
      startupApproval.reviewerName,
      startupApproval.reviewerRole,
      startupApproval.approvalDate,
      1,
      createdAt,
      createdAt,
    ],
  );
  if (inserted.rowsAffected !== 1 || inserted.insertId == null) {
    throw new Error('Care plan creation did not insert exactly one record.');
  }

  for (const milestone of draft.milestones) {
    await tx.execute(
      `INSERT INTO follow_up_milestones (
        care_plan_id, milestone_code, target_date, status, completed_at,
        updated_by_role, updated_by_user_id, created_at, updated_at
      ) VALUES (?, ?, ?, ?, NULL, NULL, NULL, ?, ?)`,
      [
        inserted.insertId,
        milestone.milestone_code,
        milestone.target_date,
        milestone.status,
        createdAt,
        createdAt,
      ],
    );
  }

  return inserted.insertId;
}
