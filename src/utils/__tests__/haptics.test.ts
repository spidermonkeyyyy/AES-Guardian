import { NativeModules } from 'react-native';
import { triggerTactileFeedback } from '../haptics';

const mockNativeTrigger = jest.fn();
const nativeModules = NativeModules as typeof NativeModules & {
  SanadHaptics?: { trigger?: jest.Mock };
};

describe('triggerTactileFeedback', () => {
  beforeEach(() => {
    mockNativeTrigger.mockClear();
    nativeModules.SanadHaptics = { trigger: mockNativeTrigger };
  });

  it.each([
    'selection',
    'toggle',
    'favorite',
    'confirmation',
    'importantAction',
  ] as const)(
    'dispatches the %s category to the Android bridge',
    (category) => {
      triggerTactileFeedback(category);
      expect(mockNativeTrigger).toHaveBeenCalledWith(category);
    },
  );

  it('does nothing when the platform bridge is unavailable', () => {
    nativeModules.SanadHaptics = undefined;

    expect(() => triggerTactileFeedback('selection')).not.toThrow();

    expect(mockNativeTrigger).not.toHaveBeenCalled();
  });

  it('does nothing when the bridge does not expose a trigger method', () => {
    nativeModules.SanadHaptics = {};

    expect(() => triggerTactileFeedback('confirmation')).not.toThrow();
    expect(mockNativeTrigger).not.toHaveBeenCalled();
  });
});
