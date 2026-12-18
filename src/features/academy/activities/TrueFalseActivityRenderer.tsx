import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { TrueFalseActivity } from '../activities';
import { useLocale } from '../../../localization';
import { ActivityChoice } from './ActivityChoice';
import { ActivityShell } from './ActivityShell';
import { activityText, getCorrectAnswerLines } from './activity-utils';
import type { ActivitySubmissionContext } from '../learner-progress';

interface TrueFalseActivityRendererProps {
  activity: TrueFalseActivity;
  onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void;
  onAttempt?: () => void;
  onHintUsed?: () => void;
}

export const TrueFalseActivityRenderer: React.FC<TrueFalseActivityRendererProps> = ({
  activity,
  onSubmitted,
  onAttempt,
  onHintUsed,
}) => {
  const locale = useLocale();
  const [selected, setSelected] = useState<boolean | null>(null);

  useEffect(() => {
    setSelected(null);
  }, [activity.id]);

  return (
    <ActivityShell
      activity={activity}
      locale={locale}
      canSubmit={selected !== null}
      evaluate={() => selected === activity.correctAnswer}
      resetSelection={() => setSelected(null)}
      onSubmitted={onSubmitted}
      onHintUsed={onHintUsed}
      correctAnswerLines={getCorrectAnswerLines(activity, locale)}
    >
      {(submitted) => (
        <View style={styles.options} accessibilityRole="radiogroup">
          <ActivityChoice
            label={activityText(activity.trueLabel, locale) ?? ''}
            selected={selected === true}
            onPress={() => {
              onAttempt?.();
              setSelected(true);
            }}
            disabled={submitted}
            testID={`academy-true-${activity.id}`}
          />
          <ActivityChoice
            label={activityText(activity.falseLabel, locale) ?? ''}
            selected={selected === false}
            onPress={() => {
              onAttempt?.();
              setSelected(false);
            }}
            disabled={submitted}
            testID={`academy-false-${activity.id}`}
          />
        </View>
      )}
    </ActivityShell>
  );
};

const styles = StyleSheet.create({
  options: { gap: 10 },
});
