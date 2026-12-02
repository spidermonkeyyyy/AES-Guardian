import React from 'react';
import { View } from 'react-native';
import type { ReactTestRendererNode } from 'react-test-renderer';
import { act, render } from '@testing-library/react-native';
import { resolveLayoutDirection, setLocale } from '../../localization';
import { ThemeProvider } from '../../theme/ThemeContext';
import { AnimatedAppIcon, AnimatedIconName } from '../AnimatedAppIcon';
import { appIconRegistry, resolveAppIcon } from '../AppIcon';

const mockHugeiconsIcon = jest.requireMock('@hugeicons/react-native').HugeiconsIcon as jest.Mock;
const mockReducedMotion = jest.requireMock('react-native-reanimated')
  .useReducedMotion as jest.Mock;

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.createAnimatedComponent = (component: React.ComponentType) => component;
  Reanimated.useReducedMotion = jest.fn(
    () => Boolean((globalThis as typeof globalThis & { __sanadReducedMotion?: boolean }).__sanadReducedMotion),
  );
  return Reanimated;
});

jest.mock('react-native-svg', () => {
  const ReactRuntime = require('react');
  const { View: NativeView } = require('react-native');
  const createSvgComponent = (name: string) => {
    const Component = (props: Record<string, unknown>) => ReactRuntime.createElement(
      NativeView,
      { ...props, testID: `svg-${name}` },
    );
    Component.displayName = name;
    return Component;
  };
  return {
    __esModule: true,
    default: createSvgComponent('Svg'),
    Svg: (props: Record<string, unknown>) => ReactRuntime.createElement(
      NativeView,
      { ...props, testID: props.testID ?? 'svg-Svg' },
    ),
    Path: (props: Record<string, unknown>) => ReactRuntime.createElement(
      NativeView,
      { ...props, testID: props.testID ?? 'svg-Path' },
    ),
  };
});

function renderedTestIds(
  nodes: ReactTestRendererNode | ReactTestRendererNode[] | null,
): string[] {
  if (!nodes || typeof nodes !== 'object') return [];
  if (Array.isArray(nodes)) return nodes.flatMap(renderedTestIds);
  return [
    ...(nodes.props.testID ? [nodes.props.testID as string] : []),
    ...renderedTestIds(nodes.children),
  ];
}

function renderIcon(props: Partial<React.ComponentProps<typeof AnimatedAppIcon>> = {}) {
  return render(
    <ThemeProvider>
      <AnimatedAppIcon name="home" animationName="tab-pop" trigger={0} {...props} />
    </ThemeProvider>,
  );
}

describe('AnimatedAppIcon', () => {
  beforeEach(() => {
    (globalThis as typeof globalThis & { __sanadReducedMotion?: boolean }).__sanadReducedMotion = false;
    mockReducedMotion.mockReturnValue(false);
    mockHugeiconsIcon.mockClear();
    act(() => setLocale('fr'));
  });

  afterEach(() => {
    (globalThis as typeof globalThis & { __sanadReducedMotion?: boolean }).__sanadReducedMotion = false;
    act(() => setLocale('fr'));
  });

  it('renders the existing AppIcon unchanged when animationName is omitted', () => {
    const result = renderIcon({
      animationName: undefined,
      name: 'bell',
      testID: 'static-bell',
      accessibilityLabel: 'Notifications',
    });

    expect(renderedTestIds(result.toJSON())).toContain('static-bell');
    expect(renderedTestIds(result.toJSON())).not.toContain('static-bell-animation');
    expect(mockHugeiconsIcon.mock.calls[0][0]).toEqual(expect.objectContaining({
      icon: appIconRegistry.bell,
      accessibilityLabel: 'Notifications',
      testID: 'static-bell',
    }));
  });

  it('renders AppIcon without an animation wrapper when reduced motion is enabled', () => {
    mockReducedMotion.mockReturnValue(true);
    const result = renderIcon({
      animationName: 'bell-ring',
      name: 'bell',
      trigger: 3,
      testID: 'reduced-bell',
    });

    expect(renderedTestIds(result.toJSON())).toContain('reduced-bell');
    expect(renderedTestIds(result.toJSON())).not.toContain('reduced-bell-animation');
    expect(mockHugeiconsIcon.mock.calls[0][0].icon).toBe(appIconRegistry.bell);
  });

  it('falls back to static AppIcon for unsupported runtime animation names', () => {
    const unsupported = 'not-a-real-animation' as AnimatedIconName;
    const result = renderIcon({
      animationName: unsupported,
      name: 'bell',
      testID: 'fallback-bell',
    });

    expect(renderedTestIds(result.toJSON())).toContain('fallback-bell');
    expect(renderedTestIds(result.toJSON())).not.toContain('fallback-bell-animation');
    expect(mockHugeiconsIcon.mock.calls[0][0].icon).toBe(appIconRegistry.bell);
  });

  it.each<AnimatedIconName>([
    'tab-pop',
    'file-add-pop',
    'clipboard-sweep',
    'activity-pulse',
    'target-lock',
    'user-nod',
    'bell-ring',
    'chevron-rotate',
    'arrow-nudge',
    'entrance-pop',
  ])('supports the %s Tier 1 animation with the original AppIcon', (animationName) => {
    const result = renderIcon({
      animationName,
      name: 'bell',
      trigger: 1,
      testID: `animated-${animationName}`,
    });

    expect(renderedTestIds(result.toJSON())).toContain(`animated-${animationName}-animation`);
    expect(mockHugeiconsIcon.mock.calls[0][0].icon).toBe(appIconRegistry.bell);
  });

  it('keeps animated chevron state responsive to active changes', () => {
    const { rerender, UNSAFE_getByType } = renderIcon({
      name: 'chevron-down',
      animationName: 'chevron-rotate',
      active: false,
      testID: 'chevron',
    });

    act(() => {
      rerender(
        <ThemeProvider>
          <AnimatedAppIcon
            name="chevron-down"
            animationName="chevron-rotate"
            active
            testID="chevron"
          />
        </ThemeProvider>,
      );
    });
    expect(UNSAFE_getByType(View).props.testID).toBe('chevron-animation');
  });

  it('draws the original check path tuple and retains its attributes/order', () => {
    const original = resolveAppIcon('check', resolveLayoutDirection('fr'));
    const { UNSAFE_getAllByType, toJSON } = renderIcon({
      name: 'check',
      animationName: 'check-draw',
      trigger: 1,
      color: '#347a44',
      strokeWidth: 'strong',
      accessibilityLabel: 'Completed',
      testID: 'check-draw',
    });
    const paths = UNSAFE_getAllByType(require('react-native-svg').Path);

    expect(renderedTestIds(toJSON())).toContain('check-draw');
    expect(paths).toHaveLength(original.length);
    expect(paths[0].props.d).toBe(original[0][1].d);
    expect(paths[0].props.strokeDasharray).toBe(22);
    expect(paths[0].props.stroke).toBe('currentColor');
    expect(paths[0].props.strokeWidth).toBe(2);
    expect(paths[0].props.animatedProps).toBeDefined();
  });

  it('draws only the checkmark tuple for check-circle and preserves the outer path', () => {
    const original = resolveAppIcon('check-circle', resolveLayoutDirection('fr'));
    const { UNSAFE_getAllByType } = renderIcon({
      name: 'check-circle',
      animationName: 'check-draw',
      active: true,
    });
    const paths = UNSAFE_getAllByType(require('react-native-svg').Path);

    expect(paths).toHaveLength(original.length);
    expect(paths[0].props.d).toBe(original[0][1].d);
    expect(paths[0].props.strokeDasharray).toBeUndefined();
    expect(paths[1].props.d).toBe(original[1][1].d);
    expect(paths[1].props.strokeDasharray).toBe(16);
  });

  it('falls back to static AppIcon for check-draw on unrelated icons', () => {
    const result = renderIcon({
      name: 'bell',
      animationName: 'check-draw',
      testID: 'non-check',
    });

    expect(renderedTestIds(result.toJSON())).toContain('non-check');
    expect(renderedTestIds(result.toJSON())).not.toContain('svg-Svg');
    expect(mockHugeiconsIcon.mock.calls[0][0].icon).toBe(appIconRegistry.bell);
  });

  it('retains explicit accessibility and decorative behavior for static fallback', () => {
    const result = renderIcon({
      name: 'home',
      animationName: undefined,
      accessibilityLabel: 'Home',
      decorative: false,
      testID: 'home-accessible',
    });
    const props = mockHugeiconsIcon.mock.calls[0][0];

    expect(renderedTestIds(result.toJSON())).toContain('home-accessible');
    expect(props).toEqual(expect.objectContaining({
      accessible: true,
      accessibilityRole: 'image',
      accessibilityLabel: 'Home',
      importantForAccessibility: 'auto',
    }));
  });

  it('uses the existing AppIcon for RTL directional glyph selection', () => {
    setLocale('ar');
    const result = renderIcon({
      name: 'back',
      animationName: 'arrow-nudge',
      trigger: 1,
      testID: 'rtl-back',
    });

    expect(renderedTestIds(result.toJSON())).toContain('rtl-back-animation');
    expect(mockHugeiconsIcon.mock.calls[0][0].icon).toBe(
      resolveAppIcon('back', resolveLayoutDirection('ar')),
    );
  });
});
