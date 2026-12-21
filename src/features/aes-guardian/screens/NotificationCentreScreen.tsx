/**
 * AES Guardian — Phase 2D.2G
 * Notification Centre Screen
 *
 * Displays the recipient-scoped in-app notification feed for the current
 * active synthetic identity. Provides mark-one-read and mark-all-read
 * capabilities, and delegates navigation to the verified resolver.
 *
 * SECURITY CONTRACTS:
 * - Notifications are always loaded using the active userId from useDemoRoleStore,
 *   never from notification payload fields.
 * - Navigation is dispatched only after resolveNotificationNavigation returns 'success'.
 * - Notifications are marked read only after a successful navigation dispatch.
 * - tech_admin receives an empty, restricted view — no operational data.
 * - No clinical details, internal IDs, or raw DB keys are displayed in cards.
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Alert,
  ListRenderItemInfo,
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SanadPressable } from '../../../components/SanadPressable';
import { useTheme } from '../../../theme/ThemeContext';
import { spacing, typography, shapes } from '../../../theme/tokens';
import type { ColorToken } from '../../../theme/tokens/colors';
import {
  getDatabase,
  useDemoRoleStore,
  InAppNotification,
  NOTIFICATION_EVENT_TYPES,
  NotificationEventType,
} from '../../../core';
import { formatNotification, useLocale, t } from '../../../localization';
import type { SupportedLocale } from '../../../localization';
import { resolveNotificationNavigation } from '../navigation/notification-navigation-resolver';
import type { RootStackParamList } from '../../../navigation/routes';

import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import {
  AesConfirmDialog,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '../../../components';
import { useAesToast } from '../../../components';
// ─── Types ────────────────────────────────────────────────────────────────────

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type BulkReadLockState = 'idle' | 'dialog' | 'confirming';

const NOTIFICATION_TRANSLATION_KEYS: Record<
  NotificationEventType,
  { title: string; message: string }
> = {
  declaration_submitted: {
    title: 'notification.declarationSubmitted.title',
    message: 'notification.declarationSubmitted.message',
  },
  review_completed: {
    title: 'notification.reviewCompleted.title',
    message: 'notification.reviewCompleted.message',
  },
  correction_requested: {
    title: 'notification.correctionRequested.title',
    message: 'notification.correctionRequested.message',
  },
  correction_submitted: {
    title: 'notification.correctionSubmitted.title',
    message: 'notification.correctionSubmitted.message',
  },
  oh_coordination_created: {
    title: 'notification.ohCoordinationCreated.title',
    message: 'notification.ohCoordinationCreated.message',
  },
  oh_coordination_acknowledged: {
    title: 'notification.ohCoordinationAcknowledged.title',
    message: 'notification.ohCoordinationAcknowledged.message',
  },
  oh_milestone_recorded: {
    title: 'notification.ohMilestoneRecorded.title',
    message: 'notification.ohMilestoneRecorded.message',
  },
  oh_coordination_completed: {
    title: 'notification.ohCoordinationCompleted.title',
    message: 'notification.ohCoordinationCompleted.message',
  },
  capa_created: {
    title: 'notification.capaCreated.title',
    message: 'notification.capaCreated.message',
  },
  capa_status_changed: {
    title: 'notification.capaStatusChanged.title',
    message: 'notification.capaStatusChanged.message',
  },
  capa_finalized: {
    title: 'notification.capaFinalized.title',
    message: 'notification.capaFinalized.message',
  },
};

function isSupportedNotificationEvent(value: unknown): value is NotificationEventType {
  return typeof value === 'string'
    && (NOTIFICATION_EVENT_TYPES as readonly string[]).includes(value);
}

function formatSafeNotification(item: InAppNotification, locale: string) {
  if (!isSupportedNotificationEvent(item.event_type)) {
    return {
      title: t('notificationCentre.unsupported', locale as SupportedLocale),
      message: t('notificationCentre.errorUnsupported', locale as SupportedLocale),
    };
  }

  const keys = NOTIFICATION_TRANSLATION_KEYS[item.event_type];
  const reference = typeof item.entity_reference === 'string'
    && item.entity_reference.length <= 64
    && /^(?:AES|CAPA)-[A-Z0-9]+(?:-[A-Z0-9]+)*$/i.test(item.entity_reference)
    ? item.entity_reference
    : undefined;

  return formatNotification(
    {
      title_key: keys.title,
      message_key: keys.message,
      entity_reference: reference,
    },
    { locale: locale as SupportedLocale },
  );
}

// ─── Date formatting helper ───────────────────────────────────────────────────

function formatNotificationDate(createdAt: string, locale: string): string {
  try {
    const date = new Date(createdAt);
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterdayStart = new Date(todayStart.getTime() - 86400000);
    const itemStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    if (itemStart.getTime() === todayStart.getTime()) {
      // Return time only for today
      return date.toLocaleTimeString(locale === 'ar' ? 'ar' : locale === 'en' ? 'en-GB' : 'fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    if (itemStart.getTime() === yesterdayStart.getTime()) {
      return t('notificationCentre.yesterday', locale as any);
    }
    return date.toLocaleDateString(locale === 'ar' ? 'ar' : locale === 'en' ? 'en-GB' : 'fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return createdAt;
  }
}

// ─── Notification Item ────────────────────────────────────────────────────────

interface NotificationItemProps {
  item: InAppNotification;
  locale: string;
  onPress: (item: InAppNotification) => void;
  processing: boolean;
  colors: ColorToken;
}

function NotificationItem({ item, locale, onPress, processing, colors }: NotificationItemProps) {
  const styles = createStyles(colors, locale === 'ar');
  const isUnread = item.is_read === 0;
  const formatted = formatSafeNotification(item, locale);
  const dateLabel = formatNotificationDate(item.created_at, locale);

  return (
    <SanadPressable
      style={[styles.notificationItem, isUnread && styles.notificationItemUnread]}
      onPress={() => onPress(item)}
      pressedOpacity={0.84}
      disabled={processing}
      disabledOpacity={0.65}
      rippleTone="surface"
      accessibilityRole="button"
      accessibilityLabel={`${t('notificationCentre.a11y.notificationItem', locale as any)}: ${formatted.title}${isUnread ? ` — ${t('notificationCentre.unread', locale as any)}` : ''}`}
      accessibilityHint={t('notificationCentre.tapToOpen', locale as any)}
    >
      <View style={styles.notifRow}>
        {/* Unread indicator dot */}
        <View style={styles.unreadDotContainer}>
          {isUnread ? (
            <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />
          ) : (
            <View style={styles.readDot} />
          )}
        </View>

        {/* Content */}
        <View style={styles.notifContent}>
          <View style={styles.notifTitleRow}>
            <AppText
              style={[
                styles.notifTitle,
                { color: isUnread ? colors.foreground : colors.mutedForeground },
              ]}
            >
              {formatted.title}
            </AppText>
            <AppText style={styles.notifDate}>{dateLabel}</AppText>
          </View>
          <AppText
            style={[styles.notifMessage, { color: colors.mutedForeground }]}
          >
            {formatted.message}
          </AppText>
          {isUnread && (
            <View style={styles.unreadBadgeRow}>
              <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
                <AppText style={styles.unreadBadgeText}>
                  {t('notificationCentre.unread', locale as any)}
                </AppText>
              </View>
            </View>
          )}
        </View>

        {/* Chevron */}
        <AppIcon name="forward-chevron" size={18} color={colors.mutedForeground} />
      </View>
    </SanadPressable>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export const NotificationCentreScreen: React.FC = () => {
  const { colors } = useTheme();
  const aesToast = useAesToast();
  const navigation = useNavigation<NavProp>();
  const isFocused = useIsFocused();
  const locale = useLocale();
  const styles = createStyles(colors, locale === 'ar');

  const { activeRole, activeContext } = useDemoRoleStore();

  const [notifications, setNotifications] = useState<InAppNotification[]>([]);
  const [notificationsOwnerIdentity, setNotificationsOwnerIdentity] = useState<{
    userId: number;
    role: typeof activeRole;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const notificationTapLockRef = useRef(false);
  const notificationLoadRequestRef = useRef(0);
  // Phase 2D.2G.3: Synchronous concurrency lock state machine
  const bulkReadStateRef = useRef<BulkReadLockState>('idle');
  const bulkReadInitiatorRef = useRef<{ userId: number; role: string } | null>(null);
  const [bulkReadDialogVisible, setBulkReadDialogVisible] = useState(false);
  const [bulkReadConfirming, setBulkReadConfirming] = useState(false);

  // ── Load notifications and unread count ─────────────────────────────────────
  const loadData = useCallback(async () => {
    const requestedContext = activeContext;
    const requestedRole = activeRole;
    const active = useDemoRoleStore.getState();
    if (
      active.activeRole !== requestedRole
      || active.activeContext.userId !== requestedContext.userId
      || active.activeContext.role !== requestedContext.role
      || active.activeContext.isAuthenticated !== requestedContext.isAuthenticated
    ) {
      return;
    }

    const requestId = ++notificationLoadRequestRef.current;
    const isCurrentRequest = () => {
      const current = useDemoRoleStore.getState();
      return (
        notificationLoadRequestRef.current === requestId
        && current.activeRole === requestedRole
        && current.activeContext.userId === requestedContext.userId
        && current.activeContext.role === requestedContext.role
        && current.activeContext.isAuthenticated === requestedContext.isAuthenticated
      );
    };

    if (!requestedContext.userId || requestedRole === 'tech_admin') {
      if (!isCurrentRequest()) return;
      setNotifications([]);
      setNotificationsOwnerIdentity(null);
      setUnreadCount(0);
      setError(null);
      setLoading(false);
      setRefreshing(false);
      return;
    }
    try {
      setError(null);
      const db = getDatabase();
      const [list, count] = await Promise.all([
        db.getNotifications(requestedContext.userId),
        db.getUnreadNotificationCount(requestedContext.userId),
      ]);
      if (!isCurrentRequest()) return;
      setNotifications(list);
      setNotificationsOwnerIdentity({ userId: requestedContext.userId, role: requestedRole });
      setUnreadCount(count);
    } catch {
      if (isCurrentRequest()) {
        setError(t('notificationCentre.errorLoad', locale));
      }
    } finally {
      if (isCurrentRequest()) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [activeContext.userId, activeContext.role, activeContext.isAuthenticated, activeRole, locale]);

  // Correction C — Localized navigation header title
  useEffect(() => {
    navigation.setOptions({ title: t('notificationCentre.title', locale) });
  }, [navigation, locale]);

  // Refresh on focus or identity change
  useEffect(() => {
    if (isFocused) {
      setLoading(true);
      loadData();
    }
  }, [isFocused, loadData]);

  // ── Handle notification tap ──────────────────────────────────────────────────
  const handleNotificationPress = useCallback(
    async (notification: InAppNotification) => {
      if (notificationTapLockRef.current) return;
      // Re-read active context at tap time — not from closure
      const { activeContext: currentContext } = useDemoRoleStore.getState();
      if (!currentContext.userId || !currentContext.isAuthenticated) {
        return;
      }
      notificationTapLockRef.current = true;
      setProcessing(true);
      try {
        const db = getDatabase();
        const result = await resolveNotificationNavigation(notification, currentContext, db);
        const { activeContext: resolvedContext, activeRole: resolvedRole } = useDemoRoleStore.getState();
        if (
          !resolvedContext.isAuthenticated
          || resolvedContext.userId !== currentContext.userId
          || resolvedContext.role !== currentContext.role
          || resolvedRole !== currentContext.role
        ) {
          return;
        }

        if (result.status === 'success') {
          // Navigate first, then mark read
          navigation.navigate(result.route as any, result.params as any);
          await db.markNotificationRead(notification.id, currentContext.userId);
          // Refresh state after marking read
          await loadData();
        } else {
          // Determine user-facing message based on failure type
          const msg =
            result.status === 'not_found'
              ? t('notificationCentre.errorStale', locale)
              : result.status === 'invalid_event'
                ? t('notificationCentre.errorUnsupported', locale)
              : t('notificationCentre.errorNavigation', locale);
          Alert.alert('', msg, [{ text: t('app.ok', locale) }]);
          // Do NOT navigate, do NOT mark read; refresh list in case record disappeared
          await loadData();
        }
      } catch {
        Alert.alert('', t('notificationCentre.errorNavigation', locale), [
          { text: t('app.ok', locale) },
        ]);
      } finally {
        notificationTapLockRef.current = false;
        setProcessing(false);
      }
    },
    [navigation, loadData, locale],
  );

  // ── Handle mark all as read ──────────────────────────────────────────────────
  const handleMarkAllRead = useCallback(async () => {
    // Phase 2D.2G.3: Synchronous Concurrency Lock
    // 1. Reject invocation immediately unless lock state is strictly 'idle'
    if (bulkReadStateRef.current !== 'idle') return;

    // 2. Synchronously acquire lock before any state updates or async work
    bulkReadStateRef.current = 'dialog';

    // 3. Pre-dialog validations
    if (unreadCount === 0) {
      bulkReadStateRef.current = 'idle';
      return;
    }

    const { activeContext: initiatingContext, activeRole: initiatingRole } = useDemoRoleStore.getState();
    if (!initiatingContext.userId || !initiatingContext.isAuthenticated || initiatingRole === 'tech_admin') {
      bulkReadStateRef.current = 'idle';
      return;
    }
    const initiatingUserId = initiatingContext.userId;
    bulkReadInitiatorRef.current = {
      userId: initiatingUserId,
      role: initiatingRole,
    };

    // Update React state for visual presentation (loading indicator / disabled buttons)
    setProcessing(true);
    setBulkReadConfirming(false);
    setBulkReadDialogVisible(true);
  }, [unreadCount, loadData, locale]);

  const handleCancelMarkAllRead = useCallback(() => {
    if (bulkReadStateRef.current !== 'dialog') return;
    bulkReadStateRef.current = 'idle';
    bulkReadInitiatorRef.current = null;
    setBulkReadDialogVisible(false);
    setProcessing(false);
  }, []);

  const handleConfirmMarkAllRead = useCallback(async () => {
    if (bulkReadStateRef.current !== 'dialog') return;
    bulkReadStateRef.current = 'confirming';
    setBulkReadConfirming(true);

    try {
      const initiatingIdentity = bulkReadInitiatorRef.current;
      const { activeContext: confirmedContext, activeRole: confirmedRole } = useDemoRoleStore.getState();

      if (
        !initiatingIdentity
        || !confirmedContext.userId
        || !confirmedContext.isAuthenticated
        || confirmedRole === 'tech_admin'
        || confirmedContext.userId !== initiatingIdentity.userId
        || confirmedRole !== initiatingIdentity.role
      ) {
        await loadData();
        return;
      }

      const db = getDatabase();
      await db.markAllNotificationsRead(confirmedContext.userId);
      await loadData();
      aesToast.show({
        variant: 'success',
        title: t('toast.notificationsRead', locale),
      });
    } catch {
      aesToast.show({
        variant: 'error',
        title: t('toast.notificationsReadFailed', locale),
      });
    } finally {
      bulkReadStateRef.current = 'idle';
      bulkReadInitiatorRef.current = null;
      setBulkReadConfirming(false);
      setBulkReadDialogVisible(false);
      setProcessing(false);
    }
  }, [aesToast, loadData, locale]);

  // ── Pull-to-refresh ──────────────────────────────────────────────────────────
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
  }, [loadData]);

  // ── Render helpers ───────────────────────────────────────────────────────────
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<InAppNotification>) => (
      <NotificationItem
        item={item}
        locale={locale}
        onPress={handleNotificationPress}
        processing={processing}
        colors={colors}
      />
    ),
    [locale, handleNotificationPress, processing, colors],
  );

  const keyExtractor = (item: InAppNotification) => String(item.id);
  const markAllReadDialog = (
    <AesConfirmDialog
      visible={bulkReadDialogVisible}
      title={t('notificationCentre.markAllRead', locale)}
      description={t('notificationCentre.markAllReadConfirm', locale)}
      confirmLabel={t('notificationCentre.confirm', locale)}
      cancelLabel={t('notificationCentre.cancel', locale)}
      onConfirm={handleConfirmMarkAllRead}
      onCancel={handleCancelMarkAllRead}
      loading={bulkReadConfirming}
      dismissOnBackdrop
      icon="check-circle"
      testID="notification-centre-mark-all-read-dialog"
    />
  );

  // ── Tech admin view ──────────────────────────────────────────────────────────
  if (activeRole === 'tech_admin') {
    return (
      <View style={[styles.root, styles.centeredContainer]}>
        <AppIcon name="lock" size={32} color={colors.mutedForeground} style={{ marginBottom: spacing.md }} />
        <AppText style={[styles.restrictedText, { color: colors.mutedForeground }]}>
          {t('notificationCentre.techAdminRestricted', locale)}
        </AppText>
        {markAllReadDialog}
      </View>
    );
  }

  const hasCurrentNotificationFeed =
    activeContext.isAuthenticated
    && notificationsOwnerIdentity?.userId === activeContext.userId
    && notificationsOwnerIdentity.role === activeRole;
  const shouldWaitForCurrentFeed =
    Boolean(activeContext.isAuthenticated && activeContext.userId && !hasCurrentNotificationFeed && !error);
  const visibleNotifications = hasCurrentNotificationFeed ? notifications : [];

  // ── Loading state ────────────────────────────────────────────────────────────
  if (loading || shouldWaitForCurrentFeed) {
    return (
      <View style={[styles.root, styles.centeredContainer]}>
        <ActivityIndicator size="large" color={colors.primary} />
        {markAllReadDialog}
      </View>
    );
  }

  // ── Error state ──────────────────────────────────────────────────────────────
  if (error && !hasCurrentNotificationFeed) {
    return (
      <View style={[styles.root, styles.centeredContainer]}>
        <AppIcon name="alert-triangle" size={32} color={colors.destructive} style={{ marginBottom: spacing.sm }} />
        <AppText style={[styles.errorText, { color: colors.destructive }]}>{error}</AppText>
        <SanadPressable
          style={[styles.retryButton, { backgroundColor: colors.primary }]}
          onPress={() => { setLoading(true); loadData(); }}
          accessibilityRole="button"
          accessibilityLabel={t('notificationCentre.retry', locale)}
          pressedOpacity={0.86}
          rippleTone="inverse"
          clipRipple
          testID="notification-centre-retry"
        >
          <AppText style={[styles.retryButtonText, { color: colors.primaryForeground }]}>
            {t('notificationCentre.retry', locale)}
          </AppText>
        </SanadPressable>
        {markAllReadDialog}
      </View>
    );
  }

  // ── Main list view ───────────────────────────────────────────────────────────
  return (
    <View style={styles.root}>
      {/* Summary header bar */}
      {hasCurrentNotificationFeed && unreadCount > 0 && (
        <View style={[styles.summaryBar, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <View style={styles.summaryLeft}>
            <View style={[styles.countBadge, { backgroundColor: colors.primary }]}>
              <AppText style={styles.countBadgeText}>{unreadCount}</AppText>
            </View>
            <AppText style={[styles.summaryText, { color: colors.foreground }]}>
              {t('notificationCentre.unread', locale)}
            </AppText>
          </View>
          <SanadPressable
            style={styles.markAllButton}
            onPress={handleMarkAllRead}
            disabled={processing}
            disabledOpacity={0.5}
            pressedOpacity={0.84}
            rippleTone="surface"
            clipRipple
            accessibilityRole="button"
            accessibilityLabel={t('notificationCentre.a11y.markAllRead', locale)}
          >
            <AppText style={[styles.markAllText, { color: colors.primary }]}>
              {t('notificationCentre.markAllRead', locale)}
            </AppText>
          </SanadPressable>
        </View>
      )}

      <FlatList
        data={visibleNotifications}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={
          <Empty
            testID="notification-centre-empty"
            illustration={
              <AppIcon name="bell" size={40} color={colors.mutedForeground} decorative />
            }
            illustrationVariant="default"
          >
            <EmptyHeader>
              <EmptyTitle>{t('notificationCentre.empty', locale)}</EmptyTitle>
            </EmptyHeader>
            <EmptyDescription>{t('notificationCentre.emptySubtitle', locale)}</EmptyDescription>
          </Empty>
        }
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
        )}
        contentContainerStyle={visibleNotifications.length === 0 ? styles.emptyContentContainer : undefined}
      />

      {/* Processing overlay */}
      {processing && (
        <View style={styles.processingOverlay}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      )}
      {markAllReadDialog}
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

function createStyles(colors: ColorToken, isRtl: boolean) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.background,
    },
    centeredContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.xl,
    },
    summaryBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderBottomWidth: StyleSheet.hairlineWidth,
    },
    summaryLeft: {
      flexDirection: isRtl ? 'row-reverse' : 'row',
      alignItems: 'center',
      flexShrink: 1,
      gap: spacing.xs,
    },
    countBadge: {
      minWidth: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xs,
    },
    countBadgeText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.bold,
      color: colors.primaryForeground,
    },
    summaryText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      flexShrink: 1,
    },
    markAllText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
    },
    markAllButton: {
      minHeight: 48,
      justifyContent: 'center',
      paddingHorizontal: spacing.xs,
      flexShrink: 1,
    },
    notificationItem: {
      backgroundColor: colors.background,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    notificationItemUnread: {
      backgroundColor: colors.card,
    },
    notifRow: {
      flexDirection: isRtl ? 'row-reverse' : 'row',
      alignItems: 'flex-start',
      gap: spacing.sm,
    },
    unreadDotContainer: {
      width: 10,
      marginTop: 6,
      alignItems: 'center',
    },
    unreadDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    readDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: 'transparent',
    },
    notifContent: {
      flex: 1,
      gap: 2,
    },
    notifTitleRow: {
      flexDirection: isRtl ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.xs,
    },
    notifTitle: {
      flex: 1,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
    },
    notifDate: {
      fontSize: typography.fontSize.xs,
      color: colors.mutedForeground,
      flexShrink: 0,
    },
    notifMessage: {
      fontSize: typography.fontSize.xs,
      lineHeight: 18,
      marginTop: 2,
    },
    unreadBadgeRow: {
      flexDirection: 'row',
      marginTop: spacing.xs,
    },
    unreadBadge: {
      paddingHorizontal: spacing.xs,
      paddingVertical: 1,
      borderRadius: shapes.sm,
    },
    unreadBadgeText: {
      fontSize: typography.fontSize.xs - 1,
      fontWeight: typography.fontWeight.bold,
      color: colors.primaryForeground,
    },
    separator: {
      height: StyleSheet.hairlineWidth,
      [isRtl ? 'marginRight' : 'marginLeft']: spacing.md + 10 + spacing.sm,
    },
    emptyContentContainer: {
      flex: 1,
    },
    emptyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.xl,
      marginTop: spacing.xxl,
    },
    emptyTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.bold,
      marginBottom: spacing.xs,
      textAlign: 'center',
    },
    emptySubtitle: {
      fontSize: typography.fontSize.sm,
      textAlign: 'center',
      lineHeight: 20,
    },
    restrictedText: {
      fontSize: typography.fontSize.sm,
      textAlign: 'center',
      lineHeight: 20,
    },
    errorText: {
      fontSize: typography.fontSize.sm,
      textAlign: 'center',
      marginBottom: spacing.md,
    },
    retryButton: {
      minHeight: spacing.minTouchTarget,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      borderRadius: shapes.sm,
    },
    retryButtonText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
    },
    processingOverlay: {
      position: 'absolute',
      bottom: spacing.lg,
      alignSelf: 'center',
      backgroundColor: colors.card,
      borderRadius: shapes.full,
      padding: spacing.sm,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
  });
}
