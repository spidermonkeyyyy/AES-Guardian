import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from '@testing-library/react-native';
import { ThemeProvider } from '../../../theme/ThemeContext';
import { setLocale } from '../../../localization';
import type { FollowUpMilestone, NurseCarePlanProjection } from '../../../core';
import {
  evaluateCareFollowUpMilestone,
  getCareFollowUpSummaryCounts,
  getNextPlannedCareMilestone,
  getOrderedCareMilestones,
} from '../care-plan-follow-up';
import { CareFollowUpSummary, CarePlanTimeline } from '../components/CarePlanFollowUp';

const milestone = (
  id: number,
  code: FollowUpMilestone['milestone_code'],
  targetDate: string | null,
  status: FollowUpMilestone['status'] = 'planned',
): FollowUpMilestone => ({
  id,
  care_plan_id: 501,
  milestone_code: code,
  target_date: targetDate,
  status,
  completed_at: status === 'completed' ? '2026-12-01T10:00:00.000Z' : null,
  updated_by_role: status === 'completed' ? 'clinician' : null,
  updated_by_user_id: status === 'completed' ? 12 : null,
  created_at: '2026-12-01T10:00:00.000Z',
  updated_at: '2026-12-01T10:00:00.000Z',
});

const plan: NurseCarePlanProjection = {
  id: 501,
  incident_id: 701,
  owner_user_id: 7,
  plan_version: 'test-plan',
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
  milestones: [
    milestone(4, 'M3', '2026-12-20'),
    milestone(2, 'J15', null),
    milestone(1, 'J0', '2026-12-01', 'completed'),
    milestone(3, 'M1_5', '2026-11-30'),
  ],
};

describe('P11/P27 clinician-defined follow-up summary', () => {
  beforeEach(() => setLocale('fr'));
  afterEach(() => setLocale('fr'));

  it('orders dated milestones chronologically and missing dates last', () => {
    const ordered = getOrderedCareMilestones(plan);
    expect(ordered.map(item => item.milestone_code)).toEqual(['M1_5', 'J0', 'M3', 'J15']);
  });

  it('classifies completed, due, upcoming and pending states without fabricating completion', () => {
    expect(evaluateCareFollowUpMilestone(plan.milestones[0], '2026-12-10')).toBe('upcoming');
    expect(evaluateCareFollowUpMilestone(plan.milestones[1], '2026-12-10')).toBe('pending');
    expect(evaluateCareFollowUpMilestone(plan.milestones[2], '2026-12-10')).toBe('completed');
    expect(evaluateCareFollowUpMilestone(plan.milestones[3], '2026-12-10')).toBe('due');
  });

  it('returns explicit summary counts and excludes not-applicable milestones', () => {
    const counts = getCareFollowUpSummaryCounts(plan, '2026-12-10');
    expect(counts).toEqual({
      completed: 1,
      due: 1,
      upcoming: 1,
      pending: 1,
      notApplicable: 0,
    });
  });

  it('renders no-plan and incomplete-plan states honestly', () => {
    const noPlan = render(
      <ThemeProvider>
        <CareFollowUpSummary plan={null} />
        <CarePlanTimeline plan={null} />
      </ThemeProvider>,
    );
    expect(noPlan.getByTestId('care-follow-up-summary')).toBeTruthy();
    expect(noPlan.getAllByText('Aucun plan de suivi n’a été attribué. Contactez votre référent médical en personne.').length).toBeGreaterThan(0);

    noPlan.unmount();
    const incomplete = { ...plan, milestones: [milestone(2, 'J15', null)] };
    const rendered = render(
      <ThemeProvider>
        <CareFollowUpSummary plan={incomplete} />
        <CarePlanTimeline plan={incomplete} />
      </ThemeProvider>,
    );
    expect(rendered.getByTestId('care-follow-up-summary-pending')).toBeTruthy();
    expect(rendered.getByText('Date non renseignée')).toBeTruthy();
  });

  it('returns the earliest actionable next milestone for due, upcoming and pending states', () => {
    expect(getNextPlannedCareMilestone(plan, '2026-12-10')).toEqual({
      milestone: expect.objectContaining({ milestone_code: 'M1_5' }),
      state: 'due',
    });

    const upcoming = {
      ...plan,
      milestones: [milestone(1, 'J0', '2026-12-20')],
    };
    expect(getNextPlannedCareMilestone(upcoming, '2026-12-10')?.state).toBe('upcoming');

    const pending = {
      ...plan,
      milestones: [milestone(2, 'J15', null)],
    };
    expect(getNextPlannedCareMilestone(pending, '2026-12-10')).toEqual({
      milestone: expect.objectContaining({ milestone_code: 'J15' }),
      state: 'pending',
    });

    const completed = {
      ...plan,
      milestones: [milestone(1, 'J0', null, 'completed')],
    };
    expect(getNextPlannedCareMilestone(completed, '2026-12-10')).toBeNull();
    expect(getNextPlannedCareMilestone(null, '2026-12-10')).toBeNull();
  });

  it('renders a plain next-step sentence in French and Arabic', () => {
    const french = render(
      <ThemeProvider>
        <CareFollowUpSummary plan={plan} referenceDate="2026-12-10" testID="plain-next-fr" />
      </ThemeProvider>,
    );
    expect(french.getByTestId('plain-next-fr-next-step').props.children)
      .toContain('Prochaine étape planifiée');
    french.unmount();

    setLocale('ar');
    const arabic = render(
      <ThemeProvider>
        <CareFollowUpSummary plan={plan} referenceDate="2026-12-10" testID="plain-next-ar" />
      </ThemeProvider>,
    );
    expect(arabic.getByTestId('plain-next-ar-next-step').props.children)
      .toContain('الخطوة المخطط لها التالية');
  });

  it('renders summary segments and timeline in Arabic RTL', () => {
    setLocale('ar');
    const rendered = render(
      <ThemeProvider>
        <CareFollowUpSummary plan={plan} referenceDate="2026-12-10" testID="arabic-follow-up" />
        <CarePlanTimeline plan={plan} referenceDate="2026-12-10" testID="arabic-timeline" />
      </ThemeProvider>,
    );
    expect(rendered.getByTestId('arabic-follow-up-segments')).toBeTruthy();
    expect(rendered.getByTestId('arabic-timeline-entry-501-J0')).toBeTruthy();
    const rowStyle = StyleSheet.flatten(rendered.getByTestId('arabic-timeline-entry-501-J0').props.style);
    expect(rowStyle.flexDirection).toBe('row-reverse');
  });

  it('updates summary rendering when plan milestones change', () => {
    const updated = {
      ...plan,
      milestones: [
        milestone(1, 'J0', '2026-12-01', 'completed'),
        milestone(2, 'J15', null, 'not_applicable'),
      ],
    };
    const rendered = render(
      <ThemeProvider>
        <CareFollowUpSummary plan={plan} referenceDate="2026-12-10" testID="changing-summary" />
      </ThemeProvider>,
    );
    expect(rendered.getByTestId('changing-summary-completed').props.children).toBeTruthy();

    rendered.rerender(
      <ThemeProvider>
        <CareFollowUpSummary plan={updated} referenceDate="2026-12-10" testID="changing-summary" />
      </ThemeProvider>,
    );
    expect(rendered.getByTestId('changing-summary-completed')).toBeTruthy();
    expect(rendered.getByTestId('changing-summary-upcoming').props.children).toBeTruthy();
  });
});
