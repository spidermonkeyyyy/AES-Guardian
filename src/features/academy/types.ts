export type AcademyLocale = 'fr' | 'en' | 'ar';
export type ContentLifecycle =
  | 'draft'
  | 'under_clinical_review'
  | 'approved'
  | 'published'
  | 'withdrawn';

export type LocalizedText = Partial<Record<AcademyLocale, string>>;
export type AcademyContentCategory = 'clinical' | 'educational' | 'editorial' | 'technical';
export type ReviewEvidenceCategory =
  | 'clinical'
  | 'nursing_educational'
  | 'bilingual_linguistic'
  | 'editorial'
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
}

export type SourceEvidenceClassification =
  | 'guideline'
  | 'systematic_review'
  | 'primary_study'
  | 'policy'
  | 'technical'
  | 'other';

export interface SourceReference {
  id: string;
  authorityOrAuthor?: string;
  title: string;
  publicationDate?: string;
  sectionOrPage?: string;
  evidenceClassification: SourceEvidenceClassification;
  relevantContext?: string;
  limitations?: string;
  url?: string;
  localArtifact?: string;
}

export interface AcademyGlossaryTerm extends ReviewableContent {
  id: string;
  term: LocalizedText;
  definition: LocalizedText;
  aliases?: Partial<Record<AcademyLocale, string[]>>;
  sourceReferenceIds?: string[];
}

export interface FeedbackSpec {
  outcome?: LocalizedText;
  rationale?: LocalizedText;
  distractorExplanation?: LocalizedText;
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

export type AcademyContentSection =
  | LegacyAcademyContentSection
  | LearningObjectiveSection
  | ImageContentSection
  | ComparisonContentSection
  | ActionSequenceContentSection
  | ReferenceCardContentSection
  | GlossaryTermContentSection
  | ReflectionPromptContentSection;

export interface AcademyLesson extends ReviewableContent {
  id: string;
  moduleId: string;
  title: LocalizedText;
  learningObjectives: LocalizedText[];
  objectiveIds?: string[];
  sections: AcademyContentSection[];
  activityIds: string[];
  glossaryTermIds?: string[];
  estimatedMinutes?: number;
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
}
