/**
 * AES Guardian — Prevention Action Register Screen
 *
 * Read-only register access for quality_staff, admin_reviewer, and
 * oh_professional. Only quality_staff receives the create action.
 */

import AppText from '../../../components/AppText';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  CONTRIBUTING_FACTOR_CATEGORIES,
  canManagePreventionActions,
  canViewPreventionActions,
  getDatabase,
  PREVENTION_ACTION_STATUSES,
  PREVENTION_ACTION_TYPES,
  PreventionAction,
  PreventionActionStatus,
  PreventionActionType,
  ContributingFactorCategory,
  useDemoRoleStore,
} from '../../../core';
import {
  t,
  useLocale,
  useLayoutDirection,
  getLayoutRowDirection,
  getLayoutTextAlign,
  type SupportedLocale,
  type TranslationKey,
} from '../../../localization';
import { normalizeSearchText } from '../../../localization/search';
import { AesPagination, AesSearchBar } from '../../../components';
import { RootStackParamList } from '../../../navigation/routes';
import { formatPreventionDate } from '../prevention-date-format';
import { aesRadii, aesSpacing, aesTypography } from '../../../theme/tokens';
import {
  AesButton,
  AesCard,
  AesRoundArrowButton,
  AesScreenContainer,
  AesScreenHeader,
  AesStatusBadge,
} from '../components';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const STATUS_TRANSLATION_KEYS: Record<PreventionActionStatus, TranslationKey> = {
  proposed: 'prevention.detail.status.proposed',
  in_progress: 'prevention.detail.status.in_progress',
  completed: 'prevention.detail.status.completed',
  cancelled: 'prevention.detail.status.cancelled',
};

const FACTOR_TRANSLATION_KEYS: Record<ContributingFactorCategory, TranslationKey> = {
  device_safety_design: 'prevention.factor.device_safety_design',
  procedure_compliance: 'prevention.factor.procedure_compliance',
  workload_fatigue: 'prevention.factor.workload_fatigue',
  waste_disposal_container: 'prevention.factor.waste_disposal_container',
  protective_equipment: 'prevention.factor.protective_equipment',
  training_supervision: 'prevention.factor.training_supervision',
  environment_workspace: 'prevention.factor.environment_workspace',
  other_factor: 'prevention.factor.other_factor',
};

const REGISTER_PAGE_SIZE = 10;
const SEARCH_LOCALES: readonly SupportedLocale[] = ['fr', 'en', 'ar'];

function matchesActionSearch(action: PreventionAction, query: string): boolean {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return true;

  const typeKey: TranslationKey =
    action.action_type === 'corrective'
      ? 'prevention.detail.type.corrective'
      : 'prevention.detail.type.preventive';
  const statusKey = STATUS_TRANSLATION_KEYS[action.status];
  const factorKey = FACTOR_TRANSLATION_KEYS[action.contributing_factor];

  // Restrict search strictly to fields authorized and intentionally displayed in the register.
  const searchableValues: string[] = [
    action.reference_code,
    action.title,
    action.description,
    action.target_date ?? '',
    ...SEARCH_LOCALES.map(loc => t(typeKey, loc)),
    ...SEARCH_LOCALES.map(loc => t(statusKey, loc)),
    ...SEARCH_LOCALES.map(loc => t(factorKey, loc)),
    ...SEARCH_LOCALES.map(loc => formatPreventionDate(action.target_date, loc) ?? ''),
  ];

  return searchableValues.some(value => normalizeSearchText(value).includes(normalizedQuery));
}

interface FilterChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID: string;
  rtl: boolean;
}

const FilterChip: React.FC<FilterChipProps> = ({
  label,
  selected,
  onPress,
  testID,
  rtl,
}) => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.filterChip, selected && styles.filterChipSelected]}
      testID={testID}
    >
      <AppText style={[styles.filterChipText, selected && styles.filterChipTextSelected, { textAlign: rtl ? 'right' : 'left' }]}>
        {label}
      </AppText>
    </Pressable>
  );
};

export const PreventionActionRegisterScreen: React.FC = () => {
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const navigation = useNavigation<NavProp>();
  const locale = useLocale();
  const layoutDirection = useLayoutDirection();
  const rtl = layoutDirection === 'rtl';
  const rowDirection = getLayoutRowDirection(layoutDirection);
  const textAlign = getLayoutTextAlign(layoutDirection);
  const activeContext = useDemoRoleStore(state => state.activeContext);
  const userId = activeContext.userId;
  const isAuthorized = canViewPreventionActions(activeContext);
  const canManage = canManagePreventionActions(activeContext);
  const requestVersion = useRef(0);

  const [actions, setActions] = useState<PreventionAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filterStatus, setFilterStatus] = useState<PreventionActionStatus | undefined>();
  const [filterType, setFilterType] = useState<PreventionActionType | undefined>();
  const [filterFactor, setFilterFactor] = useState<ContributingFactorCategory | undefined>();
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const loadActions = useCallback(async () => {
    const request = ++requestVersion.current;
    const requestedIdentity = {
      userId,
      role: activeContext.role,
      isAuthenticated: activeContext.isAuthenticated,
    };
    const isCurrentRequest = () => {
      const current = useDemoRoleStore.getState().activeContext;
      return (
        request === requestVersion.current &&
        current.userId === requestedIdentity.userId &&
        current.role === requestedIdentity.role &&
        current.isAuthenticated === requestedIdentity.isAuthenticated &&
        canViewPreventionActions(current)
      );
    };

    if (!isAuthorized || !userId) {
      setActions([]);
      setError(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);
    try {
      const result = await getDatabase().listPreventionActions(userId, {
        status: filterStatus,
        action_type: filterType,
        contributing_factor: filterFactor,
      });
      if (isCurrentRequest()) {
        setActions(result);
      }
    } catch {
      if (isCurrentRequest()) {
        setError(true);
        setActions([]);
      }
    } finally {
      if (isCurrentRequest()) {
        setLoading(false);
      }
    }
  }, [
    activeContext.isAuthenticated,
    activeContext.role,
    filterFactor,
    filterStatus,
    filterType,
    isAuthorized,
    userId,
  ]);

  useEffect(() => {
    setActions([]);
    setError(false);
    setFilterStatus(undefined);
    setFilterType(undefined);
    setFilterFactor(undefined);
    setSearchQuery('');
    setPage(1);
  }, [activeContext.isAuthenticated, activeContext.role, userId]);

  useEffect(() => {
    void loadActions();
    const unsubscribe = navigation.addListener('focus', () => {
      void loadActions();
    });
    return () => {
      unsubscribe();
      requestVersion.current += 1;
    };
  }, [loadActions, navigation]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || filterStatus || filterType || filterFactor,
  );
  const filteredActions = actions.filter(action => matchesActionSearch(action, searchQuery));
  const totalPages = Math.max(1, Math.ceil(filteredActions.length / REGISTER_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedActions = filteredActions.slice(
    (currentPage - 1) * REGISTER_PAGE_SIZE,
    currentPage * REGISTER_PAGE_SIZE,
  );

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setPage(1);
  };

  const handleSelectStatus = (nextStatus: PreventionActionStatus | undefined) => {
    setFilterStatus(nextStatus);
    setPage(1);
  };

  const handleSelectType = (nextType: PreventionActionType | undefined) => {
    setFilterType(nextType);
    setPage(1);
  };

  const handleSelectFactor = (nextFactor: ContributingFactorCategory | undefined) => {
    setFilterFactor(nextFactor);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilterStatus(undefined);
    setFilterType(undefined);
    setFilterFactor(undefined);
    setPage(1);
  };

  const filterLabel = (label: string, testID: string) => (
    <AppText
      style={[styles.filterLabel, { textAlign }]}
      testID={`${testID}-label`}
    >
      {label}
    </AppText>
  );

  const renderFilterGroup = (
    title: string,
    testID: string,
    chips: React.ReactNode,
  ) => (
    <View
      style={[styles.filterGroup, { flexDirection: rowDirection }]}
      testID={`${testID}-group`}
    >
      {filterLabel(title, testID)}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterScrollContent}
      >
        <View
          style={[styles.filterOptions, { flexDirection: rowDirection }]}
          testID={`${testID}-options`}
        >
          {chips}
        </View>
      </ScrollView>
    </View>
  );

  if (!isAuthorized) {
    return (
      <AesScreenContainer scrollable testID="prevention-register-unauthorized">
        <AesScreenHeader
          title={t('prevention.register.title')}
          subtitle={t('prevention.title')}
          overline={t('prevention.nav.title')}
          testID="prevention-register-header"
        />
        <AesCard
          elevated
          accentBorderColor={aesThemeColors.banners.error.border}
          testID="prevention-register-unauthorized-card"
        >
          <AppText style={[styles.stateText, { textAlign: rtl ? 'right' : 'left' }]}>
            {t('prevention.unauthorized')}
          </AppText>
        </AesCard>
      </AesScreenContainer>
    );
  }

  return (
    <AesScreenContainer
      scrollable
      testID="prevention-register"
      contentContainerStyle={styles.content}
    >
      <AesScreenHeader
        title={t('prevention.register.title')}
        subtitle={t('prevention.title')}
        overline={t('prevention.nav.title')}
        testID="prevention-register-header"
      />

      <AesCard elevated testID="prevention-register-filters">
        <AesSearchBar
          value={searchQuery}
          onChangeText={handleSearchChange}
          accessibilityLabel={t('prevention.register.searchLabel', locale)}
          placeholder={t('prevention.register.searchPlaceholder', locale)}
          clearLabel={t('prevention.register.searchClear', locale)}
          onClear={handleClearSearch}
          style={styles.searchBar}
          testID="prevention-register-search"
        />
        {renderFilterGroup(
          t('prevention.register.filterStatus'),
          'prevention-register-filter-status',
          <>
            <FilterChip
              label={t('prevention.register.all')}
              selected={!filterStatus}
              onPress={() => handleSelectStatus(undefined)}
              testID="prevention-register-filter-status-all"
              rtl={rtl}
            />
            {PREVENTION_ACTION_STATUSES.map(status => (
              <FilterChip
                key={status}
                label={t(STATUS_TRANSLATION_KEYS[status])}
                selected={filterStatus === status}
                onPress={() => handleSelectStatus(filterStatus === status ? undefined : status)}
                testID={`prevention-register-filter-status-${status}`}
                rtl={rtl}
              />
            ))}
          </>,
        )}
        {renderFilterGroup(
          t('prevention.register.filterType'),
          'prevention-register-filter-type',
          <>
            <FilterChip
              label={t('prevention.register.all')}
              selected={!filterType}
              onPress={() => handleSelectType(undefined)}
              testID="prevention-register-filter-type-all"
              rtl={rtl}
            />
            {PREVENTION_ACTION_TYPES.map(type => (
              <FilterChip
                key={type}
                label={t(type === 'corrective' ? 'prevention.detail.type.corrective' : 'prevention.detail.type.preventive')}
                selected={filterType === type}
                onPress={() => handleSelectType(filterType === type ? undefined : type)}
                testID={`prevention-register-filter-type-${type}`}
                rtl={rtl}
              />
            ))}
          </>,
        )}
        {renderFilterGroup(
          t('prevention.register.filterFactor'),
          'prevention-register-filter-factor',
          <>
            <FilterChip
              label={t('prevention.register.all')}
              selected={!filterFactor}
              onPress={() => handleSelectFactor(undefined)}
              testID="prevention-register-filter-factor-all"
              rtl={rtl}
            />
            {CONTRIBUTING_FACTOR_CATEGORIES.map(factor => (
              <FilterChip
                key={factor}
                label={t(FACTOR_TRANSLATION_KEYS[factor])}
                selected={filterFactor === factor}
                onPress={() => handleSelectFactor(filterFactor === factor ? undefined : factor)}
                testID={`prevention-register-filter-factor-${factor}`}
                rtl={rtl}
              />
            ))}
          </>,
        )}
        {hasActiveFilters && (
          <View
            style={[
              styles.clearFiltersRow,
              { justifyContent: rtl ? 'flex-start' : 'flex-end', flexDirection: rowDirection },
            ]}
          >
            <AesButton
              title={t('prevention.register.clearFilters', locale)}
              onPress={handleClearFilters}
              variant="outline"
              fullWidth={false}
              testID="prevention-register-clear-filters"
            />
          </View>
        )}
      </AesCard>

      {loading && (
        <View style={styles.centeredState} testID="prevention-register-loading">
          <ActivityIndicator size="large" color={aesThemeColors.accentGreen} />
          <AppText style={styles.stateText}>{t('app.loading')}</AppText>
        </View>
      )}

      {!loading && error && (
        <AesCard
          elevated
          accentBorderColor={aesThemeColors.banners.error.border}
          testID="prevention-register-error"
        >
          <AppText style={[styles.stateText, { textAlign: rtl ? 'right' : 'left' }]}>
            {t('error.generic')}
          </AppText>
          <AesButton
            title={t('prevention.register.retry')}
            onPress={() => void loadActions()}
            variant="outline"
            style={styles.retryButton}
            testID="prevention-register-retry"
          />
        </AesCard>
      )}

      {!loading && !error && filteredActions.length === 0 && (
        <AesCard elevated testID="prevention-register-empty">
          <AppText style={[styles.stateText, { textAlign: rtl ? 'right' : 'left' }]}>
            {hasActiveFilters
              ? t('prevention.register.searchEmpty', locale)
              : t('prevention.register.empty')}
          </AppText>
          {hasActiveFilters && (
            <View style={[styles.emptyClearRow, { flexDirection: rowDirection }]}>
              <AesButton
                title={t('prevention.register.clearFilters', locale)}
                onPress={handleClearFilters}
                variant="outline"
                fullWidth={false}
                testID="prevention-register-empty-clear"
              />
            </View>
          )}
        </AesCard>
      )}

      {!loading && !error && paginatedActions.map(action => (
        <AesCard
          key={action.id}
          elevated
          testID={`prevention-register-action-${action.id}`}
        >
          <View style={[styles.actionHeader, { flexDirection: rowDirection }]}>
            <AppText style={[styles.reference, { textAlign: rtl ? 'right' : 'left' }]}>
              {action.reference_code}
            </AppText>
            <AesStatusBadge
              status={action.status}
              domain="capa"
              testID={`prevention-register-status-${action.id}`}
            />
          </View>
          <AppText style={[styles.actionTitle, { textAlign: rtl ? 'right' : 'left' }]}>
            {action.title}
          </AppText>
          <AppText
            numberOfLines={3}
            style={[styles.description, { textAlign: rtl ? 'right' : 'left' }]}
          >
            {action.description}
          </AppText>
          <View style={[styles.actionContext, { flexDirection: rowDirection }]}>
            <AppText
              style={styles.contextText}
              testID={`prevention-register-action-type-${action.id}`}
            >
              {t(action.action_type === 'corrective'
                ? 'prevention.detail.type.corrective'
                : 'prevention.detail.type.preventive')}
            </AppText>
            <AppText
              style={styles.contextText}
              testID={`prevention-register-action-factor-${action.id}`}
            >
              {t(FACTOR_TRANSLATION_KEYS[action.contributing_factor])}
            </AppText>
          </View>
          {formatPreventionDate(action.target_date, locale) ? (
            <AppText
              style={[styles.targetDate, { textAlign: rtl ? 'right' : 'left' }]}
              testID={`prevention-register-action-target-date-${action.id}`}
            >
              {t('prevention.detail.targetDate')}: {formatPreventionDate(action.target_date, locale)}
            </AppText>
          ) : null}
          <View style={[styles.detailAction, { flexDirection: rowDirection }]}>
            <AesRoundArrowButton
              onPress={() => navigation.navigate('preventionActionDetail', { actionId: action.id })}
              variant="green"
              accessibilityLabel={t('prevention.register.viewDetails')}
              testID={`prevention-register-detail-${action.id}`}
            />
          </View>
        </AesCard>
      ))}

      {!loading && !error && totalPages > 1 && (
        <AesPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          previousLabel={t('prevention.register.previousPage', locale)}
          nextLabel={t('prevention.register.nextPage', locale)}
          pageLabel={pageNumber =>
            t('prevention.register.page', locale).replace(
              '{page}',
              new Intl.NumberFormat(locale === 'ar' ? 'ar' : locale === 'en' ? 'en-GB' : 'fr-FR').format(pageNumber),
            )
          }
          testID="prevention-register-pagination"
        />
      )}

      {canManage && (
        <AesButton
          title={t('prevention.overview.newAction')}
          onPress={() => navigation.navigate('preventionCreate')}
          variant="green"
          style={styles.createButton}
          testID="prevention-register-create"
        />
      )}
    </AesScreenContainer>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  content: {
    paddingBottom: aesSpacing.xl,
  },
  searchBar: {
    marginBottom: aesSpacing.sm,
  },
  clearFiltersRow: {
    marginTop: aesSpacing.sm,
    alignItems: 'center',
  },
  emptyClearRow: {
    marginTop: aesSpacing.sm,
    alignItems: 'center',
  },
  filterGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    gap: aesSpacing.xs,
  },
  filterGroupRtl: {
    flexDirection: 'row-reverse',
  },
  filterLabel: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textSecondary,
    minWidth: 58,
  },
  filterScrollContent: {
    flexGrow: 1,
  },
  filterOptions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterOptionsRtl: {
    flexDirection: 'row-reverse',
  },
  filterChip: {
    minHeight: 48,
    paddingHorizontal: aesSpacing.md,
    borderRadius: aesRadii.pill,
    borderWidth: 1,
    borderColor: aesThemeColors.borderMedium,
    backgroundColor: aesThemeColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginEnd: aesSpacing.xs,
  },
  filterChipSelected: {
    borderColor: aesThemeColors.accentGreen,
    backgroundColor: aesThemeColors.accentGreenMuted,
  },
  filterChipText: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textPrimary,
  },
  filterChipTextSelected: {
    color: aesThemeColors.accentGreen,
  },
  centeredState: {
    minHeight: 112,
    alignItems: 'center',
    justifyContent: 'center',
    gap: aesSpacing.sm,
  },
  stateText: {
    ...aesTypography.body,
    color: aesThemeColors.textSecondary,
  },
  retryButton: {
    marginTop: aesSpacing.sm,
  },
  actionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: aesSpacing.sm,
    marginBottom: aesSpacing.xs,
  },
  actionHeaderRtl: {
    flexDirection: 'row-reverse',
  },
  reference: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textSecondary,
    flexShrink: 1,
  },
  actionTitle: {
    ...aesTypography.heading2,
    color: aesThemeColors.textPrimary,
    marginBottom: aesSpacing.xs,
  },
  description: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
  },
  actionContext: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: aesSpacing.sm,
    marginTop: aesSpacing.sm,
  },
  actionContextRtl: {
    flexDirection: 'row-reverse',
  },
  contextText: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textSecondary,
  },
  targetDate: {
    ...aesTypography.labelSmall,
    color: aesThemeColors.textSecondary,
    marginTop: aesSpacing.sm,
  },
  detailAction: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: aesSpacing.sm,
  },
  detailActionRtl: {
    flexDirection: 'row-reverse',
  },
  createButton: {
    marginTop: aesSpacing.md,
  },
});
