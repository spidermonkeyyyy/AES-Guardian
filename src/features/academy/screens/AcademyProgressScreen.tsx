import React from 'react';
import {
  Alert,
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
  getPublishedModuleLessons,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';
import {
  getAcademyLessonProgressStatus,
  getAcademyProgressContentKey,
  getAcademyProgressSnapshot,
  useAcademyProgressStore,
} from '../learner-progress';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export const AcademyProgressScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy();
  const byContentVersion = useAcademyProgressStore((value) => value.byContentVersion);
  const clearSession = useAcademyProgressStore((value) => value.clearSession);

  const backToAcademy = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy');
  };

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.progress.title', locale)} wrapText onBack={backToAcademy} />
        <AcademyLoadStateView state={state.status} onRetry={retry} />
      </SafeAreaView>
    );
  }

  const pack = state.content.pack;
  const contentKey = getAcademyProgressContentKey(pack.id, pack.version);
  const progress = getAcademyProgressSnapshot(byContentVersion, contentKey);
  const publishedModules = pack.modules.filter((module) => module.status === 'published');

  const confirmClear = () => Alert.alert(
    t('academy.progress.resetTitle', locale),
    t('academy.progress.resetBody', locale),
    [
      { text: t('academy.progress.cancel', locale), style: 'cancel' },
      {
        text: t('academy.progress.resetConfirm', locale),
        style: 'destructive',
        onPress: clearSession,
      },
    ],
  );

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-progress-screen">
      <AesScreenHeader
        title={t('academy.progress.title', locale)}
        wrapText
        onBack={backToAcademy}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[styles.notice, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
          accessibilityRole="summary"
          testID="academy-progress-privacy-notice"
        >
          <AppText style={[styles.noticeText, getAcademyTextLayout(direction)]}>
            {t('academy.progress.privacyNotice', locale)}
          </AppText>
        </View>
        {publishedModules.length === 0 ? (
          <View
            style={[styles.emptyCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
            accessibilityRole="summary"
            testID="academy-progress-empty"
          >
            <AppText style={[styles.noticeText, getAcademyTextLayout(direction)]}>
              {t('academy.progress.empty', locale)}
            </AppText>
          </View>
        ) : null}
        {publishedModules.map((module) => {
          const moduleTitle = localizedAcademyText(module.title, locale);
          if (!moduleTitle) return null;
          const lessons = getPublishedModuleLessons(module, pack.lessons);
          const completedLessons = lessons.filter((lesson) => {
            const activities = lesson.activityIds.filter((activityId) =>
              pack.activities.some((activity) =>
                activity.id === activityId && activity.status === 'published'));
            return getAcademyLessonProgressStatus(lesson.id, activities, progress) === 'completed';
          }).length;
          const viewed = progress.viewedModuleIds.includes(module.id);
          const coverage = t('academy.progress.moduleCoverage', locale)
            .replace('{completed}', String(completedLessons))
            .replace('{total}', String(lessons.length));
          return (
            <View
              key={module.id}
              style={[styles.moduleCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              testID={`academy-progress-module-${module.id}`}
            >
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={moduleTitle}
                onPress={() => navigation.navigate('academyModule', { moduleId: module.id })}
                style={styles.moduleHeader}
              >
                <AppText variant="card" style={[styles.moduleTitle, getAcademyTextLayout(direction)]}>
                  {moduleTitle}
                </AppText>
                <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                  {viewed
                    ? t('academy.progress.moduleViewed', locale)
                    : t('academy.progress.moduleNotViewed', locale)}
                </AppText>
                <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                  {coverage}
                </AppText>
              </TouchableOpacity>
              {lessons.map((lesson) => {
                const lessonTitle = localizedAcademyText(lesson.title, locale);
                if (!lessonTitle) return null;
                const activities = lesson.activityIds.flatMap((activityId) => {
                  const activity = pack.activities.find((item) =>
                    item.id === activityId && item.status === 'published');
                  return activity ? [activity] : [];
                });
                const lessonStatus = getAcademyLessonProgressStatus(
                  lesson.id,
                  activities.map((activity) => activity.id),
                  progress,
                );
                const lessonStatusText = lessonStatus === 'completed'
                  ? t('academy.progress.lessonCompleted', locale)
                  : lessonStatus === 'in_progress'
                    ? t('academy.progress.lessonInProgress', locale)
                    : t('academy.progress.lessonNotStarted', locale);
                return (
                  <View key={lesson.id} style={[styles.lessonBlock, { borderTopColor: palette.borderSubdued }]}>
                    <TouchableOpacity
                      accessibilityRole="button"
                      accessibilityLabel={`${lessonTitle}, ${lessonStatusText}`}
                      onPress={() => navigation.navigate('academyLesson', {
                        moduleId: module.id,
                        lessonId: lesson.id,
                      })}
                      style={[styles.lessonRow, { flexDirection: getLayoutRowDirection(direction) }]}
                    >
                      <AppText style={[styles.lessonTitle, getAcademyTextLayout(direction)]}>
                        {lessonTitle}
                      </AppText>
                      <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
                        {lessonStatusText}
                      </AppText>
                    </TouchableOpacity>
                    {activities.map((activity, index) => {
                      const completed = progress.completedActivityIds.includes(activity.id);
                      const attempted = progress.attemptedActivityIds.includes(activity.id);
                      const activityStatus = completed
                        ? t('academy.progress.activityCompleted', locale)
                        : attempted
                          ? t('academy.progress.activityAttempted', locale)
                          : t('academy.progress.activityNotStarted', locale);
                      return (
                        <AppText
                          key={activity.id}
                          variant="metadata"
                          tone="secondary"
                          style={[styles.activityStatus, getAcademyTextLayout(direction)]}
                          accessibilityLabel={`${t('academy.progress.activityLabel', locale).replace('{number}', String(index + 1))}: ${activityStatus}`}
                          testID={`academy-progress-activity-${activity.id}`}
                        >
                          {`${t('academy.progress.activityLabel', locale).replace('{number}', String(index + 1))}: ${activityStatus}`}
                        </AppText>
                      );
                    })}
                  </View>
                );
              })}
            </View>
          );
        })}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('academy.progress.reset', locale)}
          onPress={confirmClear}
          style={[styles.resetButton, { backgroundColor: palette.primaryAction }]}
          testID="academy-progress-reset"
        >
          <AppText variant="button" style={{ color: palette.textInverse }}>
            {t('academy.progress.reset', locale)}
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
  moduleCard: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 12 },
  moduleHeader: { gap: 6 },
  moduleTitle: { lineHeight: 24 },
  emptyCard: { borderWidth: 1, borderRadius: 14, padding: 18 },
  lessonBlock: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 10, gap: 8 },
  lessonRow: { minHeight: 44, alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  lessonTitle: { flex: 1, lineHeight: 22 },
  activityStatus: { paddingStart: 12 },
  resetButton: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 12 },
});
