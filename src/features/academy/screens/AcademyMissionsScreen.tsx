import React, { useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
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
import {
  getAcademyTextLayout,
  usePublishedAcademy,
} from '../usePublishedAcademy';
import {
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';
import {
  buildAcademyLearningSuggestions,
  buildAcademyMissions,
  getAcademyMissionCopyKeys,
  getAcademyMissionStatus,
} from '../missions';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export const AcademyMissionsScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy();
  const byContentVersion = useAcademyProgressStore((value) => value.byContentVersion);

  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const missions = useMemo(
    () => pack ? buildAcademyMissions(pack, locale) : [],
    [locale, pack],
  );
  const suggestions = useMemo(
    () => pack ? buildAcademyLearningSuggestions(pack, locale) : [],
    [locale, pack],
  );

  const backToAcademy = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy');
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.missions.title', locale)} wrapText onBack={backToAcademy} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  const contentPack = state.content.pack;
  const contentKey = getAcademyProgressContentKey(contentPack.id, contentPack.version);
  const progress = getAcademyProgressSnapshot(byContentVersion, contentKey);

  const openMission = (mission: (typeof missions)[number]) => {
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

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-missions-screen">
      <AesScreenHeader
        title={t('academy.missions.title', locale)}
        wrapText
        onBack={backToAcademy}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[styles.notice, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}
          accessibilityRole="summary"
          testID="academy-missions-session-notice"
        >
          <AppText style={[styles.noticeText, { color: palette.banners.info.text }, getAcademyTextLayout(direction)]}>
            {t('academy.missions.sessionNotice', locale)}
          </AppText>
        </View>
        {missions.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID="academy-missions-empty"
          >
            <AppText accessibilityRole="header" variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.missions.emptyTitle', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.purpose, getAcademyTextLayout(direction)]}>
              {t('academy.missions.emptyBody', locale)}
            </AppText>
          </View>
        ) : missions.map((mission) => {
          const copy = getAcademyMissionCopyKeys(mission.kind);
          const title = t(copy.title, locale).replace('{resource}', mission.resourceTitle);
          const purpose = t(copy.purpose, locale);
          const status = getAcademyMissionStatus(mission, progress);
          const statusText = status === 'completed'
            ? t('academy.missions.completed', locale)
            : status === 'in_progress'
              ? t('academy.missions.inProgress', locale)
              : t('academy.missions.notStarted', locale);
          return (
            <View
              key={mission.id}
              style={[styles.missionCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-mission-${mission.id}`}
            >
              <View style={[styles.missionHeader, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AppText accessibilityRole="header" variant="card" style={[styles.missionTitle, getAcademyTextLayout(direction)]}>
                  {title}
                </AppText>
                <AppText
                  accessibilityRole="summary"
                  variant="metadata"
                  tone="secondary"
                  style={getAcademyTextLayout(direction)}
                  testID={`academy-mission-status-${mission.id}`}
                >
                  {statusText}
                </AppText>
              </View>
              <AppText tone="secondary" style={[styles.purpose, getAcademyTextLayout(direction)]}>
                {purpose}
              </AppText>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={`${t('academy.missions.open', locale)}: ${mission.resourceTitle}`}
                onPress={() => openMission(mission)}
                style={[styles.openButton, { borderColor: palette.primaryAction }]}
                testID={`academy-mission-open-${mission.id}`}
              >
                <AppText variant="label" style={{ color: palette.primaryAction }}>
                  {t('academy.missions.open', locale)}
                </AppText>
              </TouchableOpacity>
            </View>
          );
        })}
        {suggestions.length > 0 ? (
          <View
            style={[styles.suggestionsCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            testID="academy-learning-suggestions"
          >
            <AppText accessibilityRole="header" variant="section" style={getAcademyTextLayout(direction)}>
              {t('academy.missions.suggestionsTitle', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.purpose, getAcademyTextLayout(direction)]}>
              {t('academy.missions.suggestionsNote', locale)}
            </AppText>
            {suggestions.map((suggestion) => (
              <TouchableOpacity
                key={suggestion.id}
                accessibilityRole="button"
                accessibilityLabel={`${t('academy.missions.openSuggestion', locale)}: ${suggestion.resourceTitle}`}
                onPress={() => navigation.navigate('academyGlossary', { termId: suggestion.termId })}
                style={[styles.suggestionButton, { borderColor: palette.primaryAction }]}
                testID={`academy-suggestion-${suggestion.id}`}
              >
                <AppText variant="label" style={[styles.suggestionTitle, { color: palette.primaryAction }, getAcademyTextLayout(direction)]}>
                  {suggestion.resourceTitle}
                </AppText>
                <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                  {t('academy.missions.optionalResource', locale)}
                </AppText>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('academy.missions.progressLink', locale)}
          onPress={() => navigation.navigate('academyProgress')}
          style={[styles.progressLink, { borderColor: palette.primaryAction }]}
          testID="academy-missions-progress-link"
        >
          <AppText variant="label" style={{ color: palette.primaryAction }}>
            {t('academy.missions.progressLink', locale)}
          </AppText>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 32 },
  notice: { borderWidth: 1, borderRadius: 14, padding: 16 },
  noticeText: { lineHeight: 24 },
  emptyCard: { borderWidth: 1, borderRadius: 14, padding: 18, gap: 10 },
  suggestionsCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 10 },
  missionCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 12 },
  missionHeader: { alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  missionTitle: { flex: 1, lineHeight: 24 },
  purpose: { lineHeight: 23 },
  openButton: { minHeight: 48, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 10 },
  progressLink: { minHeight: 48, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 10 },
  suggestionButton: { minHeight: 48, borderWidth: 1, borderRadius: 12, alignItems: 'flex-start', justifyContent: 'center', padding: 12, gap: 4 },
  suggestionTitle: { lineHeight: 22 },
});
