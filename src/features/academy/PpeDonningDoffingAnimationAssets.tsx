import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { AesThemePalette } from '../../theme/useAesThemePalette';
import type { AcademyEducationalAnimationAsset } from './educational-animation-assets';

type Props = React.ComponentProps<AcademyEducationalAnimationAsset>;

const SCENE_STAGE_COUNT: Readonly<Record<string, number>> = {
  'ppe-donning-gown': 2,
  'ppe-donning-mask': 2,
  'ppe-donning-eye-protection': 2,
  'ppe-donning-gloves': 2,
  'ppe-doffing-first-glove': 2,
  'ppe-doffing-second-glove': 2,
  'ppe-doffing-eye-protection': 2,
  'ppe-doffing-gown': 3,
  'ppe-doffing-mask': 3,
  'ppe-doffing-hand-hygiene': 1,
};

const AnimatedProgression = Animated.createAnimatedComponent(View);

function Backdrop({
  palette,
  stages,
  ordered,
}: {
  palette: AesThemePalette;
  stages: number;
  ordered: boolean;
}) {
  return (
    <Svg
      width="100%"
      height="100%"
      style={StyleSheet.absoluteFill}
      viewBox="0 0 320 260"
      preserveAspectRatio="xMidYMid meet"
      accessible={false}
    >
      <Rect x={4} y={4} width={312} height={252} rx={18} fill={palette.surface} />
      {Array.from({ length: stages - 1 }, (_, index) => {
        const x = ((index + 1) * 320) / stages;
        return (
          <Path
            key={x}
            d={`M${x} 12 V248`}
            stroke={palette.borderSubdued}
            strokeWidth={2}
          />
        );
      })}
      {ordered ? Array.from({ length: stages }, (_, index) => {
        const x = (index * 320) / stages + 14;
        return (
          <G key={`state-${index + 1}`}>
            <Circle cx={x} cy={18} r={8} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={1.5} />
            <SvgText x={x} y={22} fill={palette.textPrimary} fontSize={11} fontWeight="bold" textAnchor="middle">
              {index + 1}
            </SvgText>
          </G>
        );
      }) : null}
    </Svg>
  );
}

function Hand({
  palette,
  x,
  y,
  scale = 1,
  rotate = 0,
  gloved = false,
  palmSurface = false,
  testID,
}: {
  palette: AesThemePalette;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  gloved?: boolean;
  palmSurface?: boolean;
  testID?: string;
}) {
  const fill = gloved ? palette.primaryAction : palette.surfaceSubdued;
  const outline = palette.textSecondary;
  return (
    <G
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
      testID={testID}
    >
      <Path
        d="M22 104 L22 70 L13 59 Q8 54 12 49 Q16 45 21 50 L27 56 L27 16 Q27 9 33 9 Q39 9 39 16 L39 43 L40 7 Q40 1 46 1 Q52 1 52 7 L52 43 L53 12 Q53 6 59 6 Q65 6 65 12 L64 47 L66 24 Q67 18 73 19 Q79 20 78 27 L76 63 Q75 78 65 88 L62 108 Z"
        fill={fill}
        stroke={outline}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {gloved && palmSurface ? (
        <G
          fill="none"
          stroke={palette.surface}
          strokeWidth={2.2}
          strokeLinecap="round"
          testID="glove-palm-creases"
        >
          <Path d="M29 58 Q48 51 68 60" />
          <Path d="M29 68 Q48 61 67 70" />
          <Path d="M33 78 Q48 72 63 80" />
        </G>
      ) : gloved ? (
        <G
          fill="none"
          stroke={palette.surface}
          strokeWidth={2}
          strokeLinecap="round"
          testID="glove-surface-stitching"
        >
          <Path d="M28 58 Q48 48 69 60" />
          <Path d="M28 67 Q48 58 68 69" />
          <Path d="M31 78 Q48 70 64 79" />
        </G>
      ) : (
        <G fill="none" stroke={outline} strokeWidth={2} strokeLinecap="round">
          <Path d="M31 62 Q49 54 67 63" />
          <Path d="M37 70 Q49 66 59 70" />
        </G>
      )}
      <Path
        d="M22 99 Q42 105 63 98"
        fill="none"
        stroke={outline}
        strokeWidth={3}
      />
    </G>
  );
}

function FrontGown({ cx, palette }: { cx: number; palette: AesThemePalette }) {
  return (
    <G>
      <Circle cx={cx} cy={29} r={14} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
      <Path d={`M${cx - 11} 42 L${cx - 11} 51 L${cx + 11} 51 L${cx + 11} 42`} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={2} />
      <Path
        d={`M${cx - 22} 49 L${cx - 43} 59 L${cx - 54} 107 L${cx - 41} 111 L${cx - 33} 86 L${cx - 32} 230 L${cx + 32} 230 L${cx + 33} 86 L${cx + 41} 111 L${cx + 54} 107 L${cx + 43} 59 L${cx + 22} 49 Z`}
        fill={palette.primaryAction}
        stroke={palette.textSecondary}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <Path d={`M${cx - 12} 51 L${cx} 72 L${cx + 12} 51 M${cx} 72 V224 M${cx - 30} 196 H${cx + 30}`}
        fill="none" stroke={palette.surface} strokeWidth={3} />
      <Path d={`M${cx - 51} 105 L${cx - 43} 109 M${cx + 51} 105 L${cx + 43} 109`}
        stroke={palette.textPrimary} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

function RearGown({ cx, palette, tiesReleased = false }: {
  cx: number; palette: AesThemePalette; tiesReleased?: boolean;
}) {
  return (
    <G>
      <Circle cx={cx} cy={29} r={14} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
      <Path d={`M${cx - 12} 27 Q${cx} 8 ${cx + 12} 27`} fill="none" stroke={palette.textSecondary} strokeWidth={5} />
      <Path
        d={`M${cx - 22} 49 L${cx - 43} 59 L${cx - 54} 107 L${cx - 41} 111 L${cx - 33} 86 L${cx - 32} 230 L${cx + 32} 230 L${cx + 33} 86 L${cx + 41} 111 L${cx + 54} 107 L${cx + 43} 59 L${cx + 22} 49 Z`}
        fill={palette.primaryAction}
        stroke={palette.textSecondary}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <Path d={`M${cx} 52 V228 M${cx - 31} 194 H${cx + 31}`} fill="none" stroke={palette.surface} strokeWidth={3} />
      {tiesReleased ? (
        <Path d={`M${cx - 9} 57 L${cx - 24} 67 L${cx - 10} 77 M${cx + 9} 57 L${cx + 24} 67 L${cx + 10} 77 M${cx - 22} 194 L${cx - 39} 207 L${cx - 23} 218 M${cx + 22} 194 L${cx + 39} 207 L${cx + 23} 218`}
          fill="none" stroke={palette.surface} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
          testID="gown-rear-ties-released" />
      ) : (
        <Path
          d={`M${cx - 11} 53 Q${cx - 27} 59 ${cx - 13} 65 L${cx} 58 L${cx + 13} 65 Q${cx + 27} 59 ${cx + 11} 53 M${cx - 31} 191 Q${cx - 43} 200 ${cx - 29} 206 L${cx} 196 L${cx + 29} 206 Q${cx + 43} 200 ${cx + 31} 191`}
          fill="none"
          stroke={palette.surface}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          testID="gown-fastening-bows"
        />
      )}
    </G>
  );
}

function ProfileMask({
  x,
  y,
  palette,
  fastened = true,
  removed = false,
  lowerTieReleased = false,
  upperTieReleased = false,
}: {
  x: number;
  y: number;
  palette: AesThemePalette;
  fastened?: boolean;
  removed?: boolean;
  lowerTieReleased?: boolean;
  upperTieReleased?: boolean;
}) {
  const outline = palette.textSecondary;
  const upperReleased = !fastened || upperTieReleased;
  const lowerReleased = !fastened || lowerTieReleased;
  const upperBand = upperReleased
    ? 'M86 59 C72 39 53 25 36 28 C20 31 16 42 19 53'
    : 'M86 59 C72 39 53 25 36 28 C20 31 16 42 19 53 C21 60 25 64 30 67';
  const lowerBand = lowerReleased
    ? 'M84 92 C67 108 49 114 34 106 C20 99 17 87 20 77'
    : 'M84 92 C67 108 49 114 34 106 C20 99 17 87 20 77 C22 72 26 69 30 68';
  return (
    <G transform={`translate(${x} ${y})`}>
      <Path d="M18 45 Q17 9 60 8 Q97 10 101 49 L108 60 L100 66 L103 83 Q91 104 64 104 Q38 100 28 82 L20 70 Z"
        fill={palette.surfaceSubdued} stroke={outline} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M22 40 Q23 10 60 8 Q92 10 100 43 Q74 28 43 33 Z" fill={outline} />
      <Circle cx={83} cy={55} r={2.2} fill={outline} />
      <Path d="M97 70 Q103 72 106 68" fill="none" stroke={outline} strokeWidth={2} />
      {!removed ? (
        <G testID="mask-nose-chin-coverage">
          <Path d="M97 57 Q109 57 112 63 L111 91 Q99 101 82 96 L84 62 Z"
            fill={palette.primaryAction} stroke={outline} strokeWidth={3} strokeLinejoin="round" />
          <Path d="M87 68 Q99 74 109 68 M86 80 Q98 85 109 80" fill="none" stroke={palette.surface} strokeWidth={2} />
          <Path
            d={`${upperBand} ${lowerBand}`}
            fill="none"
            stroke={palette.primaryAction}
            strokeWidth={3}
            strokeLinecap="round"
            testID="mask-head-neck-bands"
          />
          {upperReleased || lowerReleased ? (
            <Path
              d={`${upperReleased ? 'M19 53 L7 45 L3 36' : ''} ${lowerReleased ? 'M20 77 L8 83 L4 94' : ''}`}
              fill="none"
              stroke={palette.primaryAction}
              strokeWidth={3}
              strokeLinecap="round"
              testID="mask-free-band-ends"
            />
          ) : null}
        </G>
      ) : null}
    </G>
  );
}

function GoggleFace({
  cx,
  palette,
  hands,
}: {
  cx: number;
  palette: AesThemePalette;
  hands: 'holding' | 'adjusting' | 'none';
}) {
  const worn = hands === 'adjusting';
  const lensY = worn ? 72 : 145;
  const handY = worn ? 0 : 70;
  return (
    <G>
      <Circle cx={cx} cy={76} r={39} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
      <Path d={`M${cx - 28} 62 Q${cx} 35 ${cx + 28} 62`} fill="none" stroke={palette.textSecondary} strokeWidth={7} />
      <Circle cx={cx - 12} cy={78} r={2.5} fill={palette.textSecondary} />
      <Circle cx={cx + 12} cy={78} r={2.5} fill={palette.textSecondary} />
      <Path d={`M${cx - 8} 96 Q${cx} 101 ${cx + 8} 96`} fill="none" stroke={palette.textSecondary} strokeWidth={2} />
      <G testID={worn ? 'goggles-positioned-over-eyes' : 'goggles-held-by-side-arms'}>
        <Path d={`M${cx - 36} ${lensY} Q${cx - 18} ${lensY - 11} ${cx - 3} ${lensY} L${cx - 4} ${lensY + 25} Q${cx - 20} ${lensY + 33} ${cx - 35} ${lensY + 24} Z M${cx + 3} ${lensY} Q${cx + 19} ${lensY - 11} ${cx + 36} ${lensY} L${cx + 35} ${lensY + 24} Q${cx + 20} ${lensY + 33} ${cx + 4} ${lensY + 25} Z`}
          fill={palette.surface} stroke={palette.primaryAction} strokeWidth={3} />
        <Path d={`M${cx - 4} ${lensY + 9} Q${cx} ${lensY + 5} ${cx + 4} ${lensY + 9} M${cx - 39} ${lensY + 5} L${cx - 52} ${lensY + 1} M${cx + 39} ${lensY + 5} L${cx + 52} ${lensY + 1}`}
          fill="none" stroke={palette.textSecondary} strokeWidth={3} strokeLinecap="round" />
      </G>
      {hands !== 'none' ? (
        <G testID={worn ? 'goggles-fingers-adjust-side-arms' : 'goggles-held-at-side-arms'}>
          {[-1, 1].map((direction) => (
            <G key={direction} transform={`translate(${cx} ${handY}) scale(${direction} 1)`}>
              <Path d="M49 82 L47 75 Q46 70 50 68 Q54 66 57 71 L60 75 L59 68 Q60 63 64 64 Q68 65 68 70 L69 68 Q73 66 75 70 L75 79 Q76 86 70 92 L63 99 L52 95 Z"
                fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} strokeLinejoin="round" />
              <Path d="M50 72 Q54 76 58 73 M60 69 Q64 72 68 69 M68 71 Q71 74 75 71"
                fill="none" stroke={palette.textSecondary} strokeWidth={2} strokeLinecap="round" />
            </G>
          ))}
        </G>
      ) : null}
    </G>
  );
}

function Sleeve({ x, y, width, palette }: {
  x: number; y: number; width: number; palette: AesThemePalette;
}) {
  return (
    <G>
      <Rect x={x} y={y} width={width} height={50} rx={10} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
      <Path d={`M${x + 7} ${y + 8} H${x + width - 7} M${x + 14} ${y + 19} V${y + 44} M${x + width - 14} ${y + 19} V${y + 44}`}
        fill="none" stroke={palette.borderSubdued} strokeWidth={2.5} />
    </G>
  );
}

function PinchAtCuff({ x, y, palette }: { x: number; y: number; palette: AesThemePalette }) {
  return (
    <G testID="fingers-pull-glove-cuff-over-sleeve">
      <Path d={`M${x + 126} ${y + 105} L${x + 111} ${y + 73} Q${x + 106} ${y + 62} ${x + 96} ${y + 54} L${x + 78} ${y + 45} Q${x + 72} ${y + 42} ${x + 75} ${y + 37} Q${x + 78} ${y + 32} ${x + 84} ${y + 36} L${x + 99} ${y + 43} L${x + 94} ${y + 33} Q${x + 92} ${y + 27} ${x + 97} ${y + 24} Q${x + 103} ${y + 22} ${x + 106} ${y + 30} L${x + 114} ${y + 49} Q${x + 122} ${y + 61} ${x + 132} ${y + 69} L${x + 142} ${y + 101} Z`}
        fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} strokeLinejoin="round" />
      <Path d={`M${x + 78} ${y + 45} Q${x + 85} ${y + 50} ${x + 91} ${y + 45} M${x + 94} ${y + 34} Q${x + 100} ${y + 38} ${x + 105} ${y + 33}`}
        fill="none" stroke={palette.textSecondary} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

function GloveDonningStages({ palette }: { palette: AesThemePalette }) {
  return (
    <>
      {[0, 1].map((stage) => {
        const cx = stage === 0 ? 80 : 240;
        return (
          <G key={cx} testID={`glove-donning-state-${stage + 1}`}>
            <Sleeve x={cx - 35} y={176} width={70} palette={palette} />
            <Hand palette={palette} x={cx - 35} y={65} scale={0.95} gloved testID={`gloved-hand-${stage + 1}`} />
            <Path
              d={stage === 0
                ? `M${cx - 35} 162 Q${cx} 152 ${cx + 35} 162 L${cx + 33} 175 Q${cx} 167 ${cx - 33} 175 Z`
                : `M${cx - 35} 163 Q${cx} 155 ${cx + 35} 163 L${cx + 35} 188 Q${cx} 180 ${cx - 35} 188 Z`}
              fill={palette.primaryAction}
              stroke={palette.textSecondary}
              strokeWidth={3.5}
              testID={stage === 1 ? 'glove-cuff-over-gown-cuff' : 'glove-cuff-being-pulled'}
            />
            <Path d={stage === 1 ? `M${cx - 32} 169 Q${cx} 177 ${cx + 32} 169` : `M${cx - 30} 169 Q${cx} 174 ${cx + 30} 169`}
              fill="none" stroke={palette.surface} strokeWidth={2.5} />
            <PinchAtCuff x={cx - 58} y={stage === 0 ? 119 : 124} palette={palette} />
          </G>
        );
      })}
    </>
  );
}

function GraspingHand({ x, y, palette }: { x: number; y: number; palette: AesThemePalette }) {
  return (
    <G testID="gloved-hand-grasps-opposite-glove-palm">
      <Path d={`M${x + 94} ${y + 87} L${x + 77} ${y + 62} Q${x + 71} ${y + 53} ${x + 58} ${y + 49} L${x + 40} ${y + 39} Q${x + 33} ${y + 35} ${x + 29} ${y + 41} Q${x + 26} ${y + 47} ${x + 34} ${y + 52} L${x + 51} ${y + 61} L${x + 35} ${y + 55} Q${x + 27} ${y + 52} ${x + 24} ${y + 59} Q${x + 22} ${y + 66} ${x + 31} ${y + 71} L${x + 55} ${y + 84} Q${x + 70} ${y + 91} ${x + 84} ${y + 99} Z`}
        fill={palette.primaryAction}
        stroke={palette.textSecondary}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <Path d={`M${x + 37} ${y + 46} Q${x + 49} ${y + 57} ${x + 63} ${y + 58} M${x + 32} ${y + 65} Q${x + 46} ${y + 72} ${x + 57} ${y + 78}`}
        fill="none" stroke={palette.surface} strokeWidth={2.5} strokeLinecap="round" />
    </G>
  );
}

function GloveBundle({ x, y, palette, count = 1 }: {
  x: number; y: number; palette: AesThemePalette; count?: number;
}) {
  return (
    <G testID={count === 2 ? 'two-inside-out-gloves' : 'inside-out-glove-bundle'}>
      {Array.from({ length: count }, (_, index) => (
        <G key={index} transform={`translate(${x + index * 13} ${y - index * 7}) scale(1.2) rotate(${index ? 12 : -8})`}>
          <Path d="M4 28 L7 14 Q9 8 14 11 L17 20 L19 5 Q21 0 26 4 L27 19 L32 9 Q37 6 39 12 L35 29 Q33 38 24 42 L10 39 Z"
            fill={palette.surface} stroke={palette.primaryAction} strokeWidth={3} strokeLinejoin="round" />
          <Path d="M10 31 Q22 25 33 31 M12 35 Q22 31 30 35" fill="none" stroke={palette.textSecondary} strokeWidth={1.8} />
        </G>
      ))}
    </G>
  );
}

function ProfileGoggles({ x, y, palette, lifted = false }: {
  x: number; y: number; palette: AesThemePalette; lifted?: boolean;
}) {
  const lensY = lifted ? 13 : 65;
  return (
    <G transform={`translate(${x} ${y})`}>
      <Path d="M18 45 Q18 10 58 8 Q92 9 99 44 L105 57 L98 64 L101 82 Q87 104 62 103 Q37 101 27 81 L20 67 Z"
        fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
      <Path d="M22 40 Q25 11 58 8 Q88 9 98 41 Q75 27 45 33 Z" fill={palette.textSecondary} />
      <Circle cx={84} cy={57} r={2} fill={palette.textSecondary} />
      <Path d="M94 91 Q104 88 113 94 L111 112 Q99 120 86 113 L88 99 Z"
        fill={palette.primaryAction} stroke={palette.textSecondary} strokeWidth={2.5} />
      <Path d="M90 99 Q101 104 111 99 M89 107 Q100 112 111 107"
        fill="none" stroke={palette.surface} strokeWidth={1.5} />
      <G testID="goggle-front-surface-pattern">
        <Path d={`M${90} ${lensY} Q${101} ${lensY - 5} ${111} ${lensY} L${109} ${lensY + 24} Q${98} ${lensY + 29} ${88} ${lensY + 23} Z`}
          fill={palette.surface} stroke={palette.primaryAction} strokeWidth={3} />
        <Path d={`M92 ${lensY + 5} L106 ${lensY + 17} M92 ${lensY + 13} L104 ${lensY + 23}`}
          stroke={palette.textSecondary} strokeWidth={1.5} />
        <Path d={lifted ? `M89 ${lensY + 3} L54 ${lensY - 1}` : `M89 ${lensY + 3} L55 49`}
          stroke={palette.textSecondary} strokeWidth={4} strokeLinecap="round" />
      </G>
    </G>
  );
}

function RearStrapGrip({ x, y, palette }: { x: number; y: number; palette: AesThemePalette }) {
  return (
    <G testID="hands-grip-rear-side-arms">
      <Path d={`M${x - 52} ${y + 94} L${x - 36} ${y + 72} Q${x - 24} ${y + 59} ${x - 17} ${y + 43} L${x - 12} ${y + 24} Q${x - 10} ${y + 17} ${x - 4} ${y + 19} L${x} ${y + 24} L${x - 7} ${y + 35} L${x + 3} ${y + 29} Q${x + 10} ${y + 27} ${x + 12} ${y + 33} Q${x + 14} ${y + 39} ${x + 7} ${y + 44} L${x - 8} ${y + 55} L${x - 20} ${y + 76} L${x - 28} ${y + 99} Z`}
        fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} strokeLinejoin="round" />
      <Path d={`M${x - 11} ${y + 25} Q${x - 2} ${y + 32} ${x + 6} ${y + 28}`}
        fill="none" stroke={palette.textSecondary} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

function MaskBandGrip({ x, y, palette }: { x: number; y: number; palette: AesThemePalette }) {
  return (
    <G testID="hands-grip-mask-bands">
      <Path d={`M${x - 52} ${y + 90} L${x - 37} ${y + 70} Q${x - 25} ${y + 57} ${x - 17} ${y + 40} L${x - 11} ${y + 20} Q${x - 9} ${y + 13} ${x - 3} ${y + 15} L${x + 1} ${y + 20} L${x - 6} ${y + 31} L${x + 4} ${y + 25} Q${x + 11} ${y + 23} ${x + 13} ${y + 29} Q${x + 15} ${y + 35} ${x + 8} ${y + 40} L${x - 7} ${y + 52} L${x - 19} ${y + 73} L${x - 28} ${y + 95} Z`}
        fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} strokeLinejoin="round" />
      <Path d={`M${x - 10} ${y + 21} Q${x - 1} ${y + 28} ${x + 7} ${y + 24}`}
        fill="none" stroke={palette.textSecondary} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

function GownRemovalStages({ palette }: { palette: AesThemePalette }) {
  const centers = [52, 160, 268];
  return (
    <>
      {centers.map((cx, index) => (
        <G key={cx} testID={`gown-removal-state-${index + 1}`}>
          {index === 0 ? (
            <G>
              <RearGown cx={cx} palette={palette} tiesReleased />
            </G>
          ) : null}
          {index === 1 ? (
            <G testID="gown-inside-only-away-from-body">
              <Circle cx={cx} cy={31} r={14} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
              <Path d={`M${cx - 11} 35 Q${cx} 39 ${cx + 11} 35 L${cx + 12} 43 L${cx - 12} 43 Z`}
                fill={palette.primaryAction} stroke={palette.textSecondary} strokeWidth={2} />
              <Path d={`M${cx - 16} 49 L${cx - 24} 59 L${cx - 20} 139 L${cx + 20} 139 L${cx + 24} 59 L${cx + 16} 49 Z`}
                fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
              <Path d={`M${cx - 14} 58 Q${cx - 28} 59 ${cx - 35} 71 L${cx - 31} 98 M${cx + 14} 58 Q${cx + 28} 59 ${cx + 35} 71 L${cx + 31} 98`}
                fill="none" stroke={palette.surfaceSubdued} strokeWidth={9} strokeLinecap="round" />
              <Path d={`M${cx - 18} 51 L${cx - 39} 56 L${cx - 50} 82 L${cx - 42} 124 L${cx - 26} 115 L${cx - 22} 79 Z M${cx + 18} 51 L${cx + 39} 56 L${cx + 50} 82 L${cx + 42} 124 L${cx + 26} 115 L${cx + 22} 79 Z`}
                fill={palette.primaryAction} stroke={palette.textSecondary} strokeWidth={3} strokeLinejoin="round" />
              <Path d={`M${cx - 21} 59 L${cx - 36} 62 L${cx - 45} 84 L${cx - 39} 112 L${cx - 29} 106 L${cx - 25} 78 Z M${cx + 21} 59 L${cx + 36} 62 L${cx + 45} 84 L${cx + 39} 112 L${cx + 29} 106 L${cx + 25} 78 Z`}
                fill={palette.surface} stroke={palette.textSecondary} strokeWidth={2} strokeLinejoin="round" />
              <Path d={`M${cx - 35} 71 Q${cx - 31} 66 ${cx - 27} 70 L${cx - 23} 78 Q${cx - 22} 83 ${cx - 27} 86 L${cx - 36} 83 Z M${cx + 35} 71 Q${cx + 31} 66 ${cx + 27} 70 L${cx + 23} 78 Q${cx + 22} 83 ${cx + 27} 86 L${cx + 36} 83 Z`}
                fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={2.5} strokeLinejoin="round"
                testID="gown-hands-contact-inside" />
            </G>
          ) : null}
          {index === 2 ? (
            <G testID="gown-turned-inward-bundle">
              <Circle cx={cx} cy={34} r={14} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
              <Path d={`M${cx - 11} 37 Q${cx} 41 ${cx + 11} 37 L${cx + 12} 45 L${cx - 12} 45 Z`}
                fill={palette.primaryAction} stroke={palette.textSecondary} strokeWidth={2} />
              <Path d={`M${cx - 17} 49 L${cx - 23} 58 L${cx - 20} 137 L${cx + 20} 137 L${cx + 23} 58 L${cx + 17} 49 Z`}
                fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
              <Path d={`M${cx - 20} 69 L${cx - 34} 113 M${cx + 20} 69 L${cx + 34} 113`}
                fill="none" stroke={palette.surfaceSubdued} strokeWidth={9} strokeLinecap="round" />
              <Path d={`M${cx - 35} 158 Q${cx - 47} 147 ${cx - 39} 137 L${cx - 20} 143 L${cx} 135 L${cx + 20} 143 L${cx + 39} 137 Q${cx + 47} 147 ${cx + 35} 158 L${cx + 25} 176 Q${cx} 185 ${cx - 25} 176 Z`}
                fill={palette.surfaceSubdued} stroke={palette.primaryAction} strokeWidth={3} strokeLinejoin="round" />
              <Path d={`M${cx - 29} 153 Q${cx - 14} 146 ${cx - 3} 154 L${cx} 168 Q${cx - 15} 175 ${cx - 28} 166 Z M${cx + 29} 153 Q${cx + 14} 146 ${cx + 3} 154 L${cx} 168 Q${cx + 15} 175 ${cx + 28} 166 Z`}
                fill={palette.surface} stroke={palette.textSecondary} strokeWidth={2} />
              <Path d={`M${cx - 45} 145 Q${cx - 38} 137 ${cx - 33} 144 L${cx - 28} 153 Q${cx - 27} 159 ${cx - 33} 162 L${cx - 42} 155 Z M${cx + 45} 145 Q${cx + 38} 137 ${cx + 33} 144 L${cx + 28} 153 Q${cx + 27} 159 ${cx + 33} 162 L${cx + 42} 155 Z`}
                fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={2.5} strokeLinejoin="round"
                testID="gown-bundle-holding-hands" />
              <Path d={`M${cx - 17} 147 Q${cx} 157 ${cx + 17} 147 M${cx - 20} 165 Q${cx} 174 ${cx + 20} 165`}
                fill="none" stroke={palette.primaryAction} strokeWidth={2.5} strokeLinecap="round" />
            </G>
          ) : null}
        </G>
      ))}
    </>
  );
}

function MaskRemovalStages({ palette }: { palette: AesThemePalette }) {
  return (
    <>
      <G testID="mask-removal-state-lower-band">
        <ProfileMask x={-2} y={55} palette={palette} lowerTieReleased />
        <MaskBandGrip x={17} y={119} palette={palette} />
      </G>
      <G testID="mask-removal-state-upper-band">
        <ProfileMask x={107} y={55} palette={palette} upperTieReleased />
        <MaskBandGrip x={126} y={95} palette={palette} />
      </G>
      <G testID="mask-removal-state-held-by-bands">
        <ProfileMask x={201} y={55} palette={palette} removed />
        <Path d="M271 164 Q284 144 294 137 M275 179 Q291 155 298 140"
          fill="none" stroke={palette.primaryAction} strokeWidth={3} strokeLinecap="round" />
        <Path d="M270 162 Q284 156 299 162 L299 181 Q284 187 270 181 Z"
          fill={palette.primaryAction} stroke={palette.textSecondary} strokeWidth={3} />
        <Path d="M273 168 Q285 172 297 168 M273 175 Q285 179 297 175"
          fill="none" stroke={palette.surface} strokeWidth={2} />
        <Path d="M291 132 Q283 129 281 134 L286 142 Q292 146 300 141 L302 135"
          fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} strokeLinejoin="round" />
      </G>
    </>
  );
}

function GownEndpoint({ palette }: { palette: AesThemePalette }) {
  return (
    <G testID="ppe-removed-endpoint-no-method">
      <Circle cx={160} cy={40} r={18} fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} />
      <Path d="M143 58 L130 72 L121 133 L135 139 L143 107 L145 210 L175 210 L177 107 L185 139 L199 133 L190 72 L177 58 Z"
        fill={palette.surfaceSubdued} stroke={palette.textSecondary} strokeWidth={3} strokeLinejoin="round" />
      <Path d="M130 75 L112 127 L120 132 M190 75 L208 127 L200 132"
        fill="none" stroke={palette.surfaceSubdued} strokeWidth={11} strokeLinecap="round" />
      <Path d="M116 132 L107 161 M204 132 L213 161"
        fill="none" stroke={palette.textSecondary} strokeWidth={7} strokeLinecap="round" />
      <Path d="M137 62 Q160 79 183 62" fill="none" stroke={palette.borderSubdued} strokeWidth={2} />
    </G>
  );
}

function SceneArtwork({ sceneId, palette }: { sceneId: string; palette: AesThemePalette }) {
  switch (sceneId) {
    case 'ppe-donning-gown':
      return (
        <>
          <FrontGown cx={80} palette={palette} />
          <RearGown cx={240} palette={palette} />
        </>
      );
    case 'ppe-donning-mask':
      return (
        <>
          <G testID="mask-donning-state-bands-held">
            <ProfileMask x={8} y={67} palette={palette} fastened={false} />
          </G>
          <G testID="mask-donning-state-fastened">
            <ProfileMask x={168} y={67} palette={palette} />
          </G>
        </>
      );
    case 'ppe-donning-eye-protection':
      return (
        <>
          <GoggleFace cx={80} palette={palette} hands="holding" />
          <GoggleFace cx={240} palette={palette} hands="adjusting" />
        </>
      );
    case 'ppe-donning-gloves':
      return <GloveDonningStages palette={palette} />;
    case 'ppe-doffing-first-glove':
      return (
        <>
          <G testID="first-glove-grasp-state">
            <Hand palette={palette} x={30} y={72} scale={1.05} gloved palmSurface testID="target-glove-palm" />
            <GraspingHand x={45} y={91} palette={palette} />
          </G>
          <G testID="first-glove-peeled-state">
            <Hand palette={palette} x={190} y={72} scale={1.05} testID="bare-hand-after-first-glove" />
            <Hand palette={palette} x={225} y={83} scale={0.78} gloved testID="still-gloved-hand-holds-removed-glove" />
            <GloveBundle x={239} y={147} palette={palette} />
          </G>
        </>
      );
    case 'ppe-doffing-second-glove':
      return (
        <>
          <G testID="bare-fingers-under-cuff-state">
            <Hand palette={palette} x={46} y={38} scale={1.05} gloved testID="remaining-gloved-hand" />
            <Path
              d="M75 219 L76 186 Q76 177 81 171 L82 150 Q83 145 87 146 Q91 147 90 153 L91 168 L94 146 Q96 141 100 145 L100 169 L104 151 Q108 147 111 152 L109 173 Q120 177 120 186 L117 219 Z"
              fill={palette.surfaceSubdued}
              stroke={palette.textSecondary}
              strokeWidth={3}
              strokeLinejoin="round"
              testID="bare-hand-approaches-under-cuff"
            />
            <Path d="M67 143 Q91 133 116 143 L115 158 Q91 152 67 160 Z"
              fill={palette.primaryAction} stroke={palette.textSecondary} strokeWidth={3} />
            <Ellipse cx={91} cy={152} rx={16} ry={5} fill={palette.surface} stroke={palette.textSecondary} strokeWidth={2} />
            <Path d="M82 177 Q83 164 85 153 M91 175 Q92 162 92 152 M100 176 Q100 164 99 153"
              fill="none" stroke={palette.surfaceSubdued} strokeWidth={5} strokeLinecap="round" testID="bare-fingers-under-glove-cuff" />
            <Path d="M82 177 Q83 164 85 153 M91 175 Q92 162 92 152 M100 176 Q100 164 99 153"
              fill="none" stroke={palette.textSecondary} strokeWidth={1.5} strokeLinecap="round" />
          </G>
          <G testID="second-glove-turned-over-first-state">
            <Hand palette={palette} x={204} y={58} scale={1.05} testID="bare-hand-after-second-glove" />
            <GloveBundle x={225} y={158} palette={palette} count={2} />
          </G>
        </>
      );
    case 'ppe-doffing-eye-protection':
      return (
        <>
          <G testID="eye-protection-before-removal">
            <ProfileGoggles x={7} y={46} palette={palette} />
            <RearStrapGrip x={62} y={78} palette={palette} />
          </G>
          <G testID="eye-protection-lifted-by-rear-arms">
            <ProfileGoggles x={167} y={46} palette={palette} lifted />
            <RearStrapGrip x={222} y={78} palette={palette} />
          </G>
        </>
      );
    case 'ppe-doffing-gown':
      return <GownRemovalStages palette={palette} />;
    case 'ppe-doffing-mask':
      return <MaskRemovalStages palette={palette} />;
    case 'ppe-doffing-hand-hygiene':
      return <GownEndpoint palette={palette} />;
    default:
      return null;
  }
}

export const PpeDonningDoffingSceneAsset: AcademyEducationalAnimationAsset = ({
  scene,
  palette,
  playbackState,
  replayToken,
  reducedMotion,
}: Props) => {
  const stages = SCENE_STAGE_COUNT[scene.id];
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
  }, [progress, replayToken, scene.id]);

  useEffect(() => {
    if (playbackState === 'playing' && !reducedMotion) {
      progress.value = withTiming(1, { duration: Math.max(900, stages * 850) });
    } else {
      cancelAnimation(progress);
    }
    return () => cancelAnimation(progress);
  }, [playbackState, progress, reducedMotion, replayToken, scene.id, stages]);

  const progressionStyle = useAnimatedStyle(() => ({
    left: `${progress.value * Math.max(0, 100 - 100 / stages)}%`,
  }), [stages]);

  if (!stages) {
    return (
      <View style={styles.frame} testID={`ppe-animation-art-${scene.id}-unavailable`}>
        <Svg width="100%" height="100%" viewBox="0 0 320 260" accessible={false}>
          <Rect x={4} y={4} width={312} height={252} rx={18} fill={palette.surfaceSubdued} />
          <Circle cx={160} cy={130} r={22} fill={palette.banners.warning.bg} />
        </Svg>
      </View>
    );
  }

  const stageWidth: `${number}%` = `${100 / stages}%`;
  return (
    <View
      style={styles.frame}
      testID={`ppe-animation-art-${scene.id}`}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Backdrop
          palette={palette}
          stages={stages}
          ordered={
            scene.id !== 'ppe-donning-gown'
            && scene.id !== 'ppe-donning-mask'
            && scene.id !== 'ppe-doffing-hand-hygiene'
          }
        />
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
      {playbackState === 'playing' && !reducedMotion && stages > 1 ? (
        <AnimatedProgression
          pointerEvents="none"
          style={[styles.progression, { width: stageWidth, borderColor: palette.primaryAction }, progressionStyle]}
          testID={`ppe-animation-progress-${scene.id}`}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    height: 260,
    minHeight: 260,
    alignItems: 'stretch',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  progression: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 3,
    borderRadius: 16,
    left: 0,
    right: undefined,
  },
});
