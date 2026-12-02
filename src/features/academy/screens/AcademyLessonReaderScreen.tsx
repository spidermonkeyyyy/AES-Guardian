import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { AesScreenHeader } from '../../aes-guardian/components';
import {
  getLayoutRowDirection,
  t,
  TranslationKey,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type { RootStackParamList } from '../../../navigation/routes';
import type {
  AcademyContentPack,
  AcademyContentSection,
  AcademyLocale,
  LocalizedText,
  SourceEvidenceClassification,
  SourceReference,
} from '../types';
import { AcademyActivityRenderer } from '../activities/AcademyActivityRenderer';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import {
  getAcademyTextLayout,
  localizedAcademyText,
  usePublishedAcademy,
} from '../usePublishedAcademy';
import {
  getAcademyProgressContentKey,
  useAcademyProgressStore,
} from '../learner-progress';

type Navigation = NativeStackNavigationProp<RootStackParamList>;
type LessonRoute = RouteProp<RootStackParamList, 'academyLesson'>;

export const AcademyLessonReaderScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();
  const { params } = useRoute<LessonRoute>();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const { state, retry } = usePublishedAcademy();
  const markLessonOpened = useAcademyProgressStore((value) => value.markLessonOpened);
  const markActivityCompleted = useAcademyProgressStore((value) => value.markActivityCompleted);
  const markActivityAttempted = useAcademyProgressStore((value) => value.markActivityAttempted);
  const markScenarioCompleted = useAcademyProgressStore((value) => value.markScenarioCompleted);
  const packForProgress = state.status === 'ready' ? state.content.pack : undefined;
  const progressContentKey = packForProgress
    ? getAcademyProgressContentKey(packForProgress.id, packForProgress.version)
    : undefined;

  useEffect(() => {
    if (!packForProgress || !progressContentKey) return;
    const module = packForProgress.modules.find((item) =>
      item.id === params.moduleId && item.status === 'published');
    const lesson = packForProgress.lessons.find((item) =>
      item.id === params.lessonId &&
      item.moduleId === params.moduleId &&
      item.status === 'published');
    if (module && lesson && module.lessonIds.includes(lesson.id)) {
      markLessonOpened(progressContentKey, lesson.id);
    }
  }, [markLessonOpened, packForProgress, params.lessonId, params.moduleId, progressContentKey]);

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
  const lesson = state.content.pack.lessons.find((item) =>
    item.id === params.lessonId &&
    item.moduleId === params.moduleId &&
    item.status === 'published');
  if (!module || !lesson || !module.lessonIds.includes(lesson.id)) {
    return (
      <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]}>
        <AesScreenHeader title={t('academy.title', locale)} wrapText onBack={backToCatalogue} />
        <View style={styles.notFound} accessibilityRole="alert">
          <AppText style={[styles.notFoundText, getAcademyTextLayout(direction)]}>
            {t('academy.lesson.notFound', locale)}
          </AppText>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={t('academy.backToCatalogue', locale)}
            onPress={backToCatalogue}
            style={styles.backButton}
            testID="academy-lesson-not-found-back"
          >
            <AppText style={[{ color: palette.primaryAction }, getAcademyTextLayout(direction)]}>
              {t('academy.backToCatalogue', locale)}
            </AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const title = localizedAcademyText(lesson.title, locale);
  const moduleTitle = localizedAcademyText(module.title, locale);
  const recordStandardSubmission = (activityId: string) => {
    if (!progressContentKey) return;
    markActivityCompleted(progressContentKey, activityId);
  };
  const recordScenarioAttempt = (activityId: string) => {
    if (!progressContentKey) return;
    markActivityAttempted(progressContentKey, activityId);
  };
  const recordScenarioCompletion = (activityId: string) => {
    if (!progressContentKey) return;
    markScenarioCompleted(progressContentKey, activityId);
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.canvas }]} testID="academy-lesson-reader">
      <AesScreenHeader
        title={title ?? t('academy.section.contentUnavailable', locale)}
        overline={moduleTitle}
        wrapText
        onBack={backToCatalogue}
        testID="academy-lesson-header"
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        accessibilityLabel={title ?? t('academy.title', locale)}
        testID="academy-lesson-scroll"
      >
        <View style={[styles.disclaimer, { backgroundColor: palette.banners.info.bg, borderColor: palette.banners.info.border }]}>
          <AppIcon name="info" size={20} color={palette.banners.info.text} decorative />
          <AppText style={[styles.disclaimerText, { color: palette.banners.info.text }, getAcademyTextLayout(direction)]}>
            {t('academy.reader.disclaimer', locale)}
          </AppText>
        </View>

        {lesson.sections.map((section) => (
          <AcademySection
            key={section.id}
            section={section}
            locale={locale}
            direction={direction}
            pack={state.content.pack}
            onOpenGlossary={(termId) => navigation.navigate('academyGlossary', { termId })}
          />
        ))}

        {lesson.activityIds.map((activityId, index) => {
          const activity = state.content.pack.activities.find((item) =>
            item.id === activityId && item.status === 'published');
          return activity ? (
            <AcademyActivityRenderer
              key={`${activityId}-${index}`}
              activity={activity}
              onSubmitted={() => recordStandardSubmission(activity.id)}
              onAttempt={() => recordScenarioAttempt(activity.id)}
              onCompleted={() => recordScenarioCompletion(activity.id)}
            />
          ) : (
            <View
              key={`unavailable-activity-${index}`}
              style={[styles.unavailable, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
              accessibilityRole="summary"
              testID={`academy-activity-unavailable-${index}`}
            >
              <AppIcon name="info" size={20} color={palette.primaryAction} decorative />
              <AppText style={[styles.unavailableText, getAcademyTextLayout(direction)]}>
                {t('academy.activity.unavailable', locale)}
              </AppText>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

interface AcademySectionProps {
  section: AcademyContentSection;
  locale: AcademyLocale;
  direction: 'ltr' | 'rtl';
  pack: AcademyContentPack;
  onOpenGlossary: (termId: string) => void;
}

const AcademySection: React.FC<AcademySectionProps> = ({
  section,
  locale,
  direction,
  pack,
  onOpenGlossary,
}) => {
  const palette = useAesThemePalette();
  const text = (value: LocalizedText | undefined) =>
    localizedAcademyText(value, locale) ?? t('academy.section.contentUnavailable', locale);
  const title = section.title ? localizedAcademyText(section.title, locale) : undefined;
  const body = 'body' in section ? text(section.body) : undefined;
  const sourceReferences = 'sourceReferenceIds' in section
    ? section.sourceReferenceIds.flatMap((id) => {
      const source = pack.sourceReferences?.find((item) => item.id === id);
      return source ? [source] : [];
    })
    : [];
  const glossaryTerm = section.type === 'glossary_term'
    ? pack.glossaryTerms?.find((term) =>
      term.id === section.glossaryTermId && term.status === 'published')
    : undefined;
  const objective = section.type === 'learning_objective'
    ? pack.objectives?.find((item) =>
      item.id === section.objectiveId && item.status === 'published')
    : undefined;

  return (
    <View
      style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.borderSubdued }]}
      testID={`academy-section-${section.id}`}
    >
      {title ? (
        <AppText variant="section" style={getAcademyTextLayout(direction)}>
          {title}
        </AppText>
      ) : null}

      {body !== undefined ? (
        <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
          {body}
        </AppText>
      ) : null}
      {section.type === 'structured_list' && section.items ? section.items.map((item, index) => (
        <View key={`${section.id}-item-${index}`} style={[styles.stepRow, { flexDirection: getLayoutRowDirection(direction) }]}>
          <AppText variant="label" style={[styles.stepNumber, { color: palette.primaryAction }]}>
            •
          </AppText>
          <AppText style={[styles.body, styles.stepText, getAcademyTextLayout(direction)]}>
            {text(item)}
          </AppText>
        </View>
      )) : null}

      {section.type === 'learning_objective' ? (
        <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
          {objective ? text(objective.statement) : t('academy.section.objectiveUnavailable', locale)}
        </AppText>
      ) : null}

      {section.type === 'image' ? (
        <View
          style={[styles.imagePlaceholder, { backgroundColor: palette.surfaceSubdued }]}
          accessible
          accessibilityRole="image"
          accessibilityLabel={`${text(section.altText)}. ${t('academy.section.imageUnavailable', locale)}`}
          testID={`academy-image-unavailable-${section.id}`}
        >
          <AppIcon name="info" size={24} color={palette.textSecondary} decorative />
          <AppText tone="secondary" style={[styles.body, { textAlign: 'center' }]}>
            {t('academy.section.imageUnavailable', locale)}
          </AppText>
          {section.caption ? (
            <AppText variant="metadata" tone="secondary" style={{ textAlign: 'center' }}>
              {text(section.caption)}
            </AppText>
          ) : null}
        </View>
      ) : null}

      {section.type === 'comparison' ? section.items.map((item) => (
        <View key={item.id} style={[styles.comparisonItem, { borderColor: palette.borderSubdued }]}>
          <AppText variant="card" style={getAcademyTextLayout(direction)}>
            {text(item.label)}
          </AppText>
          <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
            {text(item.body)}
          </AppText>
        </View>
      )) : null}

      {section.type === 'action_sequence' ? section.steps.map((step, index) => (
        <View
          key={step.id}
          style={[styles.stepRow, { flexDirection: getLayoutRowDirection(direction) }]}
        >
          <AppText variant="label" style={[styles.stepNumber, { color: palette.primaryAction }]}>
            {index + 1}.
          </AppText>
          <AppText style={[styles.body, styles.stepText, getAcademyTextLayout(direction)]}>
            {text(step.text)}
          </AppText>
        </View>
      )) : null}

      {section.type === 'reference_card' ? (
        <View style={styles.referenceList}>
          <AppText tone="secondary" style={getAcademyTextLayout(direction)}>
            {t('academy.reference.listed', locale)}
          </AppText>
          {sourceReferences.map((source) => (
            <AcademySourceCard
              key={source.id}
              source={source}
              locale={locale}
              direction={direction}
            />
          ))}
        </View>
      ) : null}

      {section.type === 'glossary_term' ? (
        glossaryTerm ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={`${text(glossaryTerm.term)}. ${t('academy.glossary.openTerm', locale)}`}
            onPress={() => onOpenGlossary(glossaryTerm.id)}
            style={[styles.glossaryItem, { backgroundColor: palette.surfaceSubdued }]}
            testID={`academy-glossary-${glossaryTerm.id}`}
          >
            <AppText variant="card" style={getAcademyTextLayout(direction)}>
              {text(glossaryTerm.term)}
            </AppText>
            <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
              {text(glossaryTerm.definition)}
            </AppText>
          </TouchableOpacity>
        ) : (
          <AppText style={[styles.body, getAcademyTextLayout(direction)]}>
            {t('academy.section.contentUnavailable', locale)}
          </AppText>
        )
      ) : null}

      {section.type === 'reflection_prompt' ? (
        <AppText style={[styles.reflection, { borderColor: palette.primaryAction }, getAcademyTextLayout(direction)]}>
          {text(section.prompt)}
        </AppText>
      ) : null}
    </View>
  );
};

interface AcademySourceCardProps {
  source: SourceReference;
  locale: AcademyLocale;
  direction: 'ltr' | 'rtl';
}

function sourceTypeKey(type: SourceEvidenceClassification): TranslationKey {
  switch (type) {
    case 'guideline': return 'academy.reference.type.guideline';
    case 'systematic_review': return 'academy.reference.type.systematicReview';
    case 'primary_study': return 'academy.reference.type.primaryStudy';
    case 'policy': return 'academy.reference.type.policy';
    case 'technical': return 'academy.reference.type.technical';
    case 'other': return 'academy.reference.type.other';
  }
}

const AcademySourceCard: React.FC<AcademySourceCardProps> = ({ source, locale, direction }) => {
  const palette = useAesThemePalette();
  const [externalOpenFailed, setExternalOpenFailed] = useState(false);
  const validHttpsUrl = Boolean(source.url && /^https:\/\/[^\s]+$/i.test(source.url));
  const openExternal = async () => {
    if (!source.url || !validHttpsUrl) return;
    try {
      await Linking.openURL(source.url);
      setExternalOpenFailed(false);
    } catch {
      setExternalOpenFailed(true);
    }
  };
  return (
    <View
      style={[styles.referenceItem, { borderColor: palette.borderSubdued }]}
      testID={`academy-reference-${source.id}`}
    >
      <AppText accessibilityRole="header" variant="card" style={getAcademyTextLayout(direction)}>
        {source.title}
      </AppText>
      <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
        {t(sourceTypeKey(source.evidenceClassification), locale)}
      </AppText>
      {source.authorityOrAuthor ? (
        <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
          {source.authorityOrAuthor}
        </AppText>
      ) : null}
      {source.publicationDate ? (
        <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
          {source.publicationDate}
        </AppText>
      ) : null}
      {source.sectionOrPage ? (
        <AppText variant="metadata" tone="secondary" style={getAcademyTextLayout(direction)}>
          {source.sectionOrPage}
        </AppText>
      ) : null}
      {source.relevantContext ? (
        <AppText style={getAcademyTextLayout(direction)}>
          {t('academy.reference.context', locale)}: {source.relevantContext}
        </AppText>
      ) : null}
      {source.limitations ? (
        <AppText style={getAcademyTextLayout(direction)}>
          {t('academy.reference.limitations', locale)}: {source.limitations}
        </AppText>
      ) : null}
      {source.localArtifact ? (
        <AppText tone="secondary" style={getAcademyTextLayout(direction)}>
          {t('academy.reference.localArtifact', locale)}: {source.localArtifact}
        </AppText>
      ) : null}
      {validHttpsUrl ? (
        <>
          <AppText tone="secondary" style={getAcademyTextLayout(direction)}>
            {t('academy.reference.externalOffline', locale)}
          </AppText>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={t('academy.reference.external', locale)}
            onPress={() => void openExternal()}
            style={styles.externalButton}
            testID={`academy-reference-open-${source.id}`}
          >
            <AppText style={{ color: palette.primaryAction }}>
              {t('academy.reference.external', locale)}
            </AppText>
          </TouchableOpacity>
        </>
      ) : null}
      {externalOpenFailed ? (
        <AppText accessibilityRole="alert" style={getAcademyTextLayout(direction)}>
          {t('academy.reference.externalError', locale)}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flex: 1 },
  content: { padding: 20, gap: 16, paddingBottom: 36 },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
  },
  disclaimerText: { flex: 1, lineHeight: 24 },
  sectionCard: { borderWidth: 1, borderRadius: 16, padding: 18, gap: 14 },
  body: { fontSize: 16, lineHeight: 27 },
  imagePlaceholder: { alignItems: 'center', justifyContent: 'center', gap: 12, minHeight: 112, padding: 18, borderRadius: 12 },
  comparisonItem: { borderWidth: 1, borderRadius: 12, padding: 14, gap: 8 },
  stepRow: { alignItems: 'flex-start', gap: 10 },
  stepNumber: { minWidth: 28 },
  stepText: { flex: 1 },
  referenceItem: { borderWidth: 1, borderRadius: 12, padding: 14, gap: 6 },
  referenceList: { gap: 10 },
  externalButton: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start', paddingHorizontal: 8 },
  glossaryItem: { borderRadius: 12, padding: 14, gap: 8 },
  reflection: { borderStartWidth: 3, paddingStart: 14, fontSize: 17, lineHeight: 28 },
  unavailable: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, borderWidth: 1, borderRadius: 14, padding: 16 },
  unavailableText: { flex: 1, lineHeight: 24 },
  notFound: { flex: 1, justifyContent: 'center', padding: 24, gap: 24 },
  notFoundText: { lineHeight: 24 },
  backButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', padding: 12 },
});
