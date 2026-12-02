/**
 * AES Guardian — OH Coordination Detail Screen
 *
 * Phase 2E.1.6.1 — Batch 6: Occupational Health Coordination UI Transformation
 *
 * Strictly enforces:
 * - Role-specific projections:
 *     * `oh_professional`: full details, follow-up events, acknowledge / complete actions.
 *     * `admin_reviewer`: limited read-only summary (declaration ref, status, reason, created_at).
 *     * `exposed_professional`: exact 5-field status-only projection (no reason, no notes, no events).
 *     * `quality_staff` & `tech_admin`: denied access.
 * - Internal user-ID fallback REMOVED: display names used, or neutral localized wording.
 *   Never exposes `User #${id}` database IDs.
 * - Workflow actions strictly guarded by role and valid status:
 *     * 'pending_acknowledgement': Acknowledge button.
 *     * 'acknowledged': Add follow-up event + Complete follow-up buttons.
 *     * 'completed' / 'cancelled': No action buttons.
 * - Standard AES Guardian design system (AesScreenContainer, AesScreenHeader, AesCard, AesStatusBadge, AesButton).
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, useIsFocused, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { aesTypography, aesSpacing, aesRadii, aesShadows } from '../../../theme/tokens';
import {
  AesScreenContainer,
  AesScreenHeader,
  AesStatusBadge,
  AesButton,
  AesCard,
} from '../components';
import {
  getDatabase,
  canFollowUp,
  canCoordinate,
  canDeclare,
  useDemoRoleStore,
  type OhCoordination,
  type OhFollowUpEvent,
  type AdminOhCoordinationSummary,
  type ExposedOhCoordinationSummary,
} from '../../../core';
import { t } from '../../../localization';

import AppText from '../../../components/AppText';
import { AesEventTimeline } from '../../../components/saved/AesEventTimeline';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
type ParamList = {
  ohCoordinationDetail: { coordinationId: number };
};

export const OhCoordinationDetailScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const route = useRoute<RouteProp<ParamList, 'ohCoordinationDetail'>>();
  const isFocused = useIsFocused();
  const { coordinationId } = route.params;

  const { activeContext } = useDemoRoleStore();
  const authContext = activeContext;
  const isOhProfessional = canFollowUp(authContext);
  const isAdminReviewer = canCoordinate(authContext);
  const isExposedProfessional = canDeclare(authContext);
  const isAuthorized = isOhProfessional || isAdminReviewer || isExposedProfessional;

  const [coordination, setCoordination] = useState<
    OhCoordination | AdminOhCoordinationSummary | ExposedOhCoordinationSummary | null
  >(null);
  const [events, setEvents] = useState<OhFollowUpEvent[]>([]);
  const [loadedScope, setLoadedScope] = useState<{
    coordinationId: number;
    userId: number | null;
    role: string;
  } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const isMountedRef = useRef(true);
  const requestVersionRef = useRef(0);
  const actionLockRef = useRef(false);
  const activeScopeRef = useRef({
    coordinationId,
    userId: authContext.userId,
    role: authContext.role,
    isAuthenticated: authContext.isAuthenticated,
  });
  activeScopeRef.current = {
    coordinationId,
    userId: authContext.userId,
    role: authContext.role,
    isAuthenticated: authContext.isAuthenticated,
  };
  const wasFocusedRef = useRef(isFocused);
  const hasCurrentData = Boolean(
    loadedScope &&
      loadedScope.coordinationId === coordinationId &&
      loadedScope.userId === authContext.userId &&
      loadedScope.role === authContext.role,
  );
  const hasCurrentDataRef = useRef(hasCurrentData);
  hasCurrentDataRef.current = hasCurrentData;

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      requestVersionRef.current += 1;
    };
  }, []);

  const loadData = useCallback(
    async (options: { background?: boolean } = {}) => {
      if (!isAuthorized || !authContext.isAuthenticated || !authContext.userId) {
        if (isMountedRef.current) {
          setCoordination(null);
          setEvents([]);
          setLoadedScope(null);
          setLoading(false);
        }
        return;
      }

      const requestId = ++requestVersionRef.current;
      const requestedScope = {
        coordinationId,
        userId: authContext.userId,
        role: authContext.role,
        isAuthenticated: authContext.isAuthenticated,
      };
      const isCurrentRequest = () => {
        const latestContext = useDemoRoleStore.getState().activeContext;
        return (
          isMountedRef.current &&
          requestVersionRef.current === requestId &&
          activeScopeRef.current.coordinationId === requestedScope.coordinationId &&
          latestContext.isAuthenticated === requestedScope.isAuthenticated &&
          latestContext.userId === requestedScope.userId &&
          latestContext.role === requestedScope.role
        );
      };

      if (!options.background) {
        setLoading(true);
      }
      setError(null);

      try {
        const db = getDatabase();
        const coord = await db.getOhCoordinationById(
          requestedScope.coordinationId,
          requestedScope.userId,
        );
        if (!isCurrentRequest()) return;

        // Only oh_professional is authorized to query private follow-up events
        let evts: OhFollowUpEvent[] = [];
        if (coord && canFollowUp(useDemoRoleStore.getState().activeContext)) {
          evts = await db.getOhFollowUpEvents(
            requestedScope.coordinationId,
            requestedScope.userId,
          );
          if (!isCurrentRequest()) return;
        }

        setCoordination(coord);
        setEvents(evts);
        setLoadedScope({
          coordinationId: requestedScope.coordinationId,
          userId: requestedScope.userId,
          role: requestedScope.role,
        });
      } catch {
        if (isCurrentRequest()) {
          setError(t('error.loadFailed'));
        }
      } finally {
        if (isCurrentRequest()) {
          setLoading(false);
        }
      }
    },
    [coordinationId, authContext.userId, authContext.role, authContext.isAuthenticated, isAuthorized],
  );

  // Reset and reload when coordinationId or active identity changes
  useEffect(() => {
    requestVersionRef.current += 1;
    setCoordination(null);
    setEvents([]);
    setLoadedScope(null);
    setError(null);
    setLoading(Boolean(isAuthorized && authContext.isAuthenticated && authContext.userId));
    if (isFocused) {
      void loadData({ background: false });
    }
    return () => {
      requestVersionRef.current += 1;
    };
    // Intentionally scoped to route/identity changes; focus transitions are handled separately.
  }, [coordinationId, authContext.userId, authContext.role, authContext.isAuthenticated, isAuthorized]);

  // Reload when returning from OhFollowUpEventScreen so newly recorded events/status reflect immediately
  useEffect(() => {
    if (!wasFocusedRef.current && isFocused) {
      void loadData({ background: hasCurrentDataRef.current });
    }
    wasFocusedRef.current = isFocused;
  }, [isFocused, loadData]);

  const handleAcknowledge = useCallback(async () => {
    const startContext = useDemoRoleStore.getState().activeContext;
    if (
      !canFollowUp(startContext) ||
      !startContext.userId ||
      !coordination ||
      actionLoading ||
      actionLockRef.current
    ) {
      return;
    }
    const targetCoordinationId = coordinationId;
    actionLockRef.current = true;
    setActionLoading(true);
    try {
      const db = getDatabase();
      await db.acknowledgeOhCoordination(targetCoordinationId, startContext.userId);
      const currentContext = useDemoRoleStore.getState().activeContext;
      if (
        isMountedRef.current &&
        activeScopeRef.current.coordinationId === targetCoordinationId &&
        currentContext.userId === startContext.userId &&
        currentContext.role === startContext.role
      ) {
        await loadData({ background: true });
      }
    } catch {
      if (isMountedRef.current) {
        Alert.alert(t('error.generic'), t('error.saveFailed'));
      }
    } finally {
      actionLockRef.current = false;
      if (isMountedRef.current) {
        setActionLoading(false);
      }
    }
  }, [coordination, actionLoading, coordinationId, loadData]);

  const handleComplete = useCallback(async () => {
    const initiatingContext = useDemoRoleStore.getState().activeContext;
    if (!canFollowUp(initiatingContext) || !initiatingContext.userId || !coordination || actionLoading) {
      return;
    }
    const targetCoordinationId = coordinationId;

    Alert.alert(
      t('oh.detail.completeConfirm'),
      t('oh.detail.completeConfirmMessage'),
      [
        { text: t('review.cancelButton'), style: 'cancel' },
        {
          text: t('review.confirmButton'),
          style: 'destructive',
          onPress: async () => {
            if (actionLockRef.current) return;
            const currentContext = useDemoRoleStore.getState().activeContext;
            if (
              !canFollowUp(currentContext) ||
              !currentContext.userId ||
              currentContext.userId !== initiatingContext.userId ||
              activeScopeRef.current.coordinationId !== targetCoordinationId
            ) {
              Alert.alert(t('error.generic'), t('oh.error.unauthorized'));
              return;
            }
            actionLockRef.current = true;
            setActionLoading(true);
            try {
              const db = getDatabase();
              await db.completeOhCoordination(targetCoordinationId, currentContext.userId);
              const postContext = useDemoRoleStore.getState().activeContext;
              if (
                isMountedRef.current &&
                activeScopeRef.current.coordinationId === targetCoordinationId &&
                postContext.userId === currentContext.userId &&
                postContext.role === currentContext.role
              ) {
                await loadData({ background: true });
              }
            } catch {
              if (isMountedRef.current) {
                Alert.alert(t('error.generic'), t('error.saveFailed'));
              }
            } finally {
              actionLockRef.current = false;
              if (isMountedRef.current) {
                setActionLoading(false);
              }
            }
          },
        },
      ],
    );
  }, [coordination, actionLoading, coordinationId, loadData]);

  if (!isAuthorized) {
    return (
      <AesScreenContainer testID="oh-coordination-detail-unauthorized">
        <AesScreenHeader
          title={t('oh.detail.title')}
          onBack={() => navigation.goBack()}
        />
        <View style={styles.centerContainer}>
          <View style={styles.unauthorizedCard} testID="oh-detail-unauthorized-card">
            <AppText style={styles.unauthorizedTitle}>{t('oh.error.unauthorized')}</AppText>
            <AppText style={styles.unauthorizedText}>
              {t('oh.detail.unauthorizedMessage')}
            </AppText>
          </View>
        </View>
      </AesScreenContainer>
    );
  }

  const hasStaleData =
    !hasCurrentData && (coordination !== null || events.length > 0 || error !== null);

  if (loading || hasStaleData) {
    return (
      <AesScreenContainer testID="oh-coordination-detail-loading">
        <AesScreenHeader
          title={t('oh.detail.title')}
          onBack={() => navigation.goBack()}
        />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={aesThemeColors.accentGreen} />
        </View>
      </AesScreenContainer>
    );
  }

  if (error || !coordination) {
    return (
      <AesScreenContainer testID="oh-coordination-detail-error">
        <AesScreenHeader
          title={t('oh.detail.title')}
          onBack={() => navigation.goBack()}
        />
        <View style={styles.centerContainer}>
          <View style={styles.errorCard}>
            <AppText style={styles.errorTitle}>{t('error.generic')}</AppText>
            <AppText style={styles.errorText}>{error || t('error.loadFailed')}</AppText>
            <AesButton
              title={t('oh.queue.refresh')}
              onPress={loadData}
              variant="outline"
              style={styles.retryButton}
            />
          </View>
        </View>
      </AesScreenContainer>
    );
  }

  // Derive reference label
  const declRef =
    'declaration_reference' in coordination && coordination.declaration_reference
      ? coordination.declaration_reference
      : t('oh.detail.noReference');

  const isActive =
    coordination.status === 'pending_acknowledgement' ||
    coordination.status === 'acknowledged';

  return (
    <AesScreenContainer scrollable testID="oh-coordination-detail-screen">
      <AesScreenHeader
        title={t('oh.detail.title')}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.contentContainer}>
        {/* Role-specific Notice Banner */}
        {isExposedProfessional && (
          <View style={styles.infoBanner} testID="oh-exposed-notice">
            <AppText style={styles.infoBannerText}>
              {t('oh.detail.exposedNotice')}
            </AppText>
          </View>
        )}

        {isAdminReviewer && !isOhProfessional && (
          <View style={styles.infoBanner} testID="oh-admin-notice">
            <AppText style={styles.infoBannerText}>
              {t('oh.detail.adminNotice')}
            </AppText>
          </View>
        )}

        {/* Primary Coordination Card */}
        <View style={styles.card} testID="oh-detail-card">
          <View style={styles.cardHeader}>
            <AppText style={styles.refNumber}>
              {declRef}
            </AppText>
            <AesStatusBadge
              status={coordination.status}
              domain="ohCoordination"
              testID="oh-detail-status-badge"
            />
          </View>

          <View style={styles.cardBody}>
            {/* Reason: available to OH Professional and Admin Reviewer only */}
            {(isOhProfessional || isAdminReviewer) &&
              'coordination_reason' in coordination &&
              coordination.coordination_reason && (
                <View style={styles.metaRow}>
                  <AppText style={styles.metaLabel}>{t('oh.detail.reason')}</AppText>
                  <AppText style={styles.metaValue}>
                    {t(`oh.reason.${coordination.coordination_reason}` as any)}
                  </AppText>
                </View>
              )}

            {/* Created date */}
            {coordination.created_at && (
              <View style={styles.metaRow}>
                <AppText style={styles.metaLabel}>{t('oh.detail.createdAt')}</AppText>
                <AppText style={styles.metaValue}>
                  {coordination.created_at.slice(0, 10)}
                </AppText>
              </View>
            )}

            {/* OH-Professional authorized identity projections */}
            {isOhProfessional && (
              <>
                {(coordination as OhCoordination).creator_name && (
                  <View style={styles.metaRow}>
                    <AppText style={styles.metaLabel}>{t('oh.detail.coordinator')}</AppText>
                    <AppText style={styles.metaValue}>
                      {(coordination as OhCoordination).creator_name}
                    </AppText>
                  </View>
                )}

                {/* Acknowledged by: uses display name if available, neutral wording if absent. Never User #${id} */}
                {(coordination as OhCoordination).acknowledged_by_user_id ? (
                  <View style={styles.metaRow}>
                    <AppText style={styles.metaLabel}>
                      {t('oh.detail.acknowledgedBy')}
                    </AppText>
                    <AppText style={styles.metaValue}>
                      {(coordination as OhCoordination).acknowledger_name ||
                        t('oh.detail.acknowledgedStatus')}
                    </AppText>
                  </View>
                ) : null}

                {/* Completed by: uses display name if available, neutral wording if absent. Never User #${id} */}
                {(coordination as OhCoordination).completed_by_user_id ? (
                  <View style={styles.metaRow}>
                    <AppText style={styles.metaLabel}>{t('oh.detail.completedBy')}</AppText>
                    <AppText style={styles.metaValue}>
                      {(coordination as OhCoordination).completer_name ||
                        t('oh.detail.completedStatus')}
                    </AppText>
                  </View>
                ) : null}
              </>
            )}
          </View>
        </View>

        {/* OH Professional Actions — only shown when status allows action */}
        {isOhProfessional && isActive && (
          <View style={styles.actionsSection} testID="oh-actions-section">
            {coordination.status === 'pending_acknowledgement' && (
              <AesButton
                title={t('oh.detail.acknowledge')}
                onPress={handleAcknowledge}
                loading={actionLoading}
                disabled={actionLoading}
                variant="green"
                testID="oh-acknowledge-button"
              />
            )}

            {coordination.status === 'acknowledged' && (
              <View style={styles.actionButtonGroup}>
                <AesButton
                  title={t('oh.detail.addEvent')}
                  onPress={() =>
                    navigation.navigate('recordFollowUpEvent', { coordinationId })
                  }
                  variant="outline"
                  testID="oh-add-event-button"
                />
                <AesButton
                  title={t('oh.detail.complete')}
                  onPress={handleComplete}
                  loading={actionLoading}
                  disabled={actionLoading}
                  variant="primary"
                  style={{ marginTop: aesSpacing.sm }}
                  testID="oh-complete-button"
                />
              </View>
            )}
          </View>
        )}

        {/* Follow-Up Event Timeline — strictly for oh_professional only */}
        {isOhProfessional && (
          <View style={styles.eventsSection} testID="oh-events-section">
            <AppText style={styles.sectionHeader}>{t('oh.detail.events')}</AppText>

            {events.length === 0 ? (
              <View style={styles.noEventsBox} testID="oh-no-events">
                <AppText style={styles.noEventsText}>{t('oh.detail.noEvents')}</AppText>
              </View>
            ) : (
              <AesEventTimeline
                items={events.map((evt) => ({
                  id: String(evt.id),
                  title: t(`oh.event.${evt.event_category}` as any),
                  dateLabel: evt.event_date.slice(0, 10),
                  subtitle: [evt.recorder_name, evt.administrative_note]
                    .filter(Boolean)
                    .join('\n'),
                  tone: evt.event_category === 'follow_up_completed' ? 'success' : 'neutral',
                }))}
                testID="oh-events-timeline"
              />
            )}
          </View>
        )}

        {/* Prototype Disclaimer Notice */}
        <View style={styles.disclaimerBox} testID="oh-detail-disclaimer">
          <AppText style={styles.disclaimerText}>{t('oh.detail.disclaimer')}</AppText>
        </View>
      </View>
    </AesScreenContainer>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  contentContainer: {
    paddingHorizontal: aesSpacing.lg,
    paddingBottom: aesSpacing.xl,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: aesSpacing.lg,
  },
  infoBanner: {
    backgroundColor: aesThemeColors.accentGreenMuted,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.status.ohCoordination.completed.border,
    padding: aesSpacing.md,
    marginBottom: aesSpacing.md,
  },
  infoBannerText: {
    fontSize: aesTypography.bodySmall.fontSize,
    color: aesThemeColors.accentGreen,
    lineHeight: 18,
  },
  card: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    padding: aesSpacing.md,
    marginBottom: aesSpacing.md,
    ...aesShadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: aesSpacing.sm,
    paddingBottom: aesSpacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: aesThemeColors.borderSubdued,
  },
  refNumber: {
    fontSize: aesTypography.subheading.fontSize,
    fontWeight: '700',
    color: aesThemeColors.textPrimary,
    flex: 1,
    marginRight: aesSpacing.sm,
  },
  cardBody: {
    gap: aesSpacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  metaLabel: {
    fontSize: aesTypography.bodySmall.fontSize,
    color: aesThemeColors.textSecondary,
  },
  metaValue: {
    fontSize: aesTypography.bodySmall.fontSize,
    fontWeight: '600',
    color: aesThemeColors.textPrimary,
  },
  actionsSection: {
    marginBottom: aesSpacing.md,
  },
  actionButtonGroup: {
    gap: aesSpacing.xs,
  },
  eventsSection: {
    marginBottom: aesSpacing.md,
  },
  sectionHeader: {
    fontSize: aesTypography.subheading.fontSize,
    fontWeight: '700',
    color: aesThemeColors.textPrimary,
    marginBottom: aesSpacing.sm,
  },
  noEventsBox: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    padding: aesSpacing.md,
    alignItems: 'center',
  },
  noEventsText: {
    fontSize: aesTypography.bodySmall.fontSize,
    color: aesThemeColors.textSecondary,
    fontStyle: 'italic',
  },
  disclaimerBox: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    padding: aesSpacing.md,
    marginTop: aesSpacing.sm,
  },
  disclaimerText: {
    fontSize: aesTypography.labelSmall.fontSize,
    color: aesThemeColors.textSecondary,
    lineHeight: 16,
  },
  unauthorizedCard: {
    backgroundColor: aesThemeColors.surface,
    padding: aesSpacing.lg,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.error.border,
    width: '100%',
    maxWidth: 360,
  },
  unauthorizedTitle: {
    fontSize: aesTypography.subheading.fontSize,
    fontWeight: '700',
    color: aesThemeColors.banners.error.text,
    marginBottom: aesSpacing.xs,
    textAlign: 'center',
  },
  unauthorizedText: {
    fontSize: aesTypography.body.fontSize,
    color: aesThemeColors.textSecondary,
    textAlign: 'center',
  },
  errorCard: {
    backgroundColor: aesThemeColors.surface,
    padding: aesSpacing.lg,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.error.border,
    alignItems: 'center',
    width: '100%',
    maxWidth: 360,
  },
  errorTitle: {
    fontSize: aesTypography.subheading.fontSize,
    fontWeight: '700',
    color: aesThemeColors.banners.error.text,
    marginBottom: aesSpacing.xs,
  },
  errorText: {
    fontSize: aesTypography.body.fontSize,
    color: aesThemeColors.textSecondary,
    textAlign: 'center',
    marginBottom: aesSpacing.md,
  },
  retryButton: {
    minWidth: 140,
  },
});
