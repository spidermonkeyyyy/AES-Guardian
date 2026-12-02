import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { TrueFalseActivity } from '../activities';
import { useLocale } from '../../../localization';
import { ActivityChoice } from './ActivityChoice';
import { ActivityShell } from './ActivityShell';
import { activityText } from './activity-utils';

interface TrueFalseActivityRendererProps {
  activity: TrueFalseActivity;
  onSubmitted?: () => void;
}

export const TrueFalseActivityRenderer: React.FC<TrueFalseActivityRendererProps> = ({ activity, onSubmitted }) => {
  const locale = useLocale();
  const [selected, setSelected] = useState<boolean | null>(null);

  return (
    <ActivityShell
      activity={activity}
      locale={locale}
      canSubmit={selected !== null}
      evaluate={() => selected === activity.correctAnswer}
      resetSelection={() => setSelected(null)}
      onSubmitted={onSubmitted}
    >
      {(submitted) => (
        <View style={styles.options} accessibilityRole="radiogroup">
          <ActivityChoice
            label={activityText(activity.trueLabel, locale) ?? ''}
            selected={selected === true}
            onPress={() => setSelected(true)}
            disabled={submitted}
            testID={`academy-true-${activity.id}`}
          />
          <ActivityChoice
            label={activityText(activity.falseLabel, locale) ?? ''}
            selected={selected === false}
            onPress={() => setSelected(false)}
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
