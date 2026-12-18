import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { McqActivity } from '../activities';
import { activityText, getCorrectAnswerLines } from './activity-utils';
import { ActivityChoice } from './ActivityChoice';
import { ActivityShell } from './ActivityShell';
import { useLocale } from '../../../localization';
import { ActivityOptionFeedback } from './ActivityOptionFeedback';
import type { ActivitySubmissionContext } from '../learner-progress';

interface McqActivityRendererProps {
  activity: McqActivity;
  onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void;
  onAttempt?: () => void;
  onHintUsed?: () => void;
}

export const McqActivityRenderer: React.FC<McqActivityRendererProps> = ({
  activity,
  onSubmitted,
  onAttempt,
  onHintUsed,
}) => {
  const locale = useLocale();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedId(null);
  }, [activity.id]);

  return (
    <ActivityShell
      activity={activity}
      locale={locale}
      canSubmit={selectedId !== null}
      evaluate={() => selectedId === activity.correctOptionId}
      resetSelection={() => setSelectedId(null)}
      onSubmitted={onSubmitted}
      onHintUsed={onHintUsed}
      correctAnswerLines={getCorrectAnswerLines(activity, locale)}
    >
      {(submitted) => (
        <>
          <View style={styles.options} accessibilityRole="radiogroup">
            {activity.options.map((option) => (
              <ActivityChoice
                key={option.id}
                label={activityText(option.text, locale) ?? ''}
                selected={selectedId === option.id}
                onPress={() => {
                  onAttempt?.();
                  setSelectedId(option.id);
                }}
                disabled={submitted}
                testID={`academy-option-${activity.id}-${option.id}`}
              />
            ))}
          </View>
          {submitted && selectedId ? (
            <ActivityOptionFeedback
              feedback={activity.optionFeedback}
              selectedOptionIds={[selectedId]}
              options={activity.options}
              locale={locale}
            />
          ) : null}
        </>
      )}
    </ActivityShell>
  );
};

const styles = StyleSheet.create({
  options: { gap: 10 },
});
