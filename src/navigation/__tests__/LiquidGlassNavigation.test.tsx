import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  SYNTHETIC_ADMIN_REVIEWER_CONTEXT,
  SYNTHETIC_DEMO_CONTEXT,
  SYNTHETIC_OH_PROFESSIONAL_CONTEXT,
  SYNTHETIC_QUALITY_STAFF_CONTEXT,
  SYNTHETIC_TECH_ADMIN_CONTEXT,
} from '../../core';
import { AnimatedAppIcon } from '../../components/AnimatedAppIcon';
import { ThemeProvider } from '../../theme/ThemeContext';
import { setLocale, t } from '../../localization';
import { triggerTactileFeedback } from '../../utils/haptics';
import { getPrimaryDestinations } from '../AesGuardianTabNavigator';
import LiquidGlassNavigation, { LiquidNavigationItem } from '../LiquidGlassNavigation';

jest.mock('../../utils/haptics', () => ({
  triggerTactileFeedback: jest.fn(),
}));

declare global {
  var __sanadReduceMotion: boolean | undefined;
}

jest.mock('react-native-reanimated', () => {
  const ReactRuntime = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: {
      View,
      createAnimatedComponent: (component: React.ComponentType) => component,
    },
    Easing: {
      cubic: 'cubic',
      quad: 'quad',
      out: (easing: unknown) => easing,
    },
    useAnimatedStyle: (factory: () => object) => factory(),
    useAnimatedProps: (factory: () => object) => factory(),
    useReducedMotion: () => Boolean(globalThis.__sanadReduceMotion),
    useSharedValue: (value: number) => {
      const state = ReactRuntime.useRef({ value });
      return state.current;
    },
    withDelay: jest.fn((_delay: number, value: unknown) => value),
    withSequence: jest.fn((...values: unknown[]) => values[values.length - 1]),
    withSpring: jest.fn((value: number) => value),
    withTiming: jest.fn((value: unknown) => value),
  };
});

jest.mock('react-native-svg', () => {
  const { View } = require('react-native');
  return { Path: View, Svg: View };
});

const items: LiquidNavigationItem[] = [
  {
    key: 'home',
    label: 'Accueil',
    icon: 'home',
    accessibilityLabel: 'Accueil',
  },
  {
    key: 'declare',
    label: 'Déclarer',
    icon: 'document-add',
    accessibilityLabel: 'Déclarer',
  },
];

const animationItems: LiquidNavigationItem[] = [
  { key: 'home', label: 'Accueil', icon: 'home', accessibilityLabel: 'Accueil' },
  { key: 'declare', label: 'Déclarer', icon: 'document-add', accessibilityLabel: 'Déclarer' },
  { key: 'followup-clipboard', label: 'Revue', icon: 'clipboard-list', accessibilityLabel: 'Revue' },
  { key: 'followup-activity', label: 'Activité', icon: 'activity', accessibilityLabel: 'Activité' },
  { key: 'prevention', label: 'Prévention', icon: 'target', accessibilityLabel: 'Prévention' },
  { key: 'profile', label: 'Profil', icon: 'user', accessibilityLabel: 'Profil' },
];

function renderNavigation(
  props: Partial<React.ComponentProps<typeof LiquidGlassNavigation>> = {},
) {
  return render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 0, right: 0, bottom: 0, left: 0 },
      }}
    >
      <ThemeProvider>
        <LiquidGlassNavigation
          items={items}
          activeKey="home"
          onSelect={jest.fn()}
          accessibilityLabel="Navigation principale"
          {...props}
        />
      </ThemeProvider>
    </SafeAreaProvider>,
  );
}

function getAnimatedIconProps(
  result: ReturnType<typeof render>,
  itemKey: string,
): Record<string, unknown> {
  const icon = result.UNSAFE_getAllByType(AnimatedAppIcon)
    .find((node) => node.props.testID === `liquid-nav-icon-${itemKey}`);
  if (!icon) throw new Error(`Missing animated icon for navigation item "${itemKey}"`);
  return icon.props;
}

function getRoleItems(context: Parameters<typeof getPrimaryDestinations>[0]) {
  return getPrimaryDestinations(context).map((destination) => ({
    key: destination.key,
    label: destination.key,
    icon: destination.icon,
    accessibilityLabel: destination.key,
  }));
}

describe('LiquidGlassNavigation', () => {
  beforeEach(() => {
    setLocale('fr');
    globalThis.__sanadReduceMotion = false;
    jest.clearAllMocks();
  });

  it('renders visible labels with accessible tab semantics and the selected state', () => {
    const { getByRole, getByTestId, getByText } = renderNavigation();

    expect(getByText('Accueil')).toBeTruthy();
    expect(getByText('Déclarer')).toBeTruthy();
    expect(getByRole('tab', { name: 'Accueil' }).props.accessibilityState)
      .toEqual({ selected: true });
    expect(getByRole('tab', { name: 'Déclarer' }).props.accessibilityState)
      .toEqual({ selected: false });
    expect(getByTestId('liquid-glass-active-indicator')).toBeTruthy();
  });

  it('invokes the real selection callback and synchronizes the selected item', () => {
    const onSelect = jest.fn();
    const { getByTestId, rerender, getByRole } = renderNavigation({ onSelect });

    fireEvent.press(getByTestId('liquid-nav-item-declare'));
    expect(onSelect).toHaveBeenCalledWith('declare');

    rerender(
      <SafeAreaProvider>
        <ThemeProvider>
          <LiquidGlassNavigation
            items={items}
            activeKey="declare"
            onSelect={onSelect}
            accessibilityLabel="Navigation principale"
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
    expect(getByRole('tab', { name: 'Déclarer' }).props.accessibilityState)
      .toEqual({ selected: true });
  });

  it('maps all six existing icon types to their subtle animation names', () => {
    const result = renderNavigation({ items: animationItems });
    const expected = [
      ['home', 'tab-pop'],
      ['declare', 'file-add-pop'],
      ['followup-clipboard', 'clipboard-sweep'],
      ['followup-activity', 'activity-pulse'],
      ['prevention', 'target-lock'],
      ['profile', 'user-nod'],
    ];

    expected.forEach(([key, animationName]) => {
      expect(getAnimatedIconProps(result, key).animationName).toBe(animationName);
      expect(getAnimatedIconProps(result, key).trigger).toBe(0);
    });
  });

  it('animates newly selected items, skips repeats on the active item, and preserves callbacks', () => {
    const onSelect = jest.fn();
    const result = renderNavigation({ items: animationItems, onSelect, activeKey: 'home' });

    fireEvent.press(result.getByTestId('liquid-nav-item-declare'));
    expect(onSelect).toHaveBeenCalledWith('declare');
    expect(triggerTactileFeedback).toHaveBeenCalledWith('selection');
    expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
    expect(getAnimatedIconProps(result, 'declare').trigger).toBe(1);
    expect(getAnimatedIconProps(result, 'home').trigger).toBe(0);
    expect(getAnimatedIconProps(result, 'followup-clipboard').trigger).toBe(0);

    result.rerender(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 0, right: 0, bottom: 0, left: 0 },
        }}
      >
        <ThemeProvider>
          <LiquidGlassNavigation
            items={animationItems}
            activeKey="declare"
            onSelect={onSelect}
            accessibilityLabel="Navigation principale"
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
    fireEvent.press(result.getByTestId('liquid-nav-item-declare'));
    expect(onSelect).toHaveBeenLastCalledWith('declare');
    expect(getAnimatedIconProps(result, 'declare').trigger).toBe(1);
    expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);

    fireEvent.press(result.getByTestId('liquid-nav-item-home'));
    expect(onSelect).toHaveBeenLastCalledWith('home');
    expect(triggerTactileFeedback).toHaveBeenLastCalledWith('selection');
    expect(triggerTactileFeedback).toHaveBeenCalledTimes(2);
    expect(getAnimatedIconProps(result, 'home').trigger).toBe(1);
    expect(getAnimatedIconProps(result, 'declare').trigger).toBe(1);
  });

  it('uses the exact nurse navigation and excludes all legacy operational roles', () => {
    const nurseItems = getRoleItems(SYNTHETIC_DEMO_CONTEXT);
    expect(nurseItems.map((item) => item.key))
      .toEqual(['home', 'education', 'report', 'care', 'profile']);
    const nurse = renderNavigation({ items: nurseItems });
    expect(getAnimatedIconProps(nurse, 'home').animationName).toBe('tab-pop');
    expect(getAnimatedIconProps(nurse, 'report').animationName).toBe('file-add-pop');
    expect(getAnimatedIconProps(nurse, 'care').animationName).toBe('activity-pulse');
    nurse.unmount();

    for (const context of [
      SYNTHETIC_ADMIN_REVIEWER_CONTEXT,
      SYNTHETIC_OH_PROFESSIONAL_CONTEXT,
      SYNTHETIC_QUALITY_STAFF_CONTEXT,
      SYNTHETIC_TECH_ADMIN_CONTEXT,
    ]) {
      expect(getRoleItems(context)).toEqual([]);
    }
  });

  it('does not replay an item animation on unrelated rerenders', () => {
    const { withSequence } = require('react-native-reanimated');
    withSequence.mockClear();
    const result = renderNavigation({ items: animationItems });
    fireEvent.press(result.getByTestId('liquid-nav-item-declare'));
    const animationSequenceCount = withSequence.mock.calls.length;
    expect(animationSequenceCount).toBeGreaterThan(0);
    const rerenderItems = animationItems.map((item) => ({ ...item }));

    result.rerender(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 0, right: 0, bottom: 0, left: 0 },
        }}
      >
        <ThemeProvider>
          <LiquidGlassNavigation
            items={rerenderItems}
            activeKey="prevention"
            onSelect={jest.fn()}
            accessibilityLabel="Navigation principale"
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );

    expect(getAnimatedIconProps(result, 'declare').trigger).toBe(1);
    expect(getAnimatedIconProps(result, 'prevention').trigger).toBe(0);
    expect(withSequence).toHaveBeenCalledTimes(animationSequenceCount);
    expect(result.getByTestId('liquid-nav-item-prevention').props.accessibilityState)
      .toEqual({ selected: true });
  });

  it('uses a settling spring for movement and skips it when motion is reduced', () => {
    const { withSpring } = require('react-native-reanimated');
    const { rerender } = renderNavigation();

    rerender(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 0, right: 0, bottom: 0, left: 0 },
        }}
      >
        <ThemeProvider>
          <LiquidGlassNavigation
            items={items}
            activeKey="declare"
            onSelect={jest.fn()}
            accessibilityLabel="Navigation principale"
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
    expect(withSpring).toHaveBeenCalledWith(1, {
      damping: 20,
      stiffness: 190,
      mass: 0.7,
    });

    globalThis.__sanadReduceMotion = true;
    withSpring.mockClear();
    rerender(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 0, right: 0, bottom: 0, left: 0 },
        }}
      >
        <ThemeProvider>
          <LiquidGlassNavigation
            items={items}
            activeKey="home"
            onSelect={jest.fn()}
            accessibilityLabel="Navigation principale"
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
    expect(withSpring).not.toHaveBeenCalled();
  });

  it('translates its navigation landmark and mirrors visual order in Arabic', () => {
    setLocale('ar');
    const onSelect = jest.fn();
    const { getAllByRole, getByTestId } = renderNavigation({
      accessibilityLabel: t('navigation.tab.accessibility', 'ar'),
      onSelect,
    });

    expect(getAllByRole('tab').map((tab) => tab.props.accessibilityLabel))
      .toEqual(['Déclarer', 'Accueil']);
    fireEvent.press(getByTestId('liquid-nav-item-declare'));
    expect(onSelect).toHaveBeenCalledWith('declare');
    expect(triggerTactileFeedback).toHaveBeenCalledWith('selection');
  });

  it('keeps an accessible static selected state when reduced motion is enabled', () => {
    globalThis.__sanadReduceMotion = true;
    const { getByRole, getByTestId, queryByTestId, UNSAFE_getByProps } = renderNavigation();
    const selectedTab = getByRole('tab', { name: 'Accueil' });

    expect(selectedTab.props.accessibilityState.selected).toBe(true);
    expect(getByTestId('liquid-glass-active-indicator')).toBeTruthy();
    expect(UNSAFE_getByProps({ testID: 'liquid-nav-icon-home' })).toBeTruthy();
    expect(queryByTestId('liquid-nav-icon-home-animation')).toBeNull();
  });

  it('renders no tab bar for an empty or restricted destination list', () => {
    const { queryByTestId } = renderNavigation({ items: [] });
    expect(queryByTestId('liquid-glass-navigation')).toBeNull();
  });

  it('does not show a stale indicator when the active destination is unavailable', () => {
    const { getByRole, queryByTestId } = renderNavigation({
      items: [items[1]],
      activeKey: 'home',
    });

    expect(queryByTestId('liquid-glass-active-indicator')).toBeNull();
    expect(getByRole('tab', { name: 'Déclarer' }).props.accessibilityState)
      .toEqual({ selected: false });
  });

  it('bounds navigation label scaling cleanly and relaxes line height for Arabic', () => {
    const { StyleSheet } = require('react-native');
    setLocale('fr');
    const fr = renderNavigation();
    const frLabel = fr.getByTestId('liquid-nav-label-home');
    expect(frLabel.props.allowFontScaling).toBe(true);
    expect(frLabel.props.maxFontSizeMultiplier).toBe(1.35);
    expect(frLabel.props.numberOfLines).toBe(2);
    expect(StyleSheet.flatten(frLabel.props.style)).toMatchObject({
      lineHeight: 15,
      writingDirection: 'ltr',
    });
    fr.unmount();

    setLocale('ar');
    const ar = renderNavigation({
      items: [
        { key: 'home', label: 'الرئيسية', icon: 'home', accessibilityLabel: 'الرئيسية' },
        { key: 'profile', label: 'الملف الشخصي', icon: 'user', accessibilityLabel: 'الملف الشخصي' },
      ],
    });
    const arLabel = ar.getByTestId('liquid-nav-label-profile');
    expect(arLabel.props.allowFontScaling).toBe(true);
    expect(arLabel.props.maxFontSizeMultiplier).toBe(1.35);
    expect(StyleSheet.flatten(arLabel.props.style)).toMatchObject({
      lineHeight: 17,
      writingDirection: 'rtl',
    });
    setLocale('fr');
  });
});
