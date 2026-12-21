import React, { useEffect, useRef } from 'react';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';
import { useLayoutDirection } from '../localization';
import { useTheme } from '../theme/ThemeContext';
import { motionDuration } from '../hooks/useMotion';
import {
  AppIcon,
  AppIconProps,
  iconSizes,
  iconStrokeWidths,
  resolveAppIcon,
} from './AppIcon';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export type AnimatedIconName =
  | 'tab-pop'
  | 'file-add-pop'
  | 'clipboard-sweep'
  | 'activity-pulse'
  | 'target-lock'
  | 'user-nod'
  | 'bell-ring'
  | 'check-draw'
  | 'chevron-rotate'
  | 'arrow-nudge'
  | 'entrance-pop';

export interface AnimatedAppIconProps extends AppIconProps {
  animationName?: AnimatedIconName;
  trigger?: number;
  active?: boolean;
}

const animationNames = new Set<AnimatedIconName>([
  'tab-pop',
  'file-add-pop',
  'clipboard-sweep',
  'activity-pulse',
  'target-lock',
  'user-nod',
  'bell-ring',
  'check-draw',
  'chevron-rotate',
  'arrow-nudge',
  'entrance-pop',
]);

function isAnimatedIconName(value: unknown): value is AnimatedIconName {
  return typeof value === 'string' && animationNames.has(value as AnimatedIconName);
}

function resolveSize(size: AppIconProps['size']): number {
  if (typeof size === 'number') return size;
  return iconSizes[size ?? 'md'];
}

interface AnimatedWrapperProps {
  animationName: Exclude<AnimatedIconName, 'check-draw'>;
  active: boolean;
  trigger: number;
  nudgeDirection: 1 | -1;
  testID?: string;
  children: React.ReactNode;
}

function AnimatedWrapper({
  animationName,
  active,
  trigger,
  nudgeDirection,
  testID,
  children,
}: AnimatedWrapperProps) {
  const scale = useSharedValue(animationName === 'entrance-pop' ? 0.85 : 1);
  const rotation = useSharedValue(
    animationName === 'chevron-rotate' && active ? 180 : 0,
  );
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(animationName === 'entrance-pop' ? 6 : 0);
  const opacity = useSharedValue(animationName === 'entrance-pop' ? 0 : 1);
  const previousTrigger = useRef(trigger);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (animationName === 'chevron-rotate') {
      rotation.value = withTiming(active ? 180 : 0, {
        duration: motionDuration.chevronRotate,
        easing: Easing.out(Easing.quad),
      });
    }

    const shouldRunEntrance = animationName === 'entrance-pop' && !hasMounted.current;
    const shouldRunTrigger = trigger > previousTrigger.current;
    if (shouldRunEntrance || shouldRunTrigger) {
      switch (animationName) {
        case 'tab-pop':
          scale.value = withSequence(
            withSpring(1.2, { damping: 5, stiffness: 350 }),
            withSpring(1, { damping: 10, stiffness: 220 }),
          );
          break;
        case 'file-add-pop':
          scale.value = withSequence(
            withSpring(1.18, { damping: 5, stiffness: 350 }),
            withSpring(1, { damping: 12, stiffness: 220 }),
          );
          rotation.value = withSequence(
            withTiming(-8, { duration: 90 }),
            withSpring(0, { damping: 8, stiffness: 260 }),
          );
          break;
        case 'clipboard-sweep':
          translateX.value = withSequence(
            withTiming(-4, { duration: 100 }),
            withTiming(0, { duration: 220, easing: Easing.out(Easing.quad) }),
          );
          break;
        case 'activity-pulse':
          scale.value = withSequence(
            withTiming(1.14, { duration: 120, easing: Easing.out(Easing.quad) }),
            withSpring(1, { damping: 8, stiffness: 250 }),
          );
          opacity.value = withSequence(
            withTiming(0.65, { duration: 80 }),
            withTiming(1, { duration: 200 }),
          );
          break;
        case 'target-lock':
          scale.value = withSequence(
            withSpring(1.16, { damping: 5, stiffness: 350 }),
            withSpring(1, { damping: 12, stiffness: 220 }),
          );
          rotation.value = withSequence(
            withTiming(8, { duration: 100 }),
            withSpring(0, { damping: 6, stiffness: 300 }),
          );
          break;
        case 'user-nod':
          translateY.value = withSequence(
            withTiming(-3, { duration: 120, easing: Easing.out(Easing.quad) }),
            withSpring(0, { damping: 8, stiffness: 250 }),
          );
          break;
        case 'bell-ring':
          rotation.value = withSequence(
            withTiming(-12, { duration: 90 }),
            withTiming(10, { duration: 100 }),
            withTiming(-7, { duration: 100 }),
            withTiming(0, { duration: 110 }),
          );
          break;
        case 'arrow-nudge':
          translateX.value = withSequence(
            withTiming(4 * nudgeDirection, { duration: 100, easing: Easing.out(Easing.quad) }),
            withTiming(-2 * nudgeDirection, { duration: 80 }),
            withTiming(0, { duration: 120 }),
          );
          break;
        case 'entrance-pop':
          opacity.value = 0;
          translateY.value = 6;
          scale.value = 0.85;
          opacity.value = withDelay(30, withTiming(1, { duration: 200 }));
          translateY.value = withDelay(
            30,
            withSpring(0, { damping: 14, stiffness: 200 }),
          );
          scale.value = withDelay(
            30,
            withSpring(1, { damping: 10, stiffness: 220 }),
          );
          break;
      }
    }

    previousTrigger.current = trigger;
    hasMounted.current = true;
  }, [
    active,
    animationName,
    nudgeDirection,
    opacity,
    rotation,
    scale,
    translateX,
    translateY,
    trigger,
  ]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${rotation.value}deg` },
      { scale: scale.value },
    ],
  }));

  return (
    <Animated.View style={animatedStyle} testID={testID}>
      {children}
    </Animated.View>
  );
}

interface CheckDrawProps {
  name: AppIconProps['name'];
  size: AppIconProps['size'];
  color?: string;
  strokeWidth: AppIconProps['strokeWidth'];
  accessibilityLabel?: string;
  decorative?: boolean;
  style: AppIconProps['style'];
  testID?: string;
  active: boolean;
  trigger: number;
}

function CheckDrawIcon({
  name,
  size,
  color,
  strokeWidth,
  accessibilityLabel,
  decorative,
  style,
  testID,
  active,
  trigger,
}: CheckDrawProps) {
  const direction = useLayoutDirection();
  const { colors } = useTheme();
  const icon = resolveAppIcon(name, direction);
  const resolvedSize = resolveSize(size);
  const resolvedColor = color ?? colors.foreground;
  const resolvedStrokeWidth = typeof strokeWidth === 'number'
    ? strokeWidth
    : iconStrokeWidths[strokeWidth ?? 'standard'];
  const isDecorative = decorative ?? !accessibilityLabel;
  const tickIndex = name === 'check-circle' ? 1 : 0;
  const dashLength = name === 'check-circle' ? 16 : 22;
  const progress = useSharedValue(active ? 1 : 0);
  const previousTrigger = useRef(trigger);
  const previousActive = useRef(active);

  useEffect(() => {
    const triggered = trigger > previousTrigger.current;
    const activated = active && !previousActive.current;
    if (triggered || activated) {
      progress.value = 0;
      progress.value = withTiming(1, {
        duration: motionDuration.checkDraw,
        easing: Easing.out(Easing.cubic),
      });
    } else if (!active && previousActive.current) {
      progress.value = 0;
    }
    previousTrigger.current = trigger;
    previousActive.current = active;
  }, [active, progress, trigger]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: dashLength * (1 - progress.value),
  }));

  if (icon.some(([tag]) => tag.toLowerCase() !== 'path') || !icon[tickIndex]) {
    return (
      <AppIcon
        name={name}
        size={size}
        color={color}
        strokeWidth={strokeWidth}
        accessibilityLabel={accessibilityLabel}
        decorative={decorative}
        style={style}
        testID={testID}
      />
    );
  }

  const strokeProps = {
    strokeWidth: resolvedStrokeWidth,
    stroke: 'currentColor',
  };
  const svgChildren = icon.map(([tag, attributes], index) => {
    const { key: _iconKey, ...svgAttributes } = attributes;
    const props = {
      ...svgAttributes,
      ...strokeProps,
    };
    if (index === tickIndex) {
      return (
        <AnimatedPath
          key={`${tag}-${index}`}
          {...props}
          strokeDasharray={dashLength}
          animatedProps={animatedProps}
        />
      );
    }
    return <Path key={`${tag}-${index}`} {...props} />;
  });

  return (
    <Svg
      width={resolvedSize}
      height={resolvedSize}
      viewBox="0 0 24 24"
      fill="none"
      color={resolvedColor}
      {...strokeProps}
      accessible={!isDecorative}
      accessibilityLabel={isDecorative ? undefined : accessibilityLabel}
      accessibilityRole={isDecorative ? undefined : 'image'}
      importantForAccessibility={isDecorative ? 'no-hide-descendants' : 'auto'}
      style={style}
      testID={testID ?? `app-icon-${name}`}
    >
      {svgChildren}
    </Svg>
  );
}

export const AnimatedAppIcon: React.FC<AnimatedAppIconProps> = ({
  animationName,
  trigger = 0,
  active = false,
  name,
  ...iconProps
}) => {
  const shouldReduceMotion = useReducedMotion();
  const direction = useLayoutDirection();

  if (!isAnimatedIconName(animationName) || shouldReduceMotion) {
    return <AppIcon name={name} {...iconProps} />;
  }

  if (animationName === 'check-draw') {
    if (name !== 'check' && name !== 'check-circle') {
      return <AppIcon name={name} {...iconProps} />;
    }
    return (
      <CheckDrawIcon
        name={name}
        size={iconProps.size ?? 'md'}
        color={iconProps.color}
        strokeWidth={iconProps.strokeWidth}
        accessibilityLabel={iconProps.accessibilityLabel}
        decorative={iconProps.decorative}
        style={iconProps.style}
        testID={iconProps.testID}
        active={active}
        trigger={trigger}
      />
    );
  }

  const isBack = name === 'back' || name === 'back-chevron'
    || name === 'arrow-left' || name === 'chevron-left';
  const ltrNudgeDirection: 1 | -1 = isBack ? -1 : 1;
  const nudgeDirection = direction === 'rtl'
    ? (ltrNudgeDirection === 1 ? -1 : 1)
    : ltrNudgeDirection;
  const staticIcon = <AppIcon name={name} {...iconProps} />;

  return (
    <AnimatedWrapper
      key={animationName}
      animationName={animationName}
      active={active}
      trigger={trigger}
      nudgeDirection={nudgeDirection}
      testID={iconProps.testID ? `${iconProps.testID}-animation` : undefined}
    >
      {staticIcon}
    </AnimatedWrapper>
  );
};

export default AnimatedAppIcon;
