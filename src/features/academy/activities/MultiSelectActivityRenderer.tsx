import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { MultiSelectActivity } from '../activities';
import { useLocale } from '../../../localization';
import { ActivityChoice } from './ActivityChoice';
import { ActivityShell } from './ActivityShell';
import { activityText, equalIdSets, getCorrectAnswerLines } from './activity-utils';
import { ActivityOptionFeedback } from './ActivityOptionFeedback';
import type { ActivitySubmissionContext } from '../learner-progress';

interface MultiSelectActivityRendererProps {
  activity: MultiSelectActivity;
  onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void;
  onAttempt?: () => void;
  onHintUsed?: () => void;
}

export const MultiSelectActivityRenderer: React.FC<MultiSelectActivityRendererProps> = ({
  activity,
  onSubmitted,
  onAttempt,
  onHintUsed,
}) => {
  const locale = useLocale();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    setSelectedIds([]);
  }, [activity.id]);
  const minimum = activity.minimumSelections ?? 1;
  const maximum = activity.maximumSelections ?? activity.options.length;

  const toggle = (id: string) => {
    onAttempt?.();
    setSelectedIds((current) => {
      if (current.includes(id)) return current.filter((selectedId) => selectedId !== id);
      if (current.length >= maximum) return current;
      return [...current, id];
    });
  };

  return (
    <ActivityShell
      activity={activity}
      locale={locale}
      canSubmit={selectedIds.length >= minimum}
      evaluate={() => equalIdSets(selectedIds, activity.correctOptionIds)}
      resetSelection={() => setSelectedIds([])}
      onSubmitted={onSubmitted}
      onHintUsed={onHintUsed}
      correctAnswerLines={getCorrectAnswerLines(activity, locale)}
    >
      {(submitted, correct) => {
        const feedbackOptionIds = submitted && correct === false
          ? [...new Set([...selectedIds, ...activity.correctOptionIds])]
          : selectedIds;
        return (
          <View style={styles.options}>
            {activity.options.map((option) => {
              const selected = selectedIds.includes(option.id);
              return (
                <ActivityChoice
                  key={option.id}
                  accessibilityRole="checkbox"
                  label={activityText(option.text, locale) ?? ''}
                  selected={selected}
                  onPress={() => toggle(option.id)}
                  disabled={submitted || (!selected && selectedIds.length >= maximum)}
                  testID={`academy-multi-option-${activity.id}-${option.id}`}
                />
              );
            })}
            {submitted ? (
              <ActivityOptionFeedback
                feedback={activity.optionFeedback}
                selectedOptionIds={feedbackOptionIds}
                options={activity.options}
                locale={locale}
              />
            ) : null}
          </View>
        );
      }}
    </ActivityShell>
  );
};

const styles = StyleSheet.create({
  options: { gap: 10 },
});
