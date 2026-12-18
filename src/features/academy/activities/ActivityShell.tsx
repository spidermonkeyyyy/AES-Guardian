import React, { ReactNode, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { AesButton } from '../../aes-guardian/components';
import { getLayoutTextAlign, t, useLayoutDirection, useLocale } from '../../../localization';
import type { AcademyActivity, ConstructedRecallActivity, ScenarioBranchActivity } from '../activities';
import type { ActivitySubmissionContext } from '../learner-progress';
import type { AcademyLocale } from '../types';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { activityText } from './activity-utils';
import { ActivityHintToggle } from './ActivityHintToggle';
import { FeedbackDetails } from './FeedbackDetails';
import { SanadFeedbackIndicator } from '../../../components/SanadFeedbackIndicator';

interface ActivityShellProps {
  activity: Exclude<AcademyActivity, ConstructedRecallActivity | ScenarioBranchActivity>;
  locale: AcademyLocale;
  children: (submitted: boolean, correct: boolean | null) => ReactNode;
  canSubmit: boolean;
  evaluate: () => boolean;
  resetSelection: () => void;
  onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void;
  onHintUsed?: () => void;
  additionalInstruction?: string;
  correctAnswerLines?: string[];
}

export const ActivityShell: React.FC<ActivityShellProps> = ({
  activity,
  locale,
  children,
  canSubmit,
  evaluate,
  resetSelection,
  onSubmitted,
  onHintUsed,
  additionalInstruction,
  correctAnswerLines,
}) => {
  const direction = useLayoutDirection();
  const selectedLocale = useLocale();
  const palette = useAesThemePalette();
  const [result, setResult] = useState<boolean | null>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [hintUsedInAttempt, setHintUsedInAttempt] = useState(false);
  const previousActivityId = useRef(activity.id);

  useEffect(() => {
    if (previousActivityId.current !== activity.id) {
      previousActivityId.current = activity.id;
      setResult(null);
      setHintVisible(false);
      setHintUsedInAttempt(false);
    }
  }, [activity.id]);

  const submitted = result !== null;
  const retryAllowed = activity.retryPolicy?.allowRetry === true;
  const prompt = activityText(activity.prompt, locale);
  const hintText = activity.hint ? activityText(activity.hint, locale) : undefined;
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
    const correct = evaluate();
    setResult(correct);
    onSubmitted?.(correct, { hintUsed: hintUsedInAttempt });
  };

  const toggleHint = () => {
    const nextVisible = !hintVisible;
    setHintVisible(nextVisible);
    if (nextVisible && !submitted) {
      setHintUsedInAttempt(true);
      onHintUsed?.();
    }
  };

  const feedback = activityText(activity.feedback, locale);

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
      <ActivityHintToggle
        activityId={activity.id}
        hintText={hintText}
        visible={hintVisible}
        onToggle={toggleHint}
      />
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
          <SanadFeedbackIndicator
            variant={result ? 'success' : 'info'}
            accessibilityLabel={
              result
                ? t('academy.activity.correct', selectedLocale)
                : t('academy.activity.incorrect', selectedLocale)
            }
            trigger={1}
            size={48}
            testID={`academy-activity-feedback-motion-${activity.id}`}
          />
          <AppText variant="label" style={textStyle(direction)}>
            {result
              ? t('academy.activity.correct', selectedLocale)
              : t('academy.activity.incorrect', selectedLocale)}
          </AppText>
          {feedback ? <AppText style={[styles.feedbackText, textStyle(direction)]}>{feedback}</AppText> : null}
          <FeedbackDetails
            feedback={activity.feedbackSpec}
            locale={locale}
            includeDistractorExplanation={result === false}
            testIDPrefix={`academy-activity-feedback-${activity.id}`}
          />
          {result === false && correctAnswerLines && correctAnswerLines.length > 0 ? (
            <View
              style={[styles.answerReview, { borderColor: palette.borderSubdued }]}
              testID={`academy-answer-review-${activity.id}`}
            >
              <AppText variant="label" style={textStyle(direction)}>
                {t('academy.activity.expectedAnswer', selectedLocale)}
              </AppText>
              {correctAnswerLines.map((line, index) => (
                <AppText
                  key={`${activity.id}-answer-${index}`}
                  style={[styles.feedbackText, textStyle(direction)]}
                  testID={`academy-answer-review-${activity.id}-line-${index}`}
                >
                  {line}
                </AppText>
              ))}
            </View>
          ) : null}
          {retryAllowed ? (
            <AesButton
              title={t('academy.activity.retry', selectedLocale)}
              onPress={() => {
                resetSelection();
                setResult(null);
                setHintVisible(false);
                setHintUsedInAttempt(false);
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
  answerReview: { borderStartWidth: 1, paddingStart: 14, gap: 6 },
});
