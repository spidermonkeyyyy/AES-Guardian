/**
 * AES Guardian Administrative Review Action Screen
 *
 * Phase 2E.1.5.1 — Batch 5: Administrative Review Queue & Actions
 *
 * Strictly enforces:
 * - Reviewer role: admin_reviewer only.
 * - Non-destructive review: original declaration data is read-only and immutable.
 * - Review outcomes: acknowledged, transmission_verified, correction_requested.
 * - Mandatory correction reason when outcome is correction_requested.
 * - Full audit event logging: ADMIN_REVIEW_RECORDED / CORRECTION_REQUESTED / ADMIN_REREVIEW_RECORDED.
 * - Design system: AesScreenContainer, AesScreenHeader, AesCard, AesButton.
 * - Accessibility: decision options with >= 48dp touch target, accessibilityRole="radio", accessibilityState={{ checked }}.
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { aesTypography, aesSpacing, aesRadii, aesShadows } from '../../../theme/tokens';
import {
  AesScreenContainer,
  AesScreenHeader,
  AesCard,
  AesButton,
} from '../components';
import {
  getDatabase,
  AesDeclaration,
  AdministrativeReview,
  CorrectionResponse,
  ReviewOutcome,
  logAuditEvent,
  canReview,
  canCoordinate,
  useDemoRoleStore,
} from '../../../core';
import { t, useLocale, TranslationKey } from '../../../localization';

import AppText from '../../../components/AppText';
import AppTextInput from '../../../components/AppTextInput';
import { AppIconLabel } from '../../../components/AppIcon';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
type ParamList = {
  adminReviewAction: { declarationId: number };
};

const DATE_LOCALES = {
  fr: 'fr-FR',
  en: 'en-GB',
  ar: 'ar',
} as const;

const INCIDENT_TYPE_LABELS: Record<string, TranslationKey> = {
  percutaneous_exposure: 'form.incidentType.percutaneous',
  mucocutaneous_exposure: 'form.incidentType.mucocutaneous',
  sexual_assault: 'form.incidentType.sexual_assault',
  other: 'form.incidentType.other',
};

function formatReviewDate(
  value: string,
  locale: keyof typeof DATE_LOCALES,
  includeTime = false,
): string {
  const dateInput = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value;
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return value;
  const options = { day: '2-digit', month: '2-digit', year: 'numeric' } as const;
  return includeTime
    ? date.toLocaleString(DATE_LOCALES[locale], {
        ...options,
        hour: '2-digit',
        minute: '2-digit',
      })
    : date.toLocaleDateString(DATE_LOCALES[locale], options);
}

export const AdminReviewActionScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const locale = useLocale();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const route = useRoute<RouteProp<ParamList, 'adminReviewAction'>>();
  const { declarationId } = route.params;

  const { activeContext } = useDemoRoleStore();
  const reviewerContext = activeContext;
  const isAuthorized = canReview(reviewerContext);

  const [declaration, setDeclaration] = useState<AesDeclaration | null>(null);
  const [reviewHistory, setReviewHistory] = useState<AdministrativeReview[]>([]);
  const [correctionResponses, setCorrectionResponses] = useState<CorrectionResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [loadedScope, setLoadedScope] = useState<{
    declarationId: number;
    userId: number;
    role: string;
  } | null>(null);
  const requestVersionRef = useRef(0);

  // Review form state
  const [selectedOutcome, setSelectedOutcome] = useState<ReviewOutcome>('acknowledged');
  const [comments, setComments] = useState<string>('');
  const [correctionReason, setCorrectionReason] = useState<string>('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const hasCurrentData = Boolean(
    loadedScope
    && loadedScope.declarationId === declarationId
    && loadedScope.userId === reviewerContext.userId
    && loadedScope.role === reviewerContext.role
    && reviewerContext.isAuthenticated,
  );

  const loadData = useCallback(async () => {
    const requestId = ++requestVersionRef.current;
    const requestedContext = reviewerContext;
    const requestedUserId = requestedContext.userId;
    const isCurrentRequest = () => {
      const currentContext = useDemoRoleStore.getState().activeContext;
      return (
        requestVersionRef.current === requestId
        && currentContext.userId === requestedUserId
        && currentContext.role === requestedContext.role
        && currentContext.isAuthenticated === requestedContext.isAuthenticated
        && canReview(currentContext)
      );
    };

    if (!isAuthorized || !requestedContext.isAuthenticated || !requestedUserId) {
      setDeclaration(null);
      setReviewHistory([]);
      setCorrectionResponses([]);
      setLoadedScope(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const db = getDatabase();
      const [decl, history, responses] = await Promise.all([
        db.getDeclarationById(declarationId, requestedUserId),
        db.getDeclarationReviewHistory(declarationId, requestedUserId),
        db.getCorrectionResponses(declarationId, requestedUserId),
      ]);
      if (!isCurrentRequest()) return;
      setDeclaration(decl);
      setReviewHistory(history);
      setCorrectionResponses(responses);
      setLoadedScope({
        declarationId,
        userId: requestedUserId,
        role: requestedContext.role,
      });
    } catch {
      if (isCurrentRequest()) {
        setDeclaration(null);
        setReviewHistory([]);
        setCorrectionResponses([]);
        setLoadedScope({
          declarationId,
          userId: requestedUserId,
          role: requestedContext.role,
        });
      }
    } finally {
      if (isCurrentRequest()) setLoading(false);
    }
  }, [
    declarationId,
    isAuthorized,
    reviewerContext.userId,
    reviewerContext.role,
    reviewerContext.isAuthenticated,
  ]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmitReview = async () => {
    const currentContext = useDemoRoleStore.getState().activeContext;
    if (
      !canReview(currentContext)
      || currentContext.userId !== reviewerContext.userId
      || !hasCurrentData
    ) {
      Alert.alert(t('error.generic'), t('review.unauthorized'));
      return;
    }

    if (!declaration) return;

    if (
      declaration.status !== 'submitted' &&
      declaration.status !== 'under_review' &&
      declaration.status !== 'resubmitted'
    ) {
      Alert.alert(
        t('error.generic'),
        t('review.notReviewable'),
      );
      return;
    }

    // Validation
    if (selectedOutcome === 'correction_requested' && !correctionReason.trim()) {
      setValidationError(t('review.correctionReasonRequired'));
      return;
    }
    setValidationError(null);

    // Confirmation dialog
    Alert.alert(
      t('review.confirmTitle'),
      t('review.confirmMessage'),
      [
        { text: t('review.cancelButton'), style: 'cancel' },
        {
          text: t('review.confirmButton'),
          onPress: async () => {
            const confirmedContext = useDemoRoleStore.getState().activeContext;
            if (
              !canReview(confirmedContext)
              || confirmedContext.userId !== reviewerContext.userId
              || !hasCurrentData
            ) {
              Alert.alert(t('error.generic'), t('review.unauthorized'));
              return;
            }
            setSubmitting(true);
            try {
              const db = getDatabase();
              const reviewRes = await db.createAdministrativeReview({
                declaration_id: declaration.id,
                reviewer_user_id: confirmedContext.userId!,
                outcome: selectedOutcome,
                comments: comments.trim() || null,
                correction_reason:
                  selectedOutcome === 'correction_requested'
                    ? correctionReason.trim()
                    : null,
              });

              // Log audit event
              const auditEventType =
                declaration.status === 'resubmitted'
                  ? 'ADMIN_REREVIEW_RECORDED'
                  : selectedOutcome === 'correction_requested'
                  ? 'CORRECTION_REQUESTED'
                  : 'ADMIN_REVIEW_RECORDED';

              await logAuditEvent({
                eventType: auditEventType,
                userId: confirmedContext.userId,
                entityType: 'administrative_review',
                entityId: reviewRes.reviewId,
                description: `Admin review recorded for decl #${declaration.reference_number}: outcome=${selectedOutcome}`,
              });

              Alert.alert(
                t('confirm.title'),
                t('review.success'),
                [
                  {
                    text: t('app.ok'),
                    onPress: () => navigation.goBack(),
                  },
                ],
              );
            } catch {
              Alert.alert(t('error.generic'), t('error.saveFailed'));
            } finally {
              setSubmitting(false);
            }
          },
        },
      ],
    );
  };

  if (!isAuthorized) {
    return (
      <AesScreenContainer testID="admin-review-action-unauthorized">
        <View style={styles.centerContainer}>
          <AppText style={styles.errorText}>
            {t('review.unauthorized')}
          </AppText>
        </View>
      </AesScreenContainer>
    );
  }

  if (loading) {
    return (
      <AesScreenContainer testID="admin-review-action-loading">
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={aesThemeColors.accentGreen} />
        </View>
      </AesScreenContainer>
    );
  }

  if (!hasCurrentData) {
    return (
      <AesScreenContainer testID="admin-review-action-loading">
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={aesThemeColors.accentGreen} />
        </View>
      </AesScreenContainer>
    );
  }

  if (!declaration) {
    return (
      <AesScreenContainer testID="admin-review-action-error">
        <View style={styles.centerContainer}>
          <AppText style={styles.errorText}>
            {t('error.loadFailed')}
          </AppText>
          <AesButton
            title={t('reviewQueue.refresh')}
            onPress={loadData}
            variant="outline"
            fullWidth={false}
          />
        </View>
      </AesScreenContainer>
    );
  }

  const outcomes: Array<{
    key: ReviewOutcome;
    titleKey: any;
    descKey: any;
    statusEffect: string;
  }> = [
    {
      key: 'acknowledged',
      titleKey: 'review.outcome.acknowledged',
      descKey: 'review.outcome.acknowledgedDesc',
      statusEffect: t('reviewAction.outcome.approvedEffect'),
    },
    {
      key: 'transmission_verified',
      titleKey: 'review.outcome.transmission_verified',
      descKey: 'review.outcome.transmission_verifiedDesc',
      statusEffect: t('reviewAction.outcome.approvedEffect'),
    },
    {
      key: 'correction_requested',
      titleKey: 'review.outcome.correction_requested',
      descKey: 'review.outcome.correction_requestedDesc',
      statusEffect: t('reviewAction.outcome.correctionEffect'),
    },
  ];

  return (
    <AesScreenContainer scrollable testID="admin-review-action-screen">
      <AesScreenHeader
        title={t('review.title')}
        subtitle={declaration.reference_number ?? t('list.refUnavailable', locale)}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.content}>
        {/* Read-only Notice Banner */}
        <View style={styles.noticeBanner}>
          <AppText style={styles.noticeText}>
            {t('review.readOnlyNotice')}
          </AppText>
        </View>

        {/* Declaration Summary (Read-Only) */}
        <AesCard style={styles.card}>
          <AppText style={styles.sectionHeading}>
            {t('reviewAction.declarationSummaryTitle')}
          </AppText>

          <View style={styles.detailRow}>
            <AppText style={styles.detailLabel}>
              {t('details.incidentDate')} :
            </AppText>
            <AppText style={styles.detailValue}>
              {formatReviewDate(declaration.incident_date, locale)}
            </AppText>
          </View>

          <View style={styles.detailRow}>
            <AppText style={styles.detailLabel}>
              {t('details.incidentType')} :
            </AppText>
            <AppText style={styles.detailValue}>
              {INCIDENT_TYPE_LABELS[declaration.incident_type]
                ? t(INCIDENT_TYPE_LABELS[declaration.incident_type], locale)
                : '—'}
            </AppText>
          </View>

          {declaration.department_code && (
            <View style={styles.detailRow}>
              <AppText style={styles.detailLabel}>
                {t('details.departmentCode')} :
              </AppText>
              <AppText style={styles.detailValue}>
                {declaration.department_code}
              </AppText>
            </View>
          )}

          {declaration.exposure_description && (
            <View style={styles.detailBlock}>
              <AppText style={styles.detailLabel}>
                {t('details.exposureDescription')} :
              </AppText>
              <AppText style={styles.detailValue}>
                {declaration.exposure_description}
              </AppText>
            </View>
          )}

          {declaration.circumstances && (
            <View style={styles.detailBlock}>
              <AppText style={styles.detailLabel}>
                {t('details.circumstances')} :
              </AppText>
              <AppText style={styles.detailValue}>
                {declaration.circumstances}
              </AppText>
            </View>
          )}
        </AesCard>

        {/* Declarant Response for Re-Review (if resubmitted / existing responses) */}
        {correctionResponses.length > 0 && (
          <View style={styles.responseHighlightCard}>
            <AppIconLabel name="sparkles" size="sm" textStyle={styles.responseHighlightHeader}>
              {t('review.declarantResponseHeader')}
            </AppIconLabel>
            <AppText style={styles.responseHighlightText}>
              {correctionResponses[0].response_text}
            </AppText>
            <AppText style={styles.responseHighlightDate}>
              {t('reviewQueue.submittedAt')}{' '}
              {formatReviewDate(correctionResponses[0].responded_at, locale, true)}
            </AppText>
          </View>
        )}

        {/* Review History */}
        <AesCard style={styles.card}>
          <AppText style={styles.sectionHeading}>
            {t('review.historyTitle')} ({reviewHistory.length})
          </AppText>

          {reviewHistory.length === 0 ? (
            <AppText style={styles.emptyHistoryText}>
              {t('review.noHistory')}
            </AppText>
          ) : (
            reviewHistory.map((rev) => (
              <View key={rev.id} style={styles.historyItem}>
                <View style={styles.historyItemHeader}>
                  <AppText style={styles.historyOutcome}>
                    {t(`review.outcome.${rev.outcome}` as any)}
                  </AppText>
                  <AppText style={styles.historyDate}>
                    {rev.reviewed_at
                      ? formatReviewDate(rev.reviewed_at, locale)
                      : ''}
                  </AppText>
                </View>

                {rev.correction_reason && (
                  <AppText style={styles.historyReason}>
                    {t('reviewAction.correctionReasonLabel')}{rev.correction_reason}
                  </AppText>
                )}

                {rev.comments && (
                  <AppText style={styles.historyComments}>
                    {t('reviewAction.commentsLabel')}{rev.comments}
                  </AppText>
                )}
              </View>
            ))
          )}
        </AesCard>

        {/* Review Decision Form */}
        <AesCard style={styles.card}>
          <AppText style={styles.sectionHeading}>
            {t('review.selectOutcome')}
          </AppText>

          {outcomes.map((item) => {
            const isSelected = selectedOutcome === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                style={[
                  styles.outcomeOption,
                  isSelected ? styles.outcomeOptionSelected : styles.outcomeOptionUnselected,
                ]}
                onPress={() => {
                  setSelectedOutcome(item.key);
                  setValidationError(null);
                }}
                accessibilityRole="radio"
                accessibilityState={{ checked: isSelected }}
                activeOpacity={0.85}
              >
                <View style={styles.radioRow}>
                  <View
                    style={[
                      styles.radioOuter,
                      isSelected ? styles.radioOuterSelected : styles.radioOuterUnselected,
                    ]}
                  >
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                  <View style={styles.outcomeTextContainer}>
                    <AppText style={styles.outcomeTitle}>
                      {t(item.titleKey)}
                    </AppText>
                    <AppText style={styles.outcomeDesc}>
                      {t(item.descKey)}
                    </AppText>
                    <AppText style={styles.statusEffectText}>
                      {item.statusEffect}
                    </AppText>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Correction reason input (mandatory when correction_requested) */}
          {selectedOutcome === 'correction_requested' && (
            <View style={styles.inputGroup}>
              <AppText style={styles.inputLabel}>
                {t('review.correctionReason')}
              </AppText>
              <AppTextInput
                style={[
                  styles.textArea,
                  validationError ? styles.textAreaError : null,
                ]}
                multiline
                numberOfLines={3}
                placeholder={t('review.correctionReasonPlaceholder')}
                placeholderTextColor={aesThemeColors.textTertiary}
                value={correctionReason}
                onChangeText={(text) => {
                  setCorrectionReason(text);
                  if (validationError) setValidationError(null);
                }}
                accessibilityLabel={t('review.correctionReason')}
              />
              {validationError && (
                <AppText style={styles.errorSubtext}>{validationError}</AppText>
              )}
            </View>
          )}

          {/* Optional general comments */}
          <View style={styles.inputGroup}>
            <AppText style={styles.inputLabel}>
              {t('review.comments')}
            </AppText>
            <AppTextInput
              style={styles.textArea}
              multiline
              numberOfLines={2}
              placeholder={t('review.commentsPlaceholder')}
              placeholderTextColor={aesThemeColors.textTertiary}
              value={comments}
              onChangeText={setComments}
              accessibilityLabel={t('review.comments')}
            />
          </View>

          {/* Submit Review Button */}
          <View style={styles.submitContainer}>
            <AesButton
              title={
                declaration?.status === 'resubmitted'
                  ? t('review.rereviewButton')
                  : t('review.submitButton')
              }
              onPress={handleSubmitReview}
              loading={submitting}
              disabled={submitting}
            />
          </View>

          {canCoordinate(reviewerContext) &&
          ['submitted', 'under_review', 'resubmitted'].includes(declaration.status) ? (
            <View style={styles.coordinationContainer}>
              <AesButton
                title={t('details.createCoordination', locale)}
                onPress={() =>
                  navigation.navigate('createCoordination', {
                    declarationId: declaration.id,
                  })
                }
                variant="outline"
                testID="admin-review-create-coordination-button"
              />
            </View>
          ) : null}
        </AesCard>
      </View>
    </AesScreenContainer>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  content: {
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingBottom: aesSpacing['5xl'],
    gap: aesSpacing.md,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: aesSpacing.lg,
  },
  noticeBanner: {
    padding: aesSpacing.md,
    borderRadius: aesRadii.card,
    backgroundColor: aesThemeColors.banners.info.bg,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.info.border,
  },
  noticeText: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.banners.info.text,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  card: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    padding: aesSpacing.cardPadding,
    gap: aesSpacing.sm,
    ...aesShadows.card,
  },
  sectionHeading: {
    ...aesTypography.heading2,
    fontSize: 16,
    color: aesThemeColors.textPrimary,
    marginBottom: aesSpacing.xs,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: aesSpacing.xs,
  },
  detailBlock: {
    gap: 2,
    marginTop: aesSpacing.xs,
  },
  detailLabel: {
    ...aesTypography.bodySmall,
    fontWeight: '600',
    color: aesThemeColors.textSecondary,
  },
  detailValue: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textPrimary,
  },
  emptyHistoryText: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
    fontStyle: 'italic',
  },
  historyItem: {
    borderLeftWidth: 3,
    borderLeftColor: aesThemeColors.accentGreen,
    borderRadius: aesRadii.badge,
    backgroundColor: aesThemeColors.surfaceSubdued,
    padding: aesSpacing.xs,
    gap: 2,
    marginVertical: aesSpacing.xs,
  },
  historyItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyOutcome: {
    ...aesTypography.labelSmall,
    fontWeight: '700',
    color: aesThemeColors.textPrimary,
  },
  historyDate: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textSecondary,
  },
  historyReason: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.banners.error.text,
    fontWeight: '500',
  },
  historyComments: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
  },
  responseHighlightCard: {
    backgroundColor: aesThemeColors.status.aesDeclaration.resubmitted.bg,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.status.aesDeclaration.resubmitted.border,
    borderLeftWidth: 4,
    borderLeftColor: aesThemeColors.status.aesDeclaration.resubmitted.text,
    padding: aesSpacing.cardPadding,
    gap: aesSpacing.xs,
    ...aesShadows.card,
  },
  responseHighlightHeader: {
    ...aesTypography.label,
    color: aesThemeColors.status.aesDeclaration.resubmitted.text,
    fontWeight: '700',
  },
  responseHighlightText: {
    ...aesTypography.body,
    color: aesThemeColors.textPrimary,
    lineHeight: 20,
  },
  responseHighlightDate: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textSecondary,
  },
  outcomeOption: {
    borderRadius: aesRadii.card,
    borderWidth: 1.5,
    padding: aesSpacing.md,
    minHeight: 56, // >= 48dp touch target
    marginVertical: aesSpacing.xs,
  },
  outcomeOptionSelected: {
    borderColor: aesThemeColors.accentGreen,
    backgroundColor: aesThemeColors.accentGreenMuted,
  },
  outcomeOptionUnselected: {
    borderColor: aesThemeColors.borderSubdued,
    backgroundColor: aesThemeColors.surface,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: aesSpacing.sm,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  radioOuterUnselected: {
    borderColor: aesThemeColors.borderStrong,
  },
  radioOuterSelected: {
    borderColor: aesThemeColors.accentGreen,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: aesThemeColors.accentGreen,
  },
  outcomeTextContainer: {
    flex: 1,
    gap: 2,
  },
  outcomeTitle: {
    ...aesTypography.label,
    color: aesThemeColors.textPrimary,
    fontWeight: '700',
  },
  outcomeDesc: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
    lineHeight: 18,
  },
  statusEffectText: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.accentGreen,
    fontWeight: '600',
    marginTop: 2,
  },
  inputGroup: {
    marginTop: aesSpacing.sm,
    gap: aesSpacing.xs,
  },
  inputLabel: {
    ...aesTypography.label,
    color: aesThemeColors.textPrimary,
    fontWeight: '600',
  },
  textArea: {
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    borderRadius: aesRadii.card,
    padding: aesSpacing.sm,
    fontSize: 14,
    color: aesThemeColors.textPrimary,
    backgroundColor: aesThemeColors.surfaceSubdued,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  textAreaError: {
    borderColor: aesThemeColors.banners.error.border,
    backgroundColor: aesThemeColors.banners.error.bg,
  },
  errorSubtext: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.banners.error.text,
    fontWeight: '600',
  },
  submitContainer: {
    marginTop: aesSpacing.md,
  },
  coordinationContainer: {
    marginTop: aesSpacing.sm,
  },
  errorText: {
    ...aesTypography.body,
    color: aesThemeColors.banners.error.text,
    textAlign: 'center',
  },
});

export default AdminReviewActionScreen;