import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { fireEvent, render } from '@testing-library/react-native';
import { StyleSheet, Text } from 'react-native';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import { setLocale, t } from '../../../localization';
import type { RootStackParamList } from '../../../navigation/routes';
import * as AcademyLoader from '../loader';
import { loadPublishedAcademyContent } from '../loader';
import { buildAcademySearchIndex, searchAcademyIndex } from '../search-index';
import { AcademySearchScreen } from '../screens/AcademySearchScreen';
import type { AcademyActivity } from '../activities';
import type {
  AcademyContentPack,
  ContentLifecycle,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const localized = (fr: string, en: string, ar: string) => ({ fr, en, ar });

const makeEvidence = (
  version: string,
  categories: ReviewEvidenceCategory[],
): PublicationReviewEvidence[] =>
  categories.map((category) => ({
    category,
    reviewerReference: `AE3-SEARCH-${category.toUpperCase()}`,
    reviewedAt: '2026-12-11',
    contentVersion: version,
    status: 'approved',
  }));

const withPublishedReview = <T extends { status: ContentLifecycle }>(item: T) => ({
  ...item,
  contentCategory: 'educational' as const,
  review: {
    version: '1.0',
    publicationEvidence: makeEvidence('1.0', [
      'technical',
      'editorial',
      'bilingual_linguistic',
      'nursing_educational',
    ]),
  },
});

const ForcedThemeHarness: React.FC<{ dark: boolean; children: React.ReactNode }> = ({
  dark,
  children,
}) => {
  const { setThemeMode } = useTheme();
  useEffect(() => {
    setThemeMode(dark ? 'dark' : 'light');
  }, [dark, setThemeMode]);
  return <>{children}</>;
};

function createFilterPack(): AcademyContentPack {
  const activity: AcademyActivity = withPublishedReview({
    id: 'search-act-1',
    type: 'mcq',
    prompt: localized('Question prévention commune', 'Common prevention question', 'سؤال وقاية مشترك'),
    feedback: localized('Retour', 'Feedback', 'ملاحظات'),
    options: [
      { id: 'a', text: localized('Option A', 'Option A', 'خيار أ') },
      { id: 'b', text: localized('Option B', 'Option B', 'خيار ب') },
    ],
    correctOptionId: 'a',
    status: 'published',
  });
  return {
    id: 'ae3-search-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    status: 'published',
    review: { version: '1.0', publicationEvidence: makeEvidence('1.0', ['technical']) },
    modules: [
      withPublishedReview({
        id: 'search-mod-1',
        title: localized('Module prévention commune', 'Common prevention module', 'وحدة وقاية مشتركة'),
        description: localized('Description module', 'Module description', 'وصف الوحدة'),
        learningObjectives: [],
        lessonIds: ['search-lesson-1'],
        plannedLessonIds: [],
        status: 'published',
      }),
    ],
    lessons: [
      withPublishedReview({
        id: 'search-lesson-1',
        moduleId: 'search-mod-1',
        title: localized('Leçon prévention commune', 'Common prevention lesson', 'درس وقاية مشترك'),
        learningObjectives: [],
        sections: [{
          id: 'search-sec-ref',
          type: 'reference_card',
          sourceReferenceIds: ['search-source-1'],
          body: localized('Note prévention commune', 'Common prevention note', 'ملاحظة وقاية مشتركة'),
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: '1.0',
            publicationEvidence: makeEvidence('1.0', ['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
          },
        }],
        activityIds: ['search-act-1'],
        status: 'published',
        curriculumScope: 'core',
      }),
    ],
    activities: [activity],
    sourceReferences: [{
      id: 'search-source-1',
      title: 'Common prevention source reference',
      authorityOrAuthor: 'WHO / OMS',
      evidenceClassification: 'guideline',
      relevantContext: 'Common prevention context',
    }],
    glossaryTerms: [
      withPublishedReview({
        id: 'search-term-1',
        term: localized('Terme prévention commune', 'Common prevention term', 'مصطلح وقاية مشترك'),
        definition: localized('Définition éducative', 'Educational definition', 'تعريف تعليمي'),
        status: 'published',
      }),
    ],
  };
}

function renderSearchScreen(dark = false) {
  return render(
    <ThemeProvider>
      <ForcedThemeHarness dark={dark}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="academySearch" component={AcademySearchScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ForcedThemeHarness>
    </ThemeProvider>,
  );
}

describe('SANAD AE3 Workstream D — Academy Search Category Filters', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('composes category filtering with normalized text queries in pure search helper', () => {
    const index = buildAcademySearchIndex(createFilterPack(), 'fr');
    expect(searchAcademyIndex(index, 'prevention commune').length).toBeGreaterThanOrEqual(3);
    expect(
      searchAcademyIndex(index, 'prevention commune', { categories: ['glossary'] })
        .map((item) => item.stableId),
    ).toEqual(['glossary:search-term-1']);
    expect(
      searchAcademyIndex(index, '', { categories: ['reference'] })
        .map((item) => item.stableId),
    ).toEqual(['reference:search-source-1']);
    expect(searchAcademyIndex(index, '')).toEqual([]);
  });

  it('filters published categories interactively, composes with queries, handles empty categories, RTL Arabic, and font scaling', async () => {
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(createFilterPack(), { locale: 'fr' }),
    );
    setLocale('fr');
    const screen = renderSearchScreen(false);

    expect(await screen.findByTestId('academy-search-filter')).toBeTruthy();
    expect(await screen.findByTestId('academy-search-prompt')).toBeTruthy();

    // Selecting 'glossary' with empty query browses only published glossary items
    fireEvent.press(screen.getByTestId('academy-search-filter-glossary'));
    expect(screen.getByTestId('academy-search-result-glossary:search-term-1')).toBeTruthy();
    expect(screen.queryByTestId('academy-search-result-lesson:search-lesson-1')).toBeNull();

    // Typing query composes with active category filter
    fireEvent.changeText(screen.getByTestId('academy-search-input'), 'prévention');
    expect(screen.getByTestId('academy-search-result-glossary:search-term-1')).toBeTruthy();
    expect(screen.queryByTestId('academy-search-result-module:search-mod-1')).toBeNull();

    // Non-matching query under active category renders honest empty category-query message
    fireEvent.changeText(screen.getByTestId('academy-search-input'), 'inexistant');
    expect(await screen.findByTestId('academy-search-empty')).toBeTruthy();
    expect(screen.getByText(/Aucun résultat dans « Glossaire »/)).toBeTruthy();

    // Clearing back to All restores prompt cleanly
    fireEvent.press(screen.getByTestId('academy-search-filter-all'));
    fireEvent.press(screen.getByTestId('academy-search-clear'));
    expect(await screen.findByTestId('academy-search-prompt')).toBeTruthy();
    screen.unmount();

    // Live bundled pack has 0 published modules (P6-OQ-021) -> honest no-published-content state on AR dark mode
    jest.restoreAllMocks();
    setLocale('ar');
    const liveArBundledScreen = renderSearchScreen(true);
    expect(await liveArBundledScreen.findByTestId('academy-search-no-published-content')).toBeTruthy();
    liveArBundledScreen.unmount();

    // Glossary-only active pack in AR dark mode preserves RTL filter row, empty module category message, and font scaling
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent({
        ...createFilterPack(),
        modules: [],
        lessons: [],
        activities: [],
        sourceReferences: [],
      }, { locale: 'ar' }),
    );
    const liveArScreen = renderSearchScreen(true);
    const filterRow = await liveArScreen.findByTestId('academy-search-filter');
    expect(StyleSheet.flatten(filterRow.props.contentContainerStyle).flexDirection).toBe('row-reverse');
    fireEvent.press(liveArScreen.getByTestId('academy-search-filter-module'));
    expect(await liveArScreen.findByTestId('academy-search-category-empty')).toBeTruthy();
    expect(liveArScreen.getByText(t('academy.search.noCategoryPublished', 'ar').replace('{category}', t('academy.search.type.module', 'ar')))).toBeTruthy();
    for (const node of liveArScreen.UNSAFE_getAllByType(Text)) {
      expect(node.props.allowFontScaling).not.toBe(false);
    }
    liveArScreen.unmount();
  });
});
