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
import { AppIcon } from '../../../components/AppIcon';
import { AesButton, AesScreenHeader } from '../components';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import {
  getLayoutRowDirection,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAcademyAccessStore, useDemoRoleStore } from '../../../core';
import type { RootStackParamList } from '../../../navigation/routes';
import { ACADEMY_MODULE_IDS } from '../../academy/modules';
import { AcademyLoadStateView } from '../../academy/screens/AcademyLoadStateView';
import {
  getAcademyTextLayout,
  localizedAcademyText,
  usePublishedAcademy,
} from '../../academy/usePublishedAcademy';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export const AcademyLandingScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { isGuest, exitGuest } = useAcademyAccessStore();
  const clearRoleSelection = useDemoRoleStore((state) => state.clearRoleSelection);
  const { state, retry } = usePublishedAcademy();

  const modules = useMemo(() => {
    if (state.status !== 'ready') return [];
    return state.content.modules
      .filter((module) => module.status === 'published')
      .sort((left, right) => {
        const leftIndex = ACADEMY_MODULE_IDS.findIndex((id) => id === left.id);
        const rightIndex = ACADEMY_MODULE_IDS.findIndex((id) => id === right.id);
        return (leftIndex < 0 ? Number.MAX_SAFE_INTEGER : leftIndex)
          - (rightIndex < 0 ? Number.MAX_SAFE_INTEGER : rightIndex);
      });
  }, [state]);

  const handleExitGuest = () => {
    if (!isGuest) return;
    exitGuest();
    clearRoleSelection();
    navigation.replace('aesAccess');
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-landing-screen">
      <AesScreenHeader
        title={t('academy.title', locale)}
        subtitle={t('academy.description', locale)}
        wrapText
        onBack={isGuest ? handleExitGuest : () => navigation.goBack()}
        testID="academy-landing-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[
            styles.independentNotice,
            { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border },
            { flexDirection: getLayoutRowDirection(direction) },
          ]}
        >
          <AppIcon name="book-open" size={24} color={palette.banners.info.text} decorative />
          <AppText
            style={[
              styles.noticeText,
              { color: palette.banners.info.text, ...getAcademyTextLayout(direction) },
            ]}
          >
            {t('academy.independentNotice', locale)}
          </AppText>
        </View>

        {state.status === 'loading' || state.status === 'error' ? (
          <AcademyLoadStateView state={state.status} onRetry={retry} />
        ) : modules.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID="academy-empty-state"
          >
            <AppIcon name="book-open" size={32} color={palette.primaryAction} decorative />
            <AppText variant="section" style={[styles.emptyTitle, getAcademyTextLayout(direction)]}>
              {t('academy.empty.title', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.emptyBody, getAcademyTextLayout(direction)]}>
              {t('academy.empty.body', locale)}
            </AppText>
          </View>
        ) : modules.map((module) => {
          const title = localizedAcademyText(module.title, locale);
          const description = localizedAcademyText(module.description, locale);
          if (!title || !description) return null;
          return (
            <TouchableOpacity
              key={module.id}
              accessibilityRole="button"
              accessibilityLabel={`${t('academy.module.open', locale)}: ${title}; ${t('academy.module.published', locale)}`}
              accessibilityHint={description}
              accessibilityState={{ disabled: false }}
              onPress={() => navigation.navigate('academyModule', { moduleId: module.id })}
              style={[styles.moduleCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-module-${module.id}`}
            >
              <View style={[styles.moduleHeader, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AppText variant="card" style={[styles.moduleTitle, getAcademyTextLayout(direction)]}>
                  {title}
                </AppText>
                <View style={[styles.statusBadge, { backgroundColor: palette.banners.success.bg }]}>
                  <AppText variant="metadata" style={{ color: palette.banners.success.text }}>
                    {t('academy.module.published', locale)}
                  </AppText>
                </View>
              </View>
              <AppText tone="secondary" style={[styles.moduleDescription, getAcademyTextLayout(direction)]}>
                {description}
              </AppText>
              <View style={[styles.openLabel, { flexDirection: getLayoutRowDirection(direction) }]}>
                <AppText variant="label" style={{ color: palette.primaryAction }}>
                  {t('academy.module.open', locale)}
                </AppText>
                <AppIcon name="forward-chevron" size={18} color={palette.primaryAction} decorative />
              </View>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('academy.search.title', locale)}
          onPress={() => navigation.navigate('academySearch')}
          style={[styles.glossaryButton, { borderColor: palette.primaryAction }]}
          testID="academy-open-search"
        >
          <AppText style={[styles.glossaryText, { color: palette.primaryAction }]}>
            {t('academy.search.title', locale)}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('academy.glossary', locale)}
          onPress={() => navigation.navigate('academyGlossary')}
          style={[styles.glossaryButton, { borderColor: palette.primaryAction }]}
          testID="academy-open-glossary"
        >
          <AppText style={[styles.glossaryText, { color: palette.primaryAction }]}>
            {t('academy.glossary', locale)}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('academy.progress.title', locale)}
          onPress={() => navigation.navigate('academyProgress')}
          style={[styles.glossaryButton, { borderColor: palette.primaryAction }]}
          testID="academy-open-progress"
        >
          <AppText style={[styles.glossaryText, { color: palette.primaryAction }]}>
            {t('academy.progress.title', locale)}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('academy.missions.title', locale)}
          onPress={() => navigation.navigate('academyMissions')}
          style={[styles.glossaryButton, { borderColor: palette.primaryAction }]}
          testID="academy-open-missions"
        >
          <AppText style={[styles.glossaryText, { color: palette.primaryAction }]}>
            {t('academy.missions.title', locale)}
          </AppText>
        </TouchableOpacity>

        {isGuest ? (
          <AesButton
            title={t('academy.backToAccess', locale)}
            variant="outline"
            onPress={handleExitGuest}
            testID="academy-back-to-access"
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 32 },
  independentNotice: {
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  noticeText: { flex: 1, lineHeight: 22 },
  emptyCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  emptyTitle: { textAlign: 'center' },
  emptyBody: { textAlign: 'center', lineHeight: 24 },
  moduleCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 12, minHeight: 48 },
  moduleHeader: { alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' },
  moduleTitle: { flex: 1 },
  moduleDescription: { lineHeight: 24 },
  statusBadge: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6 },
  openLabel: { alignItems: 'center', justifyContent: 'space-between', minHeight: 32 },
  glossaryButton: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glossaryText: { fontWeight: '700' },
});
