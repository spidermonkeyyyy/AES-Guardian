import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { t, useLayoutDirection } from '../../../localization';
import type { AcademyLocale } from '../types';
import type { LocalizedText } from '../types';
import type { ActivityOptionFeedback as OptionFeedback } from '../activities';
import { getAcademyTextLayout } from '../usePublishedAcademy';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { activityText } from './activity-utils';

interface ActivityOptionFeedbackProps {
  feedback?: OptionFeedback[];
  selectedOptionIds: string[];
  options: Array<{ id: string; text: LocalizedText }>;
  locale: AcademyLocale;
}

export const ActivityOptionFeedback: React.FC<ActivityOptionFeedbackProps> = ({
  feedback,
  selectedOptionIds,
  options,
  locale,
}) => {
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const visible = (feedback ?? []).flatMap((entry) => {
    if (!selectedOptionIds.includes(entry.optionId)) return [];
    const explanationText = activityText(entry.explanation, locale);
    return explanationText ? [{ optionId: entry.optionId, explanationText }] : [];
  });
  if (visible.length === 0) return null;

  return (
    <View style={[styles.container, { borderColor: palette.primaryAction }]} accessibilityRole="summary">
      <AppText variant="label" style={getAcademyTextLayout(direction)}>
        {t('academy.feedback.answerSpecific', locale)}
      </AppText>
      {visible.map(({ optionId, explanationText }) => (
        <View key={optionId} style={styles.item}>
          <AppText variant="label" style={getAcademyTextLayout(direction)}>
            {activityText(options.find((option) => option.id === optionId)?.text, locale)}
          </AppText>
          <AppText style={[styles.explanation, getAcademyTextLayout(direction)]}>
            {explanationText}
          </AppText>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 10, paddingStart: 12, borderStartWidth: 2 },
  item: { gap: 4 },
  explanation: { lineHeight: 24 },
});
