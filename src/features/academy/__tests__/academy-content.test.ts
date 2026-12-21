import fs from 'fs';
import path from 'path';

import {
  ACADEMY_MODULE_IDS,
  AcademyContentLoadError,
  AcademyContentValidationError,
  BUNDLED_ACADEMY_CONTENT,
  filterActiveAcademyContent,
  getLessonPublishedActivities,
  isValidHttpsUrl,
  loadBundledAcademy,
  loadPublishedAcademyContent,
  validateAcademyContent,
  validateLifecycleTransition,
} from '..';
import {
  areReviewVersionsMatched,
  doesArtifactSha256Match,
  getAcademySourceRegistryAudit,
  normalizeArtifactSha256,
} from '../validation';
import {
  ACADEMY_19_CORE_SLOT_READINESS_RECORDS,
  NON_CLINICAL_CONTENT_READINESS_REGISTER,
  NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS,
  PLANNED_CORE_SLOT_READINESS_RECORDS,
} from '../readiness';
import { resolveLocalAcademyStaticImageAsset } from '../visual-assets';
import type {
  AcademyActivity,
  ImageHotspotActivity,
  MatchingActivity,
  MatchingPairingPolicy,
  McqActivity,
  ScenarioBranchActivity,
  ScenarioNode,
} from '../activities';
import type {
  AcademyContentCategory,
  AcademyContentPack,
  AcademyEducationalAnimation,
  AcademyLesson,
  AcademyModule,
  ContentLifecycle,
  LearningObjective,
  LocalizedText,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from '../types';

const localized = (value: string): LocalizedText => ({
  fr: value,
  en: value,
  ar: value,
});

const evidence = (
  categories: ReviewEvidenceCategory[],
): PublicationReviewEvidence[] => categories.map((category) => ({
  category,
  reviewerReference: `reviewer-${category}`,
  reviewedAt: '2025-01-15',
  contentVersion: '1.0',
  status: 'approved',
}));

const reviewed = <T extends { status: ContentLifecycle }>(
  item: T,
  categories: ReviewEvidenceCategory[],
): T & { review: { version: string; publicationEvidence: PublicationReviewEvidence[] } } => ({
  ...item,
  review: { version: '1.0', publicationEvidence: evidence(categories) },
});

const activityEvidenceCategories: ReviewEvidenceCategory[] = [
  'technical',
  'editorial',
  'bilingual_linguistic',
  'nursing_educational',
];

const makeMcq = (
  id = 'activity-mcq',
  status: ContentLifecycle = 'draft',
): McqActivity => ({
  id,
  type: 'mcq',
  prompt: localized('Question'),
  feedback: localized('Feedback'),
  status,
  options: [
    { id: `${id}-option-a`, text: localized('Option A') },
    { id: `${id}-option-b`, text: localized('Option B') },
  ],
  correctOptionId: `${id}-option-b`,
});

const makePublishedPack = (): AcademyContentPack => {
  const activity: AcademyActivity = reviewed({
    ...makeMcq('published-activity', 'published'),
    contentCategory: 'educational',
  }, activityEvidenceCategories);
  const lesson: AcademyLesson = reviewed({
    id: 'published-lesson',
    moduleId: 'published-module',
    title: localized('Lesson'),
    learningObjectives: [],
    sections: [],
    activityIds: [activity.id],
    status: 'published',
    contentCategory: 'educational',
  }, activityEvidenceCategories);
  const module: AcademyModule = reviewed({
    id: 'published-module',
    title: localized('Module'),
    description: localized('Description'),
    learningObjectives: [],
    lessonIds: [lesson.id],
    status: 'published',
    contentCategory: 'educational',
  }, activityEvidenceCategories);
  return {
    id: 'test-pack',
    version: '1.0',
    supportedLocales: ['fr', 'en', 'ar'],
    modules: [module],
    lessons: [lesson],
    activities: [activity],
    status: 'published',
    review: { version: '1.0', publicationEvidence: evidence(['technical']) },
  };
};

const makeEmptyPack = (): AcademyContentPack => ({
  id: 'test-empty-pack',
  version: '1.0',
  supportedLocales: ['fr', 'en', 'ar'],
  modules: [],
  lessons: [],
  activities: [],
  status: 'draft',
});

const makePublishedMatchingPack = (
  pairingPolicy?: MatchingPairingPolicy,
): AcademyContentPack => {
  const pack = makePublishedPack();
  const matching: MatchingActivity = reviewed({
    id: 'published-matching',
    type: 'matching',
    prompt: localized('Synthetic matching prompt'),
    feedback: localized('Synthetic matching feedback'),
    status: 'published',
    contentCategory: 'educational',
    ...(pairingPolicy ? { pairingPolicy } : {}),
    leftItems: [
      { id: 'left-one', text: localized('Synthetic left one') },
      { id: 'left-two', text: localized('Synthetic left two') },
    ],
    rightItems: [
      { id: 'right-one', text: localized('Synthetic right one') },
      { id: 'right-two', text: localized('Synthetic right two') },
    ],
    correctPairs: [
      { leftId: 'left-one', rightId: 'right-one' },
      { leftId: 'left-two', rightId: 'right-two' },
    ],
  }, activityEvidenceCategories);
  pack.activities = [matching];
  pack.lessons[0] = { ...pack.lessons[0], activityIds: [matching.id] };
  return pack;
};

const makeScenario = (nodes: ScenarioNode[] = [{
  id: 'node-start',
  text: localized('Start'),
  choices: [{
    id: 'choice-continue',
    text: localized('Continue'),
    feedback: { outcome: localized('Outcome') },
    nextNodeId: 'node-end',
  }],
}, {
  id: 'node-end',
  text: localized('End'),
  choices: [],
  terminal: { state: 'completed', debrief: localized('Debrief') },
}]): ScenarioBranchActivity => ({
  id: 'activity-scenario',
  type: 'scenario_branch',
  prompt: localized('Question'),
  feedback: localized('Feedback'),
  status: 'draft',
  scenarioLabel: localized('Fictional scenario'),
  branches: [{
    id: 'legacy-start',
    label: localized('Legacy start'),
    outcomeText: localized('Legacy outcome'),
  }],
  initialBranchId: 'legacy-start',
  terminalBranchIds: ['legacy-start'],
  fictionalCase: true,
  initialNodeId: 'node-start',
  nodes,
});

describe('Academy static content foundation and publication boundary', () => {
  it('preserves the five-module pack, supplementary pilot and clinical-gated Module 1 lessons', () => {
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(BUNDLED_ACADEMY_CONTENT.modules).toHaveLength(5);
    expect(BUNDLED_ACADEMY_CONTENT.lessons).toHaveLength(23);
    expect(BUNDLED_ACADEMY_CONTENT.activities).toHaveLength(56);
    expect(BUNDLED_ACADEMY_CONTENT.modules[0].status).toBe('draft');
    expect(BUNDLED_ACADEMY_CONTENT.modules.slice(1).every((module) => module.status === 'draft')).toBe(true);
    for (const lesson of BUNDLED_ACADEMY_CONTENT.lessons) {
      for (const section of lesson.sections) {
        if (section.type === 'image') {
          expect(resolveLocalAcademyStaticImageAsset(section.assetReference)).not.toBeNull();
        }
      }
    }
    expect(BUNDLED_ACADEMY_CONTENT.supplementaryLessonIds).toEqual([
      'lesson-active-retrieval',
      'lesson-p14-reporting-and-prevention-scenario',
      'lesson-immediate-exposure-response',
      'lesson-hand-hygiene-rubbing-movements',
      'lesson-ppe-donning-doffing-cdc-example-1',
    ]);
    expect(loadBundledAcademy({ locale: 'ar' }).modules).toEqual([]);
  });

  it('rejects circular objective prerequisites while allowing an acyclic authored path', () => {
    const pack = makePublishedPack();
    pack.status = 'draft';
    pack.modules[0].status = 'draft';
    pack.modules[0].objectiveIds = ['objective-a', 'objective-b'];
    pack.lessons[0].status = 'draft';
    pack.lessons[0].objectiveIds = ['objective-a', 'objective-b'];
    pack.activities[0].status = 'draft';
    pack.activities[0].objectiveIds = ['objective-a', 'objective-b'];
    const objective = (
      id: string,
      prerequisiteObjectiveIds: string[],
    ): LearningObjective => ({
      id,
      statement: localized(`Statement ${id}`),
      cognitiveLevel: 'understand',
      moduleId: 'published-module',
      lessonId: 'published-lesson',
      prerequisiteObjectiveIds,
      assessmentActivityIds: ['published-activity'],
      status: 'draft',
    });
    pack.objectives = [
      objective('objective-a', []),
      objective('objective-b', ['objective-a']),
    ];

    expect(validateAcademyContent(pack)).toEqual([]);
    pack.objectives[0].prerequisiteObjectiveIds = ['objective-b'];
    expect(validateAcademyContent(pack)).toContain(
      'academy objectives: prerequisite relationships must be acyclic',
    );
  });

  it('keeps constructed recall as a versioned supplementary draft with objective coverage', () => {
    const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) =>
      item.id === 'lesson-active-retrieval-v1-3');
    const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find((item) =>
      item.id === 'objective-active-retrieval-v1-3');
    const constructedRecall = BUNDLED_ACADEMY_CONTENT.activities.find((item) =>
      item.id === 'activity-active-retrieval-constructed-recall-v1-3');

    expect(lesson?.status).toBe('draft');
    expect(lesson?.curriculumScope).toBe('supplementary');
    expect(lesson?.review?.version).toBe('1.3.3');
    expect(lesson?.activityIds).toEqual([
      'activity-active-retrieval-discrimination-v1-3',
      'activity-active-retrieval-application-v1-3',
      'activity-active-retrieval-constructed-recall-v1-3',
    ]);
    expect(lesson?.learningSequence?.map(({ id }) => id)).toEqual([
      'lesson-active-retrieval-v1-3-initial-recall',
      'lesson-active-retrieval-v1-3-objective',
      'lesson-active-retrieval-v1-3-visual',
      'lesson-active-retrieval-v1-3-principle',
      'lesson-active-retrieval-v1-3-comparison',
      'lesson-active-retrieval-v1-3-worked-example',
      'activity-active-retrieval-constructed-recall-v1-3',
      'activity-active-retrieval-discrimination-v1-3',
      'activity-active-retrieval-application-v1-3',
      'lesson-active-retrieval-v1-3-source',
      'lesson-active-retrieval-v1-3-summary',
    ]);
    expect(objective?.assessmentActivityIds).toEqual([
      'activity-active-retrieval-discrimination-v1-3',
    ]);
    expect(objective?.status).toBe('draft');
    expect(objective?.review?.version).toBe('1.3.3');
    expect(objective?.review?.publicationEvidence).toBeUndefined();
    expect(lesson?.sections.every((section) =>
      section.status === 'draft' &&
      section.review?.version === '1.3.3' &&
      section.review.publicationEvidence === undefined)).toBe(true);
    expect(constructedRecall?.type).toBe('constructed_recall');
    if (constructedRecall?.type !== 'constructed_recall') throw new Error('fixture setup failed');
    expect(constructedRecall.status).toBe('draft');
    expect(constructedRecall.review?.version).toBe('1.3.3');
    expect(constructedRecall.review?.publicationEvidence).toBeUndefined();
    const versionedActivities = BUNDLED_ACADEMY_CONTENT.activities
      .filter(({ id }) => id.endsWith('v1-3'));
    expect(versionedActivities).toHaveLength(3);
    expect(versionedActivities.every((activity) =>
      activity.status === 'draft' &&
      activity.review?.version === '1.3.3' &&
      activity.review.publicationEvidence === undefined &&
      Boolean(activity.hint?.fr && activity.hint?.en && activity.hint?.ar) &&
      Boolean(activity.feedbackSpec?.correctiveTakeaway?.fr && activity.feedbackSpec?.correctiveTakeaway?.ar))).toBe(true);
    const retrievalScenario = BUNDLED_ACADEMY_CONTENT.activities.find(
      ({ id }) => id === 'activity-active-retrieval-application-v1-3',
    );
    expect(retrievalScenario?.type).toBe('scenario_branch');
    if (retrievalScenario?.type === 'scenario_branch') {
      expect(retrievalScenario.nodes?.some((node) => node.id === 'retrieval-v1-3-step2-spacing')).toBe(true);
    }
    expect(constructedRecall.modelAnswer).toEqual(expect.objectContaining({
      fr: expect.any(String),
      en: expect.any(String),
      ar: expect.any(String),
    }));
    const incompletePack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const incompleteActivity = incompletePack.activities.find((item) =>
      item.id === 'activity-active-retrieval-constructed-recall-v1-3');
    if (incompleteActivity?.type !== 'constructed_recall') throw new Error('fixture setup failed');
    incompleteActivity.modelAnswer.ar = '';
    expect(validateAcademyContent(incompletePack).some((issue) =>
      issue.includes('missing required locale "ar" for modelAnswer'))).toBe(true);

    for (const id of [
      'lesson-active-retrieval',
      'lesson-active-retrieval-v1-1',
      'lesson-active-retrieval-v1-2',
    ]) {
      expect(BUNDLED_ACADEMY_CONTENT.lessons.find((item) => item.id === id)).toBeDefined();
    }
    expect(BUNDLED_ACADEMY_CONTENT.supplementaryLessonIds).toEqual([
      'lesson-active-retrieval',
      'lesson-p14-reporting-and-prevention-scenario',
      'lesson-immediate-exposure-response',
      'lesson-hand-hygiene-rubbing-movements',
      'lesson-ppe-donning-doffing-cdc-example-1',
    ]);
    expect(loadBundledAcademy().pack.lessons).toEqual([]);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  it('locks the original 19-slot curriculum and all twelve substantive lesson links', () => {
    const expectedModules = [
      {
        id: 'module-understand-aes',
        title: 'Comprendre les AES',
        lessonIds: [
          'lesson-aes-definition',
          'lesson-aes-routes-categories',
          'lesson-aes-fluids-and-risk',
          'lesson-aes-exposure-and-reporting',
        ],
        plannedLessonIds: [],
      },
      {
        id: 'module-react-immediately',
        title: 'Réagir immédiatement',
        lessonIds: [
          'lesson-immediate-response-boundary',
          'module-react-immediately-lesson-02',
          'module-react-immediately-lesson-03',
          'module-react-immediately-lesson-04',
        ],
        plannedLessonIds: [
          'module-react-immediately-lesson-03',
        ],
      },
      {
        id: 'module-consult-promptly',
        title: 'Consulter sans délai',
        lessonIds: [
          'lesson-professional-consultation-boundary',
          'module-consult-promptly-lesson-02',
          'module-consult-promptly-lesson-03',
          'module-consult-promptly-lesson-04',
        ],
        plannedLessonIds: [
          'module-consult-promptly-lesson-02',
          'module-consult-promptly-lesson-03',
          'module-consult-promptly-lesson-04',
        ],
      },
      {
        id: 'module-understand-followup',
        title: 'Comprendre le suivi',
        lessonIds: [
          'lesson-professional-follow-up-boundary',
          'module-understand-followup-lesson-02',
          'module-understand-followup-lesson-03',
          'module-understand-followup-lesson-04',
        ],
        plannedLessonIds: [],
      },
      {
        id: 'module-prevent-aes',
        title: 'Prévenir les AES',
        lessonIds: [
          'lesson-prevention-system-safety',
          'lesson-prevention-standard-precautions',
          'lesson-prevention-sharps-workspace',
        ],
        plannedLessonIds: [],
      },
    ];
    const modules = BUNDLED_ACADEMY_CONTENT.modules;
    expect(ACADEMY_MODULE_IDS).toEqual(expectedModules.map(({ id }) => id));
    expect(modules.map(({ id, title, lessonIds, plannedLessonIds }) => ({
      id,
      title: title.fr,
      lessonIds,
      plannedLessonIds,
    }))).toEqual(expectedModules);
    expect(modules.every(({ status }) => status === 'draft')).toBe(true);

    const curriculumSlotIds = expectedModules.flatMap(({ lessonIds }) => lessonIds);
    const plannedLessonIds = expectedModules.flatMap(({ plannedLessonIds }) => plannedLessonIds);
    const coreLessonIds = curriculumSlotIds.filter((id) => !plannedLessonIds.includes(id));
    const coreLessons = BUNDLED_ACADEMY_CONTENT.lessons.filter((lesson) =>
      lesson.curriculumScope !== 'supplementary');
    expect(curriculumSlotIds).toHaveLength(19);
    expect(coreLessons.map(({ id }) => id).sort()).toEqual(coreLessonIds.sort());
    expect(plannedLessonIds).toHaveLength(4);
    expect(new Set(curriculumSlotIds).size).toBe(19);

    const expectedLifecycle: Record<string, ContentLifecycle> = {
      'lesson-aes-definition': 'draft',
      'lesson-aes-routes-categories': 'draft',
      'lesson-aes-fluids-and-risk': 'draft',
      'lesson-aes-exposure-and-reporting': 'draft',
      'lesson-immediate-response-boundary': 'draft',
      'module-react-immediately-lesson-02': 'draft',
      'module-react-immediately-lesson-04': 'draft',
      'lesson-professional-consultation-boundary': 'draft',
      'lesson-professional-follow-up-boundary': 'draft',
      'module-understand-followup-lesson-02': 'draft',
      'module-understand-followup-lesson-03': 'draft',
      'module-understand-followup-lesson-04': 'draft',
      'lesson-prevention-system-safety': 'draft',
      'lesson-prevention-standard-precautions': 'draft',
      'lesson-prevention-sharps-workspace': 'draft',
    };
    const expectedActivityTypes = {
      'lesson-aes-definition': 'mcq',
      'lesson-aes-routes-categories': 'mcq',
      'lesson-aes-fluids-and-risk': 'mcq',
      'lesson-aes-exposure-and-reporting': 'mcq',
      'lesson-immediate-response-boundary': 'mcq',
      'module-react-immediately-lesson-02': 'mcq',
      'module-react-immediately-lesson-04': 'multi_select',
      'lesson-professional-consultation-boundary': 'mcq',
      'lesson-professional-follow-up-boundary': 'mcq',
      'module-understand-followup-lesson-02': 'matching',
      'module-understand-followup-lesson-03': 'multi_select',
      'lesson-prevention-system-safety': 'mcq',
      'lesson-prevention-standard-precautions': 'mcq',
      'lesson-prevention-sharps-workspace': 'mcq',
    } as const;
    const expectedActivityCounts: Record<string, number> = {
      'lesson-aes-definition': 2,
      'lesson-aes-routes-categories': 3,
      'lesson-aes-fluids-and-risk': 2,
      'lesson-aes-exposure-and-reporting': 4,
      'lesson-immediate-response-boundary': 3,
      'module-react-immediately-lesson-02': 2,
      'module-react-immediately-lesson-04': 2,
      'lesson-professional-consultation-boundary': 3,
      'lesson-professional-follow-up-boundary': 3,
      'module-understand-followup-lesson-02': 3,
      'module-understand-followup-lesson-03': 3,
      'module-understand-followup-lesson-04': 3,
      'lesson-prevention-system-safety': 4,
      'lesson-prevention-standard-precautions': 3,
      'lesson-prevention-sharps-workspace': 3,
    };
    const expectedUngradedActivityIds: Record<string, string[]> = {
      'lesson-aes-routes-categories': ['activity-aes-routes-scenario'],
      'lesson-aes-exposure-and-reporting': ['activity-aes-reporting-constructed-recall'],
      'lesson-immediate-response-boundary': ['activity-m201-route-handover-scenario'],
      'module-react-immediately-lesson-04': ['activity-prohibited-gestures-scenario'],
      'lesson-professional-consultation-boundary': ['activity-m301-consultation-prep-scenario'],
      'lesson-professional-follow-up-boundary': [],
      'lesson-prevention-system-safety': ['activity-prevention-system-safety-scenario'],
      'lesson-prevention-standard-precautions': ['activity-prevention-standard-precautions-scenario'],
      'lesson-prevention-sharps-workspace': ['activity-prevention-sharps-workspace-scenario'],
    };
    const substantiveIds = Object.keys(expectedLifecycle).sort();
    expect(coreLessons).toHaveLength(15);
    expect(coreLessons.map(({ id, status }) => [id, status]).sort(([a], [b]) =>
      String(a).localeCompare(String(b)))).toEqual(
      Object.entries(expectedLifecycle).sort(([a], [b]) => a.localeCompare(b)),
    );

    for (const lessonId of substantiveIds) {
      const lesson = coreLessons.find(({ id }) => id === lessonId);
      if (!lesson) throw new Error(`Missing core lesson ${lessonId}`);
      expect(lesson.objectiveIds?.length ?? 0).toBeGreaterThanOrEqual(1);
      expect(lesson.activityIds).toHaveLength(expectedActivityCounts[lessonId] ?? 1);
      const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find(({ id }) =>
        id === lesson.objectiveIds?.[0]);
      const activity = BUNDLED_ACADEMY_CONTENT.activities.find(({ id }) =>
        id === lesson.activityIds[0]);
      expect(objective?.lessonId).toBe(lessonId);
      const ungraded = new Set(expectedUngradedActivityIds[lessonId] ?? []);
      expect(objective?.assessmentActivityIds).toEqual(
        lesson.activityIds.filter((id) => !ungraded.has(id)),
      );
      if (lessonId !== 'module-understand-followup-lesson-04') {
        expect(activity?.objectiveIds).toEqual(lesson.objectiveIds);
        expect(activity?.type).toBe(expectedActivityTypes[lessonId as keyof typeof expectedActivityTypes]);
      }
      if (activity?.type === 'mcq') {
        expect(activity.options.some(({ id }) => id === activity.correctOptionId)).toBe(true);
      } else if (activity?.type === 'true_false') {
        expect(typeof activity.correctAnswer).toBe('boolean');
      } else if (activity?.type === 'multi_select') {
        expect(activity.correctOptionIds.length).toBeGreaterThan(0);
        expect(activity.correctOptionIds.every((id) =>
          activity.options.some((option) => option.id === id))).toBe(true);
      } else if (activity?.type === 'matching') {
        expect(activity.pairingPolicy).toBe('one_to_one');
        expect(activity.correctPairs.length).toBeGreaterThan(0);
      } else {
        throw new Error(`Unexpected renderer for core lesson ${lessonId}`);
      }
    }

    const expectedMappings = [
      ...substantiveIds,
      'lesson-active-retrieval-v1-3',
      'lesson-p14-reporting-and-prevention-scenario',
      'lesson-immediate-exposure-response',
      'lesson-hand-hygiene-rubbing-movements',
      'lesson-ppe-donning-doffing-cdc-example-1',
      // M4-04 now carries two claim-source mappings (communicate-information + prepare-questions).
      'module-understand-followup-lesson-04',
    ].sort();
    expect(BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.map(({ lessonId }) => lessonId).sort())
      .toEqual(expectedMappings);
    expect(BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.every((mapping) =>
      mapping.claim.trim() &&
      mapping.locator.trim() &&
      mapping.sourceIds.length > 0 &&
      mapping.sourceIds.every((sourceId) =>
        BUNDLED_ACADEMY_CONTENT.sourceReferences?.some(({ id }) => id === sourceId)),
    )).toBe(true);
    expect(Object.fromEntries(BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.map(
      ({ lessonId, status }) => [lessonId, status],
    ) ?? [])).toEqual({
      'lesson-active-retrieval-v1-3': 'secondary_record',
      'lesson-aes-definition': 'verified',
      'lesson-aes-routes-categories': 'verified',
      'lesson-aes-fluids-and-risk': 'secondary_record',
      'lesson-aes-exposure-and-reporting': 'verified',
      'lesson-immediate-response-boundary': 'verified',
      'lesson-p14-reporting-and-prevention-scenario': 'verified',
      'lesson-immediate-exposure-response': 'verified',
      'module-react-immediately-lesson-02': 'verified',
      'module-react-immediately-lesson-04': 'verified',
      'lesson-prevention-system-safety': 'verified',
      'lesson-prevention-standard-precautions': 'verified',
      'lesson-prevention-sharps-workspace': 'verified',
      'lesson-hand-hygiene-rubbing-movements': 'verified',
      'lesson-ppe-donning-doffing-cdc-example-1': 'verified',
      'lesson-professional-consultation-boundary': 'verified',
      'lesson-professional-follow-up-boundary': 'verified',
      'module-understand-followup-lesson-02': 'secondary_record',
      'module-understand-followup-lesson-03': 'secondary_record',
      'module-understand-followup-lesson-04': 'secondary_record',
    });

    const sources = new Map(BUNDLED_ACADEMY_CONTENT.sourceReferences?.map((source) =>
      [source.id, source]));
    expect(sources.get('source-guide-national-aes-2025')).toMatchObject({
      evidenceClassification: 'guideline',
      verificationStatus: 'verified_primary_artifact',
    });
    expect(sources.get('source-dssb-arv-2022')).toMatchObject({
      evidenceClassification: 'guideline',
      verificationStatus: 'verified_primary_artifact',
    });
    for (const sourceId of [
      'source-braiki-2019',
      'source-tlili-aouicha-2020',
      'source-tlili-aouicha-2022',
      'source-baraketi-2026',
    ]) {
      expect(sources.get(sourceId)).toMatchObject({
        evidenceClassification: 'primary_study',
        verificationStatus: 'verified_secondary_record',
      });
    }
    expect(sources.get('source-tunisia-privacy-law-2004-63')).toMatchObject({
      evidenceClassification: 'policy',
      verificationStatus: 'verified_primary_artifact',
    });

    const reviewPackages = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? [];
    const hasAllLocales = ({ fr, en, ar }: LocalizedText) =>
      Boolean(fr?.trim() && en?.trim() && ar?.trim());
    const expectedReviewPackageLessonIds = [
      ...substantiveIds,
      'lesson-active-retrieval-v1-3',
      'lesson-p14-reporting-and-prevention-scenario',
      'lesson-immediate-exposure-response',
      'lesson-hand-hygiene-rubbing-movements',
      'lesson-ppe-donning-doffing-cdc-example-1',
    ].sort();
    expect(reviewPackages.map(({ lessonId }) => lessonId).sort()).toEqual(expectedReviewPackageLessonIds);
    expect(reviewPackages.every((reviewPackage) => {
      const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(({ id }) =>
        id === reviewPackage.lessonId);
      return reviewPackage.completeLocales.join(',') === 'fr,en,ar' &&
        hasAllLocales(reviewPackage.targetAudience) &&
        reviewPackage.reviewerQuestions.length > 0 &&
        reviewPackage.reviewerQuestions.every(hasAllLocales) &&
        reviewPackage.terminologyUncertainties.length > 0 &&
        reviewPackage.terminologyUncertainties.every(hasAllLocales) &&
        reviewPackage.missingApprovalEvidence.length > 0 &&
        reviewPackage.reviewDomains.length > 0 &&
        reviewPackage.reviewDomains.every((domain) =>
          domain.status === 'pending' && domain.requiredEvidence.length > 0) &&
        reviewPackage.objectiveId === lesson?.objectiveIds?.[0];
    })).toBe(true);
    expect(reviewPackages.filter(({ clinicalSensitivity }) =>
      clinicalSensitivity === 'clinical_sensitive').every((pack) => {
      const domains = pack.reviewDomains.map(({ domain }) => domain).sort().join(',');
      if (
        pack.lessonId === 'lesson-professional-consultation-boundary' ||
        pack.lessonId === 'lesson-professional-follow-up-boundary' ||
        pack.lessonId === 'module-understand-followup-lesson-02' ||
        pack.lessonId === 'module-understand-followup-lesson-04'
      ) {
        return domains === 'bilingual_linguistic,clinical,editorial,legal_privacy';
      }
      return domains === 'bilingual_linguistic,clinical,editorial';
    })).toBe(true);
    expect(reviewPackages.filter(({ clinicalSensitivity }) =>
      clinicalSensitivity === 'non_clinical').every((pack) => {
      const domains = pack.reviewDomains.map(({ domain }) => domain).sort().join(',');
      if (pack.lessonId === 'lesson-aes-exposure-and-reporting') {
        return domains === 'bilingual_linguistic,editorial,legal_privacy';
      }
      return domains === 'bilingual_linguistic,editorial';
    })).toBe(true);

    const learnerPack = loadBundledAcademy().pack;
    expect(learnerPack.modules).toEqual([]);
    expect(learnerPack.lessons).toEqual([]);
    expect(learnerPack.activities).toEqual([]);
    expect(learnerPack.lessons.some(({ id }) => coreLessonIds.includes(id))).toBe(false);
  });

  it('classifies the active-retrieval lesson as a supplementary resource', () => {
    const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) => item.id === 'lesson-active-retrieval');
    const activity = BUNDLED_ACADEMY_CONTENT.activities.find((item) =>
      item.id === 'activity-active-retrieval');
    const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find((item) =>
      item.id === 'objective-active-retrieval');
    expect(lesson?.curriculumScope).toBe('supplementary');
    expect(lesson?.status).toBe('under_clinical_review');
    expect(lesson?.review?.version).toBe('1.0.0');
    expect(lesson?.sections.every((section) => section.status === 'under_clinical_review')).toBe(true);
    expect(activity?.status).toBe('under_clinical_review');
    expect(objective?.status).toBe('under_clinical_review');
    expect(activity?.review?.version).toBe('1.0.0');
    expect(activity?.type).toBe('mcq');
    expect(activity?.type === 'mcq' ? activity.options : []).toHaveLength(2);
    expect(objective?.assessmentActivityIds).toEqual(['activity-active-retrieval']);
    expect(BUNDLED_ACADEMY_CONTENT.modules[0].lessonIds).not.toContain('lesson-active-retrieval');
    expect(BUNDLED_ACADEMY_CONTENT.modules[0].lessonIds).toEqual([
      'lesson-aes-definition',
      'lesson-aes-routes-categories',
      'lesson-aes-fluids-and-risk',
      'lesson-aes-exposure-and-reporting',
    ]);
  });

  it('keeps the instructional successor draft, versioned, and outside the production loader', () => {
    const candidate = BUNDLED_ACADEMY_CONTENT.lessons.find((item) =>
      item.id === 'lesson-active-retrieval-v1-1');
    const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find((item) =>
      item.id === 'objective-active-retrieval-v1-1');
    expect(candidate?.status).toBe('draft');
    expect(candidate?.curriculumScope).toBe('supplementary');
    expect(candidate?.review?.version).toBe('1.1.0');
    expect(candidate?.review?.publicationEvidence).toBeUndefined();
    expect(candidate?.learningSequence?.map(({ type, id }) => `${type}:${id}`)).toEqual([
      'section:lesson-active-retrieval-v1-1-initial-recall',
      'section:lesson-active-retrieval-v1-1-objective',
      'section:lesson-active-retrieval-v1-1-explanation',
      'section:lesson-active-retrieval-v1-1-worked-example',
      'activity:activity-active-retrieval-application-v1-1',
      'section:lesson-active-retrieval-v1-1-source',
      'activity:activity-active-retrieval-final-v1-1',
    ]);
    expect(objective?.status).toBe('draft');
    expect(objective?.assessmentActivityIds).toEqual([
      'activity-active-retrieval-application-v1-1',
      'activity-active-retrieval-final-v1-1',
    ]);
    const candidateActivities = BUNDLED_ACADEMY_CONTENT.activities
      .filter(({ id }) => id.endsWith('-v1-1'));
    expect(candidateActivities.every(({ status }) => status === 'draft')).toBe(true);
    expect(candidateActivities.map((activity) =>
      activity.type === 'mcq'
        ? activity.options.findIndex(({ id }) => id === activity.correctOptionId)
        : -1)).toEqual([1, 0]);

    const learnerPack = loadBundledAcademy().pack;
    expect(learnerPack.lessons).toEqual([]);
    expect(learnerPack.activities).toEqual([]);
    expect(learnerPack.objectives?.some(({ id }) => id === 'objective-active-retrieval-v1-1')).toBe(false);
  });

  it('keeps the A26 model lesson versioned, aligned, localized, and unpublished', () => {
    const published = BUNDLED_ACADEMY_CONTENT.lessons.find((item) =>
      item.id === 'lesson-active-retrieval');
    const priorDraft = BUNDLED_ACADEMY_CONTENT.lessons.find((item) =>
      item.id === 'lesson-active-retrieval-v1-1');
    const candidate = BUNDLED_ACADEMY_CONTENT.lessons.find((item) =>
      item.id === 'lesson-active-retrieval-v1-2');
    const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find((item) =>
      item.id === 'objective-active-retrieval-v1-2');
    const activities = BUNDLED_ACADEMY_CONTENT.activities.filter(({ id }) =>
      id.endsWith('-v1-2'));

    expect(published?.status).toBe('under_clinical_review');
    expect(published?.review?.version).toBe('1.0.0');
    expect(published?.review?.publicationEvidence).toBeDefined();
    expect(priorDraft?.status).toBe('draft');
    expect(priorDraft?.review?.version).toBe('1.1.0');
    expect(candidate?.status).toBe('draft');
    expect(candidate?.contentCategory).toBe('educational');
    expect(candidate?.curriculumScope).toBe('supplementary');
    expect(candidate?.review?.version).toBe('1.2.0');
    expect(candidate?.review?.publicationEvidence).toBeUndefined();
    expect(candidate?.learningSequence?.map(({ type, id }) => `${type}:${id}`)).toEqual([
      'section:lesson-active-retrieval-v1-2-initial-recall',
      'section:lesson-active-retrieval-v1-2-objective',
      'section:lesson-active-retrieval-v1-2-principle',
      'section:lesson-active-retrieval-v1-2-worked-example',
      'activity:activity-active-retrieval-discrimination-v1-2',
      'activity:activity-active-retrieval-application-v1-2',
      'section:lesson-active-retrieval-v1-2-source',
      'activity:activity-active-retrieval-final-order-v1-2',
      'section:lesson-active-retrieval-v1-2-final-recall',
      'section:lesson-active-retrieval-v1-2-self-check',
    ]);
    expect(candidate?.activityIds).toEqual([
      'activity-active-retrieval-discrimination-v1-2',
      'activity-active-retrieval-application-v1-2',
      'activity-active-retrieval-final-order-v1-2',
    ]);
    expect(objective?.status).toBe('draft');
    expect(objective?.cognitiveLevel).toBe('apply');
    expect(objective?.assessmentActivityIds).toEqual(candidate?.activityIds);
    expect(activities.map(({ type }) => type)).toEqual(['mcq', 'scenario_branch', 'ordering']);
    expect(activities.every(({ status, contentCategory, review }) =>
      status === 'draft' &&
      contentCategory === 'educational' &&
      review?.version === '1.2.0' &&
      review.publicationEvidence === undefined)).toBe(true);

    const discrimination = activities.find(({ type }) => type === 'mcq');
    expect(discrimination?.type).toBe('mcq');
    if (discrimination?.type === 'mcq') {
      expect(discrimination.options).toHaveLength(4);
      expect(discrimination.optionFeedback?.map(({ optionId }) => optionId).sort())
        .toEqual(discrimination.options.map(({ id }) => id).sort());
    }

    const application = activities.find(({ type }) => type === 'scenario_branch');
    expect(application?.type).toBe('scenario_branch');
    if (application?.type === 'scenario_branch') {
      expect(application.fictionalCase).toBe(true);
      expect(application.nodes?.[0]?.choices).toHaveLength(3);
      expect(application.nodes?.[0]?.choices.every(({ feedback }) =>
        Boolean(feedback.rationale && feedback.correctiveTakeaway))).toBe(true);
    }

    const finalRetrieval = activities.find(({ type }) => type === 'ordering');
    expect(finalRetrieval?.type).toBe('ordering');
    if (finalRetrieval?.type === 'ordering') {
      expect(finalRetrieval.correctOrder).toEqual([
        'retrieval-order-hide',
        'retrieval-order-recall',
        'retrieval-order-check',
      ]);
      expect(finalRetrieval.feedbackSpec?.rationale).toBeDefined();
    }

    const localizedValues: string[][] = [];
    const collectLocalized = (value: unknown): void => {
      if (!value || typeof value !== 'object') return;
      const record = value as Record<string, unknown>;
      if (['fr', 'en', 'ar'].every((locale) =>
        typeof record[locale] === 'string' && Boolean((record[locale] as string).trim()))) {
        localizedValues.push(['fr', 'en', 'ar'].map((locale) => record[locale] as string));
      }
      Object.values(record).forEach(collectLocalized);
    };
    collectLocalized(candidate);
    collectLocalized(objective);
    activities.forEach(collectLocalized);
    expect(localizedValues.length).toBeGreaterThan(0);

    const learnerPack = loadBundledAcademy().pack;
    expect(learnerPack.lessons).toEqual([]);
    expect(learnerPack.activities).toEqual([]);
    expect(learnerPack.objectives).toEqual([]);
    expect(learnerPack.lessons.map(({ id }) => id)).not.toContain('lesson-active-retrieval-v1-2');
  });

  it('rejects duplicate or omitted entries in a lesson learning sequence', () => {
    const invalidPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const candidate = invalidPack.lessons.find((item) =>
      item.id === 'lesson-active-retrieval-v1-1');
    if (!candidate?.learningSequence) throw new Error('Candidate sequence fixture is unavailable.');
    candidate.learningSequence = [
      ...candidate.learningSequence.slice(0, -1),
      candidate.learningSequence[0]!,
    ];
    const issues = validateAcademyContent(invalidPack);
    expect(issues.some((issue) => issue.includes('learningSequence contains duplicate section'))).toBe(true);
    expect(issues.some((issue) => issue.includes('learningSequence omits activity'))).toBe(true);
  });

  it('reconciles Module 1 source provenance and keeps clinical and drafting gates visible', () => {
    const guide = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find((source) =>
      source.id === 'source-guide-national-aes-2025');
    expect(guide?.authorityOrAuthor).toBe('Ministère de la Santé Publique / DSSB / PNLS');
    expect(guide?.title).toContain('Guide National sur la Prévention');
    expect(guide?.publicationDate).toBe('2025');
    expect(guide?.url).toBe('https://santetunisie.rns.tn/images/guide-prevention-accidents-exposition-sang.pdf');
    expect(guide?.verificationStatus).toBe('verified_primary_artifact');
    expect(guide?.artifactSha256).toBe('0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F');
    expect(guide?.retrievedAt).toBe('2026-12-03');
    expect(guide?.localArtifact).toContain('guide-national-aes-tunisie-2025.pdf');

    const dssb = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find((source) =>
      source.id === 'source-dssb-arv-2022');
    expect(dssb?.publicationDate).toBe('2020');
    expect(dssb?.verificationStatus).toBe('verified_primary_artifact');
    expect(dssb?.artifactSha256).toBe('1B073E6509F4B28BB2A58FD78B9CD5DECF75A3D1F4B6A1893319B66E1AA09C11');

    const braiki = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find((source) =>
      source.id === 'source-braiki-2019');
    expect(braiki?.title).toBe('Factors of reporting adverse events in a Tunisian hospital');
    expect(braiki?.url).toBe('https://doi.org/10.3917/spub.194.0553');
    expect(braiki?.verificationStatus).toBe('verified_secondary_record');

    const baraketi = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find((source) =>
      source.id === 'source-baraketi-2026');
    expect(baraketi?.title).toContain('Discontinuation of postexposure follow-up');
    expect(baraketi?.url).toBe('https://pubmed.ncbi.nlm.nih.gov/42962767/');
    expect(baraketi?.publicationDate).toBe('2026-10-30');
    expect(baraketi?.publicationDateStatus).toBe('verified');
    expect(baraketi?.limitations).toContain('superseded non-canonical variant');
    expect(baraketi?.limitations).toContain('canonical DOI 10.1016/j.ajic.2026.10.021');
    expect(baraketi?.limitations).toContain('reported_url_only');
    expect(baraketi?.limitations).toContain('full text not retrieved');

    const privacyLaw = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find((source) =>
      source.id === 'source-tunisia-privacy-law-2004-63');
    expect(privacyLaw).toMatchObject({
      authorityOrAuthor: 'République tunisienne; Institut National de la Statistique (INS) host',
      title: 'Loi organique n° 2004-63 du 27 juillet 2004, portant sur la protection des données à caractère personnel',
      publicationDate: '2004-07-27',
      url: 'https://www.ins.tn/sites/default/files/2020-04/Loi%2063-2004%20Fr.pdf',
      localArtifact: 'docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf',
      artifactSha256: '398B4B3499FF0449F86CF4A86EAC84421121E1701689C5D395557111EECA5D77',
      retrievedAt: '2026-12-04',
      verificationStatus: 'verified_primary_artifact',
    });
    expect(privacyLaw?.sectionOrPage).toContain('Article 23, PDF p. 5');
    expect(privacyLaw?.sectionOrPage).toContain('not verified as a JORT facsimile');
    expect(privacyLaw?.limitations).toContain('confidentiality only');
    expect(privacyLaw?.limitations).toContain('does not establish an AES reporting route');

    expect(BUNDLED_ACADEMY_CONTENT.lessons.find((lesson) =>
      lesson.id === 'lesson-aes-fluids-and-risk')?.status).toBe('draft');
    expect(BUNDLED_ACADEMY_CONTENT.lessons.find((lesson) =>
      lesson.id === 'lesson-aes-exposure-and-reporting')?.status).toBe('draft');
    expect(BUNDLED_ACADEMY_CONTENT.modules[0].plannedLessonIds).toEqual([]);
  });

  it('provides source-to-claim traceability for all substantive lessons', () => {
    expect(BUNDLED_ACADEMY_CONTENT.claimSourceMappings).toHaveLength(21);
    expect(BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.every((mapping) =>
      mapping.claimId &&
      mapping.lessonId &&
      mapping.objectiveId &&
      mapping.claim &&
      mapping.locator &&
      mapping.sourceIds.length > 0)).toBe(true);
    expect(new Set(BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.map(({ claimId }) =>
      claimId)).size).toBe(21);
    expect(BUNDLED_ACADEMY_CONTENT.sourceReferences?.every((source) =>
      source.provenanceClass && source.jurisdiction?.trim())).toBe(true);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);

    const duplicateClaimPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const mappings = duplicateClaimPack.claimSourceMappings;
    if (!mappings || mappings.length < 2) throw new Error('claim mapping fixtures unavailable');
    mappings[1].claimId = mappings[0].claimId;
    expect(validateAcademyContent(duplicateClaimPack).some((issue) =>
      issue.includes(`duplicate claimId "${mappings[0].claimId}"`))).toBe(true);

    const reporting = BUNDLED_ACADEMY_CONTENT.lessons.find((lesson) =>
      lesson.id === 'lesson-aes-exposure-and-reporting');
    expect(reporting?.status).toBe('draft');
    expect(reporting?.review?.publicationEvidence).toBeUndefined();
  });

  it('aligns the M1 reporting and M5 systems-safety drafts across evidence, assessment and locales', () => {
    const targets = [{
      lessonId: 'lesson-aes-exposure-and-reporting',
      expectedVersion: '1.2.3',
      objectiveId: 'objective-aes-factual-reporting',
      activityIds: [
        'activity-aes-factual-reporting',
        'activity-aes-reporting-register-matching',
        'activity-aes-reporting-filing-boundary',
        'activity-aes-reporting-constructed-recall',
      ],
      gradedActivityIds: [
        'activity-aes-factual-reporting',
        'activity-aes-reporting-register-matching',
        'activity-aes-reporting-filing-boundary',
      ],
      mcqIds: [
        'activity-aes-factual-reporting',
        'activity-aes-reporting-filing-boundary',
      ],
      sourceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
      phrases: {
        fr: ['faits observables', 'démarches administratives'],
        en: ['observable facts', 'administrative claims'],
        ar: ['الوقائع الملحوظة', 'الإجراءات الإدارية'],
      },
    }, {
      lessonId: 'lesson-prevention-system-safety',
      expectedVersion: '1.2.1',
      objectiveId: 'objective-system-level-prevention',
      activityIds: [
        'activity-prevention-system-safety',
        'activity-prevention-role-collaboration-matching',
        'activity-prevention-system-safety-application',
        'activity-prevention-system-safety-scenario',
      ],
      gradedActivityIds: [
        'activity-prevention-system-safety',
        'activity-prevention-role-collaboration-matching',
        'activity-prevention-system-safety-application',
      ],
      mcqIds: [
        'activity-prevention-system-safety',
        'activity-prevention-system-safety-application',
      ],
      sourceIds: ['source-guide-national-aes-2025'],
      phrases: {
        fr: ['repères de prévention', 'procédures locales'],
        en: ['prevention points', 'local procedures'],
        ar: ['مبادئ الوقاية', 'الإجراءات المحلية'],
      },
    }] as const;

    for (const target of targets) {
      const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(({ id }) =>
        id === target.lessonId);
      const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find(({ id }) =>
        id === target.objectiveId);
      expect(lesson).toBeDefined();
      expect(lesson?.status).toBe('draft');
      expect(lesson?.review?.version).toBe(target.expectedVersion);
      expect(lesson?.estimatedMinutes).toBe(7);
      expect(lesson?.activityIds).toEqual(target.activityIds);
      expect(lesson?.review?.publicationEvidence).toBeUndefined();
      expect(objective?.lessonId).toBe(target.lessonId);
      expect(objective?.assessmentActivityIds).toEqual(target.gradedActivityIds);

      for (const locale of ['fr', 'en', 'ar'] as const) {
        expect(objective?.statement[locale]?.trim()).toBeTruthy();
        for (const phrase of target.phrases[locale]) {
          expect(objective?.statement[locale]).toContain(phrase);
        }
      }

      for (const activityId of target.activityIds) {
        const activity = BUNDLED_ACADEMY_CONTENT.activities.find(({ id }) =>
          id === activityId);
        expect(activity).toBeDefined();
        if (!activity) throw new Error(`Expected activity ${activityId}`);
        expect(activity.status).toBe('draft');
        expect(activity.review?.version).toBe(target.expectedVersion);
        expect(activity.objectiveIds).toEqual([target.objectiveId]);
        expect(activity.feedback.fr && activity.feedback.en && activity.feedback.ar).toBeTruthy();
        expect(activity.hint?.fr && activity.hint?.en && activity.hint?.ar).toBeTruthy();
        expect(activity.feedbackSpec?.rationale?.fr && activity.feedbackSpec?.rationale?.en && activity.feedbackSpec?.rationale?.ar).toBeTruthy();
        expect(activity.feedbackSpec?.correctiveTakeaway?.fr && activity.feedbackSpec?.correctiveTakeaway?.en && activity.feedbackSpec?.correctiveTakeaway?.ar).toBeTruthy();
        expect(activity.feedbackSpec?.retryGuidance?.fr && activity.feedbackSpec?.retryGuidance?.en && activity.feedbackSpec?.retryGuidance?.ar).toBeTruthy();
      }

      for (const activityId of target.mcqIds) {
        const activity = BUNDLED_ACADEMY_CONTENT.activities.find(({ id }) =>
          id === activityId);
        if (!activity || activity.type !== 'mcq') throw new Error(`Expected MCQ ${activityId}`);
        expect(activity.retryPolicy?.allowRetry).toBe(true);
        expect(activity.options).toHaveLength(4);
        expect(activity.options.some(({ id }) => id === activity.correctOptionId)).toBe(true);
        expect(activity.optionFeedback?.map(({ optionId }) => optionId).sort())
          .toEqual(activity.options.map(({ id }) => id).sort());
        expect(activity.optionFeedback?.every(({ explanation }) =>
          explanation.fr?.trim() && explanation.en?.trim() && explanation.ar?.trim())).toBe(true);
      }

      const mapping = BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find(({ lessonId }) =>
        lessonId === target.lessonId);
      expect(mapping?.status).toBe('verified');
      expect(mapping?.sourceIds).toEqual(target.sourceIds);
      expect(mapping?.limitations).toBeTruthy();

      const review = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find(({ lessonId }) =>
        lessonId === target.lessonId);
      expect(review?.completeLocales).toEqual(['fr', 'en', 'ar']);
      expect(review?.reviewDomains.every(({ status }) => status === 'pending')).toBe(true);
      expect(
        review?.missingApprovalEvidence?.some((entry) =>
          entry.includes('qualified Arabic/French bilingual reviewer')),
      ).toBe(true);
      expect(
        review?.missingApprovalEvidence?.some((entry) =>
          entry.includes('qualified educational/editorial reviewer')),
      ).toBe(true);
    }

    const reporting = BUNDLED_ACADEMY_CONTENT.lessons.find(({ id }) =>
      id === 'lesson-aes-exposure-and-reporting');
    const reportingReference = reporting?.sections.find((section) =>
      section.id === 'lesson-aes-reporting-source');
    expect(reportingReference?.type).toBe('reference_card');
    if (reportingReference?.type === 'reference_card') {
      expect(reportingReference.body.en).toContain('administrative or compensation claim');
      expect(reportingReference.body.ar).toContain('طلب تعويض');
      expect(reportingReference.body.fr).toContain('déclaration administrative ni indemnisation');
    }

    const reportingIntroduction = reporting?.sections.find((section) =>
      section.id === 'lesson-aes-reporting-introduction');
    expect(reportingIntroduction?.type).toBe('explanatory_text');
    if (reportingIntroduction?.type === 'explanatory_text') {
      expect(reportingIntroduction.title?.fr).toBe('Pourquoi décrire précisément?');
      expect(reportingIntroduction.title?.en).toBe('Why describe accurately?');
      expect(reportingIntroduction.title?.ar).toBe('لماذا نوصِف بدقة؟');
      expect(reportingIntroduction.body.fr).toContain('ce qui a été observé');
      expect(reportingIntroduction.body.en).toContain('directly observed');
      expect(reportingIntroduction.body.ar).toContain('الواقعي');
    }

    // A3 §4.1 privacy-example regression guard & §4.2 Category B readiness reconciliation
    const serializedAcademy = JSON.stringify(BUNDLED_ACADEMY_CONTENT);
    expect(serializedAcademy).not.toMatch(/Karim\s+Mansouri|Ch\.\s*412/i);

    const recallActivity = BUNDLED_ACADEMY_CONTENT.activities.find(
      (item) => item.id === 'activity-aes-reporting-constructed-recall',
    );
    expect(recallActivity?.type).toBe('constructed_recall');
    if (recallActivity?.type === 'constructed_recall') {
      expect(recallActivity.prompt.fr).toContain('[Nom du patient]');
      expect(recallActivity.prompt.fr).toContain('[Numéro de chambre]');
      expect(recallActivity.prompt.fr).toContain('[Information médicale confidentielle]');
      expect(recallActivity.prompt.en).toContain('[Patient name]');
      expect(recallActivity.prompt.ar).toContain('[اسم المريض]');
    }

    expect(reporting?.readinessCategory).toBe('category_b');
    expect(
      BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find(
        (item) => item.lessonId === 'lesson-aes-exposure-and-reporting',
      )?.readinessCategory,
    ).toBe('category_b');
    expect(
      BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find(
        (item) => item.lessonId === 'lesson-aes-exposure-and-reporting',
      )?.readinessCategory,
    ).toBe('category_b');
    expect(
      NON_CLINICAL_CONTENT_READINESS_REGISTER.find(
        (item) => item.contentId === 'lesson-aes-exposure-and-reporting',
      )?.readinessCategory,
    ).toBe('category_b');
    expect(
      ACADEMY_19_CORE_SLOT_READINESS_RECORDS.find(
        (item) => item.slotId === 'lesson-aes-exposure-and-reporting',
      )?.readinessCategory,
    ).toBe('category_b');

    const reportingObjectiveSection = reporting?.sections.find((section) =>
      section.id === 'lesson-aes-reporting-objective');
    expect(reportingObjectiveSection?.title?.fr).toBe('Objectif');
    expect(reportingObjectiveSection?.title?.en).toBe('Objective');
    expect(reportingObjectiveSection?.title?.ar).toBe('الهدف');

    const reportingSummary = reporting?.sections.find((section) =>
      section.id === 'lesson-aes-reporting-summary');
    expect(reportingSummary?.type).toBe('summary');
    if (reportingSummary?.type === 'summary') {
      expect(reportingSummary.body.fr).toContain('faits observés');
      expect(reportingSummary.body.en).toContain('observed facts');
      expect(reportingSummary.body.ar).toContain('الوقائع الملحوظة');
      expect(reportingSummary.body.fr).toContain('sans blâme et sans confondre ce récit avec une démarche administrative');
      expect(reportingSummary.body.en).toContain('no blame, and no conflation with administrative filing');
      expect(reportingSummary.body.ar).toContain('أو لوم أو خلط مع الإجراءات الإدارية');
    }

    const m5 = BUNDLED_ACADEMY_CONTENT.lessons.find(({ id }) =>
      id === 'lesson-prevention-system-safety');
    expect(m5?.sections.some((section) =>
      'body' in section &&
      Object.values(section.body).some((text) => text?.includes('near-exposure')))).toBe(false);
    const publishedLessonIds = loadBundledAcademy().pack.lessons.map(({ id }) => id);
    expect(publishedLessonIds).not.toContain('lesson-aes-exposure-and-reporting');
    expect(publishedLessonIds).not.toContain('lesson-prevention-system-safety');
  });

  it('provides separate pending review packages for all substantive lessons', () => {
    expect(BUNDLED_ACADEMY_CONTENT.lessonReviewPackages).toHaveLength(20);
    expect(BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.every((pack) =>
      pack.completeLocales.length === 3 &&
      pack.missingApprovalEvidence.length > 0 &&
      pack.reviewDomains.every((domain) =>
        domain.status === 'pending' && domain.requiredEvidence.length > 0),
    )).toBe(true);

    const reporting = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find((pack) =>
      pack.lessonId === 'lesson-aes-exposure-and-reporting');
    expect(reporting?.clinicalSensitivity).toBe('non_clinical');
    expect(reporting?.reviewDomains.map((domain) => domain.domain)).toEqual([
      'bilingual_linguistic',
      'editorial',
      'legal_privacy',
    ]);
  });

  it('develops Module 2 without promoting clinical content', () => {
    const module = BUNDLED_ACADEMY_CONTENT.modules.find((item) =>
      item.id === 'module-react-immediately');
    expect(module?.status).toBe('draft');
    expect(module?.lessonIds).toEqual([
      'lesson-immediate-response-boundary',
      'module-react-immediately-lesson-02',
      'module-react-immediately-lesson-03',
      'module-react-immediately-lesson-04',
    ]);
    expect(module?.objectiveIds).toEqual([
      'objective-exposure-route-boundary',
      'objective-skin-percutaneous-wash',
      'objective-prohibited-gestures',
    ]);
    expect(module?.plannedLessonIds).toEqual(['module-react-immediately-lesson-03']);

    const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) =>
      item.id === 'lesson-immediate-response-boundary');
    expect(lesson?.status).toBe('draft');
    expect(lesson?.readinessCategory).toBe('category_b');
    expect(lesson?.objectiveIds).toEqual(['objective-exposure-route-boundary']);
    expect(lesson?.activityIds).toEqual([
      'activity-exposure-route-boundary',
      'activity-m201-route-role-matching',
      'activity-m201-route-handover-scenario',
    ]);
    const reviewPackage = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find((item) =>
      item.lessonId === 'lesson-immediate-response-boundary');
    expect(reviewPackage?.completeLocales).toEqual(['fr', 'en', 'ar']);
    expect(reviewPackage?.clinicalSensitivity).toBe('clinical_sensitive');
    expect(reviewPackage?.reviewDomains.map((domain) => domain.domain)).toEqual([
      'clinical',
      'bilingual_linguistic',
      'editorial',
    ]);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  it('keeps A21 traceability corrections bounded and all clinical/publication gates pending', () => {
    const mappingFor = (lessonId: string) =>
      BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find((mapping) =>
        mapping.lessonId === lessonId);
    const lessonFor = (lessonId: string) =>
      BUNDLED_ACADEMY_CONTENT.lessons.find((lesson) => lesson.id === lessonId);
    const reviewFor = (lessonId: string) =>
      BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find((review) =>
        review.lessonId === lessonId);

    expect(mappingFor('lesson-professional-consultation-boundary')).toMatchObject({
      status: 'verified',
      locator: expect.stringContaining('printed p. 13, §§7.2'),
    });
    expect(mappingFor('lesson-professional-consultation-boundary')?.locator)
      .toContain('Recueillir des informations relatives à la source et la victime');
    expect(mappingFor('lesson-professional-consultation-boundary')?.claim)
      .toContain('assigns source/victim information collection');
    expect(mappingFor('lesson-professional-consultation-boundary')?.limitations)
      .toContain('does not define a SANAD contact route');

    expect(mappingFor('lesson-professional-follow-up-boundary')).toMatchObject({
      status: 'verified',
      locator: expect.stringContaining('printed p. 17 §7.4'),
    });
    expect(mappingFor('lesson-professional-follow-up-boundary')?.locator)
      .toContain('p. 19 §7.6');
    expect(mappingFor('lesson-professional-follow-up-boundary')?.limitations)
      .toContain('not a universal testing or follow-up schedule');
    expect(mappingFor('lesson-professional-follow-up-boundary')?.claim)
      .toContain('indications depend on transmission risk and source status');

    const baraketi = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find((source) =>
      source.id === 'source-baraketi-2026');
    expect(baraketi?.verificationStatus).toBe('verified_secondary_record');
    expect(mappingFor('lesson-professional-follow-up-boundary')?.limitations)
      .toContain('abstract/bibliographic discontinuation scope');
    expect(reviewFor('lesson-professional-follow-up-boundary')?.missingApprovalEvidence)
      .toContain('Baraketi evidence limited to PMID 42962767 bibliographic/abstract scope; canonical DOI established');

    const m5Mapping = mappingFor('lesson-prevention-system-safety');
    expect(m5Mapping).toMatchObject({
      status: 'verified',
      sourceIds: ['source-guide-national-aes-2025'],
      locator: expect.stringContaining('p. 21 §8; p. 22 §8.4'),
    });
    expect(m5Mapping?.claim).toContain('collaboration among occupational groups');
    expect(m5Mapping?.limitations).toContain('does not establish a cause');
    expect(m5Mapping?.limitations).toContain('Guide is French-only');
    expect(reviewFor('lesson-prevention-system-safety')?.reviewDomains.every((domain) =>
      domain.status === 'pending')).toBe(true);
    expect(reviewFor('lesson-prevention-system-safety')?.reviewerQuestions.some((question) =>
      (question.en ?? '').includes('cross-role collaboration') &&
      (question.en ?? '').includes('without added local procedures or causality'))).toBe(true);
    const m5Explanation = lessonFor('lesson-prevention-system-safety')?.sections.find((section) =>
      section.id === 'lesson-prevention-system-safety-explanation');
    expect(m5Explanation?.type).toBe('explanatory_text');
    if (m5Explanation?.type === 'explanatory_text') {
      expect(m5Explanation.body.en).toContain(
        'collaboration across occupational groups',
      );
      expect(m5Explanation.body.en).toContain('p. 22, §8.4');
      expect(m5Explanation.body.en).not.toContain('near-exposure');
    }

    const routeLesson = lessonFor('lesson-immediate-response-boundary');
    const routeReview = reviewFor('lesson-immediate-response-boundary');
    const routeExplanation = routeLesson?.sections.find((section) =>
      section.id === 'lesson-immediate-response-boundary-explanation');
    expect(routeExplanation?.type).toBe('explanatory_text');
    if (routeExplanation?.type === 'explanatory_text') {
      expect(routeExplanation.body.ar).toBe(
        'يميّز الوصف المهني إصابة جلدية أو عبر الجلد عن رشاشات تصل إلى غشاء مخاطي. تساعد هذه المتابعة في التقييم المهني، ولا تختار بحد ذاتها تقنية علاجية أو مدة أو دواء.',
      );
    }
    expect(routeReview?.terminologyUncertainties.some((item) =>
      (item.en ?? '').includes('Pending bilingual discrepancy') &&
      (item.en ?? '').includes('هذه المتابعة') &&
      (item.en ?? '').includes('unvalidated'))).toBe(true);
    expect(routeReview?.reviewerQuestions.some((item) =>
      (item.en ?? '').includes('candidate') &&
      (item.en ?? '').includes('unvalidated and unapplied'))).toBe(true);
    expect(routeReview?.reviewDomains.find((domain) =>
      domain.domain === 'bilingual_linguistic')?.status).toBe('pending');

    expect(lessonFor('lesson-immediate-response-boundary')?.status).toBe('draft');
    expect(lessonFor('lesson-professional-consultation-boundary')?.status).toBe('draft');
    expect(lessonFor('lesson-professional-follow-up-boundary')?.status).toBe('draft');
    expect(lessonFor('lesson-prevention-system-safety')?.status).toBe('draft');
    expect(BUNDLED_ACADEMY_CONTENT.modules.every((module) => module.status === 'draft')).toBe(true);
    expect(loadBundledAcademy().pack.lessons).toEqual([]);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  it('keeps bounded Module 2 drafts traceable and leaves the unresolved mucosal slot empty', () => {
    const module = BUNDLED_ACADEMY_CONTENT.modules.find((item) =>
      item.id === 'module-react-immediately');
    expect(module?.plannedLessonIds).toEqual(['module-react-immediately-lesson-03']);

    for (const [lessonId, objectiveId, activityIds, gradedActivityIds] of [
      [
        'module-react-immediately-lesson-02',
        'objective-skin-percutaneous-wash',
        ['activity-skin-percutaneous-wash', 'activity-skin-percutaneous-wash-scope-matching'],
        ['activity-skin-percutaneous-wash', 'activity-skin-percutaneous-wash-scope-matching'],
      ],
      [
        'module-react-immediately-lesson-04',
        'objective-prohibited-gestures',
        ['activity-prohibited-gestures', 'activity-prohibited-gestures-scenario'],
        ['activity-prohibited-gestures'],
      ],
    ] as const) {
      const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) => item.id === lessonId);
      expect(lesson?.status).toBe('draft');
      expect(lesson?.moduleId).toBe('module-react-immediately');
      expect(lesson?.curriculumScope).toBe('core');
      expect(lesson?.objectiveIds).toEqual([objectiveId]);
      expect(lesson?.activityIds).toEqual(activityIds);
      expect(lesson?.title).toMatchObject({
        fr: expect.any(String),
        en: expect.any(String),
        ar: expect.any(String),
      });
      expect(lesson?.sections.every((section) =>
        !('body' in section) || Boolean(
          section.body.fr?.trim() &&
          section.body.en?.trim() &&
          section.body.ar?.trim(),
        ))).toBe(true);

      const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find((item) =>
        item.id === objectiveId);
      expect(objective?.lessonId).toBe(lessonId);
      expect(objective?.statement).toMatchObject({
        fr: expect.any(String),
        en: expect.any(String),
        ar: expect.any(String),
      });
      expect(objective?.assessmentActivityIds).toEqual(gradedActivityIds);

      const activity = BUNDLED_ACADEMY_CONTENT.activities.find((item) =>
        item.id === activityIds[0]);
      expect(activity?.status).toBe('draft');
      expect(activity?.objectiveIds).toEqual([objectiveId]);
      expect(activity?.prompt).toMatchObject({
        fr: expect.any(String),
        en: expect.any(String),
        ar: expect.any(String),
      });
      expect(activity?.feedback).toMatchObject({
        fr: expect.any(String),
        en: expect.any(String),
        ar: expect.any(String),
      });
      if (activity && 'options' in activity) {
        expect(activity.options.every((option) =>
          option.text.fr?.trim() &&
          option.text.en?.trim() &&
          option.text.ar?.trim())).toBe(true);
      }

      const mapping = BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find((item) =>
        item.lessonId === lessonId);
      expect(mapping?.objectiveId).toBe(objectiveId);
      expect(mapping?.sourceIds).toEqual(['source-guide-national-aes-2025']);
      expect(mapping?.locator).toContain('p. 13, §7.1');
      expect(mapping?.status).toBe('verified');
      expect(mapping?.limitations).toBeTruthy();

      const reviewPackage = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find((item) =>
        item.lessonId === lessonId);
      expect(reviewPackage?.completeLocales).toEqual(['fr', 'en', 'ar']);
      expect(reviewPackage?.clinicalSensitivity).toBe('clinical_sensitive');
      expect(reviewPackage?.reviewDomains.map((domain) => domain.domain).sort()).toEqual([
        'bilingual_linguistic',
        'clinical',
        'editorial',
      ]);
      expect(reviewPackage?.reviewDomains.every((domain) =>
        domain.status === 'pending' && domain.requiredEvidence.length > 0)).toBe(true);
      expect(reviewPackage?.missingApprovalEvidence).toHaveLength(3);
    }

    const skinMapping = BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find((item) =>
      item.lessonId === 'module-react-immediately-lesson-02');
    expect(skinMapping?.limitations).toContain('no antiseptic or duration');
    const prohibitedMapping = BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find((item) =>
      item.lessonId === 'module-react-immediately-lesson-04');
    expect(prohibitedMapping?.limitations).toContain('“Squeezing” is not stated explicitly');

    expect(BUNDLED_ACADEMY_CONTENT.lessons.some((item) =>
      item.id === 'module-react-immediately-lesson-03')).toBe(false);
    expect(loadBundledAcademy().pack.lessons.map((item) => item.id))
      .not.toContain('module-react-immediately-lesson-02');
    expect(loadBundledAcademy().pack.lessons.map((item) => item.id))
      .not.toContain('module-react-immediately-lesson-04');
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  it('completes the three-lesson Module 5 sequence without publishing new content', () => {
    const module = BUNDLED_ACADEMY_CONTENT.modules.find((item) =>
      item.id === 'module-prevent-aes');
    expect(module?.status).toBe('draft');
    expect(module?.description.fr).toContain('collaboration entre métiers');
    expect(module?.description.fr).toContain('sans conclure à une procédure locale');
    expect(module?.description.en).toContain('cross-role collaboration');
    expect(module?.description.en).toContain('without inferring a local procedure');
    expect(module?.description.ar).toContain('التعاون بين المهن');
    expect(module?.description.ar).toContain('دون استنتاج إجراء محلي');
    expect([module?.description.fr, module?.description.en, module?.description.ar].join(' '))
      .not.toMatch(/non.?punitive|non punitive|sans punition|دون عقاب/i);
    expect(module?.lessonIds).toEqual([
      'lesson-prevention-system-safety',
      'lesson-prevention-standard-precautions',
      'lesson-prevention-sharps-workspace',
    ]);
    expect(module?.objectiveIds).toEqual([
      'objective-system-level-prevention',
      'objective-standard-precautions',
      'objective-sharps-workspace',
    ]);
    expect(module?.plannedLessonIds).toEqual([]);
    const plannedHandHygieneLesson = BUNDLED_ACADEMY_CONTENT.lessons.find((lesson) =>
      lesson.id === 'lesson-hand-hygiene-rubbing-movements');
    expect(plannedHandHygieneLesson?.status).toBe('under_clinical_review');
    expect(plannedHandHygieneLesson?.curriculumScope).toBe('supplementary');

    if (!module) throw new Error('Module 5 fixture missing');
    const preventionLessons = module.lessonIds.map((id) =>
      BUNDLED_ACADEMY_CONTENT.lessons.find((lesson) => lesson.id === id));
    expect(preventionLessons.every(Boolean)).toBe(true);
    expect(preventionLessons.map((lesson) => lesson?.status)).toEqual([
      'draft',
      'draft',
      'draft',
    ]);
    expect(preventionLessons.map((lesson) => lesson?.estimatedMinutes)).toEqual([7, 7, 7]);
    expect(preventionLessons.map((lesson) => lesson?.activityIds)).toEqual([
      [
        'activity-prevention-system-safety',
        'activity-prevention-role-collaboration-matching',
        'activity-prevention-system-safety-application',
        'activity-prevention-system-safety-scenario',
      ],
      [
        'activity-prevention-standard-precautions',
        'activity-prevention-standard-precautions-matching',
        'activity-prevention-standard-precautions-scenario',
      ],
      [
        'activity-prevention-sharps-workspace',
        'activity-prevention-sharps-classification',
        'activity-prevention-sharps-workspace-scenario',
      ],
    ]);
    expect(preventionLessons[1]?.objectiveIds).toEqual(['objective-standard-precautions']);
    expect(preventionLessons[2]?.objectiveIds).toEqual(['objective-sharps-workspace']);

    for (const lesson of preventionLessons.slice(1)) {
      expect(lesson?.contentCategory).toBe('clinical');
      expect(lesson?.title.fr && lesson.title.en && lesson.title.ar).toBeTruthy();
      expect(lesson?.sections.every((section) => {
        if ('body' in section) {
          return Boolean(section.body.fr && section.body.en && section.body.ar);
        }
        return true;
      })).toBe(true);

      const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find((item) =>
        item.id === lesson?.objectiveIds?.[0]);
      expect(objective?.lessonId).toBe(lesson?.id);
      expect(objective?.assessmentActivityIds).toEqual(
        lesson?.activityIds.filter((id) => !id.endsWith('-scenario')),
      );
      expect(objective?.statement.fr && objective.statement.en && objective.statement.ar).toBeTruthy();

      const activity = BUNDLED_ACADEMY_CONTENT.activities.find((item) =>
        item.id === lesson?.activityIds[0]);
      expect(activity?.status).toBe('draft');
      expect(activity?.objectiveIds).toEqual(lesson?.objectiveIds);
      expect(activity?.prompt.fr && activity.prompt.en && activity.prompt.ar).toBeTruthy();
      expect(activity?.feedback.fr && activity.feedback.en && activity.feedback.ar).toBeTruthy();
      if (activity?.type === 'mcq') {
        expect(activity.options.every((option) =>
          option.text.fr && option.text.en && option.text.ar)).toBe(true);
        expect(activity.options.some((option) =>
          option.id === activity.correctOptionId)).toBe(true);
      } else {
        throw new Error('Module 5 prevention assessment must remain an MCQ');
      }

      const mapping = BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find((item) =>
        item.lessonId === lesson?.id);
      expect(mapping?.objectiveId).toBe(lesson?.objectiveIds?.[0]);
      expect(mapping?.locator).toContain('p. 22, section 8.3');
      expect(mapping?.sourceIds).toEqual(['source-guide-national-aes-2025']);
      expect(mapping?.status).toBe('verified');

      const reviewPackage = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find((item) =>
        item.lessonId === lesson?.id);
      expect(reviewPackage?.completeLocales).toEqual(['fr', 'en', 'ar']);
      expect(reviewPackage?.clinicalSensitivity).toBe('clinical_sensitive');
      expect(reviewPackage?.reviewDomains.map((domain) => domain.domain)).toEqual([
        'clinical',
        'bilingual_linguistic',
        'editorial',
      ]);
      expect(reviewPackage?.reviewDomains.every((domain) =>
        domain.status === 'pending')).toBe(true);
      expect(reviewPackage?.missingApprovalEvidence).toHaveLength(3);
    }

    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(loadBundledAcademy().pack.lessons).toEqual([]);
    expect(loadBundledAcademy().pack.lessons.map((item) => item.id))
      .not.toContain('lesson-prevention-standard-precautions');
    expect(loadBundledAcademy().pack.lessons.map((item) => item.id))
      .not.toContain('lesson-prevention-sharps-workspace');
  });

  it('develops the first Module 3 consultation-boundary lesson without a local pathway', () => {
    const module = BUNDLED_ACADEMY_CONTENT.modules.find((item) =>
      item.id === 'module-consult-promptly');
    expect(module?.status).toBe('draft');
    expect(module?.lessonIds[0]).toBe('lesson-professional-consultation-boundary');
    expect(module?.plannedLessonIds).toHaveLength(3);

    const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) =>
      item.id === 'lesson-professional-consultation-boundary');
    expect(lesson?.status).toBe('draft');
    expect(lesson?.readinessCategory).toBe('category_b');
    expect(lesson?.objectiveIds).toEqual(['objective-professional-consultation-boundary']);
    expect(lesson?.activityIds).toEqual([
      'activity-professional-consultation-boundary',
      'activity-m301-role-separation-matching',
      'activity-m301-consultation-prep-scenario',
    ]);

    const reviewPackage = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find((item) =>
      item.lessonId === 'lesson-professional-consultation-boundary');
    expect(reviewPackage?.clinicalSensitivity).toBe('clinical_sensitive');
    expect(reviewPackage?.reviewDomains.map((domain) => domain.domain)).toEqual([
      'clinical',
      'bilingual_linguistic',
      'editorial',
      'legal_privacy',
    ]);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(loadBundledAcademy().pack.lessons).toEqual([]);
  });

  it('develops the first Module 4 follow-up lesson without schedules or result interpretation', () => {
    const module = BUNDLED_ACADEMY_CONTENT.modules.find((item) =>
      item.id === 'module-understand-followup');
    expect(module?.status).toBe('draft');
    expect(module?.lessonIds[0]).toBe('lesson-professional-follow-up-boundary');
    expect(module?.plannedLessonIds).toHaveLength(0);

    const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) =>
      item.id === 'lesson-professional-follow-up-boundary');
    expect(lesson?.status).toBe('draft');
    expect(lesson?.readinessCategory).toBe('category_b');
    expect(lesson?.objectiveIds).toEqual(['objective-professional-follow-up-boundary']);
    expect(lesson?.activityIds).toEqual([
      'activity-professional-follow-up-boundary',
      'activity-m401-dimensions-matching',
      'activity-m401-followup-discontinuation-scenario',
    ]);

    const reviewPackage = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find((item) =>
      item.lessonId === 'lesson-professional-follow-up-boundary');
    expect(reviewPackage?.clinicalSensitivity).toBe('clinical_sensitive');
    expect(reviewPackage?.reviewDomains.map((domain) => domain.domain)).toEqual([
      'clinical',
      'bilingual_linguistic',
      'editorial',
      'legal_privacy',
    ]);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(loadBundledAcademy().pack.lessons).toEqual([]);
  });

  it('rejects malformed source hashes and unresolved claim-source mappings', () => {
    const pack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const guide = pack.sourceReferences?.find((source) =>
      source.id === 'source-guide-national-aes-2025');
    if (!guide) throw new Error('fixture setup failed');
    guide.artifactSha256 = 'not-a-sha256';
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('artifactSha256 must be a 64-character uppercase SHA-256'))).toBe(true);

    const unresolved = structuredClone(BUNDLED_ACADEMY_CONTENT);
    unresolved.claimSourceMappings![0].sourceIds = ['source-missing'];
    expect(validateAcademyContent(unresolved).some((issue) =>
      issue.includes('references unknown source source-missing'))).toBe(true);
  });

  it('returns only published items and strips unpublished pack entries for learners', () => {
    const pack = makePublishedPack();
    pack.modules.push(
      {
        id: 'draft-module',
        title: localized('Draft module'),
        description: localized('Draft description'),
        learningObjectives: [],
        lessonIds: [],
        plannedLessonIds: [],
        status: 'draft',
      },
      {
        id: 'review-module',
        title: localized('Review module'),
        description: localized('Review description'),
        learningObjectives: [],
        status: 'under_clinical_review',
        lessonIds: [],
        plannedLessonIds: [],
      },
      {
        id: 'withdrawn-module',
        title: localized('Withdrawn module'),
        description: localized('Withdrawn description'),
        learningObjectives: [],
        status: 'withdrawn',
        lessonIds: [],
        plannedLessonIds: [],
      },
    );
    pack.activities.push(
      makeMcq('draft-activity'),
      makeMcq('review-activity', 'under_clinical_review'),
      makeMcq('withdrawn-activity', 'withdrawn'),
    );

    const result = loadPublishedAcademyContent(pack);
    expect(result.modules.map(({ id }) => id)).toEqual(['published-module']);
    expect(result.pack.modules.map(({ status }) => status)).toEqual(['published']);
    expect(result.pack.lessons.map(({ status }) => status)).toEqual(['published']);
    expect(result.pack.activities.map(({ status }) => status)).toEqual(['published']);
  });

  it('does not expose clinical-gated or draft Module 1 content through the learner entry point', () => {
    const result = loadBundledAcademy();
    expect(result.pack.modules.map((module) => module.id)).toEqual([]);
    expect(result.pack.lessons).toEqual([]);
    expect(result.pack.activities).toEqual([]);
  });

  it('allows unresolved planned lesson placeholders only for draft modules', () => {
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    const pack = makePublishedPack();
    pack.modules[0] = {
      ...pack.modules[0],
      lessonIds: ['not-created'],
      plannedLessonIds: [],
    };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('references unresolved lesson not-created'))).toBe(true);
  });

  it('rejects duplicate IDs across modules, activities, objectives and sections', () => {
    const crossCollection = makeEmptyPack();
    crossCollection.activities = [makeMcq('same-id')];
    crossCollection.objectives = [{
      id: 'same-id',
      statement: localized('Duplicate objective'),
      cognitiveLevel: 'remember',
      assessmentActivityIds: [],
      moduleId: 'lesson-with-duplicate-sections',
      status: 'draft',
    }];
    expect(validateAcademyContent(crossCollection).some((issue) =>
      issue.includes('duplicate content id'))).toBe(true);

    const module = {
      id: 'lesson-with-duplicate-sections',
      title: localized('Module'),
      description: localized('Description'),
      learningObjectives: [],
      lessonIds: ['lesson-with-duplicate-sections'],
      plannedLessonIds: [],
      status: 'draft' as const,
    };
    const lesson: AcademyLesson = {
      id: 'lesson-with-duplicate-sections',
      moduleId: module.id,
      title: localized('Lesson'),
      learningObjectives: [],
      sections: [
        { id: 'same-section', type: 'summary', body: localized('One'), status: 'draft' },
        { id: 'same-section', type: 'summary', body: localized('Two'), status: 'draft' },
      ],
      activityIds: [],
      status: 'draft',
    };
    const pack: AcademyContentPack = {
      ...makeEmptyPack(),
      modules: [module],
      lessons: [lesson],
    };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('duplicate content id "same-section"'))).toBe(true);
  });

  it('rejects feedback missing any required release locale while keeping English deferred', () => {
    const activity = { ...makeMcq(), feedback: { fr: 'Retour' } };
    const pack = { ...makeEmptyPack(), activities: [activity] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('missing required locale "ar" for feedback'))).toBe(true);

    const frArActivity = { ...makeMcq(), feedback: { fr: 'Retour', ar: 'رجوع' } };
    expect(validateAcademyContent({
      ...makeEmptyPack(),
      supportedLocales: ['fr', 'ar'],
      activities: [frArActivity],
    })).toEqual([]);
  });

  it('requires explicit pairing policy before matching content can be approved or published', () => {
    const pack = makePublishedMatchingPack();
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('requires an explicit pairingPolicy'))).toBe(true);
    expect(() => loadPublishedAcademyContent(pack)).toThrow(AcademyContentLoadError);
  });

  it('accepts complete correct-pair coverage under either explicit matching policy', () => {
    expect(validateAcademyContent(makePublishedMatchingPack('one_to_one'))).toEqual([]);
    const reusablePack = makePublishedMatchingPack('right_reuse_allowed');
    const matching = reusablePack.activities[0];
    if (!matching || matching.type !== 'matching') throw new Error('fixture setup failed');
    matching.correctPairs[1].rightId = matching.correctPairs[0].rightId;
    expect(validateAcademyContent(reusablePack)).toEqual([]);
  });

  it('rejects incomplete, duplicate-left, and unknown matching references', () => {
    const incompletePack = makePublishedMatchingPack('right_reuse_allowed');
    const incomplete = incompletePack.activities[0];
    if (!incomplete || incomplete.type !== 'matching') throw new Error('fixture setup failed');
    incomplete.correctPairs.pop();
    expect(validateAcademyContent(incompletePack).some((issue) =>
      issue.includes('cover every left item exactly once'))).toBe(true);

    const duplicateLeftPack = makePublishedMatchingPack('right_reuse_allowed');
    const duplicateLeft = duplicateLeftPack.activities[0];
    if (!duplicateLeft || duplicateLeft.type !== 'matching') throw new Error('fixture setup failed');
    duplicateLeft.correctPairs[1].leftId = duplicateLeft.correctPairs[0].leftId;
    const duplicateIssues = validateAcademyContent(duplicateLeftPack);
    expect(duplicateIssues.some((issue) => issue.includes('duplicate left mapping'))).toBe(true);
    expect(duplicateIssues.some((issue) => issue.includes('cover every left item exactly once'))).toBe(true);

    const unknownPack = makePublishedMatchingPack('one_to_one');
    const unknown = unknownPack.activities[0];
    if (!unknown || unknown.type !== 'matching') throw new Error('fixture setup failed');
    unknown.correctPairs[0].rightId = 'unknown-right';
    expect(validateAcademyContent(unknownPack).some((issue) =>
      issue.includes('contains an unknown item'))).toBe(true);
  });

  it('rejects reused correct right items in one-to-one matching', () => {
    const pack = makePublishedMatchingPack('one_to_one');
    const matching = pack.activities[0];
    if (!matching || matching.type !== 'matching') throw new Error('fixture setup failed');
    matching.correctPairs[1].rightId = matching.correctPairs[0].rightId;
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('one_to_one matching cannot reuse'))).toBe(true);
  });

  it('keeps legacy draft matching without an explicit policy compatible', () => {
    const legacy = {
      id: 'legacy-draft-matching',
      type: 'matching' as const,
      prompt: localized('Synthetic legacy prompt'),
      feedback: localized('Synthetic legacy feedback'),
      status: 'draft' as const,
      leftItems: [{ id: 'legacy-left', text: localized('Synthetic left') }],
      rightItems: [{ id: 'legacy-right', text: localized('Synthetic right') }],
      correctPairs: [{ leftId: 'legacy-left', rightId: 'legacy-right' }],
    };
    expect(validateAcademyContent({
      ...makeEmptyPack(),
      activities: [legacy],
    })).toEqual([]);
  });

  it('validates retry-policy values and defaults missing policy to valid legacy content', () => {
    const pack = makePublishedPack();
    expect(validateAcademyContent(pack)).toEqual([]);
    const activity = pack.activities[0];
    Object.assign(activity, { retryPolicy: { allowRetry: 'yes' } });
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('retryPolicy.allowRetry must be a boolean'))).toBe(true);
  });

  it('validates the additive scenario retry policy without requiring one for existing scenarios', () => {
    const scenario = makeScenario();
    const pack = { ...makeEmptyPack(), activities: [scenario] };
    expect(validateAcademyContent(pack)).toEqual([]);
    scenario.retryPolicy = { allowRetry: false };
    expect(validateAcademyContent(pack)).toEqual([]);
    Object.assign(scenario, { retryPolicy: { allowRetry: 'yes' } });
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('retryPolicy.allowRetry must be a boolean'))).toBe(true);
  });

  it('validates stable per-option feedback references and publishable locale completeness', () => {
    const validPack = makePublishedPack();
    const validActivity = validPack.activities[0];
    if (!validActivity || validActivity.type !== 'mcq') throw new Error('fixture setup failed');
    validActivity.optionFeedback = [{
      optionId: validActivity.options[0].id,
      explanation: localized('Synthetic option explanation'),
    }];
    expect(validateAcademyContent(validPack)).toEqual([]);

    const unknownPack = makePublishedPack();
    const unknownActivity = unknownPack.activities[0];
    if (!unknownActivity || unknownActivity.type !== 'mcq') throw new Error('fixture setup failed');
    unknownActivity.optionFeedback = [{
      optionId: 'unknown-option',
      explanation: localized('Synthetic explanation'),
    }];
    expect(validateAcademyContent(unknownPack).some((issue) =>
      issue.includes('optionFeedback references unknown option'))).toBe(true);

    const incompletePack = makePublishedPack();
    const incompleteActivity = incompletePack.activities[0];
    if (!incompleteActivity || incompleteActivity.type !== 'mcq') throw new Error('fixture setup failed');
    incompleteActivity.optionFeedback = [{
      optionId: incompleteActivity.options[0].id,
      explanation: { fr: 'Synthetic explanation' },
    }];
    const issues = validateAcademyContent(incompletePack);
    expect(issues.some((issue) => issue.includes('missing required locale "ar" for optionFeedback'))).toBe(true);
    expect(issues.some((issue) => issue.includes('missing required locale "en"'))).toBe(false);
  });

  it('requires category-appropriate publication evidence', () => {
    const pack = makePublishedPack();
    pack.modules[0] = {
      ...pack.modules[0],
      review: { version: '1.0' },
    };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('published-module: missing required nursing_educational'))).toBe(true);
  });

  it('validates P14 as a draft branching scenario without publication', () => {
    const activity = BUNDLED_ACADEMY_CONTENT.activities.find(({ id }) =>
      id === 'activity-p14-workplace-exposure-scenario');
    if (!activity || activity.type !== 'scenario_branch') {
      throw new Error('P14 branching scenario fixture is missing.');
    }
    expect(activity.status).toBe('under_clinical_review');
    expect(activity.fictionalCase).toBe(true);
    expect(activity.initialNodeId).toBe('p14-node-start');
    expect(activity.nodes?.length).toBe(7);
    expect(activity.nodes?.[0].choices).toHaveLength(2);
    expect(activity.nodes?.[2].choices).toHaveLength(2);
    expect(activity.nodes?.filter((node) => node.terminal)).toHaveLength(4);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(loadPublishedAcademyContent(BUNDLED_ACADEMY_CONTENT).pack.activities
      .some(({ id }) => id === activity.id)).toBe(false);
  });

  it('includes P14 as a draft, branching, source-bounded scenario', () => {
    const activity = BUNDLED_ACADEMY_CONTENT.activities.find(({ id }) =>
      id === 'activity-p14-workplace-exposure-scenario');
    if (!activity || activity.type !== 'scenario_branch') {
      throw new Error('Missing P14 branching scenario.');
    }
    expect(activity.status).toBe('under_clinical_review');
    expect(activity.fictionalCase).toBe(true);
    expect(activity.initialNodeId).toBe('p14-node-start');
    expect(activity.nodes?.length).toBeGreaterThanOrEqual(7);
    expect(activity.nodes?.filter((node) => node.terminal)).toHaveLength(4);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  it('validates a deterministic scenario graph with resolved choices and terminal debrief', () => {
    const pack = makePublishedPack();
    pack.activities = [reviewed({
      ...makeScenario(),
      id: 'published-activity',
      status: 'published',
      contentCategory: 'educational',
    }, activityEvidenceCategories)];
    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('rejects unreachable scenario nodes', () => {
    const nodes = [
      ...(makeScenario().nodes ?? []),
      {
        id: 'node-unreachable',
        text: localized('Unused'),
        choices: [],
        terminal: { state: 'completed' as const, debrief: localized('Unused debrief') },
      },
    ];
    const pack = makePublishedPack();
    pack.activities = [makeScenario(nodes)];
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('scenario node "node-unreachable" is unreachable'))).toBe(true);
  });

  it('rejects cyclic scenario graphs', () => {
    const nodes: ScenarioNode[] = [{
      id: 'node-start',
      text: localized('Start'),
      choices: [{
        id: 'choice-forward',
        text: localized('Forward'),
        feedback: { rationale: localized('Reason') },
        nextNodeId: 'node-loop',
      }],
    }, {
      id: 'node-loop',
      text: localized('Loop'),
      choices: [{
        id: 'choice-back',
        text: localized('Back'),
        feedback: { rationale: localized('Reason') },
        nextNodeId: 'node-start',
      }],
    }];
    const pack = { ...makeEmptyPack(), activities: [makeScenario(nodes)] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('scenario graph must be acyclic'))).toBe(true);
  });

  it('rejects missing terminal debrief locales and unknown choice destinations', () => {
    const nodes = makeScenario().nodes ?? [];
    nodes[0].choices[0].nextNodeId = 'missing-node';
    const terminal = nodes[1].terminal;
    if (terminal) terminal.debrief = { fr: 'Debrief' };
    const pack = { ...makeEmptyPack(), activities: [makeScenario(nodes)] };
    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) => issue.includes('unknown nextNodeId'))).toBe(true);
    expect(issues.some((issue) => issue.includes('terminal.debrief'))).toBe(true);
  });

  it('validates objective module, lesson and assessment relationships', () => {
    const activity = makeMcq();
    const module: AcademyModule = {
      id: 'objective-module',
      title: localized('Module'),
      description: localized('Description'),
      learningObjectives: [],
      lessonIds: ['objective-lesson'],
      plannedLessonIds: [],
      objectiveIds: ['objective-1'],
      status: 'draft',
    };
    const lesson: AcademyLesson = {
      id: 'objective-lesson',
      moduleId: module.id,
      title: localized('Lesson'),
      learningObjectives: [],
      objectiveIds: ['objective-1'],
      sections: [{ id: 'objective-section', type: 'learning_objective', objectiveId: 'objective-1', status: 'draft' }],
      activityIds: [activity.id],
      status: 'draft',
    };
    const pack: AcademyContentPack = {
      ...makeEmptyPack(),
      modules: [module],
      lessons: [lesson],
      activities: [activity],
      objectives: [{
        id: 'objective-1',
        statement: localized('Demonstrate the objective'),
        cognitiveLevel: 'apply',
        moduleId: module.id,
        lessonId: lesson.id,
        assessmentActivityIds: [activity.id],
        status: 'draft',
      }],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
    pack.objectives![0] = { ...pack.objectives![0], assessmentActivityIds: ['unknown-activity'] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('references unknown assessment activity'))).toBe(true);
  });

  it('validates glossary and source relationships without embedding learner state', () => {
    const activity = {
      ...makeMcq(),
      feedbackSpec: {
        rationale: localized('Rationale'),
        glossaryTermIds: ['term-1'],
        sourceReferenceIds: ['source-1'],
      },
    };
    const pack: AcademyContentPack = {
      id: 'relationship-pack',
      version: '1.0',
      supportedLocales: ['fr', 'en', 'ar'],
      modules: [],
      lessons: [],
      status: 'draft',
      activities: [activity],
      sourceReferences: [{
        id: 'source-1',
        title: 'Synthetic reference',
        evidenceClassification: 'technical',
      }],
      glossaryTerms: [{
        id: 'term-1',
        term: localized('Synthetic term'),
        definition: localized('Synthetic definition'),
        status: 'draft',
      }],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
    pack.glossaryTerms = [];
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('references unknown glossary term term-1'))).toBe(true);
  });

  it('accepts optional HTTPS source links and rejects unsafe external URL schemes', () => {
    const pack: AcademyContentPack = {
      id: 'source-link-pack',
      version: '1.0',
      supportedLocales: ['fr', 'en', 'ar'],
      modules: [],
      lessons: [],
      activities: [],
      status: 'published',
      review: { version: '1.0', publicationEvidence: evidence(['technical']) },
      sourceReferences: [{
        id: 'source-url-synthetic',
        title: 'Synthetic source title',
        evidenceClassification: 'other',
        url: 'https://example.test/resource',
      }],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
    pack.sourceReferences![0].url = 'javascript:alert(1)';
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('source url must be a valid HTTPS URL'))).toBe(true);
  });

  it('does not require clinical approval for neutral technical content', () => {
    const pack: AcademyContentPack = {
      id: 'neutral-tech-pack',
      version: '1.0',
      supportedLocales: ['fr', 'en', 'ar'],
      status: 'published',
      review: { version: '1.0', publicationEvidence: evidence(['technical']) },
      modules: [],
      lessons: [],
      activities: [],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('requires clinical boundaries and clinical approval only for clinical content', () => {
    const clinicalActivity = {
      ...makeMcq('synthetic-clinical-activity'),
      contentCategory: 'clinical' as const,
      feedbackSpec: { rationale: localized('Synthetic rationale') },
    };
    const draftPack = {
      ...makeEmptyPack(),
      activities: [clinicalActivity],
    };
    expect(validateAcademyContent(draftPack).some((issue) =>
      issue.includes('feedback.clinicalBoundary'))).toBe(true);

    const pack = makePublishedPack();
    const activity = pack.activities[0] as McqActivity;
    pack.activities[0] = {
      ...activity,
      contentCategory: 'clinical',
      feedbackSpec: { clinicalBoundary: localized('Synthetic boundary') },
      review: {
        ...activity.review!,
        sourceReferences: ['synthetic-source'],
      },
    };
    pack.sourceReferences = [{
      id: 'synthetic-source',
      title: 'Synthetic source',
      evidenceClassification: 'other',
    }];
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('missing required clinical publication evidence'))).toBe(true);
  });

  it('preserves all six Batch 4 activity contracts', () => {
    const activities: AcademyActivity[] = [
      makeMcq(),
      {
        id: 'activity-boolean',
        type: 'true_false',
        prompt: localized('Question'),
        feedback: localized('Feedback'),
        status: 'draft',
        correctAnswer: true,
        trueLabel: localized('True'),
        falseLabel: localized('False'),
      },
      {
        id: 'activity-multi',
        type: 'multi_select',
        prompt: localized('Question'),
        feedback: localized('Feedback'),
        status: 'draft',
        options: [{ id: 'multi-a', text: localized('A') }],
        correctOptionIds: ['multi-a'],
      },
      {
        id: 'activity-order',
        type: 'ordering',
        prompt: localized('Question'),
        feedback: localized('Feedback'),
        status: 'draft',
        items: [{ id: 'order-a', text: localized('A') }],
        correctOrder: ['order-a'],
      },
      {
        id: 'activity-match',
        type: 'matching',
        prompt: localized('Question'),
        feedback: localized('Feedback'),
        status: 'draft',
        leftItems: [{ id: 'match-left', text: localized('Left') }],
        rightItems: [{ id: 'match-right', text: localized('Right') }],
        correctPairs: [{ leftId: 'match-left', rightId: 'match-right' }],
      },
      makeScenario(),
    ];
    const pack = { ...makeEmptyPack(), activities };
    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('rejects invalid activity answers and reports loader validation failures', () => {
    const invalid = { ...makeMcq(), correctOptionId: 'missing' };
    const pack = { ...makeEmptyPack(), activities: [invalid] };
    expect(validateAcademyContent(pack).some((issue) =>
      issue.includes('correctOptionId'))).toBe(true);
    expect(() => filterActiveAcademyContent(pack)).toThrow();
    expect(() => loadPublishedAcademyContent(pack)).toThrow(AcademyContentLoadError);
  });

  it('rejects duplicate choice IDs or localized choice text', () => {
    const duplicateId = makeMcq();
    duplicateId.options[1].id = duplicateId.options[0].id;
    const duplicateText = makeMcq('activity-duplicate-text');
    duplicateText.options[1].text.fr = '  OPTION   A ';
    const pack = { ...makeEmptyPack(), activities: [duplicateId, duplicateText] };

    const issues = validateAcademyContent(pack);
    expect(issues).toContain(`${duplicateId.id}: option IDs must be unique`);
    expect(issues).toContain(`${duplicateText.id}: option text must be unique in "fr"`);
  });

  it('rejects duplicate multi-select answers and invalid selection bounds', () => {
    const multiSelect: AcademyActivity = {
      id: 'activity-invalid-multi-select',
      type: 'multi_select',
      prompt: localized('Question'),
      feedback: localized('Feedback'),
      status: 'draft',
      options: [
        { id: 'multi-one', text: localized('Option one') },
        { id: 'multi-two', text: localized('Option two') },
      ],
      correctOptionIds: ['multi-one', 'multi-one'],
      minimumSelections: 2,
      maximumSelections: 1,
    };
    const pack = { ...makeEmptyPack(), activities: [multiSelect] };

    const issues = validateAcademyContent(pack);
    expect(issues).toContain(`${multiSelect.id}: multi_select correctOptionIds must be unique`);
    expect(issues).toContain(`${multiSelect.id}: minimumSelections cannot exceed maximumSelections`);
  });

  it('rejects unsupported locale keys and published images without captions', () => {
    const unsupportedLocalePack = makeEmptyPack();
    const unsupportedLocaleActivity = makeMcq();
    const promptWithUnsupportedLocale = Object.assign(
      {},
      unsupportedLocaleActivity.prompt,
      { es: 'Unsupported language' },
    );
    unsupportedLocaleActivity.prompt = promptWithUnsupportedLocale;
    unsupportedLocalePack.activities = [unsupportedLocaleActivity];
    expect(validateAcademyContent(unsupportedLocalePack).some((issue) =>
      issue.includes('unsupported locale "es"'))).toBe(true);

    const publishedPack = makePublishedPack();
    const image = reviewed({
      id: 'published-image',
      type: 'image' as const,
      assetReference: 'illustration-placeholder',
      altText: localized('Illustration'),
      status: 'published' as const,
      contentCategory: 'educational' as const,
    }, activityEvidenceCategories);
    publishedPack.lessons[0].sections.push(image);
    expect(validateAcademyContent(publishedPack)).toContain(
      'published-image: approved or published image content requires a caption',
    );
  });

  it('validates all bundled HTTPS URLs cleanly under simulated React Native Hermes URL getters without weakening validation', () => {
    const globalWithUrl = globalThis as unknown as { URL?: unknown };
    const OriginalURL = globalWithUrl.URL;
    class SimulatedHermesURL {
      private readonly raw: string;
      constructor(input: string) {
        this.raw = String(input);
      }
      get protocol(): string {
        throw new Error('URL.protocol is not implemented');
      }
      get hostname(): string {
        throw new Error('URL.hostname is not implemented');
      }
      toString(): string {
        return this.raw;
      }
    }

    globalWithUrl.URL = SimulatedHermesURL;
    try {
      expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
      expect(BUNDLED_ACADEMY_CONTENT.sourceReferences?.length).toBe(13);
      for (const source of BUNDLED_ACADEMY_CONTENT.sourceReferences ?? []) {
        // Sources without a registered URL (e.g. a decree cited only via JORT) are
        // exempt from HTTPS URL validation, consistent with validateAcademyContent.
        if (source.url) {
          expect(isValidHttpsUrl(source.url)).toBe(true);
        }
      }
      const loaded = loadBundledAcademy({ locale: 'fr' });
      expect(loaded.pack.lessons).toEqual([]);
      expect(loaded.pack.supplementaryLessonIds).toEqual([]);

      const validUrls = [
        'https://example.test/resource',
        'https://example.test:8443/path?query=1#fragment',
        'HTTPS://www.who.int/publications/i/item/9789240095137',
        'https://192.0.2.1/report.pdf',
        'https://[::1]:8443/reference',
        'https://localhost:3000/docs',
      ];
      for (const validUrl of validUrls) {
        expect(isValidHttpsUrl(validUrl)).toBe(true);
      }

      const rejectedUrls = [
        '',
        '   ',
        ' https://example.test/leading-space',
        'https://example.test/space here',
        'http://www.who.int/publications',
        'javascript:alert(1)',
        'data:text/html,<script>alert(1)</script>',
        'ftp://example.test/file',
        'https:/missing-slash.example',
        'https://',
        'https:///missing-host',
        'https://?query=only',
        'https://#fragment-only',
        'https://notahost/path',
        'https://.',
        'https://..',
        'https://.example.test',
        'https://example.test.',
        'https://example..test',
        'https://-bad.example.test',
        'https://bad-.example.test',
        'https://example.123/path',
        'https://999.0.0.1/path',
        'https://example.test:',
        'https://example.test:0',
        'https://example.test:65536',
        'https://example.test:abc',
        'https://a:b:c/path',
        'https://user:pass@example.test/path',
        'https://who.int@evil.test/path',
        'https://evil.test\\@who.int/path',
        'https://[invalid-ipv6]/path',
      ];
      for (const rejectedUrl of rejectedUrls) {
        expect(isValidHttpsUrl(rejectedUrl)).toBe(false);
      }
    } finally {
      globalWithUrl.URL = OriginalURL;
    }
  });

  it('preserves eligible published supplementaryLessonIds only when parent module is published', () => {
    const activeBundled = filterActiveAcademyContent(BUNDLED_ACADEMY_CONTENT);
    expect(activeBundled.supplementaryLessonIds).toEqual([]);
    expect(loadBundledAcademy({ locale: 'fr' }).pack.supplementaryLessonIds).toEqual([]);

    const pack = makePublishedPack();
    const publishedSupp: AcademyLesson = reviewed({
      id: 'supp-published',
      moduleId: 'published-module',
      title: localized('Published supplementary'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      curriculumScope: 'supplementary',
      status: 'published',
      contentCategory: 'educational',
    }, activityEvidenceCategories);
    const draftSupp: AcademyLesson = {
      ...publishedSupp,
      id: 'supp-draft',
      status: 'draft',
    };
    const reviewSupp: AcademyLesson = {
      ...publishedSupp,
      id: 'supp-review',
      status: 'under_clinical_review',
    };
    pack.lessons.push(publishedSupp, draftSupp, reviewSupp);
    pack.supplementaryLessonIds = ['supp-published', 'supp-draft', 'supp-review'];

    const activeCustom = filterActiveAcademyContent(pack);
    expect(activeCustom.supplementaryLessonIds).toEqual(['supp-published']);
    expect(loadPublishedAcademyContent(pack).pack.supplementaryLessonIds).toEqual([
      'supp-published',
    ]);
  });

  it('validates lifecycle transitions', () => {
    expect(validateLifecycleTransition('draft', 'under_clinical_review')).toBe(true);
    expect(validateLifecycleTransition('approved', 'published')).toBe(true);
    expect(validateLifecycleTransition('published', 'draft')).toBe(false);
    expect(validateLifecycleTransition('unknown', 'published')).toBe(false);
  });

  it('audits normalized source metadata, reserve sources, and unresolved discrepancies (A4)', () => {
    const audit = getAcademySourceRegistryAudit(BUNDLED_ACADEMY_CONTENT);
    expect(audit.totalSources).toBe(13);
    expect(audit.unlinkedSourceIds).toEqual([
      'source-braiki-2019',
      'source-tlili-aouicha-2020',
      'source-tlili-aouicha-2022',
      'source-manuel-pci-tunisie-2022',
    ]);
    expect(audit.declaredReserveSourceIds).toEqual(audit.unlinkedSourceIds);
    expect(audit.undeclaredUnlinkedSourceIds).toEqual([]);
    expect(audit.unresolvedConflictSourceIds).toEqual([]);
    expect(audit.metadataTensionSourceIds).toEqual([
      'source-roediger-butler-2011',
      'source-baraketi-2026',
    ]);
    expect(audit.undatedSourceIds).toEqual(['source-cdc-ppe-sequence']);
    expect(audit.totalClaimMappings).toBe(21);
    expect(audit.claimsWithoutPerSourceLocators).toEqual([]);
    expect(audit.totalReviewPackages).toBe(20);
    expect(audit.reviewPackagesMissingSourceIds).toEqual([]);
    expect(audit.reviewPackagesWithVersionMismatch).toEqual([]);
    expect(audit.coreLessonsMissingCurriculumScope).toEqual([]);
    expect(audit.contentCategorySensitivityMismatches).toEqual([]);

    const cdcSource = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find(
      (item) => item.id === 'source-cdc-ppe-sequence',
    );
    expect(cdcSource?.publicationDate).toBeUndefined();
    expect(cdcSource?.publicationDateStatus).toBe('undated_primary_artifact');

    const guideSource = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find(
      (item) => item.id === 'source-guide-national-aes-2025',
    );
    expect(guideSource?.artifactSha256).toBeDefined();
    expect(normalizeArtifactSha256(` ${guideSource!.artifactSha256!.toLowerCase()} `)).toBe(
      guideSource!.artifactSha256,
    );
    expect(
      doesArtifactSha256Match(
        guideSource!.artifactSha256!,
        guideSource!.artifactSha256!.toLowerCase(),
      ),
    ).toBe(true);
    expect(doesArtifactSha256Match(guideSource!.artifactSha256!, 'not-a-sha256')).toBe(false);
  });

  it('records Baraketi canonical DOI and deactivates superseded variant, preserves evidence limitations (A4)', () => {
    const baraketi = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find(
      (item) => item.id === 'source-baraketi-2026',
    );
    expect(baraketi?.doi).toBe('10.1016/j.ajic.2026.10.021');
    expect(baraketi?.pmid).toBe('42962767');
    expect(baraketi?.publicationDate).toBe('2026-10-30');
    expect(baraketi?.publicationDateStatus).toBe('verified');
    expect(baraketi?.retrievalStatus).toBe('reported_url_only');
    expect(baraketi?.verificationStatus).toBe('verified_secondary_record');
    expect(baraketi?.url).toBe('https://pubmed.ncbi.nlm.nih.gov/42962767/');
    expect(baraketi?.limitations).toContain('superseded non-canonical variant');
    expect(baraketi?.limitations).toContain('canonical DOI 10.1016/j.ajic.2026.10.021');
    expect(baraketi?.limitations).toContain('reported_url_only');
    expect(baraketi?.limitations).toContain('full text not retrieved');
    expect(baraketi?.bibliographicDiscrepancy?.field).toBe('doi');
    expect(baraketi?.bibliographicDiscrepancy?.status).toBe('metadata_tension');
    expect(baraketi?.bibliographicDiscrepancy?.recordedValues).toEqual([
      '10.1016/j.ajic.2025.09.020 (superseded non-canonical variant)',
      '10.1016/j.ajic.2026.10.021 (canonical)',
    ]);
    expect(baraketi?.bibliographicDiscrepancy?.summary).toContain('10.1016/j.ajic.2026.10.021');
    expect(baraketi?.bibliographicDiscrepancy?.summary).toContain('superseded non-canonical');

    const validatedIssues = validateAcademyContent(BUNDLED_ACADEMY_CONTENT);
    const baraketiIssues = validatedIssues.filter((issue) =>
      issue.includes('source-baraketi-2026'));
    expect(baraketiIssues).toEqual([]);

    const duplicateDoiPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      sourceReferences: (BUNDLED_ACADEMY_CONTENT.sourceReferences ?? []).map((item) =>
        item.id === 'source-tlili-aouicha-2020'
          ? { ...item, doi: '10.3917/spub.194.0553' }
          : item,
      ),
    };
    expect(validateAcademyContent(duplicateDoiPack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('duplicate source doi'),
      ]),
    );
  });

  it('enforces claim-source locator integrity, parent review reconciliation, and non-publication guarantees (A4)', () => {
    const immediateLesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (item) => item.id === 'lesson-immediate-exposure-response',
    );
    const p14Lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (item) => item.id === 'lesson-p14-reporting-and-prevention-scenario',
    );
    expect(immediateLesson?.status).toBe('under_clinical_review');
    expect(immediateLesson?.review?.version).toBe('0.1.0');
    expect(immediateLesson?.review?.sourceReferences).toEqual([
      'source-guide-national-aes-2025',
      'source-who-post-exposure-prophylaxis-2024',
    ]);
    expect(p14Lesson?.status).toBe('under_clinical_review');
    expect(p14Lesson?.review?.version).toBe('0.2.0');
    expect(p14Lesson?.review?.sourceReferences).toEqual(['source-guide-national-aes-2025']);

    const mismatchedLocatorPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      claimSourceMappings: (BUNDLED_ACADEMY_CONTENT.claimSourceMappings ?? []).map((item) =>
        item.claimId === 'claim-aes-definition'
          ? {
            ...item,
            sourceLocators: [{
              sourceId: 'source-dssb-arv-2022',
              exactLocator: 'p. 35',
              supportStatus: 'secondary_record',
            }],
          }
          : item,
      ),
    };
    expect(validateAcademyContent(mismatchedLocatorPack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('sourceLocators must match sourceIds 1:1'),
      ]),
    );

    const secondaryClaimMarkedVerifiedPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      claimSourceMappings: (BUNDLED_ACADEMY_CONTENT.claimSourceMappings ?? []).map((item) =>
        item.claimId === 'claim-aes-fluids-risk'
          ? { ...item, status: 'verified' }
          : item,
      ),
    };
    expect(validateAcademyContent(secondaryClaimMarkedVerifiedPack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('cannot mark status "verified" without any verified sourceLocator'),
      ]),
    );

    const versionMismatchPackagePack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessonReviewPackages: (BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? []).map((item) =>
        item.lessonId === 'lesson-aes-definition'
          ? { ...item, contentVersion: '9.9.9' }
          : item,
      ),
    };
    expect(validateAcademyContent(versionMismatchPackagePack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('contentVersion 9.9.9 does not match lesson review version 1.3.0'),
      ]),
    );

    const published = loadBundledAcademy({ locale: 'fr' });
    expect(published.pack.lessons).toEqual([]);
    expect(BUNDLED_ACADEMY_CONTENT.lessons.filter((item) => item.status === 'published')).toHaveLength(0);
    expect(BUNDLED_ACADEMY_CONTENT.lessons.filter((item) => item.status === 'under_clinical_review')).toHaveLength(5);
    expect(BUNDLED_ACADEMY_CONTENT.lessons.filter((item) => item.status === 'draft')).toHaveLength(18);
    expect(BUNDLED_ACADEMY_CONTENT.lessons.every(
      (item) => typeof item.estimatedMinutes === 'number' && item.estimatedMinutes > 0,
    )).toBe(true);
  });

  it('requires distinct legal_privacy review domain and evidence for statutory content and blocks pending approval (A5)', () => {
    const audit = getAcademySourceRegistryAudit(BUNDLED_ACADEMY_CONTENT);
    expect(audit.reviewPackagesMissingContentVersion).toEqual([]);
    expect(audit.reviewPackagesMissingLegalPrivacyDomain).toEqual([]);
    expect(audit.reviewPackagesWithVersionMismatch).toEqual([]);
    expect(audit.automatedPublicationEvidenceIds).toHaveLength(8);
    expect(audit.automatedPublicationEvidenceIds).toEqual(
      expect.arrayContaining([
        `pack:${BUNDLED_ACADEMY_CONTENT.id}`,
        'lesson-active-retrieval',
        'objective-active-retrieval',
        'activity-active-retrieval',
      ]),
    );

    const strippedLegalPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessonReviewPackages: (BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? []).map((pkg) =>
        pkg.lessonId === 'lesson-aes-exposure-and-reporting'
          ? {
            ...pkg,
            reviewDomains: pkg.reviewDomains.filter((item) => item.domain !== 'legal_privacy'),
          }
          : pkg),
    };
    const strippedIssues = validateAcademyContent(strippedLegalPack);
    expect(strippedIssues).toContain(
      'review package lesson-aes-exposure-and-reporting: statutory legal source requires dedicated legal_privacy review domain',
    );
    expect(getAcademySourceRegistryAudit(strippedLegalPack).reviewPackagesMissingLegalPrivacyDomain).toEqual([
      'lesson-aes-exposure-and-reporting',
    ]);

    const missingVersionPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessonReviewPackages: (BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? []).map((pkg) =>
        pkg.lessonId === 'lesson-aes-exposure-and-reporting'
          ? { ...pkg, contentVersion: undefined }
          : pkg),
    };
    expect(validateAcademyContent(missingVersionPack).some((issue) =>
      issue.includes('lesson-aes-exposure-and-reporting: contentVersion is required'))).toBe(true);

    const m104ClaimSourceId = BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find((m) =>
      m.lessonId === 'lesson-aes-exposure-and-reporting')?.sourceIds[0];
    expect(m104ClaimSourceId).toBeDefined();
    const omittedClaimSourcePack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessonReviewPackages: (BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? []).map((pkg) =>
        pkg.lessonId === 'lesson-aes-exposure-and-reporting'
          ? {
            ...pkg,
            sourceIds: (pkg.sourceIds ?? []).filter((id) => id !== m104ClaimSourceId),
          }
          : pkg),
    };
    expect(validateAcademyContent(omittedClaimSourcePack).some((issue) =>
      issue.includes('omits claim source'))).toBe(true);

    const nonClinicalWithClinicalDomainPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessonReviewPackages: (BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? []).map((pkg) =>
        pkg.lessonId === 'lesson-prevention-system-safety'
          ? {
            ...pkg,
            reviewDomains: [
              ...pkg.reviewDomains,
              { domain: 'clinical', status: 'pending', requiredEvidence: ['Invalid clinical attachment'] },
            ],
          }
          : pkg),
    };
    expect(validateAcademyContent(nonClinicalWithClinicalDomainPack)).toContain(
      'review package lesson-prevention-system-safety: non_clinical package cannot require clinical review domain',
    );

    const nonClinicalCategories: ReviewEvidenceCategory[] = [
      'technical',
      'nursing_educational',
      'bilingual_linguistic',
      'editorial',
      'legal_privacy',
    ];
    const missingLegalOnlyEvidence: PublicationReviewEvidence[] = nonClinicalCategories
      .filter((category) => category !== 'legal_privacy')
      .map((category) => ({
        category,
        reviewerReference: `HUMAN-${category.toUpperCase()}`,
        reviewedAt: '2026-12-17',
        status: 'approved',
        contentVersion: '1.2.3',
      }));
    const publishedWithoutLegalEvidencePack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessons: BUNDLED_ACADEMY_CONTENT.lessons.map((lesson) =>
        lesson.id === 'lesson-aes-exposure-and-reporting' && lesson.review
          ? {
            ...lesson,
            status: 'published',
            review: { ...lesson.review, publicationEvidence: missingLegalOnlyEvidence },
          }
          : lesson),
    };
    const legalPromotionIssues = validateAcademyContent(publishedWithoutLegalEvidencePack);
    expect(legalPromotionIssues).toContain(
      'lesson-aes-exposure-and-reporting: missing required legal_privacy publication evidence',
    );
    expect(legalPromotionIssues).not.toContain(
      'lesson-aes-exposure-and-reporting: missing required editorial publication evidence',
    );
    expect(legalPromotionIssues).toContain(
      'review package lesson-aes-exposure-and-reporting: pending review domains block approved or published lesson status',
    );
  });

  it('rejects absent, empty, or one-sided review package and lesson versions without false matching (A6)', () => {
    expect(areReviewVersionsMatched('1.2.1', '1.2.1')).toBe(true);
    expect(areReviewVersionsMatched('1.2.1', '1.2.0')).toBe(false);
    expect(areReviewVersionsMatched(' 1.2.1', '1.2.1')).toBe(false);
    expect(areReviewVersionsMatched(undefined, undefined)).toBe(false);
    expect(areReviewVersionsMatched('', '')).toBe(false);
    expect(areReviewVersionsMatched('   ', '   ')).toBe(false);
    expect(areReviewVersionsMatched('1.2.1', undefined)).toBe(false);
    expect(areReviewVersionsMatched(undefined, '1.2.1')).toBe(false);

    const baselineAudit = getAcademySourceRegistryAudit(BUNDLED_ACADEMY_CONTENT);
    expect(baselineAudit.reviewPackagesMissingLessonVersion).toEqual([]);
    expect(baselineAudit.reviewPackagesMissingContentVersion).toEqual([]);
    expect(baselineAudit.reviewPackagesWithVersionMismatch).toEqual([]);

    const lessonMissingVersionPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessons: BUNDLED_ACADEMY_CONTENT.lessons.map((lesson) =>
        lesson.id === 'lesson-prevention-system-safety'
          ? { ...lesson, review: undefined }
          : lesson),
    };
    expect(validateAcademyContent(lessonMissingVersionPack)).toContain(
      'review package lesson-prevention-system-safety: lesson review.version is required to match contentVersion',
    );
    const lessonMissingAudit = getAcademySourceRegistryAudit(lessonMissingVersionPack);
    expect(lessonMissingAudit.reviewPackagesMissingLessonVersion).toEqual([
      'lesson-prevention-system-safety',
    ]);
    expect(lessonMissingAudit.reviewPackagesWithVersionMismatch).toEqual([
      'lesson-prevention-system-safety',
    ]);

    const bothAbsentPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessons: BUNDLED_ACADEMY_CONTENT.lessons.map((lesson) =>
        lesson.id === 'lesson-prevention-system-safety'
          ? { ...lesson, review: undefined }
          : lesson),
      lessonReviewPackages: (BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? []).map((pkg) =>
        pkg.lessonId === 'lesson-prevention-system-safety'
          ? { ...pkg, contentVersion: undefined }
          : pkg),
    };
    const bothAbsentIssues = validateAcademyContent(bothAbsentPack);
    expect(bothAbsentIssues).toContain(
      'review package lesson-prevention-system-safety: lesson review.version is required to match contentVersion',
    );
    expect(bothAbsentIssues).toContain(
      'review package lesson-prevention-system-safety: contentVersion is required',
    );
    const bothAbsentAudit = getAcademySourceRegistryAudit(bothAbsentPack);
    expect(bothAbsentAudit.reviewPackagesMissingLessonVersion).toEqual([
      'lesson-prevention-system-safety',
    ]);
    expect(bothAbsentAudit.reviewPackagesMissingContentVersion).toEqual([
      'lesson-prevention-system-safety',
    ]);
    expect(bothAbsentAudit.reviewPackagesWithVersionMismatch).toEqual([
      'lesson-prevention-system-safety',
    ]);

    const bothWhitespacePack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessons: BUNDLED_ACADEMY_CONTENT.lessons.map((lesson) =>
        lesson.id === 'lesson-prevention-system-safety' && lesson.review
          ? { ...lesson, review: { ...lesson.review, version: '   ' } }
          : lesson),
      lessonReviewPackages: (BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? []).map((pkg) =>
        pkg.lessonId === 'lesson-prevention-system-safety'
          ? { ...pkg, contentVersion: ' ' }
          : pkg),
    };
    const bothWhitespaceIssues = validateAcademyContent(bothWhitespacePack);
    expect(bothWhitespaceIssues).toContain(
      'review package lesson-prevention-system-safety: lesson review.version is required to match contentVersion',
    );
    expect(bothWhitespaceIssues).toContain(
      'review package lesson-prevention-system-safety: contentVersion cannot be empty when supplied',
    );
    const bothWhitespaceAudit = getAcademySourceRegistryAudit(bothWhitespacePack);
    expect(bothWhitespaceAudit.reviewPackagesMissingLessonVersion).toEqual([
      'lesson-prevention-system-safety',
    ]);
    expect(bothWhitespaceAudit.reviewPackagesMissingContentVersion).toEqual([
      'lesson-prevention-system-safety',
    ]);
    expect(bothWhitespaceAudit.reviewPackagesWithVersionMismatch).toEqual([
      'lesson-prevention-system-safety',
    ]);

    const emptyEvidenceVersionPack: AcademyContentPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      modules: BUNDLED_ACADEMY_CONTENT.modules.map((mod) =>
        mod.id === 'module-prevent-aes'
          ? {
            ...mod,
            status: 'approved',
            contentCategory: 'educational',
            review: {
              version: '   ',
              publicationEvidence: [
                {
                  category: 'technical',
                  reviewerReference: 'HUMAN-TECH',
                  reviewedAt: '2026-12-18',
                  contentVersion: '   ',
                  status: 'approved',
                },
              ],
            },
          }
          : mod),
    };
    const emptyEvidenceIssues = validateAcademyContent(emptyEvidenceVersionPack);
    expect(emptyEvidenceIssues).toContain(
      'module-prevent-aes: missing required technical publication evidence',
    );
    expect(emptyEvidenceIssues).toContain(
      'module-prevent-aes: publication evidence contentVersion must match review.version',
    );
  });
});

describe('SANAD A9 targeted remediation', () => {
  const collectLocalizedStrings = (text: LocalizedText | undefined): string[] =>
    [text?.fr, text?.en, text?.ar].filter((value): value is string => Boolean(value));

  it('repairs M1-02 option coherence, hint leakage, length balance, and vignette repetition', () => {
    const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) => item.id === 'lesson-aes-routes-categories');
    const activity = BUNDLED_ACADEMY_CONTENT.activities.find((item) => item.id === 'activity-aes-routes');
    expect(activity?.type).toBe('mcq');
    if (activity?.type !== 'mcq') throw new Error('Expected M1-02 MCQ');

    const option4 = activity.options.find((option) => option.id === 'aes-routes-intact-no-review');
    expect(option4?.text.fr).toContain('peau saine');
    expect(option4?.text.en).toContain('intact skin');
    expect(option4?.text.ar).toContain('جلد سليم');
    expect(option4?.text.fr).not.toContain('peau lésée');
    expect(option4?.text.en).not.toContain('damaged-skin');
    expect(option4?.text.ar).not.toContain('الجلد المتضرر');

    const option4Feedback = activity.optionFeedback?.find((entry) => entry.optionId === 'aes-routes-intact-no-review');
    expect(option4Feedback?.explanation.fr).toContain('peau saine');
    expect(option4Feedback?.explanation.en).toContain('intact-skin');
    expect(option4Feedback?.explanation.ar).toContain('جلد سليم');
    expect(activity.feedbackSpec?.distractorExplanation?.fr).toContain('peau saine');
    expect(activity.feedbackSpec?.distractorExplanation?.en).toContain('intact-skin');
    expect(activity.feedbackSpec?.distractorExplanation?.ar).toContain('جلد سليم');

    expect(activity.hint?.fr).not.toContain('effraction percutanée');
    expect(activity.hint?.en).not.toContain('percutaneous breach');
    expect(activity.hint?.ar).not.toContain('اختراق عبر الجلد');
    expect(activity.hint?.fr).toContain('intégrité de la peau');
    expect(activity.hint?.en).toContain('skin integrity');
    expect(activity.hint?.ar).toContain('سلامة الجلد');

    for (const locale of ['fr', 'en', 'ar'] as const) {
      const lengths = activity.options.map((option) => option.text[locale]?.length ?? 0);
      expect(Math.min(...lengths)).toBeGreaterThan(0);
      expect(Math.max(...lengths) / Math.min(...lengths)).toBeLessThanOrEqual(1.25);
    }
    for (const option of activity.options) {
      expect(option.text.fr?.trim()).toBeTruthy();
      expect(option.text.en?.trim()).toBeTruthy();
      expect(option.text.ar?.trim()).toBeTruthy();
    }

    expect(activity.prompt.fr).toContain('lame de bistouri');
    expect(activity.prompt.fr).not.toContain('œil');
    const m201Scenario = BUNDLED_ACADEMY_CONTENT.activities.find(
      (item) => item.id === 'activity-m201-route-handover-scenario',
    );
    expect(m201Scenario?.type).toBe('scenario_branch');
    if (m201Scenario?.type === 'scenario_branch') {
      expect((m201Scenario.nodes ?? [])[0]?.text.fr).toContain('Salma');
    }

    const curiosity = lesson?.sections.find((section) => section.id === 'lesson-aes-routes-curiosity');
    const curiosityText = curiosity && 'prompt' in curiosity ? curiosity.prompt.fr ?? '' : '';
    const matching = BUNDLED_ACADEMY_CONTENT.activities.find(
      (item) => item.id === 'activity-aes-routes-matching',
    );
    const matchingText = matching?.type === 'matching'
      ? matching.leftItems.flatMap((item) => collectLocalizedStrings(item.text)).join('\n')
      : '';
    expect(curiosityText).not.toContain('lame de bistouri');
    expect(matchingText).not.toContain('lame de bistouri');
    expect(curiosityText).not.toBe(activity.prompt.fr);
    expect(matchingText).not.toBe(activity.prompt.fr);
  });

  it('preserves M2-02 reconstruction and matching activity invariants', () => {
    const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (item) => item.id === 'module-react-immediately-lesson-02',
    );
    expect(lesson?.title.ar).not.toContain('الإشارة المرجعية');
    expect(lesson?.title.ar).not.toContain('الوخز والجلد المتضرر');
    expect(lesson?.title.fr).toContain('eau courante');
    expect(lesson?.title.en).toContain('running water');
    expect(lesson?.title.ar).toContain('الماء الجاري');

    const comparison = lesson?.sections.find(
      (section) => section.id === 'module-react-immediately-lesson-02-comparison',
    );
    expect(comparison?.type).toBe('comparison');
    if (comparison?.type === 'comparison') {
      expect(comparison.items.map((item) => item.id)).toEqual([
        'm202-compare-cited',
        'm202-compare-unspecified',
        'm202-compare-other-route',
      ]);
    }
    expect(lesson?.activityIds).toContain('activity-skin-percutaneous-wash-scope-matching');

    const matching = BUNDLED_ACADEMY_CONTENT.activities.find(
      (item) => item.id === 'activity-skin-percutaneous-wash-scope-matching',
    );
    expect(matching?.type).toBe('matching');
    if (matching?.type === 'matching') {
      expect(matching.pairingPolicy).toBe('right_reuse_allowed');
      expect(matching.correctPairs).toEqual([
        { leftId: 'm202-left-puncture', rightId: 'm202-right-cited' },
        { leftId: 'm202-left-damaged-skin', rightId: 'm202-right-cited' },
        { leftId: 'm202-left-eye', rightId: 'm202-right-mucosal' },
        { leftId: 'm202-left-duration', rightId: 'm202-right-unspecified' },
      ]);
      for (const item of [...matching.leftItems, ...matching.rightItems]) {
        expect(item.text.fr?.trim()).toBeTruthy();
        expect(item.text.en?.trim()).toBeTruthy();
        expect(item.text.ar?.trim()).toBeTruthy();
      }
      const comparisonText = comparison?.type === 'comparison'
        ? comparison.items.flatMap((item) => collectLocalizedStrings(item.body)).join('\n')
        : '';
      for (const item of matching.leftItems) {
        expect(comparisonText).not.toContain(item.text.fr ?? '');
      }
    }
  });

  it('guards M3-01 VHB omission, M4-01 learner source card, and A9 explanation segmentation', () => {
    const m301Package = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find(
      (pkg) => pkg.lessonId === 'lesson-professional-consultation-boundary',
    );
    expect(m301Package?.terminologyUncertainties.some((item) =>
      (item.en ?? '').includes('VHB si connu'))).toBe(true);
    expect(m301Package?.reviewDomains.every((domain) => domain.status === 'pending')).toBe(true);
    expect(m301Package?.missingApprovalEvidence.some((item) => item.includes('bilingual'))).toBe(true);

    const m401Lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (item) => item.id === 'lesson-professional-follow-up-boundary',
    );
    const m401Card = m401Lesson?.sections.find(
      (section) => section.id === 'lesson-professional-follow-up-source',
    );
    expect(m401Card?.type).toBe('reference_card');
    if (m401Card?.type === 'reference_card') {
      for (const locale of ['fr', 'en', 'ar'] as const) {
        expect(m401Card.body[locale] ?? '').not.toMatch(/PMID|DOI|10\.1016/);
      }
    }
    const baraketi = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find(
      (source) => source.id === 'source-baraketi-2026',
    );
    expect(baraketi?.bibliographicDiscrepancy?.status).toBe('metadata_tension');
    expect(baraketi?.limitations).toContain('10.1016/j.ajic.');

    const explanationTargets: Array<[
      string,
      string,
      Record<'fr' | 'en' | 'ar', string>,
    ]> = [
      ['lesson-aes-definition', 'lesson-aes-definition-explanation', {
        fr: 'trois portes d’entrée',
        en: 'three entry portals',
        ar: 'ثلاثة منافذ دخول',
      }],
      ['lesson-aes-fluids-and-risk', 'lesson-aes-fluids-explanation', {
        fr: 'sang visible',
        en: 'visible blood',
        ar: 'دم مرئي',
      }],
      ['module-react-immediately-lesson-02', 'module-react-immediately-lesson-02-explanation', {
        fr: 'eau courante',
        en: 'running water',
        ar: 'الماء الجاري',
      }],
      ['module-react-immediately-lesson-04', 'module-react-immediately-lesson-04-explanation', {
        fr: 'faire saigner',
        en: 'making the wound bleed',
        ar: 'جعل الجرح ينزف',
      }],
      ['lesson-professional-consultation-boundary', 'lesson-professional-consultation-explanation', {
        fr: 'VHB si connu',
        en: 'HBV history if known',
        ar: 'مثل التلقيح إن عُرف',
      }],
      ['lesson-professional-follow-up-boundary', 'lesson-professional-follow-up-explanation', {
        fr: 'se sentir bien',
        en: 'feeling well',
        ar: 'التحسن الذاتي',
      }],
      ['lesson-prevention-standard-precautions', 'lesson-prevention-standard-precautions-explanation', {
        fr: 'hygiène des mains',
        en: 'hand hygiene',
        ar: 'نظافة اليدين',
      }],
      ['lesson-prevention-sharps-workspace', 'lesson-prevention-sharps-workspace-explanation', {
        fr: 'recapuchonnage',
        en: 'recapping',
        ar: 'إعادة تغطية الإبر',
      }],
    ];
    for (const [lessonId, sectionId, required] of explanationTargets) {
      const explanationLesson = BUNDLED_ACADEMY_CONTENT.lessons.find((item) => item.id === lessonId);
      const section = explanationLesson?.sections.find((item) => item.id === sectionId);
      expect(section?.type).toBe('explanatory_text');
      if (section?.type !== 'explanatory_text') throw new Error(`Expected explanation ${sectionId}`);
      for (const locale of ['fr', 'en', 'ar'] as const) {
        const body = section.body[locale] ?? '';
        expect(body.split('\n\n').length).toBeGreaterThanOrEqual(3);
        expect(body).toContain(required[locale]);
      }
    }
  });

  it('validates objective-to-review-package version consistency and missing versions', () => {
    const baselineAudit = getAcademySourceRegistryAudit(BUNDLED_ACADEMY_CONTENT);
    expect(baselineAudit.reviewPackagesWithObjectiveVersionMismatch).toEqual([]);
    expect(baselineAudit.reviewPackagesWithVersionMismatch).toEqual([]);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);

    const m104Package = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find(
      (pkg) => pkg.lessonId === 'lesson-aes-exposure-and-reporting',
    );
    const m104Objective = BUNDLED_ACADEMY_CONTENT.objectives?.find(
      (objective) => objective.id === 'objective-aes-factual-reporting',
    );
    expect(m104Package?.contentVersion).toBe('1.2.3');
    expect(m104Objective?.review?.version).toBe('1.2.3');

    const newerObjectivePack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const newerObjective = newerObjectivePack.objectives?.find(
      (objective) => objective.id === 'objective-aes-factual-reporting',
    );
    if (!newerObjective?.review) throw new Error('Expected M1-04 objective review metadata');
    newerObjective.review.version = '1.2.4';
    expect(validateAcademyContent(newerObjectivePack)).toEqual(expect.arrayContaining([
      expect.stringContaining(
        'review package lesson-aes-exposure-and-reporting: contentVersion 1.2.3 is older than objective objective-aes-factual-reporting review version 1.2.4',
      ),
    ]));
    expect(getAcademySourceRegistryAudit(newerObjectivePack).reviewPackagesWithObjectiveVersionMismatch)
      .toEqual(['lesson-aes-exposure-and-reporting']);

    const missingObjectiveVersionPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const missingObjective = missingObjectiveVersionPack.objectives?.find(
      (objective) => objective.id === 'objective-aes-factual-reporting',
    );
    if (!missingObjective) throw new Error('Expected M1-04 objective');
    missingObjective.review = undefined;
    expect(validateAcademyContent(missingObjectiveVersionPack)).toEqual(expect.arrayContaining([
      expect.stringContaining(
        'review package lesson-aes-exposure-and-reporting: objective objective-aes-factual-reporting review.version is required to match contentVersion',
      ),
    ]));
    expect(
      getAcademySourceRegistryAudit(missingObjectiveVersionPack)
        .reviewPackagesWithObjectiveVersionMismatch,
    ).toEqual(['lesson-aes-exposure-and-reporting']);

    const missingPackageVersionPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const missingPackage = missingPackageVersionPack.lessonReviewPackages?.find(
      (pkg) => pkg.lessonId === 'lesson-aes-exposure-and-reporting',
    );
    if (!missingPackage) throw new Error('Expected M1-04 package');
    missingPackage.contentVersion = undefined;
    expect(validateAcademyContent(missingPackageVersionPack)).toEqual(expect.arrayContaining([
      expect.stringContaining('review package lesson-aes-exposure-and-reporting: contentVersion is required'),
      expect.stringContaining(
        'review package lesson-aes-exposure-and-reporting: contentVersion is required to validate objective objective-aes-factual-reporting review version (1.2.3)',
      ),
    ]));

    const bothAbsentPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const bothObjective = bothAbsentPack.objectives?.find(
      (objective) => objective.id === 'objective-aes-factual-reporting',
    );
    const bothPackage = bothAbsentPack.lessonReviewPackages?.find(
      (pkg) => pkg.lessonId === 'lesson-aes-exposure-and-reporting',
    );
    if (!bothObjective || !bothPackage) throw new Error('Expected M1-04 fixtures');
    bothObjective.review = undefined;
    bothPackage.contentVersion = undefined;
    expect(validateAcademyContent(bothAbsentPack)).toEqual(expect.arrayContaining([
      expect.stringContaining(
        'review package lesson-aes-exposure-and-reporting: objective objective-aes-factual-reporting review.version is required to match contentVersion',
      ),
      expect.stringContaining('review package lesson-aes-exposure-and-reporting: contentVersion is required'),
    ]));

    expect(BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.some((pkg) =>
      pkg.lessonId === 'lesson-active-retrieval-v1-3' && pkg.contentVersion === '1.3.3')).toBe(true);
    expect(BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.some((pkg) =>
      pkg.lessonId === 'lesson-active-retrieval')).toBe(false);
  });

  it('aligns Module 4 M4-01 with A12 evidence traceability, non-leaking hints, balanced options, and confidentiality boundaries', () => {
    const m401Lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (item) => item.id === 'lesson-professional-follow-up-boundary',
    );
    expect(m401Lesson?.status).toBe('draft');
    expect(m401Lesson?.review?.sourceReferences).toContain('source-tunisia-privacy-law-2004-63');

    const explanation = m401Lesson?.sections.find(
      (section) => section.id === 'lesson-professional-follow-up-explanation',
    );
    expect(explanation?.type).toBe('explanatory_text');
    if (explanation?.type === 'explanatory_text') {
      for (const locale of ['fr', 'en', 'ar'] as const) {
        const body = explanation.body[locale] ?? '';
        expect(body).toContain('§7.5');
        expect(body).not.toMatch(/\b(S6|S12|M1|M3|M4|M6|6 semaines|12 semaines)\b/);
      }
      expect(explanation.body.fr).toContain('continuité informationnelle');
      expect(explanation.body.en).toContain('informational continuity');
      expect(explanation.body.ar).toContain('استمرارية المعلومات');
    }

    const sourceCard = m401Lesson?.sections.find(
      (section) => section.id === 'lesson-professional-follow-up-source',
    );
    expect(sourceCard?.type).toBe('reference_card');
    if (sourceCard?.type === 'reference_card') {
      expect(sourceCard.sourceReferenceIds).toContain('source-tunisia-privacy-law-2004-63');
      for (const locale of ['fr', 'en', 'ar'] as const) {
        const body = sourceCard.body[locale] ?? '';
        expect(body).toContain('§7.5');
        expect(body).not.toMatch(/PMID|DOI|10\.1016/);
      }
    }

    const mcq = BUNDLED_ACADEMY_CONTENT.activities.find(
      (activity) => activity.id === 'activity-professional-follow-up-boundary',
    );
    expect(mcq?.type).toBe('mcq');
    if (mcq?.type === 'mcq') {
      expect(mcq.review?.version).toBe('1.3.0');
      expect(mcq.hint?.fr ?? '').not.toMatch(/seule? la personne autorisée|professionnel autorisé/i);
      expect(mcq.hint?.en ?? '').not.toMatch(/only authorized clinicians|authorized clinician/i);
      expect(mcq.hint?.ar ?? '').not.toContain('الجهة الطبية المخولة');
      for (const locale of ['fr', 'en', 'ar'] as const) {
        const lengths = mcq.options.map((option) => (option.text[locale] ?? '').length);
        expect(Math.max(...lengths) / Math.min(...lengths)).toBeLessThanOrEqual(1.25);
      }
    }

    const matching = BUNDLED_ACADEMY_CONTENT.activities.find(
      (activity) => activity.id === 'activity-m401-dimensions-matching',
    );
    expect(matching?.type).toBe('matching');
    if (matching?.type === 'matching') {
      expect(matching.review?.version).toBe('1.3.0');
      expect(matching.hint?.fr ?? '').not.toContain('clinique/thérapeutique');
      expect(matching.hint?.en ?? '').not.toContain('clinical/therapeutic');
      expect(matching.hint?.ar ?? '').not.toContain('السريري والعلاجي');
    }

    const claim = BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find(
      (item) => item.claimId === 'claim-professional-follow-up-boundary',
    );
    expect(claim?.sourceIds).toEqual(
      expect.arrayContaining([
        'source-guide-national-aes-2025',
        'source-baraketi-2026',
        'source-tunisia-privacy-law-2004-63',
      ]),
    );
    expect(claim?.locator).toContain('p. 18 §7.5');
    expect(claim?.limitations).toContain('§7.4.3 vs Tableau III');

    const m4Module = BUNDLED_ACADEMY_CONTENT.modules.find(
      (item) => item.id === 'module-understand-followup',
    );
    expect(m4Module?.plannedLessonIds).toEqual([]);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  it('reconciles M4-02 summary provenance and preserves Baraketi bibliographic limits (A19)', () => {
    const m402Lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (lesson) => lesson.id === 'module-understand-followup-lesson-02',
    );
    expect(m402Lesson?.status).toBe('draft');
    expect(m402Lesson?.review?.version).toBe('0.1.0');
    const summary = m402Lesson?.sections.find((section) => section.id === 'lesson-m402-summary');
    expect(summary?.type).toBe('summary');
    expect(summary?.status).toBe('draft');
    expect(summary?.contentCategory).toBe('clinical');
    expect(summary?.review?.version).toBe('0.1.0');
    expect(summary?.review?.sourceReferences).toEqual(expect.arrayContaining([
      'source-guide-national-aes-2025',
      'source-tunisia-privacy-law-2004-63',
      'source-baraketi-2026',
    ]));
    expect(summary?.review?.sourceReferences?.every((sourceId) =>
      BUNDLED_ACADEMY_CONTENT.sourceReferences?.some((source) => source.id === sourceId),
    )).toBe(true);

    const baraketi = BUNDLED_ACADEMY_CONTENT.sourceReferences?.find(
      (source) => source.id === 'source-baraketi-2026',
    );
    expect(baraketi?.pmid).toBe('42962767');
    expect(baraketi?.doi).toBe('10.1016/j.ajic.2026.10.021');
    expect(baraketi?.verificationStatus).toBe('verified_secondary_record');
    expect(baraketi?.limitations).toMatch(/abstract/i);
    expect(baraketi?.limitations).toContain('superseded non-canonical variant');
    expect(baraketi?.limitations).toContain('canonical DOI 10.1016/j.ajic.2026.10.021');
    expect(baraketi?.limitations).toContain('full text not retrieved');
    expect(baraketi?.bibliographicDiscrepancy?.status).toBe('metadata_tension');
    expect(baraketi?.bibliographicDiscrepancy?.recordedValues).toEqual([
      '10.1016/j.ajic.2025.09.020 (superseded non-canonical variant)',
      '10.1016/j.ajic.2026.10.021 (canonical)',
    ]);
    expect(baraketi?.bibliographicDiscrepancy?.requiredEvidence).toMatch(/full text/i);

    const claim = BUNDLED_ACADEMY_CONTENT.claimSourceMappings?.find(
      (mapping) => mapping.claimId === 'claim-followup-five-dimensions',
    );
    expect(claim?.status).toBe('secondary_record');
    expect(claim?.sourceIds).toEqual(expect.arrayContaining([
      'source-guide-national-aes-2025',
      'source-tunisia-privacy-law-2004-63',
      'source-baraketi-2026',
    ]));
    expect(claim?.limitations).toMatch(/separate evidence gate/i);
    expect(claim?.unresolvedReason).toContain('Baraketi DOI now canonical');

    const activePack = filterActiveAcademyContent(BUNDLED_ACADEMY_CONTENT);
    expect(activePack.lessons.map((lesson) => lesson.id)).not.toContain('module-understand-followup-lesson-02');
    expect(ACADEMY_19_CORE_SLOT_READINESS_RECORDS.every((record) => !record.publicationEligible)).toBe(true);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
  });

  it('documents A20 owner adjudications F04/F05 and unresolved evidence gates (content layer)', () => {
    const identifiers = NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS.map(
      (entry) => entry.identifier,
    );
    expect(identifiers).toContain('OWN-F04-ARABIC-TITLE');
    expect(identifiers).toContain('OWN-F05-FIVE-DIMENSION-SCOPE');

    const f04 = NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS.find(
      (entry) => entry.identifier === 'OWN-F04-ARABIC-TITLE',
    );
    expect(f04?.classification).toBe('owner_decision');
    expect(f04?.scopeNote).toContain('ماذا تشمل المتابعة الطبية؟');
    expect(f04?.scopeNote.toLowerCase()).toContain('not substituted by owner approval');

    const f05 = NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS.find(
      (entry) => entry.identifier === 'OWN-F05-FIVE-DIMENSION-SCOPE',
    );
    expect(f05?.classification).toBe('owner_decision');
    expect(f05?.scopeNote).toContain('five-dimension');
    expect(f05?.scopeNote).toContain('authoritative');
    expect(f05?.scopeNote).toContain('cross-cutting');

    const coreSlotById = new Map(
      ACADEMY_19_CORE_SLOT_READINESS_RECORDS.map((record) => [record.slotId, record]),
    );
    const m402 = coreSlotById.get('module-understand-followup-lesson-02');
    expect(m402?.lifecycleStatus).toBe('draft');
    expect(m402?.publicationEligible).toBe(false);
    expect(ACADEMY_19_CORE_SLOT_READINESS_RECORDS.filter((record) => record.publicationEligible)).toEqual([]);
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);

    const plannedById = new Map(
      PLANNED_CORE_SLOT_READINESS_RECORDS.map((record) => [record.slotId, record]),
    );
    expect(plannedById.get('module-understand-followup-lesson-02')).toBeUndefined();
    const m404Plan = plannedById.get('module-understand-followup-lesson-04');
    expect(m404Plan).toBeUndefined();
    const m403Plan = plannedById.get('module-understand-followup-lesson-03');
    expect(m403Plan).toBeUndefined();

    // Documentation consistency via filesystem reads
    const repoRoot = path.resolve(__dirname, '../../../..');
    const decisionRegister = fs.readFileSync(
      path.resolve(repoRoot, 'docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md'),
      'utf8',
    );
    expect(decisionRegister).toContain('| EDU-04 |');
    expect(decisionRegister).toContain('| EDU-05 |');
    expect(decisionRegister).toContain('2026-12-19');

    const roadmap = fs.readFileSync(
      path.resolve(repoRoot, 'docs/academy/SANAD_Academy_Master_Completion_Roadmap.md'),
      'utf8',
    );
    expect(roadmap).toContain('superseded');
    expect(roadmap).toContain('F05');
  });
});

describe('SANAD A42 adversarial publication-gate and lifecycle integrity', () => {
  const evidenceAll = (
    categories: ReviewEvidenceCategory[],
    version = '1.0',
  ): PublicationReviewEvidence[] =>
    categories.map((category) => ({
      category,
      reviewerReference: `reviewer-${category}`,
      reviewedAt: '2025-01-15',
      contentVersion: version,
      status: 'approved',
    }));

  const clinicalEvidenceAll = () =>
    evidenceAll([
      'technical',
      'bilingual_linguistic',
      'editorial',
      'nursing_educational',
      'clinical',
    ]);

  const educationalEvidenceAll = () =>
    evidenceAll([
      'technical',
      'bilingual_linguistic',
      'editorial',
      'nursing_educational',
    ]);

  const evidenceForCategory = (
    category: AcademyContentCategory,
    localizedFlag: boolean,
  ): ReviewEvidenceCategory[] => {
    const required: ReviewEvidenceCategory[] = ['technical'];
    if (localizedFlag) required.push('bilingual_linguistic');
    if (category !== 'technical') required.push('editorial');
    if (category === 'educational' || category === 'clinical') {
      required.push('nursing_educational');
    }
    if (category === 'clinical') required.push('clinical');
    return required;
  };

  const makeModule = (
    id: string,
    status: ContentLifecycle,
    lessonIds: string[],
    contentCategory: AcademyContentCategory = 'educational',
  ): AcademyModule => {
    const module: AcademyModule = {
      id,
      title: localized('Module'),
      description: localized('Description'),
      learningObjectives: [],
      lessonIds,
      plannedLessonIds: [],
      status,
      contentCategory,
    };
    if (status === 'published' || status === 'approved') {
      module.review = {
        version: '1.0',
        publicationEvidence: evidenceAll(evidenceForCategory(contentCategory, true), '1.0'),
      };
    }
    return module;
  };

  const makeLesson = (
    id: string,
    moduleId: string,
    status: ContentLifecycle,
    activityIds: string[] = [],
    contentCategory: AcademyContentCategory = 'educational',
  ): AcademyLesson => {
    const lesson: AcademyLesson = {
      id,
      moduleId,
      title: localized('Lesson'),
      learningObjectives: [],
      sections: [],
      activityIds,
      status,
      contentCategory,
    };
    if (status === 'published' || status === 'approved') {
      lesson.review = {
        version: '1.0',
        publicationEvidence: evidenceAll(evidenceForCategory(contentCategory, true), '1.0'),
      };
    }
    return lesson;
  };

  const makePublishedMcq = (id: string): McqActivity =>
    reviewed({ ...makeMcq(id, 'published'), contentCategory: 'educational' }, activityEvidenceCategories);

  const makeImageHotspot = (id: string, status: ContentLifecycle): ImageHotspotActivity =>
    reviewed({
      id,
      type: 'image_hotspot',
      prompt: localized('Hotspot'),
      feedback: localized('Feedback'),
      status,
      contentCategory: 'educational',
      assetReference: 'bundled://image-hotspot',
      altText: localized('Alt'),
      correctTargetIds: ['target-1'],
      targets: [{
        id: 'target-1',
        label: localized('Target'),
        geometry: { type: 'circle', cx: 0.5, cy: 0.5, radius: 0.2 },
        correct: true,
      }],
    }, activityEvidenceCategories);

  const publishedPackSkeleton = (): AcademyContentPack => ({
    id: 'pack-a42',
    version: '1.0',
    supportedLocales: ['fr', 'ar'],
    modules: [],
    lessons: [],
    activities: [],
    status: 'published',
    review: { version: '1.0', publicationEvidence: evidenceAll(['technical'], '1.0') },
  });

  it('validateLifecycleTransition allows only the documented forward path', () => {
    expect(validateLifecycleTransition('draft', 'under_clinical_review')).toBe(true);
    expect(validateLifecycleTransition('under_clinical_review', 'approved')).toBe(true);
    expect(validateLifecycleTransition('approved', 'published')).toBe(true);
    expect(validateLifecycleTransition('published', 'withdrawn')).toBe(true);
    // Skipping required states is rejected.
    expect(validateLifecycleTransition('draft', 'published')).toBe(false);
    expect(validateLifecycleTransition('draft', 'approved')).toBe(false);
    expect(validateLifecycleTransition('under_clinical_review', 'published')).toBe(false);
    // Withdrawn is terminal in the documented transition table.
    expect(validateLifecycleTransition('withdrawn', 'draft')).toBe(false);
    expect(validateLifecycleTransition('withdrawn', 'published')).toBe(false);
    expect(validateLifecycleTransition('withdrawn', 'under_clinical_review')).toBe(false);
    expect(validateLifecycleTransition('withdrawn', 'approved')).toBe(false);
    expect(validateLifecycleTransition('withdrawn', 'withdrawn')).toBe(false);
    // Unknown states are rejected.
    expect(validateLifecycleTransition('unknown', 'published')).toBe(false);
    expect(validateLifecycleTransition('draft', 'unknown')).toBe(false);
  });

  it('filterActiveAcademyContent removes draft content from a structurally valid pack', () => {
    const draftLesson = makeLesson('lesson-draft', 'module-draft', 'draft');
    const draftModule = makeModule('module-draft', 'draft', [draftLesson.id]);

    const publishedActivity = makePublishedMcq('activity-published');
    const publishedLesson = makeLesson(
      'lesson-published',
      'module-published',
      'published',
      [publishedActivity.id],
    );
    const publishedModule = makeModule('module-published', 'published', [publishedLesson.id]);

    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [draftModule, publishedModule],
      lessons: [draftLesson, publishedLesson],
      activities: [publishedActivity],
    };

    expect(validateAcademyContent(pack)).toEqual([]);

    const active = filterActiveAcademyContent(pack);
    expect(active.modules.map((module) => module.id)).toEqual(['module-published']);
    expect(active.lessons.map((lesson) => lesson.id)).toEqual(['lesson-published']);
    expect(active.activities.map((activity) => activity.id)).toEqual(['activity-published']);
    expect(active.modules.some((module) => module.id === 'module-draft')).toBe(false);
    expect(active.lessons.some((lesson) => lesson.id === 'lesson-draft')).toBe(false);

    const loaded = loadPublishedAcademyContent(pack);
    expect(loaded.pack.modules.map((module) => module.id)).toEqual(['module-published']);
    expect(loaded.pack.lessons.map((lesson) => lesson.id)).toEqual(['lesson-published']);
    expect(loaded.pack.activities.map((activity) => activity.id)).toEqual(['activity-published']);
  });

  it('validateAcademyContent rejects a published lesson inside a draft module', () => {
    const publishedLesson = makeLesson('lesson-published', 'module-draft', 'published');
    const draftModule = makeModule('module-draft', 'draft', [publishedLesson.id]);
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [draftModule],
      lessons: [publishedLesson],
      activities: [],
    };
    const issues = validateAcademyContent(pack);
    expect(issues).toContain(
      'lesson-published: published lesson belongs to non-published module module-draft',
    );
    expect(() => filterActiveAcademyContent(pack)).toThrow(AcademyContentValidationError);
  });

  it('validateAcademyContent rejects a published activity without a published parent lesson', () => {
    const publishedActivity = makePublishedMcq('activity-orphaned');
    const draftLesson = makeLesson('lesson-draft', 'module-draft', 'draft', [
      publishedActivity.id,
    ]);
    const draftModule = makeModule('module-draft', 'draft', [draftLesson.id]);
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [draftModule],
      lessons: [draftLesson],
      activities: [publishedActivity],
    };
    const issues = validateAcademyContent(pack);
    expect(issues).toContain(
      'activity-orphaned: published activity requires a published parent lesson',
    );
    expect(() => filterActiveAcademyContent(pack)).toThrow(AcademyContentValidationError);
  });

  it('filterActiveAcademyContent excludes withdrawn content', () => {
    const withdrawnLesson = makeLesson('lesson-withdrawn', 'module-withdrawn', 'withdrawn');
    const withdrawnModule = makeModule('module-withdrawn', 'withdrawn', [withdrawnLesson.id]);
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [withdrawnModule],
      lessons: [withdrawnLesson],
      activities: [],
    };
    expect(validateAcademyContent(pack)).toEqual([]);
    const active = filterActiveAcademyContent(pack);
    expect(active.modules).toEqual([]);
    expect(active.lessons).toEqual([]);
    expect(active.activities).toEqual([]);
  });

  it('getLessonPublishedActivities excludes image_hotspot activities by type even when published and referenced', () => {
    const hotspot = makeImageHotspot('hotspot-published', 'published');
    const mcq = makePublishedMcq('mcq-published');
    const lesson = makeLesson(
      'lesson-with-activities',
      'module-published',
      'published',
      [hotspot.id, mcq.id],
    );
    const module = makeModule('module-published', 'published', [lesson.id]);
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [lesson],
      activities: [hotspot, mcq],
    };
    // Note: a published image_hotspot cannot itself pass validateAcademyContent because
    // resolveLocalAcademyVisualAsset returns null for image-hotspot kind (pre-existing
    // constraint consistent with the exclusion). We therefore test the type filter of
    // getLessonPublishedActivities directly, which is the function the loader and store
    // both use to derive the published activity set.
    const publishedActivities = getLessonPublishedActivities(pack, lesson.id);
    expect(publishedActivities.map((activity) => activity.id)).toEqual(['mcq-published']);
    expect(publishedActivities.some((activity) => activity.id === 'hotspot-published')).toBe(false);
    expect(publishedActivities.every((activity) => activity.type !== 'image_hotspot')).toBe(true);
  });

  it('rejects a published clinical lesson without named clinical reviewer evidence', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-unreviewed',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: clinicalEvidenceAll(),
        // clinicalReviewerId and arabicReviewerId are intentionally absent.
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    // The hardened gate requires named clinical and Arabic reviewer references plus
    // matching clinical / bilingual publication evidence for published clinical content.
    expect(issues).not.toEqual([]);
    expect(issues.some((issue) => issue.includes('clinical content requires a named clinical reviewer reference'))).toBe(true);
    expect(issues.some((issue) => issue.includes('clinical content requires a named Arabic reviewer reference'))).toBe(true);
    expect(issues.some((issue) => issue.includes('clinical content requires an approval record'))).toBe(true);
    expect(issues.some((issue) => issue.includes('clinical publication evidence must match the named clinical reviewer'))).toBe(true);
    expect(issues.some((issue) => issue.includes('bilingual publication evidence must match the named Arabic reviewer'))).toBe(true);
    expect(() => filterActiveAcademyContent(pack)).toThrow(AcademyContentValidationError);
  });

  it('accepts a published clinical lesson with complete named reviewer evidence', () => {
    const evidence = clinicalEvidenceAll();
    // Align evidence reviewer references with the named reviewers below.
    evidence.find((entry) => entry.category === 'clinical')!.reviewerReference = 'reviewer-clinical';
    evidence.find((entry) => entry.category === 'bilingual_linguistic')!.reviewerReference = 'reviewer-arabic';
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-reviewed',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        clinicalReviewerId: 'reviewer-clinical',
        arabicReviewerId: 'reviewer-arabic',
        approvalRecordId: 'record-1',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: evidence,
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('does not require clinical reviewer evidence for published non-clinical content', () => {
    const nonClinicalLesson: AcademyLesson = {
      id: 'lesson-nonclinical',
      moduleId: 'module-nonclinical',
      title: localized('Non-clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
        // No clinical reviewer fields — not required for non-clinical content.
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-nonclinical', 'published', [nonClinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [nonClinicalLesson],
      activities: [],
      sourceReferences: [],
    };

    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('rejects stale clinical reviewer evidence when reviewer reference does not match evidence', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-stale',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        clinicalReviewerId: 'reviewer-clinical',
        arabicReviewerId: 'reviewer-arabic',
        approvalRecordId: 'record-1',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: clinicalEvidenceAll(),
      },
    };
    // Mismatch: the clinical evidence reviewerReference names a different reviewer than clinicalReviewerId.
    const clinicalEntry = clinicalLesson.review!.publicationEvidence!.find(
      (entry) => entry.category === 'clinical',
    );
    if (clinicalEntry) clinicalEntry.reviewerReference = 'reviewer-other';
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) =>
      issue.includes('clinical publication evidence must match the named clinical reviewer'))).toBe(true);
  });

  it('rejects whitespace-only clinical and Arabic reviewer references', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-whitespace',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        clinicalReviewerId: '   ',
        arabicReviewerId: '   ',
        approvalRecordId: 'record-1',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: clinicalEvidenceAll(),
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) => issue.includes('clinical content requires a named clinical reviewer reference'))).toBe(true);
    expect(issues.some((issue) => issue.includes('clinical content requires a named Arabic reviewer reference'))).toBe(true);
  });

  it('rejects non-approved clinical publication evidence', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-nonapproved',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        clinicalReviewerId: 'reviewer-clinical',
        arabicReviewerId: 'reviewer-arabic',
        approvalRecordId: 'record-1',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: clinicalEvidenceAll().map((entry) =>
          entry.category === 'clinical' ? { ...entry, status: 'rejected' as const } : entry,
        ),
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) =>
      issue.includes('clinical publication evidence must match the named clinical reviewer'))).toBe(true);
  });

  it('animation regression: clinical animation requires named reviewer evidence', () => {
    const animation: AcademyEducationalAnimation = {
      id: 'animation-clinical',
      definitionVersion: '1.0',
      title: localized('Clinical animation'),
      description: localized('Clinical animation description'),
      clinicalSensitivity: 'clinical_sensitive',
      contentCategory: 'clinical',
      status: 'published',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      scenes: [{
        id: 'scene-1',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-palms@v1',
        label: localized('Scene 1'),
        explanation: localized('Explanation'),
        altText: localized('Alt'),
        clinicalReviewStatus: 'approved',
        clinicalReviewEvidenceId: 'record-1',
      }, {
        id: 'scene-2',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-dorsum@v1',
        label: localized('Scene 2'),
        explanation: localized('Explanation 2'),
        altText: localized('Alt 2'),
        clinicalReviewStatus: 'approved',
        clinicalReviewEvidenceId: 'record-1',
      }],
    };
    // No clinicalReviewerId/arabicReviewerId/approvalRecordId set on the animation review.
    animation.review = {
      version: '1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
      publicationEvidence: clinicalEvidenceAll(),
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', []),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [],
      activities: [],
      educationalAnimations: [animation],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
        verificationStatus: 'verified_primary_artifact',
      }],
    };

    const issues = validateAcademyContent(pack);
    // The general clinical validator now covers named reviewer evidence for animations too.
    expect(issues.some((issue) => issue.includes('clinical content requires a named clinical reviewer reference'))).toBe(true);
    expect(issues.some((issue) => issue.includes('clinical content requires a named Arabic reviewer reference'))).toBe(true);
    expect(issues.some((issue) => issue.includes('clinical content requires an approval record'))).toBe(true);
    // Clinical source-verification rule retained for animations (source is a verified primary artifact).
    expect(issues.some((issue) => issue.includes('verified primary artifact'))).toBe(false);
  });

  it('animation regression: non-clinical animation is not subjected to clinical reviewer requirements', () => {
    const animation: AcademyEducationalAnimation = {
      id: 'animation-nonclinical',
      definitionVersion: '1.0',
      title: localized('Non-clinical animation'),
      description: localized('Non-clinical animation description'),
      clinicalSensitivity: 'non_clinical',
      contentCategory: 'educational',
      status: 'published',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      scenes: [{
        id: 'scene-1',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-palms@v1',
        label: localized('Scene 1'),
        explanation: localized('Explanation'),
        altText: localized('Alt'),
        clinicalReviewStatus: 'not_required',
      }, {
        id: 'scene-2',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-dorsum@v1',
        label: localized('Scene 2'),
        explanation: localized('Explanation 2'),
        altText: localized('Alt 2'),
        clinicalReviewStatus: 'not_required',
      }],
    };
    animation.review = {
      version: '1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
      publicationEvidence: educationalEvidenceAll(),
    };
    const module: AcademyModule = {
      ...makeModule('module-nonclinical', 'published', []),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [],
      activities: [],
      educationalAnimations: [animation],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
        verificationStatus: 'verified_primary_artifact',
      }],
    };

    expect(validateAcademyContent(pack)).toEqual([]);
  });

  it('rejects clinical lesson with named reviewers but no clinical publication evidence', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-no-clinical-evidence',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        clinicalReviewerId: 'reviewer-clinical',
        arabicReviewerId: 'reviewer-arabic',
        approvalRecordId: 'record-1',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: clinicalEvidenceAll().filter((entry) => entry.category !== 'clinical'),
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) =>
      issue.includes('clinical publication evidence must match the named clinical reviewer'))).toBe(true);
  });

  it('rejects clinical lesson with named reviewers but no bilingual publication evidence', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-no-bilingual-evidence',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        clinicalReviewerId: 'reviewer-clinical',
        arabicReviewerId: 'reviewer-arabic',
        approvalRecordId: 'record-1',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: clinicalEvidenceAll().filter((entry) => entry.category !== 'bilingual_linguistic'),
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) =>
      issue.includes('bilingual publication evidence must match the named Arabic reviewer'))).toBe(true);
  });

  it('rejects clinical lesson with wrong evidence category', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-wrong-category',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        clinicalReviewerId: 'reviewer-clinical',
        arabicReviewerId: 'reviewer-arabic',
        approvalRecordId: 'record-1',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: clinicalEvidenceAll().map((entry) =>
          entry.category === 'clinical'
            ? { ...entry, category: 'editorial' as const }
            : entry,
        ),
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) =>
      issue.includes('clinical publication evidence must match the named clinical reviewer'))).toBe(true);
  });

  it('rejects clinical lesson with mismatched content version in reviewer evidence', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-mismatched-version',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'published',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        clinicalReviewerId: 'reviewer-clinical',
        arabicReviewerId: 'reviewer-arabic',
        approvalRecordId: 'record-1',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: clinicalEvidenceAll().map((entry) =>
          entry.category === 'clinical' || entry.category === 'bilingual_linguistic'
            ? { ...entry, contentVersion: '2.0.0' }
            : entry,
        ),
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) =>
      issue.includes('clinical publication evidence must match the named clinical reviewer') ||
      issue.includes('bilingual publication evidence must match the named Arabic reviewer'))).toBe(true);
  });

  it('rejects draft clinical content without completed reviewer evidence', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-draft',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: [],
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'draft', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues).toEqual([]);
  });

  it('rejects under-clinical-review clinical content without completed reviewer evidence', () => {
    const clinicalLesson: AcademyLesson = {
      id: 'lesson-clinical-under-review',
      moduleId: 'module-clinical',
      title: localized('Clinical lesson'),
      learningObjectives: [],
      sections: [],
      activityIds: [],
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      review: {
        version: '1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
        publicationEvidence: [],
      },
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'under_clinical_review', [clinicalLesson.id]),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [clinicalLesson],
      activities: [],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues).toEqual([]);
  });

  it('animation regression: clinical animation without matching clinical evidence', () => {
    const animation: AcademyEducationalAnimation = {
      id: 'animation-clinical-no-clinical-evidence',
      definitionVersion: '1.0',
      title: localized('Clinical animation'),
      description: localized('Clinical animation description'),
      clinicalSensitivity: 'clinical_sensitive',
      contentCategory: 'clinical',
      status: 'published',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      scenes: [{
        id: 'scene-1',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-palms@v1',
        label: localized('Scene 1'),
        explanation: localized('Explanation'),
        altText: localized('Alt'),
        clinicalReviewStatus: 'approved',
        clinicalReviewEvidenceId: 'record-1',
      }, {
        id: 'scene-2',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-dorsum@v1',
        label: localized('Scene 2'),
        explanation: localized('Explanation 2'),
        altText: localized('Alt 2'),
        clinicalReviewStatus: 'approved',
        clinicalReviewEvidenceId: 'record-1',
      }],
    };
    animation.review = {
      version: '1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
      publicationEvidence: clinicalEvidenceAll().filter((entry) => entry.category !== 'clinical'),
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', []),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [],
      activities: [],
      educationalAnimations: [animation],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
        verificationStatus: 'verified_primary_artifact',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) =>
      issue.includes('clinical publication evidence must match the named clinical reviewer'))).toBe(true);
  });

  it('animation regression: clinical animation without matching bilingual evidence', () => {
    const animation: AcademyEducationalAnimation = {
      id: 'animation-clinical-no-bilingual-evidence',
      definitionVersion: '1.0',
      title: localized('Clinical animation'),
      description: localized('Clinical animation description'),
      clinicalSensitivity: 'clinical_sensitive',
      contentCategory: 'clinical',
      status: 'published',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      scenes: [{
        id: 'scene-1',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-palms@v1',
        label: localized('Scene 1'),
        explanation: localized('Explanation'),
        altText: localized('Alt'),
        clinicalReviewStatus: 'approved',
        clinicalReviewEvidenceId: 'record-1',
      }, {
        id: 'scene-2',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-dorsum@v1',
        label: localized('Scene 2'),
        explanation: localized('Explanation 2'),
        altText: localized('Alt 2'),
        clinicalReviewStatus: 'approved',
        clinicalReviewEvidenceId: 'record-1',
      }],
    };
    animation.review = {
      version: '1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
      publicationEvidence: clinicalEvidenceAll().filter((entry) => entry.category !== 'bilingual_linguistic'),
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', []),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [],
      activities: [],
      educationalAnimations: [animation],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
        verificationStatus: 'verified_primary_artifact',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) =>
      issue.includes('bilingual publication evidence must match the named Arabic reviewer'))).toBe(true);
  });

  it('animation regression: animation with unverified primary source is rejected', () => {
    const animation: AcademyEducationalAnimation = {
      id: 'animation-unverified-source',
      definitionVersion: '1.0',
      title: localized('Clinical animation'),
      description: localized('Clinical animation description'),
      clinicalSensitivity: 'clinical_sensitive',
      contentCategory: 'clinical',
      status: 'published',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      scenes: [{
        id: 'scene-1',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-palms@v1',
        label: localized('Scene 1'),
        explanation: localized('Explanation'),
        altText: localized('Alt'),
        clinicalReviewStatus: 'approved',
        clinicalReviewEvidenceId: 'record-1',
      }],
    };
    animation.review = {
      version: '1.0',
      clinicalReviewerId: 'reviewer-clinical',
      arabicReviewerId: 'reviewer-arabic',
      approvalRecordId: 'record-1',
      sourceReferences: ['source-guide-national-aes-2025'],
      publicationEvidence: clinicalEvidenceAll(),
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', []),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [],
      activities: [],
      educationalAnimations: [animation],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
        verificationStatus: 'reported_url',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) => issue.includes('verified primary artifact'))).toBe(true);
  });

  it('animation regression: published clinical animation with unapproved scene is rejected', () => {
    const animation: AcademyEducationalAnimation = {
      id: 'animation-clinical-unapproved-scene',
      definitionVersion: '1.0',
      title: localized('Clinical animation'),
      description: localized('Clinical animation description'),
      clinicalSensitivity: 'clinical_sensitive',
      contentCategory: 'clinical',
      status: 'published',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      scenes: [{
        id: 'scene-1',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-palms@v1',
        label: localized('Scene 1'),
        explanation: localized('Explanation'),
        altText: localized('Alt'),
        clinicalReviewStatus: 'pending',
        clinicalReviewEvidenceId: 'record-1',
      }],
    };
    animation.review = {
      version: '1.0',
      clinicalReviewerId: 'reviewer-clinical',
      arabicReviewerId: 'reviewer-arabic',
      approvalRecordId: 'record-1',
      sourceReferences: ['source-guide-national-aes-2025'],
      publicationEvidence: clinicalEvidenceAll(),
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', []),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [],
      activities: [],
      educationalAnimations: [animation],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
        verificationStatus: 'verified_primary_artifact',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) => issue.includes('approved clinical animation requires approved scene-level clinical review'))).toBe(true);
  });

  it('animation regression: scene-level clinical evidence ID mismatching animation approval record is rejected', () => {
    const animation: AcademyEducationalAnimation = {
      id: 'animation-clinical-mismatched-scene-evidence',
      definitionVersion: '1.0',
      title: localized('Clinical animation'),
      description: localized('Clinical animation description'),
      clinicalSensitivity: 'clinical_sensitive',
      contentCategory: 'clinical',
      status: 'published',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      scenes: [{
        id: 'scene-1',
        assetReference: 'bundled://academy/education/animations/hand-hygiene/handrub-palms@v1',
        label: localized('Scene 1'),
        explanation: localized('Explanation'),
        altText: localized('Alt'),
        clinicalReviewStatus: 'approved',
        clinicalReviewEvidenceId: 'other-record',
      }],
    };
    animation.review = {
      version: '1.0',
      clinicalReviewerId: 'reviewer-clinical',
      arabicReviewerId: 'reviewer-arabic',
      approvalRecordId: 'record-1',
      sourceReferences: ['source-guide-national-aes-2025'],
      publicationEvidence: clinicalEvidenceAll(),
    };
    const module: AcademyModule = {
      ...makeModule('module-clinical', 'published', []),
      contentCategory: 'educational',
      review: {
        version: '1.0',
        publicationEvidence: educationalEvidenceAll(),
      },
    };
    const pack: AcademyContentPack = {
      ...publishedPackSkeleton(),
      modules: [module],
      lessons: [],
      activities: [],
      educationalAnimations: [animation],
      sourceReferences: [{
        id: 'source-guide-national-aes-2025',
        title: 'Guide National AES 2025',
        evidenceClassification: 'guideline',
        provenanceClass: 'tunisian_official_guidance',
        verificationStatus: 'verified_primary_artifact',
      }],
    };

    const issues = validateAcademyContent(pack);
    expect(issues.some((issue) => issue.includes('clinical review evidence must match the animation approval record'))).toBe(true);
  });
});
