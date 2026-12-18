import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { t, useLocale } from '../../../localization';
import type { AcademyActivity } from '../activities';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { isRenderableActivity } from './activity-utils';
import { McqActivityRenderer } from './McqActivityRenderer';
import { TrueFalseActivityRenderer } from './TrueFalseActivityRenderer';
import { MultiSelectActivityRenderer } from './MultiSelectActivityRenderer';
import { OrderingActivityRenderer } from './OrderingActivityRenderer';
import { MatchingActivityRenderer } from './MatchingActivityRenderer';
import { ScenarioBranchActivityRenderer } from './ScenarioBranchActivityRenderer';
import { ConstructedRecallActivityRenderer } from './ConstructedRecallActivityRenderer';
import { ImageHotspotActivityRenderer } from './ImageHotspotActivityRenderer';
import type { ActivitySubmissionContext } from '../learner-progress';

interface AcademyActivityRendererProps {
  activity: AcademyActivity;
  onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void;
  onAttempt?: () => void;
  onHintUsed?: () => void;
  onCompleted?: (context?: ActivitySubmissionContext) => void;
}

export const AcademyActivityRenderer: React.FC<AcademyActivityRendererProps> = ({
  activity,
  onSubmitted,
  onAttempt,
  onHintUsed,
  onCompleted,
}) => {
  const locale = useLocale();
  const palette = useAesThemePalette();

  if (!isRenderableActivity(activity, locale)) {
    return (
      <UnavailableActivity
        message={t('academy.activity.unavailable', locale)}
      />
    );
  }

  switch (activity.type) {
    case 'mcq':
      return (
        <McqActivityRenderer
          activity={activity}
          onSubmitted={onSubmitted}
          onAttempt={onAttempt}
          onHintUsed={onHintUsed}
        />
      );
    case 'true_false':
      return (
        <TrueFalseActivityRenderer
          activity={activity}
          onSubmitted={onSubmitted}
          onAttempt={onAttempt}
          onHintUsed={onHintUsed}
        />
      );
    case 'multi_select':
      return (
        <MultiSelectActivityRenderer
          activity={activity}
          onSubmitted={onSubmitted}
          onAttempt={onAttempt}
          onHintUsed={onHintUsed}
        />
      );
    case 'ordering':
      return (
        <OrderingActivityRenderer
          activity={activity}
          onSubmitted={onSubmitted}
          onAttempt={onAttempt}
          onHintUsed={onHintUsed}
        />
      );
    case 'matching':
      return (
        <MatchingActivityRenderer
          activity={activity}
          onSubmitted={onSubmitted}
          onAttempt={onAttempt}
          onHintUsed={onHintUsed}
        />
      );
    case 'constructed_recall':
      return (
        <ConstructedRecallActivityRenderer
          activity={activity}
          onAttempt={onAttempt}
          onHintUsed={onHintUsed}
          onCompleted={onCompleted}
        />
      );
    case 'scenario_branch':
      return (
        <ScenarioBranchActivityRenderer
          activity={activity}
          onAttempt={onAttempt}
          onHintUsed={onHintUsed}
          onCompleted={onCompleted}
        />
      );
    case 'image_hotspot':
      return (
        <ImageHotspotActivityRenderer
          activity={activity}
          onSubmitted={onSubmitted}
          onAttempt={onAttempt}
          onHintUsed={onHintUsed}
        />
      );
    default:
      return (
        <UnavailableActivity
          message={t('academy.activity.unavailable', locale)}
        />
      );
  }

  function UnavailableActivity({ message }: { message: string }) {
    return (
      <View
        style={[styles.unavailable, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
        accessibilityRole="summary"
      >
        <AppText style={styles.message}>{message}</AppText>
      </View>
    );
  }
};

const styles = StyleSheet.create({
  unavailable: { borderWidth: 1, borderRadius: 14, padding: 18, minHeight: 48, justifyContent: 'center' },
  message: { lineHeight: 24, textAlign: 'center' },
});
