import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { t, useLayoutDirection, useLocale } from '../../../localization';
import type { MatchingActivity } from '../activities';
import { getAcademyTextLayout } from '../usePublishedAcademy';
import { ActivityChoice } from './ActivityChoice';
import { ActivityShell } from './ActivityShell';
import { activityText, getCorrectAnswerLines, isCorrectMatching } from './activity-utils';
import type { ActivitySubmissionContext } from '../learner-progress';

interface MatchingActivityRendererProps {
  activity: MatchingActivity;
  onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void;
  onAttempt?: () => void;
  onHintUsed?: () => void;
}

export const MatchingActivityRenderer: React.FC<MatchingActivityRendererProps> = ({
  activity,
  onSubmitted,
  onAttempt,
  onHintUsed,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const [pairs, setPairs] = useState<Record<string, string>>({});

  useEffect(() => {
    setPairs({});
  }, [activity.id]);

  const pair = (leftId: string, rightId: string) => {
    onAttempt?.();
    setPairs((current) => ({ ...current, [leftId]: rightId }));
  };
  const isRightOptionUnavailable = (leftId: string, rightId: string) =>
    activity.pairingPolicy === 'one_to_one' &&
    Object.entries(pairs).some(([pairedLeftId, pairedRightId]) =>
      pairedLeftId !== leftId && pairedRightId === rightId);

  const pairingInstruction = activity.pairingPolicy === 'one_to_one'
    ? t('academy.activity.matchingOneToOne', locale)
    : activity.pairingPolicy === 'right_reuse_allowed'
      ? t('academy.activity.matchingReuseAllowed', locale)
      : undefined;

  return (
    <ActivityShell
      activity={activity}
      locale={locale}
      canSubmit={activity.leftItems.every((item) => pairs[item.id] !== undefined)}
      evaluate={() => isCorrectMatching(pairs, activity)}
      resetSelection={() => setPairs({})}
      onSubmitted={onSubmitted}
      onHintUsed={onHintUsed}
      additionalInstruction={pairingInstruction}
      correctAnswerLines={getCorrectAnswerLines(activity, locale)}
    >
      {(submitted) => (
        <View style={styles.groups}>
          {activity.leftItems.map((left) => {
            const leftText = activityText(left.text, locale) ?? '';
            return (
              <View key={left.id} style={styles.group}>
                <AppText variant="label" style={getAcademyTextLayout(direction)}>
                  {t('academy.activity.matchWith', locale)}: {leftText}
                </AppText>
                <View style={styles.options}>
                  {activity.rightItems.map((right) => {
                    const rightText = activityText(right.text, locale) ?? '';
                    return (
                      <ActivityChoice
                        key={right.id}
                        accessibilityLabel={`${leftText}: ${rightText}`}
                        label={rightText}
                        selected={pairs[left.id] === right.id}
                        onPress={() => pair(left.id, right.id)}
                        disabled={submitted || isRightOptionUnavailable(left.id, right.id)}
                        testID={`academy-match-${activity.id}-${left.id}-${right.id}`}
                      />
                    );
                  })}
                </View>
              </View>
            );
          })}
        </View>
      )}
    </ActivityShell>
  );
};

const styles = StyleSheet.create({
  groups: { gap: 18 },
  group: { gap: 10 },
  options: { gap: 8 },
});
