import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  PanResponder,
  StyleSheet,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import Svg, { Circle, G, Line, Polygon, Rect } from 'react-native-svg';
import AppText from '../../../components/AppText';
import { t, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type {
  HotspotGeometry,
  ImageHotspotActivity,
  ImageHotspotTarget,
} from '../activities';
import type { ActivitySubmissionContext } from '../learner-progress';
import { getAcademyTextLayout } from '../usePublishedAcademy';
import {
  resolveLocalAcademyVisualAsset,
  type ImageHotspotArtworkVariant,
} from '../visual-assets';
import { ActivityChoice } from './ActivityChoice';
import { ActivityShell } from './ActivityShell';
import { activityText, getCorrectAnswerLines } from './activity-utils';
import {
  HOTSPOT_VIEWBOX_HEIGHT,
  HOTSPOT_VIEWBOX_WIDTH,
  clampHotspotPan,
  isValidHotspotGeometry,
  selectHotspotTarget,
  translateTouchPointToNormalized,
  type HotspotContainerSize,
  type HotspotPanOffset,
} from './image-hotspot-utils';

interface ImageHotspotActivityRendererProps {
  activity: ImageHotspotActivity;
  onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void;
  onAttempt?: () => void;
  onHintUsed?: () => void;
}

interface IllustrationProps {
  activityId: string;
  artworkVariant: ImageHotspotArtworkVariant;
  altText: string;
  palette: ReturnType<typeof useAesThemePalette>;
  selectedId: string | null;
  submitted: boolean;
  targets: ImageHotspotTarget[];
  onTargetPress: (target: ImageHotspotTarget) => void;
  onGestureStart: () => void;
}

const Illustration: React.FC<IllustrationProps> = ({
  activityId,
  artworkVariant,
  altText,
  palette,
  selectedId,
  submitted,
  targets,
  onTargetPress,
  onGestureStart,
}) => {
  const [size, setSize] = useState<HotspotContainerSize>({
    width: HOTSPOT_VIEWBOX_WIDTH,
    height: HOTSPOT_VIEWBOX_HEIGHT,
  });
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState<HotspotPanOffset>({ x: 0, y: 0 });
  const scaleRef = useRef(1);
  const panRef = useRef<HotspotPanOffset>({ x: 0, y: 0 });
  const panStartRef = useRef<HotspotPanOffset>({ x: 0, y: 0 });
  const pinchStart = useRef<{ distance: number; scale: number } | null>(null);
  const gestureMoved = useRef(false);

  const latestRef = useRef({
    targets,
    submitted,
    size,
    onTargetPress,
    onGestureStart,
  });
  latestRef.current = {
    targets,
    submitted,
    size,
    onTargetPress,
    onGestureStart,
  };

  useEffect(() => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    scaleRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    panStartRef.current = { x: 0, y: 0 };
    pinchStart.current = null;
    gestureMoved.current = false;
  }, [activityId, artworkVariant]);

  const onLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) {
      setSize({ width, height });
    }
  };

  const panResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (event) => {
      latestRef.current.onGestureStart();
      gestureMoved.current = false;
      panStartRef.current = panRef.current;
      const touches = event.nativeEvent.touches;
      if (touches.length >= 2) {
        const dx = touches[1].pageX - touches[0].pageX;
        const dy = touches[1].pageY - touches[0].pageY;
        pinchStart.current = {
          distance: Math.max(1, Math.hypot(dx, dy)),
          scale: scaleRef.current,
        };
      } else {
        pinchStart.current = null;
      }
    },
    onPanResponderMove: (event, gesture) => {
      const touches = event.nativeEvent.touches;
      const currentSize = latestRef.current.size;
      if (touches.length >= 2) {
        gestureMoved.current = true;
        const dx = touches[1].pageX - touches[0].pageX;
        const dy = touches[1].pageY - touches[0].pageY;
        const distance = Math.max(1, Math.hypot(dx, dy));
        if (!pinchStart.current) {
          pinchStart.current = { distance, scale: scaleRef.current };
          return;
        }
        const nextScale = Math.max(
          1,
          Math.min(3, pinchStart.current.scale * distance / pinchStart.current.distance),
        );
        scaleRef.current = nextScale;
        const clampedPan = clampHotspotPan(panRef.current, nextScale, currentSize);
        panRef.current = clampedPan;
        setScale(nextScale);
        setPan(clampedPan);
        return;
      }

      if (scaleRef.current > 1 && Math.max(Math.abs(gesture.dx), Math.abs(gesture.dy)) > 3) {
        gestureMoved.current = true;
        const nextPan = clampHotspotPan(
          {
            x: panStartRef.current.x + gesture.dx,
            y: panStartRef.current.y + gesture.dy,
          },
          scaleRef.current,
          currentSize,
        );
        panRef.current = nextPan;
        setPan(nextPan);
      } else if (Math.max(Math.abs(gesture.dx), Math.abs(gesture.dy)) > 8) {
        gestureMoved.current = true;
      }
    },
    onPanResponderRelease: (event) => {
      const { submitted: isSubmitted, size: currentSize, targets: currentTargets, onTargetPress: dispatchPress } =
        latestRef.current;
      const wasGesture = gestureMoved.current;
      gestureMoved.current = false;
      pinchStart.current = null;

      if (wasGesture || isSubmitted) {
        return;
      }
      const touch = event.nativeEvent;
      if (typeof touch.locationX !== 'number' || typeof touch.locationY !== 'number') {
        return;
      }
      const normalized = translateTouchPointToNormalized({
        locationX: touch.locationX,
        locationY: touch.locationY,
        containerSize: currentSize,
        zoomScale: scaleRef.current,
        pan: panRef.current,
      });
      if (!normalized) return;

      const hit = selectHotspotTarget(currentTargets, normalized, currentSize);
      if (hit) dispatchPress(hit);
    },
    onPanResponderTerminate: () => {
      gestureMoved.current = false;
      pinchStart.current = null;
    },
    onPanResponderTerminationRequest: () => false,
  })).current;

  return (
    <View
      style={[
        styles.imageFrame,
        {
          borderColor: palette.borderSubdued,
          backgroundColor: palette.surfaceSubdued,
        },
      ]}
      onLayout={onLayout}
      testID="academy-image-hotspot-frame"
      {...panResponder.panHandlers}
    >
      <View
        pointerEvents="none"
        style={[
          styles.zoomSurface,
          {
            transform: [
              { translateX: pan.x },
              { translateY: pan.y },
              { scale },
            ],
          },
        ]}
      >
        <Svg
          pointerEvents="none"
          width="100%"
          height="100%"
          viewBox={`0 0 ${HOTSPOT_VIEWBOX_WIDTH} ${HOTSPOT_VIEWBOX_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          accessible
          accessibilityRole="image"
          accessibilityLabel={altText}
        >
          <Rect
            x={4}
            y={4}
            width={HOTSPOT_VIEWBOX_WIDTH - 8}
            height={HOTSPOT_VIEWBOX_HEIGHT - 8}
            rx={18}
            fill={palette.surfaceSubdued}
          />
          <IllustrationArtwork artworkVariant={artworkVariant} palette={palette} />
          {targets.map((target) => {
            const selected = selectedId === target.id;
            const stateColor = submitted
              ? (target.correct ? palette.banners.success.border : palette.banners.error.border)
              : (selected ? palette.primaryAction : palette.textSecondary);
            return (
              <HotspotShape
                key={target.id}
                geometry={target.geometry}
                stroke={stateColor}
                selected={selected}
                submitted={submitted}
                palette={palette}
                testID={`academy-image-hotspot-${target.id}`}
              />
            );
          })}
        </Svg>
      </View>
    </View>
  );
};

function HotspotShape({
  geometry,
  stroke,
  selected,
  submitted,
  palette,
  testID,
}: {
  geometry: HotspotGeometry;
  stroke: string;
  selected: boolean;
  submitted: boolean;
  palette: ReturnType<typeof useAesThemePalette>;
  testID: string;
}) {
  if (!isValidHotspotGeometry(geometry)) return null;

  const common = {
    fill: selected ? palette.primaryActionPressed : palette.surface,
    fillOpacity: selected ? 0.2 : 0.05,
    stroke,
    strokeWidth: selected ? 5 : 2.5,
    strokeDasharray: selected || submitted ? undefined : '6 4',
  };

  if (geometry.type === 'circle') {
    return (
      <G testID={testID}>
        <Circle
          cx={geometry.cx * HOTSPOT_VIEWBOX_WIDTH}
          cy={geometry.cy * HOTSPOT_VIEWBOX_HEIGHT}
          r={geometry.radius * HOTSPOT_VIEWBOX_WIDTH}
          {...common}
        />
      </G>
    );
  }

  const points = geometry.points
    .map((point) => `${point.x * HOTSPOT_VIEWBOX_WIDTH},${point.y * HOTSPOT_VIEWBOX_HEIGHT}`)
    .join(' ');
  return (
    <G testID={testID}>
      <Polygon points={points} {...common} />
    </G>
  );
}

function IllustrationArtwork({
  artworkVariant,
  palette,
}: {
  artworkVariant: ImageHotspotArtworkVariant;
  palette: ReturnType<typeof useAesThemePalette>;
}) {
  switch (artworkVariant) {
    case 'neutral-diagram':
      return (
        <G testID="image-hotspot-art-neutral-diagram">
          <Rect
            x={36}
            y={32}
            width={248}
            height={196}
            rx={14}
            fill={palette.surface}
            stroke={palette.borderSubdued}
            strokeWidth={2}
          />
          <Line x1={160} y1={44} x2={160} y2={216} stroke={palette.borderSubdued} strokeWidth={1.5} />
          <Line x1={48} y1={130} x2={272} y2={130} stroke={palette.borderSubdued} strokeWidth={1.5} />
          <Circle cx={104} cy={130} r={34} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={2.5} />
          <Rect x={184} y={96} width={68} height={68} rx={10} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={2.5} />
        </G>
      );
    case 'hand-rub-palm':
      return (
        <G testID="image-hotspot-art-hand-rub">
          <Circle cx={92} cy={130} r={54} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
          <Circle cx={228} cy={130} r={54} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
          <Rect x={55} y={112} width={74} height={42} rx={21} fill={palette.primaryAction} opacity={0.18} />
          <Rect x={191} y={112} width={74} height={42} rx={21} fill={palette.primaryAction} opacity={0.18} />
          <G stroke={palette.primaryAction} strokeWidth={5} strokeLinecap="round">
            <Rect x={98} y={118} width={124} height={28} rx={14} fill="none" />
          </G>
        </G>
      );
    case 'ppe-cuff':
      return (
        <G testID="image-hotspot-art-ppe-cuff">
          <Rect x={48} y={72} width={224} height={116} rx={18} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
          <Rect x={66} y={92} width={188} height={40} rx={12} fill={palette.primaryAction} opacity={0.5} />
          <Rect x={94} y={132} width={132} height={34} rx={10} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
        </G>
      );
    case 'exposure-wash':
      return (
        <G testID="image-hotspot-art-exposure">
          <Circle cx={160} cy={120} r={72} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
          <Rect x={135} y={72} width={50} height={96} rx={25} fill={palette.surfaceSubdued} stroke={palette.primaryAction} strokeWidth={4} />
          <G stroke={palette.banners.info.border} strokeWidth={8} strokeLinecap="round">
            <Rect x={156} y={42} width={8} height={46} rx={4} fill={palette.banners.info.border} />
          </G>
        </G>
      );
  }
}

export const ImageHotspotActivityRenderer: React.FC<ImageHotspotActivityRendererProps> = ({
  activity,
  onSubmitted,
  onAttempt,
  onHintUsed,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const textLayout = getAcademyTextLayout(direction);

  useEffect(() => {
    setSelectedId(null);
  }, [activity.id]);

  const resolvedAsset = resolveLocalAcademyVisualAsset(activity.assetReference);
  const artworkVariant = resolvedAsset?.kind === 'image-hotspot'
    ? resolvedAsset.hotspotVariant ?? 'neutral-diagram'
    : null;

  const validTargets = useMemo(
    () => (Array.isArray(activity.targets)
      ? activity.targets.filter((target) => isValidHotspotGeometry(target.geometry))
      : []),
    [activity.targets],
  );
  const hasValidTargets = validTargets.length > 0;
  const canRenderHotspotCanvas = artworkVariant !== null && hasValidTargets;

  const selectOrDeselectTarget = (target: ImageHotspotTarget) => {
    onAttempt?.();
    setSelectedId((current) => (current === target.id ? null : target.id));
  };

  return (
    <ActivityShell
      activity={activity}
      locale={locale}
      canSubmit={canRenderHotspotCanvas && selectedId !== null}
      evaluate={() => selectedId !== null &&
        activity.correctTargetIds.includes(selectedId)}
      resetSelection={() => setSelectedId(null)}
      onSubmitted={onSubmitted}
      onHintUsed={onHintUsed}
      correctAnswerLines={getCorrectAnswerLines(activity, locale)}
    >
      {(submitted) => {
        const altText = activityText(activity.altText, locale) ?? activity.id;
        return (
          <View accessibilityState={{ busy: false }}>
            {!hasValidTargets ? (
              <View
                accessible
                accessibilityRole="alert"
                style={[
                  styles.fallbackBox,
                  {
                    backgroundColor: palette.surfaceSubdued,
                    borderColor: palette.borderSubdued,
                  },
                ]}
                testID="academy-image-hotspot-empty-targets"
              >
                <AppText tone="secondary" style={[styles.fallbackMessage, textLayout]}>
                  {t('academy.activity.unavailable', locale)}
                </AppText>
              </View>
            ) : artworkVariant === null ? (
              <View
                accessible
                accessibilityRole="image"
                accessibilityLabel={altText}
                style={[
                  styles.fallbackBox,
                  {
                    backgroundColor: palette.surfaceSubdued,
                    borderColor: palette.borderSubdued,
                  },
                ]}
                testID="academy-image-hotspot-missing-asset"
              >
                <AppText tone="secondary" style={[styles.fallbackMessage, textLayout]}>
                  {t('academy.glossary.visualUnavailable', locale)}
                </AppText>
              </View>
            ) : (
              <Illustration
                activityId={activity.id}
                artworkVariant={artworkVariant}
                altText={altText}
                palette={palette}
                selectedId={selectedId}
                submitted={submitted}
                targets={validTargets}
                onTargetPress={(target) => {
                  if (!submitted) selectOrDeselectTarget(target);
                }}
                onGestureStart={() => undefined}
              />
            )}

            {activity.sceneDescription ? (
              <AppText
                accessibilityRole="summary"
                tone="secondary"
                style={[styles.description, textLayout]}
              >
                {activityText(activity.sceneDescription, locale)}
              </AppText>
            ) : null}

            {canRenderHotspotCanvas ? (
              <View accessibilityRole="radiogroup" style={styles.fallback}>
                {validTargets.map((target) => (
                  <ActivityChoice
                    key={target.id}
                    label={activityText(target.label, locale) ?? target.id}
                    selected={selectedId === target.id}
                    onPress={() => {
                      if (!submitted) selectOrDeselectTarget(target);
                    }}
                    disabled={submitted}
                    testID={`academy-image-hotspot-choice-${activity.id}-${target.id}`}
                  />
                ))}
              </View>
            ) : null}

            {submitted && selectedId ? (
              <AppText
                tone="secondary"
                style={[styles.feedbackText, textLayout]}
                testID={`academy-image-hotspot-target-feedback-${activity.id}-${selectedId}`}
              >
                {(() => {
                  const selected = validTargets.find((target) => target.id === selectedId);
                  if (!selected) return '';
                  const localized = selected.correct
                    ? selected.correctFeedback
                    : selected.incorrectFeedback;
                  return activityText(localized, locale) ?? '';
                })()}
              </AppText>
            ) : null}
          </View>
        );
      }}
    </ActivityShell>
  );
};

const styles = StyleSheet.create({
  imageFrame: {
    width: '100%',
    aspectRatio: HOTSPOT_VIEWBOX_WIDTH / HOTSPOT_VIEWBOX_HEIGHT,
    maxHeight: 320,
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden',
  },
  zoomSurface: {
    width: '100%',
    height: '100%',
  },
  fallbackBox: {
    width: '100%',
    minHeight: 160,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackMessage: { lineHeight: 24, textAlign: 'center' },
  description: { marginTop: 10, lineHeight: 24 },
  fallback: { marginTop: 12, gap: 8 },
  feedbackText: { marginTop: 10, lineHeight: 24 },
});
