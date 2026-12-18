import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeModules } from 'react-native';
import {
  getReminderFireTime,
  isStableReminderTarget,
  LOCAL_NOTIFICATION_PERMISSION_ASKED_KEY,
  LOCAL_NOTIFICATION_SETTING_KEY,
  normalizeLocalNotificationPermission,
  useLocalNotificationStore,
} from '../localNotifications';

describe('P24 local notification source contract', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useLocalNotificationStore.setState({
      initialized: false,
      enabled: false,
      permissionAsked: false,
      permission: 'unavailable',
    });
  });

  test('uses clinician-entered ISO dates and never infers an interval', () => {
    expect(getReminderFireTime('2026-12-31')).not.toBeNull();
    expect(getReminderFireTime('2026-02-31')).toBeNull();
    expect(getReminderFireTime('tomorrow')).toBeNull();
  });

  test('rejects missing plan, incident or milestone identifiers', () => {
    const valid = {
      milestoneId: 11,
      carePlanId: 22,
      incidentId: 33,
      ownerUserId: 44,
      targetDate: '2030-01-15',
      milestoneCode: 'M1_5',
    };
    expect(isStableReminderTarget(valid)).toBe(true);
    expect(isStableReminderTarget({ ...valid, incidentId: 0 })).toBe(false);
    expect(isStableReminderTarget({ ...valid, targetDate: '' })).toBe(false);
  });

  test('initialization cancels previously scheduled clinical reminders without requesting permission', async () => {
    const reconcile = jest.fn();
    const cancelAllReminders = jest.fn().mockResolvedValue(undefined);
    NativeModules.SanadLocalNotifications = {
      getPermissionState: jest.fn().mockResolvedValue({ state: 'denied' }),
      requestPermission: jest.fn(),
      reconcileReminders: reconcile,
      cancelAllReminders,
      openSettings: jest.fn().mockResolvedValue(undefined),
    };
    await AsyncStorage.setItem(LOCAL_NOTIFICATION_SETTING_KEY, 'true');
    await useLocalNotificationStore.getState().initialize();
    expect(useLocalNotificationStore.getState().enabled).toBe(false);
    expect(NativeModules.SanadLocalNotifications.requestPermission).not.toHaveBeenCalled();
    expect(cancelAllReminders).toHaveBeenCalledTimes(1);
    expect(await AsyncStorage.getItem(LOCAL_NOTIFICATION_SETTING_KEY)).toBe('false');
  });

  test('enabling cannot activate reminders or request permission before protocol approval', async () => {
    const requestPermission = jest.fn();
    const cancelAll = jest.fn().mockResolvedValue(undefined);
    NativeModules.SanadLocalNotifications = {
      getPermissionState: jest.fn().mockResolvedValue({ state: 'granted' }),
      requestPermission,
      reconcileReminders: jest.fn(),
      cancelAllReminders: cancelAll,
      openSettings: jest.fn().mockResolvedValue(undefined),
    };
    await useLocalNotificationStore.getState().initialize();
    const first = await useLocalNotificationStore.getState().enable('Local reminder');
    expect(first.success).toBe(false);
    expect(requestPermission).not.toHaveBeenCalled();
    expect(await AsyncStorage.getItem(LOCAL_NOTIFICATION_PERMISSION_ASKED_KEY)).toBeNull();
    expect(useLocalNotificationStore.getState().enabled).toBe(false);
    expect(cancelAll).toHaveBeenCalled();
    expect(await AsyncStorage.getItem(LOCAL_NOTIFICATION_SETTING_KEY)).toBe('false');
  });

  test('reconciliation always cancels plan-derived OS reminders', async () => {
    const cancelAll = jest.fn().mockResolvedValue(undefined);
    const reconcileReminders = jest.fn().mockResolvedValue({ scheduled: 0, cancelled: 0 });
    NativeModules.SanadLocalNotifications = {
      getPermissionState: jest.fn().mockResolvedValue({ state: 'granted' }),
      requestPermission: jest.fn().mockResolvedValue({ state: 'granted' }),
      reconcileReminders,
      cancelAllReminders: cancelAll,
      openSettings: jest.fn().mockResolvedValue(undefined),
    };
    useLocalNotificationStore.setState({
      initialized: true,
      enabled: true,
      permissionAsked: true,
      permission: 'granted',
    });
    await useLocalNotificationStore.getState().reconcile();
    expect(cancelAll).toHaveBeenCalledTimes(1);
    expect(reconcileReminders).not.toHaveBeenCalled();
    expect(await AsyncStorage.getItem(LOCAL_NOTIFICATION_SETTING_KEY)).toBeNull();
  });

  test('normalizes Android permission states safely', () => {
    expect(normalizeLocalNotificationPermission('granted')).toBe('granted');
    expect(normalizeLocalNotificationPermission('denied')).toBe('denied');
    expect(normalizeLocalNotificationPermission('restricted')).toBe('restricted');
    expect(normalizeLocalNotificationPermission('unexpected')).toBe('unavailable');
  });
});
