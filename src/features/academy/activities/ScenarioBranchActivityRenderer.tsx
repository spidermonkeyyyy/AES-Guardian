import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '../../../components/AppText';
import { AesButton } from '../../aes-guardian/components';
import {
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type {
  ScenarioBranchActivity,
  ScenarioChoice,
  ScenarioNode,
} from '../activities';
import type { FeedbackSpec } from '../types';
import type { ActivitySubmissionContext } from '../learner-progress';
import { activityText } from './activity-utils';
import { ActivityHintToggle } from './ActivityHintToggle';
import { FeedbackDetails } from './FeedbackDetails';

interface ScenarioBranchActivityRendererProps {
  activity: ScenarioBranchActivity;
  onAttempt?: () => void;
  onHintUsed?: () => void;
  onCompleted?: (context?: ActivitySubmissionContext) => void;
}

interface ScenarioVisit {
  nodeId: string;
  choiceId: string;
}

export const ScenarioBranchActivityRenderer: React.FC<ScenarioBranchActivityRendererProps> = ({
  activity,
  onAttempt,
  onHintUsed,
  onCompleted,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const nodes = activity.nodes ?? [];
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const [currentNodeId, setCurrentNodeId] = useState(activity.initialNodeId ?? '');
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [visits, setVisits] = useState<ScenarioVisit[]>([]);
  const [transitionFeedback, setTransitionFeedback] = useState<FeedbackSpec | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [runtimeInvalid, setRuntimeInvalid] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [hintUsedInAttempt, setHintUsedInAttempt] = useState(false);
  const advancing = useRef(false);
  const currentNodeIdRef = useRef(currentNodeId);
  currentNodeIdRef.current = currentNodeId;

  useEffect(() => {
    setCurrentNodeId(activity.initialNodeId ?? '');
    setSelectedChoiceId(null);
    setVisits([]);
    setTransitionFeedback(null);
    setReviewing(false);
    setRuntimeInvalid(false);
    setHintVisible(false);
    setHintUsedInAttempt(false);
    advancing.current = false;
  }, [activity.id, activity.initialNodeId]);

  useEffect(() => {
    advancing.current = false;
  }, [currentNodeId]);

  const currentNode = nodesById.get(currentNodeId);
  const prompt = activityText(activity.prompt, locale);
  const scenarioLabel = activityText(activity.scenarioLabel, locale);
  const hintText = activity.hint ? activityText(activity.hint, locale) : undefined;

  const confirmChoice = (node: ScenarioNode, choice: ScenarioChoice) => {
    if (advancing.current ||
        currentNodeIdRef.current !== node.id ||
        selectedChoiceId !== choice.id) return;
    const destination = nodesById.get(choice.nextNodeId);
    if (!destination) {
      setRuntimeInvalid(true);
      return;
    }

    advancing.current = true;
    onAttempt?.();
    if (destination.terminal) onCompleted?.({ hintUsed: hintUsedInAttempt });
    setVisits((previous) => [...previous, { nodeId: node.id, choiceId: choice.id }]);
    setTransitionFeedback(choice.feedback);
    setSelectedChoiceId(null);
    setReviewing(false);
    setCurrentNodeId(destination.id);
  };

  const selectChoice = (node: ScenarioNode, choiceId: string) => {
    if (!advancing.current && currentNodeIdRef.current === node.id) {
      setSelectedChoiceId(choiceId);
    }
  };

  const retryAllowed = activity.retryPolicy?.allowRetry === true;
  const restart = () => {
    setCurrentNodeId(activity.initialNodeId ?? '');
    setSelectedChoiceId(null);
    setVisits([]);
    setTransitionFeedback(null);
    setReviewing(false);
    setRuntimeInvalid(false);
    setHintVisible(false);
    setHintUsedInAttempt(false);
    advancing.current = false;
  };

  if (runtimeInvalid || !currentNode) {
    return (
      <View
        style={[styles.unavailable, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
        accessibilityRole="alert"
        testID={`academy-activity-unavailable-${activity.id}`}
      >
        <AppText style={getTextLayout(direction)}>
          {t('academy.activity.unavailable', locale)}
        </AppText>
      </View>
    );
  }

  const completed = Boolean(currentNode.terminal);
  const step = visits.length + 1;

  return (
    <View
      style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
      testID={`academy-activity-${activity.id}`}
    >
      {scenarioLabel ? (
        <AppText accessibilityRole="header" variant="section" style={getTextLayout(direction)}>
          {scenarioLabel}
        </AppText>
      ) : null}
      {prompt ? (
        <AppText style={[styles.prompt, getTextLayout(direction)]}>
          {prompt}
        </AppText>
      ) : null}
      <AppText
        accessibilityRole="summary"
        tone="secondary"
        style={getTextLayout(direction)}
        testID={`academy-scenario-step-${activity.id}`}
      >
        {t('academy.scenario.step', locale).replace('{step}', String(step))}
      </AppText>
      <AppText accessibilityRole="header" variant="card" style={getTextLayout(direction)}>
        {activityText(currentNode.text, locale)}
      </AppText>
      <ActivityHintToggle
        activityId={activity.id}
        hintText={hintText}
        visible={hintVisible}
        onToggle={() => {
          const nextVisible = !hintVisible;
          setHintVisible(nextVisible);
          if (nextVisible && !completed) {
            setHintUsedInAttempt(true);
            onHintUsed?.();
          }
        }}
      />

      {transitionFeedback ? (
        <View
          style={[styles.feedback, { borderColor: palette.banners.info.border }]}
          accessibilityRole="summary"
          testID={`academy-scenario-feedback-${activity.id}`}
        >
          <FeedbackDetails
            feedback={transitionFeedback}
            locale={locale}
            testIDPrefix={`academy-scenario-feedback-${activity.id}`}
          />
        </View>
      ) : null}

      {!completed ? (
        <>
          <AppText tone="secondary" style={[styles.instructions, getTextLayout(direction)]}>
            {activity.instructions
              ? activityText(activity.instructions, locale)
              : t('academy.scenario.instructions', locale)}
          </AppText>
          <View accessibilityRole="radiogroup">
            {currentNode.choices.map((choice) => {
              const selected = selectedChoiceId === choice.id;
              return (
                <TouchableOpacity
                  key={choice.id}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={activityText(choice.text, locale)}
                  onPress={() => selectChoice(currentNode, choice.id)}
                  style={[
                    styles.choice,
                    {
                      borderColor: selected ? palette.primaryAction : palette.borderSubdued,
                      backgroundColor: selected ? palette.surfaceSubdued : palette.surface,
                    },
                  ]}
                  testID={`academy-scenario-choice-${activity.id}-${choice.id}`}
                >
                  <AppText style={getTextLayout(direction)}>
                    {activityText(choice.text, locale)}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>
          {selectedChoiceId ? (
            <AesButton
              title={t('academy.scenario.confirm', locale)}
              onPress={() => {
                const choice = currentNode.choices.find(({ id }) => id === selectedChoiceId);
                if (choice) confirmChoice(currentNode, choice);
                else setRuntimeInvalid(true);
              }}
              testID={`academy-scenario-confirm-${activity.id}`}
            />
          ) : null}
        </>
      ) : (
        <View
          style={[styles.completion, { borderColor: palette.banners.info.border }]}
          accessibilityRole="summary"
          testID={`academy-scenario-complete-${activity.id}`}
        >
          <AppText accessibilityRole="header" variant="label" style={getTextLayout(direction)}>
            {t('academy.scenario.complete', locale)}
          </AppText>
          {currentNode.terminal?.debrief ? (
            <AppText style={[styles.feedbackText, getTextLayout(direction)]}>
              {activityText(currentNode.terminal.debrief, locale)}
            </AppText>
          ) : null}
          {activityText(activity.feedback, locale) ? (
            <AppText style={[styles.feedbackText, getTextLayout(direction)]}>
              {activityText(activity.feedback, locale)}
            </AppText>
          ) : null}
          <FeedbackDetails
            feedback={activity.feedbackSpec}
            locale={locale}
            testIDPrefix={`academy-scenario-summary-feedback-${activity.id}`}
          />
          <AesButton
            title={t('academy.scenario.review', locale)}
            onPress={() => setReviewing((previous) => !previous)}
            variant="outline"
            testID={`academy-scenario-review-${activity.id}`}
          />
          {retryAllowed ? (
            <AesButton
              title={t('academy.activity.retry', locale)}
              onPress={restart}
              variant="outline"
              testID={`academy-scenario-retry-${activity.id}`}
            />
          ) : null}
        </View>
      )}

      {completed && reviewing ? (
        <View
          style={[styles.review, { borderColor: palette.borderSubdued }]}
          accessibilityRole="summary"
          testID={`academy-scenario-path-${activity.id}`}
        >
          {visits.map((visit, index) => {
            const node = nodesById.get(visit.nodeId);
            const choice = node?.choices.find(({ id }) => id === visit.choiceId);
            if (!node || !choice) return null;
            return (
              <View key={visit.choiceId} style={styles.reviewStep}>
                <AppText tone="secondary" style={getTextLayout(direction)}>
                  {t('academy.scenario.step', locale).replace('{step}', String(index + 1))}
                </AppText>
                <AppText style={getTextLayout(direction)}>
                  {activityText(node.text, locale)}
                </AppText>
                <AppText tone="secondary" style={getTextLayout(direction)}>
                  {activityText(choice.text, locale)}
                </AppText>
              </View>
            );
          })}
          <View style={styles.reviewStep}>
            <AppText tone="secondary" style={getTextLayout(direction)}>
              {t('academy.scenario.step', locale).replace('{step}', String(visits.length + 1))}
            </AppText>
            <AppText style={getTextLayout(direction)}>
              {activityText(currentNode.text, locale)}
            </AppText>
          </View>
        </View>
      ) : null}
    </View>
  );
};

function getTextLayout(direction: 'ltr' | 'rtl') {
  return {
    textAlign: getLayoutTextAlign(direction),
    writingDirection: direction,
  } as const;
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 16, padding: 18, gap: 14 },
  prompt: { lineHeight: 24 },
  instructions: { lineHeight: 24 },
  choice: { borderWidth: 1, borderRadius: 12, padding: 14, marginBottom: 8, minHeight: 48, justifyContent: 'center' },
  feedback: { borderStartWidth: 3, paddingStart: 14, gap: 10 },
  feedbackText: { lineHeight: 24 },
  completion: { borderStartWidth: 3, paddingStart: 14, gap: 10 },
  review: { borderStartWidth: 1, paddingStart: 14, gap: 12 },
  reviewStep: { gap: 6 },
  unavailable: { borderWidth: 1, borderRadius: 14, padding: 18, minHeight: 48, justifyContent: 'center' },
});
