import React, { useEffect, useState } from 'react';
import { AppState, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeOut, useReducedMotion } from 'react-native-reanimated';
import AppText from '../../../components/AppText';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { spacing } from '../../../theme/tokens';
import {
  ACADEMY_EDUCATIONAL_ANIMATION_ASSETS,
  type AcademyEducationalAnimationAsset,
  type AcademyEducationalAnimationPlaybackState,
} from '../educational-animation-assets';
import type {
  AcademyEducationalAnimation,
  AcademyEducationalAnimationScene,
} from '../types';

interface AcademyEducationalAnimationRendererProps {
  animation: AcademyEducationalAnimation;
  testID?: string;
  assetRegistry?: Readonly<Record<string, AcademyEducationalAnimationAsset>>;
}

export const AcademyEducationalAnimationRenderer: React.FC<
AcademyEducationalAnimationRendererProps
> = ({
  animation,
  testID = `academy-educational-animation-${animation.id}`,
  assetRegistry = ACADEMY_EDUCATIONAL_ANIMATION_ASSETS,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [playbackState, setPlaybackState] =
    useState<AcademyEducationalAnimationPlaybackState>('idle');
  const [replayToken, setReplayToken] = useState(0);
  const scene = animation.scenes[activeIndex];
  const activeScene = scene ?? animation.scenes[0];

  useEffect(() => {
    setActiveIndex(0);
    setPlaybackState('idle');
    setReplayToken(0);
  }, [animation.definitionVersion, animation.id]);

  useEffect(() => {
    if (reducedMotion) setPlaybackState('idle');
  }, [reducedMotion]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') {
        setPlaybackState((current) => current === 'playing' ? 'paused' : current);
      }
    });
    return () => subscription.remove();
  }, []);

  if (animation.status !== 'published' || !activeScene) {
    return (
      <View
        style={[styles.root, { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued }]}
        accessibilityRole="summary"
        testID={`${testID}-unavailable`}
      >
        <AppText style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }}>
          {t('academy.educationalAnimation.unavailable', locale)}
        </AppText>
      </View>
    );
  }

  const localized = (value: Record<string, string | undefined> | undefined, fallback: string) =>
    value?.[locale]?.trim() || fallback;
  const title = localized(animation.title, t('academy.section.contentUnavailable', locale));
  const description = localized(animation.description, '');
  const label = localized(activeScene.label, t('academy.educationalAnimation.unavailable', locale));
  const explanation = localized(activeScene.explanation, t('academy.educationalAnimation.unavailable', locale));
  const altText = localized(activeScene.altText, label);
  const Visual = assetRegistry[activeScene.assetReference];
  const canGoPrevious = activeIndex > 0 && activeScene.navigation?.previous !== false;
  const canGoNext = activeIndex < animation.scenes.length - 1 && activeScene.navigation?.next !== false;

  const moveTo = (index: number) => {
    if (index < 0 || index >= animation.scenes.length) return;
    setPlaybackState('idle');
    setActiveIndex(index);
  };
  const playOrResume = () => {
    setPlaybackState('playing');
  };
  const replay = () => {
    setActiveIndex(0);
    setReplayToken((token) => token + 1);
    setPlaybackState('playing');
  };

  return (
    <View
      style={[styles.root, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
      testID={testID}
    >
      <View style={styles.heading}>
        <AppText
          variant="section"
          accessibilityRole="header"
          style={{ color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }}
        >
          {title}
        </AppText>
        {description ? (
          <AppText style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }}>
            {description}
          </AppText>
        ) : null}
      </View>

      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={altText}
        style={[styles.visualFrame, { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued }]}
      >
        <Animated.View
          key={activeScene.id}
          entering={reducedMotion ? undefined : FadeIn.duration(220)}
          exiting={reducedMotion ? undefined : FadeOut.duration(160)}
          style={styles.visualContent}
          testID={`${testID}-scene-${activeScene.id}`}
        >
          {Visual ? (
            <Visual
              scene={activeScene}
              palette={palette}
              playbackState={playbackState}
              replayToken={replayToken}
              reducedMotion={reducedMotion}
            />
          ) : (
            <View
              style={[styles.missingAsset, { borderColor: palette.borderSubdued }]}
              testID={`${testID}-missing-asset`}
            >
              <AppText style={{ color: palette.textSecondary, textAlign: 'center' }}>
                {t('academy.educationalAnimation.visualUnavailable', locale)}
              </AppText>
            </View>
          )}
        </Animated.View>
      </View>

      <View style={styles.stepContext}>
        <AppText
          variant="label"
          style={{ color: palette.primaryAction, textAlign: getLayoutTextAlign(direction) }}
          testID={`${testID}-step-count`}
        >
          {t('academy.educationalAnimation.step', locale)
            .replace('{current}', String(activeIndex + 1))
            .replace('{total}', String(animation.scenes.length))}
        </AppText>
        <AppText
          variant="card"
          style={{ color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }}
          testID={`${testID}-step-label`}
        >
          {label}
        </AppText>
        <AppText
          style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }}
          testID={`${testID}-step-explanation`}
        >
          {explanation}
        </AppText>
        {activeScene.interaction?.kind === 'pause_and_reflect' ? (
          <View style={[styles.reflection, { borderColor: palette.borderSubdued }]}>
            <AppText style={{ color: palette.textPrimary, textAlign: getLayoutTextAlign(direction) }}>
              {localized(activeScene.interaction.prompt, '')}
            </AppText>
          </View>
        ) : null}
      </View>

      <View
        style={[styles.controls, { flexDirection: getLayoutRowDirection(direction) }]}
        testID={`${testID}-navigation-controls`}
      >
        <ControlButton
          label={t('academy.educationalAnimation.previous', locale)}
          onPress={() => moveTo(activeIndex - 1)}
          disabled={!canGoPrevious}
          palette={palette}
          testID={`${testID}-previous`}
        />
        <ControlButton
          label={t('academy.educationalAnimation.next', locale)}
          onPress={() => moveTo(activeIndex + 1)}
          disabled={!canGoNext}
          palette={palette}
          testID={`${testID}-next`}
        />
      </View>
      {!reducedMotion ? (
        <View
          style={[styles.controls, { flexDirection: getLayoutRowDirection(direction) }]}
          testID={`${testID}-playback-controls`}
        >
          <ControlButton
            label={t(playbackState === 'playing'
              ? 'academy.educationalAnimation.pause'
              : playbackState === 'paused'
                ? 'academy.educationalAnimation.resume'
                : 'academy.educationalAnimation.play', locale)}
            onPress={playbackState === 'playing'
              ? () => setPlaybackState('paused')
              : playOrResume}
            palette={palette}
            testID={`${testID}-play-pause`}
          />
          <ControlButton
            label={t('academy.educationalAnimation.replay', locale)}
            onPress={replay}
            palette={palette}
            testID={`${testID}-replay`}
          />
        </View>
      ) : (
        <AppText
          style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }}
          testID={`${testID}-reduced-motion`}
        >
          {t('academy.educationalAnimation.reducedMotion', locale)}
        </AppText>
      )}
      {!reducedMotion ? (
        <AppText
          style={{ color: palette.textSecondary, textAlign: getLayoutTextAlign(direction) }}
          testID={`${testID}-manual-pacing`}
        >
          {t('academy.educationalAnimation.manualPacing', locale)}
        </AppText>
      ) : null}
    </View>
  );
};

interface ControlButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  palette: ReturnType<typeof useAesThemePalette>;
  testID: string;
}

const ControlButton: React.FC<ControlButtonProps> = ({
  label,
  onPress,
  disabled = false,
  palette,
  testID,
}) => (
  <TouchableOpacity
    accessibilityRole="button"
    accessibilityLabel={label}
    accessibilityState={{ disabled }}
    disabled={disabled}
    onPress={onPress}
    style={[
      styles.controlButton,
      {
        backgroundColor: disabled ? palette.surfaceSubdued : palette.surface,
        borderColor: palette.borderSubdued,
      },
    ]}
    testID={testID}
  >
    <AppText style={{ color: disabled ? palette.textTertiary : palette.primaryAction, textAlign: 'center' }}>
      {label}
    </AppText>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  root: { borderWidth: 1, borderRadius: 16, padding: spacing.md, gap: spacing.md },
  heading: { gap: spacing.xs },
  visualFrame: {
    minHeight: 260,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: 'stretch',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: spacing.sm,
  },
  visualContent: { minHeight: 260, height: 260, alignItems: 'stretch', justifyContent: 'center' },
  missingAsset: {
    minHeight: 196,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 12,
    justifyContent: 'center',
    padding: spacing.md,
  },
  stepContext: { gap: spacing.xs },
  reflection: { borderWidth: 1, borderRadius: 12, padding: spacing.sm },
  controls: { gap: spacing.sm },
  controlButton: {
    flex: 1,
    minHeight: spacing.minTouchTarget,
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
  },
});

export type { AcademyEducationalAnimationScene };
