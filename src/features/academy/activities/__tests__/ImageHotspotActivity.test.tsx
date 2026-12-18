import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { ThemeProvider, useTheme } from '../../../../theme/ThemeContext';
import { getThemeColors } from '../../../../theme/tokens/colors';
import { getAesThemePalette } from '../../../../theme/useAesThemePalette';
import { setLocale } from '../../../../localization';
import type { ImageHotspotActivity } from '../../activities';
import { BUNDLED_ACADEMY_CONTENT } from '../../modules';
import { getAcademyVisualActivityAudit, validateAcademyReadinessRegisters } from '../../readiness';
import { validateAcademyContent } from '../../validation';
import { resolveLocalAcademyVisualAsset } from '../../visual-assets';
import { getPracticeEligibleQuestions } from '../../practice';
import type {
  AcademyContentPack,
  ContentLifecycle,
  LocalizedText,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from '../../types';
import { AcademyActivityRenderer } from '../AcademyActivityRenderer';
import { isRenderableActivity } from '../activity-utils';
import {
  clampHotspotPan,
  getFittedArtworkRect,
  hitTestGeometry,
  isValidHotspotGeometry,
  pointInPolygon,
  selectHotspotTarget,
  translateTouchPointToNormalized,
} from '../image-hotspot-utils';
import { ImageHotspotActivityRenderer } from '../ImageHotspotActivityRenderer';

let mockReducedMotion = false;

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

const localized = (fr: string, en: string, ar: string): LocalizedText => ({ fr, en, ar });

const evidence = (categories: ReviewEvidenceCategory[]): PublicationReviewEvidence[] =>
  categories.map((category) => ({
    category,
    reviewerReference: `reviewer-${category}`,
    reviewedAt: '2026-01-15',
    contentVersion: '1.0',
    status: 'approved',
  }));

function makeNeutralSyntheticHotspotActivity(
  overrides: Partial<ImageHotspotActivity> = {},
): ImageHotspotActivity {
  return {
    id: overrides.id ?? 'activity-synthetic-shapes',
    type: 'image_hotspot',
    prompt: localized(
      'Sélectionnez la forme circulaire dans ce diagramme neutre.',
      'Select the circle shape in this neutral geometric diagram.',
      'اختر الشكل الدائري في هذا الرسم الهندسي المحايد.',
    ),
    instructions: localized(
      'Touchez la zone géométrique correspondante ou utilisez la liste.',
      'Touch the matching geometric area or use the list.',
      'المس المنطقة الهندسية المطابقة أو استخدم القائمة.',
    ),
    feedback: localized(
      'Ce diagramme géométrique valide le comportement du lecteur visuel.',
      'This geometric diagram validates visual renderer behavior.',
      'يتحقق هذا الرسم الهندسي من سلوك العارض البصري.',
    ),
    assetReference: 'bundled://image-hotspot',
    altText: localized(
      'Diagramme géométrique neutre avec un cercle à gauche et un carré à droite.',
      'Neutral geometric diagram with a circle on the left and a square on the right.',
      'رسم هندسي محايد يتضمن دائرة على اليسار ومربعاً على اليمين.',
    ),
    sceneDescription: localized(
      'Illustration synthétique non clinique servant aux essais géométriques.',
      'Synthetic nonclinical illustration used for geometry tests.',
      'رسم توضيحي اصطناعي غير سريري مخصص لاختبارات الهندسة البصرية.',
    ),
    correctTargetIds: ['shape-circle'],
    targets: [
      {
        id: 'shape-circle',
        label: localized('Cercle gauche', 'Left circle', 'الدائرة اليسرى'),
        geometry: { type: 'circle', cx: 0.325, cy: 0.5, radius: 0.1 },
        correct: true,
        correctFeedback: localized(
          'Cible circulaire sélectionnée.',
          'Circular target selected.',
          'تم اختيار الهدف الدائري.',
        ),
      },
      {
        id: 'shape-square',
        label: localized('Carré droit', 'Right square', 'المربع الأيمن'),
        geometry: {
          type: 'polygon',
          points: [
            { x: 0.575, y: 0.37 },
            { x: 0.788, y: 0.37 },
            { x: 0.788, y: 0.63 },
            { x: 0.575, y: 0.63 },
          ],
        },
        correct: false,
        incorrectFeedback: localized(
          'Cette cible est un polygone.',
          'This target is a polygon.',
          'هذا الهدف مضلّع.',
        ),
      },
    ],
    retryPolicy: { allowRetry: true },
    status: 'published',
    contentCategory: 'educational',
    review: {
      version: '1.0',
      publicationEvidence: evidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
    },
    ...overrides,
  };
}

function makePublishedHotspotPack(activity: ImageHotspotActivity): AcademyContentPack {
  const status: ContentLifecycle = 'published';
  return {
    id: 'synthetic-visual-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    status,
    review: { version: '1.0', publicationEvidence: evidence(['technical']) },
    modules: [
      {
        id: 'synthetic-mod',
        title: localized('Module synthétique', 'Synthetic module', 'وحدة اصطناعية'),
        description: localized('Description', 'Description', 'وصف'),
        learningObjectives: [],
        lessonIds: ['synthetic-lesson'],
        status,
        contentCategory: 'educational',
        review: {
          version: '1.0',
          publicationEvidence: evidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
        },
      },
    ],
    lessons: [
      {
        id: 'synthetic-lesson',
        moduleId: 'synthetic-mod',
        title: localized('Leçon synthétique', 'Synthetic lesson', 'درس اصطناعي'),
        learningObjectives: [],
        sections: [],
        activityIds: [activity.id],
        status,
        contentCategory: 'educational',
        review: {
          version: '1.0',
          publicationEvidence: evidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
        },
      },
    ],
    activities: [activity],
  };
}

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

describe('P25 & A7 image-hotspot Academy visual activity integrity', () => {
  beforeEach(() => {
    mockReducedMotion = false;
    setLocale('fr');
  });

  afterAll(() => {
    mockReducedMotion = false;
    setLocale('fr');
  });

  // 1. Existing P25 core contracts preserved
  test('validates normalized circle and polygon targets, local assets, and keeps P25 unpublished', () => {
    const activities = BUNDLED_ACADEMY_CONTENT.activities.filter(
      (activity) => activity.type === 'image_hotspot',
    );
    expect(activities).toHaveLength(3);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    for (const activity of activities) {
      expect(activity.status).toBe('under_clinical_review');
      expect(activity.assetReference).toContain('bundled://');
      const asset = resolveLocalAcademyVisualAsset(activity.assetReference);
      expect(asset).toBeTruthy();
      expect(asset?.kind).toBe('image-hotspot');
      expect(asset?.hotspotVariant).not.toBe('neutral-diagram');
      expect(activity.correctTargetIds.length).toBeGreaterThan(0);
    }
    expect(resolveLocalAcademyVisualAsset('bundled://image-hotspot')?.hotspotVariant).toBe(
      'neutral-diagram',
    );
  });

  test('audits all three orphaned P25 activities explicitly without inventing unapproved links', () => {
    expect(validateAcademyReadinessRegisters(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    const visualAudit = getAcademyVisualActivityAudit(BUNDLED_ACADEMY_CONTENT);
    expect(visualAudit.totalVisualActivities).toBe(3);
    expect(visualAudit.visualActivityIds).toEqual([
      'activity-p25-hand-rub-palm',
      'activity-p25-ppe-cuff',
      'activity-p25-exposure-wash',
    ]);
    expect(visualAudit.unresolvedAssetActivityIds).toEqual([]);
    expect(visualAudit.publishedVisualActivityIds).toEqual([]);
    expect(visualAudit.orphanedActivityIds).toEqual(visualAudit.visualActivityIds);
    expect(visualAudit.nonHotspotOrphanedActivityIds).toEqual([]);
    expect(visualAudit.undocumentedOrphanIds).toEqual([]);
  });

  test('rejects invalid normalized geometry, degenerate polygons, unregistered published assets, and mismatched target flags', () => {
    const badCoordPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const badCoordActivity = badCoordPack.activities.find((item) => item.type === 'image_hotspot');
    if (!badCoordActivity || badCoordActivity.type !== 'image_hotspot') {
      throw new Error('Missing P25 fixture.');
    }
    const first = badCoordActivity.targets[0];
    if (first.geometry.type === 'circle') {
      first.geometry.cx = 1.4;
    } else {
      first.geometry.points[0].x = -0.2;
    }
    expect(validateAcademyContent(badCoordPack).some((issue) =>
      issue.includes('normalized coordinates') || issue.includes('circle geometry'),
    )).toBe(true);

    const missingPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const missingActivity = missingPack.activities.find((item) => item.type === 'image_hotspot');
    if (!missingActivity || missingActivity.type !== 'image_hotspot') {
      throw new Error('Missing P25 fixture.');
    }
    missingActivity.correctTargetIds = ['unknown-target'];
    expect(validateAcademyContent(missingPack).some((issue) =>
      issue.includes('unknown target'),
    )).toBe(true);

    // Zero-area collapsed polygon must fail runtime & validator checks
    const collapsedPoly = makeNeutralSyntheticHotspotActivity({
      targets: [
        {
          id: 'collapsed',
          label: localized('Ligne plate', 'Flat line', 'خط مسطح'),
          geometry: {
            type: 'polygon',
            points: [
              { x: 0.2, y: 0.5 },
              { x: 0.5, y: 0.5 },
              { x: 0.8, y: 0.5 },
            ],
          },
          correct: true,
        },
      ],
      correctTargetIds: ['collapsed'],
    });
    expect(isValidHotspotGeometry(collapsedPoly.targets[0].geometry)).toBe(false);
    expect(isValidHotspotGeometry({ type: 'circle', cx: 0.5, cy: 0.5, radius: 0 })).toBe(false);
    expect(validateAcademyContent(makePublishedHotspotPack(collapsedPoly))).toEqual(
      expect.arrayContaining([expect.stringContaining('non-degenerate area')]),
    );

    // Asymmetric correct flag vs correctTargetIds
    const mismatchedFlag = makeNeutralSyntheticHotspotActivity();
    mismatchedFlag.targets[0].correct = false;
    expect(validateAcademyContent(makePublishedHotspotPack(mismatchedFlag))).toEqual(
      expect.arrayContaining([expect.stringContaining('correct flag disagrees with correctTargetIds')]),
    );

    // Unregistered bundled:// URI fails published validation & isRenderableActivity
    const unknownAsset = makeNeutralSyntheticHotspotActivity({
      assetReference: 'bundled://unregistered/diagram@v1',
    });
    expect(validateAcademyContent(makePublishedHotspotPack(unknownAsset))).toEqual(
      expect.arrayContaining([expect.stringContaining('not registered in the local visual asset registry')]),
    );
    expect(isRenderableActivity(unknownAsset, 'fr')).toBe(false);
  });

  // 2. Geometry, fitted aspect-ratio scaling, zoom/pan translation, and overlap tests
  test('circle and polygon hit testing maps accurately across portrait, square, and landscape viewports with 48dp touch tolerance', () => {
    expect(hitTestGeometry(
      { type: 'circle', cx: 0.5, cy: 0.5, radius: 0.1 },
      { x: 0.5, y: 0.5 },
      { width: 320, height: 260 },
    )).toBe(true);
    expect(hitTestGeometry(
      { type: 'circle', cx: 0.5, cy: 0.5, radius: 0.01 },
      { x: 0.51, y: 0.5 },
      { width: 320, height: 260 },
    )).toBe(true);
    expect(pointInPolygon(
      { x: 0.5, y: 0.5 },
      [{ x: 0.25, y: 0.25 }, { x: 0.75, y: 0.25 }, { x: 0.75, y: 0.75 }, { x: 0.25, y: 0.75 }],
    )).toBe(true);
    // Concave L-shape polygon test (cutout quadrant must return false)
    const concaveL = [
      { x: 0.1, y: 0.1 },
      { x: 0.9, y: 0.1 },
      { x: 0.9, y: 0.4 },
      { x: 0.4, y: 0.4 },
      { x: 0.4, y: 0.9 },
      { x: 0.1, y: 0.9 },
    ];
    expect(pointInPolygon({ x: 0.25, y: 0.25 }, concaveL)).toBe(true);
    expect(pointInPolygon({ x: 0.7, y: 0.7 }, concaveL)).toBe(false);

    // Wide landscape container (640x260) centers a 320x260 fitted artwork at x=160..480
    const wideRect = getFittedArtworkRect({ width: 640, height: 260 });
    expect(wideRect).toEqual({ x: 160, y: 0, width: 320, height: 260, scale: 1 });
    const wideTapCenter = translateTouchPointToNormalized({
      locationX: 320,
      locationY: 130,
      containerSize: { width: 640, height: 260 },
    });
    expect(wideTapCenter?.x).toBeCloseTo(0.5, 5);
    expect(wideTapCenter?.y).toBeCloseTo(0.5, 5);
    // Tapping empty left letterbox (x=40) stays outside artwork bounds (< 0)
    const wideLetterbox = translateTouchPointToNormalized({
      locationX: 40,
      locationY: 130,
      containerSize: { width: 640, height: 260 },
    });
    expect(wideLetterbox && wideLetterbox.x < 0).toBe(true);

    // Narrow portrait container (240x300) scales artwork width=240, height=195 centered at y=52.5
    const portraitRect = getFittedArtworkRect({ width: 240, height: 300 });
    expect(portraitRect.x).toBe(0);
    expect(portraitRect.width).toBe(240);
    expect(portraitRect.height).toBeCloseTo(195, 5);
    expect(portraitRect.y).toBeCloseTo(52.5, 5);

    // Invalid/zero container dimensions fail safely without NaN
    expect(getFittedArtworkRect({ width: 0, height: 260 }).scale).toBe(0);
    expect(translateTouchPointToNormalized({
      locationX: 100,
      locationY: 100,
      containerSize: { width: 0, height: 260 },
    })).toBeNull();
  });

  test('resolves zoomed/panned touch points accurately and clamps pan without compounding', () => {
    const size = { width: 320, height: 260 };
    expect(clampHotspotPan({ x: 500, y: -500 }, 2, size)).toEqual({ x: 160, y: -130 });
    expect(clampHotspotPan({ x: 50, y: 50 }, 1, size)).toEqual({ x: 0, y: 0 });

    // Target at normalized (0.25, 0.5) under scale=2 centered with pan=(+80, 0):
    // frame x = (0.25*320 - 160)*2 + 160 + 80 = 80
    const normalized = translateTouchPointToNormalized({
      locationX: 80,
      locationY: 130,
      containerSize: size,
      zoomScale: 2,
      pan: { x: 80, y: 0 },
    });
    expect(normalized?.x).toBeCloseTo(0.25, 5);
    expect(normalized?.y).toBeCloseTo(0.5, 5);
  });

  test('resolves overlapping hotspots deterministically by direct hit, closest center, and smallest area', () => {
    const largeOuter: ImageHotspotActivity['targets'][number] = {
      id: 'outer-region',
      label: localized('Grande zone', 'Large region', 'منطقة كبيرة'),
      geometry: {
        type: 'polygon',
        points: [
          { x: 0.1, y: 0.1 },
          { x: 0.9, y: 0.1 },
          { x: 0.9, y: 0.9 },
          { x: 0.1, y: 0.9 },
        ],
      },
      correct: false,
    };
    const smallNested: ImageHotspotActivity['targets'][number] = {
      id: 'nested-region',
      label: localized('Petite zone', 'Small region', 'منطقة صغيرة'),
      geometry: { type: 'circle', cx: 0.3, cy: 0.3, radius: 0.08 },
      correct: true,
    };

    // Even when largeOuter appears first in targets[], tapping at (0.3, 0.3) must select nested-region
    const picked = selectHotspotTarget(
      [largeOuter, smallNested],
      { x: 0.3, y: 0.3 },
      { width: 320, height: 260 },
    );
    expect(picked?.id).toBe('nested-region');

    // Tapping at center (0.5, 0.5) outside nested-region picks largeOuter
    const pickedOuter = selectHotspotTarget(
      [largeOuter, smallNested],
      { x: 0.5, y: 0.5 },
      { width: 320, height: 260 },
    );
    expect(pickedOuter?.id).toBe('outer-region');
  });

  // 3. Renderer interaction, deselection, reset, state leakage, pan-responder tap, missing/empty fallbacks
  test('supports canvas tap after resize, selection/deselection toggle, feedback display, and clean retry reset', () => {
    const makeTouchEvent = (x: number, y: number, active: boolean) => ({
      nativeEvent: {
        locationX: x,
        locationY: y,
        pageX: x,
        pageY: y,
        touches: active ? [{ pageX: x, pageY: y }] : [],
        changedTouches: [{ pageX: x, pageY: y }],
        identifier: 1,
        timestamp: active ? 1 : 2,
      },
      touchHistory: {
        indexOfSingleActiveTouch: 0,
        numberActiveTouches: active ? 1 : 0,
        mostRecentTimeStamp: active ? 1 : 2,
        touchBank: [
          {
            touchActive: active,
            currentPageX: x,
            currentPageY: y,
            previousPageX: x,
            previousPageY: y,
            startPageX: x,
            startPageY: y,
            currentTimeStamp: active ? 1 : 2,
            previousTimeStamp: 1,
            startTimeStamp: 1,
          },
        ],
      },
    });

    const activity = makeNeutralSyntheticHotspotActivity();
    const onSubmitted = jest.fn();
    const screen = render(
      <ThemeProvider>
        <ImageHotspotActivityRenderer activity={activity} onSubmitted={onSubmitted} />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('image-hotspot-art-neutral-diagram')).toBeTruthy();
    const frame = screen.getByTestId('academy-image-hotspot-frame');
    // Simulate container resize to wide tablet aspect (640x260) — fitted artwork occupies x: 160..480
    fireEvent(frame, 'layout', { nativeEvent: { layout: { width: 640, height: 260 } } });

    const submitBtn = screen.getByTestId(`academy-activity-submit-${activity.id}`);
    expect(submitBtn.props.accessibilityState?.disabled).toBe(true);

    // Wrong polygon center at normalized (0.6815, 0.5) -> rendered x = 160 + 0.6815*320 = 378
    act(() => {
      frame.props.onResponderGrant(makeTouchEvent(378, 130, true));
      frame.props.onResponderRelease(makeTouchEvent(378, 130, false));
    });
    expect(
      screen.getByTestId(`academy-image-hotspot-choice-${activity.id}-shape-square`).props
        .accessibilityState?.selected,
    ).toBe(true);

    // Deselecting toggles selected state back to null and re-disables submit
    fireEvent.press(screen.getByTestId(`academy-image-hotspot-choice-${activity.id}-shape-square`));
    expect(
      screen.getByTestId(`academy-activity-submit-${activity.id}`).props.accessibilityState?.disabled,
    ).toBe(true);

    // Select wrong polygon again, submit -> expect false + feedback, then reset cleanly with Retry
    fireEvent.press(screen.getByTestId(`academy-image-hotspot-choice-${activity.id}-shape-square`));
    fireEvent.press(screen.getByTestId(`academy-activity-submit-${activity.id}`));
    expect(onSubmitted).toHaveBeenCalledWith(false, expect.any(Object));
    expect(
      screen.getByTestId(`academy-image-hotspot-target-feedback-${activity.id}-shape-square`),
    ).toBeTruthy();

    fireEvent.press(screen.getByTestId(`academy-activity-retry-${activity.id}`));
    expect(
      screen.queryByTestId(`academy-image-hotspot-target-feedback-${activity.id}-shape-square`),
    ).toBeNull();
    expect(
      screen.getByTestId(`academy-activity-submit-${activity.id}`).props.accessibilityState?.disabled,
    ).toBe(true);

    // After Retry, canvas tap on correct circle (x = 160 + 0.325*320 = 264) succeeds without stale closure!
    act(() => {
      frame.props.onResponderGrant(makeTouchEvent(264, 130, true));
      frame.props.onResponderRelease(makeTouchEvent(264, 130, false));
    });
    fireEvent.press(screen.getByTestId(`academy-activity-submit-${activity.id}`));
    expect(onSubmitted).toHaveBeenLastCalledWith(true, expect.any(Object));
  });

  test('prevents selection/feedback leakage when switching between distinct activities', () => {
    const first = makeNeutralSyntheticHotspotActivity({ id: 'hotspot-activity-1' });
    const second = makeNeutralSyntheticHotspotActivity({
      id: 'hotspot-activity-2',
      correctTargetIds: ['shape-square'],
      targets: first.targets.map((t) => ({ ...t, correct: t.id === 'shape-square' })),
    });

    const screen = render(
      <ThemeProvider>
        <ImageHotspotActivityRenderer activity={first} />
      </ThemeProvider>,
    );

    fireEvent.press(screen.getByTestId('academy-image-hotspot-choice-hotspot-activity-1-shape-circle'));
    fireEvent.press(screen.getByTestId('academy-activity-submit-hotspot-activity-1'));
    expect(
      screen.getByTestId('academy-image-hotspot-target-feedback-hotspot-activity-1-shape-circle'),
    ).toBeTruthy();

    screen.rerender(
      <ThemeProvider>
        <ImageHotspotActivityRenderer activity={second} />
      </ThemeProvider>,
    );

    expect(
      screen.queryByTestId('academy-image-hotspot-target-feedback-hotspot-activity-1-shape-circle'),
    ).toBeNull();
    expect(
      screen.getByTestId('academy-image-hotspot-choice-hotspot-activity-2-shape-circle').props
        .accessibilityState?.selected,
    ).toBe(false);
    expect(
      screen.getByTestId('academy-activity-submit-hotspot-activity-2').props.accessibilityState?.disabled,
    ).toBe(true);
  });

  test('renders safe missing-asset and empty/invalid target states without exposing clinical artwork', () => {
    const missingAssetActivity = makeNeutralSyntheticHotspotActivity({
      id: 'hotspot-missing-asset',
      assetReference: 'bundled://unknown/nonexistent-diagram',
    });
    const missingScreen = render(
      <ThemeProvider>
        <ImageHotspotActivityRenderer activity={missingAssetActivity} />
      </ThemeProvider>,
    );
    expect(missingScreen.getByTestId('academy-image-hotspot-missing-asset')).toBeTruthy();
    expect(missingScreen.queryByTestId('image-hotspot-art-exposure')).toBeNull();
    expect(
      missingScreen.getByTestId('academy-activity-submit-hotspot-missing-asset').props
        .accessibilityState?.disabled,
    ).toBe(true);

    // AcademyActivityRenderer also blocks unrenderable published activity via unavailable card
    const wrapperScreen = render(
      <ThemeProvider>
        <AcademyActivityRenderer activity={missingAssetActivity} />
      </ThemeProvider>,
    );
    expect(
      wrapperScreen.getByText('Cette activité publiée n’est pas disponible dans la langue sélectionnée.'),
    ).toBeTruthy();
    expect(wrapperScreen.queryByTestId('academy-image-hotspot-frame')).toBeNull();

    const emptyTargetsActivity = makeNeutralSyntheticHotspotActivity({
      id: 'hotspot-empty-targets',
      targets: [],
      correctTargetIds: [],
    });
    const emptyScreen = render(
      <ThemeProvider>
        <ImageHotspotActivityRenderer activity={emptyTargetsActivity} />
      </ThemeProvider>,
    );
    expect(emptyScreen.getByTestId('academy-image-hotspot-empty-targets')).toBeTruthy();
    expect(
      emptyScreen.getByTestId('academy-activity-submit-hotspot-empty-targets').props
        .accessibilityState?.disabled,
    ).toBe(true);
  });

  // 4. Localization (FR / Arabic RTL + long labels), Dark/Light themes, and Reduced Motion
  test('renders Arabic RTL layout direction, long labels, dark theme contrast, and reduced motion cleanly', () => {
    setLocale('ar');
    mockReducedMotion = true;

    const longArabicActivity = makeNeutralSyntheticHotspotActivity({
      id: 'hotspot-ar-rtl',
      targets: [
        {
          id: 'shape-circle',
          label: localized(
            'Très long libellé descriptif en français pour vérifier le retour à la ligne',
            'Very long descriptive English label for multi-line wrapping checks',
            'تسمية عربية طويلة ومفصّلة للتحقق من التفاف النص واتجاه العرض من اليمين إلى اليسار دون قص',
          ),
          geometry: { type: 'circle', cx: 0.35, cy: 0.5, radius: 0.12 },
          correct: true,
        },
      ],
      correctTargetIds: ['shape-circle'],
    });

    const darkPalette = getAesThemePalette(getThemeColors(true));
    const darkScreen = render(
      <ThemeProvider>
        <ForcedThemeHarness dark>
          <ImageHotspotActivityRenderer activity={longArabicActivity} />
        </ForcedThemeHarness>
      </ThemeProvider>,
    );

    const frame = darkScreen.getByTestId('academy-image-hotspot-frame');
    const frameStyle = StyleSheet.flatten(frame.props.style);
    expect(frameStyle.borderColor).toBe(darkPalette.borderSubdued);
    expect(frameStyle.backgroundColor).toBe(darkPalette.surfaceSubdued);

    const rtlChoice = darkScreen.getByTestId('academy-image-hotspot-choice-hotspot-ar-rtl-shape-circle');
    const choiceStyle = StyleSheet.flatten(rtlChoice.props.style);
    expect(choiceStyle.flexDirection).toBe('row-reverse');
    expect(choiceStyle.minHeight).toBeGreaterThanOrEqual(48);

    fireEvent.press(rtlChoice);
    fireEvent.press(darkScreen.getByTestId('academy-activity-submit-hotspot-ar-rtl'));
    expect(
      darkScreen.getByTestId('academy-activity-feedback-hotspot-ar-rtl'),
    ).toBeTruthy();

    // Verify Light theme palette also applies cleanly
    const lightPalette = getAesThemePalette(getThemeColors(false));
    setLocale('fr');
    const lightScreen = render(
      <ThemeProvider>
        <ForcedThemeHarness dark={false}>
          <ImageHotspotActivityRenderer activity={longArabicActivity} />
        </ForcedThemeHarness>
      </ThemeProvider>,
    );
    const lightFrameStyle = StyleSheet.flatten(
      lightScreen.getByTestId('academy-image-hotspot-frame').props.style,
    );
    expect(lightFrameStyle.borderColor).toBe(lightPalette.borderSubdued);
  });

  // 5. Fallback accessible list and practice isolation remain intact
  test('renders the accessible hotspot fallback and records correct feedback on P25 draft fixture', () => {
    setLocale('fr');
    const activity = BUNDLED_ACADEMY_CONTENT.activities.find(
      (item) => item.type === 'image_hotspot',
    );
    if (!activity || activity.type !== 'image_hotspot') throw new Error('Missing P25 fixture.');
    const onSubmitted = jest.fn();
    const component = render(
      <ThemeProvider>
        <ImageHotspotActivityRenderer activity={activity} onSubmitted={onSubmitted} />
      </ThemeProvider>,
    );
    expect(component.getByTestId('academy-image-hotspot-frame')).toBeTruthy();
    const target = activity.targets.find((item) => item.correct);
    if (!target) throw new Error('Missing correct P25 target.');
    fireEvent.press(component.getByTestId(
      `academy-image-hotspot-choice-${activity.id}-${target.id}`,
    ));
    fireEvent.press(component.getByTestId(`academy-activity-submit-${activity.id}`));
    expect(onSubmitted).toHaveBeenCalledWith(true, expect.any(Object));
  });

  test('P25 activities remain excluded from pressure-free published practice', () => {
    const pack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const p25Ids = pack.activities
      .filter((activity) => activity.type === 'image_hotspot')
      .map((activity) => activity.id);
    const practice = getPracticeEligibleQuestions(pack, 'fr');
    expect(practice.some((question) => p25Ids.includes(question.activity.id))).toBe(false);
  });
});
