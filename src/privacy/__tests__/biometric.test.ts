import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeModules } from 'react-native';
import {
  BIOMETRIC_PREFERENCE_KEY,
  normalizeAvailability,
  shouldLockOnResume,
  useBiometricStore,
} from '../biometric';
import { t, setLocale, DEFAULT_LOCALE } from '../../localization';

describe('P02 optional native biometric authentication', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useBiometricStore.setState({
      initialized: false,
      enabled: false,
      availability: { available: false, enrolled: false, reason: 'bridge_unavailable' },
    });
  });

  afterAll(() => setLocale(DEFAULT_LOCALE));

  test('defaults to disabled without a secure native lock', async () => {
    await useBiometricStore.getState().initialize();
    expect(useBiometricStore.getState().enabled).toBe(false);
    expect(await AsyncStorage.getItem(BIOMETRIC_PREFERENCE_KEY)).toBeNull();
  });

  test('defaults to enabled when the native secure lock is available and preference is absent', async () => {
    (NativeModules as Record<string, unknown>).SanadBiometric = {
      getAvailability: jest.fn().mockResolvedValue({ available: true, enrolled: true, reason: 'available' }),
      authenticate: jest.fn().mockResolvedValue({ success: true }),
    };
    await useBiometricStore.getState().initialize();
    expect(useBiometricStore.getState().enabled).toBe(true);
    expect(await AsyncStorage.getItem(BIOMETRIC_PREFERENCE_KEY)).toBe('true');
  });

  test('availability is unavailable without the native bridge', () => {
    delete (NativeModules as Record<string, unknown>).SanadBiometric;
    expect(normalizeAvailability(undefined)).toEqual({
      available: false,
      enrolled: false,
      reason: 'bridge_unavailable',
    });
  });

  test('normalizes supported, unsupported and not-enrolled states', () => {
    expect(normalizeAvailability({ available: true, enrolled: true, reason: 'available' }))
      .toEqual({ available: true, enrolled: true, reason: 'available' });
    expect(normalizeAvailability({ available: false, enrolled: false, reason: 'no_hardware' }))
      .toEqual({ available: false, enrolled: false, reason: 'no_hardware' });
    expect(normalizeAvailability({ available: false, enrolled: false, reason: 'not_enrolled' }))
      .toEqual({ available: false, enrolled: false, reason: 'not_enrolled' });
  });

  test('native success enables and persists the opt-in preference', async () => {
    (NativeModules as Record<string, unknown>).SanadBiometric = {
      getAvailability: jest.fn().mockResolvedValue({ available: true, enrolled: true, reason: 'available' }),
      authenticate: jest.fn().mockResolvedValue({ success: true }),
    };
    const copy = { title: 'Unlock', subtitle: 'Native', cancel: 'Cancel' };
    const result = await useBiometricStore.getState().enable(copy);
    expect(result).toEqual({ success: true });
    expect(useBiometricStore.getState().enabled).toBe(true);
    expect(await AsyncStorage.getItem(BIOMETRIC_PREFERENCE_KEY)).toBe('true');
  });

  test('failure cancellation and lockout remain safely disabled or recoverable', async () => {
    for (const code of ['FAILED', 'CANCELLED', 'LOCKOUT'] as const) {
      (NativeModules as Record<string, unknown>).SanadBiometric = {
        getAvailability: jest.fn().mockResolvedValue({ available: true, enrolled: true, reason: 'available' }),
        authenticate: jest.fn().mockRejectedValue({ code }),
      };
      const result = await useBiometricStore.getState().enable({
        title: 'Unlock',
        subtitle: 'Native',
        cancel: 'Cancel',
      });
      expect(result.success).toBe(false);
      expect(useBiometricStore.getState().enabled).toBe(false);
    }
  });

  test('disable requires successful native authentication before removing the preference', async () => {
    await AsyncStorage.setItem(BIOMETRIC_PREFERENCE_KEY, 'true');
    await AsyncStorage.setItem('@sanad/unrelated-setting', 'keep');
    useBiometricStore.setState({ enabled: true });
    (NativeModules as Record<string, unknown>).SanadBiometric = {
      getAvailability: jest.fn().mockResolvedValue({ available: true, enrolled: true, reason: 'available' }),
      authenticate: jest.fn().mockResolvedValue({ success: true }),
    };
    const copy = { title: 'Confirm', subtitle: 'Disable lock', cancel: 'Cancel' };
    await useBiometricStore.getState().disable(copy);
    expect(useBiometricStore.getState().enabled).toBe(false);
    expect(await AsyncStorage.getItem(BIOMETRIC_PREFERENCE_KEY)).toBe('false');
    expect(await AsyncStorage.getItem('@sanad/unrelated-setting')).toBe('keep');
  });

  test('cancelled disable leaves the lock enabled', async () => {
    await AsyncStorage.setItem(BIOMETRIC_PREFERENCE_KEY, 'true');
    useBiometricStore.setState({ enabled: true });
    (NativeModules as Record<string, unknown>).SanadBiometric = {
      getAvailability: jest.fn().mockResolvedValue({ available: true, enrolled: true, reason: 'available' }),
      authenticate: jest.fn().mockRejectedValue({ code: 'CANCELLED' }),
    };
    const copy = { title: 'Confirm', subtitle: 'Disable lock', cancel: 'Cancel' };
    const result = await useBiometricStore.getState().disable(copy);
    expect(result).toEqual({ success: false, code: 'CANCELLED' });
    expect(useBiometricStore.getState().enabled).toBe(true);
    expect(await AsyncStorage.getItem(BIOMETRIC_PREFERENCE_KEY)).toBe('true');
  });

  test('unsupported native bridge cannot enable', async () => {
    delete (NativeModules as Record<string, unknown>).SanadBiometric;
    const result = await useBiometricStore.getState().enable({
      title: 'Unlock',
      subtitle: 'Native',
      cancel: 'Cancel',
    });
    expect(result).toEqual({ success: false, code: 'UNAVAILABLE' });
  });

  test('localized labels exist in FR EN and AR', () => {
    setLocale('fr');
    expect(t('biometric.settingsTitle')).toContain('biométrique');
    setLocale('en');
    expect(t('biometric.settingsTitle')).toBe('Biometric authentication');
    setLocale('ar');
    expect(t('biometric.settingsTitle')).toBe('المصادقة الحيوية');
  });

  test('locks only when opt-in authentication is enabled and app returns from background', () => {
    expect(shouldLockOnResume('background', 'active', true)).toBe(true);
    expect(shouldLockOnResume('inactive', 'active', true)).toBe(true);
    expect(shouldLockOnResume('active', 'active', true)).toBe(false);
    expect(shouldLockOnResume('background', 'active', false)).toBe(false);
  });
});
