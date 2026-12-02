/**
 * AES Guardian — Correction Response Screen
 *
 * Phase 2E.1.5.1 — Batch 5: Administrative Review Queue & Actions
 *
 * Allows an exposed_professional to review an administrative correction request
 * and submit a structured clarification/response.
 *
 * Strictly enforces:
 * - Author role: exposed_professional only via canRespondToCorrection().
 * - Ownership: user must be the declaring professional.
 * - Non-destructive: original declaration remains completely immutable.
 * - Audit logging: CORRECTION_RESPONSE_SUBMITTED event logged.
 * - Tri-lingual support (FR/EN/AR).
 * - Standard AES Guardian design system (AesScreenContainer, AesScreenHeader, AesCard, AesButton).
 * - Live character counter and structured quotation-style request card.
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ActivityIndicator,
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
  canRespondToCorrection,
  useDemoRoleStore,
  logAuditEvent,
  AdministrativeReview,
} from '../../../core';
import { t, useLocale } from '../../../localization';

import AppText from '../../../components/AppText';
import AppTextInput from '../../../components/AppTextInput';
import { AppIconLabel } from '../../../components/AppIcon';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
type ParamList = {
  correctionResponse: { declarationId: number; reviewId: number };
};

export const CorrectionResponseScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const locale = useLocale();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const route = useRoute<RouteProp<ParamList, 'correctionResponse'>>();
  const { declarationId, reviewId } = route.params;

  const { activeContext } = useDemoRoleStore();
  const userContext = activeContext;
  const isAuthorized = canRespondToCorrection(userContext);

  const [correctionRequest, setCorrectionRequest] = useState<AdministrativeReview | null>(null);
  const [responseText, setResponseText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loadedScope, setLoadedScope] = useState<{
    declarationId: number;
    reviewId: number;
    userId: number;
    role: string;
  } | null>(null);
  const requestVersionRef = useRef(0);

  const loadCorrectionRequest = useCallback(async () => {
    const requestId = ++requestVersionRef.current;
    const requestedContext = userContext;
    const requestedUserId = requestedContext.userId;
    const isCurrentRequest = () => {
      const currentContext = useDemoRoleStore.getState().activeContext;
      return (
        requestVersionRef.current === requestId
        && currentContext.userId === requestedUserId
        && currentContext.role === requestedContext.role
        && currentContext.isAuthenticated === requestedContext.isAuthenticated
        && canRespondToCorrection(currentContext)
      );
    };

    setLoading(true);
    setError(null);
    setCorrectionRequest(null);
    setLoadedScope(null);
    try {
      if (!isAuthorized || !requestedContext.isAuthenticated || !requestedUserId) {
        setError(t('correction.unauthorized', locale));
        return;
      }
      const db = getDatabase();
      const request = await db.getLatestPendingCorrectionRequest(declarationId, requestedUserId);
      if (!isCurrentRequest()) return;
      if (!request) {
        // Fallback: load specific review by ID from history
        const history = await db.getDeclarationReviewHistory(declarationId, requestedUserId);
        if (!isCurrentRequest()) return;
        const match = history.find((r) => r.id === reviewId);
        if (match && match.outcome === 'correction_requested') {
          setCorrectionRequest(match);
          setLoadedScope({
            declarationId,
            reviewId,
            userId: requestedUserId,
            role: requestedContext.role,
          });
        } else {
          setError(t('correction.unauthorized', locale));
          setLoadedScope({
            declarationId,
            reviewId,
            userId: requestedUserId,
            role: requestedContext.role,
          });
        }
        return;
      }
      setCorrectionRequest(request);
      setLoadedScope({
        declarationId,
        reviewId,
        userId: requestedUserId,
        role: requestedContext.role,
      });
    } catch {
      if (requestedUserId && isCurrentRequest()) {
        setError(t('error.loadFailed', locale));
        setLoadedScope({
          declarationId,
          reviewId,
          userId: requestedUserId,
          role: requestedContext.role,
        });
      }
    } finally {
      if (isCurrentRequest() || requestVersionRef.current === requestId) {
        setLoading(false);
      }
    }
  }, [
    declarationId,
    reviewId,
    isAuthorized,
    userContext.userId,
    userContext.role,
    userContext.isAuthenticated,
    locale,
  ]);

  useEffect(() => {
    loadCorrectionRequest();
  }, [loadCorrectionRequest]);

  const hasCurrentRequest = Boolean(
    loadedScope
    && loadedScope.declarationId === declarationId
    && loadedScope.reviewId === reviewId
    && loadedScope.userId === userContext.userId
    && loadedScope.role === userContext.role
    && userContext.isAuthenticated,
  );

  const handleSubmit = useCallback(async () => {
    const currentContext = useDemoRoleStore.getState().activeContext;
    if (
      !isAuthorized
      || !hasCurrentRequest
      || !correctionRequest
      || !canRespondToCorrection(currentContext)
      || currentContext.userId !== userContext.userId
    ) {
      Alert.alert(t('error.generic', locale), t('correction.unauthorized', locale));
      return;
    }

    if (!responseText.trim()) {
      Alert.alert(t('error.generic'), t('correction.errorRequired'));
      return;
    }

    Alert.alert(
      t('correction.confirmTitle'),
      t('correction.confirmMessage'),
      [
        { text: t('review.cancelButton'), style: 'cancel' },
        {
          text: t('correction.submitButton'),
          onPress: async () => {
            const confirmedContext = useDemoRoleStore.getState().activeContext;
            if (
              !canRespondToCorrection(confirmedContext) ||
              confirmedContext.userId !== userContext.userId
            ) {
              Alert.alert(t('error.generic', locale), t('correction.unauthorized', locale));
              return;
            }
            setSubmitting(true);
            setError(null);
            try {
              const db = getDatabase();
              await db.createCorrectionResponse({
                declaration_id: declarationId,
                review_id: correctionRequest?.id ?? reviewId,
                user_id: confirmedContext.userId!,
                response_text: responseText.trim(),
              });

              await logAuditEvent({
                eventType: 'CORRECTION_RESPONSE_SUBMITTED',
                userId: confirmedContext.userId!,
                entityType: 'correction_response',
                entityId: declarationId,
                description: `Correction response submitted for declaration #${declarationId}`,
              });

              Alert.alert(
                t('correction.successTitle'),
                t('correction.successMessage'),
                [{ text: t('app.ok'), onPress: () => navigation.goBack() }],
              );
            } catch {
              setError(t('error.submitFailed', locale));
            } finally {
              setSubmitting(false);
            }
          },
        },
      ],
    );
  }, [
    responseText,
    declarationId,
    reviewId,
    correctionRequest,
    userContext.userId,
    isAuthorized,
    hasCurrentRequest,
    navigation,
    locale,
  ]);

  if (!isAuthorized || !userContext.isAuthenticated || !userContext.userId) {
    return (
      <AesScreenContainer testID="correction-response-unauthorized">
        <View style={styles.centered}>
          <AppText style={styles.errorText}>{t('correction.unauthorized', locale)}</AppText>
        </View>
      </AesScreenContainer>
    );
  }

  if (loading || !hasCurrentRequest) {
    return (
      <AesScreenContainer testID="correction-response-loading">
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={aesThemeColors.accentGreen} />
        </View>
      </AesScreenContainer>
    );
  }

  if (error && !correctionRequest) {
    return (
      <AesScreenContainer testID="correction-response-error">
        <View style={styles.centered}>
          <AppText style={styles.errorText}>{error}</AppText>
          <AesButton
            title={t('reviewQueue.refresh')}
            onPress={loadCorrectionRequest}
            variant="outline"
            fullWidth={false}
          />
        </View>
      </AesScreenContainer>
    );
  }

  return (
    <AesScreenContainer scrollable testID="correction-response-screen">
      <AesScreenHeader
        title={t('correction.screenTitle')}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.contentContainer}>
        {/* SYNTHETIC DEMO BANNER */}
        <View style={styles.demoBanner}>
          <AppIconLabel name="alert-triangle" size="sm" textStyle={styles.demoBannerText}>
            {t('correction.demoContext', locale)}
          </AppIconLabel>
        </View>

        {/* Reviewer's Request Card */}
        {correctionRequest && (
          <View style={styles.requestCard}>
            <AppText style={styles.sectionHeader}>
              {t('correction.requestHeader')}
            </AppText>

            <AppText style={styles.fieldLabel}>
              {t('correction.reasonLabel')}
            </AppText>
            <AppText style={styles.fieldValue}>
              {correctionRequest.correction_reason || '—'}
            </AppText>

            {correctionRequest.comments ? (
              <>
                <AppText style={styles.fieldLabel}>
                  {t('correction.commentsLabel')}
                </AppText>
                <AppText style={styles.fieldValue}>
                  {correctionRequest.comments}
                </AppText>
              </>
            ) : null}

            <View style={styles.separationNoticeBox}>
              <AppText style={styles.separationNoticeText}>
                {t('review.readOnlyNotice')}
              </AppText>
            </View>
          </View>
        )}

        {/* Response Input */}
        <AesCard style={styles.inputSection}>
          <View style={styles.inputLabelRow}>
            <AppText style={styles.inputLabel}>
              {t('correction.inputLabel')}
            </AppText>
            <AppText style={styles.characterCount}>
              {t('correction.characterCount', locale).replace(
                '{count}',
                String(responseText.length),
              )}
            </AppText>
          </View>
          <AppTextInput
            style={styles.textInput}
            multiline
            numberOfLines={6}
            placeholder={t('correction.inputPlaceholder')}
            placeholderTextColor={aesThemeColors.textTertiary}
            value={responseText}
            onChangeText={setResponseText}
            editable={!submitting}
            textAlignVertical="top"
            accessibilityLabel={t('correction.inputLabel')}
          />
        </AesCard>

        {error ? (
          <AppText style={styles.inlineError}>{error}</AppText>
        ) : null}

        <View style={styles.submitContainer}>
          <AesButton
            title={t('correction.submitButton')}
            onPress={handleSubmit}
            loading={submitting}
            disabled={submitting}
          />
        </View>
      </View>
    </AesScreenContainer>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  contentContainer: {
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingBottom: aesSpacing['5xl'],
    gap: aesSpacing.md,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: aesSpacing.xl,
  },
  demoBanner: {
    backgroundColor: aesThemeColors.banners.warning.bg,
    borderRadius: aesRadii.card,
    padding: aesSpacing.sm,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.warning.border,
  },
  demoBannerText: {
    color: aesThemeColors.banners.warning.text,
    ...aesTypography.labelSmall,
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  requestCard: {
    backgroundColor: aesThemeColors.banners.warning.bg,
    borderRadius: aesRadii.card,
    padding: aesSpacing.cardPadding,
    borderWidth: 1,
    borderColor: aesThemeColors.banners.warning.border,
    borderLeftWidth: 4,
    borderLeftColor: aesThemeColors.banners.warning.text,
    gap: aesSpacing.xs,
    ...aesShadows.card,
  },
  sectionHeader: {
    ...aesTypography.heading2,
    fontSize: 16,
    color: aesThemeColors.banners.warning.text,
    marginBottom: aesSpacing.xs,
  },
  fieldLabel: {
    ...aesTypography.labelSmall,
    fontSize: 11,
    fontWeight: '700',
    color: aesThemeColors.banners.warning.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: {
    ...aesTypography.body,
    color: aesThemeColors.textPrimary,
    marginBottom: aesSpacing.xs,
    lineHeight: 20,
  },
  separationNoticeBox: {
    marginTop: aesSpacing.xs,
    paddingTop: aesSpacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: aesThemeColors.banners.warning.border,
  },
  separationNoticeText: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.banners.warning.text,
    fontStyle: 'italic',
    fontSize: 11,
  },
  inputSection: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    padding: aesSpacing.cardPadding,
    gap: aesSpacing.xs,
    ...aesShadows.card,
  },
  inputLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: aesSpacing.xs,
  },
  inputLabel: {
    ...aesTypography.label,
    color: aesThemeColors.textPrimary,
    fontWeight: '700',
  },
  characterCount: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textSecondary,
    fontSize: 11,
  },
  textInput: {
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    borderRadius: aesRadii.card,
    padding: aesSpacing.sm,
    fontSize: 14,
    color: aesThemeColors.textPrimary,
    backgroundColor: aesThemeColors.surfaceSubdued,
    minHeight: 120,
  },
  inlineError: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.banners.error.text,
    textAlign: 'center',
  },
  submitContainer: {
    marginTop: aesSpacing.xs,
  },
  errorText: {
    ...aesTypography.body,
    color: aesThemeColors.banners.error.text,
    textAlign: 'center',
    marginBottom: aesSpacing.md,
  },
});

export default CorrectionResponseScreen;