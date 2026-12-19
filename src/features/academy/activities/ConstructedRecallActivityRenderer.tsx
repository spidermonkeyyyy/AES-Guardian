import React, { useCallback, useEffect, useState } from 'react';
import {
  AppState,
  Keyboard,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AppText from '../../../components/AppText';
import { t, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { ConstructedRecallActivity } from '../activities';
import type { ActivitySubmissionContext } from '../learner-progress';
import { getAcademyTextLayout } from '../usePublishedAcademy';
import { activityText } from './activity-utils';
import { ActivityHintToggle } from './ActivityHintToggle';
import { FeedbackDetails } from './FeedbackDetails';

interface ConstructedRecallActivityRendererProps {
  activity: ConstructedRecallActivity;
  onAttempt?: () => void;
  onHintUsed?: () => void;
  onCompleted?: (context?: ActivitySubmissionContext) => void;
}

export const ConstructedRecallActivityRenderer: React.FC<ConstructedRecallActivityRendererProps> = ({
  activity,
  onAttempt,
  onHintUsed,
  onCompleted,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const isFocused = useIsFocused();
  const [response, setResponse] = useState('');
  const [modelVisible, setModelVisible] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [hintUsedInAttempt, setHintUsedInAttempt] = useState(false);

  const clearResponse = useCallback(() => {
    setResponse('');
    setModelVisible(false);
    setHintVisible(false);
    setHintUsedInAttempt(false);
    Keyboard.dismiss();
  }, []);

  useEffect(() => {
    if (!isFocused) clearResponse();
  }, [clearResponse, isFocused]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') clearResponse();
    });
    return () => subscription.remove();
  }, [clearResponse]);

  const modelAnswer = activityText(activity.modelAnswer, locale);
  if (!modelAnswer) {
    return (
      <View accessibilityRole="alert" style={styles.unavailable}>
        <AppText>{t('academy.activity.unavailable', locale)}</AppText>
      </View>
    );
  }

  const comparisonGuidance = activity.comparisonGuidance
    ? activityText(activity.comparisonGuidance, locale)
    : undefined;
  const reflectionPrompt = activity.reflectionPrompt
    ? activityText(activity.reflectionPrompt, locale)
    : undefined;
  const feedbackText = activity.feedback ? activityText(activity.feedback, locale) : undefined;
  const hintText = activity.hint ? activityText(activity.hint, locale) : undefined;
  const toggleHint = () => {
    const nextVisible = !hintVisible;
    setHintVisible(nextVisible);
    if (nextVisible && !modelVisible) {
      setHintUsedInAttempt(true);
      onHintUsed?.();
    }
  };

  const textLayout = getAcademyTextLayout(direction);

  return (
    <View style={[styles.container, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
      <AppText style={[styles.prompt, { color: palette.textPrimary }, textLayout]}>
        {activityText(activity.prompt, locale)}
      </AppText>
      <ActivityHintToggle
        activityId={activity.id}
        hintText={hintText}
        visible={hintVisible}
        onToggle={toggleHint}
      />
      <AppText style={[styles.label, { color: palette.textPrimary }, textLayout]}>
        {t('academy.constructedRecall.responseLabel', locale)}
      </AppText>
      <TextInput
        accessibilityLabel={t('academy.constructedRecall.responseLabel', locale)}
        accessibilityHint={t('academy.constructedRecall.privacy', locale)}
        autoCorrect={false}
        autoCapitalize="sentences"
        autoComplete="off"
        importantForAutofill="no"
        maxLength={2000}
        multiline
        onChangeText={(text) => {
          setResponse(text);
          onAttempt?.();
        }}
        onSubmitEditing={() => Keyboard.dismiss()}
        placeholder={t('academy.constructedRecall.placeholder', locale)}
        placeholderTextColor={palette.textSecondary}
        returnKeyType="done"
        scrollEnabled={false}
        spellCheck={false}
        style={[
          styles.input,
          {
            backgroundColor: palette.canvas,
            borderColor: palette.borderSubdued,
            color: palette.textPrimary,
            textAlign: direction === 'rtl' ? 'right' : 'left',
            writingDirection: direction,
          },
        ]}
        textContentType="none"
        textAlignVertical="top"
        value={response}
        testID={`academy-constructed-recall-input-${activity.id}`}
      />
      <AppText style={[styles.privacy, { color: palette.textSecondary }, textLayout]}>
        {t('academy.constructedRecall.privacy', locale)}
      </AppText>
      {!modelVisible ? (
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => {
            setModelVisible(true);
            Keyboard.dismiss();
            onAttempt?.();
            onCompleted?.({ hintUsed: hintUsedInAttempt });
          }}
          style={[styles.button, { backgroundColor: palette.primaryAction }]}
          testID={`academy-constructed-recall-reveal-${activity.id}`}
        >
          <AppText style={[styles.buttonText, { color: palette.textInverse }, textLayout]}>
            {t('academy.constructedRecall.reveal', locale)}
          </AppText>
        </TouchableOpacity>
      ) : (
        <View
          accessibilityRole="summary"
          style={[styles.model, { backgroundColor: palette.canvas, borderColor: palette.borderSubdued }]}
          testID={`academy-constructed-recall-model-${activity.id}`}
        >
          <AppText style={[styles.label, { color: palette.textPrimary }, textLayout]}>
            {t('academy.constructedRecall.modelAnswer', locale)}
          </AppText>
          <AppText style={[styles.body, { color: palette.textPrimary }, textLayout]}>
            {modelAnswer}
          </AppText>
          {comparisonGuidance ? (
            <View style={styles.modelSection} testID={`academy-constructed-recall-comparison-${activity.id}`}>
              <AppText variant="label" style={[{ color: palette.primaryAction }, textLayout]}>
                {t('academy.constructedRecall.comparisonLabel', locale)}
              </AppText>
              <AppText style={[styles.body, { color: palette.textPrimary }, textLayout]}>
                {comparisonGuidance}
              </AppText>
            </View>
          ) : null}
          {reflectionPrompt ? (
            <View
              style={[styles.reflectionSection, { borderColor: palette.primaryAction }]}
              testID={`academy-constructed-recall-reflection-${activity.id}`}
            >
              <AppText variant="label" style={[{ color: palette.textSecondary }, textLayout]}>
                {t('academy.constructedRecall.reflectionLabel', locale)}
              </AppText>
              <AppText style={[styles.body, { color: palette.textSecondary }, textLayout]}>
                {reflectionPrompt}
              </AppText>
            </View>
          ) : null}
          {feedbackText ? (
            <AppText
              style={[styles.body, { color: palette.textSecondary }, textLayout]}
              testID={`academy-constructed-recall-feedback-summary-${activity.id}`}
            >
              {feedbackText}
            </AppText>
          ) : null}
          <FeedbackDetails
            feedback={activity.feedbackSpec}
            locale={locale}
            testIDPrefix={`academy-constructed-recall-feedback-${activity.id}`}
          />
          <TouchableOpacity
            accessibilityRole="button"
            onPress={clearResponse}
            style={[styles.button, { backgroundColor: palette.primaryAction }]}
            testID={`academy-constructed-recall-reset-${activity.id}`}
          >
            <AppText style={[styles.buttonText, { color: palette.textInverse }, textLayout]}>
              {t('academy.constructedRecall.retry', locale)}
            </AppText>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 12 },
  unavailable: { borderWidth: 1, borderRadius: 14, padding: 18, minHeight: 48, justifyContent: 'center' },
  prompt: { fontSize: 16, lineHeight: 24 },
  label: { fontSize: 15, fontWeight: '600', lineHeight: 22 },
  input: { borderWidth: 1, borderRadius: 10, minHeight: 112, padding: 12, fontSize: 16, lineHeight: 24 },
  privacy: { fontSize: 13, lineHeight: 19 },
  button: { minHeight: 48, borderRadius: 10, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 14 },
  buttonText: { fontSize: 15, fontWeight: '600', textAlign: 'center' },
  model: { borderWidth: 1, borderRadius: 10, padding: 12, gap: 10 },
  modelSection: { gap: 4 },
  reflectionSection: { borderStartWidth: 2, paddingStart: 10, gap: 4 },
  body: { fontSize: 15, lineHeight: 23 },
});
