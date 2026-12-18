import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeModules } from 'react-native';
import { create } from 'zustand';
import type { AuthContext } from '../core/auth/boundaries';

export const LOCAL_NOTIFICATION_SETTING_KEY = '@sanad/local-notifications-enabled';
export const LOCAL_NOTIFICATION_PERMISSION_ASKED_KEY = '@sanad/local-notifications-permission-asked';

export type LocalNotificationPermission =
  | 'granted'
  | 'denied'
  | 'restricted'
  | 'unavailable';

export interface LocalReminderTarget {
  milestoneId: number;
  carePlanId: number;
  incidentId: number;
  ownerUserId: number;
  targetDate: string;
  milestoneCode: string;
}

export interface NativeSanadLocalNotifications {
  getPermissionState: () => Promise<{ state: string }>;
  requestPermission: () => Promise<{ state: string }>;
  openSettings: () => Promise<void>;
  reconcileReminders: (desiredJson: string) => Promise<{ scheduled: number; cancelled: number }>;
  cancelAllReminders: () => Promise<void>;
  cancelReminder: (milestoneId: number) => Promise<void>;
  getLaunchPayload: () => Promise<{ incidentId: number; milestoneId: number } | null>;
  clearLaunchPayload: () => Promise<void>;
}

function getNativeModule(): NativeSanadLocalNotifications | undefined {
  const module = NativeModules.SanadLocalNotifications as NativeSanadLocalNotifications | undefined;
  return module &&
    typeof module.reconcileReminders === 'function' &&
    typeof module.cancelAllReminders === 'function'
    ? module
    : undefined;
}

export function normalizeLocalNotificationPermission(state: string): LocalNotificationPermission {
  if (state === 'granted') return 'granted';
  if (state === 'restricted') return 'restricted';
  if (state === 'denied') return 'denied';
  return 'unavailable';
}

export function getReminderFireTime(
  targetDate: string,
  localHour = 9,
  localMinute = 0,
): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(targetDate);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return null;
  const date = new Date(year, month - 1, day, localHour, localMinute, 0, 0);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) return null;
  const millis = date.getTime();
  return millis > Date.now() ? millis : null;
}

export function isStableReminderTarget(target: LocalReminderTarget): boolean {
  return Number.isSafeInteger(target.milestoneId) &&
    target.milestoneId > 0 &&
    Number.isSafeInteger(target.carePlanId) &&
    target.carePlanId > 0 &&
    Number.isSafeInteger(target.incidentId) &&
    target.incidentId > 0 &&
    Number.isSafeInteger(target.ownerUserId) &&
    target.ownerUserId > 0 &&
    typeof target.targetDate === 'string' &&
    getReminderFireTime(target.targetDate) !== null;
}

interface LocalNotificationState {
  initialized: boolean;
  enabled: boolean;
  permissionAsked: boolean;
  permission: LocalNotificationPermission;
  initialize: () => Promise<void>;
  enable: (title: string) => Promise<{ success: boolean; permission: LocalNotificationPermission }>;
  disable: () => Promise<void>;
  reconcile: (authContext?: AuthContext) => Promise<{ scheduled: number; cancelled: number }>;
  openPermissionSettings: () => Promise<void>;
}

export const useLocalNotificationStore = create<LocalNotificationState>((set) => ({
  initialized: false,
  enabled: false,
  permissionAsked: false,
  permission: 'unavailable',
  initialize: async () => {
    const nativeModule = getNativeModule();
    let permissionAsked = false;
    let permission: LocalNotificationPermission = 'unavailable';
    try {
      permissionAsked = await AsyncStorage.getItem(LOCAL_NOTIFICATION_PERMISSION_ASKED_KEY) === 'true';
    } catch {
      // Permission preference storage failure is isolated to the notification feature.
      permissionAsked = false;
    }
    if (nativeModule) {
      try {
        permission = normalizeLocalNotificationPermission(
          (await nativeModule.getPermissionState()).state,
        );
      } catch {
        permission = 'unavailable';
      }
    }
    await AsyncStorage.setItem(LOCAL_NOTIFICATION_SETTING_KEY, 'false');
    await nativeModule?.cancelAllReminders();
    set({ initialized: true, enabled: false, permissionAsked, permission });
  },
  enable: async (title) => {
    const nativeModule = getNativeModule();
    if (!nativeModule) {
      set({ enabled: false, permission: 'unavailable' });
      return { success: false, permission: 'unavailable' as const };
    }
    const permission = normalizeLocalNotificationPermission(
      (await nativeModule.getPermissionState()).state,
    );
    await AsyncStorage.setItem(LOCAL_NOTIFICATION_SETTING_KEY, 'false');
    await nativeModule.cancelAllReminders();
    set({ enabled: false, permission });
    void title;
    return { success: false, permission };
  },
  disable: async () => {
    await AsyncStorage.setItem(LOCAL_NOTIFICATION_SETTING_KEY, 'false');
    set({ enabled: false });
    await getNativeModule()?.cancelAllReminders();
  },
  reconcile: async (_authContext?: AuthContext) => {
    const nativeModule = getNativeModule();
    if (!nativeModule) return { scheduled: 0, cancelled: 0 };
    await nativeModule.cancelAllReminders();
    return { scheduled: 0, cancelled: 0 };
  },
  openPermissionSettings: async () => {
    await getNativeModule()?.openSettings();
  },
}));
