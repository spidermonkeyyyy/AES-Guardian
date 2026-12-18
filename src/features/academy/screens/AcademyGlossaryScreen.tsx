import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { SanadPressable } from '../../../components/SanadPressable';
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

import {
  filterPublishedAcademyGlossaryTerms,
  getPublishedAcademyGlossaryTerms,
  getPublishedAcademyGlossaryVisual,
  getPublishedRelatedGlossaryLessons,
} from '../glossary';
import { AcademyGlossaryVisualView } from '../components/AcademyGlossaryVisual';
import { AcademySourceCard } from '../components/AcademySourceCard';
import type { AcademyGlossaryTerm, AcademyLocale } from '../types';

interface DisplayGlossaryEntry {
  term: AcademyGlossaryTerm;
  title: string;
  definition: string;
}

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
    return getPublishedAcademyGlossaryTerms(state.content.pack, locale);
  }, [locale, state]);
  const results = useMemo(
    () => filterPublishedAcademyGlossaryTerms(terms, query, locale),
    [locale, query, terms],
  );
  const displayResults = useMemo<DisplayGlossaryEntry[]>(() => results.flatMap((term) => {
    const title = localizedAcademyText(term.term, locale);
    const definition = localizedAcademyText(term.definition, locale);
    return title && definition ? [{ term, title, definition }] : [];
  }), [locale, results]);

  const keyExtractor = useCallback((item: DisplayGlossaryEntry) => item.term.id, []);

  const renderGlossaryItem = useCallback<ListRenderItem<DisplayGlossaryEntry>>(({ item: { term, title, definition } }) => (
    <SanadPressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={t('academy.glossary.openTerm', locale)}
      onPress={() => navigation.push('academyGlossary', { termId: term.id })}
      pressedOpacity={0.86}
      rippleTone="surface"
      clipRipple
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
    </SanadPressable>
  ), [direction, locale, navigation, palette.borderSubdued, palette.surface]);

  const back = () => {
    if (typeof navigation.canGoBack === 'function' ? navigation.canGoBack() : true) navigation.goBack();
    else navigation.navigate('academy');
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.glossary.title', locale)} wrapText onBack={back} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  if (detailId) {
    const term = terms.find((item) => item.id === detailId);
    const title = term ? localizedAcademyText(term.term, locale) : undefined;
    const definition = term ? localizedAcademyText(term.definition, locale) : undefined;
    const abbreviations = term?.abbreviations?.[locale] ?? [];
    const aliases = term?.aliases?.[locale] ?? [];
    const listSeparator = locale === 'ar' ? '، ' : ', ';
    const sources = term?.sourceReferenceIds?.flatMap((sourceId) => {
      const source = state.content.pack.sourceReferences?.find((item) => item.id === sourceId);
      return source ? [source] : [];
    }) ?? [];
    const relatedLessons = term
      ? getPublishedRelatedGlossaryLessons(state.content.pack, term, locale)
      : [];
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
              {abbreviations.length > 0 ? (
                <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                  {t('academy.glossary.abbreviations', locale)}: {abbreviations.join(listSeparator)}
                </AppText>
              ) : null}
              <AppText style={[styles.definition, getAcademyTextLayout(direction)]}>
                {definition}
              </AppText>
              {aliases.length > 0 ? (
                <AppText tone="secondary" style={getAcademyTextLayout(direction)}>
                  {t('academy.glossary.aliases', locale)}: {aliases.join(listSeparator)}
                </AppText>
              ) : null}
              {sources.length > 0 ? (
                <View
                  style={[styles.detailSection, { borderTopColor: palette.borderSubdued }]}
                  testID="academy-glossary-detail-sources"
                >
                  <AppText variant="label" tone="secondary" style={getAcademyTextLayout(direction)}>
                    {t('academy.glossary.sources', locale)}
                  </AppText>
                  {sources.map((source) => (
                    <AcademySourceCard
                      key={source.id}
                      source={source}
                      locale={locale as AcademyLocale}
                      direction={direction}
                    />
                  ))}
                </View>
              ) : null}
              {relatedLessons.length > 0 ? (
                <View
                  style={[styles.detailSection, { borderTopColor: palette.borderSubdued }]}
                  testID="academy-glossary-detail-related-lessons"
                >
                  <AppText variant="label" tone="secondary" style={getAcademyTextLayout(direction)}>
                    {t('academy.glossary.relatedLessons', locale)}
                  </AppText>
                  {relatedLessons.map((lesson) => {
                    const lessonTitle = localizedAcademyText(lesson.title, locale) ?? lesson.id;
                    return (
                      <SanadPressable
                        key={lesson.id}
                        accessibilityRole="button"
                        accessibilityLabel={lessonTitle}
                        onPress={() => navigation.navigate('academyLesson', {
                          moduleId: lesson.moduleId,
                          lessonId: lesson.id,
                        })}
                        pressedOpacity={0.86}
                        rippleTone="surface"
                        clipRipple
                        style={[
                          styles.relatedLessonButton,
                          { borderColor: palette.borderSubdued, backgroundColor: palette.surfaceSubdued },
                        ]}
                        testID={`academy-glossary-related-lesson-${lesson.id}`}
                      >
                        <AppText style={[{ color: palette.primaryAction }, getAcademyTextLayout(direction)]}>
                          {lessonTitle}
                        </AppText>
                      </SanadPressable>
                    );
                  })}
                </View>
              ) : null}
              {getPublishedAcademyGlossaryVisual(term, locale) ? (
                <AcademyGlossaryVisualView
                  term={term}
                  visual={getPublishedAcademyGlossaryVisual(term, locale)!}
                  testID={`academy-glossary-detail-visual-${term.id}`}
                />
              ) : null}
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
      <AesScreenHeader title={t('academy.glossary.title', locale)} wrapText onBack={back} />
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
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={t('academy.glossary.clearSearch', locale)}
            onPress={() => setQuery('')}
            pressedOpacity={0.82}
            rippleTone="surface"
            clipRipple
            style={[
              styles.clearButton,
              { alignSelf: direction === 'rtl' ? 'flex-end' : 'flex-start' },
            ]}
            testID="academy-glossary-clear-search"
          >
            <AppText style={{ color: palette.primaryAction }}>
              {t('academy.glossary.clearSearch', locale)}
            </AppText>
          </SanadPressable>
        ) : null}
      </View>
      <FlatList
        data={displayResults}
        keyExtractor={keyExtractor}
        renderItem={renderGlossaryItem}
        ListEmptyComponent={
          <View style={styles.emptyState} accessibilityRole="summary">
            <AppText style={getAcademyTextLayout(direction)}>
              {terms.length === 0
                ? t('academy.glossary.empty', locale)
                : t('academy.glossary.noResults', locale)}
            </AppText>
          </View>
        }
        contentContainerStyle={styles.content}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        initialNumToRender={12}
        maxToRenderPerBatch={10}
        windowSize={7}
        testID="academy-glossary-results"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 32 },
  searchRow: { paddingHorizontal: 20, paddingTop: 16, gap: 8 },
  searchInput: { minHeight: 48, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  clearButton: { minHeight: 48, minWidth: 48, alignSelf: 'flex-start', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  card: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 10, minHeight: 48 },
  termHeader: { alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  termTitle: { flexShrink: 1 },
  definition: { lineHeight: 26 },
  detailSection: { borderTopWidth: 1, paddingTop: 12, gap: 6 },
  relatedLessonButton: { borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10, minHeight: 48, justifyContent: 'center', borderRadius: 10 },
  emptyState: { padding: 24, alignItems: 'center', justifyContent: 'center' },
});
