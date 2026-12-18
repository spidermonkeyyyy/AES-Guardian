import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { AesEventTimeline, type AesTimelineEntry } from '../../../components/saved/AesEventTimeline';
import { formatIsoDateForLocale, formatLocalIsoDate } from '../../../components/saved/dateOnly';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import type { NurseCarePlanProjection } from '../../../core';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import {
  evaluateCareFollowUpMilestone,
  getCareFollowUpSummaryCounts,
  getNextPlannedCareMilestone,
  getOrderedCareMilestones,
  type CareFollowUpSummaryCounts,
} from '../care-plan-follow-up';

interface CarePlanFollowUpProps {
  plan: NurseCarePlanProjection | null;
  referenceDate?: string;
  testID?: string;
}

const countItems = (
  counts: CareFollowUpSummaryCounts,
  locale: ReturnType<typeof useLocale>,
) => [
  { key: 'completed', label: t('care.followup.completedCount', locale), count: counts.completed, tone: 'success' as const },
  { key: 'due', label: t('care.followup.dueCount', locale), count: counts.due, tone: 'warning' as const },
  { key: 'upcoming', label: t('care.followup.upcomingCount', locale), count: counts.upcoming, tone: 'info' as const },
  { key: 'pending', label: t('care.followup.pendingCount', locale), count: counts.pending, tone: 'neutral' as const },
];

export const CareFollowUpSummary: React.FC<CarePlanFollowUpProps> = ({
  plan,
  referenceDate,
  testID = 'care-follow-up-summary',
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const today = referenceDate ?? formatLocalIsoDate();
  const counts = getCareFollowUpSummaryCounts(plan, today);
  const items = countItems(counts, locale);
  const nextPlanned = getNextPlannedCareMilestone(plan, today);
  const nextMilestoneName = nextPlanned
    ? t(`care.milestone.${nextPlanned.milestone.milestone_code}`, locale)
    : null;
  const formattedNextDate = nextPlanned?.milestone.target_date
    ? formatIsoDateForLocale(nextPlanned.milestone.target_date, locale) ??
      nextPlanned.milestone.target_date
    : null;
  const nextStepText = !plan
    ? t('care.followup.noPlan', locale)
    : !nextPlanned
      ? t('care.followup.noRemainingStep', locale)
      : nextPlanned.state === 'pending'
        ? `${t('care.followup.nextStep', locale)} ${nextMilestoneName} ${t('care.followup.dateConfirm', locale)}`
        : nextPlanned.state === 'due'
          ? `${t('care.followup.nextStep', locale)} ${nextMilestoneName} ${t('care.followup.overdue', locale)} ${formattedNextDate}`
          : `${t('care.followup.nextStep', locale)} ${nextMilestoneName} ${t('care.followup.onDate', locale)} ${formattedNextDate}`;
  const segmentValues = plan
    ? plan.milestones
      .filter(milestone => milestone.status !== 'not_applicable')
      .map(milestone => evaluateCareFollowUpMilestone(milestone, today))
    : [];

  return (
    <View
      style={[styles.summary, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
      testID={testID}
      accessibilityRole="summary"
    >
      <AppText
        variant="section"
        style={{ color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }}
      >
        {t('care.followup.summaryTitle', locale)}
      </AppText>
      <AppText
        testID={`${testID}-next-step`}
        style={{
          color: palette.textSecondary,
          textAlign: getLayoutTextAlign(direction),
        }}
      >
        {nextStepText}
      </AppText>
      {segmentValues.length > 0 ? (
        <View
          style={[styles.segments, { flexDirection: getLayoutRowDirection(direction) }]}
          testID={`${testID}-segments`}
          accessibilityLabel={items.map(item => `${item.label}: ${item.count}`).join(', ')}
        >
          {segmentValues.map((state, index) => (
            <View
              key={`${state}-${index}`}
              style={[
                styles.segment,
                {
                  backgroundColor:
                    state === 'completed'
                      ? palette.status.capa.completed.bg
                      : state === 'due'
                        ? palette.banners.warning.bg
                        : state === 'upcoming'
                          ? palette.banners.info.bg
                          : palette.surfaceSubdued,
                  borderColor:
                    state === 'completed'
                      ? palette.status.capa.completed.border
                      : state === 'due'
                        ? palette.banners.warning.border
                        : state === 'upcoming'
                          ? palette.banners.info.border
                          : palette.borderMedium,
                },
              ]}
              testID={`${testID}-segment-${index}`}
            >
              <AppText
                variant="caption"
                style={{
                  color:
                    state === 'completed'
                      ? palette.status.capa.completed.text
                      : state === 'due'
                        ? palette.banners.warning.text
                        : state === 'upcoming'
                          ? palette.banners.info.text
                          : palette.textPrimary,
                  textAlign: 'center',
                }}
              >
                {state === 'completed' ? '✓' : state === 'due' ? '!' : state === 'upcoming' ? '→' : '·'}
              </AppText>
            </View>
          ))}
        </View>
      ) : null}
      {segmentValues.length === 0 ? (
        <AppText style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }}>
          {plan ? t('care.followup.noMilestones', locale) : null}
        </AppText>
      ) : null}
      <View style={[styles.countGrid, { flexDirection: getLayoutRowDirection(direction) }]}>
        {items.map(item => (
          <View key={item.key} style={styles.countItem} testID={`${testID}-${item.key}`}>
            <AppText variant="bodyEmphasis" style={{ color: palette.textPrimary, textAlign: 'center' }}>
              {item.count}
            </AppText>
            <AppText variant="caption" tone="muted" style={{ textAlign: 'center' }}>
              {item.label}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
};

export const CarePlanTimeline: React.FC<CarePlanFollowUpProps> = ({
  plan,
  referenceDate,
  testID = 'care-follow-up-timeline',
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const today = referenceDate ?? formatLocalIsoDate();

  if (!plan) {
    return (
      <View testID={testID}>
        <AppText style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }}>
          {t('care.followup.noPlan', locale)}
        </AppText>
      </View>
    );
  }

  const entries: AesTimelineEntry[] = getOrderedCareMilestones(plan).map(milestone => {
    const state = evaluateCareFollowUpMilestone(milestone, today);
    const dateLabel = milestone.target_date
      ? formatIsoDateForLocale(milestone.target_date, locale) ?? milestone.target_date
      : t('care.followup.dateUnknown', locale);
    const stateLabel = t(
      state === 'completed'
        ? 'care.milestone.completed'
        : state === 'due'
          ? 'care.followup.dueCount'
          : state === 'upcoming'
            ? 'care.followup.upcomingCount'
            : state === 'not_applicable'
              ? 'care.milestone.notApplicable'
              : milestone.status === 'deferred'
                ? 'care.milestone.deferred'
                : 'care.milestone.planned',
      locale,
    );
    return {
      id: `${plan.id}-${milestone.milestone_code}`,
      title: t(`care.milestone.${milestone.milestone_code}`, locale),
      subtitle: stateLabel,
      dateLabel,
      tone: state === 'completed'
        ? 'success'
        : state === 'due'
          ? 'warning'
          : state === 'upcoming'
            ? 'info'
            : 'neutral',
      icon: state === 'completed'
        ? 'check'
        : state === 'due'
          ? 'alert-circle'
          : state === 'upcoming'
            ? 'clock'
            : 'activity',
    };
  });

  if (entries.length === 0) {
    return (
      <View testID={testID}>
        <AppText style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }}>
          {t('care.followup.noMilestones', locale)}
        </AppText>
      </View>
    );
  }

  return (
    <View testID={`${testID}-section`}>
      <AppText
        variant="section"
        style={{ color: palette.textPrimary, textAlign: getLayoutTextAlign(direction), marginBottom: 8 }}
      >
        {t('care.followup.timelineTitle', locale)}
      </AppText>
      <AesEventTimeline items={entries} testID={testID} />
    </View>
  );
};

const styles = StyleSheet.create({
  summary: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    gap: 12,
  },
  segments: {
    width: '100%',
    minHeight: 48,
    gap: 4,
  },
  segment: {
    flex: 1,
    minWidth: 48,
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countGrid: {
    width: '100%',
    justifyContent: 'space-between',
    gap: 4,
  },
  countItem: {
    flex: 1,
    minWidth: 72,
    alignItems: 'center',
    gap: 2,
  },
});
