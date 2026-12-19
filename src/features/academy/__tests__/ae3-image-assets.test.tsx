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
import { ACADEMY_19_CORE_SLOT_READINESS_RECORDS, BUNDLED_ACADEMY_CONTENT } from '..';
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
    expect(resolveLocalAcademyStaticImageAsset('bundled://educational/m4-followup-dimensions')?.kind)
      .toBe('m4-followup-dimensions');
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

  it('renders the M4-02 five-dimension ring with localized accessibility, legend, artwork primitives, and Arabic RTL', async () => {
    const m402Lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (lesson) => lesson.id === 'module-understand-followup-lesson-02',
    );
    const m402Visual = m402Lesson?.sections.find((section) => section.id === 'lesson-m402-visual');
    expect(m402Visual?.type).toBe('image');
    if (!m402Visual || m402Visual.type !== 'image') throw new Error('M4-02 visual section missing');

    const expectedLegend: Record<'fr' | 'en' | 'ar', string> = {
      fr: 'Cinq dimensions complémentaires reliées entre elles : clinique, biologique, thérapeutique (si prescrit), psychologique, continuité informationnelle et communicationnelle',
      en: 'Five complementary, interconnected dimensions: clinical, biological, therapeutic (if prescribed), psychological, informational and communication continuity',
      ar: 'خمسة أبعاد متكاملة ومترابطة: السريرية، المخبرية، العلاجية (إذا وصفت)، النفسية، واستمرارية المعلومات والاتصال',
    };

    for (const locale of ['fr', 'en', 'ar'] as const) {
      const section: ImageContentSection = withPublishedReview({
        ...m402Visual,
        id: 'ae3-img-m4-dimensions',
        status: 'published',
      });
      jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
        loadPublishedAcademyContent(createImagePack(section), { locale }),
      );
      setLocale(locale);

      const screen = renderLesson('ae3-lesson', 'ae3-mod', false, true);
      const frame = await screen.findByTestId(
        'academy-image-svg-m4-followup-dimensions-ae3-img-m4-dimensions',
      );
      expect(frame.props.accessibilityLabel).toBe(m402Visual.altText[locale]);
      expect(screen.getByText(expectedLegend[locale])).toBeTruthy();
      expect(screen.queryByTestId('academy-image-unavailable-ae3-img-m4-dimensions')).toBeNull();

      // Actual artwork primitives, not just kind registration: dashed ring, 5 dimension nodes, 10 arrowheads.
      const hostNodes = frame.findAll((node) => typeof node.type === 'string');
      expect(
        hostNodes.some(
          (node) =>
            node.props?.cx === 160 &&
            node.props?.cy === 90 &&
            node.props?.r === 64 &&
            Array.isArray(node.props?.strokeDasharray) &&
            node.props.strokeDasharray.join(',') === '4,4',
        ),
      ).toBe(true);
      expect(
        hostNodes.filter(
          (node) => node.props?.width === 40 && node.props?.height === 18 && node.props?.rx === 5,
        ),
      ).toHaveLength(5);
      // react-native-svg lowers the ten arrowhead Polygons to host Paths.
      expect(hostNodes.filter((node) => String(node.type) === 'RNSVGPath')).toHaveLength(10);
      expect(
        hostNodes.some((node) => node.props?.cx === 160 && node.props?.cy === 90 && node.props?.r === 24),
      ).toBe(true);

      const legend = screen.getByTestId('academy-image-legend-ae3-img-m4-dimensions');
      const legendHostRows = legend.findAll(
        (node) => typeof node.type === 'string' && node.props?.style !== undefined,
      );
      const rowDirections = legendHostRows
        .map((node) => StyleSheet.flatten(node.props.style).flexDirection)
        .filter((direction) => direction === 'row' || direction === 'row-reverse');
      expect(rowDirections).toHaveLength(4);
      expect(rowDirections.every((direction) => direction === (locale === 'ar' ? 'row-reverse' : 'row')))
        .toBe(true);

      const legendText = screen.getByText(expectedLegend[locale]);
      expect(StyleSheet.flatten(legendText.props.style).writingDirection)
        .toBe(locale === 'ar' ? 'rtl' : 'ltr');
      const caption = screen.getByTestId('academy-image-caption-ae3-img-m4-dimensions');
      expect(m402Visual.caption?.[locale]).toBeTruthy();
      expect(caption.props.children).toBe(m402Visual.caption?.[locale]);
      expect(StyleSheet.flatten(caption.props.style).writingDirection)
        .toBe(locale === 'ar' ? 'rtl' : 'ltr');
      screen.unmount();
      jest.restoreAllMocks();
    }
  });

  it('keeps M4-02 metadata, visual link, unresolved gates, and unpublished boundaries consistent', () => {
    const m402Lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (lesson) => lesson.id === 'module-understand-followup-lesson-02',
    );
    expect(m402Lesson).toBeTruthy();
    if (!m402Lesson) throw new Error('M4-02 lesson missing');

    expect(m402Lesson.moduleId).toBe('module-understand-followup');
    expect(m402Lesson.title.ar).toBe('ماذا تشمل المتابعة الطبية؟');
    expect(m402Lesson.status).toBe('draft');
    expect(m402Lesson.curriculumScope).toBe('core');
    expect(m402Lesson.readinessCategory).toBe('category_b');
    expect(m402Lesson.objectiveIds).toEqual(['objective-followup-five-dimensions']);
    expect(m402Lesson.review?.version).toBe('0.1.0');
    expect(m402Lesson.review?.sourceReferences).toEqual(
      expect.arrayContaining([
        'source-guide-national-aes-2025',
        'source-tunisia-privacy-law-2004-63',
        'source-baraketi-2026',
      ]),
    );
    expect(m402Lesson.review?.publicationEvidence ?? []).toEqual([]);
    expect(m402Lesson.learningSequence).toContainEqual({
      type: 'section',
      id: 'lesson-m402-visual',
    });

    const visual = m402Lesson.sections.find((section) => section.id === 'lesson-m402-visual');
    expect(visual?.type).toBe('image');
    if (!visual || visual.type !== 'image') throw new Error('M4-02 visual section missing');
    expect(visual.assetReference).toBe('bundled://educational/m4-followup-dimensions');
    expect(visual.status).toBe('draft');
    expect(visual.contentCategory).toBe('clinical');
    expect(resolveLocalAcademyStaticImageAsset(visual.assetReference)?.kind)
      .toBe('m4-followup-dimensions');

    for (const [locale, patterns] of [
      ['fr', [/anneau/i, /flèches à double sens/i, /clinique/i, /biologique/i, /thérapeutique lorsque prescrit/i, /psychologique/i, /informationnelle et communicationnelle/i, /adaptation individuelle/i]],
      ['en', [/ring/i, /two-way arrows/i, /clinical/i, /biological/i, /therapeutic.*when prescribed/i, /psychological/i, /informational and communication continuity/i, /individual adaptation/i]],
      ['ar', [/حلقة/, /أسهم ذات اتجاهين/, /السريرية/, /المخبرية/, /العلاجية إذا وصفت/, /الدعم النفسي/, /استمرارية المعلومات والاتصال/, /التكيّف الفردي/]],
    ] as const) {
      const text = visual.altText[locale] ?? '';
      expect(typeof text).toBe('string');
      expect(text.trim().length).toBeGreaterThan(40);
      for (const pattern of patterns) {
        expect(text).toMatch(pattern);
      }
    }
    expect(visual.caption?.fr).toMatch(/pas un calendrier fixe/i);
    expect(visual.caption?.en).toMatch(/not a fixed schedule/i);
    expect(visual.caption?.ar).toMatch(/وليست جدولاً ثابتًا/);

    const m4Module = BUNDLED_ACADEMY_CONTENT.modules.find(
      (module) => module.id === 'module-understand-followup',
    );
    expect(m4Module?.lessonIds).toContain('module-understand-followup-lesson-02');
    expect(m4Module?.plannedLessonIds).toEqual([]);

    const m402Slot = ACADEMY_19_CORE_SLOT_READINESS_RECORDS.find(
      (record) => record.slotId === 'module-understand-followup-lesson-02',
    );
    expect(ACADEMY_19_CORE_SLOT_READINESS_RECORDS).toHaveLength(19);
    expect(m402Slot).toBeTruthy();
    expect(m402Slot).toMatchObject({
      existingLessonId: 'module-understand-followup-lesson-02',
      existingObjectiveIds: ['objective-followup-five-dimensions'],
      curriculumScope: 'core',
      lifecycleStatus: 'draft',
      publicationEligible: false,
      disposition: 'authored_review_pending',
      readinessCategory: 'category_b',
      claimMappingIds: ['claim-followup-five-dimensions'],
      clinicalReviewStatus: 'pending',
      educationalReviewStatus: 'pending',
    });
    expect(m402Slot?.blockerIds).toContain('G-1 / CR-10 & G-2');
    const m403Slot = ACADEMY_19_CORE_SLOT_READINESS_RECORDS.find((record) => record.slotId === 'module-understand-followup-lesson-03');
    expect(m403Slot?.existingLessonId).toBe('module-understand-followup-lesson-03');
    expect(m403Slot?.disposition).toBe('authored_review_pending');
    expect(m403Slot?.readinessCategory).toBe('category_b');
    expect(m403Slot?.publicationEligible).toBe(false);
    expect(m403Slot?.blockerIds).toContain('G-1 / CR-10 & G-2');
    expect(m403Slot?.blockerIds).toContain('CR-Q07');

    const m404Slot = ACADEMY_19_CORE_SLOT_READINESS_RECORDS.find((record) => record.slotId === 'module-understand-followup-lesson-04');
    expect(m404Slot).toMatchObject({
      existingLessonId: 'module-understand-followup-lesson-04',
      disposition: 'authored_review_pending',
      readinessCategory: 'category_b',
      publicationEligible: false,
    });
    expect(m404Slot?.blockerIds).toContain('G-1 / CR-10 & G-2');
    expect(
      ACADEMY_19_CORE_SLOT_READINESS_RECORDS.filter((record) => record.publicationEligible),
    ).toEqual([]);

    const baraketiSource = (BUNDLED_ACADEMY_CONTENT.sourceReferences ?? []).find(
      (source) => source.id === 'source-baraketi-2026',
    );
    expect(baraketiSource?.bibliographicDiscrepancy).toMatchObject({
      field: 'doi',
      status: 'metadata_tension',
      recordedValues: [
        '10.1016/j.ajic.2025.09.020 (superseded non-canonical variant)',
        '10.1016/j.ajic.2026.10.021 (canonical)',
      ],
    });

    // The real bundled record remains excluded from the published-only loader.
    const published = loadPublishedAcademyContent(BUNDLED_ACADEMY_CONTENT);
    expect(published.pack.lessons.some((lesson) => lesson.id === 'module-understand-followup-lesson-02'))
      .toBe(false);
    expect(published.pack.modules.some((module) => module.lessonIds.includes('module-understand-followup-lesson-02')))
      .toBe(false);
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

    // Registered M4-02 asset still degrades safely when localized alt text is absent.
    const missingAltLoaded = loadPublishedAcademyContent(createImagePack(
      withPublishedReview({
        ...missingImage,
        id: 'ae3-img-m4-missing-alt',
        assetReference: 'bundled://educational/m4-followup-dimensions',
      }),
    ));
    const loadedSection = missingAltLoaded.pack.lessons[0].sections[0];
    if (loadedSection.type === 'image') {
      loadedSection.altText = localized('', '', '');
    }
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(missingAltLoaded);
    const missingAltScreen = renderLesson();
    expect(await missingAltScreen.findByTestId('academy-image-unavailable-ae3-img-m4-missing-alt'))
      .toBeTruthy();
    expect(
      missingAltScreen.queryByTestId('academy-image-svg-m4-followup-dimensions-ae3-img-m4-missing-alt'),
    ).toBeNull();
    missingAltScreen.unmount();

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
