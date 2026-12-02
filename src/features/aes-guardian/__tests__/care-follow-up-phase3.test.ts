import { addDaysToIsoDate, evaluateFollowUpReminders } from '../care-follow-up-reminders';
import { CLINICAL_PROTOCOL_CONFIG } from '../config/clinicalProtocolConfig';
import { resolveLayoutDirection, t, type SupportedLocale, type TranslationKey } from '../../../localization';
import type { FollowUpMilestone } from '../../../core';

const milestone = (
  id: number,
  target_date: string | null,
  status: FollowUpMilestone['status'] = 'planned',
): FollowUpMilestone => ({
  id,
  care_plan_id: 1,
  milestone_code: 'M1_5',
  target_date,
  status,
  completed_at: null,
  updated_by_role: null,
  updated_by_user_id: null,
  created_at: '2026-11-01T00:00:00.000Z',
  updated_at: '2026-11-01T00:00:00.000Z',
});

describe('Phase 3 follow-up evaluation and localization', () => {
  test('uses deterministic local calendar dates across month, year, and leap-day boundaries', () => {
    expect(addDaysToIsoDate('2026-11-28', 7)).toBe('2026-12-05');
    expect(addDaysToIsoDate('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDaysToIsoDate('2028-02-28', 1)).toBe('2028-02-29');
    expect(() => addDaysToIsoDate('2026-02-30', 1)).toThrow('ISO local date');
  });

  test('classifies planned milestones without inferring completion or J15 eligibility', () => {
    const results = evaluateFollowUpReminders([
      milestone(1, '2026-11-27'),
      milestone(2, '2026-11-28'),
      milestone(3, '2026-12-05'),
      milestone(4, '2026-12-20'),
      milestone(5, '2026-11-28', 'completed'),
      milestone(6, null),
    ], '2026-11-28');
    expect(results.map(item => [item.milestone.id, item.category])).toEqual([
      [1, 'overdue'],
      [2, 'due_today'],
      [3, 'upcoming_soon'],
      [4, 'planned'],
    ]);
  });

  test('keeps schedule constants visibly pending physician approval', () => {
    expect(CLINICAL_PROTOCOL_CONFIG.followUp.validationStatus).toBe('pending_physician_approval');
    expect(CLINICAL_PROTOCOL_CONFIG.followUp.validationReference).toContain('PV-7');
    expect(CLINICAL_PROTOCOL_CONFIG.followUp.intervals.J15.conditional).toBe(true);
  });

  test.each<SupportedLocale>(['fr', 'en', 'ar'])(
    'provides localized orientation, J15, reminder, and OS-notification notices in %s',
    locale => {
      const keys: TranslationKey[] = [
        'care.orientation.inPersonOnly',
        'care.j15.conditional',
        'care.reminder.due_today',
        'care.reminder.backgroundNotice',
      ];
      for (const key of keys) {
        expect(t(key, locale)).not.toBe(key);
        expect(t(key, locale).trim().length).toBeGreaterThan(10);
      }
      expect(resolveLayoutDirection(locale)).toBe(locale === 'ar' ? 'rtl' : 'ltr');
    },
  );
});
