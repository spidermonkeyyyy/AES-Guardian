import type {
  AcademyContentPack,
  AcademyContentSection,
  AcademyGlossaryTerm,
  AcademyLesson,
  AcademyLessonReviewPackage,
  AcademyLocale,
  AcademyReviewDomain,
  ClaimSourceMapping,
  ContentLifecycle,
  CurriculumReadinessCategory,
  FeedbackSpec,
  GlossaryEquivalenceStatus,
  GlossaryTerminologyDomain,
  LearningObjective,
  LocalizedText,
  ReviewableContent,
  ReviewEvidenceCategory,
  SourceBibliographicDiscrepancy,
  SourceProvenanceClass,
  SourcePublicationDateStatus,
  SourceReference,
  SourceRegistryUsageStatus,
  SourceRetrievalStatus,
} from './types';
import type {
  AcademyActivity,
  MatchingActivity,
  ScenarioBranchActivity,
} from './activities';
import { resolveAcademyEducationalAnimationAsset } from './educational-animation-assets';
import { isValidHotspotGeometry } from './activities/image-hotspot-utils';
import { normalizeAcademySearchText } from './search-utils';
import { resolveLocalAcademyVisualAsset } from './visual-assets';

const GLOSSARY_DOMAINS = new Set<GlossaryTerminologyDomain>([
  'exposure_clinical',
  'prevention_ipc',
  'occupational_reporting',
  'educational_meta',
]);
const VALID_READINESS_CATEGORIES = new Set<CurriculumReadinessCategory>([
  'category_a',
  'category_b',
  'category_c',
]);
const VALID_REVIEW_DOMAINS = new Set<AcademyReviewDomain>([
  'clinical',
  'bilingual_linguistic',
  'editorial',
  'legal_privacy',
]);
const LEGAL_PRIVACY_PROVENANCE_CLASSES = new Set<SourceProvenanceClass>([
  'tunisian_law',
]);
const AUTOMATED_EVIDENCE_PREFIX = 'SANAD-A5-';
const GLOSSARY_EQUIVALENCE_STATUSES = new Set<GlossaryEquivalenceStatus>([
  'aligned',
  'needs_expert_review',
  'disputed_regional_variant',
]);

const DOI_PATTERN = /^10\.\d{4,9}\/[-._;()/:A-Z0-9]+$/i;
const HEX_SHA256_PATTERN = /^[0-9a-fA-F]{64}$/;
const UPPERCASE_SHA256_PATTERN = /^[0-9A-F]{64}$/;

const PUBLICATION_DATE_STATUSES = new Set<SourcePublicationDateStatus>([
  'verified',
  'undated_primary_artifact',
  'unknown',
]);
const RETRIEVAL_STATUSES = new Set<SourceRetrievalStatus>([
  'archived_local_artifact',
  'verified_metadata_online',
  'reported_url_only',
  'unverified',
]);
const REGISTRY_USAGE_STATUSES = new Set<SourceRegistryUsageStatus>([
  'active_lesson_evidence',
  'unlinked_reserve',
]);
const DISCREPANCY_FIELDS = new Set<SourceBibliographicDiscrepancy['field']>([
  'doi',
  'pmid',
  'publicationDate',
  'verificationStatus',
  'evidenceClassification',
]);
const DISCREPANCY_STATUSES = new Set<SourceBibliographicDiscrepancy['status']>([
  'unresolved_conflict',
  'metadata_tension',
]);

export function normalizeArtifactSha256(value: string): string {
  return value.trim().toUpperCase();
}

export function doesArtifactSha256Match(
  expectedSha256: string,
  observedSha256: string,
): boolean {
  const normalizedExpected = normalizeArtifactSha256(expectedSha256);
  const normalizedObserved = normalizeArtifactSha256(observedSha256);
  return (
    HEX_SHA256_PATTERN.test(normalizedExpected) &&
    HEX_SHA256_PATTERN.test(normalizedObserved) &&
    normalizedExpected === normalizedObserved
  );
}

export const ACADEMY_RELEASE_LOCALES: AcademyLocale[] = ['fr', 'ar'];
const LOCALES: AcademyLocale[] = ['fr', 'en', 'ar'];
const SUPPORTED_LOCALES = new Set<string>(LOCALES);
const ORPHANED_IMAGE_HOTSPOT_IDS = new Set<string>([
  'activity-p25-hand-rub-palm',
  'activity-p25-ppe-cuff',
  'activity-p25-exposure-wash',
]);

export function isAcademyReleaseLocale(locale: string): locale is AcademyLocale {
  return ACADEMY_RELEASE_LOCALES.includes(locale as AcademyLocale);
}
const LIFECYCLE_STATES = new Set<ContentLifecycle>([
  'draft',
  'under_clinical_review',
  'approved',
  'published',
  'withdrawn',
]);
const VALID_LIFECYCLE_TRANSITIONS: Record<ContentLifecycle, ContentLifecycle[]> = {
  draft: ['under_clinical_review', 'withdrawn'],
  under_clinical_review: ['approved', 'draft', 'withdrawn'],
  approved: ['published', 'withdrawn'],
  published: ['withdrawn'],
  withdrawn: [],
};

export class AcademyContentValidationError extends Error {
  constructor(public readonly issues: string[]) {
    super(`Academy content validation failed:\n${issues.join('\n')}`);
    this.name = 'AcademyContentValidationError';
  }
}

export function validateLocalizedText(
  value: Partial<Record<AcademyLocale, string>> | undefined,
  requiredLocales: AcademyLocale[],
  field: string,
  id: string,
  issues: string[],
): void {
  for (const [locale, text] of Object.entries(value ?? {})) {
    if (!SUPPORTED_LOCALES.has(locale)) {
      issues.push(`${id}: unsupported locale "${locale}" for ${field}`);
    } else if (text !== undefined && typeof text !== 'string') {
      issues.push(`${id}: non-string translation for locale "${locale}" in ${field}`);
    }
  }
  for (const locale of requiredLocales) {
    const text = value?.[locale];
    if (typeof text !== 'string' || !text.trim()) {
      issues.push(`${id}: missing required locale "${locale}" for ${field}`);
    }
  }
}

function isValidDate(value: string): boolean {
  return value.trim().length > 0 && !Number.isNaN(Date.parse(value));
}

function isValidPort(portStr: string): boolean {
  if (!/^\d{1,5}$/.test(portStr)) return false;
  const port = Number(portStr);
  return port >= 1 && port <= 65535;
}

function isValidIpv4(hostname: string): boolean {
  const octets = hostname.split('.');
  if (octets.length !== 4) return false;
  return octets.every((octet) => {
    if (!/^(?:0|[1-9]\d{0,2})$/.test(octet)) return false;
    return Number(octet) <= 255;
  });
}

function isValidBracketedIpv6(hostLiteral: string): boolean {
  if (!hostLiteral.includes(':') || /[^0-9a-fA-F:]/.test(hostLiteral)) return false;
  if (hostLiteral.includes(':::')) return false;
  const doubleColonParts = hostLiteral.split('::');
  if (doubleColonParts.length > 2) return false;
  const groups = hostLiteral.split(':').filter((part) => part.length > 0);
  if (groups.some((part) => part.length > 4)) return false;
  return doubleColonParts.length === 2 ? groups.length <= 7 : groups.length === 8;
}

function isValidAuthority(authority: string): boolean {
  if (!authority || authority.includes('\\') || authority.includes('@')) return false;

  if (authority.startsWith('[')) {
    const closeIndex = authority.indexOf(']');
    if (closeIndex <= 1) return false;
    const ipv6 = authority.slice(1, closeIndex);
    const remainder = authority.slice(closeIndex + 1);
    if (!isValidBracketedIpv6(ipv6)) return false;
    if (!remainder) return true;
    return remainder.startsWith(':') && isValidPort(remainder.slice(1));
  }

  if (authority.includes('[') || authority.includes(']')) return false;

  const firstColon = authority.indexOf(':');
  if (firstColon !== authority.lastIndexOf(':')) return false;

  let hostname = authority;
  if (firstColon !== -1) {
    hostname = authority.slice(0, firstColon);
    const portStr = authority.slice(firstColon + 1);
    if (!isValidPort(portStr)) return false;
  }

  if (!hostname || hostname.length > 253) return false;
  if (hostname.startsWith('.') || hostname.endsWith('.') || hostname.includes('..')) return false;

  const labels = hostname.split('.');
  if (labels.every((label) => /^\d+$/.test(label))) {
    return isValidIpv4(hostname);
  }

  if (labels.length === 1) {
    return hostname.toLowerCase() === 'localhost';
  }

  const labelPattern = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
  if (!labels.every((label) => labelPattern.test(label))) return false;

  const topLevel = labels[labels.length - 1];
  return /^([a-zA-Z]{2,}|xn--[a-zA-Z0-9-]+)$/.test(topLevel);
}

function hasControlOrWhitespace(value: string): boolean {
  if (/\s/.test(value)) return true;
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

/**
 * Validates absolute HTTPS URLs without relying on global `URL` getters
 * (`protocol`, `hostname`), which throw `not implemented` in React Native
 * Android Hermes without a polyfill.
 */
export function isValidHttpsUrl(value: string): boolean {
  if (typeof value !== 'string' || value.length === 0 || hasControlOrWhitespace(value)) {
    return false;
  }
  const schemeMatch = /^https:\/\/(.*)$/i.exec(value);
  if (!schemeMatch) return false;

  const afterScheme = schemeMatch[1];
  const delimiterMatch = /[/?#]/.exec(afterScheme);
  const authority = delimiterMatch ? afterScheme.slice(0, delimiterMatch.index) : afterScheme;
  return isValidAuthority(authority);
}

function requiredEvidenceCategories(
  category: ReviewableContent['contentCategory'] | undefined,
  localized: boolean,
  options?: { legalPrivacy?: boolean },
): ReviewEvidenceCategory[] {
  if (!category) return [];
  const required: ReviewEvidenceCategory[] = ['technical'];
  if (localized) required.push('bilingual_linguistic');
  if (category !== 'technical') required.push('editorial');
  if (options?.legalPrivacy) required.push('legal_privacy');
  if (category === 'educational' || category === 'clinical') {
    required.push('nursing_educational');
  }
  if (category === 'clinical') required.push('clinical');
  return required;
}

/**
 * Returns true only when both version strings are explicitly present
 * (non-empty after trimming) and match identically.
 */
export function areReviewVersionsMatched(
  lessonVersion?: string,
  packageVersion?: string,
): boolean {
  const trimmedLesson = lessonVersion?.trim();
  const trimmedPackage = packageVersion?.trim();
  if (!trimmedLesson || !trimmedPackage) return false;
  return lessonVersion === packageVersion;
}

function parseReviewVersion(version: string): [number, number, number] | null {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/**
 * A review package contentVersion covers its linked objective when the
 * objective version matches or lags the package version (the objective was
 * not modified after the package snapshot). An objective version newer than
 * the package version means the package is stale. Non-semver versions must
 * match exactly.
 */
export function isObjectiveVersionConsistentWithPackage(
  objectiveVersion?: string,
  packageVersion?: string,
): boolean {
  const trimmedObjective = objectiveVersion?.trim();
  const trimmedPackage = packageVersion?.trim();
  if (!trimmedObjective || !trimmedPackage) return false;
  if (trimmedObjective === trimmedPackage) return true;
  const objectiveParts = parseReviewVersion(trimmedObjective);
  const packageParts = parseReviewVersion(trimmedPackage);
  if (!objectiveParts || !packageParts) return false;
  for (let index = 0; index < 3; index += 1) {
    if (objectiveParts[index] < packageParts[index]) return true;
    if (objectiveParts[index] > packageParts[index]) return false;
  }
  return true;
}

function validateReviewEvidence(
  item: ReviewableContent,
  itemId: string,
  issues: string[],
  localized: boolean,
  requiredCategories?: ReviewEvidenceCategory[],
  options?: { legalPrivacy?: boolean },
): void {
  if (item.status !== 'published' && item.status !== 'approved') return;

  if (!item.contentCategory && !requiredCategories) {
    issues.push(`${itemId}: approved or published content requires a contentCategory`);
  }
  const required = requiredCategories ??
    requiredEvidenceCategories(item.contentCategory, localized, options);
  const evidence = item.review?.publicationEvidence ?? [];
  for (const category of required) {
    const approval = evidence.find((entry) =>
      entry.category === category &&
      entry.status === 'approved' &&
      entry.reviewerReference.trim().length > 0 &&
      isValidDate(entry.reviewedAt) &&
      areReviewVersionsMatched(item.review?.version, entry.contentVersion),
    );
    if (!approval) {
      issues.push(`${itemId}: missing required ${category} publication evidence`);
    }
  }
  for (const entry of evidence) {
    if (entry.status !== 'approved' && entry.status !== 'rejected') {
      issues.push(`${itemId}: publication evidence has invalid status`);
    }
    if (!entry.reviewerReference.trim()) {
      issues.push(`${itemId}: publication evidence requires reviewerReference`);
    }
    if (!isValidDate(entry.reviewedAt)) {
      issues.push(`${itemId}: publication evidence has invalid reviewedAt`);
    }
    if (!areReviewVersionsMatched(item.review?.version, entry.contentVersion)) {
      issues.push(`${itemId}: publication evidence contentVersion must match review.version`);
    }
  }
  if (item.contentCategory === 'clinical') {
    validateClinicalReviewerEvidence(item, itemId, issues);
  }
}

function validateClinicalReviewerEvidence(
  item: ReviewableContent,
  itemId: string,
  issues: string[],
): void {
  const review = item.review;
  const version = review?.version;
  if (!review?.clinicalReviewerId?.trim()) {
    issues.push(`${itemId}: clinical content requires a named clinical reviewer reference`);
  }
  if (!review?.arabicReviewerId?.trim()) {
    issues.push(`${itemId}: clinical content requires a named Arabic reviewer reference`);
  }
  if (!review?.approvalRecordId?.trim()) {
    issues.push(`${itemId}: clinical content requires an approval record`);
  }
  const clinicalApproval = review?.publicationEvidence?.some((entry) =>
    entry.category === 'clinical' &&
    entry.status === 'approved' &&
    entry.reviewerReference === review?.clinicalReviewerId &&
    entry.contentVersion === version);
  if (!clinicalApproval) {
    issues.push(`${itemId}: clinical publication evidence must match the named clinical reviewer`);
  }
  const arabicApproval = review?.publicationEvidence?.some((entry) =>
    entry.category === 'bilingual_linguistic' &&
    entry.status === 'approved' &&
    entry.reviewerReference === review?.arabicReviewerId &&
    entry.contentVersion === version);
  if (!arabicApproval) {
    issues.push(`${itemId}: bilingual publication evidence must match the named Arabic reviewer`);
  }
}

function validateClinicalSources(
  item: ReviewableContent,
  id: string,
  issues: string[],
): void {
  if ((item.status === 'published' || item.status === 'approved') &&
      item.contentCategory === 'clinical' &&
      (item.review?.sourceReferences?.length ?? 0) === 0) {
    issues.push(`${id}: clinical content requires at least one source reference`);
  }
}

function validateLifecycle(item: ReviewableContent, id: string, issues: string[]): void {
  if (!LIFECYCLE_STATES.has(item.status)) {
    issues.push(`${id}: invalid lifecycle state "${String(item.status)}"`);
  }
}

function validateFeedback(
  feedback: FeedbackSpec | undefined,
  id: string,
  issues: string[],
  clinical: boolean,
): void {
  if (!feedback) {
    if (clinical) issues.push(`${id}: clinical content requires a clinical boundary`);
    return;
  }
  for (const field of [
    'outcome',
    'rationale',
    'distractorExplanation',
    'correctiveTakeaway',
    'clinicalBoundary',
    'retryGuidance',
  ] as const) {
    const value = feedback[field];
    if (value) validateLocalizedText(value, ACADEMY_RELEASE_LOCALES, `feedback.${field}`, id, issues);
  }
  if (clinical) {
    validateLocalizedText(
      feedback.clinicalBoundary,
      ACADEMY_RELEASE_LOCALES,
      'feedback.clinicalBoundary',
      id,
      issues,
    );
  }
}

function validateRetryPolicy(
  activity: AcademyActivity,
  issues: string[],
): void {
  if (activity.type === 'constructed_recall') return;
  const policy: unknown = activity.retryPolicy;
  if (policy === undefined) return;
  if (!isUnknownRecord(policy) || typeof policy.allowRetry !== 'boolean') {
    issues.push(`${activity.id}: retryPolicy.allowRetry must be a boolean`);
  }
}

function isUnknownRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isLocalizedTextRecord(value: unknown): value is LocalizedText {
  if (!isUnknownRecord(value)) return false;
  return LOCALES.every((locale) => value[locale] === undefined || typeof value[locale] === 'string');
}

function validateOptionFeedback(
  activityId: string,
  optionFeedback: unknown,
  options: Array<{ id: string; text: LocalizedText }>,
  publishable: boolean,
  issues: string[],
): void {
  if (optionFeedback === undefined) return;
  if (!Array.isArray(optionFeedback)) {
    issues.push(`${activityId}: optionFeedback must be an array`);
    return;
  }

  const optionIds = new Set(options.map((option) => option.id));
  const referencedIds = new Set<string>();
  for (const entry of optionFeedback) {
    if (!isUnknownRecord(entry)) {
      issues.push(`${activityId}: optionFeedback entries must contain an optionId and explanation`);
      continue;
    }
    const optionId = entry.optionId;
    if (typeof optionId !== 'string' || !optionId.trim()) {
      issues.push(`${activityId}: optionFeedback requires a stable optionId`);
      continue;
    }
    if (!optionIds.has(optionId)) {
      issues.push(`${activityId}: optionFeedback references unknown option ${optionId}`);
    }
    if (referencedIds.has(optionId)) {
      issues.push(`${activityId}: optionFeedback contains duplicate option ${optionId}`);
    }
    referencedIds.add(optionId);

    if (!isLocalizedTextRecord(entry.explanation)) {
      issues.push(`${activityId}: optionFeedback for ${optionId} requires a localized explanation`);
      continue;
    }
    if (publishable) {
      validateLocalizedText(
        entry.explanation,
        ACADEMY_RELEASE_LOCALES,
        `optionFeedback.${optionId}`,
        activityId,
        issues,
      );
    }
  }
}

function validateChoiceOptions(
  activityId: string,
  options: Array<{ id: string; text: LocalizedText }>,
  issues: string[],
): void {
  const optionIds = new Set<string>();
  const localizedChoices = new Map<AcademyLocale, Set<string>>(
    LOCALES.map((locale) => [locale, new Set<string>()]),
  );

  for (const option of options) {
    if (!option.id.trim()) {
      issues.push(`${activityId}: options require stable non-empty IDs`);
    } else if (optionIds.has(option.id)) {
      issues.push(`${activityId}: option IDs must be unique`);
    }
    optionIds.add(option.id);

    for (const locale of LOCALES) {
      const text = option.text[locale]?.trim().replace(/\s+/g, ' ');
      if (!text) continue;
      const normalized = text.normalize('NFKC').toLocaleLowerCase(locale);
      const choices = localizedChoices.get(locale);
      if (choices?.has(normalized)) {
        issues.push(`${activityId}: option text must be unique in "${locale}"`);
      }
      choices?.add(normalized);
    }
  }
}

function validateMatchingActivity(activity: MatchingActivity, issues: string[]): void {
  const leftIds = new Set(activity.leftItems.map((item) => item.id));
  const rightIds = new Set(activity.rightItems.map((item) => item.id));
  const policy: unknown = activity.pairingPolicy;
  const publishable = activity.status === 'approved' || activity.status === 'published';

  if (policy !== undefined && policy !== 'one_to_one' && policy !== 'right_reuse_allowed') {
    issues.push(`${activity.id}: invalid matching pairingPolicy`);
  }
  if (publishable && policy === undefined) {
    issues.push(`${activity.id}: approved or published matching content requires an explicit pairingPolicy`);
  }
  if (activity.leftItems.length === 0 || activity.rightItems.length === 0) {
    issues.push(`${activity.id}: matching requires at least one left and one right item`);
  }
  if (leftIds.size !== activity.leftItems.length) {
    issues.push(`${activity.id}: matching left item IDs must be unique`);
  }
  if (rightIds.size !== activity.rightItems.length) {
    issues.push(`${activity.id}: matching right item IDs must be unique`);
  }

  const seenLeftIds = new Set<string>();
  const seenRightIds = new Set<string>();
  for (const pair of activity.correctPairs) {
    if (!leftIds.has(pair.leftId) || !rightIds.has(pair.rightId)) {
      issues.push(`${activity.id}: matching correctPairs contains an unknown item`);
    }
    if (seenLeftIds.has(pair.leftId)) {
      issues.push(`${activity.id}: matching correctPairs contains duplicate left mapping ${pair.leftId}`);
    }
    seenLeftIds.add(pair.leftId);

    if (policy === 'one_to_one' && seenRightIds.has(pair.rightId)) {
      issues.push(`${activity.id}: one_to_one matching cannot reuse right item ${pair.rightId}`);
    }
    seenRightIds.add(pair.rightId);
  }

  if (seenLeftIds.size !== leftIds.size ||
      [...leftIds].some((leftId) => !seenLeftIds.has(leftId))) {
    issues.push(`${activity.id}: matching correctPairs must cover every left item exactly once`);
  }
}

function validateActivity(
  activity: AcademyActivity,
  issues: string[],
  options?: { legalPrivacy?: boolean },
): void {
  const clinical = activity.contentCategory === 'clinical';
  validateLifecycle(activity, activity.id, issues);
  validateLocalizedText(activity.prompt, ACADEMY_RELEASE_LOCALES, 'prompt', activity.id, issues);
  validateLocalizedText(activity.feedback, ACADEMY_RELEASE_LOCALES, 'feedback', activity.id, issues);
  validateFeedback(activity.feedbackSpec, activity.id, issues, clinical);
  validateReviewEvidence(activity, activity.id, issues, true, undefined, options);
  validateRetryPolicy(activity, issues);

  if (activity.type === 'mcq') {
    if (!activity.options.length) issues.push(`${activity.id}: mcq options cannot be empty`);
    if (!activity.options.some((option) => option.id === activity.correctOptionId)) {
      issues.push(`${activity.id}: mcq correctOptionId does not match an option`);
    }
    validateChoiceOptions(activity.id, activity.options, issues);
    activity.options.forEach((option) =>
      validateLocalizedText(option.text, ACADEMY_RELEASE_LOCALES, 'option.text', activity.id, issues));
    validateOptionFeedback(
      activity.id,
      activity.optionFeedback,
      activity.options,
      activity.status === 'approved' || activity.status === 'published',
      issues,
    );
  } else if (activity.type === 'true_false') {
    validateLocalizedText(activity.trueLabel, ACADEMY_RELEASE_LOCALES, 'trueLabel', activity.id, issues);
    validateLocalizedText(activity.falseLabel, ACADEMY_RELEASE_LOCALES, 'falseLabel', activity.id, issues);
  } else if (activity.type === 'multi_select') {
    if (!activity.options.length) issues.push(`${activity.id}: multi_select options cannot be empty`);
    if (activity.correctOptionIds.length === 0) {
      issues.push(`${activity.id}: multi_select must contain at least one correct option`);
    }
    if (new Set(activity.correctOptionIds).size !== activity.correctOptionIds.length) {
      issues.push(`${activity.id}: multi_select correctOptionIds must be unique`);
    }
    if (activity.correctOptionIds.some((id) => !activity.options.some((option) => option.id === id))) {
      issues.push(`${activity.id}: multi_select correctOptionIds contains an unknown option`);
    }
    const minimum = activity.minimumSelections;
    const maximum = activity.maximumSelections;
    if (minimum !== undefined &&
        (!Number.isInteger(minimum) || minimum < 1 || minimum > activity.options.length)) {
      issues.push(`${activity.id}: minimumSelections must be an integer within the available options`);
    }
    if (maximum !== undefined &&
        (!Number.isInteger(maximum) || maximum < 1 || maximum > activity.options.length)) {
      issues.push(`${activity.id}: maximumSelections must be an integer within the available options`);
    }
    if (minimum !== undefined && maximum !== undefined && minimum > maximum) {
      issues.push(`${activity.id}: minimumSelections cannot exceed maximumSelections`);
    }
    validateChoiceOptions(activity.id, activity.options, issues);
    activity.options.forEach((option) =>
      validateLocalizedText(option.text, ACADEMY_RELEASE_LOCALES, 'option.text', activity.id, issues));
    validateOptionFeedback(
      activity.id,
      activity.optionFeedback,
      activity.options,
      activity.status === 'approved' || activity.status === 'published',
      issues,
    );
  } else if (activity.type === 'ordering') {
    if (activity.correctOrder.length !== activity.items.length ||
        new Set(activity.correctOrder).size !== activity.items.length ||
        activity.correctOrder.some((id) => !activity.items.some((item) => item.id === id))) {
      issues.push(`${activity.id}: ordering correctOrder must be a complete permutation`);
    }
    activity.items.forEach((item) =>
      validateLocalizedText(item.text, ACADEMY_RELEASE_LOCALES, 'item.text', activity.id, issues));
  } else if (activity.type === 'matching') {
    validateMatchingActivity(activity, issues);
    activity.leftItems.forEach((item) =>
      validateLocalizedText(item.text, ACADEMY_RELEASE_LOCALES, 'leftItem.text', activity.id, issues));
    activity.rightItems.forEach((item) =>
      validateLocalizedText(item.text, ACADEMY_RELEASE_LOCALES, 'rightItem.text', activity.id, issues));
  } else if (activity.type === 'constructed_recall') {
    validateLocalizedText(activity.modelAnswer, ACADEMY_RELEASE_LOCALES, 'modelAnswer', activity.id, issues);
    if (activity.comparisonGuidance) {
      validateLocalizedText(activity.comparisonGuidance, ACADEMY_RELEASE_LOCALES, 'comparisonGuidance', activity.id, issues);
    }
    if (activity.reflectionPrompt) {
      validateLocalizedText(activity.reflectionPrompt, ACADEMY_RELEASE_LOCALES, 'reflectionPrompt', activity.id, issues);
    }
  } else if (activity.type === 'image_hotspot') {
    validateLocalizedText(activity.altText, ACADEMY_RELEASE_LOCALES, 'altText', activity.id, issues);
    if (activity.sceneDescription) {
      validateLocalizedText(activity.sceneDescription, ACADEMY_RELEASE_LOCALES, 'sceneDescription', activity.id, issues);
    }
    if (!activity.assetReference.startsWith('bundled://')) {
      issues.push(`${activity.id}: image_hotspot assetReference must use a bundled:// URI`);
    } else if (
      (activity.status === 'approved' || activity.status === 'published') &&
      resolveLocalAcademyVisualAsset(activity.assetReference)?.kind !== 'image-hotspot'
    ) {
      issues.push(`${activity.id}: published or approved image_hotspot asset is not registered in the local visual asset registry`);
    }
    if (activity.correctTargetIds.length === 0) {
      issues.push(`${activity.id}: image_hotspot requires at least one correct target`);
    }
    if (new Set(activity.correctTargetIds).size !== activity.correctTargetIds.length) {
      issues.push(`${activity.id}: image_hotspot correctTargetIds must be unique`);
    }
    if (activity.targets.length === 0) {
      issues.push(`${activity.id}: image_hotspot requires at least one target`);
    }
    const targetIds = new Set<string>();
    const correctTargetIdSet = new Set(activity.correctTargetIds);
    for (const target of activity.targets) {
      if (!target.id.trim()) {
        issues.push(`${activity.id}: image_hotspot target IDs must be non-empty`);
      }
      if (targetIds.has(target.id)) {
        issues.push(`${activity.id}: image_hotspot target IDs must be unique`);
      }
      targetIds.add(target.id);
      validateLocalizedText(target.label, ACADEMY_RELEASE_LOCALES, 'target.label', activity.id, issues);
      if (target.correctFeedback) {
        validateLocalizedText(target.correctFeedback, ACADEMY_RELEASE_LOCALES, 'target.correctFeedback', activity.id, issues);
      }
      if (target.incorrectFeedback) {
        validateLocalizedText(target.incorrectFeedback, ACADEMY_RELEASE_LOCALES, 'target.incorrectFeedback', activity.id, issues);
      }
      if (target.correct !== correctTargetIdSet.has(target.id)) {
        issues.push(`${activity.id}: image_hotspot target ${target.id} correct flag disagrees with correctTargetIds`);
      }
      const geometry = target.geometry;
      if (geometry.type === 'circle') {
        if (![geometry.cx, geometry.cy, geometry.radius].every((value) =>
          Number.isFinite(value) && value >= 0 && value <= 1)) {
          issues.push(`${activity.id}: image_hotspot circle geometry must use normalized coordinates`);
        }
        if (geometry.radius <= 0 || geometry.radius > 0.5) {
          issues.push(`${activity.id}: image_hotspot circle radius must be greater than zero and at most 0.5`);
        }
      } else {
        if (geometry.points.length < 3) {
          issues.push(`${activity.id}: image_hotspot polygon requires at least three points`);
        }
        let allPointsNormalized = true;
        geometry.points.forEach((point) => {
          if (!Number.isFinite(point.x) || !Number.isFinite(point.y) ||
              point.x < 0 || point.x > 1 || point.y < 0 || point.y > 1) {
            allPointsNormalized = false;
            issues.push(`${activity.id}: image_hotspot polygon points must use normalized coordinates`);
          }
        });
        if (geometry.points.length >= 3 && allPointsNormalized && !isValidHotspotGeometry(geometry)) {
          issues.push(`${activity.id}: image_hotspot polygon must form a non-degenerate area`);
        }
      }
    }
    if (activity.correctTargetIds.some((id) => !targetIds.has(id))) {
      issues.push(`${activity.id}: image_hotspot correctTargetIds contains an unknown target`);
    }
  } else {
    validateLocalizedText(activity.scenarioLabel, ACADEMY_RELEASE_LOCALES, 'scenarioLabel', activity.id, issues);
    if (activity.nodes) {
      validateScenarioGraph(activity, issues);
    } else {
      validateLegacyScenario(activity, issues);
      if (activity.status === 'approved' || activity.status === 'published') {
        issues.push(`${activity.id}: approved scenario_branch content requires the scenario graph contract`);
      }
    }
  }
}

function validateLegacyScenario(
  activity: ScenarioBranchActivity,
  issues: string[],
): void {
  const branchIds = new Set(activity.branches.map((branch) => branch.id));
  if (!branchIds.has(activity.initialBranchId)) {
    issues.push(`${activity.id}: scenario_branch initialBranchId is unknown`);
  }
  for (const branch of activity.branches) {
    validateLocalizedText(branch.label, ACADEMY_RELEASE_LOCALES, 'branch.label', activity.id, issues);
    validateLocalizedText(branch.outcomeText, ACADEMY_RELEASE_LOCALES, 'branch.outcomeText', activity.id, issues);
    if (branch.nextBranchId && !branchIds.has(branch.nextBranchId)) {
      issues.push(`${activity.id}: scenario branch "${branch.id}" references unknown nextBranchId`);
    }
    if (activity.terminalBranchIds.includes(branch.id) && branch.nextBranchId) {
      issues.push(`${activity.id}: terminal branch "${branch.id}" cannot have a nextBranchId`);
    }
  }
  for (const terminalId of activity.terminalBranchIds) {
    if (!branchIds.has(terminalId)) {
      issues.push(`${activity.id}: scenario terminalBranchId "${terminalId}" is unknown`);
    }
  }
  validateGraph(
    activity.id,
    activity.branches.map((branch) => ({
      id: branch.id,
      nextIds: branch.nextBranchId ? [branch.nextBranchId] : [],
      terminal: activity.terminalBranchIds.includes(branch.id),
    })),
    activity.initialBranchId,
    issues,
  );
}

function validateScenarioGraph(
  activity: ScenarioBranchActivity,
  issues: string[],
): void {
  const nodes = activity.nodes ?? [];
  const nodeIds = new Set(nodes.map((node) => node.id));
  if (!activity.fictionalCase) {
    issues.push(`${activity.id}: scenario graph must be explicitly identified as fictional`);
  }
  if (!activity.initialNodeId || !nodeIds.has(activity.initialNodeId)) {
    issues.push(`${activity.id}: scenario initialNodeId is unknown`);
  }

  for (const node of nodes) {
    validateLocalizedText(node.text, ACADEMY_RELEASE_LOCALES, 'node.text', node.id, issues);
    if (node.terminal) {
      validateLocalizedText(node.terminal.debrief, ACADEMY_RELEASE_LOCALES, 'terminal.debrief', node.id, issues);
      if (node.choices.length > 0) {
        issues.push(`${node.id}: terminal scenario node cannot contain choices`);
      }
    } else if (node.choices.length === 0) {
      issues.push(`${node.id}: non-terminal scenario node requires choices`);
    }
    for (const choice of node.choices) {
      validateLocalizedText(choice.text, ACADEMY_RELEASE_LOCALES, 'choice.text', choice.id, issues);
      validateFeedback(choice.feedback, choice.id, issues, activity.contentCategory === 'clinical');
      if (!nodeIds.has(choice.nextNodeId)) {
        issues.push(`${choice.id}: scenario choice references unknown nextNodeId "${choice.nextNodeId}"`);
      }
    }
  }

  validateGraph(
    activity.id,
    nodes.map((node) => ({
      id: node.id,
      nextIds: node.choices.map((choice) => choice.nextNodeId),
      terminal: Boolean(node.terminal),
    })),
    activity.initialNodeId ?? '',
    issues,
  );
}

function validateGraph(
  id: string,
  nodes: Array<{ id: string; nextIds: string[]; terminal: boolean }>,
  initialId: string,
  issues: string[],
): void {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const visited = new Set<string>();
  const visiting = new Set<string>();
  let hasCycle = false;

  const visit = (nodeId: string): void => {
    if (visiting.has(nodeId)) {
      hasCycle = true;
      return;
    }
    if (visited.has(nodeId)) return;
    const node = byId.get(nodeId);
    if (!node) return;
    visiting.add(nodeId);
    for (const nextId of node.nextIds) visit(nextId);
    visiting.delete(nodeId);
    visited.add(nodeId);
  };
  visit(initialId);

  if (hasCycle) issues.push(`${id}: scenario graph must be acyclic`);
  for (const node of nodes) {
    if (!visited.has(node.id)) issues.push(`${id}: scenario node "${node.id}" is unreachable`);
    if (!node.terminal && node.nextIds.length === 0) {
      issues.push(`${node.id}: non-terminal scenario node has no route to a terminal debrief`);
    }
  }
  if (!nodes.some((node) => node.terminal)) {
    issues.push(`${id}: scenario graph requires a terminal debrief`);
  }
}

function validateObjectivePrerequisiteGraph(
  objectives: AcademyContentPack['objectives'],
  issues: string[],
): void {
  const byId = new Map((objectives ?? []).map((objective) => [objective.id, objective]));
  const visited = new Set<string>();
  const visiting = new Set<string>();
  let hasCycle = false;

  const visit = (objectiveId: string): void => {
    if (visiting.has(objectiveId)) {
      hasCycle = true;
      return;
    }
    if (visited.has(objectiveId)) return;
    const objective = byId.get(objectiveId);
    if (!objective) return;
    visiting.add(objectiveId);
    for (const prerequisiteId of objective.prerequisiteObjectiveIds ?? []) {
      if (byId.has(prerequisiteId)) visit(prerequisiteId);
    }
    visiting.delete(objectiveId);
    visited.add(objectiveId);
  };

  for (const objective of objectives ?? []) visit(objective.id);
  if (hasCycle) {
    issues.push('academy objectives: prerequisite relationships must be acyclic');
  }
}

export function validateLifecycleTransition(from: string, to: string): boolean {
  if (!LIFECYCLE_STATES.has(from as ContentLifecycle) ||
      !LIFECYCLE_STATES.has(to as ContentLifecycle)) return false;
  return VALID_LIFECYCLE_TRANSITIONS[from as ContentLifecycle].includes(to as ContentLifecycle);
}

export function validateAcademyContent(pack: AcademyContentPack): string[] {
  const issues: string[] = [];
  const globalIds = new Map<string, string>();
  const addId = (id: string, kind: string): void => {
    if (!id.trim()) {
      issues.push(`${kind}: missing stable id`);
      return;
    }
    if (id !== id.trim()) {
      issues.push(`${kind}: id "${id}" cannot have leading or trailing whitespace`);
    }
    const previous = globalIds.get(id);
    if (previous) issues.push(`duplicate content id "${id}" across ${previous} and ${kind}`);
    else globalIds.set(id, kind);
  };
  const checkReviewReferences = (item: ReviewableContent, id: string): void => {
    for (const sourceId of item.review?.sourceReferences ?? []) {
      if (!sourceIds.has(sourceId)) issues.push(`${id}: references unknown source ${sourceId}`);
    }
    if (item.status === 'published' && pack.status !== 'published') {
      issues.push(`${id}: published content is in a non-published pack`);
    }
  };

  if (!pack.id.trim()) issues.push('academy pack: missing stable id');
  if (!pack.version.trim()) issues.push('academy pack: missing version');
  if (!pack.supportedLocales.length) issues.push('academy pack: supportedLocales cannot be empty');
  const seenSupportedLocales = new Set<string>();
  for (const locale of pack.supportedLocales) {
    if (!SUPPORTED_LOCALES.has(locale)) {
      issues.push(`academy pack: unsupported locale "${locale}" in supportedLocales`);
    } else if (seenSupportedLocales.has(locale)) {
      issues.push(`academy pack: duplicate locale "${locale}" in supportedLocales`);
    }
    seenSupportedLocales.add(locale);
  }
  for (const locale of ACADEMY_RELEASE_LOCALES) {
    if (!pack.supportedLocales.includes(locale)) {
      issues.push(`academy pack: supportedLocales missing "${locale}"`);
    }
  }
  validateLifecycle(pack, 'academy pack', issues);
  validateReviewEvidence(
    pack,
    `academy pack "${pack.id}"`,
    issues,
    false,
    ['technical'],
  );

  const sourceReferences = pack.sourceReferences ?? [];
  const sourceIds = new Set(sourceReferences.map((source) => source.id));
  const sourceMap = new Map(sourceReferences.map((source) => [source.id, source]));
  const requiresLegalPrivacyForSources = (referencedIds: Iterable<string>): boolean => {
    for (const sourceId of referencedIds) {
      const provenance = sourceMap.get(sourceId)?.provenanceClass;
      if (provenance && LEGAL_PRIVACY_PROVENANCE_CLASSES.has(provenance)) {
        return true;
      }
    }
    return false;
  };
  const glossaryIds = new Set((pack.glossaryTerms ?? []).map((term) => term.id));
  const animationIds = new Set((pack.educationalAnimations ?? []).map((animation) => animation.id));
  const objectiveMap = new Map<string, LearningObjective>(
    (pack.objectives ?? []).map((objective) => [objective.id, objective]),
  );
  const objectiveIds = new Set(objectiveMap.keys());
  const lessonMap = new Map<string, AcademyLesson>(
    pack.lessons.map((lesson) => [lesson.id, lesson]),
  );
  const lessonIds = new Set(lessonMap.keys());
  const activityIds = new Set(pack.activities.map((activity) => activity.id));

  for (const lessonId of pack.supplementaryLessonIds ?? []) {
    const lesson = lessonMap.get(lessonId);
    if (!lesson) {
      issues.push(`academy pack: supplementary lesson reference ${lessonId} is unresolved`);
    } else if (lesson.curriculumScope !== 'supplementary') {
      issues.push(`${lessonId}: lesson marked as supplementary resource has mismatched curriculumScope`);
    }
  }

  const checkDuplicateWithin = <T extends { id: string }>(
    items: T[],
    kind: string,
    validate: (item: T) => void,
  ): void => {
    const ids = new Set<string>();
    for (const item of items) {
      if (ids.has(item.id)) issues.push(`duplicate ${kind} id: ${item.id}`);
      ids.add(item.id);
      addId(item.id, kind);
      validate(item);
    }
  };

  const reviewPackageIds = new Set<string>();
  const reviewPackageByLessonId = new Map<string, AcademyLessonReviewPackage>();
  for (const reviewPackage of pack.lessonReviewPackages ?? []) {
    if (reviewPackageIds.has(reviewPackage.lessonId)) {
      issues.push(`duplicate review package for lesson ${reviewPackage.lessonId}`);
    }
    reviewPackageIds.add(reviewPackage.lessonId);
    if (!reviewPackageByLessonId.has(reviewPackage.lessonId)) {
      reviewPackageByLessonId.set(reviewPackage.lessonId, reviewPackage);
    }
    const lesson = lessonMap.get(reviewPackage.lessonId);
    if (!lesson) {
      issues.push(`review package references unknown lesson ${reviewPackage.lessonId}`);
    } else if (
      lesson.objectiveIds &&
      !lesson.objectiveIds.includes(reviewPackage.objectiveId)
    ) {
      issues.push(
        `review package ${reviewPackage.lessonId}: objectiveId ${reviewPackage.objectiveId} is not linked to lesson`,
      );
    }
    if (!objectiveIds.has(reviewPackage.objectiveId)) {
      issues.push(`review package references unknown objective ${reviewPackage.objectiveId}`);
    }
    const lessonVersion = lesson?.review?.version;
    const hasLessonVersion = Boolean(lessonVersion?.trim());
    if (lesson && !hasLessonVersion) {
      issues.push(
        `review package ${reviewPackage.lessonId}: lesson review.version is required to match contentVersion`,
      );
    }
    if (reviewPackage.contentVersion === undefined) {
      issues.push(
        hasLessonVersion
          ? `review package ${reviewPackage.lessonId}: contentVersion is required when lesson defines review.version (${lessonVersion})`
          : `review package ${reviewPackage.lessonId}: contentVersion is required`,
      );
    } else if (!reviewPackage.contentVersion.trim()) {
      issues.push(`review package ${reviewPackage.lessonId}: contentVersion cannot be empty when supplied`);
    } else     if (
      hasLessonVersion &&
      !areReviewVersionsMatched(lessonVersion, reviewPackage.contentVersion)
    ) {
      issues.push(
        `review package ${reviewPackage.lessonId}: contentVersion ${reviewPackage.contentVersion} does not match lesson review version ${lessonVersion}`,
      );
    }
    const linkedObjective = objectiveMap.get(reviewPackage.objectiveId);
    const objectiveVersion = linkedObjective?.review?.version;
    const hasObjectiveVersion = Boolean(objectiveVersion?.trim());
    const hasPackageVersion = Boolean(reviewPackage.contentVersion?.trim());
    if (linkedObjective && !hasObjectiveVersion) {
      issues.push(
        `review package ${reviewPackage.lessonId}: objective ${reviewPackage.objectiveId} review.version is required to match contentVersion`,
      );
    }
    if (hasObjectiveVersion && !hasPackageVersion) {
      issues.push(
        `review package ${reviewPackage.lessonId}: contentVersion is required to validate objective ${reviewPackage.objectiveId} review version (${objectiveVersion})`,
      );
    }
    if (
      hasObjectiveVersion &&
      hasPackageVersion &&
      !isObjectiveVersionConsistentWithPackage(objectiveVersion, reviewPackage.contentVersion)
    ) {
      issues.push(
        `review package ${reviewPackage.lessonId}: contentVersion ${reviewPackage.contentVersion} is older than objective ${reviewPackage.objectiveId} review version ${objectiveVersion}`,
      );
    }
    if (
      (lesson?.contentCategory === 'clinical' && reviewPackage.clinicalSensitivity !== 'clinical_sensitive') ||
      (lesson?.contentCategory === 'educational' && reviewPackage.clinicalSensitivity === 'clinical_sensitive')
    ) {
      issues.push(
        `review package ${reviewPackage.lessonId}: clinicalSensitivity ${reviewPackage.clinicalSensitivity} mismatches lesson contentCategory ${lesson.contentCategory}`,
      );
    }
    if (reviewPackage.readinessCategory !== undefined) {
      if (!VALID_READINESS_CATEGORIES.has(reviewPackage.readinessCategory)) {
        issues.push(`review package ${reviewPackage.lessonId}: invalid readinessCategory`);
      } else if (
        lesson?.readinessCategory !== undefined &&
        lesson.readinessCategory !== reviewPackage.readinessCategory
      ) {
        issues.push(
          `review package ${reviewPackage.lessonId}: readinessCategory ${reviewPackage.readinessCategory} does not match lesson readinessCategory ${lesson.readinessCategory}`,
        );
      }
    }
    if (reviewPackage.sourceIds !== undefined) {
      const seenPackageSources = new Set<string>();
      for (const sourceId of reviewPackage.sourceIds) {
        if (!sourceIds.has(sourceId)) {
          issues.push(`review package ${reviewPackage.lessonId}: references unknown source ${sourceId}`);
        }
        if (seenPackageSources.has(sourceId)) {
          issues.push(`review package ${reviewPackage.lessonId}: duplicate sourceId ${sourceId}`);
        }
        seenPackageSources.add(sourceId);
      }
      const lessonClaimSources = (pack.claimSourceMappings ?? [])
        .filter((mapping) => mapping.lessonId === reviewPackage.lessonId)
        .flatMap((mapping) => mapping.sourceIds);
      for (const claimSourceId of lessonClaimSources) {
        if (!seenPackageSources.has(claimSourceId)) {
          issues.push(
            `review package ${reviewPackage.lessonId}: omits claim source ${claimSourceId} from sourceIds`,
          );
        }
      }
    }
    for (const locale of ACADEMY_RELEASE_LOCALES) {
      if (!reviewPackage.completeLocales.includes(locale)) {
        issues.push(`review package ${reviewPackage.lessonId}: missing complete locale ${locale}`);
      }
    }
    if (!reviewPackage.missingApprovalEvidence.length) {
      issues.push(`review package ${reviewPackage.lessonId}: missingApprovalEvidence cannot be empty`);
    }
    if (!reviewPackage.reviewDomains.length) {
      issues.push(`review package ${reviewPackage.lessonId}: reviewDomains cannot be empty`);
    }
    const seenReviewDomains = new Set<AcademyReviewDomain>();
    for (const domain of reviewPackage.reviewDomains) {
      if (!VALID_REVIEW_DOMAINS.has(domain.domain)) {
        issues.push(`review package ${reviewPackage.lessonId}: invalid review domain ${String(domain.domain)}`);
      }
      if (seenReviewDomains.has(domain.domain)) {
        issues.push(`review package ${reviewPackage.lessonId}: duplicate review domain ${domain.domain}`);
      }
      seenReviewDomains.add(domain.domain);
      if (domain.status !== 'pending') {
        issues.push(`review package ${reviewPackage.lessonId}: review domain ${domain.domain} must remain pending`);
      }
      if (!domain.requiredEvidence.length) {
        issues.push(`review package ${reviewPackage.lessonId}: ${domain.domain} missing required evidence description`);
      }
    }
    if (reviewPackage.clinicalSensitivity === 'clinical_sensitive' && !seenReviewDomains.has('clinical')) {
      issues.push(`review package ${reviewPackage.lessonId}: clinical_sensitive package requires clinical review domain`);
    }
    if (reviewPackage.clinicalSensitivity === 'non_clinical' && seenReviewDomains.has('clinical')) {
      issues.push(`review package ${reviewPackage.lessonId}: non_clinical package cannot require clinical review domain`);
    }
    const packageLegalPrivacyRequired = requiresLegalPrivacyForSources([
      ...(reviewPackage.sourceIds ?? []),
      ...(lesson?.review?.sourceReferences ?? []),
    ]);
    if (packageLegalPrivacyRequired && !seenReviewDomains.has('legal_privacy')) {
      issues.push(
        `review package ${reviewPackage.lessonId}: statutory legal source requires dedicated legal_privacy review domain`,
      );
    }
    if (
      (lesson?.status === 'approved' || lesson?.status === 'published') &&
      reviewPackage.reviewDomains.some((domain) => domain.status === 'pending')
    ) {
      issues.push(
        `review package ${reviewPackage.lessonId}: pending review domains block approved or published lesson status`,
      );
    }
  }

  const claimIds = new Set<string>();
  for (const mapping of pack.claimSourceMappings ?? []) {
    if (!mapping.claimId.trim()) {
      issues.push(`claim mapping for ${mapping.lessonId}: missing stable claimId`);
    } else if (claimIds.has(mapping.claimId)) {
      issues.push(`duplicate claimId "${mapping.claimId}"`);
    }
    claimIds.add(mapping.claimId);
    const lesson = lessonMap.get(mapping.lessonId);
    if (!lesson) {
      issues.push(`claim mapping references unknown lesson ${mapping.lessonId}`);
    } else if (lesson.objectiveIds && !lesson.objectiveIds.includes(mapping.objectiveId)) {
      issues.push(
        `claim mapping ${mapping.claimId}: objectiveId ${mapping.objectiveId} is not linked to lesson ${mapping.lessonId}`,
      );
    }
    const objective = objectiveMap.get(mapping.objectiveId);
    if (!objective) {
      issues.push(`claim mapping references unknown objective ${mapping.objectiveId}`);
    } else if (objective.lessonId !== mapping.lessonId) {
      issues.push(
        `claim mapping ${mapping.claimId}: objective ${mapping.objectiveId} belongs to ${objective.lessonId}`,
      );
    }
    if (!mapping.claim.trim()) {
      issues.push(`claim mapping for ${mapping.lessonId}: missing claim`);
    }
    if (!mapping.locator.trim()) {
      issues.push(`claim mapping for ${mapping.lessonId}: missing locator`);
    }
    if (!['verified', 'secondary_record', 'awaiting_verification'].includes(mapping.status)) {
      issues.push(`claim mapping for ${mapping.lessonId}: invalid status`);
    }
    if (mapping.sourceIds.length === 0) {
      issues.push(`claim mapping ${mapping.claimId}: sourceIds cannot be empty`);
    }
    const seenClaimSourceIds = new Set<string>();
    for (const sourceId of mapping.sourceIds) {
      if (!sourceIds.has(sourceId)) {
        issues.push(`claim mapping for ${mapping.lessonId}: references unknown source ${sourceId}`);
      }
      if (seenClaimSourceIds.has(sourceId)) {
        issues.push(`claim mapping ${mapping.claimId}: duplicate sourceId ${sourceId}`);
      }
      seenClaimSourceIds.add(sourceId);
    }
    if (mapping.clinicalSensitivity !== undefined) {
      if (!['non_clinical', 'clinical_sensitive'].includes(mapping.clinicalSensitivity)) {
        issues.push(`claim mapping ${mapping.claimId}: invalid clinicalSensitivity`);
      } else {
        const pkg = reviewPackageByLessonId.get(mapping.lessonId);
        if (pkg && pkg.clinicalSensitivity !== mapping.clinicalSensitivity) {
          issues.push(
            `claim mapping ${mapping.claimId}: clinicalSensitivity ${mapping.clinicalSensitivity} does not match review package ${pkg.clinicalSensitivity}`,
          );
        }
      }
    }
    if (mapping.readinessCategory !== undefined) {
      if (!VALID_READINESS_CATEGORIES.has(mapping.readinessCategory)) {
        issues.push(`claim mapping ${mapping.claimId}: invalid readinessCategory`);
      } else {
        if (
          lesson?.readinessCategory !== undefined &&
          lesson.readinessCategory !== mapping.readinessCategory
        ) {
          issues.push(
            `claim mapping ${mapping.claimId}: readinessCategory ${mapping.readinessCategory} does not match lesson readinessCategory ${lesson.readinessCategory}`,
          );
        }
        const pkg = reviewPackageByLessonId.get(mapping.lessonId);
        if (
          pkg?.readinessCategory !== undefined &&
          pkg.readinessCategory !== mapping.readinessCategory
        ) {
          issues.push(
            `claim mapping ${mapping.claimId}: readinessCategory ${mapping.readinessCategory} does not match review package readinessCategory ${pkg.readinessCategory}`,
          );
        }
      }
    }
    if (mapping.unresolvedReason !== undefined && !mapping.unresolvedReason.trim()) {
      issues.push(`claim mapping ${mapping.claimId}: unresolvedReason cannot be empty when supplied`);
    }
    if (mapping.sourceLocators !== undefined) {
      if (mapping.sourceLocators.length === 0) {
        issues.push(`claim mapping ${mapping.claimId}: sourceLocators cannot be empty when supplied`);
      }
      const seenLocatorSources = new Set<string>();
      for (const entry of mapping.sourceLocators) {
        if (!sourceIds.has(entry.sourceId)) {
          issues.push(`claim mapping ${mapping.claimId}: sourceLocator references unknown source ${entry.sourceId}`);
        }
        if (seenLocatorSources.has(entry.sourceId)) {
          issues.push(`claim mapping ${mapping.claimId}: duplicate sourceLocator for ${entry.sourceId}`);
        }
        seenLocatorSources.add(entry.sourceId);
        if (!entry.exactLocator.trim()) {
          issues.push(`claim mapping ${mapping.claimId}: sourceLocator ${entry.sourceId} missing exactLocator`);
        }
        if (!['verified', 'secondary_record', 'awaiting_verification'].includes(entry.supportStatus)) {
          issues.push(`claim mapping ${mapping.claimId}: sourceLocator ${entry.sourceId} invalid supportStatus`);
        }
        if (entry.supportNote !== undefined && !entry.supportNote.trim()) {
          issues.push(`claim mapping ${mapping.claimId}: sourceLocator ${entry.sourceId} supportNote cannot be empty when supplied`);
        }
      }
      if (
        seenLocatorSources.size !== seenClaimSourceIds.size ||
        [...seenClaimSourceIds].some((id) => !seenLocatorSources.has(id))
      ) {
        issues.push(`claim mapping ${mapping.claimId}: sourceLocators must match sourceIds 1:1`);
      }
      if (
        mapping.status === 'verified' &&
        !mapping.sourceLocators.some((entry) => entry.supportStatus === 'verified')
      ) {
        issues.push(
          `claim mapping ${mapping.claimId}: cannot mark status "verified" without any verified sourceLocator`,
        );
      }
    }
    const referencedSources = mapping.sourceIds
      .map((id) => sourceMap.get(id))
      .filter((source): source is SourceReference => source !== undefined);
    if (
      mapping.status === 'verified' &&
      referencedSources.length > 0 &&
      referencedSources.every((source) => source.verificationStatus !== undefined) &&
      !referencedSources.some((source) => source.verificationStatus === 'verified_primary_artifact')
    ) {
      issues.push(
        `claim mapping ${mapping.claimId}: cannot mark status "verified" when all referenced sources lack verified_primary_artifact`,
      );
    }
  }

  checkDuplicateWithin(pack.modules, 'module', (module) => {
    validateLifecycle(module, module.id, issues);
    validateLocalizedText(module.title, ACADEMY_RELEASE_LOCALES, 'title', module.id, issues);
    validateLocalizedText(module.description, ACADEMY_RELEASE_LOCALES, 'description', module.id, issues);
    validateReviewEvidence(module, module.id, issues, true);
    validateClinicalSources(module, module.id, issues);
    checkReviewReferences(module, module.id);
    const plannedIds = new Set(module.plannedLessonIds ?? []);
    for (const plannedId of plannedIds) {
      if (module.status !== 'draft') {
        issues.push(`${module.id}: planned lesson placeholders are allowed only in draft modules`);
      }
      if (!module.lessonIds.includes(plannedId)) {
        issues.push(`${module.id}: planned lesson "${plannedId}" is not listed in lessonIds`);
      }
      if (lessonIds.has(plannedId)) {
        issues.push(`${module.id}: planned lesson "${plannedId}" already has a lesson record`);
      }
    }
    const seenModuleLessonIds = new Set<string>();
    for (const lessonId of module.lessonIds) {
      if (seenModuleLessonIds.has(lessonId)) {
        issues.push(`${module.id}: duplicate lessonId ${lessonId}`);
      }
      seenModuleLessonIds.add(lessonId);
      const lesson = pack.lessons.find((item) => item.id === lessonId);
      if (!lesson) {
        if (module.status !== 'draft' || !plannedIds.has(lessonId)) {
          issues.push(`${module.id}: references unresolved lesson ${lessonId}`);
        }
      } else if (lesson.moduleId !== module.id) {
        issues.push(`${module.id}: lesson ${lessonId} belongs to module ${lesson.moduleId}`);
      } else if (lesson.curriculumScope === 'supplementary') {
        issues.push(`${module.id}: supplementary lesson ${lessonId} cannot be listed as core curriculum`);
      } else if (module.status === 'published' && lesson.status !== 'published') {
        issues.push(`${module.id}: published module references non-published lesson ${lessonId}`);
      }
    }
    const seenModuleObjectiveIds = new Set<string>();
    for (const objectiveId of module.objectiveIds ?? []) {
      if (seenModuleObjectiveIds.has(objectiveId)) {
        issues.push(`${module.id}: duplicate objectiveId ${objectiveId}`);
      }
      seenModuleObjectiveIds.add(objectiveId);
      const objective = pack.objectives?.find((item) => item.id === objectiveId);
      if (!objectiveIds.has(objectiveId)) {
        issues.push(`${module.id}: references unknown objective ${objectiveId}`);
      } else if (module.status === 'published' && objective?.status !== 'published') {
        issues.push(`${module.id}: published module references non-published objective ${objectiveId}`);
      }
    }
  });

  checkDuplicateWithin(pack.lessons, 'lesson', (lesson) => {
    validateLifecycle(lesson, lesson.id, issues);
    if (
      lesson.readinessCategory !== undefined &&
      !VALID_READINESS_CATEGORIES.has(lesson.readinessCategory)
    ) {
      issues.push(`${lesson.id}: invalid readinessCategory`);
    }
    validateLocalizedText(lesson.title, ACADEMY_RELEASE_LOCALES, 'title', lesson.id, issues);
    const lessonReviewPackage = reviewPackageByLessonId.get(lesson.id);
    const lessonLegalPrivacy =
      requiresLegalPrivacyForSources([
        ...(lesson.review?.sourceReferences ?? []),
        ...(lessonReviewPackage?.sourceIds ?? []),
      ]) ||
      lessonReviewPackage?.reviewDomains.some((domain) => domain.domain === 'legal_privacy') === true;
    validateReviewEvidence(lesson, lesson.id, issues, true, undefined, {
      legalPrivacy: lessonLegalPrivacy,
    });
    validateClinicalSources(lesson, lesson.id, issues);
    checkReviewReferences(lesson, lesson.id);
    const owner = pack.modules.find((module) => module.id === lesson.moduleId);
    if (!owner) {
      issues.push(`${lesson.id}: references unknown module ${lesson.moduleId}`);
    } else {
      if (lesson.curriculumScope !== 'supplementary' && !owner.lessonIds.includes(lesson.id)) {
        issues.push(`${lesson.id}: is not listed by module ${owner.id}`);
      }
      if (lesson.status === 'published' &&
          lesson.curriculumScope !== 'supplementary' &&
          owner.status !== 'published') {
        issues.push(`${lesson.id}: published lesson belongs to non-published module ${owner.id}`);
      }
    }
    const seenLessonActivityIds = new Set<string>();
    for (const activityId of lesson.activityIds) {
      if (seenLessonActivityIds.has(activityId)) {
        issues.push(`${lesson.id}: duplicate activityId ${activityId}`);
      }
      seenLessonActivityIds.add(activityId);
      if (ORPHANED_IMAGE_HOTSPOT_IDS.has(activityId)) {
        issues.push(`${lesson.id}: cannot attach orphaned P25 hotspot activity ${activityId}`);
      }
      const activity = pack.activities.find((item) => item.id === activityId);
      if (!activity) issues.push(`${lesson.id}: references unknown activity ${activityId}`);
      else if (lesson.status === 'published' && activity.status !== 'published') {
        issues.push(`${lesson.id}: published lesson references non-published activity ${activityId}`);
      }
    }
    if (lesson.learningSequence !== undefined) {
      if (!Array.isArray(lesson.learningSequence)) {
        issues.push(`${lesson.id}: learningSequence must be an array`);
      } else {
      const expectedEntries = new Set([
        ...lesson.sections.map(({ id }) => `section:${id}`),
        ...lesson.activityIds.map((id) => `activity:${id}`),
      ]);
      const seenEntries = new Set<string>();
      for (const entry of lesson.learningSequence) {
        if (!entry || (entry.type !== 'section' && entry.type !== 'activity') ||
            typeof entry.id !== 'string' || !entry.id.trim()) {
          issues.push(`${lesson.id}: learningSequence entries require a valid type and id`);
          continue;
        }
        const key = `${entry.type}:${entry.id}`;
        if (!expectedEntries.has(key)) {
          issues.push(`${lesson.id}: learningSequence references unknown ${entry.type} ${entry.id}`);
        }
        if (seenEntries.has(key)) {
          issues.push(`${lesson.id}: learningSequence contains duplicate ${entry.type} ${entry.id}`);
        }
        seenEntries.add(key);
      }
      for (const key of expectedEntries) {
        if (!seenEntries.has(key)) {
          issues.push(`${lesson.id}: learningSequence omits ${key.replace(':', ' ')}`);
        }
      }
      }
    }
    const seenLessonObjectiveIds = new Set<string>();
    for (const objectiveId of lesson.objectiveIds ?? []) {
      if (seenLessonObjectiveIds.has(objectiveId)) {
        issues.push(`${lesson.id}: duplicate objectiveId ${objectiveId}`);
      }
      seenLessonObjectiveIds.add(objectiveId);
      const objective = pack.objectives?.find((item) => item.id === objectiveId);
      if (!objectiveIds.has(objectiveId)) {
        issues.push(`${lesson.id}: references unknown objective ${objectiveId}`);
      } else if (lesson.status === 'published' && objective?.status !== 'published') {
        issues.push(`${lesson.id}: published lesson references non-published objective ${objectiveId}`);
      }
    }
    for (const glossaryId of lesson.glossaryTermIds ?? []) {
      if (!glossaryIds.has(glossaryId)) {
        issues.push(`${lesson.id}: references unknown glossary term ${glossaryId}`);
      } else if (lesson.status === 'published' &&
          pack.glossaryTerms?.find((term) => term.id === glossaryId)?.status !== 'published') {
        issues.push(`${lesson.id}: published lesson references non-published glossary term ${glossaryId}`);
      }
    }
    for (const section of lesson.sections) {
      addId(section.id, 'section');
      validateSection(section, lesson.id, issues, objectiveIds, glossaryIds, sourceIds, animationIds);
      const sectionLegalPrivacy = requiresLegalPrivacyForSources([
        ...(section.review?.sourceReferences ?? []),
        ...(section.type === 'reference_card' ? section.sourceReferenceIds : []),
      ]);
      validateReviewEvidence(section, section.id, issues, true, undefined, {
        legalPrivacy: sectionLegalPrivacy,
      });
      validateClinicalSources(section, section.id, issues);
      if (section.status === 'published' && lesson.status !== 'published') {
        issues.push(`${lesson.id}: published section ${section.id} requires a published parent lesson`);
      }
      checkReviewReferences(section, section.id);
      if (lesson.status === 'published' && section.status !== 'published') {
        issues.push(`${lesson.id}: published lesson references non-published section ${section.id}`);
      }
      if (section.type === 'learning_objective') {
        const objective = pack.objectives?.find((item) => item.id === section.objectiveId);
        if (objective?.lessonId && objective.lessonId !== lesson.id) {
          issues.push(`${section.id}: objective ${section.objectiveId} belongs to lesson ${objective.lessonId}`);
        }
        if (lesson.status === 'published' && objective?.status !== 'published') {
          issues.push(`${lesson.id}: published section references non-published objective ${section.objectiveId}`);
        }
      }
      if (section.type === 'glossary_term' && lesson.status === 'published' &&
          pack.glossaryTerms?.find((term) => term.id === section.glossaryTermId)?.status !== 'published') {
        issues.push(`${lesson.id}: published section references non-published glossary term ${section.glossaryTermId}`);
      }
      if (section.type === 'educational_animation' && lesson.status === 'published' &&
          pack.educationalAnimations?.find((animation) => animation.id === section.animationId)?.status !== 'published') {
        issues.push(`${lesson.id}: published section references non-published educational animation ${section.animationId}`);
      }
      if (section.type === 'educational_animation' && lesson.status === 'published') {
        const animation = pack.educationalAnimations?.find((item) => item.id === section.animationId);
        const parentModule = pack.modules.find((item) => item.id === lesson.moduleId);
        const isPublishedLesson = parentModule?.status === 'published' &&
          (lesson.curriculumScope === 'supplementary'
            ? pack.supplementaryLessonIds?.includes(lesson.id) === true
            : parentModule.lessonIds.includes(lesson.id));
        if (!isPublishedLesson) {
          issues.push(`${lesson.id}: published animation lesson requires a published parent module`);
        }
        if (animation && lesson.review?.version !== animation.definitionVersion) {
          issues.push(`${lesson.id}: published lesson and educational animation versions must match`);
        }
        if (animation && lesson.review?.version !== animation.review?.version) {
          issues.push(`${lesson.id}: published lesson and educational animation review versions must match`);
        }
        if (parentModule && parentModule.review?.version !== lesson.review?.version) {
          issues.push(`${lesson.id}: published parent module and lesson versions must match`);
        }
        if (section.review?.version !== lesson.review?.version) {
          issues.push(`${section.id}: published animation section and lesson versions must match`);
        }
      }
    }
  });

  checkDuplicateWithin(pack.educationalAnimations ?? [], 'educational animation', (animation) => {
    validateLifecycle(animation, animation.id, issues);
    validateLocalizedText(animation.title, ACADEMY_RELEASE_LOCALES, 'title', animation.id, issues);
    validateLocalizedText(animation.description, ACADEMY_RELEASE_LOCALES, 'description', animation.id, issues);
    if (!animation.definitionVersion.trim()) {
      issues.push(`${animation.id}: definitionVersion cannot be empty`);
    }
    if (animation.scenes.length < 2) {
      issues.push(`${animation.id}: educational animation requires at least two ordered scenes`);
    }
    if (animation.definitionVersion !== animation.review?.version) {
      issues.push(`${animation.id}: definitionVersion must match review.version`);
    }
    if (animation.sourceReferenceIds.length === 0) {
      issues.push(`${animation.id}: educational animation requires at least one source reference`);
    }
    for (const sourceId of animation.sourceReferenceIds) {
      if (!sourceIds.has(sourceId)) {
        issues.push(`${animation.id}: references unknown source ${sourceId}`);
      }
      if (!animation.review?.sourceReferences?.includes(sourceId)) {
        issues.push(`${animation.id}: source ${sourceId} must be listed in review.sourceReferences`);
      }
    }
    const expectedCategory = animation.clinicalSensitivity === 'clinical_sensitive'
      ? 'clinical'
      : 'educational';
    if (animation.contentCategory !== expectedCategory) {
      issues.push(`${animation.id}: clinicalSensitivity requires contentCategory "${expectedCategory}"`);
    }
    if (!['non_clinical', 'clinical_sensitive'].includes(animation.clinicalSensitivity)) {
      issues.push(`${animation.id}: invalid clinicalSensitivity`);
    }
    validateReviewEvidence(animation, animation.id, issues, true);
    validateClinicalSources(animation, animation.id, issues);
    checkReviewReferences(animation, animation.id);

    if (animation.clinicalSensitivity === 'clinical_sensitive' &&
        (animation.status === 'approved' || animation.status === 'published')) {
      for (const sourceId of animation.sourceReferenceIds) {
        const source = pack.sourceReferences?.find((item) => item.id === sourceId);
        if (source?.verificationStatus !== 'verified_primary_artifact') {
          issues.push(`${animation.id}: clinical source ${sourceId} must be a verified primary artifact`);
        }
      }
    }

    const sceneIds = new Set<string>();
    for (const scene of animation.scenes) {
      addId(scene.id, 'educational animation scene');
      if (sceneIds.has(scene.id)) {
        issues.push(`${animation.id}: duplicate scene id ${scene.id}`);
      }
      sceneIds.add(scene.id);
      if (!/^bundled:\/\/academy\/education\/animations\/[a-z0-9-]+\/[a-z0-9-]+@v[1-9]\d*$/.test(scene.assetReference)) {
        issues.push(`${scene.id}: assetReference must use the bundled Academy animation URI convention`);
      }
      if (animation.status === 'published' &&
          !resolveAcademyEducationalAnimationAsset(scene.assetReference)) {
        issues.push(`${scene.id}: published scene asset is not registered in the bundled Academy asset registry`);
      }
      if (animation.clinicalSensitivity === 'clinical_sensitive') {
        if (!['pending', 'approved', 'rejected'].includes(scene.clinicalReviewStatus ?? '')) {
          issues.push(`${scene.id}: clinical scene requires an explicit clinicalReviewStatus`);
        }
        if ((animation.status === 'approved' || animation.status === 'published') &&
            scene.clinicalReviewStatus !== 'approved') {
          issues.push(`${scene.id}: approved clinical animation requires approved scene-level clinical review`);
        }
        if (scene.clinicalReviewStatus === 'approved' &&
            !scene.clinicalReviewEvidenceId?.trim()) {
          issues.push(`${scene.id}: approved clinical scene requires a clinicalReviewEvidenceId`);
        }
        if ((animation.status === 'approved' || animation.status === 'published') &&
            scene.clinicalReviewEvidenceId !== animation.review?.approvalRecordId) {
          issues.push(`${scene.id}: clinical review evidence must match the animation approval record`);
        }
      } else if (scene.clinicalReviewStatus && scene.clinicalReviewStatus !== 'not_required') {
        issues.push(`${scene.id}: non-clinical scene clinicalReviewStatus must be "not_required"`);
      }
      validateLocalizedText(scene.label, ACADEMY_RELEASE_LOCALES, 'label', scene.id, issues);
      validateLocalizedText(scene.explanation, ACADEMY_RELEASE_LOCALES, 'explanation', scene.id, issues);
      validateLocalizedText(scene.altText, ACADEMY_RELEASE_LOCALES, 'altText', scene.id, issues);
      for (const sourceId of scene.sourceReferenceIds ?? []) {
        if (!sourceIds.has(sourceId)) {
          issues.push(`${scene.id}: references unknown source ${sourceId}`);
        }
        if (!animation.sourceReferenceIds.includes(sourceId)) {
          issues.push(`${scene.id}: source ${sourceId} is not listed by animation ${animation.id}`);
        }
      }
      if (scene.navigation) {
        for (const [direction, enabled] of Object.entries(scene.navigation)) {
          if (typeof enabled !== 'boolean') {
            issues.push(`${scene.id}: navigation.${direction} must be a boolean`);
          }
        }
      }
      if (scene.interaction) {
        if (scene.interaction.kind !== 'pause_and_reflect') {
          issues.push(`${scene.id}: unsupported interaction kind`);
        }
        validateLocalizedText(scene.interaction.prompt, ACADEMY_RELEASE_LOCALES, 'interaction.prompt', scene.id, issues);
      }
    }
  });
  checkDuplicateWithin(pack.activities, 'activity', (activity) => {
    const activityLegalPrivacy = requiresLegalPrivacyForSources([
      ...(activity.review?.sourceReferences ?? []),
      ...(activity.feedbackSpec?.sourceReferenceIds ?? []),
      ...(activity.type === 'scenario_branch'
        ? activity.nodes?.flatMap((node) =>
          node.choices.flatMap((choice) => choice.feedback.sourceReferenceIds ?? [])) ?? []
        : []),
    ]);
    validateActivity(activity, issues, { legalPrivacy: activityLegalPrivacy });
    if (activity.objectiveIds !== undefined) {
      if (!Array.isArray(activity.objectiveIds) ||
          activity.objectiveIds.some((objectiveId) => typeof objectiveId !== 'string' || !objectiveId.trim())) {
        issues.push(`${activity.id}: objectiveIds must contain stable non-empty strings`);
      } else {
        for (const objectiveId of activity.objectiveIds) {
          if (!objectiveIds.has(objectiveId)) {
            issues.push(`${activity.id}: references unknown objective ${objectiveId}`);
          } else if (activity.status === 'published' &&
              pack.objectives?.find((objective) => objective.id === objectiveId)?.status !== 'published') {
            issues.push(`${activity.id}: published activity references non-published objective ${objectiveId}`);
          }
        }
      }
    }
    validateClinicalSources(activity, activity.id, issues);
    checkReviewReferences(activity, activity.id);
    if (activity.type === 'scenario_branch') {
      for (const branch of activity.branches) addId(branch.id, 'scenario branch');
      for (const node of activity.nodes ?? []) {
        addId(node.id, 'scenario node');
        for (const choice of node.choices) addId(choice.id, 'scenario choice');
      }
    }
  });

  checkDuplicateWithin(pack.objectives ?? [], 'objective', (objective) => {
    validateLifecycle(objective, objective.id, issues);
    validateLocalizedText(objective.statement, ACADEMY_RELEASE_LOCALES, 'statement', objective.id, issues);
    if (objective.tags !== undefined &&
        (!Array.isArray(objective.tags) ||
          objective.tags.some((tag) => typeof tag !== 'string' || !tag.trim()))) {
      issues.push(`${objective.id}: objective tags must be non-empty strings`);
    }
    if (objective.institutionSpecific !== undefined &&
        typeof objective.institutionSpecific !== 'boolean') {
      issues.push(`${objective.id}: institutionSpecific must be a boolean`);
    }
    const objectiveLegalPrivacy =
      requiresLegalPrivacyForSources(objective.review?.sourceReferences ?? []) ||
      (objective.lessonId
        ? reviewPackageByLessonId
            .get(objective.lessonId)
            ?.reviewDomains.some((domain) => domain.domain === 'legal_privacy') === true
        : false);
    validateReviewEvidence(objective, objective.id, issues, true, undefined, {
      legalPrivacy: objectiveLegalPrivacy,
    });
    validateClinicalSources(objective, objective.id, issues);
    checkReviewReferences(objective, objective.id);
    const objectiveOwner = pack.modules.find((module) => module.id === objective.moduleId);
    if (!objectiveOwner) {
      issues.push(`${objective.id}: references unknown module ${objective.moduleId}`);
    } else if (objective.status === 'published' && objectiveOwner.status !== 'published') {
      issues.push(`${objective.id}: published objective requires a published parent module ${objectiveOwner.id}`);
    }
    if (objective.lessonId) {
      const lesson = pack.lessons.find((item) => item.id === objective.lessonId);
      if (!lesson) issues.push(`${objective.id}: references unknown lesson ${objective.lessonId}`);
      else {
        if (lesson.moduleId !== objective.moduleId) {
          issues.push(`${objective.id}: lesson ${lesson.id} does not belong to module ${objective.moduleId}`);
        }
        if (objective.status === 'published' && lesson.status !== 'published') {
          issues.push(`${objective.id}: published objective requires a published parent lesson ${lesson.id}`);
        }
      }
    }
    for (const prerequisiteId of objective.prerequisiteObjectiveIds ?? []) {
      if (!objectiveIds.has(prerequisiteId)) {
        issues.push(`${objective.id}: references unknown prerequisite objective ${prerequisiteId}`);
      } else if (objective.status === 'published' &&
          pack.objectives?.find((item) => item.id === prerequisiteId)?.status !== 'published') {
        issues.push(`${objective.id}: published objective references non-published prerequisite ${prerequisiteId}`);
      }
    }
    for (const activityId of objective.assessmentActivityIds) {
      if (ORPHANED_IMAGE_HOTSPOT_IDS.has(activityId)) {
        issues.push(`${objective.id}: cannot reference orphaned P25 hotspot activity ${activityId}`);
      }
      if (!activityIds.has(activityId)) {
        issues.push(`${objective.id}: references unknown assessment activity ${activityId}`);
      } else if (objective.status === 'published' &&
          pack.activities.find((activity) => activity.id === activityId)?.status !== 'published') {
        issues.push(`${objective.id}: published objective references non-published assessment ${activityId}`);
      }
      if (objective.lessonId &&
          !pack.lessons.find((lesson) => lesson.id === objective.lessonId)?.activityIds.includes(activityId)) {
        issues.push(`${objective.id}: assessment ${activityId} is not referenced by lesson ${objective.lessonId}`);
      }
    }
  });
  validateObjectivePrerequisiteGraph(pack.objectives, issues);

  const seenDois = new Set<string>();
  checkDuplicateWithin(pack.sourceReferences ?? [], 'source reference', (source) => {
    if (!source.title.trim()) issues.push(`${source.id}: source reference title cannot be empty`);
    if (source.provenanceClass !== undefined && ![
      'tunisian_law',
      'tunisian_official_guidance',
      'international_standard',
      'international_official_guidance',
      'peer_reviewed_research',
      'professional_recommendation',
      'institutional_procedure',
      'educational_reference',
      'unverified',
    ].includes(source.provenanceClass)) {
      issues.push(`${source.id}: invalid source provenanceClass`);
    }
    if (source.jurisdiction !== undefined && !source.jurisdiction.trim()) {
      issues.push(`${source.id}: source jurisdiction cannot be empty when supplied`);
    }
    if (source.publicationDate && !isValidDate(source.publicationDate)) {
      issues.push(`${source.id}: source publicationDate is invalid`);
    }
    if (source.publicationDateStatus !== undefined) {
      if (!PUBLICATION_DATE_STATUSES.has(source.publicationDateStatus)) {
        issues.push(`${source.id}: invalid source publicationDateStatus`);
      } else if (source.publicationDateStatus === 'verified' && !source.publicationDate) {
        issues.push(`${source.id}: publicationDateStatus "verified" requires publicationDate`);
      } else if (
        source.publicationDateStatus === 'undated_primary_artifact' &&
        source.publicationDate
      ) {
        issues.push(`${source.id}: undated_primary_artifact cannot set publicationDate`);
      }
    }
    if (source.url !== undefined && !isValidHttpsUrl(source.url)) {
      issues.push(`${source.id}: source url must be a valid HTTPS URL`);
    }
    if (source.doi !== undefined) {
      const trimmedDoi = source.doi.trim();
      if (!trimmedDoi) {
        issues.push(`${source.id}: source doi cannot be empty when supplied`);
      } else if (!DOI_PATTERN.test(trimmedDoi)) {
        issues.push(`${source.id}: source doi format is invalid`);
      } else {
        const normalizedDoi = trimmedDoi.toLowerCase();
        if (seenDois.has(normalizedDoi)) {
          issues.push(`duplicate source doi "${trimmedDoi}"`);
        }
        seenDois.add(normalizedDoi);
      }
      if (
        source.bibliographicDiscrepancy?.field === 'doi' &&
        source.bibliographicDiscrepancy.status === 'unresolved_conflict'
      ) {
        issues.push(
          `${source.id}: source doi must remain omitted while bibliographicDiscrepancy marks doi as unresolved_conflict`,
        );
      }
    }
    if (source.pmid !== undefined && !/^\d+$/.test(source.pmid.trim())) {
      issues.push(`${source.id}: source pmid must be numeric when supplied`);
    }
    for (const [field, value] of Object.entries({
      authorityOrAuthor: source.authorityOrAuthor,
      publisherOrJournal: source.publisherOrJournal,
      editionOrVersion: source.editionOrVersion,
      language: source.language,
      sectionOrPage: source.sectionOrPage,
      relevantContext: source.relevantContext,
      limitations: source.limitations,
      localArtifact: source.localArtifact,
      artifactFilename: source.artifactFilename,
      retrievedAt: source.retrievedAt,
      verificationStatus: source.verificationStatus,
    })) {
      if (value !== undefined && !value.trim()) {
        issues.push(`${source.id}: source ${field} cannot be empty when supplied`);
      }
    }
    if (source.artifactSha256 !== undefined &&
        !UPPERCASE_SHA256_PATTERN.test(source.artifactSha256)) {
      issues.push(`${source.id}: source artifactSha256 must be a 64-character uppercase SHA-256`);
    }
    if (source.retrievedAt && !isValidDate(source.retrievedAt)) {
      issues.push(`${source.id}: source retrievedAt is invalid`);
    }
    if (source.retrievalStatus !== undefined) {
      if (!RETRIEVAL_STATUSES.has(source.retrievalStatus)) {
        issues.push(`${source.id}: invalid source retrievalStatus`);
      } else if (source.retrievalStatus === 'archived_local_artifact' && !source.localArtifact) {
        issues.push(`${source.id}: archived_local_artifact requires localArtifact`);
      }
    }
    if (
      source.registryUsageStatus !== undefined &&
      !REGISTRY_USAGE_STATUSES.has(source.registryUsageStatus)
    ) {
      issues.push(`${source.id}: invalid source registryUsageStatus`);
    }
    if (source.bibliographicDiscrepancy !== undefined) {
      const discrepancy = source.bibliographicDiscrepancy;
      if (!DISCREPANCY_FIELDS.has(discrepancy.field)) {
        issues.push(`${source.id}: invalid bibliographicDiscrepancy field`);
      }
      if (!DISCREPANCY_STATUSES.has(discrepancy.status)) {
        issues.push(`${source.id}: invalid bibliographicDiscrepancy status`);
      }
      if (!discrepancy.summary.trim()) {
        issues.push(`${source.id}: bibliographicDiscrepancy summary cannot be empty`);
      }
      if (!discrepancy.requiredEvidence.trim()) {
        issues.push(`${source.id}: bibliographicDiscrepancy requiredEvidence cannot be empty`);
      }
      if (discrepancy.recordedValues.some((value) => !value.trim())) {
        issues.push(`${source.id}: bibliographicDiscrepancy recordedValues cannot contain empty values`);
      }
      if (discrepancy.status === 'unresolved_conflict' && discrepancy.recordedValues.length < 2) {
        issues.push(`${source.id}: unresolved_conflict bibliographicDiscrepancy requires at least two recordedValues`);
      }
    }
    if (source.verificationStatus && ![
      'verified_primary_artifact',
      'verified_secondary_record',
      'reported_url',
      'unverified',
    ].includes(source.verificationStatus)) {
      issues.push(`${source.id}: invalid source verificationStatus`);
    }
  });

  const seenCanonicalGlossaryByLocale = new Map<AcademyLocale, Map<string, string>>(
    LOCALES.map((locale) => [locale, new Map<string, string>()]),
  );
  checkDuplicateWithin(pack.glossaryTerms ?? [], 'glossary term', (term) => {
    validateLifecycle(term, term.id, issues);
    validateLocalizedText(term.term, ACADEMY_RELEASE_LOCALES, 'term', term.id, issues);
    validateLocalizedText(term.definition, ACADEMY_RELEASE_LOCALES, 'definition', term.id, issues);
    validateReviewEvidence(term, term.id, issues, true);
    validateClinicalSources(term, term.id, issues);
    checkReviewReferences(term, term.id);
    if (term.status !== 'withdrawn') {
      for (const locale of LOCALES) {
        const rawTerm = term.term[locale]?.trim();
        if (!rawTerm) continue;
        const normalizedTerm = normalizeAcademySearchText(rawTerm);
        const seenForLocale = seenCanonicalGlossaryByLocale.get(locale)!;
        const existingId = seenForLocale.get(normalizedTerm);
        if (existingId && existingId !== term.id) {
          issues.push(
            `duplicate normalized glossary term "${rawTerm}" in "${locale}" (${existingId}, ${term.id})`,
          );
        } else if (normalizedTerm) {
          seenForLocale.set(normalizedTerm, term.id);
        }
      }
    }
    const validateTermStringLists = (
      field: 'aliases' | 'abbreviations',
      mapValue: Partial<Record<AcademyLocale, string[]>> | undefined,
    ) => {
      if (mapValue === undefined) return;
      if (!isUnknownRecord(mapValue)) {
        issues.push(`${term.id}: glossary ${field} must be localized arrays of strings`);
        return;
      }
      for (const locale of LOCALES) {
        const values = mapValue[locale];
        if (values !== undefined &&
            (!Array.isArray(values) ||
              values.some((entry) => typeof entry !== 'string' || !entry.trim()))) {
          issues.push(`${term.id}: glossary ${field} for "${locale}" must be non-empty strings`);
        }
      }
    };
    validateTermStringLists('aliases', term.aliases);
    validateTermStringLists('abbreviations', term.abbreviations);
    if (
      term.terminologyDomain !== undefined &&
      !GLOSSARY_DOMAINS.has(term.terminologyDomain)
    ) {
      issues.push(`${term.id}: invalid glossary terminologyDomain`);
    }
    if (term.clinicalSensitivity !== undefined) {
      if (!['clinical_sensitive', 'non_clinical'].includes(term.clinicalSensitivity)) {
        issues.push(`${term.id}: invalid glossary clinicalSensitivity`);
      } else if (
        (term.clinicalSensitivity === 'clinical_sensitive' && term.contentCategory === 'educational') ||
        (term.clinicalSensitivity === 'non_clinical' && term.contentCategory === 'clinical')
      ) {
        issues.push(
          `${term.id}: glossary clinicalSensitivity ${term.clinicalSensitivity} mismatches contentCategory ${term.contentCategory}`,
        );
      }
    }
    if (term.relatedLessonIds !== undefined) {
      const seenLessons = new Set<string>();
      for (const lessonId of term.relatedLessonIds) {
        if (!lessonIds.has(lessonId)) {
          issues.push(`${term.id}: relatedLessonIds references unknown lesson ${lessonId}`);
        }
        if (seenLessons.has(lessonId)) {
          issues.push(`${term.id}: duplicate relatedLessonId ${lessonId}`);
        }
        seenLessons.add(lessonId);
      }
    }
    if (term.relatedObjectiveIds !== undefined) {
      const seenObjectives = new Set<string>();
      for (const objectiveId of term.relatedObjectiveIds) {
        if (!objectiveIds.has(objectiveId)) {
          issues.push(`${term.id}: relatedObjectiveIds references unknown objective ${objectiveId}`);
        }
        if (seenObjectives.has(objectiveId)) {
          issues.push(`${term.id}: duplicate relatedObjectiveId ${objectiveId}`);
        }
        seenObjectives.add(objectiveId);
      }
    }
    if (term.terminologyReview !== undefined) {
      const review = term.terminologyReview;
      if (!GLOSSARY_EQUIVALENCE_STATUSES.has(review.equivalenceStatus)) {
        issues.push(`${term.id}: invalid glossary terminologyReview equivalenceStatus`);
      }
      if (review.rationale !== undefined && !review.rationale.trim()) {
        issues.push(`${term.id}: glossary terminologyReview rationale cannot be empty when supplied`);
      }
      for (const [listName, entries] of Object.entries({
        unresolvedTerms: review.unresolvedTerms,
        reviewFocus: review.reviewFocus,
      })) {
        if (
          entries !== undefined &&
          entries.some((entry) => typeof entry !== 'string' || !entry.trim())
        ) {
          issues.push(`${term.id}: glossary terminologyReview ${listName} must contain non-empty strings`);
        }
      }
    }
    for (const sourceId of term.sourceReferenceIds ?? []) {
      if (!sourceIds.has(sourceId)) issues.push(`${term.id}: references unknown source ${sourceId}`);
    }
    if (term.visual) {
      const visual = term.visual;
      validateLifecycle(visual, visual.id, issues);
      validateLocalizedText(visual.altText, ACADEMY_RELEASE_LOCALES, 'altText', visual.id, issues);
      if (!visual.assetReference.trim()) {
        issues.push(`${visual.id}: visual requires an assetReference`);
      } else if (
        (visual.status === 'approved' || visual.status === 'published') &&
        !resolveLocalAcademyVisualAsset(visual.assetReference)
      ) {
        issues.push(`${visual.id}: published or approved visual assetReference is not registered in the local visual asset registry`);
      }
      if (visual.title) validateLocalizedText(visual.title, ACADEMY_RELEASE_LOCALES, 'title', visual.id, issues);
      if (visual.caption) validateLocalizedText(visual.caption, ACADEMY_RELEASE_LOCALES, 'caption', visual.id, issues);
      validateReviewEvidence(visual, visual.id, issues, true);
      validateClinicalSources(visual, visual.id, issues);
      if (visual.status === 'published' && term.status !== 'published') {
        issues.push(`${term.id}: published visual ${visual.id} requires a published parent term`);
      }
      for (const sourceId of visual.sourceReferenceIds ?? []) {
        if (!sourceIds.has(sourceId)) {
          issues.push(`${visual.id}: visual references unknown source ${sourceId}`);
        }
      }
    }
  });

  for (const lesson of pack.lessons) {
    const seenLessonObjectiveIds = new Set<string>();
    for (const objectiveId of lesson.objectiveIds ?? []) {
      if (seenLessonObjectiveIds.has(objectiveId)) {
        issues.push(`${lesson.id}: duplicate objectiveId ${objectiveId}`);
      }
      seenLessonObjectiveIds.add(objectiveId);
      const objective = pack.objectives?.find((item) => item.id === objectiveId);
      if (objective && objective.lessonId !== lesson.id) {
        issues.push(`${lesson.id}: objective ${objectiveId} does not reference this lesson`);
      }
    }
  }
  for (const module of pack.modules) {
    for (const objectiveId of module.objectiveIds ?? []) {
      const objective = pack.objectives?.find((item) => item.id === objectiveId);
      if (objective && objective.moduleId !== module.id) {
        issues.push(`${module.id}: objective ${objectiveId} belongs to module ${objective.moduleId}`);
      }
    }
  }

  for (const activity of pack.activities) {
    if (activity.status === 'published') {
      const referencingLessons = pack.lessons.filter((lesson) =>
        lesson.activityIds.includes(activity.id));
      if (referencingLessons.length > 0 &&
          !referencingLessons.some((lesson) => lesson.status === 'published')) {
        issues.push(`${activity.id}: published activity requires a published parent lesson`);
      }
    }
    const scenarioFeedback = activity.type === 'scenario_branch'
      ? (activity.nodes ?? []).flatMap((node) => node.choices.map((choice) => choice.feedback))
      : [];
    const feedbackSpecs = [activity.feedbackSpec, ...scenarioFeedback].filter(
      (feedback): feedback is FeedbackSpec => feedback !== undefined,
    );
    const glossaryRefs = [
      ...(activity.glossaryTermIds ?? []),
      ...feedbackSpecs.flatMap((feedback) => feedback.glossaryTermIds ?? []),
    ];
    for (const glossaryId of glossaryRefs) {
      const term = pack.glossaryTerms?.find((item) => item.id === glossaryId);
      if (!term) issues.push(`${activity.id}: references unknown glossary term ${glossaryId}`);
      else if (activity.status === 'published' && term.status !== 'published') {
        issues.push(`${activity.id}: published activity references non-published glossary term ${glossaryId}`);
      }
    }
    for (const sourceId of feedbackSpecs.flatMap((feedback) => feedback.sourceReferenceIds ?? [])) {
      if (!sourceIds.has(sourceId)) issues.push(`${activity.id}: references unknown source ${sourceId}`);
    }
  }

  for (const lesson of pack.lessons) {
    for (const activityId of lesson.activityIds) {
      const activity = pack.activities.find((item) => item.id === activityId);
      if (lesson.status === 'published' && activity?.status === 'withdrawn') {
        issues.push(`${lesson.id}: published lesson references withdrawn activity ${activityId}`);
      }
    }
  }

  return issues;
}

function validateSection(
  section: AcademyContentSection,
  lessonId: string,
  issues: string[],
  objectiveIds: Set<string>,
  glossaryIds: Set<string>,
  sourceIds: Set<string>,
  animationIds: Set<string>,
): void {
  validateLifecycle(section, section.id, issues);
  switch (section.type) {
    case 'learning_objective':
      if (!objectiveIds.has(section.objectiveId)) {
        issues.push(`${lessonId}: section ${section.id} references unknown objective ${section.objectiveId}`);
      }
      break;
    case 'image': {
      const assetRef = section.assetReference.trim();
      if (!assetRef) {
        issues.push(`${section.id}: image requires assetReference`);
      } else if (
        /^(https?|file|data|javascript):/i.test(assetRef) ||
        /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(assetRef)
      ) {
        issues.push(`${section.id}: image assetReference must reference a local bundled identifier`);
      }
      validateLocalizedText(section.altText, ACADEMY_RELEASE_LOCALES, 'altText', section.id, issues);
      if (section.caption) {
        validateLocalizedText(section.caption, ACADEMY_RELEASE_LOCALES, 'caption', section.id, issues);
      } else if (section.status === 'approved' || section.status === 'published') {
        issues.push(`${section.id}: approved or published image content requires a caption`);
      }
      break;
    }
    case 'comparison':
      if (section.items.length < 2) issues.push(`${section.id}: comparison requires at least two items`);
      section.items.forEach((item) => {
        validateLocalizedText(item.label, ACADEMY_RELEASE_LOCALES, 'comparison.label', item.id, issues);
        validateLocalizedText(item.body, ACADEMY_RELEASE_LOCALES, 'comparison.body', item.id, issues);
      });
      break;
    case 'action_sequence':
      if (section.steps.length === 0) issues.push(`${section.id}: action_sequence requires at least one step`);
      section.steps.forEach((step) =>
        validateLocalizedText(step.text, ACADEMY_RELEASE_LOCALES, 'step.text', step.id, issues));
      break;
    case 'reference_card':
      validateLocalizedText(section.body, ACADEMY_RELEASE_LOCALES, 'body', section.id, issues);
      if (section.sourceReferenceIds.length === 0) {
        issues.push(`${section.id}: reference_card requires a source reference`);
      }
      for (const sourceId of section.sourceReferenceIds) {
        if (!sourceIds.has(sourceId)) {
          issues.push(`${section.id}: references unknown source ${sourceId}`);
        }
      }
      break;
    case 'glossary_term':
      if (!glossaryIds.has(section.glossaryTermId)) {
        issues.push(`${section.id}: references unknown glossary term ${section.glossaryTermId}`);
      }
      break;
    case 'educational_animation':
      if (!animationIds.has(section.animationId)) {
        issues.push(`${section.id}: references unknown educational animation ${section.animationId}`);
      }
      break;
    case 'reflection_prompt':
      validateLocalizedText(section.prompt, ACADEMY_RELEASE_LOCALES, 'prompt', section.id, issues);
      break;
    default:
      validateLocalizedText(section.body, ACADEMY_RELEASE_LOCALES, 'body', section.id, issues);
      if (section.items) {
        section.items.forEach((item, index) =>
          validateLocalizedText(item, ACADEMY_RELEASE_LOCALES, `items[${index}]`, section.id, issues));
      }
      break;
  }
}

export function filterActiveAcademyContent(pack: AcademyContentPack) {
  const issues = validateAcademyContent(pack);
  if (issues.length > 0) throw new AcademyContentValidationError(issues);

  const modules = pack.modules.filter((module) => module.status === 'published');
  const publishedModuleMap = new Map(modules.map((module) => [module.id, module]));
  const supplementaryIdSet = new Set(pack.supplementaryLessonIds ?? []);
  const lessons = pack.lessons
    .filter((lesson) => {
      if (lesson.status !== 'published') return false;
      const parentModule = publishedModuleMap.get(lesson.moduleId);
      if (!parentModule) return false;
      return lesson.curriculumScope === 'supplementary'
        ? supplementaryIdSet.has(lesson.id)
        : parentModule.lessonIds.includes(lesson.id);
    })
    .map((lesson) => ({
      ...lesson,
      sections: lesson.sections.filter((section) => section.status === 'published'),
    }));
  const activeLessonMap = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const activeActivityIds = new Set(lessons.flatMap((lesson) => lesson.activityIds));
  const activities = pack.activities.filter((activity) =>
    activity.status === 'published' &&
    activity.type !== 'image_hotspot' &&
    !ORPHANED_IMAGE_HOTSPOT_IDS.has(activity.id) &&
    activeActivityIds.has(activity.id));
  const objectives = (pack.objectives ?? []).filter((objective) =>
    objective.status === 'published' &&
    publishedModuleMap.has(objective.moduleId) &&
    (!objective.lessonId || activeLessonMap.has(objective.lessonId)));
  const glossaryTerms = (pack.glossaryTerms ?? []).filter((term) => term.status === 'published');
  const publishedAnimationParentIds = new Set(
    lessons.flatMap((lesson) => lesson.sections.flatMap((section) =>
      section.type === 'educational_animation'
        ? [section.animationId]
        : [])),
  );
  const educationalAnimations = (pack.educationalAnimations ?? [])
    .filter((animation) => animation.status === 'published' &&
      publishedAnimationParentIds.has(animation.id) &&
      animation.scenes.every((scene) =>
        Boolean(resolveAcademyEducationalAnimationAsset(scene.assetReference))));
  const referencedSourceIds = new Set([
    ...modules.flatMap((module) => module.review?.sourceReferences ?? []),
    ...lessons.flatMap((lesson) => lesson.review?.sourceReferences ?? []),
    ...lessons.flatMap((lesson) => lesson.sections.flatMap((section) => [
      ...(section.review?.sourceReferences ?? []),
      ...(section.type === 'reference_card' ? section.sourceReferenceIds : []),
    ])),
    ...activities.flatMap((activity) => [
      ...(activity.review?.sourceReferences ?? []),
      ...(activity.feedbackSpec?.sourceReferenceIds ?? []),
      ...(activity.type === 'scenario_branch'
        ? activity.nodes?.flatMap((node) =>
          node.choices.flatMap((choice) => choice.feedback.sourceReferenceIds ?? [])) ?? []
        : []),
    ]),
    ...objectives.flatMap((objective) => objective.review?.sourceReferences ?? []),
    ...glossaryTerms.flatMap((term) => [
      ...(term.review?.sourceReferences ?? []),
      ...(term.sourceReferenceIds ?? []),
      ...(term.visual?.review?.sourceReferences ?? []),
      ...(term.visual?.sourceReferenceIds ?? []),
    ]),
    ...educationalAnimations.flatMap((animation) => [
      ...(animation.review?.sourceReferences ?? []),
      ...animation.sourceReferenceIds,
      ...animation.scenes.flatMap((scene) => scene.sourceReferenceIds ?? []),
    ]),
  ]);
  const seenSupplementaryIds = new Set<string>();
  const supplementaryLessonIds = (pack.supplementaryLessonIds ?? []).filter((lessonId) => {
    if (seenSupplementaryIds.has(lessonId)) return false;
    seenSupplementaryIds.add(lessonId);
    return activeLessonMap.get(lessonId)?.curriculumScope === 'supplementary';
  });
  return {
    modules,
    lessons,
    activities,
    objectives,
    glossaryTerms,
    educationalAnimations,
    supplementaryLessonIds,
    sourceReferences: (pack.sourceReferences ?? []).filter((source) =>
      referencedSourceIds.has(source.id)),
  };
}

export interface AcademySourceRegistryAudit {
  totalSources: number;
  activeLessonSourceIds: string[];
  unlinkedSourceIds: string[];
  declaredReserveSourceIds: string[];
  undeclaredUnlinkedSourceIds: string[];
  unresolvedConflictSourceIds: string[];
  metadataTensionSourceIds: string[];
  undatedSourceIds: string[];
  totalClaimMappings: number;
  claimsWithoutPerSourceLocators: string[];
  totalReviewPackages: number;
  reviewPackagesMissingSourceIds: string[];
  reviewPackagesMissingContentVersion: string[];
  reviewPackagesMissingLessonVersion: string[];
  reviewPackagesMissingLegalPrivacyDomain: string[];
  reviewPackagesWithVersionMismatch: string[];
  reviewPackagesWithObjectiveVersionMismatch: string[];
  automatedPublicationEvidenceIds: string[];
  coreLessonsMissingCurriculumScope: string[];
  contentCategorySensitivityMismatches: Array<{
    lessonId: string;
    lessonContentCategory: string;
    packageClinicalSensitivity: 'non_clinical' | 'clinical_sensitive';
  }>;
}

/**
 * Computes a pure read-only structural inventory of source usage, conflicts,
 * claim locators, and review-package alignment without mutating or publishing content.
 */
export function getAcademySourceRegistryAudit(
  pack: AcademyContentPack,
): AcademySourceRegistryAudit {
  const sourceReferences = pack.sourceReferences ?? [];
  const claimMappings: ClaimSourceMapping[] = pack.claimSourceMappings ?? [];
  const reviewPackages = pack.lessonReviewPackages ?? [];

  const contentReferencedIds = new Set([
    ...pack.modules.flatMap((module) => module.review?.sourceReferences ?? []),
    ...pack.lessons.flatMap((lesson) => [
      ...(lesson.review?.sourceReferences ?? []),
      ...lesson.sections.flatMap((section) => [
        ...(section.review?.sourceReferences ?? []),
        ...(section.type === 'reference_card' ? section.sourceReferenceIds : []),
      ]),
    ]),
    ...pack.activities.flatMap((activity) => [
      ...(activity.review?.sourceReferences ?? []),
      ...(activity.feedbackSpec?.sourceReferenceIds ?? []),
      ...(activity.type === 'scenario_branch'
        ? activity.nodes?.flatMap((node) =>
          node.choices.flatMap((choice) => choice.feedback.sourceReferenceIds ?? [])) ?? []
        : []),
    ]),
    ...(pack.objectives ?? []).flatMap((objective) => objective.review?.sourceReferences ?? []),
    ...(pack.glossaryTerms ?? []).flatMap((term) => [
      ...(term.review?.sourceReferences ?? []),
      ...(term.sourceReferenceIds ?? []),
      ...(term.visual?.review?.sourceReferences ?? []),
      ...(term.visual?.sourceReferenceIds ?? []),
    ]),
    ...(pack.educationalAnimations ?? []).flatMap((animation) => [
      ...(animation.review?.sourceReferences ?? []),
      ...animation.sourceReferenceIds,
      ...animation.scenes.flatMap((scene) => scene.sourceReferenceIds ?? []),
    ]),
  ]);

  const supplementarySet = new Set(pack.supplementaryLessonIds ?? []);
  const lessonMap = new Map(pack.lessons.map((lesson) => [lesson.id, lesson]));
  const objectiveMap = new Map((pack.objectives ?? []).map((objective) => [objective.id, objective]));
  const reviewPackageMap = new Map(reviewPackages.map((pkg) => [pkg.lessonId, pkg]));

  const activeLessonSourceIds: string[] = [];
  const unlinkedSourceIds: string[] = [];
  const declaredReserveSourceIds: string[] = [];
  const undeclaredUnlinkedSourceIds: string[] = [];
  const unresolvedConflictSourceIds: string[] = [];
  const metadataTensionSourceIds: string[] = [];
  const undatedSourceIds: string[] = [];

  for (const source of sourceReferences) {
    if (contentReferencedIds.has(source.id)) {
      activeLessonSourceIds.push(source.id);
    } else {
      unlinkedSourceIds.push(source.id);
      if (source.registryUsageStatus === 'unlinked_reserve') {
        declaredReserveSourceIds.push(source.id);
      } else {
        undeclaredUnlinkedSourceIds.push(source.id);
      }
    }
    if (source.bibliographicDiscrepancy?.status === 'unresolved_conflict') {
      unresolvedConflictSourceIds.push(source.id);
    }
    if (source.bibliographicDiscrepancy?.status === 'metadata_tension') {
      metadataTensionSourceIds.push(source.id);
    }
    if (!source.publicationDate) {
      undatedSourceIds.push(source.id);
    }
  }

  const coreLessonsMissingCurriculumScope = pack.lessons
    .filter(
      (lesson) =>
        !supplementarySet.has(lesson.id) &&
        lesson.curriculumScope !== 'supplementary' &&
        lesson.curriculumScope !== 'core' &&
        lesson.status !== 'published',
    )
    .map((lesson) => lesson.id);

  const contentCategorySensitivityMismatches: AcademySourceRegistryAudit['contentCategorySensitivityMismatches'] = [];
  for (const lesson of pack.lessons) {
    const pkg = reviewPackageMap.get(lesson.id);
    if (!pkg) continue;
    const category = lesson.contentCategory;
    if (
      (category === 'educational' && pkg.clinicalSensitivity === 'clinical_sensitive') ||
      (category === 'clinical' && pkg.clinicalSensitivity === 'non_clinical')
    ) {
      contentCategorySensitivityMismatches.push({
        lessonId: lesson.id,
        lessonContentCategory: category,
        packageClinicalSensitivity: pkg.clinicalSensitivity,
      });
    }
  }

  const automatedPublicationEvidenceIds: string[] = [];
  const checkAutomatedEvidence = (item: ReviewableContent, id: string) => {
    if (
      item.review?.publicationEvidence?.some((entry) =>
        entry.reviewerReference.startsWith(AUTOMATED_EVIDENCE_PREFIX))
    ) {
      automatedPublicationEvidenceIds.push(id);
    }
  };
  checkAutomatedEvidence(pack, `pack:${pack.id}`);
  pack.modules.forEach((m) => checkAutomatedEvidence(m, m.id));
  pack.lessons.forEach((l) => {
    checkAutomatedEvidence(l, l.id);
    l.sections.forEach((s) => checkAutomatedEvidence(s, s.id));
  });
  (pack.objectives ?? []).forEach((o) => checkAutomatedEvidence(o, o.id));
  pack.activities.forEach((a) => checkAutomatedEvidence(a, a.id));
  (pack.glossaryTerms ?? []).forEach((g) => checkAutomatedEvidence(g, g.id));
  (pack.educationalAnimations ?? []).forEach((anim) => checkAutomatedEvidence(anim, anim.id));

  return {
    totalSources: sourceReferences.length,
    activeLessonSourceIds,
    unlinkedSourceIds,
    declaredReserveSourceIds,
    undeclaredUnlinkedSourceIds,
    unresolvedConflictSourceIds,
    metadataTensionSourceIds,
    undatedSourceIds,
    totalClaimMappings: claimMappings.length,
    claimsWithoutPerSourceLocators: claimMappings
      .filter((mapping) => !mapping.sourceLocators?.length)
      .map((mapping) => mapping.claimId),
    totalReviewPackages: reviewPackages.length,
    reviewPackagesMissingSourceIds: reviewPackages
      .filter((pkg) => !pkg.sourceIds?.length)
      .map((pkg) => pkg.lessonId),
    reviewPackagesMissingContentVersion: reviewPackages
      .filter((pkg) => !pkg.contentVersion?.trim())
      .map((pkg) => pkg.lessonId),
    reviewPackagesMissingLessonVersion: reviewPackages
      .filter((pkg) => {
        const lesson = lessonMap.get(pkg.lessonId);
        return Boolean(lesson && !lesson.review?.version?.trim());
      })
      .map((pkg) => pkg.lessonId),
    reviewPackagesMissingLegalPrivacyDomain: reviewPackages
      .filter((pkg) => {
        const lesson = lessonMap.get(pkg.lessonId);
        const refs = [...(pkg.sourceIds ?? []), ...(lesson?.review?.sourceReferences ?? [])];
        const needsLegal = refs.some((id) => {
          const prov = sourceReferences.find((s) => s.id === id)?.provenanceClass;
          return prov !== undefined && LEGAL_PRIVACY_PROVENANCE_CLASSES.has(prov);
        });
        return needsLegal && !pkg.reviewDomains.some((d) => d.domain === 'legal_privacy');
      })
      .map((pkg) => pkg.lessonId),
    reviewPackagesWithVersionMismatch: reviewPackages
      .filter((pkg) => {
        const lesson = lessonMap.get(pkg.lessonId);
        return Boolean(lesson && !areReviewVersionsMatched(lesson.review?.version, pkg.contentVersion));
      })
      .map((pkg) => pkg.lessonId),
    reviewPackagesWithObjectiveVersionMismatch: reviewPackages
      .filter((pkg) => {
        const objective = objectiveMap.get(pkg.objectiveId);
        if (!objective) return false;
        return !isObjectiveVersionConsistentWithPackage(
          objective.review?.version,
          pkg.contentVersion,
        );
      })
      .map((pkg) => pkg.lessonId),
    automatedPublicationEvidenceIds,
    coreLessonsMissingCurriculumScope,
    contentCategorySensitivityMismatches,
  };
}

export interface AcademyGlossaryAudit {
  totalTerms: number;
  countsByStatus: Record<ContentLifecycle, number>;
  countsByContentCategory: Record<string, number>;
  countsByDomain: Record<string, number>;
  countsByLocaleAvailability: Record<AcademyLocale, number>;
  termsMissingLocaleText: Array<{ termId: string; missingLocales: AcademyLocale[] }>;
  termsMissingSources: string[];
  termsMissingAliases: string[];
  termsUnlinkedFromLessons: string[];
  duplicateCanonicalTerms: Array<{
    locale: AcademyLocale;
    normalizedTerm: string;
    termIds: string[];
  }>;
  duplicateNormalizedSearchForms: Array<{
    locale: AcademyLocale;
    normalizedValue: string;
    termIds: string[];
  }>;
  unresolvedTerminologyTermIds: string[];
}

/**
 * Computes a read-only structural and bilingual audit of all bundled/pack glossary terms
 * without modifying clinical content or lifecycle statuses.
 */
export function getAcademyGlossaryAudit(
  pack: AcademyContentPack,
): AcademyGlossaryAudit {
  const glossaryTerms: AcademyGlossaryTerm[] = pack.glossaryTerms ?? [];
  const countsByStatus: Record<ContentLifecycle, number> = {
    draft: 0,
    under_clinical_review: 0,
    approved: 0,
    published: 0,
    withdrawn: 0,
  };
  const countsByContentCategory: Record<string, number> = {};
  const countsByDomain: Record<string, number> = {};
  const countsByLocaleAvailability: Record<AcademyLocale, number> = { fr: 0, en: 0, ar: 0 };
  const termsMissingLocaleText: AcademyGlossaryAudit['termsMissingLocaleText'] = [];
  const termsMissingSources: string[] = [];
  const termsMissingAliases: string[] = [];
  const termsUnlinkedFromLessons: string[] = [];
  const unresolvedTerminologyTermIds: string[] = [];

  const canonicalByLocale = new Map<AcademyLocale, Map<string, string[]>>(
    LOCALES.map((locale) => [locale, new Map<string, string[]>()]),
  );
  const searchFormsByLocale = new Map<AcademyLocale, Map<string, string[]>>(
    LOCALES.map((locale) => [locale, new Map<string, string[]>()]),
  );

  const lessonGlossaryLinks = new Set<string>();
  for (const lesson of pack.lessons) {
    for (const id of lesson.glossaryTermIds ?? []) lessonGlossaryLinks.add(id);
    for (const section of lesson.sections) {
      if (section.type === 'glossary_term') lessonGlossaryLinks.add(section.glossaryTermId);
    }
  }
  for (const activity of pack.activities) {
    for (const id of activity.glossaryTermIds ?? []) lessonGlossaryLinks.add(id);
    for (const id of activity.feedbackSpec?.glossaryTermIds ?? []) lessonGlossaryLinks.add(id);
  }

  for (const term of glossaryTerms) {
    countsByStatus[term.status] = (countsByStatus[term.status] ?? 0) + 1;
    const categoryKey = term.contentCategory ?? 'unspecified';
    countsByContentCategory[categoryKey] = (countsByContentCategory[categoryKey] ?? 0) + 1;
    const domainKey = term.terminologyDomain ?? 'unspecified';
    countsByDomain[domainKey] = (countsByDomain[domainKey] ?? 0) + 1;

    const missingLocales: AcademyLocale[] = [];
    let hasAnyAlias = false;
    for (const locale of LOCALES) {
      const label = term.term[locale]?.trim();
      const def = term.definition[locale]?.trim();
      if (label && def) {
        countsByLocaleAvailability[locale] += 1;
      } else {
        missingLocales.push(locale);
      }
      if (label) {
        const normalizedLabel = normalizeAcademySearchText(label);
        if (normalizedLabel) {
          const bucket = canonicalByLocale.get(locale)!;
          const existing = bucket.get(normalizedLabel) ?? [];
          if (!existing.includes(term.id)) existing.push(term.id);
          bucket.set(normalizedLabel, existing);
        }
      }
      const localeAliases = term.aliases?.[locale] ?? [];
      const localeAbbrs = term.abbreviations?.[locale] ?? [];
      if (localeAliases.length > 0) hasAnyAlias = true;
      for (const candidate of [label, ...localeAliases, ...localeAbbrs]) {
        if (!candidate?.trim()) continue;
        const norm = normalizeAcademySearchText(candidate);
        if (!norm) continue;
        const searchBucket = searchFormsByLocale.get(locale)!;
        const searchIds = searchBucket.get(norm) ?? [];
        if (!searchIds.includes(term.id)) searchIds.push(term.id);
        searchBucket.set(norm, searchIds);
      }
    }

    if (missingLocales.length > 0) {
      termsMissingLocaleText.push({ termId: term.id, missingLocales });
    }
    if (!term.sourceReferenceIds?.length) {
      termsMissingSources.push(term.id);
    }
    if (!hasAnyAlias) {
      termsMissingAliases.push(term.id);
    }
    const hasRelatedLessons = (term.relatedLessonIds?.length ?? 0) > 0 || lessonGlossaryLinks.has(term.id);
    if (!hasRelatedLessons) {
      termsUnlinkedFromLessons.push(term.id);
    }
    if (term.terminologyReview && term.terminologyReview.equivalenceStatus !== 'aligned') {
      unresolvedTerminologyTermIds.push(term.id);
    }
  }

  const duplicateCanonicalTerms: AcademyGlossaryAudit['duplicateCanonicalTerms'] = [];
  const duplicateNormalizedSearchForms: AcademyGlossaryAudit['duplicateNormalizedSearchForms'] = [];
  for (const locale of LOCALES) {
    for (const [normalizedTerm, termIds] of canonicalByLocale.get(locale)!.entries()) {
      if (termIds.length > 1) {
        duplicateCanonicalTerms.push({ locale, normalizedTerm, termIds });
      }
    }
    for (const [normalizedValue, termIds] of searchFormsByLocale.get(locale)!.entries()) {
      if (termIds.length > 1) {
        duplicateNormalizedSearchForms.push({ locale, normalizedValue, termIds });
      }
    }
  }

  return {
    totalTerms: glossaryTerms.length,
    countsByStatus,
    countsByContentCategory,
    countsByDomain,
    countsByLocaleAvailability,
    termsMissingLocaleText,
    termsMissingSources,
    termsMissingAliases,
    termsUnlinkedFromLessons,
    duplicateCanonicalTerms,
    duplicateNormalizedSearchForms,
    unresolvedTerminologyTermIds,
  };
}
