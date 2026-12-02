/**
 * AES Guardian Administrative Review Queue Screen
 *
 * Phase 2E.1.5.1 — Batch 5: Administrative Review Queue & Actions
 *
 * Strictly enforces:
 * - Restricted to `admin_reviewer` role via `canReview()`.
 * - Displays declarations in reviewable states ('submitted', 'under_review', 'correction_requested', 'resubmitted').
 * - Sorts newest submissions first.
 * - Filters by status: All, Submitted, Under Review, Correction Requested, Resubmitted.
 * - Privacy & Data Minimization: strictly NO internal user IDs, NO elapsed-days or overdue badges.
 * - Standard AES Guardian design system (AesScreenContainer, AesScreenHeader, AesCard, AesStatusBadge).
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { aesTypography, aesSpacing, aesRadii, aesShadows } from '../../../theme/tokens';
import {
  AesScreenContainer,
  AesScreenHeader,
  AesStatusBadge,
  AesButton,
} from '../components';
import {
  getDatabase,
  AesDeclaration,
  canReview,
  useDemoRoleStore,
} from '../../../core';
import { t, useLocale } from '../../../localization';

import AppText from '../../../components/AppText';
import { AppIconLabel } from '../../../components/AppIcon';
import { AesPagination } from '../../../components';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
type FilterType = 'all' | 'submitted' | 'under_review' | 'correction_requested' | 'resubmitted';
const REVIEW_PAGE_SIZE = 20;

const DATE_LOCALES = {
  fr: 'fr-FR',
  en: 'en-GB',
  ar: 'ar',
} as const;

function formatQueueDate(value: string, locale: keyof typeof DATE_LOCALES, includeTime = false) {
  const dateInput = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value;
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return value;
  const dateOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  } as const;
  return includeTime
    ? date.toLocaleString(DATE_LOCALES[locale], {
        ...dateOptions,
        hour: '2-digit',
        minute: '2-digit',
      })
    : date.toLocaleDateString(DATE_LOCALES[locale], dateOptions);
}

export const AdminReviewQueueScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const isFocused = useIsFocused();
  const locale = useLocale();

  // Active context from demo role store
  const { activeContext } = useDemoRoleStore();
  const reviewerContext = activeContext;
  const isAuthorized = canReview(reviewerContext);

  const [declarations, setDeclarations] = useState<AesDeclaration[]>([]);
  const [loadedScope, setLoadedScope] = useState<{
    userId: number | null;
    role: string;
  } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [filter, setFilter] = useState<FilterType>('all');
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const isMountedRef = useRef(true);
  const requestVersionRef = useRef(0);
  const wasFocusedRef = useRef(isFocused);
  const localeRef = useRef(locale);
  localeRef.current = locale;
  const hasCurrentData = Boolean(
    loadedScope &&
      loadedScope.userId === reviewerContext.userId &&
      loadedScope.role === reviewerContext.role,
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

  const loadQueue = useCallback(async (
    requestedPage = page,
    requestedFilter = filter,
    isRefresh = false,
    background = false,
  ) => {
    const requestId = ++requestVersionRef.current;
    const requestedIdentity = {
      userId: reviewerContext.userId,
      role: reviewerContext.role,
      isAuthenticated: reviewerContext.isAuthenticated,
    };
    const isCurrentRequest = () => {
      const current = useDemoRoleStore.getState().activeContext;
      return (
        isMountedRef.current &&
        requestVersionRef.current === requestId &&
        current.isAuthenticated === requestedIdentity.isAuthenticated &&
        current.userId === requestedIdentity.userId &&
        current.role === requestedIdentity.role &&
        canReview(current)
      );
    };

    if (!isAuthorized || !requestedIdentity.userId) {
      if (isMountedRef.current) {
        setDeclarations([]);
        setTotalCount(0);
        setLoadedScope(null);
        setLoading(false);
        setRefreshing(false);
      }
      return;
    }

    if (isRefresh) {
      setRefreshing(true);
    } else if (!background) {
      setLoading(true);
    }
    setError(null);
    try {
      const db = getDatabase();
      const result = await db.getReviewQueuePage({
        status: requestedFilter === 'all' ? undefined : requestedFilter,
        limit: REVIEW_PAGE_SIZE,
        offset: (requestedPage - 1) * REVIEW_PAGE_SIZE,
        requestingUserId: requestedIdentity.userId,
      });
      if (!isCurrentRequest()) return;
      setDeclarations(result.items);
      setTotalCount(result.totalCount);
      setLoadedScope({
        userId: requestedIdentity.userId,
        role: requestedIdentity.role,
      });
      const lastPage = Math.max(1, Math.ceil(result.totalCount / REVIEW_PAGE_SIZE));
      if (requestedPage > lastPage) setPage(lastPage);
    } catch (err: unknown) {
      if (isCurrentRequest()) {
        setError(err instanceof Error ? err.message : t('error.loadFailed', localeRef.current));
      }
    } finally {
      if (isCurrentRequest()) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [isAuthorized, reviewerContext.userId, reviewerContext.role, reviewerContext.isAuthenticated, page, filter]);

  // Reset state immediately when identity changes
  useEffect(() => {
    requestVersionRef.current += 1;
    setDeclarations([]);
    setTotalCount(0);
    setLoadedScope(null);
    setError(null);
    setFilter('all');
    setPage(1);
    setLoading(Boolean(isAuthorized && reviewerContext.userId));
    return () => {
      requestVersionRef.current += 1;
    };
  }, [reviewerContext.userId, reviewerContext.role, reviewerContext.isAuthenticated]);

  // Reload on focus (including returning from AdminReviewActionScreen) or filter/page changes
  useEffect(() => {
    const regainedFocus = !wasFocusedRef.current && isFocused;
    wasFocusedRef.current = isFocused;
    if (isFocused) {
      const background = regainedFocus && hasCurrentDataRef.current;
      void loadQueue(page, filter, false, background);
    }
  }, [loadQueue, isFocused, page, filter]);

  const onRefresh = () => {
    loadQueue(page, filter, true);
  };

  if (!isAuthorized) {
    return (
      <AesScreenContainer testID="admin-review-queue-unauthorized">
        <View style={styles.centerContainer}>
          <View style={styles.unauthorizedCard}>
            <AppText style={styles.unauthorizedTitle}>
              {t('review.unauthorized')}
            </AppText>
            <AppText style={styles.unauthorizedText}>
              {t('reviewAction.unauthorizedNotice')}
            </AppText>
          </View>
        </View>
      </AesScreenContainer>
    );
  }

  const filteredDeclarations = declarations;
  const totalPages = Math.max(1, Math.ceil(totalCount / REVIEW_PAGE_SIZE));
  const selectFilter = (nextFilter: FilterType) => {
    if (nextFilter === filter) return;
    setPage(1);
    setFilter(nextFilter);
  };

  const renderItem = ({ item }: { item: AesDeclaration }) => {
    const isResubmitted = item.status === 'resubmitted';

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('adminReviewAction', { declarationId: item.id })}
        accessibilityRole="button"
        accessibilityLabel={`${t('reviewQueue.openReview', locale)} ${item.reference_number}`}
        activeOpacity={0.85}
      >
        <View style={styles.cardHeader}>
          <AppText style={styles.refNumber}>{item.reference_number}</AppText>
          <AesStatusBadge status={item.status} domain="declaration" />
        </View>

        <View style={styles.cardBody}>
          <View style={styles.metaRow}>
            <AppText style={styles.metaLabel}>{t('list.incidentDate')} :</AppText>
            <AppText style={styles.metaValue}>{formatQueueDate(item.incident_date, locale)}</AppText>
          </View>

          {item.submitted_at && (
            <View style={styles.metaRow}>
              <AppText style={styles.metaLabel}>{t('reviewQueue.submittedAt')}</AppText>
              <AppText style={styles.metaValue}>
                {formatQueueDate(item.submitted_at, locale, true)}
              </AppText>
            </View>
          )}

          {item.department_code && (
            <View style={styles.metaRow}>
              <AppText style={styles.metaLabel}>{t('details.departmentCode')} :</AppText>
              <AppText style={styles.metaValue}>{item.department_code}</AppText>
            </View>
          )}

          {isResubmitted && (
            <View style={styles.responseIndicator}>
              <AppIconLabel name="sparkles" size="sm" textStyle={styles.responseIndicatorText}>
                {t('reviewQueue.filterResubmitted')} — {t('review.declarantResponseHeader')}
              </AppIconLabel>
            </View>
          )}
        </View>

        <View style={styles.cardFooter}>
          <AppIconLabel name="forward" size="sm" textStyle={styles.openReviewText}>
            {isResubmitted ? t('review.rereviewButton') : t('reviewQueue.openReview')}
          </AppIconLabel>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <AesScreenContainer testID="admin-review-queue-screen">
      <AesScreenHeader
        title={t('reviewQueue.title')}
      />

      {/* Reviewer Session Banner */}
      <View style={styles.reviewerSessionBanner}>
        <View style={styles.sessionDot} />
        <View style={styles.sessionTextContainer}>
          <AppText style={styles.sessionTitle}>
            {t('reviewQueue.reviewerBadge')}
          </AppText>
          <AppText style={styles.sessionSubtitle}>
            {reviewerContext.displayName} ({t(`role.${reviewerContext.role}` as any, locale)})
          </AppText>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {(
            ['all', 'submitted', 'under_review', 'correction_requested', 'resubmitted'] as FilterType[]
          ).map((f) => {
            const isSelected = filter === f;
            const labelKey =
              f === 'all'
                ? 'reviewQueue.filterAll'
                : f === 'submitted'
                ? 'reviewQueue.filterSubmitted'
                : f === 'under_review'
                ? 'reviewQueue.filterUnderReview'
                : f === 'correction_requested'
                ? 'reviewQueue.filterCorrectionRequested'
                : 'reviewQueue.filterResubmitted';

            return (
              <TouchableOpacity
                key={f}
                style={[
                  styles.filterPill,
                  isSelected ? styles.filterPillActive : styles.filterPillInactive,
                ]}
                onPress={() => selectFilter(f)}
                accessibilityRole="button"
                accessibilityLabel={t(labelKey as any, locale)}
                accessibilityState={{ selected: isSelected }}
              >
                <AppText
                  style={[
                    styles.filterText,
                    isSelected ? styles.filterTextActive : styles.filterTextInactive,
                  ]}
                >
                  {t(labelKey as any, locale)}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {loading || (!hasCurrentData && (declarations.length > 0 || totalCount > 0 || error !== null)) ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={aesThemeColors.accentGreen} />
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <AppText style={styles.errorText}>{error}</AppText>
          <AesButton
            title={t('reviewQueue.refresh')}
            onPress={() => loadQueue(page, filter)}
            variant="outline"
            fullWidth={false}
          />
        </View>
      ) : (
        <FlatList
          data={filteredDeclarations}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={aesThemeColors.accentGreen}
              colors={[aesThemeColors.accentGreen]}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <AppText style={styles.emptyTitle}>
                {t('reviewQueue.empty')}
              </AppText>
              <AppText style={styles.emptySubtitle}>
                {t('reviewQueue.emptySubtitle')}
              </AppText>
            </View>
          }
          ListFooterComponent={
            totalPages > 1 ? (
              <AesPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                previousLabel={t('reviewQueue.previousPage', locale)}
                nextLabel={t('reviewQueue.nextPage', locale)}
                pageLabel={(pageNumber) =>
                  t('reviewQueue.page', locale).replace(
                    '{page}',
                    new Intl.NumberFormat(locale === 'ar' ? 'ar' : locale === 'en' ? 'en-GB' : 'fr-FR')
                      .format(pageNumber),
                  )
                }
                testID="review-queue-pagination"
              />
            ) : null
          }
        />
      )}
    </AesScreenContainer>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: aesSpacing.lg,
  },
  reviewerSessionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: aesSpacing.md,
    marginHorizontal: aesSpacing.screenHorizontal,
    marginTop: aesSpacing.xs,
    marginBottom: aesSpacing.xs,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    backgroundColor: aesThemeColors.surface,
    gap: aesSpacing.sm,
    ...aesShadows.card,
  },
  sessionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: aesThemeColors.accentGreen,
  },
  sessionTextContainer: {
    flex: 1,
  },
  sessionTitle: {
    ...aesTypography.label,
    color: aesThemeColors.textPrimary,
    fontWeight: '700',
  },
  sessionSubtitle: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
    fontSize: 12,
  },
  filterContainer: {
    paddingVertical: aesSpacing.xs,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingVertical: aesSpacing.xs,
    gap: aesSpacing.xs,
  },
  filterPill: {
    paddingVertical: aesSpacing.xs,
    paddingHorizontal: aesSpacing.md,
    borderRadius: aesRadii.pill,
    borderWidth: 1,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterPillActive: {
    backgroundColor: aesThemeColors.primaryAction,
    borderColor: aesThemeColors.primaryAction,
  },
  filterPillInactive: {
    backgroundColor: aesThemeColors.surface,
    borderColor: aesThemeColors.borderSubdued,
  },
  filterText: {
    ...aesTypography.labelSmall,
    fontSize: 12,
  },
  filterTextActive: {
    color: aesThemeColors.textInverse,
    fontWeight: '700',
  },
  filterTextInactive: {
    color: aesThemeColors.textPrimary,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingTop: aesSpacing.xs,
    paddingBottom: aesSpacing['5xl'],
    gap: aesSpacing.md,
  },
  card: {
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1,
    borderColor: aesThemeColors.borderSubdued,
    padding: aesSpacing.cardPadding,
    gap: aesSpacing.xs,
    ...aesShadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: aesSpacing.xs,
  },
  refNumber: {
    ...aesTypography.heading2,
    fontSize: 16,
    color: aesThemeColors.textPrimary,
  },
  cardBody: {
    gap: 4,
    paddingVertical: aesSpacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: aesSpacing.xs,
  },
  metaLabel: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
    fontWeight: '500',
  },
  metaValue: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textPrimary,
    fontWeight: '600',
  },
  responseIndicator: {
    marginTop: aesSpacing.xs,
    paddingVertical: 4,
    paddingHorizontal: aesSpacing.sm,
    borderRadius: aesRadii.badge,
    borderWidth: 1,
    backgroundColor: aesThemeColors.status.aesDeclaration.resubmitted.bg,
    borderColor: aesThemeColors.status.aesDeclaration.resubmitted.border,
  },
  responseIndicatorText: {
    ...aesTypography.labelSmall,
    fontSize: 11,
    fontWeight: '700',
    color: aesThemeColors.status.aesDeclaration.resubmitted.text,
  },
  cardFooter: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: aesThemeColors.borderSubdued,
    paddingTop: aesSpacing.xs,
    marginTop: aesSpacing.xs,
    alignItems: 'flex-end',
  },
  openReviewText: {
    ...aesTypography.label,
    color: aesThemeColors.accentGreen,
    fontWeight: '700',
  },
  emptyContainer: {
    paddingTop: aesSpacing['5xl'],
    alignItems: 'center',
    gap: aesSpacing.xs,
  },
  emptyTitle: {
    ...aesTypography.heading2,
    fontSize: 16,
    color: aesThemeColors.textPrimary,
  },
  emptySubtitle: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
    textAlign: 'center',
    maxWidth: 280,
  },
  errorText: {
    ...aesTypography.body,
    color: aesThemeColors.banners.error.text,
    marginBottom: aesSpacing.md,
    textAlign: 'center',
  },
  unauthorizedCard: {
    padding: aesSpacing.lg,
    borderRadius: aesRadii.card,
    borderWidth: 1.5,
    borderColor: aesThemeColors.banners.error.border,
    backgroundColor: aesThemeColors.banners.error.bg,
    alignItems: 'center',
    gap: aesSpacing.sm,
    maxWidth: 320,
    ...aesShadows.card,
  },
  unauthorizedTitle: {
    ...aesTypography.heading2,
    fontSize: 16,
    color: aesThemeColors.banners.error.text,
    textAlign: 'center',
  },
  unauthorizedText: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textPrimary,
    textAlign: 'center',
  },
});

export default AdminReviewQueueScreen;