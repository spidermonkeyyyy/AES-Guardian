import AsyncStorage from '@react-native-async-storage/async-storage';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { loadBundledAcademy, loadPublishedAcademyContent } from '../loader';
import {
  ACADEMY_RELEASE_LOCALES,
  filterActiveAcademyContent,
  isAcademyReleaseLocale,
  validateAcademyContent,
} from '../validation';
import {
  getPublishedEligibleAcademyLessons,
  getPublishedModuleLessons,
  isPublishedLessonAccessible,
  localizedAcademyText,
} from '../usePublishedAcademy';
import { buildAcademySearchIndex } from '../search-index';
import { getPublishedRelatedGlossaryLessons } from '../glossary';
import { selectNextLearningStep } from '../learning-orchestrator';
import { getVisibleAcademyFavorites } from '../favorite-eligibility';
import { getPracticeEligibleQuestions } from '../practice';
import { buildPublishedSourceEvidenceEntries } from '../screens/AcademyReferencesScreen';
import { isRenderableActivity } from '../activities/activity-utils';
import {
  EMPTY_ACADEMY_PROGRESS,
  getAcademyProgressContentKey,
  useAcademyProgressStore,
} from '../learner-progress';
import type { AcademyContentPack, AcademyLesson, PublicationReviewEvidence, ReviewEvidenceCategory } from '../types';

const evidence = (categories: ReviewEvidenceCategory[]): PublicationReviewEvidence[] =>
  categories.map((category) => ({
    category,
    reviewerReference: `B13-TEST-${category.toUpperCase()}`,
    reviewedAt: '2026-12-14',
    contentVersion: '1.0.0',
    status: 'approved',
  }));

describe('B13 Academy loader and schema infrastructure', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useAcademyProgressStore.getState().clearSession();
  });

  it('enforces P6-OQ-021 parent-module publication integrity across every production path while preserving raw source content', () => {
    const rawLesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) => item.id === 'lesson-active-retrieval');
    const rawParent = BUNDLED_ACADEMY_CONTENT.modules.find((item) => item.id === 'module-understand-aes');
    expect(rawLesson?.status).toBe('under_clinical_review');
    expect(rawLesson?.curriculumScope).toBe('supplementary');
    expect(rawParent?.status).toBe('draft');

    // Validation succeeds on bundled pack without deleting lesson-active-retrieval
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);

    // Active filter and production loaders block children of non-published parent modules
    const filtered = filterActiveAcademyContent(BUNDLED_ACADEMY_CONTENT);
    expect(filtered.modules).toEqual([]);
    expect(filtered.lessons).toEqual([]);
    expect(filtered.activities).toEqual([]);
    expect(filtered.objectives).toEqual([]);
    expect(filtered.supplementaryLessonIds).toEqual([]);
    expect(filtered.sourceReferences).toEqual([]);

    const loaded = loadBundledAcademy({ locale: 'fr' });
    expect(loaded.pack.lessons).toEqual([]);
    expect(loaded.pack.activities).toEqual([]);
    expect(loaded.pack.objectives).toEqual([]);
    expect(loaded.pack.supplementaryLessonIds).toEqual([]);

    // Direct production helper checks fail closed against raw BUNDLED_ACADEMY_CONTENT
    expect(isPublishedLessonAccessible(BUNDLED_ACADEMY_CONTENT, rawLesson!)).toBe(false);
    expect(getPublishedModuleLessons(rawParent!, BUNDLED_ACADEMY_CONTENT.lessons)).toEqual([]);
    expect(getPublishedEligibleAcademyLessons(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(buildAcademySearchIndex(BUNDLED_ACADEMY_CONTENT, 'fr')).toEqual([]);
    expect(getPracticeEligibleQuestions(BUNDLED_ACADEMY_CONTENT, 'fr')).toEqual([]);
    expect(
      getVisibleAcademyFavorites(
        BUNDLED_ACADEMY_CONTENT,
        [{ type: 'lesson', id: 'lesson-active-retrieval', moduleId: 'module-understand-aes', lastTouchedOrder: 1 }],
        'fr',
      ),
    ).toEqual([]);
    expect(
      selectNextLearningStep({
        pack: BUNDLED_ACADEMY_CONTENT,
        lesson: rawLesson!,
        progressContentKey: getAcademyProgressContentKey(BUNDLED_ACADEMY_CONTENT.id, BUNDLED_ACADEMY_CONTENT.version),
        progress: EMPTY_ACADEMY_PROGRESS,
        nowIso: '2026-12-14T10:00:00.000Z',
      }),
    ).toBeNull();
    expect(
      getPublishedRelatedGlossaryLessons(
        BUNDLED_ACADEMY_CONTENT,
        {
          id: 'test-term',
          term: { fr: 'Test', ar: 'اختبار' },
          definition: { fr: 'Définition', ar: 'تعريف' },
          status: 'published',
          relatedLessonIds: ['lesson-active-retrieval'],
        },
        'fr',
      ),
    ).toEqual([]);
    const refs = buildPublishedSourceEvidenceEntries(BUNDLED_ACADEMY_CONTENT, 'fr');
    expect(refs.every((entry) => entry.relatedLessons.length === 0)).toBe(true);
  });

  it('keeps the lesson inaccessible in draft, clinical-review, and approved parent states', () => {
    for (const parentStatus of ['draft', 'under_clinical_review', 'approved'] as const) {
      const pack: AcademyContentPack = {
        ...BUNDLED_ACADEMY_CONTENT,
        modules: BUNDLED_ACADEMY_CONTENT.modules.map((module) =>
          module.id === 'module-understand-aes'
            ? {
                ...module,
                status: parentStatus,
                contentCategory: 'educational' as const,
                review: {
                  version: '1.0.0',
                  publicationEvidence: evidence([
                    'technical',
                    'editorial',
                    'bilingual_linguistic',
                    'nursing_educational',
                  ]),
                },
              }
            : module),
      };
      const lesson = pack.lessons.find((item) => item.id === 'lesson-active-retrieval');
      expect(lesson?.status).not.toBe('published');
      expect(isPublishedLessonAccessible(pack, lesson!)).toBe(false);
      expect(loadPublishedAcademyContent(pack, { locale: 'fr' }).pack.lessons).toEqual([]);
    }
  });

  it('unlocks a published supplementary lesson only once its parent module and lesson reach published status', () => {
    const publishedParentId = 'module-supplementary-published';
    const withPublishedParent: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      modules: [
        ...BUNDLED_ACADEMY_CONTENT.modules,
        {
          id: publishedParentId,
          title: { fr: 'Méthode d’apprentissage', ar: 'منهجية التعلم' },
          description: { fr: 'Module parent publié synthétique.', ar: 'وحدة أب منشورة.' },
          learningObjectives: [],
          objectiveIds: ['objective-active-retrieval'],
          lessonIds: [],
          plannedLessonIds: [],
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: '1.0.0',
            publicationEvidence: evidence([
              'technical',
              'editorial',
              'bilingual_linguistic',
              'nursing_educational',
            ]),
          },
        },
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
    const loaded = loadPublishedAcademyContent(withPublishedParent, { locale: 'fr' });
    expect(loaded.modules.map((m) => m.id)).toEqual([publishedParentId]);
    expect(loaded.pack.lessons.map((l) => l.id)).toEqual(['lesson-active-retrieval']);
    expect(loaded.pack.supplementaryLessonIds).toEqual(['lesson-active-retrieval']);
  });

  it('keeps all three P25 image_hotspot activities orphaned, unattached, and excluded from active loading', () => {
    const orphanIds = [
      'activity-p25-hand-rub-palm',
      'activity-p25-ppe-cuff',
      'activity-p25-exposure-wash',
    ];
    for (const orphanId of orphanIds) {
      const activity = BUNDLED_ACADEMY_CONTENT.activities.find((item) => item.id === orphanId);
      expect(activity?.type).toBe('image_hotspot');
      expect(activity?.status).toBe('under_clinical_review');
      expect(BUNDLED_ACADEMY_CONTENT.lessons.some((lesson) => lesson.activityIds.includes(orphanId))).toBe(false);
    }

    const tamperedPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    tamperedPack.lessons[0] = {
      ...tamperedPack.lessons[0],
      activityIds: [...tamperedPack.lessons[0].activityIds, orphanIds[0]],
    };
    expect(validateAcademyContent(tamperedPack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining(`cannot attach orphaned P25 hotspot activity ${orphanIds[0]}`),
      ]),
    );
  });

  it('enforces P6-OQ-026 FR/AR release locale scope, treats English as deferred, and blocks silent French substitution', () => {
    expect(ACADEMY_RELEASE_LOCALES).toEqual(['fr', 'ar']);
    expect(isAcademyReleaseLocale('fr')).toBe(true);
    expect(isAcademyReleaseLocale('ar')).toBe(true);
    expect(isAcademyReleaseLocale('en')).toBe(false);
    expect(BUNDLED_ACADEMY_CONTENT.supportedLocales).toEqual(['fr', 'ar']);

    // Production loader defers English cleanly when EN is not enabled on the bundled pack
    const enResult = loadBundledAcademy({ locale: 'en' });
    expect(enResult.localeDeferred).toBe(true);
    expect(enResult.releaseLocales).toEqual(['fr', 'ar']);
    expect(enResult.modules).toEqual([]);
    expect(enResult.pack.lessons).toEqual([]);
    expect(enResult.warnings[0]).toContain('deferred');

    // Missing Arabic never silently falls back to French
    expect(localizedAcademyText({ fr: 'Contenu clinique', en: 'Clinical content' }, 'ar')).toBeUndefined();
    const missingArabicActivity = BUNDLED_ACADEMY_CONTENT.activities.find((a) => a.id === 'activity-active-retrieval');
    if (!missingArabicActivity || missingArabicActivity.type !== 'mcq') {
      throw new Error('Expected activity-active-retrieval fixture.');
    }
    const noArabicMcq = {
      ...missingArabicActivity,
      prompt: { fr: 'Question clinique' },
    };
    expect(isRenderableActivity(noArabicMcq, 'ar')).toBe(false);

    // Schema validator accepts FR+AR-only pack when English is omitted
    const frArPack: AcademyContentPack = {
      id: 'fr-ar-pack',
      version: '1.0.0',
      supportedLocales: ['fr', 'ar'],
      status: 'published',
      review: { version: '1.0.0', publicationEvidence: evidence(['technical']) },
      modules: [
        {
          id: 'mod-fr-ar',
          title: { fr: 'Unité', ar: 'وحدة' },
          description: { fr: 'Description', ar: 'وصف' },
          learningObjectives: [],
          lessonIds: ['les-fr-ar'],
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: '1.0.0',
            publicationEvidence: evidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
          },
        },
      ],
      lessons: [
        {
          id: 'les-fr-ar',
          moduleId: 'mod-fr-ar',
          title: { fr: 'Leçon', ar: 'درس' },
          learningObjectives: [],
          sections: [],
          activityIds: [],
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: '1.0.0',
            publicationEvidence: evidence(['technical', 'editorial', 'bilingual_linguistic', 'nursing_educational']),
          },
        } as AcademyLesson,
      ],
      activities: [],
    };
    expect(validateAcademyContent(frArPack)).toEqual([]);
    const frArLoaded = loadPublishedAcademyContent(frArPack, { locale: 'ar' });
    expect(frArLoaded.localeDeferred).toBe(false);
    expect(frArLoaded.pack.lessons.map((l) => l.id)).toEqual(['les-fr-ar']);
  });

  it('rejects duplicate module/lesson references and padded IDs during schema validation', () => {
    const broken = structuredClone(BUNDLED_ACADEMY_CONTENT);
    broken.modules[0].lessonIds.push(broken.modules[0].lessonIds[0]);
    const retrieval = broken.lessons.find((l) => l.id === 'lesson-active-retrieval');
    if (retrieval) retrieval.activityIds.push(retrieval.activityIds[0]);
    broken.lessons[0].id = ` ${broken.lessons[0].id}`;

    const issues = validateAcademyContent(broken);
    expect(issues).toEqual(
      expect.arrayContaining([
        expect.stringContaining('duplicate lessonId'),
        expect.stringContaining('duplicate activityId'),
        expect.stringContaining('leading or trailing whitespace'),
      ]),
    );
  });

  it('keeps Academy learner progress strictly in-memory without AsyncStorage persistence', async () => {
    const contentKey = getAcademyProgressContentKey('sanad-academy', '1.0.0');
    useAcademyProgressStore.getState().markLessonOpened(contentKey, 'lesson-active-retrieval');
    useAcademyProgressStore.getState().markActivityCompleted(contentKey, 'activity-active-retrieval', 'correct');
    expect(useAcademyProgressStore.getState().byContentVersion[contentKey]?.openedLessonIds).toEqual([
      'lesson-active-retrieval',
    ]);
    expect(await AsyncStorage.getAllKeys()).toEqual([]);

    useAcademyProgressStore.getState().clearSession();
    expect(useAcademyProgressStore.getState().byContentVersion).toEqual({});
  });

  it('rejects orphaned published sections, activities, or objectives under unpublished parents', () => {
    const broken = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const targetLesson = broken.lessons.find((l) => l.id === 'lesson-active-retrieval');
    const targetActivity = broken.activities.find((a) => a.id === 'activity-active-retrieval');
    const targetObjective = broken.objectives?.find((o) => o.id === 'objective-active-retrieval');
    if (!targetLesson || !targetActivity || !targetObjective) {
      throw new Error('Expected lesson-active-retrieval fixture records.');
    }

    targetLesson.sections[0].status = 'published';
    targetActivity.status = 'published';
    targetObjective.status = 'published';

    const issues = validateAcademyContent(broken);
    expect(issues).toEqual(
      expect.arrayContaining([
        expect.stringContaining(`published section ${targetLesson.sections[0].id} requires a published parent lesson`),
        expect.stringContaining(`${targetActivity.id}: published activity requires a published parent lesson`),
        expect.stringContaining(`${targetObjective.id}: published objective requires a published parent module`),
        expect.stringContaining(`${targetObjective.id}: published objective requires a published parent lesson`),
      ]),
    );
  });
});
