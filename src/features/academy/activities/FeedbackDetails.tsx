import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { t, useLayoutDirection } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { AcademyLocale, FeedbackSpec } from '../types';
import { getAcademyTextLayout } from '../usePublishedAcademy';
import { activityText } from './activity-utils';

const FEEDBACK_FIELDS = [
  ['outcome', 'academy.feedback.outcome'],
  ['rationale', 'academy.feedback.rationale'],
  ['distractorExplanation', 'academy.feedback.answerExplanation'],
  ['correctiveTakeaway', 'academy.feedback.takeaway'],
  ['clinicalBoundary', 'academy.feedback.boundary'],
  ['retryGuidance', 'academy.feedback.nextStep'],
] as const;

interface FeedbackDetailsProps {
  feedback?: FeedbackSpec | null;
  locale: AcademyLocale;
  includeDistractorExplanation?: boolean;
  testIDPrefix: string;
}

export const FeedbackDetails: React.FC<FeedbackDetailsProps> = ({
  feedback,
  locale,
  includeDistractorExplanation = true,
  testIDPrefix,
}) => {
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const details = FEEDBACK_FIELDS.flatMap(([field, labelKey]) => {
    if (!feedback || (field === 'distractorExplanation' && !includeDistractorExplanation)) return [];
    const text = activityText(feedback[field], locale);
    return text ? [{ field, labelKey, text }] : [];
  });
  if (details.length === 0) return null;

  return (
    <View style={styles.container} accessibilityRole="summary" testID={`${testIDPrefix}-details`}>
      {details.map(({ field, labelKey, text }) => {
        const isBoundary = field === 'clinicalBoundary';
        const isTakeaway = field === 'correctiveTakeaway';
        return (
          <View
            key={field}
            style={[
              styles.item,
              isBoundary && [styles.boundaryItem, { borderColor: palette.banners.warning.border }],
            ]}
          >
            <AppText
              variant="label"
              style={[
                isBoundary && { color: palette.banners.warning.text },
                isTakeaway && { color: palette.primaryAction },
                getAcademyTextLayout(direction),
              ]}
            >
              {t(labelKey, locale)}
            </AppText>
            <AppText
              style={[styles.text, getAcademyTextLayout(direction)]}
              testID={`${testIDPrefix}-${field}`}
            >
              {text}
            </AppText>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 10 },
  item: { gap: 3 },
  boundaryItem: { borderStartWidth: 2, paddingStart: 10 },
  text: { lineHeight: 24 },
});
