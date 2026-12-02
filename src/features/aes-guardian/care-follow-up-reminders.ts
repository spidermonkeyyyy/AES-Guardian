import { parseIsoDate, formatIsoDateParts } from '../../components/saved/dateOnly';
import type {
  FollowUpMilestone,
  FollowUpReminderCategory,
} from '../../core/database/types';
import { CLINICAL_PROTOCOL_CONFIG } from './config/clinicalProtocolConfig';

export interface FollowUpReminderEvaluation {
  milestone: FollowUpMilestone;
  category: FollowUpReminderCategory;
}

function dayNumber(value: string): number {
  const parts = parseIsoDate(value);
  if (!parts) throw new RangeError('Follow-up dates must use valid YYYY-MM-DD values.');
  return Math.floor(Date.UTC(parts.year, parts.month - 1, parts.day) / 86_400_000);
}

export function addDaysToIsoDate(value: string, days: number): string {
  const parts = parseIsoDate(value);
  if (!parts || !Number.isInteger(days)) {
    throw new RangeError('A valid ISO local date and whole-day offset are required.');
  }
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + days));
  return formatIsoDateParts({
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  });
}

export function evaluateFollowUpReminders(
  milestones: FollowUpMilestone[],
  referenceIsoDate: string,
): FollowUpReminderEvaluation[] {
  const referenceDay = dayNumber(referenceIsoDate);
  return milestones.flatMap(milestone => {
    if (milestone.status !== 'planned' || !milestone.target_date) return [];
    const remaining = dayNumber(milestone.target_date) - referenceDay;
    const category: FollowUpReminderCategory = remaining < 0
      ? 'overdue'
      : remaining === 0
        ? 'due_today'
        : remaining <= CLINICAL_PROTOCOL_CONFIG.followUp.upcomingSoonWindowDays
          ? 'upcoming_soon'
          : 'planned';
    return [{ milestone, category }];
  });
}
