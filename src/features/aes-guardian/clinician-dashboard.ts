import type {
  ClinicianCarePlanProjection,
  FollowUpMilestone,
} from '../../core';
import {
  evaluateCareFollowUpMilestone,
  getNextPlannedCareMilestone,
} from './care-plan-follow-up';

export interface ClinicianDashboardCounts {
  assignedPlans: number;
  attentionPlans: number;
  dueMilestones: number;
  upcomingMilestones: number;
  completedMilestones: number;
  pendingPlans: number;
}

export interface ClinicianDashboardPlan {
  plan: ClinicianCarePlanProjection;
  nextMilestone: FollowUpMilestone | null;
  needsAttention: boolean;
}

function planIsIncomplete(
  plan: ClinicianCarePlanProjection,
): boolean {
  if (plan.orientation_status !== 'provided') return true;
  return plan.milestones.some((milestone) =>
    milestone.status === 'planned' && !milestone.target_date,
  );
}

export function planNeedsAttention(
  plan: ClinicianCarePlanProjection,
  referenceIsoDate: string,
): boolean {
  if (planIsIncomplete(plan)) return true;
  return plan.milestones.some((milestone) =>
    milestone.status === 'planned' &&
    Boolean(milestone.target_date) &&
    evaluateCareFollowUpMilestone(milestone, referenceIsoDate) === 'due',
  );
}

export function getClinicianDashboardCounts(
  plans: ClinicianCarePlanProjection[],
  referenceIsoDate: string,
): ClinicianDashboardCounts {
  const counts: ClinicianDashboardCounts = {
    assignedPlans: plans.length,
    attentionPlans: 0,
    dueMilestones: 0,
    upcomingMilestones: 0,
    completedMilestones: 0,
    pendingPlans: 0,
  };

  plans.forEach((plan) => {
    if (planNeedsAttention(plan, referenceIsoDate)) counts.attentionPlans += 1;
    if (planIsIncomplete(plan)) counts.pendingPlans += 1;
    plan.milestones.forEach((milestone) => {
      const state = evaluateCareFollowUpMilestone(milestone, referenceIsoDate);
      if (state === 'due') counts.dueMilestones += 1;
      else if (state === 'upcoming') counts.upcomingMilestones += 1;
      else if (state === 'completed') counts.completedMilestones += 1;
    });
  });

  return counts;
}

export function getClinicianDashboardPlans(
  plans: ClinicianCarePlanProjection[],
  referenceIsoDate: string,
): ClinicianDashboardPlan[] {
  return plans.map((plan) => {
    const nextMilestone = getNextPlannedCareMilestone(plan, referenceIsoDate)?.milestone ?? null;
    return {
      plan,
      nextMilestone,
      needsAttention: planNeedsAttention(plan, referenceIsoDate),
    };
  });
}
