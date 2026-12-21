import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  TextInput,
  View,
  type ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { SanadChipGroup } from '../../../components/SanadChipGroup';
import { SanadPressable } from '../../../components/SanadPressable';
import { Empty, EmptyTitle } from '../../../components';
import { AesScreenHeader } from '../../aes-guardian/components';
import { t, getLayoutRowDirection, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import { getAcademyTextLayout, usePublishedAcademy } from '../usePublishedAcademy';
import {
  ACADEMY_SEARCH_CATEGORIES,
  buildAcademySearchIndex,
  getAcademySearchTypeKey,
  searchAcademyIndex,
  type AcademySearchResultType,
} from '../search-index';
import { normalizeAcademySearchText } from '../search-utils';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export const AcademySearchScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | AcademySearchResultType>('all');
  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const index = useMemo(
    () => pack ? buildAcademySearchIndex(pack, locale) : [],
    [locale, pack],
  );
  const categoryCounts = useMemo(() => {
    const counts: Record<AcademySearchResultType, number> = {
      module: 0,
      lesson: 0,
      glossary: 0,
      reference: 0,
    };
    for (const item of index) {
      counts[item.type] += 1;
    }
    return counts;
  }, [index]);
  const results = useMemo(
    () => searchAcademyIndex(
      index,
      query,
      selectedCategory === 'all' ? undefined : { categories: [selectedCategory] },
    ),
    [index, query, selectedCategory],
  );

  const backToAcademy = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy');
  };

  const openResult = useCallback((result: (typeof results)[number]) => {
    switch (result.target.kind) {
      case 'module':
        navigation.navigate('academyModule', { moduleId: result.target.moduleId });
        return;
      case 'lesson':
      case 'reference':
        navigation.navigate('academyLesson', {
          moduleId: result.target.moduleId,
          lessonId: result.target.lessonId,
        });
        return;
      case 'glossary':
        navigation.navigate('academyGlossary', { termId: result.target.termId });
        return;
    }
  }, [navigation]);

  const noQuery = !normalizeAcademySearchText(query);
  const visibleResults = useMemo(
    () => (index.length === 0 || (noQuery && selectedCategory === 'all') ? [] : results),
    [index.length, noQuery, results, selectedCategory],
  );
  const keyExtractor = useCallback((result: (typeof results)[number]) => result.stableId, []);

  const renderResult = useCallback<ListRenderItem<(typeof results)[number]>>(({ item: result }) => {
    const typeLabel = t(getAcademySearchTypeKey(result.type), locale);
    const accessibilityLabel = `${typeLabel}: ${result.title}`;
    return (
      <SanadPressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={result.description}
        onPress={() => openResult(result)}
        pressedOpacity={0.86}
        rippleTone="surface"
        clipRipple
        style={[styles.resultCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
        testID={`academy-search-result-${result.stableId}`}
      >
        <View style={[styles.resultHeader, { flexDirection: getLayoutRowDirection(direction) }]}>
          <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
            {typeLabel}
          </AppText>
          <AppText accessibilityRole="header" variant="card" style={[styles.resultTitle, getAcademyTextLayout(direction)]}>
            {result.title}
          </AppText>
        </View>
        <AppText tone="secondary" style={getAcademyTextLayout(direction)}>
          {result.description}
        </AppText>
      </SanadPressable>
    );
  }, [direction, locale, openResult, palette.borderSubdued, palette.surface]);

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.search.title', locale)} wrapText onBack={backToAcademy} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  const selectedCategoryLabel = selectedCategory === 'all'
    ? t('academy.search.filter.all', locale)
    : t(getAcademySearchTypeKey(selectedCategory), locale);
  const emptyMessage = index.length === 0
    ? t('academy.search.noPublishedContent', locale)
    : selectedCategory !== 'all' && categoryCounts[selectedCategory] === 0
      ? t('academy.search.noCategoryPublished', locale).replace('{category}', selectedCategoryLabel)
      : noQuery && selectedCategory === 'all'
        ? t('academy.search.prompt', locale)
        : selectedCategory !== 'all'
          ? t('academy.search.noCategoryResults', locale).replace('{category}', selectedCategoryLabel)
          : t('academy.search.noResults', locale);
  const emptyTestID = index.length === 0
    ? 'academy-search-no-published-content'
    : selectedCategory !== 'all' && categoryCounts[selectedCategory] === 0
      ? 'academy-search-category-empty'
      : noQuery && selectedCategory === 'all'
        ? 'academy-search-prompt'
        : 'academy-search-empty';

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-search-screen">
      <AesScreenHeader
        title={t('academy.search.title', locale)}
        wrapText
        onBack={backToAcademy}
      />
      <View style={[styles.searchRow, { flexDirection: getLayoutRowDirection(direction) }]}>
        <TextInput
          accessibilityLabel={t('academy.search.inputLabel', locale)}
          placeholder={t('academy.search.placeholder', locale)}
          placeholderTextColor={palette.textSecondary}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          style={[
            styles.searchInput,
            {
              color: palette.textPrimary,
              borderColor: palette.borderSubdued,
              backgroundColor: palette.surface,
              textAlign: getAcademyTextLayout(direction).textAlign,
              writingDirection: direction,
            },
          ]}
          testID="academy-search-input"
        />
        {query.length > 0 ? (
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={t('academy.search.clear', locale)}
            onPress={() => setQuery('')}
            pressedOpacity={0.82}
            rippleTone="surface"
            clipRipple
            style={styles.clearButton}
            testID="academy-search-clear"
          >
            <AppText style={{ color: palette.primaryAction }}>
              {t('academy.search.clear', locale)}
            </AppText>
          </SanadPressable>
        ) : null}
      </View>
      {index.length > 0 ? (
        <SanadChipGroup
          mode="single"
          value={selectedCategory}
          onValueChange={((value: string) =>
            setSelectedCategory(value as AcademySearchResultType)) as unknown as (value: string | string[]) => void}
          options={[
            { value: 'all', label: t('academy.search.filter.all', locale) },
            ...ACADEMY_SEARCH_CATEGORIES.map((category) => {
              const categoryLabel = t(getAcademySearchTypeKey(category), locale);
              const count = categoryCounts[category];
              return {
                value: category,
                label: `${categoryLabel} (${count})`,
              };
            }),
          ]}
          testID="academy-search-filter"
        />
      ) : null}
      <FlatList
        data={visibleResults}
        keyExtractor={keyExtractor}
        renderItem={renderResult}
        ListEmptyComponent={
          <Empty
            testID={emptyTestID}
            illustration={
              <AppIcon name="search" size={32} color={palette.primaryAction} decorative />
            }
            illustrationVariant="default"
          >
            <EmptyTitle style={[styles.emptyText, getAcademyTextLayout(direction)]}>
              {emptyMessage}
            </EmptyTitle>
          </Empty>
        }
        contentContainerStyle={styles.results}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        initialNumToRender={12}
        maxToRenderPerBatch={10}
        windowSize={7}
        testID="academy-search-results"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  searchRow: { paddingHorizontal: 20, paddingTop: 16, gap: 8, alignItems: 'center' },
  searchInput: { flex: 1, minHeight: 48, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  clearButton: { minHeight: 48, minWidth: 48, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  results: { padding: 20, gap: 12, paddingBottom: 32 },
  emptyCard: { borderWidth: 1, borderRadius: 14, padding: 20 },
  emptyText: { lineHeight: 24 },
  resultCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 8, minHeight: 48 },
  resultHeader: { alignItems: 'flex-start', gap: 10 },
  resultTitle: { flex: 1, lineHeight: 24 },
});
