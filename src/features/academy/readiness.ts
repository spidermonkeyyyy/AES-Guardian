import type { AcademyActivity } from './activities';
import type {
  AcademyContentCategory,
  AcademyContentPack,
  AcademyGlossaryTerm,
  AcademyLesson,
  AcademyLocale,
  ClaimSourceMapping,
  ContentLifecycle,
  CurriculumReadinessCategory,
  GlossaryEquivalenceStatus,
  GlossaryTerminologyDomain,
  LearningObjective,
} from './types';
import {
  getAcademyGlossaryAudit,
  getAcademySourceRegistryAudit,
  validateAcademyContent,
} from './validation';
import { resolveLocalAcademyVisualAsset } from './visual-assets';

/**
 * Editorial and structural readiness dispositions for A6 preparation.
 * Strictly distinct from `ContentLifecycle` (`draft` / `under_clinical_review` / `approved` / `published` / `withdrawn`).
 */
export const ACADEMY_READINESS_DISPOSITIONS = [
  'ready_for_editorial_review',
  'needs_bilingual_review',
  'needs_source_verification',
  'needs_revision',
  'blocked',
  'withdrawal_candidate',
] as const;

export type AcademyReadinessDisposition = typeof ACADEMY_READINESS_DISPOSITIONS[number];

export type NonClinicalContentKind =
  | 'lesson'
  | 'learning_objective'
  | 'activity'
  | 'glossary_term';

export type AcademyReviewerType =
  | 'editorial'
  | 'bilingual_fr_ar'
  | 'educational_design'
  | 'nursing_educational'
  | 'tunisian_clinical'
  | 'legal_privacy'
  | 'technical';

export type MetaTermRecommendation =
  | 'retain'
  | 'ui_only_localization'
  | 'withdrawal_candidate';

export interface NonClinicalReadinessRecord {
  contentId: string;
  contentKind: NonClinicalContentKind;
  lifecycleStatus: ContentLifecycle;
  version: string;
  availableLocales: AcademyLocale[];
  sourceReferenceIds: string[];
  educationalPurpose: string;
  editorialClarity: string;
  frenchArabicEquivalence: string;
  ambiguityOrUnsupportedClaims: string;
  requiredReviewerTypes: AcademyReviewerType[];
  readinessDisposition: AcademyReadinessDisposition;
  readinessCategory: CurriculumReadinessCategory;
  remainingBlockers: string[];
  baselineFreezeNote?: string;
}

export interface MetaGlossaryTermDispositionRecord {
  termId: string;
  belongsInHealthGlossary: boolean;
  isPlatformUiLabel: boolean;
  learnerValue: 'high' | 'moderate' | 'low';
  uiLocalizationOverlapKeys: string[];
  definitionClarity: string;
  frArConsistency: string;
  recommendedOption: MetaTermRecommendation;
  readinessDisposition: AcademyReadinessDisposition;
  rationale: string;
}

export interface ClinicalBlockerRegisterRecord {
  blockerId: string;
  groupedBlockerCodes: string[];
  title: string;
  affectedContentIds: string[];
  affectedTerminologyIds: string[];
  unresolvedQuestion: string;
  whyExternalAuthorityRequired: string;
  requiredReviewerExpertise: AcademyReviewerType[];
  relatedSourceIds: string[];
  currentLifecycleStatuses: ContentLifecycle[];
  safePreResolutionWork: string[];
  prohibitedWork: string[];
  lifecycleStatus: 'active' | 'resolved';
}

export interface MissingClinicalGlossarySlotRecord {
  proposedTermId: string;
  conceptLabel: string;
  absenceStatus: 'absent' | 'partial_overlap_in_existing_term';
  overlappingTermIds: string[];
  uncontroversialCandidateLabels: {
    fr?: string;
    ar?: string;
  };
  unresolvedLabelQuestions?: string;
  requiredSourceIds: string[];
  requiredAuthority: string;
  requiredReviewTypes: AcademyReviewerType[];
  readinessDisposition: AcademyReadinessDisposition;
}

export interface PlannedCoreSlotReadinessRecord {
  slotId: string;
  moduleId: string;
  intendedCurriculumPosition: string;
  existingModuleLessonIds: string[];
  existingModuleObjectiveIds: string[];
  expectedFocusSummary: string;
  knownSourceIds: string[];
  blockingClinicalQuestions: string[];
  requiredReviewerExpertise: AcademyReviewerType[];
  dependencies: string[];
  authoringPrerequisites: string[];
  readinessDisposition: AcademyReadinessDisposition;
}

export type CoreSlotReadinessDisposition =
  | 'authored_review_pending'
  | 'placeholder_blocked';

export interface CoreSlotReadinessRecord {
  slotId: string;
  moduleId: string;
  pillar: 'M1' | 'M2' | 'M3' | 'M4' | 'M5';
  position: 1 | 2 | 3 | 4;
  existingLessonId: string | null;
  existingObjectiveIds: string[];
  curriculumScope: 'core';
  lifecycleStatus: ContentLifecycle | null;
  clinicalSensitivity: 'non_clinical' | 'clinical_sensitive';
  bilingualReadiness: 'fr_ar_prepared' | 'not_applicable_placeholder';
  publicationEligible: false;
  evidenceSourceIds: string[];
  claimMappingIds: string[];
  clinicalReviewStatus: 'pending' | 'not_required_non_clinical' | 'not_applicable_placeholder';
  educationalReviewStatus: 'pending' | 'not_applicable_placeholder';
  disposition: CoreSlotReadinessDisposition;
  readinessCategory: CurriculumReadinessCategory;
  blockerIds: string[];
  remainingBlockers: string[];
}

export interface M1BoundaryMismatchEntry {
  lessonId: string;
  lessonStatus: ContentLifecycle;
  lessonContentCategory?: AcademyContentCategory;
  reviewPackageSensitivity?: ClaimSourceMapping['clinicalSensitivity'];
  objectiveIds: string[];
  activityIds: string[];
  activitiesMissingClinicalBoundary: string[];
  remediationPrerequisite: string;
}

export interface M2ArabicDefectObservation {
  lessonId: string;
  sectionId: string;
  lifecycleStatus: ContentLifecycle;
  contentCategory?: AcademyContentCategory;
  defectDetected: boolean;
  observedArabicPhrase: string;
  sourceFrenchPhrase: string;
  sourceEnglishPhrase: string;
  unappliedCandidateRecordedInReviewPackage: boolean;
  requiredReviewers: AcademyReviewerType[];
}

export interface AcademyReadinessAudit {
  validationIssueCount: number;
  coreSlotCount: number;
  coreSlotRecords: CoreSlotReadinessRecord[];
  missingCoreSlotIds: string[];
  duplicateCoreSlotIds: string[];
  authoredCoreSlotIds: string[];
  placeholderCoreSlotIds: string[];
  publishedEligibleCoreSlotIds: string[];
  unregisteredSupplementaryLessonIds: string[];
  lifecycleSummary: {
    modulesByStatus: Record<ContentLifecycle, number>;
    lessonsByStatus: Record<ContentLifecycle, number>;
    objectivesByStatus: Record<ContentLifecycle, number>;
    activitiesByStatus: Record<ContentLifecycle, number>;
    glossaryByStatus: Record<ContentLifecycle, number>;
    animationsByStatus: Record<ContentLifecycle, number>;
  };
  publishedOnlyBoundaryIntact: boolean;
  publishedLessonIds: string[];
  publishedGlossaryIds: string[];
  educationalContentCount: number;
  coveredEducationalIds: string[];
  missingEducationalFromRegisterIds: string[];
  extraRegisterEducationalIds: string[];
  dispositionCounts: Record<AcademyReadinessDisposition, number>;
  metaGlossaryTermIds: string[];
  metaGlossaryDispositionsCount: number;
  missingClinicalGlossaryIdsPresentInPack: string[];
  plannedLessonSlotIdsInPack: string[];
  missingPlannedSlotReadinessIds: string[];
  m1BoundaryMismatches: M1BoundaryMismatchEntry[];
  m2ArabicDefect: M2ArabicDefectObservation;
  sourceReserveIds: string[];
  sourceConflictIds: string[];
  glossaryDomainCounts: Record<GlossaryTerminologyDomain, number>;
  glossaryEquivalenceCounts: Record<GlossaryEquivalenceStatus, number>;
  coreSlotReadinessCategoryCounts: Record<CurriculumReadinessCategory, number>;
  m104ReadinessSummary: {
    lessonId: string;
    readinessCategory: CurriculumReadinessCategory;
    readinessDisposition: AcademyReadinessDisposition;
    clinicalSensitivity: 'non_clinical' | 'clinical_sensitive';
    blockerIds: string[];
    remainingBlockers: string[];
    claimCategory?: CurriculumReadinessCategory;
    reviewPackageCategory?: CurriculumReadinessCategory;
    consistent: boolean;
  };
  blockerRegisterSummary: {
    registerEntryCount: number;
    atomicBlockerCodeCount: number;
    groupedEntryIds: string[];
  };
  activityQualitySummary: {
    totalActivities: number;
    withHintCount: number;
    withoutHintIds: string[];
    withFeedbackSpecCount: number;
    withoutFeedbackSpecIds: string[];
    clinicalBoundaryOnlyActivityIds: string[];
  };
}

const VALID_DISPOSITIONS = new Set<string>(ACADEMY_READINESS_DISPOSITIONS);
const EXPECTED_ACTIVE_PUBLISHED_LESSON_IDS: string[] = [];
const M2_DEFECT_LESSON_ID = 'lesson-immediate-response-boundary';
const M2_DEFECT_SECTION_ID = 'lesson-immediate-response-boundary-explanation';
const M2_DEFECT_ARABIC_PHRASE = 'هذه المتابعة';

const NON_CLINICAL_SHARED_REVIEWERS: AcademyReviewerType[] = [
  'editorial',
  'bilingual_fr_ar',
  'educational_design',
];

const CLINICAL_M1_MISMATCH_LESSON_IDS = [
  'lesson-aes-definition',
  'lesson-aes-routes-categories',
  'lesson-aes-fluids-and-risk',
] as const;

export const NON_CLINICAL_CONTENT_READINESS_REGISTER: NonClinicalReadinessRecord[] = [
  // Active retrieval legacy pilot (v1.0.0) - unpublished pending parent/module publication
  {
    contentId: 'lesson-active-retrieval',
    contentKind: 'lesson',
    lifecycleStatus: 'under_clinical_review',
    version: '1.0.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Temporary non-clinical pilot illustrating active retrieval before rereading.',
    editorialClarity: 'Short sections (102–164 FR chars), but lacks initial recall prompt, uses 2-option binary MCQ, and omits glossary links.',
    frenchArabicEquivalence: 'Aligned across FR/EN/AR without clinical terminology.',
    ambiguityOrUnsupportedClaims: 'Backed by source-roediger-butler-2011 with A4 metadata_tension (secondary bibliographic record without archived local PDF); must not claim measured retention.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'needs_revision',
    readinessCategory: 'category_a',
    remainingBlockers: [
      'Remain unpublished until the parent module is published and lesson-active-retrieval-v1-3 completes independent editorial and bilingual review per A39/A40',
    ],
  },
  {
    contentId: 'objective-active-retrieval',
    contentKind: 'learning_objective',
    lifecycleStatus: 'under_clinical_review',
    version: '1.0.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Paired objective for legacy retrieval pilot (demoted with parent lesson under A1).',
    editorialClarity: 'Clear remember/understand framing; paired with a 2-option MCQ only.',
    frenchArabicEquivalence: 'Aligned across FR/EN/AR.',
    ambiguityOrUnsupportedClaims: 'Inherited secondary-record caveat from source-roediger-butler-2011.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'needs_revision',
    readinessCategory: 'category_a',
    remainingBlockers: ['Scheduled for replacement by objective-active-retrieval-v1-3'],
  },
  {
    contentId: 'activity-active-retrieval',
    contentKind: 'activity',
    lifecycleStatus: 'under_clinical_review',
    version: '1.0.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'MCQ accompanying legacy retrieval pilot (demoted with parent lesson under A1).',
    editorialClarity: 'Binary 2-option MCQ lacks option-specific feedbackSpec.',
    frenchArabicEquivalence: 'Aligned across FR/EN/AR.',
    ambiguityOrUnsupportedClaims: 'Low discrimination ceiling due to 2 options.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'needs_revision',
    readinessCategory: 'category_a',
    remainingBlockers: ['Scheduled for replacement by v1.3.1 activities'],
  },

  // Active retrieval archival draft v1.1.0 (superseded)
  {
    contentId: 'lesson-active-retrieval-v1-1',
    contentKind: 'lesson',
    lifecycleStatus: 'draft',
    version: '1.1.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Historical v1.1.0 instructional successor draft (superseded by v1.2.0 and v1.3.1).',
    editorialClarity: 'Worked example uses 341 FR chars and pairs FR 24h ("9 h ... 17 h") with AR 12h ("الساعة 9 ... الساعة 5").',
    frenchArabicEquivalence: 'Time-notation mismatch ("17 h" vs "5") in worked example.',
    ambiguityOrUnsupportedClaims: 'Superseded by frozen A40 baseline v1.3.1; retains archival lineage only.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Product/editorial confirmation to retire superseded archival v1.1.0 chain once v1.3.1 is reviewed'],
  },
  {
    contentId: 'objective-active-retrieval-v1-1',
    contentKind: 'learning_objective',
    lifecycleStatus: 'draft',
    version: '1.1.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Archival v1.1.0 objective superseded by v1.3.1.',
    editorialClarity: 'Consistent with v1.1.0 draft only.',
    frenchArabicEquivalence: 'Aligned.',
    ambiguityOrUnsupportedClaims: 'Superseded lineage.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Retire alongside lesson-active-retrieval-v1-1 if approved'],
  },
  {
    contentId: 'activity-active-retrieval-application-v1-1',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.1.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Archival v1.1.0 MCQ referencing the 9h/17h vs 9/5 worked example.',
    editorialClarity: 'Includes feedbackSpec; depends on superseded worked example.',
    frenchArabicEquivalence: 'Depends on v1.1.0 worked example time format.',
    ambiguityOrUnsupportedClaims: 'Superseded by v1.3.1.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Retire alongside lesson-active-retrieval-v1-1 if approved'],
  },
  {
    contentId: 'activity-active-retrieval-final-v1-1',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.1.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Archival v1.1.0 final MCQ.',
    editorialClarity: 'Includes feedbackSpec; superseded by v1.3.1 constructed recall + scenario + MCQ.',
    frenchArabicEquivalence: 'Aligned.',
    ambiguityOrUnsupportedClaims: 'Superseded lineage.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Retire alongside lesson-active-retrieval-v1-1 if approved'],
  },

  // Active retrieval archival draft v1.2.0 (superseded)
  {
    contentId: 'lesson-active-retrieval-v1-2',
    contentKind: 'lesson',
    lifecycleStatus: 'draft',
    version: '1.2.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Historical A26 model draft with ordering activity, superseded by A40 v1.3.1.',
    editorialClarity: 'Principle section contains 368-char FR paragraph exceeding 350-char mobile readability guideline.',
    frenchArabicEquivalence: 'Aligned across FR/EN/AR.',
    ambiguityOrUnsupportedClaims: 'Superseded by frozen A40 baseline v1.3.1; kept unedited for test/lineage parity.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Product/editorial confirmation to retire superseded archival v1.2.0 chain once v1.3.1 is reviewed'],
  },
  {
    contentId: 'objective-active-retrieval-v1-2',
    contentKind: 'learning_objective',
    lifecycleStatus: 'draft',
    version: '1.2.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Archival v1.2.0 apply objective.',
    editorialClarity: 'Superseded by v1.3.1.',
    frenchArabicEquivalence: 'Aligned.',
    ambiguityOrUnsupportedClaims: 'Superseded lineage.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Retire alongside lesson-active-retrieval-v1-2 if approved'],
  },
  {
    contentId: 'activity-active-retrieval-discrimination-v1-2',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Archival v1.2.0 4-option MCQ.',
    editorialClarity: 'Superseded by v1.3.1.',
    frenchArabicEquivalence: 'Aligned.',
    ambiguityOrUnsupportedClaims: 'Superseded lineage.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Retire alongside lesson-active-retrieval-v1-2 if approved'],
  },
  {
    contentId: 'activity-active-retrieval-application-v1-2',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Archival v1.2.0 scenario branch.',
    editorialClarity: 'Superseded by v1.3.1.',
    frenchArabicEquivalence: 'Aligned.',
    ambiguityOrUnsupportedClaims: 'Superseded lineage.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Retire alongside lesson-active-retrieval-v1-2 if approved'],
  },
  {
    contentId: 'activity-active-retrieval-final-order-v1-2',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.0',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Archival v1.2.0 ordering activity.',
    editorialClarity: 'Superseded by constructed recall in v1.3.1.',
    frenchArabicEquivalence: 'Aligned.',
    ambiguityOrUnsupportedClaims: 'Superseded lineage.',
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Retire alongside lesson-active-retrieval-v1-2 if approved'],
  },

  // Batch A3 refined v1.3.3 review candidate (added closing consolidation anchor)
  {
    contentId: 'lesson-active-retrieval-v1-3',
    contentKind: 'lesson',
    lifecycleStatus: 'draft',
    version: '1.3.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Primary non-clinical supplementary candidate teaching attempt-then-verify retrieval strategy in a nursing study/ward-organization framing.',
    editorialClarity: 'Batch A3 v1.3.3 consolidation: builds on A2 loop diagram, spacing scenario, and fresh transfer vignette by adding lesson-active-retrieval-v1-3-summary closure anchor.',
    frenchArabicEquivalence: 'Full FR/EN/AR coverage prepared; awaits independent bilingual sign-off before replacing legacy lesson-active-retrieval.',
    ambiguityOrUnsupportedClaims: 'Source source-roediger-butler-2011 carries A4 metadata_tension (secondary bibliographic verification without archived local full-text PDF); copy avoids efficacy/mastery claims.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: [
      'Awaiting named independent editorial, educational, and FR/EN/AR linguistic reviewer signatures for v1.3.3',
    ],
    baselineFreezeNote: 'Batch A2 v1.3.3 reinforced in A3 with closing summary consolidation while preserving version 1.3.3.',
  },
  {
    contentId: 'objective-active-retrieval-v1-3',
    contentKind: 'learning_objective',
    lifecycleStatus: 'draft',
    version: '1.3.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Apply-level non-clinical learning objective for active retrieval v1.3.3.',
    editorialClarity: 'Links discrimination MCQ as sole graded observation; constructed recall and scenario remain ungraded practice per A29/A40.',
    frenchArabicEquivalence: 'Full FR/EN/AR coverage prepared for independent review.',
    ambiguityOrUnsupportedClaims: 'None beyond parent v1.3.3 source caveat.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent v1.3.3 editorial/educational/linguistic sign-off'],
    baselineFreezeNote: 'Aligned with parent v1.3.3.',
  },
  {
    contentId: 'activity-active-retrieval-discrimination-v1-3',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.3.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: '4-option MCQ discriminating retrieval attempt from rereading and premature peeking.',
    editorialClarity: 'Upgraded with workplace stem, Socratic hint, option-level explanations, and full feedbackSpec.',
    frenchArabicEquivalence: 'Awaiting independent v1.3.3 FR/AR verification.',
    ambiguityOrUnsupportedClaims: 'None.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent v1.3.3 editorial/linguistic sign-off'],
    baselineFreezeNote: 'Aligned with parent v1.3.3.',
  },
  {
    contentId: 'activity-active-retrieval-application-v1-3',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.3.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: '2-step ungraded branching transfer scenario applying recall-check-revisit to a new non-clinical logistics note (Amine).',
    editorialClarity: 'Batch A2 replacement eliminating verbatim 7:45 worked-example echo and adding Step 2 spaced-repetition choice.',
    frenchArabicEquivalence: 'Awaiting independent v1.3.3 FR/AR verification.',
    ambiguityOrUnsupportedClaims: 'None.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent v1.3.3 editorial/linguistic sign-off'],
    baselineFreezeNote: 'Aligned with parent v1.3.3.',
  },
  {
    contentId: 'activity-active-retrieval-constructed-recall-v1-3',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.3.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Private ungraded constructed-recall prompt with self-checked model answer, hint, and feedbackSpec.',
    editorialClarity: 'Preserves ephemeral/non-recorded privacy guarantee while adding three-step recall hint and correctiveTakeaway.',
    frenchArabicEquivalence: 'Awaiting independent v1.3.3 FR/AR verification of comparison guidance and model answer.',
    ambiguityOrUnsupportedClaims: 'None.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent v1.3.3 editorial/linguistic sign-off'],
    baselineFreezeNote: 'Aligned with parent v1.3.3.',
  },

  // Batch A3/A7/A9 Category B M1-04 non-clinical reporting lesson (current v1.2.3; historical v1.2.2 boilerplate deduplication + v1.2.1 privacy remediation)
  {
    contentId: 'lesson-aes-exposure-and-reporting',
    contentKind: 'lesson',
    lifecycleStatus: 'draft',
    version: '1.2.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
    educationalPurpose: 'Teaches factual observation vs unverified inference and distinguishes factual notes from statutory filing/indemnity.',
    editorialClarity: 'Current v1.2.3 aligns the shared objective prerequisite and review metadata while preserving the Batch A3 v1.2.1 + A7 v1.2.2 Category B content: bracketed privacy placeholders ([Nom du patient] / [Numéro de chambre] / [Information médicale confidentielle]), 3-register visual, and fresh 14:10 / 11:05 / 22:15 vignettes.',
    frenchArabicEquivalence: 'Prepared FR/EN/AR; awaits CR-Q07 bilingual confirmation of "faits observés", "confidentialité", and "déclaration administrative" distinction.',
    ambiguityOrUnsupportedClaims: 'Category B draftable with explicit boundaries: cites Loi organique n° 2004-63 Art. 23 via INS archived PDF (not official JORT); clarifies Art. 23 covers confidentiality rather than standalone minimization or AES circuits. Cannot finalize/publish until CR-Q07 terminology, Art. 23 legal-privacy boundaries, and Module 1 clinical blockers clear.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar', 'educational_design', 'legal_privacy'],
    readinessDisposition: 'needs_bilingual_review',
    readinessCategory: 'category_b',
    remainingBlockers: [
      'CR-Q07: bilingual FR/AR alignment on factual note vs statutory declaration terminology',
      'Tunisian Law 2004-63 Art. 23 legal/privacy scope verification against official JORT text',
      'Named independent editorial and educational reviewers for current v1.2.3',
      'Module-level dependency: Module 1 also contains clinical-sensitive M1-L1/L2/L3',
    ],
    baselineFreezeNote: 'Historical provenance: Batch A3 v1.2.1 remediated the privacy example to explicit bracketed placeholders; Batch A7 v1.2.2 de-duplicated repetitive section framing while preserving Category B. Current v1.2.3 aligns the shared objective prerequisite and review metadata.',
  },
  {
    contentId: 'objective-aes-factual-reporting',
    contentKind: 'learning_objective',
    lifecycleStatus: 'draft',
    version: '1.2.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
    educationalPurpose: 'Apply-level objective separating observable circumstances from assumptions and statutory filings.',
    editorialClarity: 'Maps 2 upgraded MCQs + 1 matching activity as graded assessment; unrecorded rewrite recall remains ungraded practice.',
    frenchArabicEquivalence: 'Prepared FR/EN/AR for CR-Q07 bilingual review.',
    ambiguityOrUnsupportedClaims: 'Subject to parent Category B CR-Q07 and Article 23 boundaries.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar', 'educational_design'],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_b',
    remainingBlockers: ['Independent v1.2.3 editorial/bilingual sign-off'],
    baselineFreezeNote: 'Historical provenance: updated to A7 v1.2.2 Category B alongside M1-04 reconstruction. Current v1.2.3 aligns the prerequisite objective and review metadata.',
  },
  {
    contentId: 'activity-aes-factual-reporting',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    educationalPurpose: '4-option MCQ applying strictly factual note selection to a new 14:10 tray-splash vignette.',
    editorialClarity: 'Upgraded with fresh transfer context, hint, option feedback, and full feedbackSpec.',
    frenchArabicEquivalence: 'Awaiting independent v1.2.3 activity FR/AR sign-off.',
    ambiguityOrUnsupportedClaims: 'Preserves parent Category B CR-Q07 boundary.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar', 'educational_design'],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_b',
    remainingBlockers: ['Independent v1.2.3 activity editorial/bilingual sign-off'],
    baselineFreezeNote: 'Historical provenance: updated to A7 v1.2.2 alongside M1-04 reconstruction; current activity version is v1.2.3.',
  },
  {
    contentId: 'activity-aes-reporting-register-matching',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    educationalPurpose: 'Classification matching activity sorting 11:05 visor-splash fragments into observable facts, unsupported interpretations, or separate administrative filings.',
    editorialClarity: 'Uses existing matching renderer with explicit right_reuse_allowed policy, fresh 11:05 context, hint, retryPolicy, and complete feedbackSpec.',
    frenchArabicEquivalence: 'Prepared FR/EN/AR; awaits CR-Q07 bilingual verification.',
    ambiguityOrUnsupportedClaims: 'Preserves non-clinical/Art. 23 limits under Category B.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar', 'educational_design', 'legal_privacy'],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_b',
    remainingBlockers: ['Independent v1.2.3 activity editorial/bilingual/privacy sign-off'],
    baselineFreezeNote: 'Historical provenance: updated to A7 v1.2.2 alongside M1-04 reconstruction; current activity version is v1.2.3.',
  },
  {
    contentId: 'activity-aes-reporting-filing-boundary',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    educationalPurpose: '4-option MCQ distinguishing factual notes from administrative declaration or compensation filing.',
    editorialClarity: 'Upgraded with hint, option feedback, and full feedbackSpec enforcing Article 23 scope boundary.',
    frenchArabicEquivalence: 'Awaiting independent v1.2.3 activity FR/AR sign-off.',
    ambiguityOrUnsupportedClaims: 'Article 23 privacy boundary documented for legal/editorial verification under Category B.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar', 'legal_privacy'],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_b',
    remainingBlockers: ['Independent v1.2.3 activity editorial/bilingual/privacy sign-off'],
    baselineFreezeNote: 'Historical provenance: updated to A7 v1.2.2 alongside M1-04 reconstruction; current activity version is v1.2.3.',
  },
  {
    contentId: 'activity-aes-reporting-constructed-recall',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.3',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    educationalPurpose: 'Ungraded, unrecorded constructed-recall exercise practicing factual de-identified rewriting using explicit non-identifying placeholders.',
    editorialClarity: 'Component-local private text input; A3 v1.2.1 replaces previous personal-name example with explicit bracketed placeholders ([Nom du patient], [Numéro de chambre], [Information médicale confidentielle]) on a 22:15 draft note.',
    frenchArabicEquivalence: 'Prepared FR/EN/AR; awaits independent bilingual verification.',
    ambiguityOrUnsupportedClaims: 'Maintains unrecorded privacy guarantee and Article 23 confidentiality caveat under Category B.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar', 'educational_design', 'legal_privacy'],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_b',
    remainingBlockers: ['Independent v1.2.3 activity editorial/bilingual/privacy sign-off'],
    baselineFreezeNote: 'Historical provenance: updated to A7 v1.2.2 with explicit placeholder-based privacy remediation; current activity version is v1.2.3.',
  },

  // Batch A3 consolidated M5-01 non-clinical work-organization prevention lesson (Category A)
  {
    contentId: 'lesson-prevention-system-safety',
    contentKind: 'lesson',
    lifecycleStatus: 'draft',
    version: '1.2.1',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    educationalPurpose: 'Non-clinical work-organization lesson explaining cross-role collaboration and circumstance awareness for AES prevention.',
    editorialClarity: 'Batch A3 v1.2.1 refinement: retains multi-layer diagram, 3-angle comparison table, and 2-step branching debrief scenario, adding dedicated closing consolidation summary (lesson-prevention-system-safety-summary).',
    frenchArabicEquivalence: 'Prepared FR/EN/AR; awaits independent confirmation of "collaboration entre métiers", "circonstances", and "récidive".',
    ambiguityOrUnsupportedClaims: 'Guide 2025 pp. 21–22 §§8 & 8.4 verified locally; secondary reserve studies kept intentionally unlinked pending full-text review.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: [
      'Awaiting named independent editorial, educational, and bilingual FR/AR reviewer signatures for A3 v1.2.1',
      'Module-level dependency: Module 5 also contains clinical-sensitive M5-L2 and M5-L3',
    ],
    baselineFreezeNote: 'Batch A2 v1.2.0 consolidated to A3 v1.2.1 with closing retention anchor.',
  },
  {
    contentId: 'objective-system-level-prevention',
    contentKind: 'learning_objective',
    lifecycleStatus: 'draft',
    version: '1.2.1',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    educationalPurpose: 'Apply-level non-clinical objective connecting workplace collaboration and circumstance records.',
    editorialClarity: 'Maps 2 upgraded MCQs + 1 matching activity as graded assessment; 2-step scenario branch remains ungraded exploration.',
    frenchArabicEquivalence: 'Prepared FR/EN/AR for independent review.',
    ambiguityOrUnsupportedClaims: 'None.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent A3 v1.2.1 editorial/bilingual sign-off'],
    baselineFreezeNote: 'Updated to A3 v1.2.1 alongside M5-01 upgrade.',
  },
  {
    contentId: 'activity-prevention-system-safety',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.1',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    educationalPurpose: '4-option MCQ recalling the two Guide 2025 organizational prevention cues.',
    editorialClarity: 'Upgraded with facility framing, hint, option feedback, and full feedbackSpec.',
    frenchArabicEquivalence: 'Awaiting independent A3 v1.2.1 FR/AR sign-off.',
    ambiguityOrUnsupportedClaims: 'None.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent A3 v1.2.1 editorial/bilingual sign-off'],
    baselineFreezeNote: 'Updated to A3 v1.2.1 alongside M5-01 upgrade.',
  },
  {
    contentId: 'activity-prevention-role-collaboration-matching',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.1',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    educationalPurpose: 'One-to-one matching exercise linking workplace observations to Guide pp. 21-22 organizational prevention levers.',
    editorialClarity: 'Explicit one_to_one pairingPolicy, hint, retryPolicy, and complete feedbackSpec.',
    frenchArabicEquivalence: 'Prepared FR/EN/AR; awaits independent bilingual sign-off.',
    ambiguityOrUnsupportedClaims: 'Strictly bounded to Guide pp. 21-22 text without facility-rule fabrication.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent A3 v1.2.1 editorial/bilingual sign-off'],
    baselineFreezeNote: 'Updated to A3 v1.2.1 alongside M5-01 upgrade.',
  },
  {
    contentId: 'activity-prevention-system-safety-application',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.1',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    educationalPurpose: '4-option applied MCQ reading a fictional event note without inventing local causality.',
    editorialClarity: 'Upgraded with hint, option feedback, and full feedbackSpec.',
    frenchArabicEquivalence: 'Awaiting independent A3 v1.2.1 FR/AR sign-off.',
    ambiguityOrUnsupportedClaims: 'None.',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent A3 v1.2.1 editorial/bilingual sign-off'],
    baselineFreezeNote: 'Updated to A3 v1.2.1 alongside M5-01 upgrade.',
  },
  {
    contentId: 'activity-prevention-system-safety-scenario',
    contentKind: 'activity',
    lifecycleStatus: 'draft',
    version: '1.2.1',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    educationalPurpose: '2-step fictional duty-room branching scenario practicing non-blaming circumstance review across roles without fabricating hospital policy.',
    editorialClarity: 'Upgraded to 2 sequential nodes separating role mobilization (Step 1) from §8.4 work-stage reasoning (Step 2).',
    frenchArabicEquivalence: 'Prepared FR/EN/AR; awaits independent bilingual sign-off.',
    ambiguityOrUnsupportedClaims: 'Preserves A31 boundary (no unverified non-punitive or universal-SOP claims).',
    requiredReviewerTypes: [...NON_CLINICAL_SHARED_REVIEWERS],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent A3 v1.2.1 editorial/bilingual sign-off'],
    baselineFreezeNote: 'Updated to A3 v1.2.1 with 2-step scenario chain.',
  },

  // Educational glossary terms (4 domain/IPC/reporting + 10 educational_meta)
  {
    contentId: 'term-reporting',
    contentKind: 'glossary_term',
    lifecycleStatus: 'draft',
    version: 'A5',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: [],
    educationalPurpose: 'Defines factual descriptive incident note (Compte rendu) distinct from formal statutory declaration.',
    editorialClarity: 'Clear factual wording; intentionally unsourced as a general descriptive concept.',
    frenchArabicEquivalence: 'Tagged needs_expert_review in A5 to confirm separation from statutory Déclaration / التصريح (CR-Q07).',
    ambiguityOrUnsupportedClaims: 'Must remain clearly distinct from Tunisian statutory declaration rules.',
    requiredReviewerTypes: ['bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'needs_bilingual_review',
    readinessCategory: 'category_b',
    remainingBlockers: ['Qualified FR/AR bilingual confirmation separating Compte rendu / تقرير الواقعة from CR-Q07 التصريح/البلاغ'],
  },
  {
    contentId: 'term-hand-hygiene',
    contentKind: 'glossary_term',
    lifecycleStatus: 'draft',
    version: 'A5',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-who-handrub-poster-2009'],
    educationalPurpose: 'Defines general hand hygiene concept across prevention and WHO handrubbing lessons.',
    editorialClarity: 'Product-neutral wording; cites verified WHO poster and Tunisian Guide 2025.',
    frenchArabicEquivalence: 'Tagged needs_expert_review in A5 for nursing-educational WHO terminology validation.',
    ambiguityOrUnsupportedClaims: 'Cross-links clinical animation/lessons despite educational category; keep strictly product-neutral until WHO animation sign-off.',
    requiredReviewerTypes: ['bilingual_fr_ar', 'nursing_educational', 'editorial'],
    readinessDisposition: 'needs_bilingual_review',
    readinessCategory: 'category_b',
    remainingBlockers: ['Nursing-educational and FR/AR linguistic review of WHO terminology scope'],
  },
  {
    contentId: 'term-housekeeping',
    contentKind: 'glossary_term',
    lifecycleStatus: 'draft',
    version: 'A5',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: [],
    educationalPurpose: 'Defines material and procedural care-space organization supporting safer M5 practices.',
    editorialClarity: 'Concise, aligned across FR/EN/AR.',
    frenchArabicEquivalence: 'Aligned (A5); standard editorial pass remaining.',
    ambiguityOrUnsupportedClaims: 'Intentionally unsourced general organizational concept.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar'],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent editorial/bilingual sign-off'],
  },
  {
    contentId: 'term-prevention',
    contentKind: 'glossary_term',
    lifecycleStatus: 'draft',
    version: 'A5',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: [],
    educationalPurpose: 'Defines risk-reduction prevention concept linked to M5 lessons.',
    editorialClarity: 'Concise, aligned across FR/EN/AR.',
    frenchArabicEquivalence: 'Aligned (A5); standard editorial pass remaining.',
    ambiguityOrUnsupportedClaims: 'Intentionally unsourced general concept.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar'],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent editorial/bilingual sign-off'],
  },
  {
    contentId: 'term-retrieval',
    contentKind: 'glossary_term',
    lifecycleStatus: 'draft',
    version: 'A5',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: ['source-roediger-butler-2011'],
    educationalPurpose: 'Defines active knowledge retrieval (study method taught in active-retrieval lessons).',
    editorialClarity: 'Aligned in A5; substantively supports the published active-retrieval lesson.',
    frenchArabicEquivalence: 'Aligned (A5); confirms الاستدعاء/الاسترجاع usage.',
    ambiguityOrUnsupportedClaims: 'Carries source-roediger-butler-2011 metadata_tension caveat; currently classified under educational_meta domain despite direct learning-content linkage.',
    requiredReviewerTypes: ['editorial', 'bilingual_fr_ar', 'educational_design'],
    readinessDisposition: 'ready_for_editorial_review',
    readinessCategory: 'category_a',
    remainingBlockers: ['Independent editorial/bilingual review (recommended to retain even if pure UI meta terms are withdrawn)'],
  },
  ...([
    ['term-lesson', 'Defines "Lesson" UI/curriculum unit.', 'platform_ui'],
    ['term-quiz', 'Defines "Quiz" using a term absent from SANAD UI localization ("Activité").', 'platform_ui'],
    ['term-scenario', 'Defines learning scenario format already explained inline inside scenario screens.', 'instructional_format'],
    ['term-feedback', 'Defines post-activity feedback mechanics covered by UI headings.', 'platform_ui'],
    ['term-glossary', 'Defines "Glossary" already disambiguated in A2 navigation headers.', 'platform_ui'],
    ['term-academy', 'Defines "Academy" workspace/section label.', 'platform_ui'],
    ['term-module', 'Defines curriculum "Module" container.', 'platform_ui'],
    ['term-alias', 'Defines internal glossary search-alias mechanism.', 'platform_ui'],
    ['term-published', 'Defines internal editorial lifecycle state invisible to published-only learners.', 'platform_lifecycle'],
  ] as const).map(([termId, purpose, kind]): NonClinicalReadinessRecord => ({
    contentId: termId,
    contentKind: 'glossary_term',
    lifecycleStatus: 'draft',
    version: 'A5',
    availableLocales: ['fr', 'en', 'ar'],
    sourceReferenceIds: [],
    educationalPurpose: purpose,
    editorialClarity: 'Aligned linguistically in A5, but represents platform/UI or workflow metadata rather than nursing AES domain knowledge.',
    frenchArabicEquivalence: 'Aligned (A5).',
    ambiguityOrUnsupportedClaims: `Meta-UI entry (${kind}) kept non-clinical and unsourced without fabricated references.`,
    requiredReviewerTypes: ['editorial'],
    readinessDisposition: 'withdrawal_candidate',
    readinessCategory: 'category_a',
    remainingBlockers: ['Product owner / editorial decision on whether to withdraw or keep out of healthcare glossary'],
  })),
];

export const META_GLOSSARY_TERM_DISPOSITIONS: MetaGlossaryTermDispositionRecord[] = [
  {
    termId: 'term-lesson',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'low',
    uiLocalizationOverlapKeys: ['academy.glossary.relatedLessons', 'academy.lesson.glossaryTerms', 'academy.progress.lessonCompleted'],
    definitionClarity: 'Clear definition, though self-evident in UI.',
    frArConsistency: 'Aligned (Leçon / الدرس).',
    recommendedOption: 'withdrawal_candidate',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Curriculum-navigation term rather than AES domain vocabulary; keep "Leçon/الدرس" in UI localization.',
  },
  {
    termId: 'term-quiz',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'low',
    uiLocalizationOverlapKeys: [],
    definitionClarity: 'Non-punitive wording aligned in A5, yet "Quiz" does not match SANAD UI terminology ("Activité").',
    frArConsistency: 'Aligned (Quiz / اختبار قصير).',
    recommendedOption: 'withdrawal_candidate',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Unneeded UI/assessment jargon not even used in UI localization keys (0 hits for quiz).',
  },
  {
    termId: 'term-scenario',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'moderate',
    uiLocalizationOverlapKeys: ['academy.scenario.instructions', 'academy.scenario.complete'],
    definitionClarity: 'Clear; explains branching case learning format.',
    frArConsistency: 'Fixed in A5 (مسار تعليمي replacing منهج تعليمي).',
    recommendedOption: 'ui_only_localization',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Explained sufficiently inside scenario screen instructions; keep UI copy in academy.scenario.* and withdraw from medical glossary.',
  },
  {
    termId: 'term-retrieval',
    belongsInHealthGlossary: true,
    isPlatformUiLabel: false,
    learnerValue: 'high',
    uiLocalizationOverlapKeys: [],
    definitionClarity: 'Clear, evidence-backed learning-science definition tied to published pilot lesson.',
    frArConsistency: 'Aligned in A5 (Rappel de connaissances / استدعاء المعرفة).',
    recommendedOption: 'retain',
    readinessDisposition: 'ready_for_editorial_review',
    rationale: 'Genuine pedagogical concept taught by published lesson-active-retrieval and v1.3.1 (0 UI key duplication; cites source-roediger-butler-2011). Retain.',
  },
  {
    termId: 'term-feedback',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'low',
    uiLocalizationOverlapKeys: ['academy.feedback.answerSpecific', 'academy.feedback.rationale', 'academy.feedback.takeaway'],
    definitionClarity: 'Accurate but explains UI response behavior; learners see "Explication", "Pourquoi", "À retenir" instead.',
    frArConsistency: 'Aligned (Rétroaction / التغذية الراجعة).',
    recommendedOption: 'withdrawal_candidate',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Platform mechanics term unnecessary in healthcare-professional glossary.',
  },
  {
    termId: 'term-glossary',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'low',
    uiLocalizationOverlapKeys: ['academy.glossary.title', 'academy.glossary'],
    definitionClarity: 'Clear, disambiguated from Help Glossary in A2/A5.',
    frArConsistency: 'Aligned (Glossaire / المسرد).',
    recommendedOption: 'ui_only_localization',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Navigation UI chrome already explained by A2 header/subtitle copy rather than a domain concept.',
  },
  {
    termId: 'term-academy',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'low',
    uiLocalizationOverlapKeys: ['academy.title', 'nurse.education.academyTitle', 'help.link.academy'],
    definitionClarity: 'Clear description of Academy section.',
    frArConsistency: 'Aligned (Académie / الأكاديمية).',
    recommendedOption: 'ui_only_localization',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Product navigation concept belonging in onboarding/landing localization rather than AES glossary.',
  },
  {
    termId: 'term-module',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'low',
    uiLocalizationOverlapKeys: ['academy.landing.curriculumTitle', 'academy.module.objectives', 'academy.module.noLessons'],
    definitionClarity: 'Clear container definition.',
    frArConsistency: 'Aligned (Module / الوحدة).',
    recommendedOption: 'withdrawal_candidate',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Structural UI container term duplicating workspace/academy navigation copy.',
  },
  {
    termId: 'term-alias',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'low',
    uiLocalizationOverlapKeys: ['academy.glossary.aliases'],
    definitionClarity: 'Clear description of glossary search synonym behavior.',
    frArConsistency: 'Aligned (Alias / الاسم البديل).',
    recommendedOption: 'withdrawal_candidate',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Internal search UX metadata; UI label "Autres termes / يُعرف أيضاً باسم" is self-explanatory.',
  },
  {
    termId: 'term-published',
    belongsInHealthGlossary: false,
    isPlatformUiLabel: true,
    learnerValue: 'low',
    uiLocalizationOverlapKeys: ['academy.module.published', 'academy.search.noPublishedContent'],
    definitionClarity: 'Describes internal governance lifecycle ("après passage du cycle de publication prévu").',
    frArConsistency: 'Aligned (Contenu publié / محتوى منشور).',
    recommendedOption: 'withdrawal_candidate',
    readinessDisposition: 'withdrawal_candidate',
    rationale: 'Internal publishing workflow jargon irrelevant to learners accessing published-only content.',
  },
];

export const CLINICAL_BLOCKED_ITEMS_REGISTER: ClinicalBlockerRegisterRecord[] = [
  {
    blockerId: 'CR-Q07',
    groupedBlockerCodes: ['CR-Q07'],
    title: 'Statutory & Tunisian institutional Arabic/French terminology harmonization',
    affectedContentIds: [
      'lesson-aes-routes-categories',
      'lesson-aes-exposure-and-reporting',
      'lesson-professional-consultation-boundary',
      'module-consult-promptly-lesson-02',
      'module-consult-promptly-lesson-04',
      'module-understand-followup-lesson-03',
      'module-understand-followup-lesson-04',
      'lesson-prevention-standard-precautions',
    ],
    affectedTerminologyIds: ['term-declaration', 'term-standard-precautions', 'term-consultation', 'term-ppe'],
    unresolvedQuestion: 'Arbitrate statutory Arabic terms across Academy and Help Glossary: التصريح vs البلاغ/الإبلاغ; الاحتياطات القياسية vs المعيارية; طبيب الشغل vs طبيب العمل; معدات الحماية vs الوقاية.',
    whyExternalAuthorityRequired: 'Statutory Tunisian labor/health decrees and nursing practice determine canonical official Arabic institutional names.',
    requiredReviewerExpertise: ['tunisian_clinical', 'bilingual_fr_ar'],
    relatedSourceIds: ['source-guide-national-aes-2025'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Preserve canonical forms alongside searchable A5 aliases; keep the in-lesson Academy glossary experience.'],
    prohibitedWork: ['Do not unilaterally overwrite Help Glossary (glossary.term1..14) or force regional variants into canonical status.'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'C-1',
    groupedBlockerCodes: ['C-1'],
    title: 'Antiseptic agent, concentration, and first-aid sequence scope',
    affectedContentIds: [
      'lesson-immediate-response-boundary',
      'module-react-immediately-lesson-02',
      'module-react-immediately-lesson-03',
      'module-react-immediately-lesson-04',
      'lesson-immediate-exposure-response',
    ],
    affectedTerminologyIds: ['term-first-aid'],
    unresolvedQuestion: 'Confirm approved Tunisian antiseptic agent/class (e.g., Dakin vs chlorhexidine vs povidone-iodine), contact duration, and soap/water washing sequence.',
    whyExternalAuthorityRequired: 'Guide National AES 2025 p. 13 §7.1 mentions local antiseptics without specifying agent or duration; product instructions are clinically consequential.',
    requiredReviewerExpertise: ['tunisian_clinical', 'nursing_educational'],
    relatedSourceIds: ['source-guide-national-aes-2025'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Maintain protocol-neutral wording citing p. 13 §7.1 explicitly as bounded.'],
    prohibitedWork: ['Do not name an unapproved antiseptic agent, concentration, or soak duration.'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'CR-Q02',
    groupedBlockerCodes: ['CR-Q02'],
    title: 'Ocular and mucosal rinse duration discrepancy',
    affectedContentIds: [
      'module-react-immediately-lesson-02',
      'module-react-immediately-lesson-03',
      'lesson-immediate-exposure-response',
      'activity-p25-exposure-wash',
    ],
    affectedTerminologyIds: ['term-first-aid', 'term-mucocutaneous'],
    unresolvedQuestion: 'Reconcile conflicting 5 min vs 5–10 min vs 10–15 min ocular/mucosal irrigation durations across regional/national clinical sources.',
    whyExternalAuthorityRequired: 'First-aid duration affects post-exposure tissue outcome and must come from authorized Tunisian clinical protocol sign-off.',
    requiredReviewerExpertise: ['tunisian_clinical', 'nursing_educational'],
    relatedSourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Keep M2-03 in plannedLessonIds and maintain duration-free wording in animation scope cards.'],
    prohibitedWork: ['Do not author M2-03 content or insert any rinse duration (5, 10, or 15 minutes).'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'CR-21 / CR-Q08',
    groupedBlockerCodes: ['CR-21', 'CR-Q08'],
    title: 'Needle recapping exception vs one-handed scoop technique',
    affectedContentIds: ['lesson-prevention-sharps-workspace', 'activity-prevention-sharps-workspace'],
    affectedTerminologyIds: ['term-recap', 'term-sharps-container'],
    unresolvedQuestion: 'Confirm whether Guide 2025 p. 22 no-recapping guidance permits any clinical exception (e.g., one-handed scoop) in specific Tunisian hospital contexts.',
    whyExternalAuthorityRequired: 'Clinical sharps handling policy cannot be inferred outside official Tunisian IPC governance.',
    requiredReviewerExpertise: ['tunisian_clinical', 'nursing_educational'],
    relatedSourceIds: ['source-guide-national-aes-2025'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Keep existing M5-L3 descriptive p. 22 wording frozen per A33 review package.'],
    prohibitedWork: ['Do not add local disposal steps, fill-line claims, or exception instructions.'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'G-1 / CR-10 & G-2',
    groupedBlockerCodes: ['G-1', 'CR-10', 'G-2'],
    title: 'Serological follow-up schedule (M1/M3/M4 vs S6/S12/M6) & HBV monitoring',
    affectedContentIds: ['lesson-professional-follow-up-boundary', 'module-understand-followup-lesson-02', 'module-understand-followup-lesson-03', 'module-understand-followup-lesson-04'],
    affectedTerminologyIds: ['term-medical-follow-up', 'term-serology'],
    unresolvedQuestion: 'Harmonize Tunisian follow-up milestone intervals across M1/M3/M4 vs S6/S12/M6 and HBV anti-HBs/vaccination follow-up paths.',
    whyExternalAuthorityRequired: 'Contradictory clinical schedules require explicit Ministry / specialist clinician adjudication.',
    requiredReviewerExpertise: ['tunisian_clinical', 'bilingual_fr_ar'],
    relatedSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-who-post-exposure-prophylaxis-2024', 'source-baraketi-2026'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Retain schedule-free boundary framing in M4-L1 and authored draft M4-02; authored draft M4-03 (schedule-free results-literacy theme) awaits named clinical/bilingual/editorial/legal review; owner decision F05 confirms five-dimension schedule-free scope as authoritative; owner decision F04 retains live temporary Arabic title with qualified Arabic/French bilingual review still mandatory and unapproved; keep planned placeholder M4-04 blocked pending owner adjudication.'],
    prohibitedWork: ['Do not insert follow-up calendar dates, serology panels, or automatic app schedules.'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'H-1',
    groupedBlockerCodes: ['H-1'],
    title: 'Urgent clinical consultation (<4 h PEP window) vs 48 h statutory declaration timing',
    affectedContentIds: ['lesson-professional-consultation-boundary', 'module-consult-promptly-lesson-02', 'module-consult-promptly-lesson-03', 'module-consult-promptly-lesson-04'],
    affectedTerminologyIds: ['term-consultation', 'term-declaration'],
    unresolvedQuestion: 'Define how Academy distinguishes clinical urgency for PEP evaluation (up to 4 hours / 48–72 hours max window) from statutory 48 h administrative CNAM declaration without conflicting deadlines.',
    whyExternalAuthorityRequired: 'Requires verified clinical urgency framing plus Tunisian occupational/CNAM legal circular verification.',
    requiredReviewerExpertise: ['tunisian_clinical', 'legal_privacy'],
    relatedSourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024', 'source-dssb-arv-2022'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Keep M3-L1 timeline-free and keep M3-02/03/04 as unauthored planned slots.'],
    prohibitedWork: ['Do not set clinical urgency timers, PEP cutoffs, or local hospital triage circuits in code.'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'M2-AR-SEMANTIC',
    groupedBlockerCodes: ['M2-AR-SEMANTIC'],
    title: 'Arabic semantic defect in lesson-immediate-response-boundary ("هذه المتابعة")',
    affectedContentIds: [M2_DEFECT_LESSON_ID, M2_DEFECT_SECTION_ID],
    affectedTerminologyIds: ['term-first-aid', 'term-medical-follow-up'],
    unresolvedQuestion: 'Confirm replacement of "هذه المتابعة" ("this follow-up") with "هذا التمييز" ("this distinction") so M2 route differentiation cannot be misread as longitudinal medical follow-up.',
    whyExternalAuthorityRequired: 'Clinical and bilingual reviewers must sign off on clinical lesson text edits before mutating clinical route-differentiation copy.',
    requiredReviewerExpertise: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    relatedSourceIds: ['source-guide-national-aes-2025'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Preserve recorded candidate inside lessonReviewPackages reviewerQuestions and flag via M2 defect detection.'],
    prohibitedWork: ['Do not silently remove or replace "هذه المتابعة" in lesson-immediate-response-boundary-explanation without clinical/bilingual sign-off.'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'PEAU-SAINE-LESEE',
    groupedBlockerCodes: ['PEAU-SAINE-LESEE'],
    title: 'Clinical boundary between intact skin, micro-lesion, and damaged skin',
    affectedContentIds: ['lesson-aes-definition', 'lesson-aes-routes-categories', 'lesson-aes-fluids-and-risk'],
    affectedTerminologyIds: ['term-mucocutaneous', 'term-percutaneous'],
    unresolvedQuestion: 'Establish clinical definition and triage boundary for peau saine, peau lésée, and uncertain micro-lesions so learners do not self-exclude exposures.',
    whyExternalAuthorityRequired: 'Requires Tunisian clinician decision on AES inclusion/exclusion edge cases and Arabic term alignment (جلد متضرر vs غير سليم).',
    requiredReviewerExpertise: ['tunisian_clinical', 'bilingual_fr_ar'],
    relatedSourceIds: ['source-guide-national-aes-2025'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Structural slot preparation and bounded draft pedagogy preserving PEAU-SAINE-LESEE caution without auto-clearing micro-lesions.'],
    prohibitedWork: ['Do not publish clinical risk rules or standalone definitions without clinician review.'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'TN-OCC-ROLE-TERMINOLOGY',
    groupedBlockerCodes: ['TN-OCC-ROLE-TERMINOLOGY'],
    title: 'Tunisian occupational-health roles & nurse vs physician J0/PEP authority',
    affectedContentIds: ['lesson-p14-reporting-and-prevention-scenario', 'lesson-professional-consultation-boundary', 'module-consult-promptly-lesson-03', 'module-consult-promptly-lesson-04'],
    affectedTerminologyIds: ['term-consultation', 'term-declaration'],
    unresolvedQuestion: 'Specify exact nurse vs médecin référent vs médecin du travail responsibilities at J0 baseline, CMI issuance, and PEP prescribing.',
    whyExternalAuthorityRequired: 'Tunisian statutory and clinical authority boundaries prohibit nurses or software from making diagnostic or PEP prescription decisions.',
    requiredReviewerExpertise: ['tunisian_clinical', 'legal_privacy', 'nursing_educational'],
    relatedSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Structural slot inventory only; keep Médecin du travail / Référent / CMI unauthored.'],
    prohibitedWork: ['Do not imply nurse prescriptive authority or app clinical triage.'],
    lifecycleStatus: 'active',
  },
  {
    blockerId: 'BARAKETI-DOI-CONFLICT',
    groupedBlockerCodes: ['BARAKETI-DOI-CONFLICT'],
    title: 'Baraketi AJIC DOI conflict resolved — canonical DOI established, superseded variant deactivated (PMID 42962767)',
    affectedContentIds: ['lesson-professional-follow-up-boundary', 'claim-professional-follow-up-boundary', 'claim-followup-five-dimensions'],
    affectedTerminologyIds: ['term-medical-follow-up'],
    unresolvedQuestion: 'None remaining — canonical DOI 10.1016/j.ajic.2026.10.021 established; 10.1016/j.ajic.2025.09.020 deactivated as non-canonical superseded variant.',
    whyExternalAuthorityRequired: 'Canonical DOI identified from publisher/PubMed record; full text remains unretrieved, so evidence remains abstract/bibliographic scope only.',
    requiredReviewerExpertise: ['technical', 'editorial'],
    relatedSourceIds: ['source-baraketi-2026'],
    currentLifecycleStatuses: ['draft', 'under_clinical_review'],
    safePreResolutionWork: ['Canonical DOI recorded on source-baraketi-2026; superseded variant deactivated; evidence limitation (abstract only, full text not retrieved) preserved.'],
    prohibitedWork: ['Do not upgrade retrieval status to full-text verified; do not derive schedules, thresholds, or diagnostic rules from abstract scope alone.'],
    lifecycleStatus: 'resolved',
  },
];

export interface CanonicalBlockerCrosswalkRecord {
  registerEntryId: string;
  atomicBlockerCodes: string[];
  aliasesAndHistoricalRefs: string[];
  affectedContentIds: string[];
  affectedTerminologyIds: string[];
  status: 'open_external_adjudication_required';
  lifecycleStatus: 'active' | 'resolved';
}

export const CANONICAL_BLOCKER_CROSSWALK: CanonicalBlockerCrosswalkRecord[] = [
  {
    registerEntryId: 'CR-Q07',
    atomicBlockerCodes: ['CR-Q07'],
    aliasesAndHistoricalRefs: ['CLIN-09', 'CR-Q03', 'DEFECT-LOC-004'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[0].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[0].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'C-1',
    atomicBlockerCodes: ['C-1'],
    aliasesAndHistoricalRefs: ['CR-01', 'CR-02', 'CR-04', 'CLIN-04'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[1].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[1].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'CR-Q02',
    atomicBlockerCodes: ['CR-Q02'],
    aliasesAndHistoricalRefs: ['CR-03', 'CLIN-05'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[2].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[2].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'CR-21 / CR-Q08',
    atomicBlockerCodes: ['CR-21', 'CR-Q08'],
    aliasesAndHistoricalRefs: ['CR-15', 'CR-16'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[3].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[3].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'G-1 / CR-10 & G-2',
    atomicBlockerCodes: ['G-1', 'CR-10', 'G-2'],
    aliasesAndHistoricalRefs: ['F-1', 'CR-09', 'CR-11', 'CR-18', 'CLIN-06', 'CLIN-07'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[4].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[4].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'H-1',
    atomicBlockerCodes: ['H-1'],
    aliasesAndHistoricalRefs: ['CR-13', 'CR-14', 'CLIN-08'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[5].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[5].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'M2-AR-SEMANTIC',
    atomicBlockerCodes: ['M2-AR-SEMANTIC'],
    aliasesAndHistoricalRefs: ['"هذه المتابعة" defect'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[6].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[6].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'PEAU-SAINE-LESEE',
    atomicBlockerCodes: ['PEAU-SAINE-LESEE'],
    aliasesAndHistoricalRefs: ['CR-22', 'CR-12', 'CR-17', 'P6-OQ-022'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[7].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[7].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'TN-OCC-ROLE-TERMINOLOGY',
    atomicBlockerCodes: ['TN-OCC-ROLE-TERMINOLOGY'],
    aliasesAndHistoricalRefs: ['CR-18', 'CR-20'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[8].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[8].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'active',
  },
  {
    registerEntryId: 'BARAKETI-DOI-CONFLICT',
    atomicBlockerCodes: ['BARAKETI-DOI-CONFLICT'],
    aliasesAndHistoricalRefs: ['source-baraketi-2026', 'PMID 42962767'],
    affectedContentIds: CLINICAL_BLOCKED_ITEMS_REGISTER[9].affectedContentIds,
    affectedTerminologyIds: CLINICAL_BLOCKED_ITEMS_REGISTER[9].affectedTerminologyIds,
    status: 'open_external_adjudication_required',
    lifecycleStatus: 'resolved',
  },
];

export const NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS: ReadonlyArray<{
  identifier: string;
  classification: 'owner_decision' | 'localization_outside_core_academy' | 'withdrawn_clinical_rule' | 'media_or_native_build';
  scopeNote: string;
}> = [
  {
    identifier: 'OWN-TRACK-A-GATE',
    classification: 'owner_decision',
    scopeNote: 'Owner authorization to open Track A independent non-clinical review for A40 v1.3.3 & M5-01 v1.2.1.',
  },
  {
    identifier: 'OWN-META-GLOSSARY',
    classification: 'owner_decision',
    scopeNote: 'Owner/editorial disposition of 9 educational UI meta-glossary terms.',
  },
  {
    identifier: 'OWN-A40-LEGACY',
    classification: 'owner_decision',
    scopeNote: 'Owner/editorial retirement decision for archival A40 v1.0.0–v1.2.0 chain.',
  },
  {
    identifier: 'OWN-F04-ARABIC-TITLE',
    classification: 'owner_decision',
    scopeNote: 'Owner decision 2026-12-19 / product owner: retain live temporary Arabic title ماذا تشمل المتابعة الطبية؟ for M4-02; do not restore historical ماذا يشمل المتابعة الطبية؟; qualified Arabic/French bilingual review remains mandatory and is not substituted by owner approval.',
  },
  {
    identifier: 'OWN-F05-FIVE-DIMENSION-SCOPE',
    classification: 'owner_decision',
    scopeNote: 'Owner decision 2026-12-19 / product owner: five-dimension Pillar IV scope is authoritative (clinical follow-up, biological follow-up, treatment follow-up when prescribed, psychological support, informational/communication continuity incl. confidentiality); five complementary educational categories, not five mandatory procedures; individualized adaptation cross-cutting, not a sixth dimension.',
  },
  {
    identifier: 'CR-08',
    classification: 'withdrawn_clinical_rule',
    scopeNote: 'PEP drug regimens withdrawn from SANAD core Academy scope.',
  },
  {
    identifier: 'CR-19',
    classification: 'withdrawn_clinical_rule',
    scopeNote: 'PEP viral-load stop rule withdrawn from SANAD core Academy scope.',
  },
  {
    identifier: 'DEFECT-LOC-001..003',
    classification: 'localization_outside_core_academy',
    scopeNote: 'Urgent/Help screen Arabic wording checks tracked in SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md.',
  },
  {
    identifier: 'CR-Q05',
    classification: 'media_or_native_build',
    scopeNote: 'P16-C CDC Example 1 PPE visual-clarity alignment pending animated video/clinical sign-off.',
  },
  {
    identifier: 'RM-0.4 / b17-not-ready',
    classification: 'media_or_native_build',
    scopeNote: 'P15 APK budget ceiling & unavailable offline video runtime seam.',
  },
  {
    identifier: 'RNSVGPath / SanadKeystoreModule',
    classification: 'media_or_native_build',
    scopeNote: 'Upstream Android native build defects outside pure Academy TypeScript scope.',
  },
];

export function getCanonicalBlockerCrosswalk(): CanonicalBlockerCrosswalkRecord[] {
  return CANONICAL_BLOCKER_CROSSWALK.map((entry) => ({
    ...entry,
    atomicBlockerCodes: [...entry.atomicBlockerCodes],
    aliasesAndHistoricalRefs: [...entry.aliasesAndHistoricalRefs],
    affectedContentIds: [...entry.affectedContentIds],
    affectedTerminologyIds: [...entry.affectedTerminologyIds],
  }));
}

export const MISSING_CLINICAL_GLOSSARY_SLOTS: MissingClinicalGlossarySlotRecord[] = [
  {
    proposedTermId: 'term-pep',
    conceptLabel: 'PEP / TPE (Prophylaxie post-exposition)',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Prophylaxie post-exposition (PEP / TPE)',
      ar: 'الوقاية بعد التعرض (\u2066PEP / TPE\u2069)',
    },
    requiredSourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024', 'source-dssb-arv-2022'],
    requiredAuthority: 'Tunisian occupational-health / infectious-disease clinical authority',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-arv',
    conceptLabel: 'ARV (Antirétroviraux)',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Antirétroviraux (ARV)',
      ar: 'مضادات الفيروسات القهقرية (\u2066ARV\u2069)',
    },
    requiredSourceIds: ['source-dssb-arv-2022', 'source-who-post-exposure-prophylaxis-2024'],
    requiredAuthority: 'Tunisian DSSB/PNLS ARV clinical authority',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-vih',
    conceptLabel: 'VIH (Virus de l’immunodéficience humaine)',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Virus de l’immunodéficience humaine (VIH)',
      ar: 'فيروس نقص المناعة البشرية (\u2066VIH\u2069)',
    },
    requiredSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    requiredAuthority: 'Tunisian clinical & medical-linguistic reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-vhb',
    conceptLabel: 'VHB (Virus de l’hépatite B)',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Virus de l’hépatite B (VHB)',
      ar: 'فيروس التهاب الكبد ب (\u2066VHB\u2069)',
    },
    unresolvedLabelQuestions: 'Confirm Arabic letter styling (ب vs B) consistently with Tunisian clinical usage.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian clinical & medical-linguistic reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-hbv-vaccination',
    conceptLabel: 'Vaccination contre l’hépatite B',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Vaccination contre l’hépatite B',
      ar: 'التلقيح ضد التهاب الكبد ب',
    },
    unresolvedLabelQuestions: 'Confirm التلقيح (Maghreb/Tunisian standard) vs التطعيم across app.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian occupational-health clinical authority (G-2)',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-anti-hbs',
    conceptLabel: 'Anticorps anti-HBs',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Anticorps anti-HBs',
      ar: 'الأجسام المضادة السطحية لالتهاب الكبد ب (\u2066Anti-HBs\u2069)',
    },
    unresolvedLabelQuestions: 'Confirm clinical seroprotection thresholds (>10 UI/L) only via approved protocol.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian clinical laboratory / occupational-health authority (G-2)',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-vhc',
    conceptLabel: 'VHC (Virus de l’hépatite C)',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Virus de l’hépatite C (VHC)',
      ar: 'فيروس التهاب الكبد ج (\u2066VHC\u2069)',
    },
    unresolvedLabelQuestions: 'Confirm Arabic letter styling (ج vs C) consistently with VHB.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian clinical & medical-linguistic reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-occupational-physician',
    conceptLabel: 'Médecin du travail',
    absenceStatus: 'absent',
    overlappingTermIds: ['term-consultation'],
    uncontroversialCandidateLabels: {
      fr: 'Médecin du travail',
    },
    unresolvedLabelQuestions: 'CR-Q07 conflict: طبيب الشغل vs طبيب العمل — Arabic canonical label withheld until statutory adjudication.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian statutory occupational-health authority & CR-Q07 reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'legal_privacy', 'bilingual_fr_ar'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-referring-physician',
    conceptLabel: 'Médecin référent',
    absenceStatus: 'partial_overlap_in_existing_term',
    overlappingTermIds: ['term-consultation'],
    uncontroversialCandidateLabels: {
      fr: 'Médecin référent',
      ar: 'الطبيب المرجع',
    },
    unresolvedLabelQuestions: 'Confirm institutional role boundary vs médecin du travail and emergency urgency officer.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian clinical & institutional governance reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-intact-skin',
    conceptLabel: 'Peau saine',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Peau saine',
      ar: 'الجلد السليم',
    },
    unresolvedLabelQuestions: 'Clinical exclusion scope for contact on intact skin requires clinical sign-off.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian clinical reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-damaged-skin',
    conceptLabel: 'Peau lésée',
    absenceStatus: 'partial_overlap_in_existing_term',
    overlappingTermIds: ['term-mucocutaneous'],
    uncontroversialCandidateLabels: {
      fr: 'Peau lésée',
    },
    unresolvedLabelQuestions: 'Harmonize جلد متضرر (Academy M1/M2) vs الجلد غير السليم (Help glossary.term4) and micro-lesion scope.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian clinical & bilingual reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-mucosal-ocular-rinsing',
    conceptLabel: 'Rinçage oculaire ou muqueux',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Rinçage oculaire ou muqueux',
    },
    unresolvedLabelQuestions: 'CR-Q02 rinse duration dispute (5 vs 10 vs 15 min) and AR wording (شطف / غسل) pending clinical validation.',
    requiredSourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    requiredAuthority: 'Tunisian clinical reviewer (CR-Q02)',
    requiredReviewTypes: ['tunisian_clinical', 'nursing_educational', 'bilingual_fr_ar'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-antiseptic',
    conceptLabel: 'Antiseptique',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Antiseptique',
      ar: 'مطهر',
    },
    unresolvedLabelQuestions: 'C-1 unresolved agent, concentration, and exposure-site contraindications (avoiding mucosal damage).',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian clinical / IPC reviewer (C-1)',
    requiredReviewTypes: ['tunisian_clinical', 'nursing_educational', 'bilingual_fr_ar'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-initial-medical-certificate',
    conceptLabel: 'CMI (Certificat médical initial)',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Certificat médical initial (CMI)',
      ar: 'الشهادة الطبية الأولية (\u2066CMI\u2069)',
    },
    unresolvedLabelQuestions: 'Confirm Tunisian CNAM / labor legal form wording and physician issuance responsibility.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian occupational-health & legal compliance reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'legal_privacy', 'bilingual_fr_ar'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-saline',
    conceptLabel: 'Sérum physiologique',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Sérum physiologique',
    },
    unresolvedLabelQuestions: 'M2 animation package flagged AR "المحلول الملحي" for clinical/linguistic sign-off alongside CR-Q02 ocular irrigation solution guidance.',
    requiredSourceIds: ['source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian clinical & bilingual reviewer',
    requiredReviewTypes: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-confidentiality',
    conceptLabel: 'Confidentialité',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Confidentialité',
      ar: 'السرية',
    },
    unresolvedLabelQuestions: 'Confirm statutory vs clinical confidentiality wording alongside source-patient anonymity.',
    requiredSourceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
    requiredAuthority: 'Tunisian privacy / legal & clinical reviewer',
    requiredReviewTypes: ['legal_privacy', 'tunisian_clinical', 'bilingual_fr_ar'],
    readinessDisposition: 'blocked',
  },
  {
    proposedTermId: 'term-law-2004-63',
    conceptLabel: 'Loi 2004-63 (Loi organique relative à la protection des données à caractère personnel)',
    absenceStatus: 'absent',
    overlappingTermIds: [],
    uncontroversialCandidateLabels: {
      fr: 'Loi organique n° 2004-63',
    },
    unresolvedLabelQuestions: 'Official JORT Arabic statute title and scope of Article 23 require legal/privacy verification beyond INS secondary PDF.',
    requiredSourceIds: ['source-tunisia-privacy-law-2004-63'],
    requiredAuthority: 'Tunisian data-protection / legal reviewer (INPDP / JORT reference)',
    requiredReviewTypes: ['legal_privacy', 'bilingual_fr_ar', 'editorial'],
    readinessDisposition: 'blocked',
  },
];

export const PLANNED_CORE_SLOT_READINESS_RECORDS: PlannedCoreSlotReadinessRecord[] = [
  {
    slotId: 'module-react-immediately-lesson-03',
    moduleId: 'module-react-immediately',
    intendedCurriculumPosition: 'M2-03 (3rd lesson in Module 2: Réagir immédiatement)',
    existingModuleLessonIds: [
      'lesson-immediate-response-boundary',
      'module-react-immediately-lesson-02',
      'module-react-immediately-lesson-03',
      'module-react-immediately-lesson-04',
    ],
    existingModuleObjectiveIds: [
      'objective-exposure-route-boundary',
      'objective-skin-percutaneous-wash',
      'objective-prohibited-gestures',
    ],
    expectedFocusSummary: 'Immediate ocular and mucous-membrane rinsing response (and intact-skin boundary).',
    knownSourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    blockingClinicalQuestions: ['CR-Q02 (ocular rinse duration 5 vs 10 vs 15 min)', 'C-1 (antiseptic contraindications on mucosa)', 'M2-01 AR defect clarification'],
    requiredReviewerExpertise: ['tunisian_clinical', 'nursing_educational', 'bilingual_fr_ar', 'editorial'],
    dependencies: ['Written CR-Q02 & C-1 resolution', 'Dedicated objective, section, activity, claim mapping, and review package authoring'],
    authoringPrerequisites: ['Authorized clinical-authoring batch after CR-Q02 & C-1 sign-off', 'Must include feedbackSpec.clinicalBoundary'],
    readinessDisposition: 'blocked',
  },
  {
    slotId: 'module-consult-promptly-lesson-02',
    moduleId: 'module-consult-promptly',
    intendedCurriculumPosition: 'M3-02 (2nd lesson in Module 3: Consulter sans délai)',
    existingModuleLessonIds: [
      'lesson-professional-consultation-boundary',
      'module-consult-promptly-lesson-02',
      'module-consult-promptly-lesson-03',
      'module-consult-promptly-lesson-04',
    ],
    existingModuleObjectiveIds: ['objective-professional-consultation-boundary'],
    expectedFocusSummary: 'Urgency window for immediate clinical evaluation and source-patient evaluation context.',
    knownSourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024', 'source-dssb-arv-2022'],
    blockingClinicalQuestions: ['H-1 (4h vs 48h/72h urgency communication)', 'CR-Q07 (referring/occupational physician Arabic role title)'],
    requiredReviewerExpertise: ['tunisian_clinical', 'nursing_educational', 'bilingual_fr_ar', 'editorial'],
    dependencies: ['Written H-1 & CR-Q07 closure', 'Clinical authority boundary definition'],
    authoringPrerequisites: ['Authorized clinical-authoring batch after H-1 sign-off', 'Claim-to-source mapping and objective authoring'],
    readinessDisposition: 'blocked',
  },
  {
    slotId: 'module-consult-promptly-lesson-03',
    moduleId: 'module-consult-promptly',
    intendedCurriculumPosition: 'M3-03 (3rd lesson in Module 3: Consulter sans délai)',
    existingModuleLessonIds: [
      'lesson-professional-consultation-boundary',
      'module-consult-promptly-lesson-02',
      'module-consult-promptly-lesson-03',
      'module-consult-promptly-lesson-04',
    ],
    existingModuleObjectiveIds: ['objective-professional-consultation-boundary'],
    expectedFocusSummary: 'J0 clinical evaluation, baseline serology, and physician-only PEP decision framework.',
    knownSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-who-post-exposure-prophylaxis-2024'],
    blockingClinicalQuestions: ['J0 physician-vs-nurse role boundaries', 'PEP / ARV eligibility wording', 'H-1 window clarity'],
    requiredReviewerExpertise: ['tunisian_clinical', 'nursing_educational', 'bilingual_fr_ar', 'editorial'],
    dependencies: ['Written J0/PEP clinical protocol verification', 'New PEP/ARV/VIH/VHB/VHC glossary terms'],
    authoringPrerequisites: ['Authorized clinical-authoring batch', 'Explicit non-prescriptive boundary wording'],
    readinessDisposition: 'blocked',
  },
  {
    slotId: 'module-consult-promptly-lesson-04',
    moduleId: 'module-consult-promptly',
    intendedCurriculumPosition: 'M3-04 (4th lesson in Module 3: Consulter sans délai)',
    existingModuleLessonIds: [
      'lesson-professional-consultation-boundary',
      'module-consult-promptly-lesson-02',
      'module-consult-promptly-lesson-03',
      'module-consult-promptly-lesson-04',
    ],
    existingModuleObjectiveIds: ['objective-professional-consultation-boundary'],
    expectedFocusSummary: 'Occupational accident declaration, Initial Medical Certificate (CMI), and institutional reporting pathway.',
    knownSourceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    blockingClinicalQuestions: ['CR-Q07 (Déclaration / التصريح / البلاغ)', 'H-1 48h CNAM administrative deadline verification', 'CMI legal/clinical responsibility'],
    requiredReviewerExpertise: ['tunisian_clinical', 'legal_privacy', 'bilingual_fr_ar', 'editorial'],
    dependencies: ['Verified Tunisian CNAM / occupational declaration circulars', 'CR-Q07 adjudication'],
    authoringPrerequisites: ['Statutory evidence sourcing + clinical/legal sign-off'],
    readinessDisposition: 'blocked',
  },
];

/**
 * Authoritative B14 reconciliation of the five Academy pillars and their 19 core slots.
 * This register never promotes source availability or completed research to approval.
 * Placeholder slots remain identifiers and blockers only; they are not invented lessons.
 */
export const ACADEMY_19_CORE_SLOT_READINESS_RECORDS: CoreSlotReadinessRecord[] = [
  {
    slotId: 'lesson-aes-definition', moduleId: 'module-understand-aes', pillar: 'M1', position: 1,
    existingLessonId: 'lesson-aes-definition', existingObjectiveIds: ['objective-aes-definition'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    claimMappingIds: ['claim-aes-definition'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['PEAU-SAINE-LESEE'],
    remainingBlockers: ['Named Tunisian clinical review of current v1.3.0 (A7 v1.2.0 historical baseline)', 'Bilingual FR/AR & nursing-educational sign-off'],
  },
  {
    slotId: 'lesson-aes-routes-categories', moduleId: 'module-understand-aes', pillar: 'M1', position: 2,
    existingLessonId: 'lesson-aes-routes-categories', existingObjectiveIds: ['objective-aes-routes'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    claimMappingIds: ['claim-aes-routes'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['PEAU-SAINE-LESEE', 'CR-Q07'],
    remainingBlockers: ['Clinical skin-integrity adjudication (PEAU-SAINE-LESEE)', 'Bilingual terminology & current v1.3.0 sign-off (A7 v1.2.0 historical baseline)'],
  },
  {
    slotId: 'lesson-aes-fluids-and-risk', moduleId: 'module-understand-aes', pillar: 'M1', position: 3,
    existingLessonId: 'lesson-aes-fluids-and-risk', existingObjectiveIds: ['objective-aes-fluids'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    claimMappingIds: ['claim-aes-fluids-risk'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['PEAU-SAINE-LESEE'],
    remainingBlockers: ['Named Tunisian clinical & DSSB fluid-risk verification of current v1.3.0 (A7 v1.2.0 historical baseline)', 'Bilingual FR/AR & nursing-educational sign-off'],
  },
  {
    slotId: 'lesson-aes-exposure-and-reporting', moduleId: 'module-understand-aes', pillar: 'M1', position: 4,
    existingLessonId: 'lesson-aes-exposure-and-reporting', existingObjectiveIds: ['objective-aes-factual-reporting'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'non_clinical',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
    claimMappingIds: ['claim-aes-factual-reporting'],
    clinicalReviewStatus: 'not_required_non_clinical', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['CR-Q07'],
    remainingBlockers: [
      'CR-Q07: bilingual FR/AR terminology verification separating Compte rendu vs statutory Déclaration',
      'Tunisian Law 2004-63 Art. 23 legal-privacy verification against official JORT source',
      'Named editorial, educational and bilingual FR/AR sign-off for current v1.2.3',
      'Module 1 clinical blockers (M1-L1/L2/L3)',
    ],
  },
  {
    slotId: 'lesson-immediate-response-boundary', moduleId: 'module-react-immediately', pillar: 'M2', position: 1,
    existingLessonId: 'lesson-immediate-response-boundary', existingObjectiveIds: ['objective-exposure-route-boundary'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025'],
    claimMappingIds: ['claim-immediate-response-boundary'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['M2-AR-SEMANTIC', 'C-1'],
    remainingBlockers: ['Arabic semantic correction approval (M2-AR-SEMANTIC)', 'Clinical/bilingual/editorial sign-off for A7 v1.2.0'],
  },
  {
    slotId: 'module-react-immediately-lesson-02', moduleId: 'module-react-immediately', pillar: 'M2', position: 2,
    existingLessonId: 'module-react-immediately-lesson-02', existingObjectiveIds: ['objective-skin-percutaneous-wash'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025'],
    claimMappingIds: ['claim-skin-percutaneous-wash'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['C-1', 'CR-Q02'],
    remainingBlockers: ['Antiseptic and first-aid scope adjudication', 'Clinical/bilingual/editorial sign-off'],
  },
  {
    slotId: 'module-react-immediately-lesson-03', moduleId: 'module-react-immediately', pillar: 'M2', position: 3,
    existingLessonId: null, existingObjectiveIds: [],
    curriculumScope: 'core', lifecycleStatus: null, clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'not_applicable_placeholder', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    claimMappingIds: [], clinicalReviewStatus: 'not_applicable_placeholder', educationalReviewStatus: 'not_applicable_placeholder',
    disposition: 'placeholder_blocked', readinessCategory: 'category_c', blockerIds: ['CR-Q02', 'C-1'],
    remainingBlockers: ['No lesson text', 'Ocular/mucosal rinse duration unresolved', 'Antiseptic scope unresolved'],
  },
  {
    slotId: 'module-react-immediately-lesson-04', moduleId: 'module-react-immediately', pillar: 'M2', position: 4,
    existingLessonId: 'module-react-immediately-lesson-04', existingObjectiveIds: ['objective-prohibited-gestures'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025'],
    claimMappingIds: ['claim-prohibited-gestures'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['C-1'],
    remainingBlockers: ['Clinical prohibited-action scope review', 'Clinical/bilingual/editorial sign-off'],
  },
  {
    slotId: 'lesson-professional-consultation-boundary', moduleId: 'module-consult-promptly', pillar: 'M3', position: 1,
    existingLessonId: 'lesson-professional-consultation-boundary', existingObjectiveIds: ['objective-professional-consultation-boundary'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-tunisia-privacy-law-2004-63'],
    claimMappingIds: ['claim-professional-consultation-boundary'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['H-1', 'TN-OCC-ROLE-TERMINOLOGY', 'CR-Q07'],
    remainingBlockers: ['Urgency and role-boundary review (H-1 / TN-OCC-ROLE-TERMINOLOGY / CR-Q07)', 'Clinical/bilingual/editorial sign-off for current v1.3.0 (A7 v1.2.0 historical baseline)'],
  },
  {
    slotId: 'module-consult-promptly-lesson-02', moduleId: 'module-consult-promptly', pillar: 'M3', position: 2,
    existingLessonId: null, existingObjectiveIds: [], curriculumScope: 'core', lifecycleStatus: null,
    clinicalSensitivity: 'clinical_sensitive', bilingualReadiness: 'not_applicable_placeholder', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024', 'source-dssb-arv-2022'],
    claimMappingIds: [], clinicalReviewStatus: 'not_applicable_placeholder', educationalReviewStatus: 'not_applicable_placeholder',
    disposition: 'placeholder_blocked', readinessCategory: 'category_c', blockerIds: ['H-1', 'CR-Q07'],
    remainingBlockers: ['No lesson text or objective', 'Urgency window and source-patient context unresolved'],
  },
  {
    slotId: 'module-consult-promptly-lesson-03', moduleId: 'module-consult-promptly', pillar: 'M3', position: 3,
    existingLessonId: null, existingObjectiveIds: [], curriculumScope: 'core', lifecycleStatus: null,
    clinicalSensitivity: 'clinical_sensitive', bilingualReadiness: 'not_applicable_placeholder', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-who-post-exposure-prophylaxis-2024'],
    claimMappingIds: [], clinicalReviewStatus: 'not_applicable_placeholder', educationalReviewStatus: 'not_applicable_placeholder',
    disposition: 'placeholder_blocked', readinessCategory: 'category_c', blockerIds: ['TN-OCC-ROLE-TERMINOLOGY', 'H-1'],
    remainingBlockers: ['No lesson text or objective', 'J0/PEP physician-only scope unresolved'],
  },
  {
    slotId: 'module-consult-promptly-lesson-04', moduleId: 'module-consult-promptly', pillar: 'M3', position: 4,
    existingLessonId: null, existingObjectiveIds: [], curriculumScope: 'core', lifecycleStatus: null,
    clinicalSensitivity: 'clinical_sensitive', bilingualReadiness: 'not_applicable_placeholder', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    claimMappingIds: [], clinicalReviewStatus: 'not_applicable_placeholder', educationalReviewStatus: 'not_applicable_placeholder',
    disposition: 'placeholder_blocked', readinessCategory: 'category_c', blockerIds: ['CR-Q07', 'H-1', 'TN-OCC-ROLE-TERMINOLOGY'],
    remainingBlockers: ['No lesson text or objective', 'Declaration/CMI responsibility unresolved'],
  },
  {
    slotId: 'lesson-professional-follow-up-boundary', moduleId: 'module-understand-followup', pillar: 'M4', position: 1,
    existingLessonId: 'lesson-professional-follow-up-boundary', existingObjectiveIds: ['objective-professional-follow-up-boundary'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
    claimMappingIds: ['claim-professional-follow-up-boundary'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['G-1 / CR-10 & G-2'],
    remainingBlockers: ['Baraketi DOI resolved (canonical 10.1016/j.ajic.2026.10.021; abstract scope only, full text not retrieved)', 'Clinical follow-up scope review (G-1 / CR-10 & G-2)', 'Clinical/bilingual/editorial sign-off for current v1.3.0 (A7 v1.2.0 historical baseline)'],
  },
  {
    slotId: 'module-understand-followup-lesson-02', moduleId: 'module-understand-followup', pillar: 'M4', position: 2,
    existingLessonId: 'module-understand-followup-lesson-02', existingObjectiveIds: ['objective-followup-five-dimensions'], curriculumScope: 'core', lifecycleStatus: 'draft',
    clinicalSensitivity: 'clinical_sensitive', bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-who-post-exposure-prophylaxis-2024', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
    claimMappingIds: ['claim-followup-five-dimensions'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['G-1 / CR-10 & G-2'],
    remainingBlockers: [
      'Owner curriculum adjudication completed (EDU-04/EDU-05, 2026-12-19); named reviewer authorization still required before promotion from draft',
      'Baraketi DOI now canonical (10.1016/j.ajic.2026.10.021); abstract scope preserved, full text not retrieved — clinical gate remains separate',
      'Serological follow-up schedule unresolved (G-1/CR-10, G-2) — separate clinical evidence gate; the schedule-free five-dimension theme does not resolve G-1/CR-10 or G-2',
      'Pending clinical, bilingual FR/AR, educational, editorial, and legal/privacy review gates before publication or promotion',
      'F04 qualified Arabic/French bilingual review outstanding — owner adjudication does not substitute for qualified review',
    ],
  },
  {
    slotId: 'module-understand-followup-lesson-03', moduleId: 'module-understand-followup', pillar: 'M4', position: 3,
    existingLessonId: 'module-understand-followup-lesson-03', existingObjectiveIds: ['objective-followup-results-interpretation'], curriculumScope: 'core', lifecycleStatus: 'draft',
    clinicalSensitivity: 'clinical_sensitive', bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025'],
    claimMappingIds: ['claim-followup-results-moment-in-time'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['G-1 / CR-10 & G-2', 'CR-Q07'],
    remainingBlockers: ['Lesson authored as draft; named Tunisian clinical, bilingual FR/AR, educational, editorial, and legal/privacy review required before promotion', 'G-2 (HBV vaccination, anti-HBs thresholds, HBIG) remains a separate clinical evidence gate, not a prerequisite for this schedule-free results-literacy theme', 'CR-Q07 terminology remains unresolved; placeholder promotion requires owner adjudication and named reviewer authorization'],
  },
  {
    slotId: 'module-understand-followup-lesson-04', moduleId: 'module-understand-followup', pillar: 'M4', position: 4,
    existingLessonId: 'module-understand-followup-lesson-04',
    existingObjectiveIds: [
      'objective-followup-communicate-information',
      'objective-followup-prepare-questions',
      'objective-followup-recognize-barriers',
      'objective-followup-request-clarification',
      'objective-followup-maintain-contact',
    ],
    curriculumScope: 'core', lifecycleStatus: 'draft',
    clinicalSensitivity: 'clinical_sensitive', bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
    claimMappingIds: ['claim-followup-communicate-information', 'claim-followup-prepare-questions'],
    clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b',
    blockerIds: ['G-1 / CR-10 & G-2', 'CR-Q07'],
    remainingBlockers: [
      'Lesson authored as draft; named Tunisian clinical, bilingual FR/AR, educational, editorial, and legal/privacy review required before promotion',
      'G-1 / CR-10 (serological follow-up schedule & HBV monitoring) remains a separate clinical evidence gate, not a prerequisite for this schedule-free participation theme',
      'G-2 (HBV vaccination, anti-HBs thresholds, HBIG) remains a separate clinical evidence gate',
      'CR-Q07 terminology remains unresolved; owner adjudication and named reviewer authorization required before promotion',
      'BARAKETI-DOI-CONFLICT resolved (canonical DOI 10.1016/j.ajic.2026.10.021 established); abstract-scope limitation preserved',
      'Décret 2000-1985 Article 7 registered as source-decret-2000-1985 (EV-TN-L-003); article wording/JORT facsimile not independently re-verified without PDF access',
    ],
  },
  {
    slotId: 'lesson-prevention-system-safety', moduleId: 'module-prevent-aes', pillar: 'M5', position: 1,
    existingLessonId: 'lesson-prevention-system-safety', existingObjectiveIds: ['objective-system-level-prevention'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'non_clinical',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025'],
    claimMappingIds: ['claim-system-level-prevention'], clinicalReviewStatus: 'not_required_non_clinical', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_a', blockerIds: [],
    remainingBlockers: ['Editorial, nursing-educational and bilingual FR/AR sign-off', 'Module 5 clinical blockers (M5-L2/M5-L3)'],
  },
  {
    slotId: 'lesson-prevention-standard-precautions', moduleId: 'module-prevent-aes', pillar: 'M5', position: 2,
    existingLessonId: 'lesson-prevention-standard-precautions', existingObjectiveIds: ['objective-standard-precautions'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025'],
    claimMappingIds: ['claim-standard-precautions'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['CR-Q07'],
    remainingBlockers: ['Standard-precautions terminology review', 'Clinical/nursing/bilingual/editorial sign-off'],
  },
  {
    slotId: 'lesson-prevention-sharps-workspace', moduleId: 'module-prevent-aes', pillar: 'M5', position: 3,
    existingLessonId: 'lesson-prevention-sharps-workspace', existingObjectiveIds: ['objective-sharps-workspace'],
    curriculumScope: 'core', lifecycleStatus: 'draft', clinicalSensitivity: 'clinical_sensitive',
    bilingualReadiness: 'fr_ar_prepared', publicationEligible: false,
    evidenceSourceIds: ['source-guide-national-aes-2025'],
    claimMappingIds: ['claim-sharps-workspace'], clinicalReviewStatus: 'pending', educationalReviewStatus: 'pending',
    disposition: 'authored_review_pending', readinessCategory: 'category_b', blockerIds: ['CR-21 / CR-Q08'],
    remainingBlockers: ['Recapping exception adjudication', 'Clinical/nursing/bilingual/editorial sign-off'],
  },
];

function emptyLifecycleCounts(): Record<ContentLifecycle, number> {
  return {
    draft: 0,
    under_clinical_review: 0,
    approved: 0,
    published: 0,
    withdrawn: 0,
  };
}

function countByLifecycle<T extends { status: ContentLifecycle }>(
  items: T[],
): Record<ContentLifecycle, number> {
  const counts = emptyLifecycleCounts();
  for (const item of items) {
    counts[item.status] += 1;
  }
  return counts;
}

function findM1BoundaryMismatches(pack: AcademyContentPack): M1BoundaryMismatchEntry[] {
  const packageByLessonId = new Map(
    (pack.lessonReviewPackages ?? []).map((pkg) => [pkg.lessonId, pkg]),
  );
  const activityById = new Map(pack.activities.map((activity) => [activity.id, activity]));

  return CLINICAL_M1_MISMATCH_LESSON_IDS.flatMap((lessonId) => {
    const lesson = pack.lessons.find((item) => item.id === lessonId);
    if (!lesson) return [];
    const pkg = packageByLessonId.get(lessonId);
    if (lesson.contentCategory !== 'educational' || pkg?.clinicalSensitivity !== 'clinical_sensitive') {
      return [];
    }
    const activitiesMissingClinicalBoundary = lesson.activityIds.filter((activityId) => {
      const activity = activityById.get(activityId);
      return !activity?.feedbackSpec?.clinicalBoundary?.fr?.trim();
    });
    return [{
      lessonId,
      lessonStatus: lesson.status,
      lessonContentCategory: lesson.contentCategory,
      reviewPackageSensitivity: pkg.clinicalSensitivity,
      objectiveIds: lesson.objectiveIds ?? [],
      activityIds: lesson.activityIds,
      activitiesMissingClinicalBoundary,
      remediationPrerequisite: activitiesMissingClinicalBoundary.length > 0
        ? `Author clinically reviewed feedbackSpec.clinicalBoundary on ${activitiesMissingClinicalBoundary.join(', ')} before switching contentCategory from "educational" to "clinical".`
        : 'Align contentCategory from "educational" to "clinical" across lesson, sections, objective, and activity alongside clinical review.',
    }];
  });
}

function inspectM2ArabicDefect(pack: AcademyContentPack): M2ArabicDefectObservation {
  const lesson = pack.lessons.find((item) => item.id === M2_DEFECT_LESSON_ID);
  const section = lesson?.sections.find((item) => item.id === M2_DEFECT_SECTION_ID);
  const pkg = (pack.lessonReviewPackages ?? []).find((item) => item.lessonId === M2_DEFECT_LESSON_ID);
  const sectionBody = section && 'body' in section ? section.body : undefined;
  const arText = sectionBody?.ar ?? '';
  const frText = sectionBody?.fr ?? '';
  const enText = sectionBody?.en ?? '';
  const unappliedCandidateRecordedInReviewPackage = Boolean(
    pkg?.reviewerQuestions.some((question) => {
      const frQuestion = question.fr ?? '';
      return frQuestion.includes(M2_DEFECT_ARABIC_PHRASE) && frQuestion.includes('يساعد هذا التمييز');
    }),
  );

  return {
    lessonId: M2_DEFECT_LESSON_ID,
    sectionId: M2_DEFECT_SECTION_ID,
    lifecycleStatus: lesson?.status ?? 'under_clinical_review',
    contentCategory: lesson?.contentCategory,
    defectDetected: arText.includes(M2_DEFECT_ARABIC_PHRASE),
    observedArabicPhrase: M2_DEFECT_ARABIC_PHRASE,
    sourceFrenchPhrase: frText,
    sourceEnglishPhrase: enText,
    unappliedCandidateRecordedInReviewPackage,
    requiredReviewers: ['tunisian_clinical', 'bilingual_fr_ar', 'editorial'],
  };
}

function collectEducationalPackIds(pack: AcademyContentPack): string[] {
  const lessons = pack.lessons
    .filter((item): item is AcademyLesson => item.contentCategory === 'educational')
    .map((item) => item.id);
  const objectives = (pack.objectives ?? [])
    .filter((item): item is LearningObjective => item.contentCategory === 'educational')
    .map((item) => item.id);
  const activities = pack.activities
    .filter((item): item is AcademyActivity => item.contentCategory === 'educational')
    .map((item) => item.id);
  const glossary = (pack.glossaryTerms ?? [])
    .filter((item): item is AcademyGlossaryTerm => item.contentCategory === 'educational')
    .map((item) => item.id);
  return [...lessons, ...objectives, ...activities, ...glossary];
}

/**
 * Pure read-only structural readiness audit combining live pack validation,
 * A4/A5 audits, non-clinical readiness coverage, meta-glossary dispositions,
 * 7 planned slot alignment, 17 missing glossary containment, M1 mismatches,
 * and M2 Arabic defect awareness.
 */
export function getAcademyReadinessAudit(pack: AcademyContentPack): AcademyReadinessAudit {
  const validationIssues = validateAcademyContent(pack);
  const sourceAudit = getAcademySourceRegistryAudit(pack);
  const glossaryAudit = getAcademyGlossaryAudit(pack);

  const publishedLessonIds = pack.lessons
    .filter((lesson) => lesson.status === 'published')
    .map((lesson) => lesson.id);
  const publishedGlossaryIds = (pack.glossaryTerms ?? [])
    .filter((term) => term.status === 'published')
    .map((term) => term.id);
  const publishedModuleIds = pack.modules
    .filter((module) => module.status === 'published')
    .map((module) => module.id);
  const publishedAnimationIds = (pack.educationalAnimations ?? [])
    .filter((animation) => animation.status === 'published')
    .map((animation) => animation.id);

  const educationalPackIds = collectEducationalPackIds(pack);
  const educationalPackIdSet = new Set(educationalPackIds);
  const registerIds = NON_CLINICAL_CONTENT_READINESS_REGISTER.map((entry) => entry.contentId);
  const registerIdSet = new Set(registerIds);

  const missingEducationalFromRegisterIds = educationalPackIds.filter(
    (id) => !registerIdSet.has(id),
  );
  const extraRegisterEducationalIds = registerIds.filter(
    (id) => !educationalPackIdSet.has(id),
  );

  const dispositionCounts: Record<AcademyReadinessDisposition, number> = {
    ready_for_editorial_review: 0,
    needs_bilingual_review: 0,
    needs_source_verification: 0,
    needs_revision: 0,
    blocked: 0,
    withdrawal_candidate: 0,
  };
  for (const record of NON_CLINICAL_CONTENT_READINESS_REGISTER) {
    dispositionCounts[record.readinessDisposition] += 1;
  }

  const metaGlossaryTermIds = (pack.glossaryTerms ?? [])
    .filter((term) => term.terminologyDomain === 'educational_meta')
    .map((term) => term.id);

  const glossaryIdSet = new Set((pack.glossaryTerms ?? []).map((term) => term.id));
  const missingClinicalGlossaryIdsPresentInPack = MISSING_CLINICAL_GLOSSARY_SLOTS
    .map((slot) => slot.proposedTermId)
    .filter((proposedId) => glossaryIdSet.has(proposedId));

  const plannedLessonSlotIdsInPack = pack.modules.flatMap((module) => module.plannedLessonIds ?? []);
  const plannedRecordSlotSet = new Set(
    PLANNED_CORE_SLOT_READINESS_RECORDS.map((record) => record.slotId),
  );
  const missingPlannedSlotReadinessIds = plannedLessonSlotIdsInPack.filter(
    (slotId) => !plannedRecordSlotSet.has(slotId),
  );

  const publishedOnlyBoundaryIntact =
    publishedModuleIds.length === 0 &&
    publishedGlossaryIds.length === 0 &&
    publishedAnimationIds.length === 0 &&
    publishedLessonIds.length === EXPECTED_ACTIVE_PUBLISHED_LESSON_IDS.length &&
    EXPECTED_ACTIVE_PUBLISHED_LESSON_IDS.every((id) => publishedLessonIds.includes(id));

  const glossaryEquivalenceCounts: Record<GlossaryEquivalenceStatus, number> = {
    aligned: 0,
    needs_expert_review: 0,
    disputed_regional_variant: 0,
  };
  for (const term of pack.glossaryTerms ?? []) {
    if (term.terminologyReview?.equivalenceStatus) {
      glossaryEquivalenceCounts[term.terminologyReview.equivalenceStatus] += 1;
    }
  }
  const sourceConflictIds = (pack.sourceReferences ?? [])
    .filter((source) => source.bibliographicDiscrepancy?.status === 'unresolved_conflict')
    .map((source) => source.id);

  const coreSlotIds = ACADEMY_19_CORE_SLOT_READINESS_RECORDS.map((record) => record.slotId);
  const duplicateCoreSlotIds = [...new Set(
    coreSlotIds.filter((slotId, index) => coreSlotIds.indexOf(slotId) !== index),
  )];
  const moduleLessonIds = new Set(pack.modules.flatMap((module) => [
    ...module.lessonIds,
    ...(module.plannedLessonIds ?? []),
  ]));
  const missingCoreSlotIds = coreSlotIds.filter((slotId) => !moduleLessonIds.has(slotId));
  const authoredCoreSlotIds = ACADEMY_19_CORE_SLOT_READINESS_RECORDS
    .filter((record) => record.existingLessonId !== null)
    .map((record) => record.slotId);
  const placeholderCoreSlotIds = ACADEMY_19_CORE_SLOT_READINESS_RECORDS
    .filter((record) => record.disposition === 'placeholder_blocked')
    .map((record) => record.slotId);
  const publishedEligibleCoreSlotIds = ACADEMY_19_CORE_SLOT_READINESS_RECORDS
    .filter((record) => record.publicationEligible)
    .map((record) => record.slotId);
  const coreSlotReadinessCategoryCounts: Record<CurriculumReadinessCategory, number> = {
    category_a: 0,
    category_b: 0,
    category_c: 0,
  };
  for (const record of ACADEMY_19_CORE_SLOT_READINESS_RECORDS) {
    coreSlotReadinessCategoryCounts[record.readinessCategory] += 1;
  }

  const m104Slot = ACADEMY_19_CORE_SLOT_READINESS_RECORDS.find(
    (record) => record.slotId === 'lesson-aes-exposure-and-reporting',
  );
  const m104Register = NON_CLINICAL_CONTENT_READINESS_REGISTER.find(
    (entry) => entry.contentId === 'lesson-aes-exposure-and-reporting',
  );
  const m104Lesson = pack.lessons.find((item) => item.id === 'lesson-aes-exposure-and-reporting');
  const m104Claim = (pack.claimSourceMappings ?? []).find(
    (mapping) => mapping.lessonId === 'lesson-aes-exposure-and-reporting',
  );
  const m104ReviewPackage = (pack.lessonReviewPackages ?? []).find(
    (pkg) => pkg.lessonId === 'lesson-aes-exposure-and-reporting',
  );
  const m104ReadinessCategory =
    m104Lesson?.readinessCategory ?? m104Slot?.readinessCategory ?? 'category_b';
  const m104Consistent = Boolean(
    m104Lesson?.readinessCategory === 'category_b' &&
      m104Slot?.readinessCategory === 'category_b' &&
      m104Register?.readinessCategory === 'category_b' &&
      m104Claim?.readinessCategory === 'category_b' &&
      m104ReviewPackage?.readinessCategory === 'category_b',
  );

  const groupedEntryIds = CLINICAL_BLOCKED_ITEMS_REGISTER
    .filter((item) => item.groupedBlockerCodes.length > 1)
    .map((item) => item.blockerId);
  const uniqueAtomicBlockerCodes = new Set(
    CLINICAL_BLOCKED_ITEMS_REGISTER.flatMap((item) => item.groupedBlockerCodes),
  );
  const withoutHintIds = pack.activities
    .filter((activity) => !activity.hint?.fr?.trim() && !activity.hint?.en?.trim() && !activity.hint?.ar?.trim())
    .map((activity) => activity.id);
  const withoutFeedbackSpecIds = pack.activities
    .filter((activity) => !activity.feedbackSpec)
    .map((activity) => activity.id);
  const clinicalBoundaryOnlyActivityIds = pack.activities
    .filter((activity) => {
      const spec = activity.feedbackSpec;
      if (!spec) return false;
      const populatedKeys = (['outcome', 'rationale', 'distractorExplanation', 'correctiveTakeaway', 'clinicalBoundary', 'retryGuidance'] as const)
        .filter((key) => Boolean(spec[key]?.fr?.trim() || spec[key]?.en?.trim() || spec[key]?.ar?.trim()));
      return populatedKeys.length === 1 && populatedKeys[0] === 'clinicalBoundary';
    })
    .map((activity) => activity.id);
  const registeredSupplementaryIds = new Set(pack.supplementaryLessonIds ?? []);
  const unregisteredSupplementaryLessonIds = pack.lessons
    .filter((lesson) => lesson.curriculumScope === 'supplementary' && !registeredSupplementaryIds.has(lesson.id))
    .map((lesson) => lesson.id);

  return {
    validationIssueCount: validationIssues.length,
    coreSlotCount: ACADEMY_19_CORE_SLOT_READINESS_RECORDS.length,
    coreSlotRecords: ACADEMY_19_CORE_SLOT_READINESS_RECORDS,
    missingCoreSlotIds,
    duplicateCoreSlotIds,
    authoredCoreSlotIds,
    placeholderCoreSlotIds,
    publishedEligibleCoreSlotIds,
    unregisteredSupplementaryLessonIds,
    lifecycleSummary: {
      modulesByStatus: countByLifecycle(pack.modules),
      lessonsByStatus: countByLifecycle(pack.lessons),
      objectivesByStatus: countByLifecycle(pack.objectives ?? []),
      activitiesByStatus: countByLifecycle(pack.activities),
      glossaryByStatus: countByLifecycle(pack.glossaryTerms ?? []),
      animationsByStatus: countByLifecycle(pack.educationalAnimations ?? []),
    },
    publishedOnlyBoundaryIntact,
    publishedLessonIds,
    publishedGlossaryIds,
    educationalContentCount: educationalPackIds.length,
    coveredEducationalIds: registerIds.filter((id) => educationalPackIdSet.has(id)),
    missingEducationalFromRegisterIds,
    extraRegisterEducationalIds,
    dispositionCounts,
    metaGlossaryTermIds,
    metaGlossaryDispositionsCount: META_GLOSSARY_TERM_DISPOSITIONS.length,
    missingClinicalGlossaryIdsPresentInPack,
    plannedLessonSlotIdsInPack,
    missingPlannedSlotReadinessIds,
    m1BoundaryMismatches: findM1BoundaryMismatches(pack),
    m2ArabicDefect: inspectM2ArabicDefect(pack),
    sourceReserveIds: sourceAudit.declaredReserveSourceIds,
    sourceConflictIds,
    glossaryDomainCounts: glossaryAudit.countsByDomain,
    glossaryEquivalenceCounts,
    coreSlotReadinessCategoryCounts,
    m104ReadinessSummary: {
      lessonId: 'lesson-aes-exposure-and-reporting',
      readinessCategory: m104ReadinessCategory,
      readinessDisposition: m104Register?.readinessDisposition ?? 'needs_bilingual_review',
      clinicalSensitivity: m104Slot?.clinicalSensitivity ?? 'non_clinical',
      blockerIds: m104Slot?.blockerIds ?? [],
      remainingBlockers: m104Slot?.remainingBlockers ?? [],
      claimCategory: m104Claim?.readinessCategory,
      reviewPackageCategory: m104ReviewPackage?.readinessCategory,
      consistent: m104Consistent,
    },
    blockerRegisterSummary: {
      registerEntryCount: CLINICAL_BLOCKED_ITEMS_REGISTER.length,
      atomicBlockerCodeCount: uniqueAtomicBlockerCodes.size,
      groupedEntryIds,
    },
    activityQualitySummary: {
      totalActivities: pack.activities.length,
      withHintCount: pack.activities.length - withoutHintIds.length,
      withoutHintIds,
      withFeedbackSpecCount: pack.activities.length - withoutFeedbackSpecIds.length,
      withoutFeedbackSpecIds,
      clinicalBoundaryOnlyActivityIds,
    },
  };
}

/**
 * Optional override data for blocker lifecycle validation. When omitted, the
 * validator falls back to the module's canonical register, slot records, and
 * crosswalk. Enables controlled tests of blocker lifecycle invariants without
 * mutating shared global fixtures.
 */
export interface BlockerValidationData {
  blockerRegister: ClinicalBlockerRegisterRecord[];
  slotRecords: CoreSlotReadinessRecord[];
  crosswalk: CanonicalBlockerCrosswalkRecord[];
}

/**
 * Validates structural consistency of the A6 readiness registers against a live pack
 * without performing any mutation, approval, or clinical authoring.
 */
export function validateAcademyReadinessRegisters(
  pack: AcademyContentPack,
  data?: BlockerValidationData
): string[] {
  const issues: string[] = [];
  const audit = getAcademyReadinessAudit(pack);

  const blockerRegister = data?.blockerRegister ?? CLINICAL_BLOCKED_ITEMS_REGISTER;
  const slotRecords = data?.slotRecords ?? ACADEMY_19_CORE_SLOT_READINESS_RECORDS;
  const crosswalk = data?.crosswalk ?? CANONICAL_BLOCKER_CROSSWALK;

  if (slotRecords.length !== 19) {
    issues.push(`19-slot register: expected 19 records, found ${slotRecords.length}`);
  }
  if (audit.duplicateCoreSlotIds.length > 0) {
    issues.push(`duplicate core-slot ids: ${audit.duplicateCoreSlotIds.join(', ')}`);
  }
  if (audit.missingCoreSlotIds.length > 0) {
    issues.push(`missing core-slot module mappings: ${audit.missingCoreSlotIds.join(', ')}`);
  }
  for (const pillar of ['M1', 'M2', 'M3', 'M4', 'M5'] as const) {
    const expected = pillar === 'M1' ? 4 : pillar === 'M2' ? 4 : pillar === 'M3' ? 4 : pillar === 'M4' ? 4 : 3;
    const actual = slotRecords.filter((record) => record.pillar === pillar).length;
    if (actual !== expected) {
      issues.push(`19-slot register: ${pillar} expected ${expected} slots, found ${actual}`);
    }
  }
  const claimById = new Map((pack.claimSourceMappings ?? []).map((mapping) => [mapping.claimId, mapping]));
  const reviewPackageByLessonId = new Map(
    (pack.lessonReviewPackages ?? []).map((pkg) => [pkg.lessonId, pkg]),
  );
  const sourceIds = new Set((pack.sourceReferences ?? []).map((source) => source.id));
  const lessonStatusById = new Map(pack.lessons.map((lesson) => [lesson.id, lesson.status]));
  const objectiveStatusById = new Map((pack.objectives ?? []).map((obj) => [obj.id, obj.status]));
  const lessonById = new Map(pack.lessons.map((lesson) => [lesson.id, lesson]));
  const objectiveById = new Map((pack.objectives ?? []).map((obj) => [obj.id, obj]));
  const activityStatusById = new Map(pack.activities.map((act) => [act.id, act.status]));
  const glossaryStatusById = new Map((pack.glossaryTerms ?? []).map((term) => [term.id, term.status]));
  const nonClinicalRegisterById = new Map(
    NON_CLINICAL_CONTENT_READINESS_REGISTER.map((item) => [item.contentId, item]),
  );
  const nonClinicalRegisterIds = new Set(nonClinicalRegisterById.keys());
  const moduleById = new Map(pack.modules.map((module) => [module.id, module]));
  const blockerById = new Map(
    blockerRegister.map((item) => [item.blockerId, item]),
  );

  for (const record of slotRecords) {
    for (const blockerId of record.blockerIds) {
      const blocker = blockerById.get(blockerId);
      if (!blocker) {
        issues.push(`core slot ${record.slotId}: unknown blockerId ${blockerId}`);
      } else if (blocker.lifecycleStatus === 'resolved') {
        issues.push(
          `core slot ${record.slotId}: blocker ${blockerId} is resolved and must not appear in active blockerIds`,
        );
      } else if (!blocker.affectedContentIds.includes(record.slotId)) {
        issues.push(
          `core slot ${record.slotId}: blocker ${blockerId} omits ${record.slotId} from affectedContentIds`,
        );
      }
    }
    if (record.curriculumScope !== 'core') {
      issues.push(`core slot ${record.slotId}: curriculumScope must be core`);
    }
    if (record.publicationEligible !== false) {
      issues.push(`core slot ${record.slotId}: publicationEligible must remain false in readiness reconciliation`);
    }
    if (record.slotId === 'lesson-aes-exposure-and-reporting' && record.readinessCategory !== 'category_b') {
      issues.push('core slot lesson-aes-exposure-and-reporting: readinessCategory must remain category_b until CR-Q07 and Law 2004-63 Art. 23 legal boundaries resolve');
    }
    if (record.disposition === 'placeholder_blocked' && record.readinessCategory !== 'category_c') {
      issues.push(`core slot ${record.slotId}: placeholder_blocked slots must carry readinessCategory category_c`);
    }
    const module = moduleById.get(record.moduleId);
    if (!module) {
      issues.push(`core slot ${record.slotId}: unknown module ${record.moduleId}`);
      continue;
    }
    const mapped = module.lessonIds.includes(record.slotId) ||
      module.plannedLessonIds?.includes(record.slotId);
    if (!mapped) {
      issues.push(`core slot ${record.slotId}: absent from module ${record.moduleId} lesson/planned lists`);
    }
    for (const sourceId of record.evidenceSourceIds) {
      if (!sourceIds.has(sourceId)) {
        issues.push(`core slot ${record.slotId}: unknown evidenceSourceId ${sourceId}`);
      }
    }
    const slotClaimsInPack = (pack.claimSourceMappings ?? []).filter(
      (mapping) => mapping.lessonId === record.slotId,
    );
    if (record.existingLessonId && slotClaimsInPack.length > 0 && record.claimMappingIds.length === 0) {
      issues.push(`core slot ${record.slotId}: claimMappingIds omits authored claim mappings (${slotClaimsInPack.map((c) => c.claimId).join(', ')})`);
    }
    for (const claimId of record.claimMappingIds) {
      const mapping = claimById.get(claimId);
      if (!mapping) {
        issues.push(`core slot ${record.slotId}: unknown claimMappingId ${claimId}`);
      } else {
        if (mapping.lessonId !== record.slotId) {
          issues.push(`core slot ${record.slotId}: claimMappingId ${claimId} belongs to ${mapping.lessonId}`);
        }
        if (mapping.clinicalSensitivity !== record.clinicalSensitivity) {
          issues.push(
            `core slot ${record.slotId}: clinicalSensitivity (${record.clinicalSensitivity}) mismatches claim ${claimId} (${mapping.clinicalSensitivity})`,
          );
        }
        if (mapping.readinessCategory && mapping.readinessCategory !== record.readinessCategory) {
          issues.push(
            `core slot ${record.slotId}: readinessCategory (${record.readinessCategory}) mismatches claim ${claimId} (${mapping.readinessCategory})`,
          );
        }
      }
    }
    const pkg = reviewPackageByLessonId.get(record.slotId);
    if (pkg && pkg.clinicalSensitivity !== record.clinicalSensitivity) {
      issues.push(
        `core slot ${record.slotId}: clinicalSensitivity (${record.clinicalSensitivity}) mismatches review package (${pkg.clinicalSensitivity})`,
      );
    }
    if (pkg && pkg.readinessCategory && pkg.readinessCategory !== record.readinessCategory) {
      issues.push(
        `core slot ${record.slotId}: readinessCategory (${record.readinessCategory}) mismatches review package (${pkg.readinessCategory})`,
      );
    }
    const registerEntry = nonClinicalRegisterById.get(record.slotId);
    if (registerEntry && registerEntry.readinessCategory !== record.readinessCategory) {
      issues.push(
        `core slot ${record.slotId}: readinessCategory (${record.readinessCategory}) mismatches non-clinical register (${registerEntry.readinessCategory})`,
      );
    }
    const lesson = pack.lessons.find((item) => item.id === record.slotId);
    if (record.existingLessonId) {
      const pkg = reviewPackageByLessonId.get(record.slotId);
      if (!pkg) {
        issues.push(`core slot ${record.slotId}: authored core lesson missing entry in lessonReviewPackages`);
      } else if (
        registerEntry?.requiredReviewerTypes.includes('legal_privacy') &&
        !pkg.reviewDomains.some((domain) => domain.domain === 'legal_privacy')
      ) {
        issues.push(`core slot ${record.slotId}: reviewPackage omits required legal_privacy domain declared in readiness register`);
      }
      if (!lesson) {
        issues.push(`core slot ${record.slotId}: recorded lesson ${record.existingLessonId} is absent`);
      } else {
        if (lesson.status !== record.lifecycleStatus) {
          issues.push(`core slot ${record.slotId}: lifecycle mismatch (${lesson.status} vs ${record.lifecycleStatus})`);
        }
        if (lesson.readinessCategory !== record.readinessCategory) {
          issues.push(
            `core slot ${record.slotId}: lesson.readinessCategory (${lesson.readinessCategory ?? 'unset'}) mismatches register (${record.readinessCategory})`,
          );
        }
        if (record.clinicalSensitivity === 'non_clinical' && record.clinicalReviewStatus !== 'not_required_non_clinical') {
          issues.push(`core slot ${record.slotId}: non_clinical slot must mark clinicalReviewStatus as not_required_non_clinical`);
        }
        if (record.clinicalSensitivity === 'clinical_sensitive' && record.clinicalReviewStatus !== 'pending') {
          issues.push(`core slot ${record.slotId}: clinical_sensitive authored slot must mark clinicalReviewStatus as pending`);
        }
        for (const objId of lesson.objectiveIds ?? []) {
          if (!objectiveStatusById.has(objId)) {
            issues.push(`core slot ${record.slotId}: unknown lesson objectiveId ${objId}`);
          } else if (lesson.contentCategory === 'educational' && !nonClinicalRegisterIds.has(objId)) {
            issues.push(`core slot ${record.slotId}: educational objective ${objId} missing from NON_CLINICAL_CONTENT_READINESS_REGISTER`);
          }
        }
        for (const actId of lesson.activityIds) {
          if (!activityStatusById.has(actId)) {
            issues.push(`core slot ${record.slotId}: unknown lesson activityId ${actId}`);
          } else if (lesson.contentCategory === 'educational' && !nonClinicalRegisterIds.has(actId)) {
            issues.push(`core slot ${record.slotId}: educational activity ${actId} missing from NON_CLINICAL_CONTENT_READINESS_REGISTER`);
          }
        }
        for (const objId of record.existingObjectiveIds) {
          if (!lesson.objectiveIds?.includes(objId)) {
            issues.push(`core slot ${record.slotId}: existingObjectiveId ${objId} not linked on lesson`);
          }
        }
      }
    } else if (lesson) {
      issues.push(`core slot ${record.slotId}: placeholder record unexpectedly has a lesson`);
    }
  }

  if (audit.validationIssueCount > 0) {
    issues.push(`pack validation failed (${audit.validationIssueCount} issue(s))`);
  }

  const seenRegisterIds = new Set<string>();

  for (const entry of NON_CLINICAL_CONTENT_READINESS_REGISTER) {
    if (seenRegisterIds.has(entry.contentId)) {
      issues.push(`duplicate readiness register id: ${entry.contentId}`);
    }
    seenRegisterIds.add(entry.contentId);

    if (!VALID_DISPOSITIONS.has(entry.readinessDisposition)) {
      issues.push(`invalid readiness disposition for ${entry.contentId}`);
    }
    if (!entry.requiredReviewerTypes.length) {
      issues.push(`${entry.contentId}: missing requiredReviewerTypes`);
    }
    for (const sourceId of entry.sourceReferenceIds) {
      if (!sourceIds.has(sourceId)) {
        issues.push(`${entry.contentId}: unknown sourceReferenceId ${sourceId}`);
      }
    }

    const liveStatus = entry.contentKind === 'lesson'
      ? lessonStatusById.get(entry.contentId)
      : entry.contentKind === 'learning_objective'
        ? objectiveStatusById.get(entry.contentId)
        : entry.contentKind === 'activity'
          ? activityStatusById.get(entry.contentId)
          : glossaryStatusById.get(entry.contentId);

    if (!liveStatus) {
      issues.push(`${entry.contentId}: absent from live pack`);
    } else if (liveStatus !== entry.lifecycleStatus) {
      issues.push(`${entry.contentId}: lifecycle status mismatch (${liveStatus} vs ${entry.lifecycleStatus})`);
    }

    if (entry.contentKind === 'lesson' || entry.contentKind === 'learning_objective') {
      const liveItem = entry.contentKind === 'lesson'
        ? lessonById.get(entry.contentId)
        : objectiveById.get(entry.contentId);
      const liveVersion = liveItem?.review?.version?.trim();
      const registerVersion = entry.version?.trim();
      if (!registerVersion) {
        issues.push(`${entry.contentId}: readiness register version is required to match live review.version`);
      } else if (!liveVersion) {
        issues.push(
          `${entry.contentId}: live review.version is missing; readiness register version ${entry.version} cannot be verified`,
        );
      } else if (registerVersion !== liveVersion) {
        issues.push(
          `${entry.contentId}: readiness register version ${entry.version} does not match live review.version ${liveVersion}`,
        );
      }
    }
  }

  if (audit.missingEducationalFromRegisterIds.length > 0) {
    issues.push(
      `uncovered educational pack items: ${audit.missingEducationalFromRegisterIds.join(', ')}`,
    );
  }
  if (audit.extraRegisterEducationalIds.length > 0) {
    issues.push(
      `stale readiness register entries: ${audit.extraRegisterEducationalIds.join(', ')}`,
    );
  }

  const metaDispositionIds = new Set(META_GLOSSARY_TERM_DISPOSITIONS.map((item) => item.termId));
  for (const metaId of audit.metaGlossaryTermIds) {
    if (!metaDispositionIds.has(metaId)) {
      issues.push(`missing meta-glossary disposition for ${metaId}`);
    }
  }

  if (audit.missingClinicalGlossaryIdsPresentInPack.length > 0) {
    issues.push(
      `unapproved clinical glossary stubs present in pack: ${audit.missingClinicalGlossaryIdsPresentInPack.join(', ')}`,
    );
  }

  // Core module references are checked above via moduleById.
  for (const slot of PLANNED_CORE_SLOT_READINESS_RECORDS) {
    const parentModule = moduleById.get(slot.moduleId);
    if (!parentModule) {
      issues.push(`planned slot ${slot.slotId}: unknown module ${slot.moduleId}`);
      continue;
    }
    if (!parentModule.plannedLessonIds?.includes(slot.slotId)) {
      issues.push(`planned slot ${slot.slotId}: missing from ${slot.moduleId}.plannedLessonIds`);
    }
    if (lessonStatusById.has(slot.slotId)) {
      issues.push(`planned slot ${slot.slotId}: unexpectedly exists in authored pack.lessons`);
    }
    for (const sourceId of slot.knownSourceIds) {
      if (!sourceIds.has(sourceId)) {
        issues.push(`planned slot ${slot.slotId}: unknown knownSourceId ${sourceId}`);
      }
    }
  }

  if (audit.missingPlannedSlotReadinessIds.length > 0) {
    issues.push(`missing readiness record for planned slots: ${audit.missingPlannedSlotReadinessIds.join(', ')}`);
  }

  for (const stub of MISSING_CLINICAL_GLOSSARY_SLOTS) {
    for (const sourceId of stub.requiredSourceIds) {
      if (!sourceIds.has(sourceId)) {
        issues.push(`missing glossary stub ${stub.proposedTermId}: unknown sourceId ${sourceId}`);
      }
    }
    for (const overlapId of stub.overlappingTermIds) {
      if (!glossaryStatusById.has(overlapId)) {
        issues.push(`missing glossary stub ${stub.proposedTermId}: unknown overlappingTermId ${overlapId}`);
      }
    }
  }

  const visualAudit = getAcademyVisualActivityAudit(pack);
  if (visualAudit.unresolvedAssetActivityIds.length > 0) {
    issues.push(`unresolved image_hotspot asset references: ${visualAudit.unresolvedAssetActivityIds.join(', ')}`);
  }
  if (visualAudit.undocumentedOrphanIds.length > 0) {
    issues.push(`undocumented orphaned activities: ${visualAudit.undocumentedOrphanIds.join(', ')}`);
  }
  const activityById = new Map(pack.activities.map((activity) => [activity.id, activity]));
  for (const orphan of VISUAL_ACTIVITY_ORPHAN_REGISTER) {
    const activity = activityById.get(orphan.activityId);
    if (!activity) {
      issues.push(`documented orphan ${orphan.activityId}: absent from pack.activities`);
      continue;
    }
    if (activity.status !== orphan.lifecycleStatus) {
      issues.push(`documented orphan ${orphan.activityId}: status mismatch (${activity.status} vs ${orphan.lifecycleStatus})`);
    }
    for (const sourceId of orphan.sourceReferenceIds) {
      if (!sourceIds.has(sourceId)) {
        issues.push(`documented orphan ${orphan.activityId}: unknown sourceReferenceId ${sourceId}`);
      }
    }
    for (const candidateLessonId of orphan.candidateLessonIds) {
      if (!lessonStatusById.has(candidateLessonId)) {
        issues.push(`documented orphan ${orphan.activityId}: unknown candidateLessonId ${candidateLessonId}`);
      }
    }
    for (const candidateObjectiveId of orphan.candidateObjectiveIds) {
      if (!objectiveStatusById.has(candidateObjectiveId)) {
        issues.push(`documented orphan ${orphan.activityId}: unknown candidateObjectiveId ${candidateObjectiveId}`);
      }
    }
  }

  const sectionStatusById = new Map<string, ContentLifecycle>();
  for (const lesson of pack.lessons) {
    for (const section of lesson.sections) {
      sectionStatusById.set(section.id, section.status);
    }
  }
  const animationStatusById = new Map(
    (pack.educationalAnimations ?? []).map((anim) => [anim.id, anim.status]),
  );
  const coreSlotById = new Map(
    slotRecords.map((record) => [record.slotId, record]),
  );
  const plannedSlotIdSet = new Set(
    PLANNED_CORE_SLOT_READINESS_RECORDS.map((slot) => slot.slotId),
  );
  const missingGlossaryIdSet = new Set(
    MISSING_CLINICAL_GLOSSARY_SLOTS.map((slot) => slot.proposedTermId),
  );
  const canonicalCrosswalkById = new Map(
    crosswalk.map((entry) => [entry.registerEntryId, entry]),
  );
  if (canonicalCrosswalkById.size !== blockerRegister.length) {
    issues.push(
      `canonical blocker crosswalk count (${canonicalCrosswalkById.size}) mismatches clinical blocker register (${blockerRegister.length})`,
    );
  }
  for (const blocker of blockerRegister) {
    if (!blocker.affectedContentIds.length) {
      issues.push(`clinical blocker ${blocker.blockerId}: affectedContentIds cannot be empty`);
    }
    const observedStatuses = new Set<ContentLifecycle>();
    for (const contentId of blocker.affectedContentIds) {
      const coreRecord = coreSlotById.get(contentId);
      if (coreRecord && blocker.lifecycleStatus === 'active' && !coreRecord.blockerIds.includes(blocker.blockerId)) {
        issues.push(
          `clinical blocker ${blocker.blockerId}: affected core slot ${contentId} omits ${blocker.blockerId} from blockerIds`,
        );
      }
      const status =
        lessonStatusById.get(contentId) ??
        sectionStatusById.get(contentId) ??
        objectiveStatusById.get(contentId) ??
        activityStatusById.get(contentId) ??
        glossaryStatusById.get(contentId) ??
        animationStatusById.get(contentId);
      if (status) {
        observedStatuses.add(status);
      } else if (
        !plannedSlotIdSet.has(contentId) &&
        !missingGlossaryIdSet.has(contentId) &&
        !claimById.has(contentId)
      ) {
        issues.push(`clinical blocker ${blocker.blockerId}: unresolved affectedContentId ${contentId}`);
      }
    }
    for (const termId of blocker.affectedTerminologyIds) {
      const termStatus = glossaryStatusById.get(termId);
      if (termStatus) {
        observedStatuses.add(termStatus);
      } else if (!missingGlossaryIdSet.has(termId)) {
        issues.push(`clinical blocker ${blocker.blockerId}: unresolved affectedTerminologyId ${termId}`);
      }
    }
    for (const sourceId of blocker.relatedSourceIds) {
      if (!sourceIds.has(sourceId)) {
        issues.push(`clinical blocker ${blocker.blockerId}: unknown relatedSourceId ${sourceId}`);
      }
    }
    for (const liveStatus of observedStatuses) {
      if (!blocker.currentLifecycleStatuses.includes(liveStatus)) {
        issues.push(
          `clinical blocker ${blocker.blockerId}: currentLifecycleStatuses omits live status ${liveStatus}`,
        );
      }
    }
    for (const declaredStatus of blocker.currentLifecycleStatuses) {
      if (observedStatuses.size > 0 && !observedStatuses.has(declaredStatus)) {
        issues.push(
          `clinical blocker ${blocker.blockerId}: currentLifecycleStatuses includes stale status ${declaredStatus}`,
        );
      }
    }
    const crosswalk = canonicalCrosswalkById.get(blocker.blockerId);
    if (!crosswalk) {
      issues.push(`clinical blocker ${blocker.blockerId}: missing CANONICAL_BLOCKER_CROSSWALK entry`);
    } else if (
      crosswalk.atomicBlockerCodes.join('|') !== blocker.groupedBlockerCodes.join('|') ||
      crosswalk.affectedContentIds.join('|') !== blocker.affectedContentIds.join('|') ||
      crosswalk.lifecycleStatus !== blocker.lifecycleStatus
    ) {
      issues.push(`clinical blocker ${blocker.blockerId}: CANONICAL_BLOCKER_CROSSWALK drifted from register record`);
    }
  }

  return issues;
}

export interface VisualActivityOrphanRecord {
  activityId: string;
  assetReference: string;
  lifecycleStatus: ContentLifecycle;
  contentCategory?: AcademyContentCategory;
  sourceReferenceIds: string[];
  disposition: 'retained_orphaned_pending_clinical_and_curriculum_decision';
  candidateLessonIds: string[];
  candidateObjectiveIds: string[];
  blockingMissingDecisions: string[];
}

export interface AcademyVisualActivityAudit {
  totalVisualActivities: number;
  visualActivityIds: string[];
  unresolvedAssetActivityIds: string[];
  publishedVisualActivityIds: string[];
  orphanedActivityIds: string[];
  nonHotspotOrphanedActivityIds: string[];
  documentedOrphanIds: string[];
  undocumentedOrphanIds: string[];
}

/**
 * Authoritative A7 disposition register for the three orphaned P25 image-hotspot activities.
 * Left intentionally orphaned until curriculum ownership, clinical scope, and review packages
 * are decided outside A7 (§4.B, §5.13).
 */
export const VISUAL_ACTIVITY_ORPHAN_REGISTER: VisualActivityOrphanRecord[] = [
  {
    activityId: 'activity-p25-hand-rub-palm',
    assetReference: 'bundled://academy/education/activities/image-hotspot/hand-rub-palm@v1',
    lifecycleStatus: 'under_clinical_review',
    contentCategory: 'clinical',
    sourceReferenceIds: ['source-who-handrub-poster-2009'],
    disposition: 'retained_orphaned_pending_clinical_and_curriculum_decision',
    candidateLessonIds: ['lesson-hand-hygiene-rubbing-movements'],
    candidateObjectiveIds: ['objective-hand-hygiene-rubbing-movements'],
    blockingMissingDecisions: [
      'P16-B animation lesson covers 6 movements (2–7) with an animation-only review package; single-movement palm assessment requires curriculum/review-package decision before attachment.',
      'Requires clinical, nursing-educational, and bilingual FR/AR approval prior to publishing.',
    ],
  },
  {
    activityId: 'activity-p25-ppe-cuff',
    assetReference: 'bundled://academy/education/activities/image-hotspot/ppe-cuff@v1',
    lifecycleStatus: 'under_clinical_review',
    contentCategory: 'clinical',
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    disposition: 'retained_orphaned_pending_clinical_and_curriculum_decision',
    candidateLessonIds: ['lesson-ppe-donning-doffing-cdc-example-1'],
    candidateObjectiveIds: ['objective-ppe-donning-doffing-cdc-example-1'],
    blockingMissingDecisions: [
      'P16-C PPE lesson covers 10 donning/doffing scenes with an animation-only review package; attaching a single cuff-overlap hotspot requires explicit curriculum/clinical alignment.',
      'Requires clinical, bilingual FR/AR, and P16-C visual-clarity alignment before publication.',
    ],
  },
  {
    activityId: 'activity-p25-exposure-wash',
    assetReference: 'bundled://academy/education/activities/image-hotspot/exposure-wash@v1',
    lifecycleStatus: 'under_clinical_review',
    contentCategory: 'clinical',
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    disposition: 'retained_orphaned_pending_clinical_and_curriculum_decision',
    candidateLessonIds: [
      'module-react-immediately-lesson-02',
      'lesson-immediate-exposure-response',
    ],
    candidateObjectiveIds: [
      'objective-skin-percutaneous-wash',
      'objective-immediate-exposure-response',
    ],
    blockingMissingDecisions: [
      'Ambiguous curriculum home: overlaps both core draft module-react-immediately-lesson-02 (puncture/damaged-skin washing, v1.2.0) and P16-D supplementary lesson-immediate-exposure-response (v0.1.0); P25 left objectiveIds empty.',
      'Subject to clinical blockers C-1 (antiseptics) and CR-Q02 (first-aid timing/scope) and clinical/bilingual review.',
    ],
  },
];

/**
 * Pure read-only audit of Academy visual-activity integrity, local asset resolution,
 * publication isolation, and orphaned activities across a pack.
 */
export function getAcademyVisualActivityAudit(
  pack: AcademyContentPack,
): AcademyVisualActivityAudit {
  const referencedByLesson = new Set(pack.lessons.flatMap((lesson) => lesson.activityIds));
  const referencedByObjective = new Set(
    (pack.objectives ?? []).flatMap((objective) => objective.assessmentActivityIds),
  );

  const visualActivities = pack.activities.filter((activity) => activity.type === 'image_hotspot');
  const orphanedActivities = pack.activities.filter(
    (activity) =>
      !referencedByLesson.has(activity.id) &&
      !referencedByObjective.has(activity.id) &&
      !(activity.objectiveIds?.length),
  );
  const documentedOrphanSet = new Set(
    VISUAL_ACTIVITY_ORPHAN_REGISTER.map((record) => record.activityId),
  );

  return {
    totalVisualActivities: visualActivities.length,
    visualActivityIds: visualActivities.map((activity) => activity.id),
    unresolvedAssetActivityIds: visualActivities
      .filter((activity) =>
        resolveLocalAcademyVisualAsset(activity.assetReference)?.kind !== 'image-hotspot')
      .map((activity) => activity.id),
    publishedVisualActivityIds: visualActivities
      .filter((activity) => activity.status === 'published')
      .map((activity) => activity.id),
    orphanedActivityIds: orphanedActivities.map((activity) => activity.id),
    nonHotspotOrphanedActivityIds: orphanedActivities
      .filter((activity) => activity.type !== 'image_hotspot')
      .map((activity) => activity.id),
    documentedOrphanIds: VISUAL_ACTIVITY_ORPHAN_REGISTER.map((record) => record.activityId),
    undocumentedOrphanIds: orphanedActivities
      .map((activity) => activity.id)
      .filter((id) => !documentedOrphanSet.has(id)),
  };
}
