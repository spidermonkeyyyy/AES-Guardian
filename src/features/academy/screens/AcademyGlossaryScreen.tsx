import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AesScreenHeader } from '../../aes-guardian/components';
import {
  getLayoutRowDirection,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import {
  getAcademyTextLayout,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';
type Navigation = NativeStackNavigationProp<RootStackParamList>;
type GlossaryRoute = RouteProp<RootStackParamList, 'academyGlossary'>;

import { matchesAcademySearch, normalizeAcademySearchText } from '../search-utils';

export const AcademyGlossaryScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const { params } = useRoute<GlossaryRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy();
  const [query, setQuery] = useState('');
  const detailId = params?.termId;

  const terms = useMemo(() => {
    if (state.status !== 'ready') return [];
    return (state.content.pack.glossaryTerms ?? [])
      .filter((term) =>
        term.status === 'published' &&
        Boolean(localizedAcademyText(term.term, locale)) &&
        Boolean(localizedAcademyText(term.definition, locale)))
      .sort((left, right) =>
        (localizedAcademyText(left.term, locale) ?? '')
          .localeCompare(localizedAcademyText(right.term, locale) ?? '', locale));
  }, [locale, state]);
  const normalizedQuery = normalizeAcademySearchText(query);
  const results = useMemo(() => terms.filter((term) => {
    if (!normalizedQuery) return true;
    const termText = localizedAcademyText(term.term, locale) ?? '';
    const aliases = term.aliases?.[locale] ?? [];
    return matchesAcademySearch(normalizedQuery, [termText, ...aliases]);
  }), [locale, normalizedQuery, terms]);

  const back = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy');
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.glossary', locale)} wrapText onBack={back} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  if (detailId) {
    const term = terms.find((item) => item.id === detailId);
    const title = term ? localizedAcademyText(term.term, locale) : undefined;
    const definition = term ? localizedAcademyText(term.definition, locale) : undefined;
    const sources = term?.sourceReferenceIds?.flatMap((sourceId) => {
      const source = state.content.pack.sourceReferences?.find((item) => item.id === sourceId);
      return source ? [source] : [];
    }) ?? [];
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-glossary-detail">
        <AesScreenHeader
          title={title ?? t('academy.glossary.unavailable', locale)}
          wrapText
          onBack={back}
          testID="academy-glossary-detail-header"
        />
        {term && title && definition ? (
          <ScrollView contentContainerStyle={styles.content}>
            <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}>
              <AppText accessibilityRole="header" variant="section" style={getAcademyTextLayout(direction)}>
                {title}
              </AppText>
              <AppText style={[styles.definition, getAcademyTextLayout(direction)]}>
                {definition}
              </AppText>
              {term.aliases?.[locale]?.length ? (
                <AppText tone="secondary" style={getAcademyTextLayout(direction)}>
                  {t('academy.glossary.aliases', locale)}: {term.aliases[locale].join(', ')}
                </AppText>
              ) : null}
              {sources.map((source) => (
                <AppText key={source.id} tone="secondary" style={getAcademyTextLayout(direction)}>
                  {source.title}
                </AppText>
              ))}
            </View>
          </ScrollView>
        ) : (
          <View style={styles.emptyState} accessibilityRole="alert">
            <AppText style={getAcademyTextLayout(direction)}>
              {t('academy.glossary.unavailable', locale)}
            </AppText>
          </View>
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-glossary-screen">
      <AesScreenHeader title={t('academy.glossary', locale)} wrapText onBack={back} />
      <View style={styles.searchRow}>
        <TextInput
          accessibilityLabel={t('academy.glossary.searchLabel', locale)}
          placeholder={t('academy.glossary.searchPlaceholder', locale)}
          placeholderTextColor={palette.textSecondary}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          clearButtonMode="never"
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
          testID="academy-glossary-search"
        />
        {query.length > 0 ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={t('academy.glossary.clearSearch', locale)}
            onPress={() => setQuery('')}
            style={styles.clearButton}
            testID="academy-glossary-clear-search"
          >
            <AppText style={{ color: palette.primaryAction }}>
              {t('academy.glossary.clearSearch', locale)}
            </AppText>
          </TouchableOpacity>
        ) : null}
      </View>
      <ScrollView contentContainerStyle={styles.content} testID="academy-glossary-results">
        {terms.length === 0 ? (
          <View style={styles.emptyState} accessibilityRole="summary">
            <AppText style={getAcademyTextLayout(direction)}>
              {t('academy.glossary.empty', locale)}
            </AppText>
          </View>
        ) : results.length === 0 ? (
          <View style={styles.emptyState} accessibilityRole="summary">
            <AppText style={getAcademyTextLayout(direction)}>
              {t('academy.glossary.noResults', locale)}
            </AppText>
          </View>
        ) : results.map((term) => {
          const title = localizedAcademyText(term.term, locale);
          const definition = localizedAcademyText(term.definition, locale);
          if (!title || !definition) return null;
          return (
            <TouchableOpacity
              key={term.id}
              accessibilityRole="button"
              accessibilityLabel={title}
              accessibilityHint={t('academy.glossary.openTerm', locale)}
              onPress={() => navigation.push('academyGlossary', { termId: term.id })}
              style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-glossary-term-${term.id}`}
            >
              <View style={[styles.termHeader, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AppText variant="card" style={[styles.termTitle, getAcademyTextLayout(direction)]}>
                  {title}
                </AppText>
                <AppText variant="metadata" tone="secondary">
                  {t('academy.glossary.openTerm', locale)}
                </AppText>
              </View>
              <AppText tone="secondary" style={getAcademyTextLayout(direction)} numberOfLines={3}>
                {definition}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 32 },
  searchRow: { paddingHorizontal: 20, paddingTop: 16, gap: 8 },
  searchInput: { minHeight: 48, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  clearButton: { minHeight: 48, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 8 },
  card: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 10, minHeight: 48 },
  termHeader: { alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  termTitle: { flex: 1 },
  definition: { lineHeight: 26 },
  emptyState: { padding: 24, alignItems: 'center', justifyContent: 'center' },
});
