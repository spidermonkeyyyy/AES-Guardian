import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Linking, StyleSheet } from 'react-native';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import { setLocale, t } from '../../../localization';
import type { RootStackParamList } from '../../../navigation/routes';
import * as AcademyLoader from '../loader';
import { AcademyContentLoadError, loadPublishedAcademyContent } from '../loader';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import { filterActiveAcademyContent, validateAcademyContent } from '../validation';
import { AcademyLandingScreen } from '../../aes-guardian/screens/AcademyLandingScreen';
import { AcademyLessonReaderScreen } from '../screens/AcademyLessonReaderScreen';
import {
  AcademyReferencesScreen,
  buildPublishedSourceEvidenceEntries,
} from '../screens/AcademyReferencesScreen';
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
    reviewerReference: `AE3-REF-${category.toUpperCase()}`,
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

function renderReferencesApp(
  initialRoute: 'academy' | 'academyReferences' = 'academyReferences',
  dark = false,
) {
  return render(
    <ThemeProvider>
      <ForcedThemeHarness dark={dark}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
            <Stack.Screen name="academy" component={AcademyLandingScreen} />
            <Stack.Screen name="academyReferences" component={AcademyReferencesScreen} />
            <Stack.Screen name="academyLesson" component={AcademyLessonReaderScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ForcedThemeHarness>
    </ThemeProvider>,
  );
}

describe('SANAD AE3 Workstream B — Evidence & Knowledge Centre + TN-PCI-2022 registry', () => {
  beforeEach(() => {
    setLocale('fr');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('registers TN-PCI-2022 in reserve with primary-source caveats without publishing clinical guidance', () => {
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    const pciSource = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find(
      (item) => item.id === 'source-manuel-pci-tunisie-2022',
    );
    expect(pciSource).toMatchObject({
      id: 'source-manuel-pci-tunisie-2022',
      url: 'https://santetunisie.rns.tn/images/manuel-dv28-03-2022.pdf',
      provenanceClass: 'tunisian_official_guidance',
      jurisdiction: 'Tunisia',
      retrievalStatus: 'verified_metadata_online',
      registryUsageStatus: 'unlinked_reserve',
      verificationStatus: 'verified_primary_artifact',
      publicationDateStatus: 'verified',
      retrievedAt: '2026-12-01',
    });
    expect(pciSource?.limitations).toContain('erratum on p. 136 swaps HBV (30%) and HCV (3%)');
    expect(pciSource?.limitations).toContain('obsolete single-agent zidovudine (AZT)');
    expect(pciSource?.limitations).toContain('www.santetunisie.rns.tn fails DNS');

    // Under P6-OQ-021, while all parent modules remain draft, live active filter exposes 0 sources/lessons
    const active = filterActiveAcademyContent(BUNDLED_ACADEMY_CONTENT);
    expect(active.sourceReferences).toEqual([]);
    expect(active.lessons).toEqual([]);
  });

  it('exposes only published learner references in live Knowledge Centre with provenance, discrepancy note, and lesson navigation', async () => {
    const publishedParentId = 'module-supplementary-published';
    const publishedParentPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      supportedLocales: ['fr', 'en', 'ar'],
      modules: [
        ...BUNDLED_ACADEMY_CONTENT.modules,
        withPublishedReview({
          id: publishedParentId,
          title: localized('Méthode', 'Method', 'منهجية'),
          description: localized('Description', 'Description', 'وصف'),
          learningObjectives: [],
          objectiveIds: ['objective-active-retrieval'],
          lessonIds: [],
          plannedLessonIds: [],
          status: 'published',
          review: {
            version: '1.0.0',
            publicationEvidence: makeEvidence('1.0.0', [
              'technical',
              'editorial',
              'bilingual_linguistic',
              'nursing_educational',
            ]),
          },
        }),
      ],
      lessons: BUNDLED_ACADEMY_CONTENT.lessons.map((item) =>
        item.id === 'lesson-active-retrieval'
          ? {
            ...item,
            moduleId: publishedParentId,
            status: 'published',
            sections: item.sections.map((section) => ({ ...section, status: 'published' as const })),
          }
          : item),
      activities: BUNDLED_ACADEMY_CONTENT.activities.map((item) =>
        item.id === 'activity-active-retrieval'
          ? { ...item, status: 'published' as const }
          : item),
      objectives: (BUNDLED_ACADEMY_CONTENT.objectives ?? []).map((item) =>
        item.id === 'objective-active-retrieval'
          ? { ...item, moduleId: publishedParentId, status: 'published' as const }
          : item),
    };
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(publishedParentPack, { locale: 'fr' }),
    );
    try {
      const screen = renderReferencesApp('academy');

      const refButton = await screen.findByTestId('academy-open-references');
      fireEvent.press(refButton);

      expect(await screen.findByTestId('academy-references-screen')).toBeTruthy();
      expect(screen.getByTestId('academy-references-boundary-notice')).toBeTruthy();
      expect(screen.getByTestId('academy-reference-source-roediger-butler-2011')).toBeTruthy();
      expect(screen.getByTestId('academy-reference-provenance-source-roediger-butler-2011')).toBeTruthy();
      expect(screen.getByTestId('academy-reference-jurisdiction-source-roediger-butler-2011')).toBeTruthy();
      expect(screen.getByTestId('academy-reference-retrieval-source-roediger-butler-2011')).toBeTruthy();
      expect(screen.getByTestId('academy-reference-discrepancy-source-roediger-butler-2011')).toBeTruthy();
      expect(
        screen.getByTestId('academy-reference-lesson-source-roediger-butler-2011-lesson-active-retrieval'),
      ).toBeTruthy();

      // Unapproved clinical and reserve sources remain hidden from published learners
      expect(screen.queryByTestId('academy-reference-source-guide-national-aes-2025')).toBeNull();
      expect(screen.queryByTestId('academy-reference-source-manuel-pci-tunisie-2022')).toBeNull();
      expect(screen.queryByTestId('academy-reference-source-baraketi-2026')).toBeNull();

      // Navigate from source card to the linked published lesson
      fireEvent.press(screen.getByTestId('academy-reference-lesson-source-roediger-butler-2011-lesson-active-retrieval'));
      expect(await screen.findByTestId('academy-lesson-reader')).toBeTruthy();
      screen.unmount();
    } finally {
      loaderSpy.mockRestore();
    }
  });

  it('renders unresolved conflicts, undated primary records, filtering, external links, RTL Arabic, and dark theme cleanly', async () => {
    const syntheticPack: AcademyContentPack = {
      id: 'ae3-refs-synthetic',
      version: '1.0',
      supportedLocales: ['fr', 'en', 'ar'],
      status: 'published',
      review: { version: '1.0', publicationEvidence: makeEvidence('1.0', ['technical']) },
      modules: [
        withPublishedReview({
          id: 'mod-refs',
          title: localized('Unité', 'Unit', 'وحدة'),
          description: localized('Desc', 'Desc', 'وصف'),
          learningObjectives: [],
          objectiveIds: ['obj-refs'],
          lessonIds: ['lesson-refs'],
          plannedLessonIds: [],
          status: 'published',
        }),
      ],
      objectives: [
        withPublishedReview({
          id: 'obj-refs',
          moduleId: 'mod-refs',
          lessonId: 'lesson-refs',
          statement: localized('Objectif', 'Objective', 'هدف'),
          cognitiveLevel: 'understand' as const,
          prerequisiteObjectiveIds: [],
          assessmentActivityIds: [],
          status: 'published',
        }),
      ],
      lessons: [
        withPublishedReview({
          id: 'lesson-refs',
          moduleId: 'mod-refs',
          title: localized('Leçon sources', 'Source lesson', 'درس المصادر'),
          learningObjectives: [],
          sections: [{
            id: 'sec-ref-card',
            type: 'reference_card',
            sourceReferenceIds: ['source-conflict-test', 'source-undated-test'],
            body: localized('Notes sources.', 'Source notes.', 'ملاحظات المصادر.'),
            status: 'published',
            contentCategory: 'educational',
            review: {
              version: '1.0',
              publicationEvidence: makeEvidence('1.0', ['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
            },
          }],
          activityIds: [],
          status: 'published',
          curriculumScope: 'core',
        }),
      ],
      activities: [],
      sourceReferences: [
        {
          id: 'source-conflict-test',
          title: 'Conflicting DOI synthetic study',
          authorityOrAuthor: 'Research Group',
          evidenceClassification: 'primary_study',
          provenanceClass: 'peer_reviewed_research',
          jurisdiction: 'Tunisia research',
          retrievalStatus: 'reported_url_only',
          url: 'https://pubmed.ncbi.nlm.nih.gov/42962767/',
          pmid: '42962767',
          limitations: 'Metadata conflict remains unresolved.',
          bibliographicDiscrepancy: {
            field: 'doi',
            status: 'unresolved_conflict',
            recordedValues: ['10.1016/j.ajic.2025.09.020', '10.1016/j.ajic.2026.10.021'],
            summary: 'Two conflicting DOI strings remain recorded.',
            requiredEvidence: 'Primary publisher confirmation.',
          },
        },
        {
          id: 'source-undated-test',
          title: 'Undated primary guideline poster',
          authorityOrAuthor: 'Public Health Agency',
          evidenceClassification: 'guideline',
          provenanceClass: 'international_official_guidance',
          jurisdiction: 'International; not Tunisian institutional policy',
          publicationDateStatus: 'undated_primary_artifact',
          retrievalStatus: 'archived_local_artifact',
          localArtifact: 'docs/evidence/synthetic-poster.pdf',
          retrievedAt: '2026-12-07',
          limitations: 'Does not define local institutional procedure.',
        },
      ],
      glossaryTerms: [],
      claimSourceMappings: [{
        claimId: 'claim-conflict-test',
        lessonId: 'lesson-refs',
        objectiveId: 'obj-refs',
        claim: 'Synthetic claim for locator traceability test.',
        sourceIds: ['source-conflict-test'],
        locator: 'Synthetic abstract PMID 42962767',
        sourceLocators: [{
          sourceId: 'source-conflict-test',
          exactLocator: 'Abstract PMID 42962767',
          supportStatus: 'secondary_record',
        }],
        status: 'secondary_record',
      }],
    };

    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(syntheticPack, { locale: 'ar' }),
    );
    const openUrl = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    setLocale('ar');

    const entries = buildPublishedSourceEvidenceEntries(syntheticPack, 'ar');
    expect(entries).toHaveLength(2);

    const screen = renderReferencesApp('academyReferences', true);
    expect(await screen.findByTestId('academy-reference-discrepancy-source-conflict-test')).toBeTruthy();
    expect(screen.getByTestId('academy-reference-locators-source-conflict-test')).toBeTruthy();
    expect(screen.getByText(/Abstract PMID 42962767/)).toBeTruthy();
    expect(screen.getByText(/10\.1016\/j\.ajic\.2025\.09\.020/)).toBeTruthy();
    expect(screen.getByText(/10\.1016\/j\.ajic\.2026\.10\.021/)).toBeTruthy();
    expect(screen.getByTestId('academy-reference-undated-source-undated-test')).toBeTruthy();

    const conflictProvenance = screen.getByTestId('academy-reference-provenance-source-conflict-test');
    expect(StyleSheet.flatten(conflictProvenance.props.style).writingDirection).toBe('rtl');
    expect(StyleSheet.flatten(conflictProvenance.props.style).textAlign).toBe('right');

    // Filter by guideline excludes primary_study, filter All restores both
    fireEvent.press(screen.getByTestId('academy-references-filter-guideline'));
    expect(screen.queryByTestId('academy-reference-source-conflict-test')).toBeNull();
    expect(screen.getByTestId('academy-reference-source-undated-test')).toBeTruthy();

    fireEvent.press(screen.getByTestId('academy-references-filter-all'));
    expect(screen.getByTestId('academy-reference-source-conflict-test')).toBeTruthy();

    // Explicit opt-in external link works and stays guarded
    fireEvent.press(screen.getByTestId('academy-reference-open-source-conflict-test'));
    await waitFor(() => expect(openUrl).toHaveBeenCalledWith('https://pubmed.ncbi.nlm.nih.gov/42962767/'));
    screen.unmount();
  });

  it('handles empty published sources and loader errors with recoverable retry', async () => {
    setLocale('en');
    let fail = true;
    const emptyLoaded = loadPublishedAcademyContent(PREVIEW_ACADEMY_CONTENT, { locale: 'en' });
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation(() => {
      if (fail) throw new AcademyContentLoadError(['Synthetic load error']);
      return emptyLoaded;
    });

    const screen = renderReferencesApp('academyReferences');
    expect(await screen.findByTestId('academy-references-load-state-error')).toBeTruthy();
    fail = false;
    fireEvent.press(screen.getByTestId('academy-references-load-state-retry'));

    expect(await screen.findByTestId('academy-references-empty')).toBeTruthy();
    expect(screen.getByText(t('academy.references.emptyTitle', 'en'))).toBeTruthy();
    screen.unmount();
  });
});
