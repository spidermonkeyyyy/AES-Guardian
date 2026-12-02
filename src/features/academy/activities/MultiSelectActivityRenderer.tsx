import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { MultiSelectActivity } from '../activities';
import { useLocale } from '../../../localization';
import { ActivityChoice } from './ActivityChoice';
import { ActivityShell } from './ActivityShell';
import { activityText, equalIdSets } from './activity-utils';
import { ActivityOptionFeedback } from './ActivityOptionFeedback';

interface MultiSelectActivityRendererProps {
  activity: MultiSelectActivity;
  onSubmitted?: () => void;
}

export const MultiSelectActivityRenderer: React.FC<MultiSelectActivityRendererProps> = ({ activity, onSubmitted }) => {
  const locale = useLocale();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const minimum = activity.minimumSelections ?? 1;
  const maximum = activity.maximumSelections ?? activity.options.length;

  const toggle = (id: string) => {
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
    >
      {(submitted) => (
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
              selectedOptionIds={selectedIds}
              options={activity.options}
              locale={locale}
            />
          ) : null}
        </View>
      )}
    </ActivityShell>
  );
};

const styles = StyleSheet.create({
  options: { gap: 10 },
});
