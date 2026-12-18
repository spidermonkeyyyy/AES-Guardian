export type AcademyLocale = 'fr' | 'en' | 'ar';
export type ContentLifecycle =
  | 'draft'
  | 'under_clinical_review'
  | 'approved'
  | 'published'
  | 'withdrawn';

export type LocalizedText = Partial<Record<AcademyLocale, string>>;
export type AcademyContentCategory = 'clinical' | 'educational' | 'editorial' | 'technical';
export type CurriculumReadinessCategory = 'category_a' | 'category_b' | 'category_c';
export type ReviewEvidenceCategory =
  | 'clinical'
  | 'nursing_educational'
  | 'bilingual_linguistic'
  | 'editorial'
  | 'legal_privacy'
  | 'technical';

export interface PublicationReviewEvidence {
  category: ReviewEvidenceCategory;
  reviewerReference: string;
  reviewedAt: string;
  contentVersion: string;
  status: 'approved' | 'rejected';
}

export interface ContentReviewMetadata {
  sourceReferences?: string[];
  clinicalReviewerId?: string;
  arabicReviewerId?: string;
  approvalRecordId?: string;
  localeStatus?: Partial<Record<AcademyLocale, ContentLifecycle>>;
  lastReviewedAt?: string;
  version: string;
  publicationEvidence?: PublicationReviewEvidence[];
}

export interface ReviewableContent {
  status: ContentLifecycle;
  contentCategory?: AcademyContentCategory;
  review?: ContentReviewMetadata;
}

export type CognitiveLevel =
  | 'remember'
  | 'understand'
  | 'apply'
  | 'analyze'
  | 'evaluate'
  | 'create';

export interface LearningObjective extends ReviewableContent {
  id: string;
  statement: LocalizedText;
  cognitiveLevel: CognitiveLevel;
  moduleId: string;
  lessonId?: string;
  prerequisiteObjectiveIds?: string[];
  assessmentActivityIds: string[];
  tags?: string[];
  institutionSpecific?: boolean;
  curriculumScope?: 'core' | 'supplementary';
}

export type AcademyLearningState =
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'correct_response_observed'
  | 'due_for_revision';

export type SourceEvidenceClassification =
  | 'guideline'
  | 'systematic_review'
  | 'primary_study'
  | 'policy'
  | 'technical'
  | 'other';

export type SourceProvenanceClass =
  | 'tunisian_law'
  | 'tunisian_official_guidance'
  | 'international_standard'
  | 'international_official_guidance'
  | 'peer_reviewed_research'
  | 'professional_recommendation'
  | 'institutional_procedure'
  | 'educational_reference'
  | 'unverified';

export type SourcePublicationDateStatus =
  | 'verified'
  | 'undated_primary_artifact'
  | 'unknown';

export type SourceRetrievalStatus =
  | 'archived_local_artifact'
  | 'verified_metadata_online'
  | 'reported_url_only'
  | 'unverified';

export type SourceRegistryUsageStatus =
  | 'active_lesson_evidence'
  | 'unlinked_reserve';

export interface SourceBibliographicDiscrepancy {
  field: 'doi' | 'pmid' | 'publicationDate' | 'verificationStatus' | 'evidenceClassification';
  status: 'unresolved_conflict' | 'metadata_tension';
  recordedValues: string[];
  summary: string;
  requiredEvidence: string;
}

export interface SourceReference {
  id: string;
  authorityOrAuthor?: string;
  title: string;
  publisherOrJournal?: string;
  editionOrVersion?: string;
  language?: string;
  publicationDate?: string;
  publicationDateStatus?: SourcePublicationDateStatus;
  sectionOrPage?: string;
  evidenceClassification: SourceEvidenceClassification;
  provenanceClass?: SourceProvenanceClass;
  jurisdiction?: string;
  relevantContext?: string;
  limitations?: string;
  url?: string;
  doi?: string;
  pmid?: string;
  localArtifact?: string;
  artifactFilename?: string;
  artifactSha256?: string;
  retrievedAt?: string;
  retrievalStatus?: SourceRetrievalStatus;
  registryUsageStatus?: SourceRegistryUsageStatus;
  verificationStatus?: 'verified_primary_artifact' | 'verified_secondary_record' | 'reported_url' | 'unverified';
  bibliographicDiscrepancy?: SourceBibliographicDiscrepancy;
}

export interface ClaimSourceLocator {
  sourceId: string;
  exactLocator: string;
  supportStatus: 'verified' | 'secondary_record' | 'awaiting_verification';
  supportNote?: string;
}

export interface ClaimSourceMapping {
  claimId: string;
  lessonId: string;
  objectiveId: string;
  claim: string;
  sourceIds: string[];
  locator: string;
  sourceLocators?: ClaimSourceLocator[];
  clinicalSensitivity?: 'non_clinical' | 'clinical_sensitive';
  readinessCategory?: CurriculumReadinessCategory;
  status: 'verified' | 'secondary_record' | 'awaiting_verification';
  limitations?: string;
  unresolvedReason?: string;
}

export type AcademyReviewDomain =
  | 'clinical'
  | 'bilingual_linguistic'
  | 'editorial'
  | 'legal_privacy';

export interface AcademyReviewDomainRequirement {
  domain: AcademyReviewDomain;
  status: 'pending';
  requiredEvidence: string[];
}

export interface AcademyLessonReviewPackage {
  lessonId: string;
  objectiveId: string;
  contentVersion?: string;
  sourceIds?: string[];
  targetAudience: LocalizedText;
  completeLocales: AcademyLocale[];
  clinicalSensitivity: 'non_clinical' | 'clinical_sensitive';
  readinessCategory?: CurriculumReadinessCategory;
  reviewerQuestions: LocalizedText[];
  terminologyUncertainties: LocalizedText[];
  missingApprovalEvidence: string[];
  reviewDomains: AcademyReviewDomainRequirement[];
}

export type GlossaryTerminologyDomain =
  | 'exposure_clinical'
  | 'prevention_ipc'
  | 'occupational_reporting'
  | 'educational_meta';

export type GlossaryEquivalenceStatus =
  | 'aligned'
  | 'needs_expert_review'
  | 'disputed_regional_variant';

export interface GlossaryTerminologyReview {
  equivalenceStatus: GlossaryEquivalenceStatus;
  unresolvedTerms?: string[];
  rationale?: string;
  reviewFocus?: string[];
}

export interface AcademyGlossaryTerm extends ReviewableContent {
  id: string;
  term: LocalizedText;
  definition: LocalizedText;
  aliases?: Partial<Record<AcademyLocale, string[]>>;
  abbreviations?: Partial<Record<AcademyLocale, string[]>>;
  terminologyDomain?: GlossaryTerminologyDomain;
  clinicalSensitivity?: 'clinical_sensitive' | 'non_clinical';
  relatedLessonIds?: string[];
  relatedObjectiveIds?: string[];
  terminologyReview?: GlossaryTerminologyReview;
  sourceReferenceIds?: string[];
  visual?: AcademyGlossaryVisual;
}

export interface AcademyGlossaryVisual extends ReviewableContent {
  id: string;
  assetType: 'illustration' | 'diagram' | 'sequence';
  assetReference: string;
  title?: LocalizedText;
  caption?: LocalizedText;
  altText: LocalizedText;
  labels?: Partial<Record<AcademyLocale, string[]>>;
  sourceReferenceIds?: string[];
}

export interface FeedbackSpec {
  outcome?: LocalizedText;
  rationale?: LocalizedText;
  distractorExplanation?: LocalizedText;
  correctiveTakeaway?: LocalizedText;
  clinicalBoundary?: LocalizedText;
  retryGuidance?: LocalizedText;
  glossaryTermIds?: string[];
  sourceReferenceIds?: string[];
}

interface ContentSectionBase extends ReviewableContent {
  id: string;
  title?: LocalizedText;
}

export interface LegacyAcademyContentSection extends ContentSectionBase {
  type:
    | 'explanatory_text'
    | 'key_concept'
    | 'definition'
    | 'structured_list'
    | 'warning'
    | 'fictional_scenario'
    | 'summary'
    | 'source_note';
  body: LocalizedText;
  items?: LocalizedText[];
}

export interface LearningObjectiveSection extends ContentSectionBase {
  type: 'learning_objective';
  objectiveId: string;
}

export interface ImageContentSection extends ContentSectionBase {
  type: 'image';
  assetReference: string;
  altText: LocalizedText;
  caption?: LocalizedText;
}

export interface ComparisonContentSection extends ContentSectionBase {
  type: 'comparison';
  items: Array<{ id: string; label: LocalizedText; body: LocalizedText }>;
}

export interface ActionSequenceContentSection extends ContentSectionBase {
  type: 'action_sequence';
  steps: Array<{ id: string; text: LocalizedText }>;
}

export interface ReferenceCardContentSection extends ContentSectionBase {
  type: 'reference_card';
  sourceReferenceIds: string[];
  body: LocalizedText;
}

export interface GlossaryTermContentSection extends ContentSectionBase {
  type: 'glossary_term';
  glossaryTermId: string;
}

export interface ReflectionPromptContentSection extends ContentSectionBase {
  type: 'reflection_prompt';
  prompt: LocalizedText;
}

export interface EducationalAnimationContentSection extends ContentSectionBase {
  type: 'educational_animation';
  animationId: string;
}

export type AcademyContentSection =
  | LegacyAcademyContentSection
  | LearningObjectiveSection
  | ImageContentSection
  | ComparisonContentSection
  | ActionSequenceContentSection
  | ReferenceCardContentSection
  | GlossaryTermContentSection
  | ReflectionPromptContentSection
  | EducationalAnimationContentSection;

export interface AcademyLesson extends ReviewableContent {
  id: string;
  moduleId: string;
  title: LocalizedText;
  learningObjectives: LocalizedText[];
  objectiveIds?: string[];
  sections: AcademyContentSection[];
  activityIds: string[];
  learningSequence?: AcademyLearningSequenceEntry[];
  glossaryTermIds?: string[];
  estimatedMinutes?: number;
  curriculumScope?: 'core' | 'supplementary';
  readinessCategory?: CurriculumReadinessCategory;
}

export type AcademyLearningSequenceEntry =
  | { type: 'section'; id: string }
  | { type: 'activity'; id: string };

export interface AcademyEducationalAnimationScene {
  id: string;
  assetReference: string;
  label: LocalizedText;
  explanation: LocalizedText;
  altText: LocalizedText;
  sourceReferenceIds?: string[];
  clinicalReviewStatus?: 'not_required' | 'pending' | 'approved' | 'rejected';
  clinicalReviewEvidenceId?: string;
  navigation?: {
    previous?: boolean;
    next?: boolean;
  };
  interaction?: {
    kind: 'pause_and_reflect';
    prompt: LocalizedText;
  };
}

export interface AcademyEducationalAnimation extends ReviewableContent {
  id: string;
  definitionVersion: string;
  title: LocalizedText;
  description: LocalizedText;
  clinicalSensitivity: 'non_clinical' | 'clinical_sensitive';
  sourceReferenceIds: string[];
  scenes: AcademyEducationalAnimationScene[];
}

export interface AcademyModule extends ReviewableContent {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  learningObjectives: LocalizedText[];
  objectiveIds?: string[];
  lessonIds: string[];
  plannedLessonIds?: string[];
  estimatedMinutes?: number;
}

export interface AcademyContentPack extends ReviewableContent {
  id: string;
  version: string;
  supportedLocales: AcademyLocale[];
  modules: AcademyModule[];
  lessons: AcademyLesson[];
  activities: import('./activities').AcademyActivity[];
  objectives?: LearningObjective[];
  sourceReferences?: SourceReference[];
  glossaryTerms?: AcademyGlossaryTerm[];
  supplementaryLessonIds?: string[];
  claimSourceMappings?: ClaimSourceMapping[];
  lessonReviewPackages?: AcademyLessonReviewPackage[];
  educationalAnimations?: AcademyEducationalAnimation[];
}
