import { PixelRatio } from 'react-native';
import { renderHook } from '@testing-library/react-native';
import {
  motionDuration,
  motionEasing,
  isLargeFontScale,
  shouldDisableMotion,
  useReducedMotionGuard,
  useMotionDisabled,
  getFadeTransition,
  getFadeUpTransition,
  MOTION_LARGE_FONT_SCALE_THRESHOLD,
} from '../useMotion';

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.useReducedMotion = () => mockReducedMotion;
  Reanimated.FadeIn = { duration: jest.fn(() => ({ type: 'fadeIn' })) };
  Reanimated.FadeOut = { duration: jest.fn(() => ({ type: 'fadeOut' })) };
  Reanimated.FadeInUp = { duration: jest.fn(() => ({ type: 'fadeInUp' })) };
  Reanimated.FadeOutUp = { duration: jest.fn(() => ({ type: 'fadeOutUp' })) };
  return Reanimated;
});

let mockReducedMotion = false;
const mockGetFontScale = jest.spyOn(PixelRatio, 'getFontScale');

describe('motionDuration tokens', () => {
  it('exports press feedback durations', () => {
    expect(motionDuration.pressIn).toBe(80);
    expect(motionDuration.pressOut).toBe(120);
  });

  it('exports toast durations', () => {
    expect(motionDuration.toastEnter).toBe(200);
    expect(motionDuration.toastExit).toBe(160);
  });

  it('exports confirmation dialog durations', () => {
    expect(motionDuration.confirmDialogEnter).toBe(180);
    expect(motionDuration.confirmDialogExit).toBe(140);
  });

  it('exports check-draw and chevron durations', () => {
    expect(motionDuration.checkDraw).toBe(380);
    expect(motionDuration.chevronRotate).toBe(240);
  });

  it('exports progress and alert durations', () => {
    expect(motionDuration.progressStep).toBe(150);
    expect(motionDuration.alertEnter).toBe(220);
    expect(motionDuration.alertExit).toBe(320);
  });
});

describe('motionEasing presets', () => {
  it('exports easing presets', () => {
    expect(motionEasing.easeOut).toBeDefined();
    expect(motionEasing.press).toBeDefined();
    expect(motionEasing.linear).toBeDefined();
  });
});

describe('MOTION_LARGE_FONT_SCALE_THRESHOLD', () => {
  it('is set to 2.0', () => {
    expect(MOTION_LARGE_FONT_SCALE_THRESHOLD).toBe(2.0);
  });
});

describe('isLargeFontScale', () => {
  beforeEach(() => {
    mockGetFontScale.mockReturnValue(1.0);
  });

  afterEach(() => {
    mockGetFontScale.mockReset();
  });

  it('returns false at default font scale (1.0)', () => {
    expect(isLargeFontScale()).toBe(false);
  });

  it('returns false below the 2.0× threshold', () => {
    mockGetFontScale.mockReturnValue(1.9);
    expect(isLargeFontScale()).toBe(false);
  });

  it('returns true exactly at the 2.0× threshold', () => {
    mockGetFontScale.mockReturnValue(2.0);
    expect(isLargeFontScale()).toBe(true);
  });

  it('returns true above the 2.0× threshold', () => {
    mockGetFontScale.mockReturnValue(2.5);
    expect(isLargeFontScale()).toBe(true);
  });

  it('accepts a custom threshold', () => {
    mockGetFontScale.mockReturnValue(1.5);
    expect(isLargeFontScale(1.5)).toBe(true);
    expect(isLargeFontScale(2.0)).toBe(false);
  });
});

describe('shouldDisableMotion', () => {
  beforeEach(() => {
    mockGetFontScale.mockReturnValue(1.0);
  });

  afterEach(() => {
    mockGetFontScale.mockReset();
  });

  it('returns false when motion is normal and font scale is default', () => {
    expect(shouldDisableMotion(false)).toBe(false);
  });

  it('returns true when reduced motion is enabled', () => {
    expect(shouldDisableMotion(true)).toBe(true);
  });

  it('returns true when font scale is at 2.0× even without reduced motion', () => {
    mockGetFontScale.mockReturnValue(2.0);
    expect(shouldDisableMotion(false)).toBe(true);
  });

  it('returns true when font scale exceeds 2.0×', () => {
    mockGetFontScale.mockReturnValue(2.5);
    expect(shouldDisableMotion(false)).toBe(true);
  });

  it('accepts a custom font scale and threshold', () => {
    expect(shouldDisableMotion(false, 1.5, 1.5)).toBe(true);
    expect(shouldDisableMotion(false, 1.4, 1.5)).toBe(false);
  });
});

describe('useReducedMotionGuard', () => {
  beforeEach(() => {
    mockReducedMotion = false;
  });

  it('returns false when reduced motion is off', () => {
    const { result } = renderHook(() => useReducedMotionGuard());
    expect(result.current).toBe(false);
  });

  it('returns true when reduced motion is on', () => {
    mockReducedMotion = true;
    const { result } = renderHook(() => useReducedMotionGuard());
    expect(result.current).toBe(true);
  });
});

describe('useMotionDisabled', () => {
  beforeEach(() => {
    mockReducedMotion = false;
    mockGetFontScale.mockReturnValue(1.0);
  });

  afterEach(() => {
    mockGetFontScale.mockReset();
  });

  it('returns false when reduced motion is off and font scale is default', () => {
    const { result } = renderHook(() => useMotionDisabled());
    expect(result.current).toBe(false);
  });

  it('returns true when reduced motion is on', () => {
    mockReducedMotion = true;
    const { result } = renderHook(() => useMotionDisabled());
    expect(result.current).toBe(true);
  });

  it('returns true at the 2.0× font-scale threshold', () => {
    mockGetFontScale.mockReturnValue(2.0);
    const { result } = renderHook(() => useMotionDisabled());
    expect(result.current).toBe(true);
  });

  it('returns true above the 2.0× font-scale threshold', () => {
    mockGetFontScale.mockReturnValue(2.5);
    const { result } = renderHook(() => useMotionDisabled());
    expect(result.current).toBe(true);
  });

  it('accepts a custom threshold', () => {
    mockGetFontScale.mockReturnValue(1.5);
    const { result } = renderHook(() => useMotionDisabled(1.5));
    expect(result.current).toBe(true);
  });

  it('reacts to reduced motion changes', () => {
    const { result, rerender } = renderHook(() => useMotionDisabled());
    expect(result.current).toBe(false);

    mockReducedMotion = true;
    rerender(() => useMotionDisabled());
    expect(result.current).toBe(true);
  });
});

describe('getFadeTransition', () => {
  it('returns entering/exiting when reduced motion is off', () => {
    const { entering, exiting } = getFadeTransition(false, 180, 140);
    expect(entering).toEqual({ type: 'fadeIn' });
    expect(exiting).toEqual({ type: 'fadeOut' });
  });

  it('returns undefined entering/exiting when reduced motion is on', () => {
    const { entering, exiting } = getFadeTransition(true, 180, 140);
    expect(entering).toBeUndefined();
    expect(exiting).toBeUndefined();
  });
});

describe('getFadeUpTransition', () => {
  it('returns entering/exiting when reduced motion is off', () => {
    const { entering, exiting } = getFadeUpTransition(false, 200, 160);
    expect(entering).toEqual({ type: 'fadeInUp' });
    expect(exiting).toEqual({ type: 'fadeOutUp' });
  });

  it('returns undefined entering/exiting when reduced motion is on', () => {
    const { entering, exiting } = getFadeUpTransition(true, 200, 160);
    expect(entering).toBeUndefined();
    expect(exiting).toBeUndefined();
  });
});
