import React, { ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { AesButton } from '../../aes-guardian/components';
import { getLayoutTextAlign, t, useLayoutDirection, useLocale } from '../../../localization';
import type { AcademyActivity } from '../activities';
import type { AcademyLocale } from '../types';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { activityText } from './activity-utils';

interface ActivityShellProps {
  activity: AcademyActivity;
  locale: AcademyLocale;
  children: (submitted: boolean, correct: boolean | null) => ReactNode;
  canSubmit: boolean;
  evaluate: () => boolean;
  resetSelection: () => void;
  onSubmitted?: () => void;
  additionalInstruction?: string;
}

const FEEDBACK_FIELDS = [
  'outcome',
  'rationale',
  'distractorExplanation',
  'clinicalBoundary',
  'retryGuidance',
] as const;

export const ActivityShell: React.FC<ActivityShellProps> = ({
  activity,
  locale,
  children,
  canSubmit,
  evaluate,
  resetSelection,
  onSubmitted,
  additionalInstruction,
}) => {
  const direction = useLayoutDirection();
  const selectedLocale = useLocale();
  const palette = useAesThemePalette();
  const [result, setResult] = useState<boolean | null>(null);
  const submitted = result !== null;
  const retryAllowed = activity.type !== 'scenario_branch' &&
    activity.retryPolicy?.allowRetry === true;
  const prompt = activityText(activity.prompt, locale);
  const instructions = activity.instructions
    ? activityText(activity.instructions, locale)
    : activity.type === 'multi_select'
      ? t('academy.activity.multiSelectHint', selectedLocale)
      : undefined;
  const selectionBounds = activity.type === 'multi_select'
    ? {
      minimum: activity.minimumSelections ?? 1,
      maximum: activity.maximumSelections ?? activity.options.length,
      total: activity.options.length,
    }
    : undefined;
  const selectionRequirement = selectionBounds &&
      (selectionBounds.minimum > 1 || selectionBounds.maximum < selectionBounds.total)
    ? selectionBounds.minimum === selectionBounds.maximum
      ? t('academy.activity.selectExactly', selectedLocale).replace('{count}', String(selectionBounds.minimum))
      : t('academy.activity.selectRange', selectedLocale)
        .replace('{minimum}', String(selectionBounds.minimum))
        .replace('{maximum}', String(selectionBounds.maximum))
    : undefined;

  const submit = () => {
    if (submitted || !canSubmit) return;
    setResult(evaluate());
    onSubmitted?.();
  };

  const feedback = activityText(activity.feedback, locale);
  const structuredFeedback = FEEDBACK_FIELDS.flatMap((field) => {
    if (field === 'distractorExplanation' && result === true) return [];
    const text = activity.feedbackSpec?.[field]?.[locale]?.trim();
    return text ? [{ field, text }] : [];
  });

  return (
    <View
      style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
      testID={`academy-activity-${activity.id}`}
    >
      <AppText accessibilityRole="header" variant="section" style={textStyle(direction)}>
        {prompt}
      </AppText>
      {instructions ? (
        <AppText tone="secondary" style={[styles.instructions, textStyle(direction)]}>
          {instructions}
        </AppText>
      ) : null}
      {selectionRequirement ? (
        <AppText tone="secondary" style={[styles.instructions, textStyle(direction)]}>
          {selectionRequirement}
        </AppText>
      ) : null}
      {additionalInstruction ? (
        <AppText tone="secondary" style={[styles.instructions, textStyle(direction)]}>
          {additionalInstruction}
        </AppText>
      ) : null}
      {children(submitted, result)}
      {!submitted ? (
        <AesButton
          title={t('academy.activity.submit', selectedLocale)}
          onPress={submit}
          disabled={!canSubmit}
          testID={`academy-activity-submit-${activity.id}`}
        />
      ) : (
        <View
          style={[styles.feedback, { borderColor: result ? palette.banners.success.border : palette.banners.info.border }]}
          accessibilityRole="alert"
          testID={`academy-activity-feedback-${activity.id}`}
        >
          <AppText variant="label" style={textStyle(direction)}>
            {result
              ? t('academy.activity.correct', selectedLocale)
              : t('academy.activity.incorrect', selectedLocale)}
          </AppText>
          {feedback ? <AppText style={[styles.feedbackText, textStyle(direction)]}>{feedback}</AppText> : null}
          {structuredFeedback.map(({ field, text }) => (
            <AppText key={field} style={[styles.feedbackText, textStyle(direction)]}>
              {text}
            </AppText>
          ))}
          {retryAllowed ? (
            <AesButton
              title={t('academy.activity.retry', selectedLocale)}
              onPress={() => {
                resetSelection();
                setResult(null);
              }}
              variant="outline"
              testID={`academy-activity-retry-${activity.id}`}
            />
          ) : null}
        </View>
      )}
    </View>
  );
};

function textStyle(direction: 'ltr' | 'rtl') {
  return {
    textAlign: getLayoutTextAlign(direction),
    writingDirection: direction,
  } as const;
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 16, padding: 18, gap: 14 },
  instructions: { lineHeight: 24 },
  feedback: { borderStartWidth: 3, paddingStart: 14, gap: 10 },
  feedbackText: { lineHeight: 24 },
});
