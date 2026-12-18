import type {
  FollowUpMilestone,
  NurseCarePlanProjection,
} from '../../core';
import { parseIsoDate } from '../../components/saved/dateOnly';

export type CareFollowUpMilestoneState =
  | 'completed'
  | 'due'
  | 'upcoming'
  | 'pending'
  | 'not_applicable';

export interface CareFollowUpSummaryCounts {
  completed: number;
  due: number;
  upcoming: number;
  pending: number;
  notApplicable: number;
}

export interface NextPlannedCareMilestone {
  milestone: FollowUpMilestone;
  state: 'due' | 'upcoming' | 'pending';
}

export function getNextPlannedCareMilestone(
  plan: NurseCarePlanProjection | null,
  referenceIsoDate: string,
): NextPlannedCareMilestone | null {
  if (!plan) return null;
  const ordered = getOrderedCareMilestones(plan);
  for (const milestone of ordered) {
    if (milestone.status !== 'planned') continue;
    const state = evaluateCareFollowUpMilestone(milestone, referenceIsoDate);
    if (milestone.target_date && (state === 'due' || state === 'upcoming')) {
      return { milestone, state };
    }
  }
  const pending = ordered.find((milestone) =>
    milestone.status === 'planned' &&
    !milestone.target_date &&
    evaluateCareFollowUpMilestone(milestone, referenceIsoDate) === 'pending'
  );
  return pending ? { milestone: pending, state: 'pending' } : null;
}

const CODE_ORDER: Record<FollowUpMilestone['milestone_code'], number> = {
  J0: 0,
  J15: 1,
  M1_5: 2,
  M3: 3,
};

function dayNumber(value: string): number | null {
  const parts = parseIsoDate(value);
  if (!parts) return null;
  return Date.UTC(parts.year, parts.month - 1, parts.day) / 86_400_000;
}

export function evaluateCareFollowUpMilestone(
  milestone: FollowUpMilestone,
  referenceIsoDate: string,
): CareFollowUpMilestoneState {
  if (milestone.status === 'completed') return 'completed';
  if (milestone.status === 'not_applicable') return 'not_applicable';
  if (milestone.status === 'deferred' || !milestone.target_date) return 'pending';

  const targetDay = dayNumber(milestone.target_date);
  const referenceDay = dayNumber(referenceIsoDate);
  if (targetDay === null || referenceDay === null) return 'pending';
  if (targetDay <= referenceDay) return 'due';
  return 'upcoming';
}

export function getOrderedCareMilestones(
  plan: NurseCarePlanProjection | null,
): FollowUpMilestone[] {
  if (!plan) return [];
  return [...plan.milestones].sort((left, right) => {
    const leftDay = left.target_date ? dayNumber(left.target_date) : null;
    const rightDay = right.target_date ? dayNumber(right.target_date) : null;
    if (leftDay !== null && rightDay !== null && leftDay !== rightDay) return leftDay - rightDay;
    if (leftDay !== null && rightDay === null) return -1;
    if (leftDay === null && rightDay !== null) return 1;
    return CODE_ORDER[left.milestone_code] - CODE_ORDER[right.milestone_code];
  });
}

export function getCareFollowUpSummaryCounts(
  plan: NurseCarePlanProjection | null,
  referenceIsoDate: string,
): CareFollowUpSummaryCounts {
  const counts: CareFollowUpSummaryCounts = {
    completed: 0,
    due: 0,
    upcoming: 0,
    pending: 0,
    notApplicable: 0,
  };
  if (!plan) return counts;

  plan.milestones.forEach((milestone) => {
    const state = evaluateCareFollowUpMilestone(milestone, referenceIsoDate);
    if (state === 'completed') counts.completed += 1;
    else if (state === 'due') counts.due += 1;
    else if (state === 'upcoming') counts.upcoming += 1;
    else if (state === 'not_applicable') counts.notApplicable += 1;
    else counts.pending += 1;
  });
  return counts;
}
