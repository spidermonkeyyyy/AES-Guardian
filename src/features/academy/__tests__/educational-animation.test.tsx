import React, { useEffect } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { AppState, StyleSheet, View, type AppStateStatus } from 'react-native';
import * as Reanimated from 'react-native-reanimated';
import { AcademyEducationalAnimationRenderer } from '../components/AcademyEducationalAnimationRenderer';
import {
  ACADEMY_EDUCATIONAL_ANIMATION_ASSETS,
  type AcademyEducationalAnimationAsset,
  type AcademyEducationalAnimationAssetProps,
} from '../educational-animation-assets';
import { HAND_HYGIENE_ASSET_REFERENCES } from '../hand-hygiene-asset-references';
import { PPE_DONNING_DOFFING_ASSET_REFERENCES } from '../ppe-donning-doffing-asset-references';
import { IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES } from '../ImmediateExposureResponseAssetReferences';
import * as AcademyLoader from '../loader';
import { loadPublishedAcademyContent } from '../loader';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { AcademyLessonReaderScreen } from '../screens/AcademyLessonReaderScreen';
import { buildAcademySearchIndex, searchAcademyIndex } from '../search-index';
import {
  filterActiveAcademyContent,
  validateAcademyContent,
} from '../validation';
import type {
  AcademyContentPack,
  AcademyEducationalAnimation,
  AcademyLocale,
  ContentLifecycle,
  LocalizedText,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from '../types';
import { setLocale, t } from '../../../localization';
import { useAcademyFavoritesStore } from '../favorites';
import { useAcademyProgressStore } from '../learner-progress';
import { getAesThemePalette } from '../../../theme/useAesThemePalette';
import { getThemeColors } from '../../../theme/tokens/colors';
import { ThemeProvider, useTheme } from '../../../theme/ThemeContext';
import type { RootStackParamList } from '../../../navigation/routes';
import { getAcademyProgressContentKey, getAcademyProgressSnapshot } from '../learner-progress';

let mockReducedMotion = false;
const ReaderStack = createNativeStackNavigator<RootStackParamList>();

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.useReducedMotion = () => mockReducedMotion;
  return Reanimated;
});

const localized = (fr: string, en: string, ar: string): LocalizedText => ({ fr, en, ar });
const evidenceCategories: ReviewEvidenceCategory[] = [
  'technical',
  'editorial',
  'bilingual_linguistic',
  'nursing_educational',
  'clinical',
];

const publicationEvidence = (version: string): PublicationReviewEvidence[] =>
  evidenceCategories.map((category) => ({
    category,
    reviewerReference: `synthetic-${category}`,
    reviewedAt: '2026-12-01',
    contentVersion: version,
    status: 'approved',
  }));

function makeAnimation(
  id: string,
  status: ContentLifecycle = 'published',
): AcademyEducationalAnimation {
  const firstSceneId = `${id}-scene-first`;
  const secondSceneId = `${id}-scene-second`;
  return {
    id,
    definitionVersion: '1.0',
    title: localized('Séquence de formes', 'Shape sequence', 'تسلسل أشكال'),
    description: localized('Observer des formes abstraites.', 'Observe abstract shapes.', 'لاحظ أشكالاً مجردة.'),
    clinicalSensitivity: 'non_clinical',
    contentCategory: 'educational',
    status,
    sourceReferenceIds: ['source-visual-schema'],
    review: {
      version: '1.0',
      sourceReferences: ['source-visual-schema'],
      publicationEvidence: publicationEvidence('1.0'),
    },
    scenes: [
      {
        id: firstSceneId,
        assetReference: HAND_HYGIENE_ASSET_REFERENCES.palms,
        label: localized('Forme initiale', 'Initial shape', 'الشكل الأول'),
        explanation: localized('Un carré bleu est visible.', 'A blue square is visible.', 'يظهر مربع أزرق.'),
        altText: localized('Carré bleu au centre.', 'Blue square in the center.', 'مربع أزرق في الوسط.'),
        sourceReferenceIds: ['source-visual-schema'],
        navigation: { next: true },
      },
      {
        id: secondSceneId,
        assetReference: HAND_HYGIENE_ASSET_REFERENCES.dorsum,
        label: localized('Forme suivante', 'Next shape', 'الشكل التالي'),
        explanation: localized('Un cercle bleu remplace le carré.', 'A blue circle replaces the square.', 'تحل دائرة زرقاء محل المربع.'),
        altText: localized('Cercle bleu au centre.', 'Blue circle in the center.', 'دائرة زرقاء في الوسط.'),
        sourceReferenceIds: ['source-visual-schema'],
        navigation: { previous: true },
        interaction: {
          kind: 'pause_and_reflect',
          prompt: localized('Qu’est-ce qui a changé ?', 'What changed?', 'ما الذي تغيّر؟'),
        },
      },
    ],
  };
}

function reviewed<T extends { status: ContentLifecycle; contentCategory: 'educational' }>(item: T): T {
  return {
    ...item,
    review: {
      version: '1.0',
      publicationEvidence: publicationEvidence('1.0'),
    },
  };
}

function makePack(statuses: ContentLifecycle[] = ['published']): AcademyContentPack {
  const animations = statuses.map((status, index) => makeAnimation(`animation-${index}`, status));
  const publishedAnimation = animations.find((animation) => animation.status === 'published');
  const section = reviewed({
    id: 'section-animation',
    type: 'educational_animation' as const,
    animationId: publishedAnimation?.id ?? animations[0].id,
    status: 'published' as const,
    contentCategory: 'educational' as const,
  });
  const lesson = reviewed({
    id: 'lesson-animation',
    moduleId: 'module-animation',
    title: localized('Leçon visuelle', 'Visual lesson', 'درس مرئي'),
    learningObjectives: [],
    sections: [section],
    activityIds: [],
    status: 'published' as const,
    contentCategory: 'educational' as const,
  });
  const module = reviewed({
    id: 'module-animation',
    title: localized('Module visuel', 'Visual module', 'وحدة مرئية'),
    description: localized('Description de module.', 'Module description.', 'وصف الوحدة.'),
    learningObjectives: [],
    lessonIds: [lesson.id],
    status: 'published' as const,
    contentCategory: 'educational' as const,
  });

  return {
    id: 'test-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    modules: [module],
    lessons: [lesson],
    activities: [],
    educationalAnimations: animations,
    sourceReferences: [{
      id: 'source-visual-schema',
      title: 'Synthetic visual-schema source',
      evidenceClassification: 'technical',
      verificationStatus: 'verified_primary_artifact',
    }],
    status: 'published',
    review: {
      version: '1.0',
      publicationEvidence: publicationEvidence('1.0').filter(({ category }) => category === 'technical'),
    },
  };
}

const VectorAsset: AcademyEducationalAnimationAsset = ({
  scene,
  playbackState,
  replayToken,
}: AcademyEducationalAnimationAssetProps) => (
  <View
    accessibilityLabel={`${playbackState}:${replayToken}`}
    testID={`vector-asset-${scene.id}`}
  />
);

function renderAnimation(
  animation: AcademyEducationalAnimation = makeAnimation('animation-renderer'),
  mode: 'light' | 'dark' = 'light',
  assets: Readonly<Record<string, AcademyEducationalAnimationAsset>> = {},
) {
  return render(
    <ThemeProvider>
      <SetThemeMode mode={mode} />
      <AcademyEducationalAnimationRenderer
        animation={animation}
        assetRegistry={assets}
        testID="animation-renderer"
      />
    </ThemeProvider>,
  );
}

const SetThemeMode: React.FC<{ mode: 'light' | 'dark' }> = ({ mode }) => {
  const { setThemeMode } = useTheme();
  useEffect(() => setThemeMode(mode), [mode, setThemeMode]);
  return null;
};

describe('Academy educational animation foundation', () => {
  beforeEach(() => {
    mockReducedMotion = false;
    setLocale('fr');
    useAcademyProgressStore.getState().clearSession();
    useAcademyFavoritesStore.getState().clearSession();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('validates ordered localized scenes, bundled asset references, and source traceability', () => {
    const pack = makePack();
    expect(validateAcademyContent(pack)).toEqual([]);

    const invalid = makePack();
    const animation = invalid.educationalAnimations?.[0];
    if (!animation) throw new Error('Expected non-clinical animation test fixture.');
    animation.scenes[0].assetReference = 'https://example.invalid/scene.svg';
    animation.scenes[1].label = { fr: 'Étape', en: 'Step' };
    animation.sourceReferenceIds = ['missing-source'];
    const issues = validateAcademyContent(invalid);
    expect(issues).toEqual(expect.arrayContaining([
      expect.stringContaining('bundled Academy animation URI convention'),
      expect.stringContaining('missing required locale "ar" for label'),
      expect.stringContaining('references unknown source missing-source'),
    ]));
  });

  it('rejects published scenes that do not resolve from the bundled asset registry', () => {
    const pack = makePack();
    const animation = pack.educationalAnimations?.[0];
    if (!animation) throw new Error('Expected an animation test fixture.');
    animation.scenes[0].assetReference =
      'bundled://academy/education/animations/not-registered/scene@v1';
    expect(validateAcademyContent(pack)).toContain(
      `${animation.scenes[0].id}: published scene asset is not registered in the bundled Academy asset registry`,
    );
  });

  it('requires scene-level clinical review and version-aligned published parents', () => {
    const pack = makePack();
    const animation = pack.educationalAnimations?.[0];
    const lesson = pack.lessons[0];
    const module = pack.modules[0];
    if (!animation || !lesson || !module) throw new Error('Expected a complete animation fixture.');
    animation.clinicalSensitivity = 'clinical_sensitive';
    animation.scenes.forEach((scene) => {
      scene.clinicalReviewStatus = 'pending';
    });
    expect(validateAcademyContent(pack)).toEqual(expect.arrayContaining(
      animation.scenes.map((scene) =>
        `${scene.id}: approved clinical animation requires approved scene-level clinical review`),
    ));

    animation.clinicalSensitivity = 'non_clinical';
    animation.scenes.forEach((scene) => {
      delete scene.clinicalReviewStatus;
    });
    lesson.review = { ...lesson.review!, version: '2.0' };
    expect(validateAcademyContent(pack)).toContain(
      'lesson-animation: published lesson and educational animation versions must match',
    );
    lesson.review = { ...lesson.review!, version: '1.0' };
    module.status = 'draft';
    expect(validateAcademyContent(pack)).toContain(
      'lesson-animation: published animation lesson requires a published parent module',
    );
  });

  it('exposes only published definitions and retains their referenced sources', () => {
    const pack = makePack(['draft', 'under_clinical_review', 'approved', 'published', 'withdrawn']);
    const active = filterActiveAcademyContent(pack);
    expect(active.educationalAnimations.map(({ status }) => status)).toEqual(['published']);
    expect(active.sourceReferences.map(({ id }) => id)).toEqual(['source-visual-schema']);
    expect(loadPublishedAcademyContent(pack).pack.educationalAnimations).toEqual(active.educationalAnimations);
  });

  it('renders a published animation from its lesson section without completing Academy progress', () => {
    const pack = makePack();
    jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(pack, { locale: 'fr' }),
    );
    render(
      <ThemeProvider>
        <NavigationContainer>
          <ReaderStack.Navigator screenOptions={{ headerShown: false }}>
            <ReaderStack.Screen
              name="academyLesson"
              component={AcademyLessonReaderScreen}
              initialParams={{ moduleId: 'module-animation', lessonId: 'lesson-animation' }}
            />
          </ReaderStack.Navigator>
        </NavigationContainer>
      </ThemeProvider>,
    );

    expect(screen.getByTestId('academy-animation-animation-0')).toBeTruthy();
    expect(screen.getByTestId('hand-hygiene-art-animation-0-scene-first')).toBeTruthy();
    fireEvent.press(screen.getByTestId('academy-animation-animation-0-next'));
    const progressKey = getAcademyProgressContentKey(pack.id, pack.version);
    const progress = getAcademyProgressSnapshot(
      useAcademyProgressStore.getState().byContentVersion,
      progressKey,
    );
    expect(progress.completedLessonIds).not.toContain('lesson-animation');
    expect(progress.completedActivityIds).toEqual([]);
  });

  it('rejects a published lesson that references an unpublished animation', () => {
    const pack = makePack(['approved']);
    const issues = validateAcademyContent(pack);
    expect(issues).toContain(
      'lesson-animation: published section references non-published educational animation animation-0',
    );
  });

  it('keeps the hand-hygiene draft animation and lesson out of published learner content', () => {
    const published = loadPublishedAcademyContent(BUNDLED_ACADEMY_CONTENT).pack;
    const definition = BUNDLED_ACADEMY_CONTENT.educationalAnimations?.[0];
    if (!definition) throw new Error('Expected the hand-hygiene animation definition.');
    expect(BUNDLED_ACADEMY_CONTENT.educationalAnimations?.[0]?.status).toBe('under_clinical_review');
    expect(BUNDLED_ACADEMY_CONTENT.lessons.find(({ id }) =>
      id === 'lesson-hand-hygiene-rubbing-movements')?.status).toBe('under_clinical_review');
    expect(published.educationalAnimations).toEqual([]);
    expect(published.lessons.some(({ id }) =>
      id === 'lesson-hand-hygiene-rubbing-movements')).toBe(false);
    expect(definition.scenes.map(({ id }) => id)).toEqual([
      'handrub-palms',
      'handrub-dorsum',
      'handrub-interlaced',
      'handrub-backs',
      'handrub-thumbs',
      'handrub-fingertips',
    ]);
    expect(definition.scenes.every((scene) =>
      scene.sourceReferenceIds?.includes('source-who-handrub-poster-2009') &&
      scene.clinicalReviewStatus === 'pending')).toBe(true);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  it('keeps the source-bounded PPE candidate complete, locally registered, and unpublished', () => {
    const pack = BUNDLED_ACADEMY_CONTENT;
    const definition = pack.educationalAnimations?.find(({ id }) =>
      id === 'animation-ppe-donning-doffing-cdc-example-1');
    const lesson = pack.lessons.find(({ id }) =>
      id === 'lesson-ppe-donning-doffing-cdc-example-1');
    const published = loadPublishedAcademyContent(pack).pack;

    if (!definition || !lesson) throw new Error('Expected the PPE animation candidate.');
    expect(definition.status).toBe('under_clinical_review');
    expect(lesson.status).toBe('under_clinical_review');
    expect(definition.scenes.map(({ id }) => id)).toEqual([
      'ppe-donning-gown',
      'ppe-donning-mask',
      'ppe-donning-eye-protection',
      'ppe-donning-gloves',
      'ppe-doffing-first-glove',
      'ppe-doffing-second-glove',
      'ppe-doffing-eye-protection',
      'ppe-doffing-gown',
      'ppe-doffing-mask',
      'ppe-doffing-hand-hygiene',
    ]);
    expect(definition.scenes.every((scene) =>
      scene.sourceReferenceIds?.includes('source-cdc-ppe-sequence') &&
      scene.clinicalReviewStatus === 'pending' &&
      ['fr', 'en', 'ar'].every((locale) =>
        Boolean(scene.label[locale as AcademyLocale]) &&
        Boolean(scene.explanation[locale as AcademyLocale]) &&
        Boolean(scene.altText[locale as AcademyLocale])))).toBe(true);
    expect(Object.values(PPE_DONNING_DOFFING_ASSET_REFERENCES).every((reference) =>
      Boolean(ACADEMY_EDUCATIONAL_ANIMATION_ASSETS[reference]))).toBe(true);
    expect(published.educationalAnimations?.some(({ id }) => id === definition.id)).toBe(false);
    expect(published.lessons.some(({ id }) => id === lesson.id)).toBe(false);
    expect(pack.lessonReviewPackages?.find(({ lessonId }) => lessonId === lesson.id)
      ?.reviewDomains.every(({ status }) => status === 'pending')).toBe(true);
    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('uses one 260-pixel visual frame across all three animation candidates', () => {
    const samples = [
      {
        sceneId: 'handrub-palms',
        testID: 'hand-hygiene-art-handrub-palms',
        reference: HAND_HYGIENE_ASSET_REFERENCES.palms,
      },
      {
        sceneId: 'ppe-donning-gown',
        testID: 'ppe-animation-art-ppe-donning-gown',
        reference: PPE_DONNING_DOFFING_ASSET_REFERENCES.donningGown,
      },
      {
        sceneId: 'immediate-exposure-skin',
        testID: 'immediate-exposure-animation-art-immediate-exposure-skin',
        reference: IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES.skinResponse,
      },
    ];
    const palette = getAesThemePalette(getThemeColors(false));

    for (const sample of samples) {
      const definition = BUNDLED_ACADEMY_CONTENT.educationalAnimations?.flatMap((animation) => animation.scenes)
        .find((scene) => scene.id === sample.sceneId);
      if (!definition) throw new Error(`Missing animation scene ${sample.sceneId}.`);
      const Asset = ACADEMY_EDUCATIONAL_ANIMATION_ASSETS[sample.reference];
      if (!Asset) throw new Error(`Missing animation asset ${sample.reference}.`);
      const rendered = render(React.createElement(Asset, {
        scene: definition,
        palette,
        playbackState: 'idle',
        replayToken: 0,
        reducedMotion: true,
      }));
      const frame = rendered.UNSAFE_root.findAllByProps({ testID: sample.testID })[0];
      const style = StyleSheet.flatten(frame.props.style);
      expect(style.height ?? style.minHeight).toBeGreaterThanOrEqual(260);
      rendered.unmount();
    }
  });

  it('keeps the immediate-exposure candidate under review and source-bounded', () => {
    const definition = BUNDLED_ACADEMY_CONTENT.educationalAnimations?.find(({ id }) =>
      id === 'animation-immediate-exposure-response');
    const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(({ id }) =>
      id === 'lesson-immediate-exposure-response');
    if (!definition || !lesson) throw new Error('Expected the immediate-exposure candidate.');

    expect(definition.status).toBe('under_clinical_review');
    expect(lesson.status).toBe('under_clinical_review');
    expect(definition.scenes.map(({ id }) => id)).toEqual([
      'immediate-exposure-recognize',
      'immediate-exposure-skin',
      'immediate-exposure-eye-mucosal',
      'immediate-exposure-avoid-actions',
      'immediate-exposure-professional-handoff',
    ]);
    expect(definition.scenes.every((scene) =>
      scene.clinicalReviewStatus === 'pending' &&
      scene.sourceReferenceIds?.includes('source-guide-national-aes-2025') &&
      ['fr', 'en', 'ar'].every((locale) =>
        Boolean(scene.label[locale as AcademyLocale]) &&
        Boolean(scene.explanation[locale as AcademyLocale]) &&
        Boolean(scene.altText[locale as AcademyLocale])))).toBe(true);
    expect(Object.values(IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES)
      .every((reference: string) => Boolean(ACADEMY_EDUCATIONAL_ANIMATION_ASSETS[reference]))).toBe(true);
    expect(loadPublishedAcademyContent(BUNDLED_ACADEMY_CONTENT).pack.educationalAnimations
      ?.some(({ id }) => id === definition.id)).toBe(false);
  });

  it('renders each immediate-exposure scene with source-bounded local artwork landmarks', () => {
    const definition = BUNDLED_ACADEMY_CONTENT.educationalAnimations?.find(({ id }) =>
      id === 'animation-immediate-exposure-response');
    if (!definition) throw new Error('Expected the immediate-exposure candidate.');

    const landmarks: Readonly<Record<string, string[]>> = {
      'immediate-exposure-recognize': ['exposure-recognition-states', 'percutaneous-exposure-state', 'mucosal-exposure-state'],
      'immediate-exposure-skin': [
        'skin-response-states',
        'running-water-and-soap',
        'skin-rinsed-and-dried-neutral',
        'no-squeezing-or-touring',
      ],
      'immediate-exposure-eye-mucosal': ['eye-mucosal-response-states', 'abundant-rinse-no-antiseptic', 'no-eye-antiseptic'],
      'immediate-exposure-avoid-actions': [
        'prohibited-actions-states',
        'prohibited-squeeze-wound',
        'prohibited-suck-wound',
        'prohibited-tourniquet',
      ],
      'immediate-exposure-professional-handoff': ['professional-handoff-states', 'prompt-professional-evaluation-state'],
    };
    const palette = getAesThemePalette(getThemeColors(false));

    for (const scene of definition.scenes) {
      const Asset = ACADEMY_EDUCATIONAL_ANIMATION_ASSETS[scene.assetReference];
      if (!Asset) throw new Error(`Missing registered immediate-exposure asset for ${scene.id}.`);
      const rendered = render(React.createElement(Asset, {
        scene,
        palette,
        playbackState: 'idle',
        replayToken: 0,
        reducedMotion: true,
      }));
      expect(rendered.UNSAFE_root.findAllByProps({
        testID: `immediate-exposure-animation-art-${scene.id}`,
      })).not.toHaveLength(0);
      for (const landmark of landmarks[scene.id] ?? []) {
        expect(rendered.UNSAFE_root.findAllByProps({ testID: landmark })).not.toHaveLength(0);
      }
      rendered.unmount();
    }
  });

  it('renders each PPE scene with its action-specific local artwork landmarks', () => {
    const definition = BUNDLED_ACADEMY_CONTENT.educationalAnimations?.find(({ id }) =>
      id === 'animation-ppe-donning-doffing-cdc-example-1');
    if (!definition) throw new Error('Expected the PPE animation candidate.');

    const landmarks: Readonly<Record<string, string[]>> = {
      'ppe-donning-gown': ['gown-fastening-bows'],
      'ppe-donning-mask': [
        'mask-donning-state-bands-held',
        'mask-head-neck-bands',
        'mask-free-band-ends',
        'mask-donning-state-fastened',
        'mask-nose-chin-coverage',
      ],
      'ppe-donning-eye-protection': ['goggles-held-at-side-arms', 'goggles-fingers-adjust-side-arms'],
      'ppe-donning-gloves': ['fingers-pull-glove-cuff-over-sleeve', 'glove-cuff-over-gown-cuff'],
      'ppe-doffing-first-glove': [
        'target-glove-palm',
        'glove-palm-creases',
        'gloved-hand-grasps-opposite-glove-palm',
        'first-glove-peeled-state',
      ],
      'ppe-doffing-second-glove': ['bare-fingers-under-glove-cuff', 'two-inside-out-gloves'],
      'ppe-doffing-eye-protection': ['hands-grip-rear-side-arms', 'goggle-front-surface-pattern'],
      'ppe-doffing-gown': [
        'gown-inside-only-away-from-body',
        'gown-hands-contact-inside',
        'gown-turned-inward-bundle',
        'gown-bundle-holding-hands',
      ],
      'ppe-doffing-mask': [
        'hands-grip-mask-bands',
        'mask-removal-state-lower-band',
        'mask-removal-state-upper-band',
        'mask-removal-state-held-by-bands',
      ],
      'ppe-doffing-hand-hygiene': ['ppe-removed-endpoint-no-method'],
    };
    const palette = getAesThemePalette(getThemeColors(false));

    for (const scene of definition.scenes) {
      const Asset = ACADEMY_EDUCATIONAL_ANIMATION_ASSETS[scene.assetReference];
      if (!Asset) throw new Error(`Missing registered PPE asset for ${scene.id}.`);
      const rendered = render(React.createElement(Asset, {
        scene,
        palette,
        playbackState: 'idle',
        replayToken: 0,
        reducedMotion: true,
      }));

      expect(rendered.UNSAFE_root.findAllByProps({
        testID: `ppe-animation-art-${scene.id}`,
      })).not.toHaveLength(0);
      for (const landmark of landmarks[scene.id] ?? []) {
        expect(rendered.UNSAFE_root.findAllByProps({ testID: landmark })).not.toHaveLength(0);
      }
      rendered.unmount();
    }
  });

  it('renders local assets, follows authored order, and supports previous/next navigation', () => {
    const animation = makeAnimation('animation-renderer');
    const assets = Object.fromEntries(
      animation.scenes.map((scene) => [scene.assetReference, VectorAsset]),
    );
    renderAnimation(animation, 'light', assets);

    expect(screen.getByTestId('vector-asset-animation-renderer-scene-first')).toBeTruthy();
    expect(screen.getByTestId('animation-renderer-step-count').props.children).toBe('Étape 1 sur 2');
    expect(screen.getByTestId('animation-renderer-previous').props.accessibilityState.disabled).toBe(true);
    expect(StyleSheet.flatten(screen.getByTestId('animation-renderer-next').props.style).minHeight)
      .toBeGreaterThanOrEqual(48);
    fireEvent.press(screen.getByTestId('animation-renderer-next'));
    expect(screen.getByTestId('vector-asset-animation-renderer-scene-second')).toBeTruthy();
    expect(screen.getByText('Forme suivante')).toBeTruthy();
    expect(screen.getByText('Qu’est-ce qui a changé ?')).toBeTruthy();
    fireEvent.press(screen.getByTestId('animation-renderer-previous'));
    expect(screen.getByText('Forme initiale')).toBeTruthy();
  });

  it('falls back accessibly when a bundled asset is missing', () => {
    renderAnimation();
    expect(screen.getByTestId('animation-renderer-missing-asset')).toBeTruthy();
    expect(screen.getByLabelText('Carré bleu au centre.')).toBeTruthy();
    expect(screen.getByText(t('academy.educationalAnimation.visualUnavailable', 'fr'))).toBeTruthy();
  });

  it('does not render an approved-but-unpublished animation even when its local asset resolves', () => {
    const animation = makeAnimation('animation-approved', 'approved');
    const assets = Object.fromEntries(
      animation.scenes.map((scene) => [scene.assetReference, VectorAsset]),
    );
    renderAnimation(animation, 'light', assets);
    expect(screen.getByTestId('animation-renderer-unavailable')).toBeTruthy();
    expect(screen.queryByTestId('vector-asset-animation-approved-scene-first')).toBeNull();
  });

  it('uses only bundled asset references and makes no network requests', () => {
    const originalFetch = global.fetch;
    const fetchMock = jest.fn();
    global.fetch = fetchMock;
    try {
      renderAnimation();
      fireEvent.press(screen.getByTestId('animation-renderer-next'));
      expect(fetchMock).not.toHaveBeenCalled();
      expect(makeAnimation('animation-offline').scenes.every(({ assetReference }) =>
        assetReference.startsWith('bundled://'))).toBe(true);
    } finally {
      global.fetch = originalFetch;
    }
  });

  it('animates only on learner request and supports pause, resume, replay, and manual navigation', () => {
    const animation = makeAnimation('animation-controls');
    const assets = Object.fromEntries(
      animation.scenes.map((scene) => [scene.assetReference, VectorAsset]),
    );
    renderAnimation(animation, 'light', assets);
    expect(screen.getByTestId('vector-asset-animation-controls-scene-first').props.accessibilityLabel)
      .toBe('idle:0');
    fireEvent.press(screen.getByTestId('animation-renderer-play-pause'));
    expect(screen.getByTestId('vector-asset-animation-controls-scene-first').props.accessibilityLabel)
      .toBe('playing:0');
    fireEvent.press(screen.getByTestId('animation-renderer-play-pause'));
    expect(screen.getByText(t('academy.educationalAnimation.resume', 'fr'))).toBeTruthy();
    expect(screen.getByTestId('vector-asset-animation-controls-scene-first').props.accessibilityLabel)
      .toBe('paused:0');
    fireEvent.press(screen.getByTestId('animation-renderer-play-pause'));
    expect(screen.getByTestId('vector-asset-animation-controls-scene-first').props.accessibilityLabel)
      .toBe('playing:0');
    fireEvent.press(screen.getByTestId('animation-renderer-next'));
    expect(screen.getByTestId('vector-asset-animation-controls-scene-second').props.accessibilityLabel)
      .toBe('idle:0');
    fireEvent.press(screen.getByTestId('animation-renderer-replay'));
    expect(screen.getByTestId('vector-asset-animation-controls-scene-first').props.accessibilityLabel)
      .toBe('playing:1');
  });

  it('pauses motion on app background and removes the app-state listener on unmount', () => {
    let appStateListener: ((state: AppStateStatus) => void) | undefined;
    const remove = jest.fn();
    jest.spyOn(AppState, 'addEventListener').mockImplementation((_event, listener) => {
      appStateListener = listener;
      return { remove };
    });
    const animation = makeAnimation('animation-interruption');
    const assets = Object.fromEntries(
      animation.scenes.map((scene) => [scene.assetReference, VectorAsset]),
    );
    const rendered = renderAnimation(animation, 'light', assets);
    fireEvent.press(screen.getByTestId('animation-renderer-play-pause'));
    act(() => appStateListener?.('background'));
    expect(screen.getByTestId('vector-asset-animation-interruption-scene-first')
      .props.accessibilityLabel).toBe('paused:0');
    rendered.unmount();
    expect(remove).toHaveBeenCalledTimes(1);
  });

  it('cancels bundled vector motion when paused or unmounted', () => {
    const cancelSpy = jest.spyOn(Reanimated, 'cancelAnimation');
    const animation: AcademyEducationalAnimation = {
      ...makeAnimation('animation-vector-cleanup'),
      scenes: makeAnimation('animation-vector-cleanup').scenes.map((scene, index) => ({
        ...scene,
        id: index === 0 ? 'handrub-palms' : 'handrub-dorsum',
        assetReference: index === 0
          ? HAND_HYGIENE_ASSET_REFERENCES.palms
          : HAND_HYGIENE_ASSET_REFERENCES.dorsum,
      })),
    };
    const rendered = renderAnimation(animation, 'light', ACADEMY_EDUCATIONAL_ANIMATION_ASSETS);
    fireEvent.press(screen.getByTestId('animation-renderer-play-pause'));
    fireEvent.press(screen.getByTestId('animation-renderer-play-pause'));
    expect(cancelSpy).toHaveBeenCalled();
    rendered.unmount();
    expect(cancelSpy).toHaveBeenCalled();
    cancelSpy.mockRestore();
  });

  it('localizes controls in FR/EN/AR and reverses directional controls in RTL', () => {
    for (const locale of ['fr', 'en', 'ar'] as AcademyLocale[]) {
      setLocale(locale);
      const rendered = renderAnimation();
      expect(rendered.getByText(t('academy.educationalAnimation.next', locale))).toBeTruthy();
      expect(rendered.getByText(t('academy.educationalAnimation.play', locale))).toBeTruthy();
      rendered.unmount();
    }

    setLocale('ar');
    renderAnimation();
    expect(StyleSheet.flatten(screen.getByTestId('animation-renderer-navigation-controls').props.style)
      .flexDirection).toBe('row-reverse');
  });

  it('uses the existing light and dark theme palettes', () => {
    for (const mode of ['light', 'dark'] as const) {
      const rendered = renderAnimation(makeAnimation('animation-theme'), mode);
      const expected = getAesThemePalette(getThemeColors(mode === 'dark')).surface;
      expect(StyleSheet.flatten(rendered.getByTestId('animation-renderer').props.style).backgroundColor)
        .toBe(expected);
      rendered.unmount();
    }
  });

  it('registers six bundled vector scenes and keeps artwork orientation independent of RTL', () => {
    const animation = BUNDLED_ACADEMY_CONTENT.educationalAnimations?.[0];
    if (!animation) throw new Error('Expected the hand-hygiene animation definition.');
    const displayedAnimation = { ...animation, status: 'published' as const };
    const artReference = HAND_HYGIENE_ASSET_REFERENCES.palms;
    expect(Object.keys(ACADEMY_EDUCATIONAL_ANIMATION_ASSETS)).toHaveLength(21);

    setLocale('fr');
    const french = renderAnimation(displayedAnimation, 'light', ACADEMY_EDUCATIONAL_ANIMATION_ASSETS);
    const frenchArt = screen.getByTestId('hand-hygiene-art-handrub-palms').props;
    french.unmount();

    setLocale('ar');
    const arabic = renderAnimation(displayedAnimation, 'light', ACADEMY_EDUCATIONAL_ANIMATION_ASSETS);
    const arabicArt = screen.getByTestId('hand-hygiene-art-handrub-palms').props;
    expect(ACADEMY_EDUCATIONAL_ANIMATION_ASSETS[artReference]).toBeDefined();
    expect(arabicArt.style).toEqual(frenchArt.style);
    expect(StyleSheet.flatten(screen.getByTestId('animation-renderer-navigation-controls').props.style)
      .flexDirection)
      .toBe('row-reverse');
    arabic.unmount();
  });

  it('uses a manual static alternative when reduced motion is enabled', () => {
    mockReducedMotion = true;
    renderAnimation();
    expect(screen.getByTestId('animation-renderer-reduced-motion')).toBeTruthy();
    expect(screen.queryByTestId('animation-renderer-play-pause')).toBeNull();
    fireEvent.press(screen.getByTestId('animation-renderer-next'));
    expect(screen.getByText('Forme suivante')).toBeTruthy();
  });

  it('does not mutate Academy progress or P22 favorites when scenes are viewed', () => {
    const progressBefore = useAcademyProgressStore.getState().byContentVersion;
    const favoritesBefore = useAcademyFavoritesStore.getState().favorites;
    renderAnimation();
    fireEvent.press(screen.getByTestId('animation-renderer-next'));
    fireEvent.press(screen.getByTestId('animation-renderer-previous'));
    expect(useAcademyProgressStore.getState().byContentVersion).toBe(progressBefore);
    expect(useAcademyFavoritesStore.getState().favorites).toBe(favoritesBefore);
  });

  it('adds published animation text to the local published lesson search index', () => {
    const pack = makePack();
    const index = buildAcademySearchIndex(pack, 'en');
    expect(searchAcademyIndex(index, 'blue circle').map(({ stableId }) => stableId))
      .toContain('lesson:lesson-animation');
  });
});
