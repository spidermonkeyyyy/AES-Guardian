import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AesScreenHeader } from '../../aes-guardian/components';
import { t, getLayoutRowDirection, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import { getAcademyTextLayout, usePublishedAcademy } from '../usePublishedAcademy';
import type { AcademyMission } from '../missions';
import {
  buildAcademySearchIndex,
  getAcademySearchTypeKey,
  searchAcademyIndex,
} from '../search-index';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export const AcademySearchScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy();
  const [query, setQuery] = useState('');
  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const index = useMemo(
    () => pack ? buildAcademySearchIndex(pack, locale) : [],
    [locale, pack],
  );
  const results = useMemo(
    () => searchAcademyIndex(index, query),
    [index, query],
  );

  const backToAcademy = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy');
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.search.title', locale)} wrapText onBack={backToAcademy} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  const openMissionTarget = (mission: AcademyMission) => {
    switch (mission.kind) {
      case 'module':
        navigation.navigate('academyModule', { moduleId: mission.moduleId });
        return;
      case 'lesson':
      case 'activity':
      case 'scenario':
        navigation.navigate('academyLesson', {
          moduleId: mission.moduleId,
          lessonId: mission.lessonId,
        });
    }
  };

  const openResult = (result: (typeof results)[number]) => {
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
      case 'mission':
        openMissionTarget(result.target.mission);
    }
  };

  const noQuery = query.trim().length === 0;
  const emptyMessage = index.length === 0
    ? t('academy.search.noPublishedContent', locale)
    : noQuery
      ? t('academy.search.prompt', locale)
      : t('academy.search.noResults', locale);
  const emptyTestID = index.length === 0
    ? 'academy-search-no-published-content'
    : noQuery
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
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={t('academy.search.clear', locale)}
            onPress={() => setQuery('')}
            style={styles.clearButton}
            testID="academy-search-clear"
          >
            <AppText style={{ color: palette.primaryAction }}>
              {t('academy.search.clear', locale)}
            </AppText>
          </TouchableOpacity>
        ) : null}
      </View>
      <ScrollView contentContainerStyle={styles.results} testID="academy-search-results">
        {noQuery || results.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID={emptyTestID}
          >
            <AppText style={[styles.emptyText, getAcademyTextLayout(direction)]}>
              {emptyMessage}
            </AppText>
          </View>
        ) : results.map((result) => {
          const typeLabel = t(getAcademySearchTypeKey(result.type), locale);
          const accessibilityLabel = `${typeLabel}: ${result.title}`;
          return (
            <TouchableOpacity
              key={result.stableId}
              accessibilityRole="button"
              accessibilityLabel={accessibilityLabel}
              accessibilityHint={result.description}
              onPress={() => openResult(result)}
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
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  searchRow: { paddingHorizontal: 20, paddingTop: 16, gap: 8, alignItems: 'center' },
  searchInput: { flex: 1, minHeight: 48, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  clearButton: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 8 },
  results: { padding: 20, gap: 12, paddingBottom: 32 },
  emptyCard: { borderWidth: 1, borderRadius: 14, padding: 20 },
  emptyText: { lineHeight: 24 },
  resultCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 8, minHeight: 48 },
  resultHeader: { alignItems: 'flex-start', gap: 10 },
  resultTitle: { flex: 1, lineHeight: 24 },
});
