import React, { useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { AesScreenHeader } from '../../aes-guardian/components';
import { t, getLayoutRowDirection, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import {
  getAcademyTextLayout,
  getPublishedModuleLessons,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';
import {
  getAcademyProgressContentKey,
  useAcademyProgressStore,
} from '../learner-progress';

type Navigation = NativeStackNavigationProp<RootStackParamList>;
type ModuleRoute = RouteProp<RootStackParamList, 'academyModule'>;

export const AcademyModuleScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const { params } = useRoute<ModuleRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy();
  const markModuleViewed = useAcademyProgressStore((value) => value.markModuleViewed);
  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const contentKey = pack ? getAcademyProgressContentKey(pack.id, pack.version) : undefined;

  useEffect(() => {
    if (!pack || !contentKey) return;
    const module = pack.modules.find((item) =>
      item.id === params.moduleId && item.status === 'published');
    if (module) markModuleViewed(contentKey, module.id);
  }, [contentKey, markModuleViewed, pack, params.moduleId]);

  const backToCatalogue = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy');
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.title', locale)} wrapText onBack={backToCatalogue} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  const module = state.content.pack.modules.find((item) =>
    item.id === params.moduleId && item.status === 'published');
  if (!module) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.title', locale)} wrapText onBack={backToCatalogue} />
        <View style={styles.notFound} accessibilityRole="alert">
          <AppText style={[styles.notFoundText, getAcademyTextLayout(direction)]}>
            {t('academy.module.notFound', locale)}
          </AppText>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={t('academy.backToCatalogue', locale)}
            onPress={backToCatalogue}
            style={[styles.backButton, { backgroundColor: palette.primaryAction }]}
            testID="academy-module-not-found-back"
          >
            <AppText variant="button" style={{ color: palette.textInverse }}>
              {t('academy.backToCatalogue', locale)}
            </AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const title = localizedAcademyText(module.title, locale);
  const description = localizedAcademyText(module.description, locale);
  const lessons = getPublishedModuleLessons(module, state.content.pack.lessons);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-module-screen">
      <AesScreenHeader
        title={title ?? t('academy.section.contentUnavailable', locale)}
        subtitle={description}
        wrapText
        onBack={backToCatalogue}
        testID="academy-module-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        {lessons.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID="academy-module-empty-lessons"
          >
            <AppIcon name="book-open" size={28} color={palette.primaryAction} decorative />
            <AppText tone="secondary" style={[styles.emptyText, getAcademyTextLayout(direction)]}>
              {t('academy.module.noLessons', locale)}
            </AppText>
          </View>
        ) : lessons.map((lesson) => {
          const lessonTitle = localizedAcademyText(lesson.title, locale);
          if (!lessonTitle) return null;
          const duration = typeof lesson.estimatedMinutes === 'number' && lesson.estimatedMinutes > 0
            ? `${lesson.estimatedMinutes} ${t('academy.minutes', locale)}`
            : undefined;
          return (
            <TouchableOpacity
              key={lesson.id}
              accessibilityRole="button"
              accessibilityLabel={`${t('academy.lesson.open', locale)}: ${lessonTitle}`}
              accessibilityHint={duration}
              onPress={() => navigation.navigate('academyLesson', {
                moduleId: module.id,
                lessonId: lesson.id,
              })}
              style={[styles.lessonCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-lesson-${lesson.id}`}
            >
              <View style={[styles.lessonRow, { flexDirection: getLayoutRowDirection(direction) }]}>
                <View style={styles.lessonText}>
                  <AppText variant="card" style={getAcademyTextLayout(direction)}>
                    {lessonTitle}
                  </AppText>
                  {duration ? (
                    <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                      {duration}
                    </AppText>
                  ) : null}
                </View>
                <AppIcon name="forward-chevron" size={20} color={palette.primaryAction} decorative />
              </View>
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
  emptyCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  emptyText: { textAlign: 'center', lineHeight: 24 },
  lessonCard: { borderWidth: 1, borderRadius: 14, padding: 16, minHeight: 56, gap: 8 },
  lessonRow: { alignItems: 'center', gap: 12 },
  lessonText: { flex: 1, gap: 6 },
  notFound: { flex: 1, justifyContent: 'center', padding: 24, gap: 24 },
  notFoundText: { lineHeight: 24 },
  backButton: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 12 },
});
