/**
 * AES Guardian — Declaration Details Screen
 *
 * Phase 2E.1.4.3 — Batch 4
 *
 * 5-tab details view for exposed_professional and admin_reviewer.
 * Tabs: Résumé | Incident | Mesures | Statut | Suivi
 * No Timeline/Chronologie tab (explicitly deferred per blueprint).
 *
 * Follow-up tab data projections:
 *   exposed_professional: id, declaration_id, status, created_at, updated_at ONLY
 *   admin_reviewer: AdminOhCoordinationSummary fields (no OH staff IDs or events)
 *   All other roles: blocked entirely
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, useIsFocused, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { aesSpacing, aesTypography, aesRadii } from '../../../theme/tokens';
import {
  getDatabase,
  AesDeclaration,
  AdministrativeReview,
  OhCoordination,
  AdminOhCoordinationSummary,
  ExposedOhCoordinationSummary,
  useDemoRoleStore,
  canRespondToCorrection,
} from '../../../core';
import { t, useLocale, type SupportedLocale, type TranslationKey } from '../../../localization';
import { resolveDemoNarrative } from '../../../localization/demoNarratives';
import { AesScreenContainer, AesScreenHeader, AesStatusBadge } from '../components';

import AppText from '../../../components/AppText';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
// ─── Types ───────────────────────────────────────────────────────────────────

type ParamList = {
  declarationDetails: { declarationId: number };
};

type TabKey = 'summary' | 'incident' | 'measures' | 'status' | 'followup';

const TAB_KEYS: TabKey[] = ['summary', 'incident', 'measures', 'status', 'followup'];

const TAB_LABEL_KEYS: Record<TabKey, string> = {
  summary: 'details.tab.summary',
  incident: 'details.tab.incident',
  measures: 'details.tab.measures',
  status: 'details.tab.status',
  followup: 'details.tab.followup',
};

const PERMITTED_ROLES = ['exposed_professional', 'admin_reviewer'] as const;
const DATE_LOCALES: Record<SupportedLocale, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  ar: 'ar',
};

function formatAppDate(value: string, locale: SupportedLocale): string {
  const dateInput = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value;
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(DATE_LOCALES[locale], {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

// ─── Helper components ────────────────────────────────────────────────────────

const LabelValue: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const locale = useLocale();
  const isRtl = locale === 'ar';
  return (
    <View style={styles.labelValueRow}>
      <AppText
        style={[
          styles.fieldLabel,
          { color: aesThemeColors.textSecondary, textAlign: isRtl ? 'right' : 'left' },
        ]}
      >
        {label}
      </AppText>
      <AppText
        style={[
          styles.fieldValue,
          {
            color: aesThemeColors.textPrimary,
            textAlign: isRtl ? 'right' : 'left',
            writingDirection: isRtl ? 'rtl' : 'ltr',
          },
        ]}
      >
        {value}
      </AppText>
    </View>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────

export const DeclarationDetailsScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const route = useRoute<RouteProp<ParamList, 'declarationDetails'>>();
  const isFocused = useIsFocused();
  const { declarationId } = route.params;
  const { activeContext } = useDemoRoleStore();
  const { role, userId, isAuthenticated } = activeContext;
  const locale = useLocale();

  const [declaration, setDeclaration] = useState<AesDeclaration | null>(null);
  const [reviewHistory, setReviewHistory] = useState<AdministrativeReview[]>([]);
  const [ohCoordination, setOhCoordination] = useState<
    OhCoordination | AdminOhCoordinationSummary | ExposedOhCoordinationSummary | null
  >(null);
  const [loadedScope, setLoadedScope] = useState<{
    declarationId: number;
    userId: number | null;
    role: string;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('summary');
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const isMountedRef = useRef(true);
  const requestVersionRef = useRef(0);
  const activeScopeRef = useRef({
    declarationId,
    userId,
    role,
    isAuthenticated,
  });
  activeScopeRef.current = { declarationId, userId, role, isAuthenticated };
  const wasFocusedRef = useRef(isFocused);

  const isPermitted = (PERMITTED_ROLES as readonly string[]).includes(role);
  const hasCurrentData = Boolean(
    loadedScope &&
      loadedScope.declarationId === declarationId &&
      loadedScope.userId === userId &&
      loadedScope.role === role,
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

  // ─── Load ─────────────────────────────────────────────────────────────────

  const loadData = useCallback(
    async (options: { background?: boolean } = {}) => {
      if (!isPermitted || !isAuthenticated || !userId) {
        if (isMountedRef.current) {
          setLoading(false);
        }
        return;
      }

      const requestId = ++requestVersionRef.current;
      const requestedScope = {
        declarationId,
        userId,
        role,
        isAuthenticated,
      };
      const isCurrentRequest = () => {
        const latestContext = useDemoRoleStore.getState().activeContext;
        return (
          isMountedRef.current &&
          requestVersionRef.current === requestId &&
          activeScopeRef.current.declarationId === requestedScope.declarationId &&
          latestContext.isAuthenticated === requestedScope.isAuthenticated &&
          latestContext.userId === requestedScope.userId &&
          latestContext.role === requestedScope.role
        );
      };

      if (!options.background) {
        setLoading(true);
      }
      setNotFound(false);

      try {
        const db = getDatabase();

        // Load declaration — catch Unauthorized separately
        let decl: AesDeclaration | null = null;
        try {
          decl = await db.getDeclarationById(requestedScope.declarationId, requestedScope.userId);
        } catch (e: any) {
          if (!isCurrentRequest()) return;
          const msg: string = e?.message ?? '';
          if (msg.toLowerCase().includes('unauthorized') || msg.toLowerCase().includes('not found')) {
            setDeclaration(null);
            setReviewHistory([]);
            setOhCoordination(null);
            setLoadedScope(requestedScope);
            setNotFound(true);
            setLoading(false);
            return;
          }
          throw e;
        }

        if (!isCurrentRequest()) return;

        if (!decl) {
          setDeclaration(null);
          setReviewHistory([]);
          setOhCoordination(null);
          setLoadedScope(requestedScope);
          setNotFound(true);
          setLoading(false);
          return;
        }

        // Load review history — graceful fallback
        let history: AdministrativeReview[] = [];
        try {
          history =
            (await db.getDeclarationReviewHistory(
              requestedScope.declarationId,
              requestedScope.userId,
            )) ?? [];
        } catch {
          history = [];
        }
        if (!isCurrentRequest()) return;

        // Load OH coordination — graceful null
        let coord:
          | OhCoordination
          | AdminOhCoordinationSummary
          | ExposedOhCoordinationSummary
          | null = null;
        try {
          coord =
            (await db.getOhCoordinationByDeclaration(
              requestedScope.declarationId,
              requestedScope.userId,
            )) ?? null;
        } catch {
          coord = null;
        }
        if (!isCurrentRequest()) return;

        setDeclaration(decl);
        setReviewHistory(history);
        setOhCoordination(coord);
        setLoadedScope(requestedScope);
      } catch {
        if (isCurrentRequest()) {
          Alert.alert(t('error.generic'), t('error.loadFailed'));
        }
      } finally {
        if (isCurrentRequest()) {
          setLoading(false);
        }
      }
    },
    [declarationId, userId, role, isAuthenticated, isPermitted],
  );

  // Reset and reload when declarationId or active identity changes
  useEffect(() => {
    requestVersionRef.current += 1;
    setDeclaration(null);
    setReviewHistory([]);
    setOhCoordination(null);
    setLoadedScope(null);
    setNotFound(false);
    setActiveTab('summary');
    setLoading(Boolean(isPermitted && isAuthenticated && userId));
    if (isFocused) {
      void loadData({ background: false });
    }
    return () => {
      requestVersionRef.current += 1;
    };
    // Intentionally scoped to route/identity changes; focus transitions are handled separately.
  }, [declarationId, userId, role, isAuthenticated, isPermitted]);

  // Refresh persisted declaration, reviews, and coordination on focus regain
  useEffect(() => {
    if (!wasFocusedRef.current && isFocused) {
      void loadData({ background: hasCurrentDataRef.current });
    }
    wasFocusedRef.current = isFocused;
  }, [isFocused, loadData]);

  // ─── Restricted ───────────────────────────────────────────────────────────

  if (!isPermitted) {
    return (
      <AesScreenContainer>
        <AesScreenHeader
          title={t('details.restrictedAccess')}
          onBack={() => navigation.goBack()}
        />
        <View style={styles.centeredState}>
          <AppText style={[styles.stateText, { color: aesThemeColors.textSecondary }]}>
            {t('details.restrictedAccess')}
          </AppText>
        </View>
      </AesScreenContainer>
    );
  }

  // ─── Loading ──────────────────────────────────────────────────────────────

  const hasStaleState =
    !hasCurrentData &&
    (declaration !== null || reviewHistory.length > 0 || ohCoordination !== null || notFound);

  if (loading || hasStaleState) {
    return (
      <AesScreenContainer>
        <AesScreenHeader title="" onBack={() => navigation.goBack()} />
        <View style={styles.centeredState}>
          <ActivityIndicator color={aesThemeColors.accentGreen} />
        </View>
      </AesScreenContainer>
    );
  }

  // ─── Not found / unauthorized ─────────────────────────────────────────────

  if (notFound || !declaration) {
    return (
      <AesScreenContainer>
        <AesScreenHeader
          title={t('details.notFound')}
          onBack={() => navigation.goBack()}
        />
        <View style={styles.centeredState}>
          <AppText style={[styles.stateText, { color: aesThemeColors.textSecondary }]}>
            {t('details.notFound')}
          </AppText>
        </View>
      </AesScreenContainer>
    );
  }

  // ─── Derived state ────────────────────────────────────────────────────────

  // Find pending correction review for exposed_professional
  const pendingCorrectionReview = reviewHistory.find(
    (r) => r.outcome === 'correction_requested' && !r.response,
  );

  const canCorrect =
    role === 'exposed_professional' &&
    declaration.status === 'correction_requested' &&
    pendingCorrectionReview != null &&
    canRespondToCorrection(activeContext);

  const canAdminReview =
    role === 'admin_reviewer' &&
    ['submitted', 'under_review', 'resubmitted'].includes(declaration.status);

  // ─── Tab content renderers ────────────────────────────────────────────────

  const renderSummaryTab = () => (
    <ScrollView style={styles.tabContent} contentContainerStyle={styles.tabContentPadding}>
      {/* Header card */}
      <View style={[styles.sectionCard]}>
        <View
          style={[
            styles.cardTopRow,
            { flexDirection: locale === 'ar' ? 'row-reverse' : 'row' },
          ]}
        >
          <AppText
            style={[
              styles.referenceText,
              {
                color: aesThemeColors.textPrimary,
                textAlign: locale === 'ar' ? 'right' : 'left',
                writingDirection: 'ltr',
              },
            ]}
          >
            {declaration.reference_number || t('list.refUnavailable')}
          </AppText>
          <AesStatusBadge status={declaration.status} domain="declaration" />
        </View>
        {declaration.created_at ? (
          <LabelValue
            label={t('details.createdAt')}
            value={formatAppDate(declaration.created_at, locale)}
          />
        ) : null}
        {declaration.submitted_at ? (
          <LabelValue
            label={t('details.submittedAt')}
            value={formatAppDate(declaration.submitted_at, locale)}
          />
        ) : null}
      </View>

      {/* Correction pending banner */}
      {canCorrect && pendingCorrectionReview ? (
        <View
          style={[
            styles.banner,
            { backgroundColor: aesThemeColors.banners.warning.bg, borderColor: aesThemeColors.banners.warning.border },
          ]}
        >
          <AppText style={[styles.sectionLabel, { color: aesThemeColors.banners.warning.text }]}>
            {t('details.pendingCorrectionTitle')}
          </AppText>
          {pendingCorrectionReview.correction_reason ? (
            <AppText style={[styles.bannerText, { color: aesThemeColors.banners.warning.text }]}>
              {resolveDemoNarrative(
                declaration.reference_number,
                'correction_reason',
                pendingCorrectionReview.correction_reason,
                locale,
              )}
            </AppText>
          ) : (
            <AppText style={[styles.bannerText, { color: aesThemeColors.banners.warning.text }]}>
              {t('details.correctionPending')}
            </AppText>
          )}
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('correctionResponse', {
                declarationId: declaration.id,
                reviewId: pendingCorrectionReview.id,
              })
            }
            style={styles.actionButton}
            accessibilityRole="button"
            testID="respond-correction-button"
          >
            <AppText style={styles.actionButtonText}>{t('details.respondToCorrection')}</AppText>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* Draft edit action */}
      {role === 'exposed_professional' && declaration.status === 'draft' ? (
        <View style={styles.actionRow}>
          <TouchableOpacity
            onPress={() => navigation.navigate('newDeclaration', { declarationId: declaration.id })}
            style={styles.actionButton}
            accessibilityRole="button"
            testID="edit-draft-button"
          >
            <AppText style={styles.actionButtonText}>{t('details.editDraft')}</AppText>
          </TouchableOpacity>
        </View>
      ) : null}
    </ScrollView>
  );

  const renderIncidentTab = () => (
    <ScrollView style={styles.tabContent} contentContainerStyle={styles.tabContentPadding}>
      <View style={styles.sectionCard}>
        {declaration.incident_date ? (
          <LabelValue
            label={t('details.incidentDate')}
            value={formatAppDate(declaration.incident_date, locale)}
          />
        ) : null}
        {declaration.incident_type ? (
          <LabelValue
            label={t('details.incidentType')}
            value={
              (t as any)(`form.incidentType.${declaration.incident_type.replace('_exposure', '')}`) ??
              declaration.incident_type
            }
          />
        ) : null}
        {declaration.department_code ? (
          <LabelValue
            label={t('details.departmentCode')}
            value={declaration.department_code}
          />
        ) : null}
        {declaration.circumstances ? (
          <LabelValue
            label={t('details.circumstances')}
            value={resolveDemoNarrative(
              declaration.reference_number,
              'circumstances',
              declaration.circumstances,
              locale,
            )}
          />
        ) : null}
        {declaration.exposure_description ? (
          <LabelValue
            label={t('details.exposureDescription')}
            value={resolveDemoNarrative(
              declaration.reference_number,
              'exposure_description',
              declaration.exposure_description,
              locale,
            )}
          />
        ) : null}
      </View>
    </ScrollView>
  );

  const renderMeasuresTab = () => {
    const hasData = declaration.protective_measures_taken || declaration.notes;
    return (
      <ScrollView style={styles.tabContent} contentContainerStyle={styles.tabContentPadding}>
        <View style={styles.sectionCard}>
          {declaration.protective_measures_taken ? (
            <LabelValue
              label={t('details.protectiveMeasures')}
              value={resolveDemoNarrative(
                declaration.reference_number,
                'protective_measures_taken',
                declaration.protective_measures_taken,
                locale,
              )}
            />
          ) : null}
          {declaration.notes ? (
            <LabelValue
              label={t('details.notes')}
              value={resolveDemoNarrative(
                declaration.reference_number,
                'notes',
                declaration.notes,
                locale,
              )}
            />
          ) : null}
          {!hasData ? (
            <AppText style={[styles.emptyTabText, { color: aesThemeColors.textSecondary }]}>
              {t('details.notSet')}
            </AppText>
          ) : null}
        </View>
      </ScrollView>
    );
  };

  const renderStatusTab = () => (
    <ScrollView style={styles.tabContent} contentContainerStyle={styles.tabContentPadding}>
      <View style={styles.sectionCard}>
        {/* Current status badge */}
        <View
          style={[
            styles.badgeRow,
            { flexDirection: locale === 'ar' ? 'row-reverse' : 'row' },
          ]}
        >
          <AppText style={[styles.fieldLabel, { color: aesThemeColors.textSecondary }]}>
            {t('details.status')}
          </AppText>
          <AesStatusBadge status={declaration.status} domain="declaration" />
        </View>

        {/* Review history */}
        {reviewHistory.length > 0 ? (
          <>
            <AppText style={[styles.sectionLabel, { color: aesThemeColors.textPrimary }]}>
              {t('details.reviewHistory')}
            </AppText>
            {reviewHistory.map((review, idx) => {
              const outcome = review.outcome ?? 'acknowledged';
              const outcomeStyle =
                outcome === 'correction_requested'
                  ? aesThemeColors.banners.warning
                  : outcome === 'transmission_verified'
                  ? aesThemeColors.banners.success
                  : aesThemeColors.banners.info;

              return (
                <View key={review.id ?? idx} style={styles.reviewRow}>
                  <View
                    style={[
                      styles.reviewRowHeader,
                      { flexDirection: locale === 'ar' ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <AppText style={[styles.reviewDate, { color: aesThemeColors.textSecondary }]}>
                      {review.reviewed_at
                        ? formatAppDate(review.reviewed_at, locale)
                        : review.created_at
                        ? formatAppDate(review.created_at, locale)
                        : ''}
                    </AppText>
                    <View
                      testID={`details-review-outcome-${review.id ?? idx}`}
                      style={[
                        styles.reviewOutcomeBadge,
                        {
                          backgroundColor: outcomeStyle.bg,
                          borderColor: outcomeStyle.border,
                        },
                      ]}
                    >
                      <AppText style={[styles.reviewOutcomeText, { color: outcomeStyle.text }]}>
                        {t(`review.outcome.${outcome}` as TranslationKey, locale)}
                      </AppText>
                    </View>
                  </View>
                  {review.correction_reason ? (
                    <AppText
                      testID={`details-review-correction-reason-${review.id ?? idx}`}
                      style={[
                        styles.reviewCorrectionReason,
                        {
                          color: aesThemeColors.banners.warning.text,
                          textAlign: locale === 'ar' ? 'right' : 'left',
                        },
                      ]}
                    >
                      {t('reviewAction.correctionReasonLabel', locale)}
                      {resolveDemoNarrative(
                        declaration.reference_number,
                        'correction_reason',
                        review.correction_reason,
                        locale,
                      )}
                    </AppText>
                  ) : null}
                  {review.comments ? (
                    <AppText
                      style={[
                        styles.reviewComment,
                        {
                          color: aesThemeColors.textSecondary,
                          textAlign: locale === 'ar' ? 'right' : 'left',
                        },
                      ]}
                    >
                      {resolveDemoNarrative(
                        declaration.reference_number,
                        'review_comments',
                        review.comments,
                        locale,
                      )}
                    </AppText>
                  ) : null}
                  {review.response ? (
                    <View
                      testID={`details-review-response-${review.id ?? idx}`}
                      style={[styles.reviewResponseBox, { backgroundColor: aesThemeColors.surfaceSubdued }]}
                    >
                      <View
                        style={[
                          styles.reviewResponseHeaderRow,
                          { flexDirection: locale === 'ar' ? 'row-reverse' : 'row' },
                        ]}
                      >
                        <AppText style={[styles.reviewResponseLabel, { color: aesThemeColors.textPrimary }]}>
                          {t('review.declarantResponseHeader', locale)}
                        </AppText>
                        {review.response.responded_at ? (
                          <AppText style={[styles.reviewDate, { color: aesThemeColors.textSecondary }]}>
                            {formatAppDate(review.response.responded_at, locale)}
                          </AppText>
                        ) : null}
                      </View>
                      <AppText
                        style={[
                          styles.reviewResponseText,
                          {
                            color: aesThemeColors.textPrimary,
                            textAlign: locale === 'ar' ? 'right' : 'left',
                          },
                        ]}
                      >
                        {review.response.response_text}
                      </AppText>
                    </View>
                  ) : null}
                </View>
              );
            })}
          </>
        ) : null}

        {/* Admin reviewer actions */}
        {canAdminReview ? (
          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('adminReviewAction', { declarationId: declaration.id })
              }
              style={styles.actionButton}
              accessibilityRole="button"
              testID="admin-review-action-button"
            >
              <AppText style={styles.actionButtonText}>{t('details.reviewAction')}</AppText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('createCoordination', { declarationId: declaration.id })
              }
              style={styles.actionButtonSecondary}
              accessibilityRole="button"
              testID="create-coordination-button"
            >
              <AppText style={[styles.actionButtonText, { color: aesThemeColors.textPrimary }]}>
                {t('details.createCoordination')}
              </AppText>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Exposed professional correction response */}
        {canCorrect && pendingCorrectionReview ? (
          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('correctionResponse', {
                  declarationId: declaration.id,
                  reviewId: pendingCorrectionReview.id,
                })
              }
              style={styles.actionButton}
              accessibilityRole="button"
              testID="correction-response-button-status"
            >
              <AppText style={styles.actionButtonText}>{t('details.respondToCorrection')}</AppText>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );

  const renderFollowupTab = () => {
    if (!ohCoordination) {
      return (
        <View style={styles.centeredState}>
          <AppText style={[styles.emptyTabText, { color: aesThemeColors.textSecondary }]}>
            {t('details.followup.noCoordination')}
          </AppText>
        </View>
      );
    }

    if (role === 'exposed_professional') {
      // Exposed: show ONLY 5 safe fields (id, declaration_id, status, created_at, updated_at)
      // Do NOT render: coordination_reason, staff IDs, events, clinical info
      const c = ohCoordination as ExposedOhCoordinationSummary;
      return (
        <ScrollView style={styles.tabContent} contentContainerStyle={styles.tabContentPadding}>
          <View style={styles.sectionCard}>
            <View
              style={[
                styles.badgeRow,
                { flexDirection: locale === 'ar' ? 'row-reverse' : 'row' },
              ]}
            >
              <AppText style={[styles.fieldLabel, { color: aesThemeColors.textSecondary }]}>
                {t('details.followup.coordinationStatus')}
              </AppText>
              <AesStatusBadge
                status={c.status}
                domain="ohCoordination"
                testID="followup-status-badge"
              />
            </View>
            {c.created_at ? (
              <LabelValue
                label={t('details.followup.coordinationDate')}
                value={formatAppDate(c.created_at, locale)}
              />
            ) : null}
            {c.updated_at ? (
              <LabelValue
                label={t('details.followup.updatedAt')}
                value={formatAppDate(c.updated_at, locale)}
              />
            ) : null}
          </View>
        </ScrollView>
      );
    }

    // admin_reviewer: AdminOhCoordinationSummary
    // Show: status, coordination_reason, acknowledged_at, completed_at, created_at, updated_at
    // Do NOT show: acknowledged_by_user_id, completed_by_user_id, oh_follow_up_events
    const admin = ohCoordination as AdminOhCoordinationSummary;
    return (
      <ScrollView style={styles.tabContent} contentContainerStyle={styles.tabContentPadding}>
        <View style={styles.sectionCard}>
          <AppText style={[styles.sectionLabel, { color: aesThemeColors.textPrimary }]}>
            {t('details.followup.adminSummary')}
          </AppText>
          <View
            style={[
              styles.badgeRow,
              { flexDirection: locale === 'ar' ? 'row-reverse' : 'row' },
            ]}
          >
            <AppText style={[styles.fieldLabel, { color: aesThemeColors.textSecondary }]}>
              {t('details.followup.coordinationStatus')}
            </AppText>
            <AesStatusBadge
              status={admin.status}
              domain="ohCoordination"
              testID="admin-followup-status-badge"
            />
          </View>
          {admin.coordination_reason ? (
            <LabelValue
              label={t('details.followup.reason')}
              value={
                (t as any)(`oh.reason.${admin.coordination_reason}`) ??
                admin.coordination_reason
              }
            />
          ) : null}
          {admin.created_at ? (
            <LabelValue
              label={t('details.followup.coordinationDate')}
              value={formatAppDate(admin.created_at, locale)}
            />
          ) : null}
          {admin.acknowledged_at ? (
            <LabelValue
              label={t('details.followup.acknowledgedAt')}
              value={formatAppDate(admin.acknowledged_at, locale)}
            />
          ) : null}
          {admin.completed_at ? (
            <LabelValue
              label={t('details.followup.completedAt')}
              value={formatAppDate(admin.completed_at, locale)}
            />
          ) : null}
          {admin.updated_at ? (
            <LabelValue
              label={t('details.followup.updatedAt')}
              value={formatAppDate(admin.updated_at, locale)}
            />
          ) : null}
        </View>
      </ScrollView>
    );
  };

  const renderActiveTab = (): React.ReactNode => {
    switch (activeTab) {
      case 'summary':  return renderSummaryTab();
      case 'incident': return renderIncidentTab();
      case 'measures': return renderMeasuresTab();
      case 'status':   return renderStatusTab();
      case 'followup': return renderFollowupTab();
      default:         return null;
    }
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <AesScreenContainer>
      <AesScreenHeader
        title={declaration.reference_number || t('list.refUnavailable')}
        onBack={() => navigation.goBack()}
      />

      {/* Tab bar — 5 tabs only, no Timeline tab */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.tabBar, { borderBottomColor: aesThemeColors.borderSubdued }]}
        contentContainerStyle={[
          styles.tabBarContent,
          { flexDirection: locale === 'ar' ? 'row-reverse' : 'row' },
        ]}
        testID="details-tab-bar"
      >
        {TAB_KEYS.map((tabKey) => {
          const isActive = activeTab === tabKey;
          return (
            <TouchableOpacity
              key={tabKey}
              onPress={() => setActiveTab(tabKey)}
              style={[
                styles.tabItem,
                isActive && {
                  borderBottomColor: aesThemeColors.accentGreen,
                  borderBottomWidth: 2,
                },
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              testID={`tab-${tabKey}`}
            >
              <AppText
                style={[
                  styles.tabLabel,
                  {
                    color: isActive ? aesThemeColors.accentGreen : aesThemeColors.textSecondary,
                    fontWeight: isActive ? '700' : '500',
                  },
                ]}
              >
                {t(TAB_LABEL_KEYS[tabKey] as any)}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Tab content */}
      <View style={styles.tabContentContainer}>{renderActiveTab()}</View>
    </AesScreenContainer>
  );
};

export default DeclarationDetailsScreen;

// ─── Styles ───────────────────────────────────────────────────────────────────

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  centeredState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: aesSpacing.xl,
  },
  stateText: {
    ...aesTypography.body,
    textAlign: 'center',
  },
  // Tab bar
  tabBar: {
    flexGrow: 0,
    borderBottomWidth: 1,
  },
  tabBarContent: {
    flexDirection: 'row',
    paddingHorizontal: aesSpacing.sm,
  },
  tabItem: {
    paddingHorizontal: aesSpacing.md,
    paddingVertical: aesSpacing.sm,
    marginBottom: -1,
    minHeight: 48,
    justifyContent: 'center',
  },
  tabLabel: {
    ...aesTypography.bodySmall,
  },
  tabContentContainer: {
    flex: 1,
  },
  tabContent: {
    flex: 1,
  },
  tabContentPadding: {
    padding: aesSpacing.screenHorizontal,
    gap: aesSpacing.md,
  },
  // Cards and sections
  sectionCard: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    padding: aesSpacing.cardPadding,
    gap: aesSpacing.sm,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: aesSpacing.xs,
  },
  referenceText: {
    ...aesTypography.heading2,
    flex: 1,
    marginRight: aesSpacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: aesSpacing.sm,
    flexWrap: 'wrap',
  },
  sectionLabel: {
    ...aesTypography.labelSmall,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: aesSpacing.xs,
  },
  // Label-value
  labelValueRow: {
    gap: 2,
  },
  fieldLabel: {
    ...aesTypography.labelSmall,
    fontWeight: '600',
  },
  fieldValue: {
    ...aesTypography.bodySmall,
  },
  // Review history
  reviewRow: {
    paddingVertical: aesSpacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: aesThemeColors.borderSubdued,
    gap: aesSpacing.xs,
  },
  reviewRowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewDate: {
    ...aesTypography.labelSmall,
  },
  reviewOutcomeBadge: {
    paddingHorizontal: aesSpacing.sm,
    paddingVertical: 2,
    borderRadius: aesRadii.badge,
    borderWidth: 1,
  },
  reviewOutcomeText: {
    ...aesTypography.labelSmall,
    fontWeight: '600',
  },
  reviewCorrectionReason: {
    ...aesTypography.bodySmall,
    fontWeight: '600',
  },
  reviewComment: {
    ...aesTypography.bodySmall,
    fontStyle: 'italic',
  },
  reviewResponseBox: {
    padding: aesSpacing.sm,
    borderRadius: aesRadii.input,
    gap: aesSpacing.xs,
  },
  reviewResponseHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewResponseLabel: {
    ...aesTypography.labelSmall,
    fontWeight: '600',
  },
  reviewResponseText: {
    ...aesTypography.bodySmall,
  },
  // Actions
  actionRow: {
    marginTop: aesSpacing.sm,
    gap: aesSpacing.sm,
  },
  actionButton: {
    backgroundColor: aesThemeColors.primaryAction,
    padding: aesSpacing.md,
    borderRadius: aesRadii.pill,
    alignItems: 'center',
  },
  actionButtonSecondary: {
    backgroundColor: aesThemeColors.secondaryAction,
    padding: aesSpacing.md,
    borderRadius: aesRadii.pill,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: aesThemeColors.borderMedium,
  },
  actionButtonDisabled: {
    opacity: 0.5,
  },
  actionButtonText: {
    color: aesThemeColors.textInverse,
    ...aesTypography.bodySmall,
    fontWeight: '600',
  },
  // Banner
  banner: {
    borderRadius: aesRadii.card,
    borderWidth: 1,
    padding: aesSpacing.cardPadding,
    gap: aesSpacing.sm,
  },
  bannerText: {
    ...aesTypography.bodySmall,
  },
  // Empty
  emptyTabText: {
    ...aesTypography.body,
    textAlign: 'center',
    padding: aesSpacing.xl,
  },
});
