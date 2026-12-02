import { NativeModules } from 'react-native';

export type TactileFeedbackType = 'selection' | 'confirmation';

export function triggerTactileFeedback(type: TactileFeedbackType): void {
  const trigger = NativeModules.SanadHaptics?.trigger;
  if (typeof trigger === 'function') {
    trigger(type);
  }
}
