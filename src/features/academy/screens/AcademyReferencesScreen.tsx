import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesButton, AesScreenHeader } from '../../aes-guardian/components';
import { getLayoutRowDirection, t, useLayoutDirection, useLocale } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import {
  AcademySourceCard,
  sourceClassificationKey,
  type LinkedPublishedLessonSummary,
} from '../components/AcademySourceCard';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import type {
  AcademyContentPack,
  AcademyLocale,
  ClaimSourceLocator,
  SourceEvidenceClassification,
  SourceReference,
} from '../types';
import {
  getAcademyTextLayout,
  getPublishedEligibleAcademyLessons,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';

type Navigation = NativeStackNavigationProp<RootStackParamList>;
type ReferencesRoute = RouteProp<RootStackParamList, 'academyReferences'>;

export interface PublishedSourceEvidenceEntry {
  source: SourceReference;
  relatedLessons: LinkedPublishedLessonSummary[];
  claimLocators: ClaimSourceLocator[];
}

/**
 * Collects published-only source evidence entries with linked published lessons
 * and traceability locators, excluding reserve, draft, and under-review materials.
 */
export function buildPublishedSourceEvidenceEntries(
  pack: AcademyContentPack,
  locale: AcademyLocale,
): PublishedSourceEvidenceEntry[] {
  const sources = pack.sourceReferences ?? [];
  if (sources.length === 0) return [];

  const publishedLessons = getPublishedEligibleAcademyLessons(pack);
  const publishedLessonMap = new Map(publishedLessons.map((lesson) => [lesson.id, lesson]));
  const publishedActivityIds = new Set(publishedLessons.flatMap((lesson) => lesson.activityIds));
  const publishedActivitiesMap = new Map(
    pack.activities
      .filter((activity) =>
        activity.status === 'published' &&
        publishedActivityIds.has(activity.id))
      .map((activity) => [activity.id, activity]),
  );

  return sources.map((source) => {
    const relatedLessons: LinkedPublishedLessonSummary[] = [];
    const seenLessonIds = new Set<string>();

    const addLessonIfPublished = (lessonId: string) => {
      if (seenLessonIds.has(lessonId)) return;
      const lesson = publishedLessonMap.get(lessonId);
      if (!lesson) return;
      const title = localizedAcademyText(lesson.title, locale);
      if (!title) return;
      seenLessonIds.add(lesson.id);
      relatedLessons.push({ moduleId: lesson.moduleId, lessonId: lesson.id, title });
    };

    for (const lesson of publishedLessons) {
      const lessonSources = new Set<string>(lesson.review?.sourceReferences ?? []);
      for (const section of lesson.sections) {
        if (section.status !== 'published') continue;
        section.review?.sourceReferences?.forEach((id) => lessonSources.add(id));
        if (section.type === 'reference_card') {
          section.sourceReferenceIds.forEach((id) => lessonSources.add(id));
        }
      }
      for (const activityId of lesson.activityIds) {
        const activity = publishedActivitiesMap.get(activityId);
        if (!activity) continue;
        activity.review?.sourceReferences?.forEach((id) => lessonSources.add(id));
        activity.feedbackSpec?.sourceReferenceIds?.forEach((id) => lessonSources.add(id));
      }
      if (lessonSources.has(source.id)) {
        addLessonIfPublished(lesson.id);
      }
    }

    const claimLocators: ClaimSourceLocator[] = [];
    for (const mapping of pack.claimSourceMappings ?? []) {
      if (!publishedLessonMap.has(mapping.lessonId)) continue;
      if (mapping.sourceLocators && mapping.sourceLocators.length > 0) {
        for (const locator of mapping.sourceLocators) {
          if (locator.sourceId === source.id) {
            claimLocators.push(locator);
          }
        }
      } else if (mapping.sourceIds.includes(source.id)) {
        claimLocators.push({
          sourceId: source.id,
          exactLocator: mapping.locator,
          supportStatus: mapping.status,
          supportNote: mapping.limitations,
        });
      }
    }

    return {
      source,
      relatedLessons,
      claimLocators,
    };
  });
}

export const AcademyReferencesScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<ReferencesRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const previewMode = route.params?.preview === true;
  const { state, retry } = usePublishedAcademy({
    previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined,
  });
  const [selectedClassification, setSelectedClassification] = useState<
    SourceEvidenceClassification | 'all'
  >('all');

  const backToCatalogue = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('academy', previewMode ? { preview: true } : undefined);
  };

  const entries = useMemo(
    () => (state.status === 'ready'
      ? buildPublishedSourceEvidenceEntries(state.content.pack, locale as AcademyLocale)
      : []),
    [locale, state],
  );

  const availableClassifications = useMemo(() => {
    const seen = new Set<SourceEvidenceClassification>();
    for (const entry of entries) seen.add(entry.source.evidenceClassification);
    return Array.from(seen);
  }, [entries]);

  const filteredEntries = useMemo(() => {
    if (selectedClassification === 'all') return entries;
    return entries.filter(
      ({ source }) => source.evidenceClassification === selectedClassification,
    );
  }, [entries, selectedClassification]);

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader
          title={t('academy.references.title', locale)}
          wrapText
          onBack={backToCatalogue}
          testID="academy-references-header"
        />
        <AcademyLoadStateView
          state={state.status}
          onRetry={retry}
          testID="academy-references-load-state"
        />
      </SafeAreaView>
    );
  }

  const textLayout = getAcademyTextLayout(direction);
  const rowDirection = getLayoutRowDirection(direction);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-references-screen">
      <AesScreenHeader
        title={t('academy.references.title', locale)}
        subtitle={t('academy.references.subtitle', locale)}
        wrapText
        onBack={backToCatalogue}
        testID="academy-references-header"
      />
      <ScrollView contentContainerStyle={styles.content}>
        {previewMode ? (
          <View
            style={[
              styles.noticeCard,
              { backgroundColor: palette.banners.warning.bg, borderColor: palette.banners.warning.border },
            ]}
            testID="academy-references-preview-banner"
          >
            <AppText style={[styles.body, { color: palette.banners.warning.text }, textLayout]}>
              {t('academy.preview.banner', locale)}
            </AppText>
          </View>
        ) : null}

        <View
          style={[
            styles.noticeCard,
            { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border, flexDirection: rowDirection },
          ]}
          accessibilityRole="summary"
          testID="academy-references-boundary-notice"
        >
          <AppIcon name="info" size={20} color={palette.banners.info.text} decorative />
          <AppText style={[styles.boundaryText, { color: palette.banners.info.text }, textLayout]}>
            {t('academy.references.boundaryNotice', locale)}
          </AppText>
        </View>

        {availableClassifications.length > 1 ? (
          <View
            style={[styles.filterRow, { flexDirection: rowDirection }]}
            testID="academy-references-filters"
          >
            <SanadPressable
              accessibilityRole="button"
              accessibilityState={{ selected: selectedClassification === 'all' }}
              accessibilityLabel={t('academy.references.filterAll', locale)}
              onPress={() => setSelectedClassification('all')}
              pressedOpacity={0.86}
              rippleTone="surface"
              clipRipple
              style={[
                styles.filterChip,
                {
                  borderColor: selectedClassification === 'all' ? palette.primaryAction : palette.borderSubdued,
                  backgroundColor: selectedClassification === 'all' ? palette.banners.info.bg : palette.surface,
                },
              ]}
              testID="academy-references-filter-all"
            >
              <AppText variant="metadata" style={textLayout}>
                {t('academy.references.filterAll', locale)}
              </AppText>
            </SanadPressable>

            {availableClassifications.map((classification) => {
              const selected = selectedClassification === classification;
              const label = t(sourceClassificationKey(classification), locale);
              return (
                <SanadPressable
                  key={classification}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={label}
                  onPress={() => setSelectedClassification(classification)}
                  pressedOpacity={0.86}
                  rippleTone="surface"
                  clipRipple
                  style={[
                    styles.filterChip,
                    {
                      borderColor: selected ? palette.primaryAction : palette.borderSubdued,
                      backgroundColor: selected ? palette.banners.info.bg : palette.surface,
                    },
                  ]}
                  testID={`academy-references-filter-${classification}`}
                >
                  <AppText variant="metadata" style={textLayout}>
                    {label}
                  </AppText>
                </SanadPressable>
              );
            })}
          </View>
        ) : null}

        {filteredEntries.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: palette.surface, borderColor: palette.borderSubdued },
            ]}
            testID="academy-references-empty"
          >
            <AppIcon name="book-open" size={28} color={palette.primaryAction} decorative />
            <AppText accessibilityRole="header" variant="section" style={[styles.centeredText, textLayout]}>
              {t('academy.references.emptyTitle', locale)}
            </AppText>
            <AppText tone="secondary" style={[styles.body, styles.centeredText, textLayout]}>
              {t('academy.references.emptyBody', locale)}
            </AppText>
            <AesButton
              title={t('academy.backToCatalogue', locale)}
              variant="outline"
              onPress={backToCatalogue}
              testID="academy-references-empty-back"
            />
          </View>
        ) : (
          filteredEntries.map(({ source, relatedLessons, claimLocators }) => (
            <AcademySourceCard
              key={source.id}
              source={source}
              locale={locale as AcademyLocale}
              direction={direction}
              relatedLessons={relatedLessons}
              claimLocators={claimLocators}
              onOpenLesson={(moduleId, lessonId) =>
                navigation.navigate('academyLesson', {
                  moduleId,
                  lessonId,
                  preview: previewMode,
                })}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 14, paddingBottom: 32 },
  noticeCard: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    gap: 12,
    alignItems: 'flex-start',
  },
  boundaryText: { flex: 1, lineHeight: 22 },
  body: { fontSize: 16, lineHeight: 24 },
  filterRow: { flexWrap: 'wrap', gap: 8 },
  filterChip: {
    borderWidth: 1,
    borderRadius: 999,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  emptyCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  centeredText: { textAlign: 'center' },
});
