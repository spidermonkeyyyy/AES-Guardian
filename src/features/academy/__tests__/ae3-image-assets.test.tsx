import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { render } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import { setLocale } from '../../../localization';
import type { RootStackParamList } from '../../../navigation/routes';
import * as AcademyLoader from '../loader';
import { loadPublishedAcademyContent } from '../loader';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import {
  filterActiveAcademyContent,
  validateAcademyContent,
} from '../validation';
import { resolveLocalAcademyStaticImageAsset } from '../visual-assets';
import { AcademyLessonReaderScreen } from '../screens/AcademyLessonReaderScreen';
import type {
  AcademyContentPack,
  ContentLifecycle,
  ImageContentSection,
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
    reviewerReference: `AE3-SYNTHETIC-${category.toUpperCase()}`,
    reviewedAt: '2026-12-11',
    contentVersion: version,
    status: 'approved',
  }));

const withPublishedReview = <T extends { status: ContentLifecycle }>(
  item: T,
  category: 'educational' | 'technical' | 'clinical' = 'educational',
) => ({
  ...item,
  contentCategory: category,
  review: {
    version: '1.0',
    publicationEvidence: makeEvidence('1.0', [
      'technical',
      'editorial',
      'bilingual_linguistic',
      'nursing_educational',
      ...(category === 'clinical' ? (['clinical'] as const) : []),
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

function createImagePack(imageSection: ImageContentSection): AcademyContentPack {
  return {
    id: 'ae3-image-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    status: 'published',
    review: {
      version: '1.0',
      publicationEvidence: makeEvidence('1.0', ['technical']),
    },
    modules: [
      withPublishedReview({
        id: 'ae3-mod',
        title: localized('Module visuel', 'Visual module', 'وحدة بصرية'),
        description: localized('Description', 'Description', 'وصف'),
        learningObjectives: [],
        objectiveIds: [],
        lessonIds: ['ae3-lesson'],
        plannedLessonIds: [],
        status: 'published',
      }),
    ],
    objectives: [],
    lessons: [
      withPublishedReview({
        id: 'ae3-lesson',
        moduleId: 'ae3-mod',
        title: localized('Leçon illustrée', 'Illustrated lesson', 'درس مصور'),
        learningObjectives: [],
        objectiveIds: [],
        sections: [imageSection],
        activityIds: [],
        glossaryTermIds: [],
        status: 'published',
        curriculumScope: 'core',
      }),
    ],
    activities: [],
    sourceReferences: [],
    glossaryTerms: [],
  };
}

function renderLesson(lessonId = 'ae3-lesson', moduleId = 'ae3-mod', preview = false, dark = false) {
  return render(
    <ThemeProvider>
      <ForcedThemeHarness dark={dark}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="academyLesson"
              component={AcademyLessonReaderScreen}
              initialParams={{ moduleId, lessonId, preview }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </ForcedThemeHarness>
    </ThemeProvider>,
  );
}

describe('SANAD AE3 Workstream A — Registered SVG image-section rendering', () => {
  beforeEach(() => {
    setLocale('fr');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('resolves only bundled static image assets and blocks URLs, traversal, and interactive hotspot canvases', () => {
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/active-retrieval-cycle')?.kind)
      .toBe('educational-diagram');
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/retrieval-practice-loop')?.kind)
      .toBe('retrieval-practice-loop');
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/aes-contact-chain')?.kind)
      .toBe('aes-concept-trio');
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/fluid-blood-context')?.kind)
      .toBe('fluid-blood-context');
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/aes-reporting-registers')?.kind)
      .toBe('aes-reporting-registers');
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/prevention-system-layers')?.kind)
      .toBe('prevention-system-layers');
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/m2-route-boundary')?.kind)
      .toBe('m2-route-boundary');
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/m3-consultation-handover')?.kind)
      .toBe('m3-consultation-handover');
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/m4-followup-continuity')?.kind)
      .toBe('m4-followup-continuity');
    expect(resolveLocalAcademyStaticImageAsset('bundled://hand-hygiene')?.kind)
      .toBe('hand-hygiene');
    expect(resolveLocalAcademyStaticImageAsset('https://example.test/diagram.svg')).toBeNull();
    expect(resolveLocalAcademyStaticImageAsset('file:///tmp/secret.svg')).toBeNull();
    expect(resolveLocalAcademyStaticImageAsset('../secrets/file')).toBeNull();
    expect(resolveLocalAcademyStaticImageAsset('local/synthetic-image')).toBeNull();
    expect(
      resolveLocalAcademyStaticImageAsset('bundled://academy/education/activities/image-hotspot/exposure-wash@v1'),
    ).toBeNull();
    expect(validateAcademyContent(PREVIEW_ACADEMY_CONTENT)).toEqual([]);
  });

  it('renders registered SVG illustration with accessibility label, localized caption, RTL, and dark theme', async () => {
    const validImage: ImageContentSection = withPublishedReview({
      id: 'ae3-img-valid',
      type: 'image',
      assetReference: 'bundled://educational/active-retrieval-cycle',
      altText: localized(
        'Diagramme synthétique de récupération',
        'Synthetic retrieval diagram',
        'مخطط الاستدعاء الاصطناعي',
      ),
      caption: localized(
        'Légende synthétique FR',
        'Synthetic caption EN',
        'تسمية توضيحية بالعربية',
      ),
      status: 'published',
    });
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(createImagePack(validImage), { locale: 'ar' }),
    );
    setLocale('ar');

    const screen = renderLesson('ae3-lesson', 'ae3-mod', false, true);
    const frame = await screen.findByTestId('academy-image-svg-educational-diagram-ae3-img-valid');
    expect(frame.props.accessibilityLabel).toBe('مخطط الاستدعاء الاصطناعي');
    const caption = screen.getByTestId('academy-image-caption-ae3-img-valid');
    expect(caption.props.children).toBe('تسمية توضيحية بالعربية');
    expect(StyleSheet.flatten(caption.props.style).writingDirection).toBe('rtl');
    expect(screen.queryByTestId('academy-image-unavailable-ae3-img-valid')).toBeNull();
    screen.unmount();

    // Verify preview pack also renders the new registered educational diagram cleanly
    setLocale('en');
    const previewScreen = renderLesson('preview-lesson-retrieve', 'preview-module-learning', true, false);
    expect(
      await previewScreen.findByTestId('academy-image-svg-educational-diagram-preview-section-retrieve-diagram'),
    ).toBeTruthy();
    previewScreen.unmount();
  });

  it('renders bespoke Wave 1 SVG diagrams with grayscale-safe legend badges in Arabic RTL and dark mode', async () => {
    const reportingDiagram: ImageContentSection = withPublishedReview({
      id: 'ae3-img-bespoke-registers',
      type: 'image',
      assetReference: 'bundled://educational/aes-reporting-registers',
      altText: localized(
        'Schéma des trois registres de compte rendu',
        'Diagram of the three reporting registers',
        'مخطط المجالات الثلاثة للوصف الواقعي',
      ),
      caption: localized(
        'Faits | Suppositions | Démarches',
        'Facts | Guesses | Procedures',
        'وقائع | افتراضات | إجراءات',
      ),
      status: 'published',
    });
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(createImagePack(reportingDiagram), { locale: 'ar' }),
    );
    setLocale('ar');

    const screen = renderLesson('ae3-lesson', 'ae3-mod', false, true);
    const frame = await screen.findByTestId('academy-image-svg-aes-reporting-registers-ae3-img-bespoke-registers');
    expect(frame.props.accessibilityLabel).toBe('مخطط المجالات الثلاثة للوصف الواقعي');
    expect(screen.getByTestId('academy-image-legend-ae3-img-bespoke-registers')).toBeTruthy();
    expect(screen.getByText(/العمود 1 \(خط متصل\)/)).toBeTruthy();
    screen.unmount();

    const m2RouteDiagram: ImageContentSection = withPublishedReview({
      id: 'ae3-img-m2-route',
      type: 'image',
      assetReference: 'bundled://educational/m2-route-boundary',
      altText: localized(
        'Schéma comparant voie percutanée et voie cutanéo-muqueuse',
        'Diagram comparing percutaneous and mucocutaneous exposure routes',
        'مخطط يفرّق بين التعرض الجلدي والتعرض المخاطي',
      ),
      caption: localized(
        'Percutané vs cutanéo-muqueux',
        'Percutaneous vs mucocutaneous',
        'تعرّض عبر الجلد مقابل غشاء مخاطي',
      ),
      status: 'published',
    });
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(createImagePack(m2RouteDiagram), { locale: 'ar' }),
    );
    const m2Screen = renderLesson('ae3-lesson', 'ae3-mod', false, true);
    const m2Frame = await m2Screen.findByTestId('academy-image-svg-m2-route-boundary-ae3-img-m2-route');
    expect(m2Frame.props.accessibilityLabel).toBe('مخطط يفرّق بين التعرض الجلدي والتعرض المخاطي');
    const m2Legend = m2Screen.getByTestId('academy-image-legend-ae3-img-m2-route');
    expect(m2Legend).toBeTruthy();
    expect(m2Screen.queryByText(/C-1|CR-Q02/)).toBeNull();
    m2Screen.unmount();

    for (const [assetId, expectedTestId] of [
      ['bundled://educational/m3-consultation-handover', 'academy-image-svg-m3-consultation-handover-ae3-img-m3'],
      ['bundled://educational/m4-followup-continuity', 'academy-image-svg-m4-followup-continuity-ae3-img-m4'],
    ] as const) {
      const section: ImageContentSection = withPublishedReview({
        id: assetId.includes('m3') ? 'ae3-img-m3' : 'ae3-img-m4',
        type: 'image',
        assetReference: assetId,
        altText: localized('Schéma repère', 'Boundary diagram', 'مخطط إرشادي'),
        caption: localized('Légende', 'Caption', 'تسمية'),
        status: 'published',
      });
      jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
        loadPublishedAcademyContent(createImagePack(section), { locale: 'fr' }),
      );
      const rendered = renderLesson('ae3-lesson', 'ae3-mod', false, true);
      expect(await rendered.findByTestId(expectedTestId)).toBeTruthy();
      expect(rendered.queryByText(/H-1|G-1\/CR-10|\(C-1\)/)).toBeNull();
      rendered.unmount();
    }
  });

  it('renders graceful fallback for unknown or unregistered assets and rejects raw URL injection', async () => {
    const missingImage: ImageContentSection = withPublishedReview({
      id: 'ae3-img-missing',
      type: 'image',
      assetReference: 'bundled://unknown-asset-id',
      altText: localized('Illustration manquante', 'Missing illustration', 'صورة مفقودة'),
      caption: localized('Légende de secours', 'Fallback caption', 'تسمية بديلة'),
      status: 'published',
    });
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(createImagePack(missingImage)),
    );

    const screen = renderLesson();
    expect(await screen.findByTestId('academy-image-unavailable-ae3-img-missing')).toBeTruthy();
    expect(screen.getByText('Légende de secours')).toBeTruthy();
    screen.unmount();

    const injectedPack = createImagePack({
      ...missingImage,
      id: 'ae3-img-url-inject',
      assetReference: 'https://evil.example/payload.svg',
    });
    expect(validateAcademyContent(injectedPack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('image assetReference must reference a local bundled identifier'),
      ]),
    );
  });

  it('excludes non-published clinical image sections in active filter and UI defense-in-depth', async () => {
    const pack = createImagePack(
      withPublishedReview({
        id: 'ae3-img-clinical-unapproved',
        type: 'image',
        assetReference: 'bundled://exposure-routes',
        altText: localized('Clinique non publié', 'Unpublished clinical', 'سريري غير منشور'),
        caption: localized('Légende', 'Caption', 'تسمية'),
        status: 'published',
      }),
    );
    const clinicalDraftSection: ImageContentSection = {
      id: 'ae3-img-clinical-review',
      type: 'image',
      assetReference: 'bundled://hand-hygiene',
      altText: localized('Soin sous revue', 'Under review care', 'قيد المراجعة'),
      caption: localized('Brouillon clinique', 'Clinical draft', 'مسودة سريرية'),
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: [],
      },
    };
    const draftPack = createImagePack(clinicalDraftSection);
    draftPack.modules[0].status = 'under_clinical_review';
    draftPack.lessons[0].status = 'under_clinical_review';
    const filtered = filterActiveAcademyContent(draftPack);
    expect(filtered.lessons).toEqual([]);

    // Defense-in-depth: even if an under_clinical_review section were injected into an active lesson, UI hides it
    const tamperedLoaded = loadPublishedAcademyContent(pack);
    tamperedLoaded.pack.lessons[0].sections = [clinicalDraftSection];
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(tamperedLoaded);
    const screen = renderLesson();
    expect(await screen.findByTestId('academy-lesson-reader')).toBeTruthy();
    expect(screen.queryByTestId('academy-image-svg-hand-hygiene-ae3-img-clinical-review')).toBeNull();
    expect(screen.queryByTestId('academy-image-ae3-img-clinical-review')).toBeNull();
    screen.unmount();
  });
});
