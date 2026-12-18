import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import type { AesThemePalette } from '../../theme/useAesThemePalette';
import type { AcademyEducationalAnimationAsset } from './educational-animation-assets';

type Props = React.ComponentProps<AcademyEducationalAnimationAsset>;

const SCENE_STAGE_COUNT: Readonly<Record<string, number>> = {
  'immediate-exposure-recognize': 2,
  'immediate-exposure-skin': 2,
  'immediate-exposure-eye-mucosal': 2,
  'immediate-exposure-avoid-actions': 2,
  'immediate-exposure-professional-handoff': 2,
};

const AnimatedView = Animated.createAnimatedComponent(View);

function Backdrop({ palette, stages }: { palette: AesThemePalette; stages: number }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 260" accessible={false}>
      <Rect x={4} y={4} width={312} height={252} rx={18} fill={palette.surfaceSubdued} />
      {Array.from({ length: stages }, (_, index) => (
        <Rect
          key={index}
          x={8 + index * 304 / stages}
          y={244}
          width={Math.max(18, 296 / stages - 8)}
          height={5}
          rx={2.5}
          fill={index === 0 ? palette.primaryAction : palette.borderSubdued}
        />
      ))}
    </Svg>
  );
}

function ExposureRecognition({ palette }: { palette: AesThemePalette }) {
  return (
    <G testID="exposure-recognition-states">
      <G testID="percutaneous-exposure-state">
        <Circle cx={74} cy={86} r={38} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M50 98 Q74 70 98 98" fill="none" stroke={palette.textSecondary} strokeWidth={4} />
        <Path d="M74 96 L74 128" stroke={palette.primaryAction} strokeWidth={7} strokeLinecap="round" />
        <Circle cx={74} cy={128} r={5} fill={palette.banners.error.bg} stroke={palette.banners.error.border} strokeWidth={2} />
        <Path d="M74 128 L95 107" stroke={palette.textSecondary} strokeWidth={3} strokeLinecap="round" />
      </G>
      <G testID="mucosal-exposure-state">
        <Circle cx={246} cy={86} r={38} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
        <Circle cx={233} cy={84} r={5} fill={palette.textSecondary} />
        <Circle cx={259} cy={84} r={5} fill={palette.textSecondary} />
        <Path d="M226 97 Q246 112 266 97" fill="none" stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M246 48 Q236 64 246 78 Q256 64 246 48Z" fill={palette.banners.info.bg} stroke={palette.primaryAction} strokeWidth={2} />
      </G>
      <G testID="stop-and-act-state">
        <Rect x={86} y={154} width={148} height={54} rx={27} fill={palette.primaryAction} />
        <Path d="M160 168 L160 194 M150 181 L170 181" stroke={palette.textInverse} strokeWidth={5} strokeLinecap="round" />
      </G>
    </G>
  );
}

function SkinResponse({ palette }: { palette: AesThemePalette }) {
  return (
    <G testID="skin-response-states">
      <G testID="skin-before-wash">
        <Circle cx={78} cy={92} r={39} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M56 106 Q78 77 100 106 L92 139 L64 139Z" fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M78 82 L78 118" stroke={palette.banners.error.border} strokeWidth={7} strokeLinecap="round" />
      </G>
      <G testID="running-water-and-soap">
        <Path d="M178 35 L178 96" stroke={palette.banners.info.border} strokeWidth={8} strokeLinecap="round" />
        <Path d="M178 96 Q178 112 194 112 Q210 112 210 128" fill="none" stroke={palette.banners.info.border} strokeWidth={8} strokeLinecap="round" />
        <Path d="M194 124 Q220 116 244 124 L246 176 Q220 188 194 176Z" fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
        <Circle cx={214} cy={132} r={7} fill={palette.banners.info.bg} stroke={palette.banners.info.border} strokeWidth={2} />
        <Circle cx={226} cy={128} r={5} fill={palette.banners.info.bg} stroke={palette.banners.info.border} strokeWidth={2} />
        <Path d="M202 148 Q220 158 238 148" fill="none" stroke={palette.primaryAction} strokeWidth={4} strokeLinecap="round" />
      </G>
      <G testID="no-squeezing-or-touring">
        <Path d="M116 196 L204 196" stroke={palette.borderSubdued} strokeWidth={3} />
        <Circle cx={160} cy={196} r={26} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M148 196 L172 196 M160 184 L160 208" stroke={palette.banners.error.border} strokeWidth={4} strokeLinecap="round" />
      </G>
      <G testID="skin-rinsed-and-dried-neutral">
        <Path d="M236 188 Q220 178 204 188 L198 208 L242 208Z"
          fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} strokeLinejoin="round" />
        <Path d="M206 196 Q220 202 234 196" fill="none" stroke={palette.primaryAction} strokeWidth={3} strokeLinecap="round" />
      </G>
    </G>
  );
}

function EyeMucosalResponse({ palette }: { palette: AesThemePalette }) {
  return (
    <G testID="eye-mucosal-response-states">
      <G testID="eye-mucosal-before-rinse">
        <Circle cx={92} cy={100} r={50} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M58 100 Q92 70 126 100 Q92 130 58 100Z" fill={palette.surfaceSubdued} stroke={palette.primaryAction} strokeWidth={3} />
        <Circle cx={92} cy={100} r={10} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
      </G>
      <G testID="abundant-rinse-no-antiseptic">
        <Path d="M178 35 Q196 35 196 53 L196 72 Q196 88 178 88 Q160 88 160 72 L160 53 Q160 35 178 35Z"
          fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M178 88 Q178 112 178 142" stroke={palette.banners.info.border} strokeWidth={9} strokeLinecap="round" />
        <Path d="M178 142 Q178 166 202 166" fill="none" stroke={palette.banners.info.border} strokeWidth={8} strokeLinecap="round" />
        <Circle cx={224} cy={166} r={34} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M208 166 Q224 150 240 166 Q224 182 208 166Z" fill={palette.surface} stroke={palette.primaryAction} strokeWidth={3} />
      </G>
      <G testID="no-eye-antiseptic">
        <Rect x={112} y={202} width={96} height={30} rx={15} fill={palette.surface} stroke={palette.borderSubdued} strokeWidth={2} />
        <Path d="M126 217 L194 217" stroke={palette.banners.error.border} strokeWidth={5} strokeLinecap="round" />
      </G>
    </G>
  );
}

function ProhibitedActions({ palette }: { palette: AesThemePalette }) {
  return (
    <G testID="prohibited-actions-states">
      <G testID="prohibited-squeeze-wound">
        <Circle cx={58} cy={92} r={38} fill={palette.surface} stroke={palette.banners.error.border} strokeWidth={3} />
        <Path d="M58 64 L58 120 M45 92 L71 92" stroke={palette.banners.error.border} strokeWidth={5} strokeLinecap="round" />
        <Path d="M40 72 L76 112 M40 112 L76 72" stroke={palette.banners.error.border} strokeWidth={5} strokeLinecap="round" />
        <Rect x={42} y={164} width={32} height={50} rx={8} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={2} />
      </G>
      <G testID="prohibited-suck-wound">
        <Circle cx={160} cy={92} r={38} fill={palette.surface} stroke={palette.banners.error.border} strokeWidth={3} />
        <Circle cx={160} cy={82} r={10} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M149 104 Q160 114 171 104" fill="none" stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M142 72 L178 112 M142 112 L178 72" stroke={palette.banners.error.border} strokeWidth={5} strokeLinecap="round" />
        <Rect x={144} y={164} width={32} height={50} rx={8} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={2} />
      </G>
      <G testID="prohibited-tourniquet">
        <Circle cx={262} cy={92} r={38} fill={palette.surface} stroke={palette.banners.error.border} strokeWidth={3} />
        <Rect x={246} y={58} width={32} height={68} rx={12} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M252 92 Q262 82 272 92" fill="none" stroke={palette.primaryAction} strokeWidth={4} />
        <Path d="M244 72 L280 112 M244 112 L280 72" stroke={palette.banners.error.border} strokeWidth={5} strokeLinecap="round" />
        <Rect x={246} y={164} width={32} height={50} rx={8} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={2} />
      </G>
    </G>
  );
}

function ProfessionalHandoff({ palette }: { palette: AesThemePalette }) {
  return (
    <G testID="professional-handoff-states">
      <G testID="exposure-not-diagnosis-state">
        <Circle cx={92} cy={112} r={52} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M92 74 L92 150 M54 112 L130 112" stroke={palette.primaryAction} strokeWidth={6} strokeLinecap="round" />
      </G>
      <G testID="prompt-professional-evaluation-state">
        <Path d="M176 54 Q176 34 196 34 L278 34 Q298 34 298 54 L298 174 Q298 194 278 194 L196 194 Q176 194 176 174Z"
          fill={palette.surface} stroke={palette.primaryAction} strokeWidth={3} />
        <Circle cx={237} cy={82} r={22} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M208 128 Q237 106 266 128 L266 164 L208 164Z" fill={palette.primaryAction} />
        <Path d="M237 128 L237 164" stroke={palette.textInverse} strokeWidth={4} />
      </G>
    </G>
  );
}

function SceneArtwork({ sceneId, palette }: { sceneId: string; palette: AesThemePalette }) {
  switch (sceneId) {
    case 'immediate-exposure-recognize':
      return <ExposureRecognition palette={palette} />;
    case 'immediate-exposure-skin':
      return <SkinResponse palette={palette} />;
    case 'immediate-exposure-eye-mucosal':
      return <EyeMucosalResponse palette={palette} />;
    case 'immediate-exposure-avoid-actions':
      return <ProhibitedActions palette={palette} />;
    case 'immediate-exposure-professional-handoff':
      return <ProfessionalHandoff palette={palette} />;
    default:
      return null;
  }
}

export const ImmediateExposureResponseSceneAsset: AcademyEducationalAnimationAsset = ({
  scene,
  palette,
  playbackState,
  replayToken,
  reducedMotion,
}: Props) => {
  const stages = SCENE_STAGE_COUNT[scene.id] ?? 0;
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
  }, [progress, replayToken, scene.id]);

  useEffect(() => {
    if (playbackState === 'playing' && !reducedMotion && stages > 0) {
      progress.value = withTiming(1, { duration: stages * 850 });
    } else {
      cancelAnimation(progress);
    }
    return () => cancelAnimation(progress);
  }, [playbackState, progress, reducedMotion, replayToken, scene.id, stages]);

  const progressionStyle = useAnimatedStyle(() => ({
    left: `${progress.value * Math.max(0, 100 - 100 / stages)}%`,
  }));

  if (!stages) {
    return (
      <View style={styles.frame} testID={`immediate-exposure-animation-art-${scene.id}-unavailable`}>
        <Backdrop palette={palette} stages={1} />
      </View>
    );
  }

  return (
    <View
      style={styles.frame}
      testID={`immediate-exposure-animation-art-${scene.id}`}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Backdrop palette={palette} stages={stages} />
        <Svg
          width="100%"
          height="100%"
          style={StyleSheet.absoluteFill}
          viewBox="0 0 320 260"
          preserveAspectRatio="xMidYMid meet"
          accessible={false}
        >
          <SceneArtwork sceneId={scene.id} palette={palette} />
        </Svg>
      </View>
      {!reducedMotion ? (
        <AnimatedView
          pointerEvents="none"
          style={[styles.stageIndicator, progressionStyle, { width: `${100 / stages}%`, backgroundColor: palette.primaryAction }]}
          testID={`immediate-exposure-animation-progress-${scene.id}`}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  frame: { width: '100%', height: 260, minHeight: 220, overflow: 'hidden' },
  stageIndicator: { position: 'absolute', bottom: 0, height: 5, opacity: 0.9 },
});
