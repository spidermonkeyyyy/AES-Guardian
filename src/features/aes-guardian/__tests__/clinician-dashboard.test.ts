import type { ClinicianCarePlanProjection, FollowUpMilestone } from '../../../core';
import {
  getClinicianDashboardCounts,
  getClinicianDashboardPlans,
  planNeedsAttention,
} from '../clinician-dashboard';

const milestone = (
  code: FollowUpMilestone['milestone_code'],
  targetDate: string | null,
  status: FollowUpMilestone['status'],
  id: number,
): FollowUpMilestone => ({
  id,
  care_plan_id: 51,
  milestone_code: code,
  target_date: targetDate,
  status,
  completed_at: status === 'completed' ? '2026-12-01T10:00:00.000Z' : null,
  updated_by_role: status === 'completed' ? 'clinician' : null,
  updated_by_user_id: status === 'completed' ? 3 : null,
  created_at: '2026-12-01T10:00:00.000Z',
  updated_at: '2026-12-01T10:00:00.000Z',
});

const plan = (overrides: Partial<ClinicianCarePlanProjection> = {}): ClinicianCarePlanProjection => ({
  id: 51,
  incident_id: 701,
  owner_user_id: 1,
  assigned_clinician_user_id: 3,
  plan_version: 'PV-1',
  referent_type: 'occupational_health_physician',
  orientation_status: 'provided',
  consultation_occurred: 'pending',
  consultation_date: null,
  consultation_provenance: null,
  j0_serology_status: 'pending',
  j0_completed_at: null,
  j0_provenance: null,
  j15_indicated: 1,
  j15_condition_note: null,
  clinician_private_note: null,
  milestones: [
    milestone('J0', '2026-11-30', 'planned', 511),
    milestone('J15', '2026-12-20', 'planned', 512),
    milestone('M1_5', '2026-12-01', 'completed', 513),
  ],
  ...overrides,
});

describe('P12 clinician dashboard workload calculations', () => {
  it('counts assigned plans, due/upcoming/completed milestones and incomplete plans once', () => {
    const counts = getClinicianDashboardCounts([plan()], '2026-12-10');
    expect(counts).toEqual({
      assignedPlans: 1,
      attentionPlans: 1,
      dueMilestones: 1,
      upcomingMilestones: 1,
      completedMilestones: 1,
      pendingPlans: 0,
    });
  });

  it('does not count nurse-reported consultation as clinician milestone completion', () => {
    const nurseReported = plan({
      consultation_occurred: 'yes',
      consultation_date: '2026-12-10',
      consultation_provenance: 'nurse',
    });
    const counts = getClinicianDashboardCounts([nurseReported], '2026-12-10');
    expect(counts.completedMilestones).toBe(1);
  });

  it('marks missing plan orientation or planned target dates as incomplete attention', () => {
    const missingOrientation = plan({ orientation_status: 'pending' });
    expect(planNeedsAttention(missingOrientation, '2026-12-10')).toBe(true);

    const missingDate = plan({
      milestones: [milestone('J0', null, 'planned', 511)],
    });
    expect(planNeedsAttention(missingDate, '2026-12-10')).toBe(true);
  });

  it('selects the first relevant next milestone without fabricating a date', () => {
    const incomplete = plan({
      milestones: [milestone('J0', null, 'planned', 511)],
    });
    const items = getClinicianDashboardPlans([incomplete], '2026-12-10');
    expect(items[0].needsAttention).toBe(true);
    expect(items[0].nextMilestone?.target_date).toBeNull();
  });

  it('returns a truthful empty dashboard count set', () => {
    expect(getClinicianDashboardCounts([], '2026-12-10')).toEqual({
      assignedPlans: 0,
      attentionPlans: 0,
      dueMilestones: 0,
      upcomingMilestones: 0,
      completedMilestones: 0,
      pendingPlans: 0,
    });
  });
});
