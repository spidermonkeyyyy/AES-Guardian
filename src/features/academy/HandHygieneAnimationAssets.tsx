import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import type { AesThemePalette } from '../../theme/useAesThemePalette';
import type { AcademyEducationalAnimationAsset } from './educational-animation-assets';

type Gesture = 'palms' | 'dorsum' | 'interlaced' | 'backs' | 'thumbs' | 'fingertips';

const gestureForScene: Readonly<Record<string, Gesture>> = {
  'handrub-palms': 'palms',
  'handrub-dorsum': 'dorsum',
  'handrub-interlaced': 'interlaced',
  'handrub-backs': 'backs',
  'handrub-thumbs': 'thumbs',
  'handrub-fingertips': 'fingertips',
};

const gestureArtwork: Record<Gesture, {
  first: string;
  second: string;
  firstBack?: boolean;
  secondBack?: boolean;
  mark: string;
}> = {
  palms: {
    first: 'translate(50 14) rotate(-35 58 86)',
    second: 'translate(158 14) rotate(35 58 86)',
    mark: 'M115 80 L205 80',
  },
  dorsum: {
    first: 'translate(85 53) rotate(76 58 86)',
    second: 'translate(118 12) rotate(-20 58 86)',
    firstBack: true,
    mark: 'M112 73 C128 55 150 56 164 72',
  },
  interlaced: {
    first: 'translate(63 25) rotate(-8 58 86)',
    second: 'translate(143 25) rotate(188 58 86)',
    mark: 'M112 72 L208 72',
  },
  backs: {
    first: 'translate(80 32) rotate(-55 58 86)',
    second: 'translate(125 32) rotate(125 58 86)',
    firstBack: true,
    mark: 'M110 101 C127 82 150 80 170 95',
  },
  thumbs: {
    first: 'translate(82 25) rotate(-14 58 86)',
    second: 'translate(143 33) rotate(64 58 86)',
    mark: 'M152 119 C184 105 193 82 182 63',
  },
  fingertips: {
    first: 'translate(55 47) rotate(83 58 86)',
    second: 'translate(142 8) rotate(-18 58 86)',
    mark: 'M116 117 C139 140 166 141 183 122',
  },
};

const HandShape: React.FC<{
  palette: AesThemePalette;
  back: boolean;
}> = ({ palette, back }) => (
  <G>
    <Path
      d="M37 176 L36 122 C25 116 13 106 9 96 C6 88 12 81 20 85 L35 96 L35 39 C35 27 50 26 52 39 L54 78 L58 25 C59 13 75 13 77 26 L78 78 L82 30 C83 18 98 18 100 31 L99 84 L106 49 C109 37 123 41 123 54 L119 112 C117 137 105 157 100 176 Z"
      fill={palette.surface}
      stroke={palette.textSecondary}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {back ? (
      <>
        <Path d="M50 104 Q80 91 108 105" fill="none" stroke={palette.borderMedium} strokeWidth={3} />
        <Circle cx={54} cy={38} r={4} fill={palette.borderMedium} />
        <Circle cx={75} cy={27} r={4} fill={palette.borderMedium} />
        <Circle cx={98} cy={35} r={4} fill={palette.borderMedium} />
        <Circle cx={117} cy={54} r={4} fill={palette.borderMedium} />
      </>
    ) : (
      <>
        <Path d="M47 109 Q78 94 109 108" fill="none" stroke={palette.primaryAction} strokeWidth={4} />
        <Path d="M47 122 Q78 110 107 122" fill="none" stroke={palette.borderSubdued} strokeWidth={2} />
      </>
    )}
  </G>
);

const AnimatedMarker = Animated.createAnimatedComponent(View);

export const HandHygieneSceneAsset: AcademyEducationalAnimationAsset = ({
  scene,
  palette,
  playbackState,
  replayToken,
  reducedMotion,
}) => {
  const gesture = gestureForScene[scene.id] ?? 'palms';
  const artwork = gestureArtwork[gesture];
  const movement = useSharedValue(0);

  useEffect(() => {
    movement.value = 0;
    if (playbackState === 'playing' && !reducedMotion) {
      movement.value = withRepeat(withTiming(1, { duration: 850 }), -1, true);
    } else {
      cancelAnimation(movement);
    }
    return () => cancelAnimation(movement);
  }, [movement, playbackState, reducedMotion, replayToken]);

  const markerStyle = useAnimatedStyle(() => ({
    opacity: 0.72 + movement.value * 0.28,
    transform: [
      { translateX: movement.value * (gesture === 'thumbs' ? 4 : gesture === 'fingertips' ? 7 : 13) },
      { translateY: movement.value * (gesture === 'fingertips' ? -7 : 0) },
      { rotate: `${movement.value * (gesture === 'thumbs' || gesture === 'fingertips' ? 22 : 0)}deg` },
    ],
  }), [gesture]);

  return (
    <View style={styles.frame} testID={`hand-hygiene-art-${scene.id}`}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 320 210"
        preserveAspectRatio="xMidYMid meet"
        accessible={false}
      >
        <Rect x={7} y={7} width={306} height={196} rx={24} fill={palette.surface} />
        <Circle cx={160} cy={104} r={86} fill={palette.surfaceSubdued} opacity={0.45} />
        <G transform={artwork.first}>
          <HandShape palette={palette} back={Boolean(artwork.firstBack)} />
        </G>
        <G transform={artwork.second}>
          <HandShape palette={palette} back={Boolean(artwork.secondBack)} />
        </G>
        <Path
          d={artwork.mark}
          fill="none"
          stroke={palette.primaryAction}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="7 7"
          opacity={0.8}
        />
        {gesture === 'interlaced' ? (
          <G
            fill="none"
            stroke={palette.primaryAction}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={0.9}
          >
            <Path d="M103 74 C124 58 142 92 161 76 S197 61 218 79" />
            <Path d="M103 91 C124 107 142 72 161 89 S197 105 218 86" />
            <Circle cx={160} cy={82} r={7} fill={palette.primaryAction} stroke="none" />
          </G>
        ) : null}
        {gesture === 'backs' ? (
          <G fill="none" stroke={palette.primaryAction} strokeWidth={5} strokeLinecap="round">
            <Path d="M112 74 Q125 94 138 74 Q151 94 164 74 Q177 94 190 74" />
            <Path d="M112 88 Q125 108 138 88 Q151 108 164 88 Q177 108 190 88" />
          </G>
        ) : null}
        {gesture === 'thumbs' ? (
          <G fill="none" stroke={palette.primaryAction} strokeWidth={4} strokeLinecap="round">
            <Circle cx={166} cy={104} r={20} opacity={0.4} />
            <Path d="M180 91 A22 22 0 1 1 150 88" />
            <Path d="M145 87 L150 88 L151 93" />
          </G>
        ) : null}
        {gesture === 'fingertips' ? (
          <G fill="none" stroke={palette.primaryAction} strokeWidth={4} strokeLinecap="round">
            <Circle cx={145} cy={119} r={5} fill={palette.primaryAction} />
            <Circle cx={158} cy={115} r={5} fill={palette.primaryAction} />
            <Circle cx={171} cy={119} r={5} fill={palette.primaryAction} />
            <Path d="M181 117 A25 25 0 1 1 145 99" />
            <Path d="M140 98 L145 99 L146 104" />
          </G>
        ) : null}
      </Svg>
      {!reducedMotion ? (
        <AnimatedMarker
          pointerEvents="none"
          style={[
            styles.marker,
            {
              backgroundColor: palette.surface,
              borderColor: palette.primaryAction,
            },
            gesture === 'thumbs' && styles.thumbMarker,
            gesture === 'fingertips' && styles.fingertipMarker,
            markerStyle,
          ]}
          testID={`hand-hygiene-motion-marker-${scene.id}`}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" accessible={false}>
            <Path
              d="M4 12h14m-5-5 5 5-5 5"
              fill="none"
              stroke={palette.primaryAction}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </AnimatedMarker>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    height: 260,
    minHeight: 260,
    width: '100%',
    position: 'relative',
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  marker: {
    position: 'absolute',
    top: '48%',
    left: '44%',
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 18,
  },
  thumbMarker: { top: '39%', left: '50%' },
  fingertipMarker: { top: '54%', left: '43%' },
});
