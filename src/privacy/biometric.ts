import { NativeModules } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

export const BIOMETRIC_PREFERENCE_KEY = '@sanad/biometric-auth';

export type BiometricAvailability =
  | { available: true; enrolled: true; reason: 'available' }
  | { available: false; enrolled: boolean; reason: 'no_hardware' | 'hardware_unavailable' | 'not_enrolled' | 'security_update_required' | 'unsupported' | 'unavailable' | 'bridge_unavailable' };

export type NativeBiometricAuthResult =
  | { success: true }
  | { success: false; code: 'FAILED' | 'CANCELLED' | 'LOCKOUT' | 'UNAVAILABLE' };

interface NativeSanadBiometric {
  getAvailability: () => Promise<{
    available: boolean;
    enrolled: boolean;
    reason: string;
  }>;
  authenticate: (
    title: string,
    subtitle: string,
    cancelLabel: string,
  ) => Promise<{ success: true }>;
}

export interface BiometricState {
  initialized: boolean;
  enabled: boolean;
  availability: BiometricAvailability;
  initialize: () => Promise<void>;
  enable: (copy: { title: string; subtitle: string; cancel: string }) => Promise<NativeBiometricAuthResult>;
  disable: (copy: { title: string; subtitle: string; cancel: string }) => Promise<NativeBiometricAuthResult>;
  refreshAvailability: () => Promise<void>;
}

function getNativeModule(): NativeSanadBiometric | undefined {
  const module = NativeModules.SanadBiometric as NativeSanadBiometric | undefined;
  return module &&
    typeof module.getAvailability === 'function' &&
    typeof module.authenticate === 'function'
    ? module
    : undefined;
}

export function normalizeAvailability(value?: {
  available?: boolean;
  enrolled?: boolean;
  reason?: string;
}): BiometricAvailability {
  if (!value?.available) {
    const reason = value?.reason;
    if (reason === 'no_hardware' ||
        reason === 'hardware_unavailable' ||
        reason === 'not_enrolled' ||
        reason === 'security_update_required' ||
        reason === 'unsupported' ||
        reason === 'unavailable') {
      return { available: false, enrolled: value?.enrolled === true, reason };
    }
    return { available: false, enrolled: false, reason: 'bridge_unavailable' };
  }
  return { available: true, enrolled: true, reason: 'available' };
}

export function shouldLockOnResume(
  previousAppState: string,
  nextAppState: string,
  enabled: boolean,
): boolean {
  return enabled && previousAppState !== 'active' && nextAppState === 'active';
}

export const useBiometricStore = create<BiometricState>((set, get) => ({
  initialized: false,
  enabled: false,
  availability: { available: false, enrolled: false, reason: 'bridge_unavailable' },
  initialize: async () => {
    await get().refreshAvailability();
    try {
      const preference = await AsyncStorage.getItem(BIOMETRIC_PREFERENCE_KEY);
      if (preference === null && get().availability.available) {
        await AsyncStorage.setItem(BIOMETRIC_PREFERENCE_KEY, 'true');
        set({ enabled: true, initialized: true });
      } else {
        set({ enabled: preference === 'true', initialized: true });
      }
    } catch {
      set({ enabled: false, initialized: true });
    }
  },
  enable: async (copy) => {
    const nativeModule = getNativeModule();
    if (!nativeModule) return { success: false, code: 'UNAVAILABLE' };
    try {
      const result = await nativeModule.authenticate(copy.title, copy.subtitle, copy.cancel);
      if (!result.success) return { success: false, code: 'FAILED' };
      await AsyncStorage.setItem(BIOMETRIC_PREFERENCE_KEY, 'true');
      set({ enabled: true });
      return { success: true };
    } catch (error) {
      const code = (error as { code?: string })?.code;
      if (code === 'CANCELLED' || code === 'LOCKOUT' || code === 'UNAVAILABLE') {
        return { success: false, code };
      }
      return { success: false, code: 'FAILED' };
    }
  },
  disable: async (copy) => {
    const nativeModule = getNativeModule();
    if (!nativeModule) return { success: false, code: 'UNAVAILABLE' };
    try {
      const result = await nativeModule.authenticate(copy.title, copy.subtitle, copy.cancel);
      if (!result.success) return { success: false, code: 'FAILED' };
      await AsyncStorage.setItem(BIOMETRIC_PREFERENCE_KEY, 'false');
      set({ enabled: false });
      return { success: true };
    } catch (error) {
      const code = (error as { code?: string })?.code;
      if (code === 'CANCELLED' || code === 'LOCKOUT' || code === 'UNAVAILABLE') {
        return { success: false, code };
      }
      return { success: false, code: 'FAILED' };
    }
  },
  refreshAvailability: async () => {
    const nativeModule = getNativeModule();
    if (!nativeModule) {
      set({ availability: normalizeAvailability(undefined) });
      return;
    }
    try {
      const result = await nativeModule.getAvailability();
      set({ availability: normalizeAvailability(result) });
    } catch {
      set({ availability: normalizeAvailability({ available: false, reason: 'unavailable' }) });
    }
  },
}));
