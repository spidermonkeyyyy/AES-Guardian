import type {
  AcademyContentPack,
  AcademyContentSection,
  AcademyLocale,
  ContentLifecycle,
  FeedbackSpec,
  LocalizedText,
  ReviewableContent,
  ReviewEvidenceCategory,
} from './types';
import type {
  AcademyActivity,
  MatchingActivity,
  ScenarioBranchActivity,
} from './activities';

const LOCALES: AcademyLocale[] = ['fr', 'en', 'ar'];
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
  for (const locale of requiredLocales) {
    if (!value?.[locale]?.trim()) {
      issues.push(`${id}: missing required locale "${locale}" for ${field}`);
    }
  }
}

function isValidDate(value: string): boolean {
  return value.trim().length > 0 && !Number.isNaN(Date.parse(value));
}

function isValidHttpsUrl(value: string): boolean {
  if (!/^https:\/\/[^\s]+$/i.test(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

function requiredEvidenceCategories(
  category: ReviewableContent['contentCategory'] | undefined,
  localized: boolean,
): ReviewEvidenceCategory[] {
  if (!category) return [];
  const required: ReviewEvidenceCategory[] = ['technical'];
  if (localized) required.push('bilingual_linguistic');
  if (category !== 'technical') required.push('editorial');
  if (category === 'educational' || category === 'clinical') {
    required.push('nursing_educational');
  }
  if (category === 'clinical') required.push('clinical');
  return required;
}

function validateReviewEvidence(
  item: ReviewableContent,
  itemId: string,
  issues: string[],
  localized: boolean,
  requiredCategories?: ReviewEvidenceCategory[],
): void {
  if (item.status !== 'published' && item.status !== 'approved') return;

  if (!item.contentCategory && !requiredCategories) {
    issues.push(`${itemId}: approved or published content requires a contentCategory`);
  }
  const required = requiredCategories ?? requiredEvidenceCategories(item.contentCategory, localized);
  const evidence = item.review?.publicationEvidence ?? [];
  for (const category of required) {
    const approval = evidence.find((entry) =>
      entry.category === category &&
      entry.status === 'approved' &&
      entry.reviewerReference.trim().length > 0 &&
      isValidDate(entry.reviewedAt) &&
      entry.contentVersion === item.review?.version,
    );
    if (!approval) {
      issues.push(`${itemId}: missing required ${category} publication evidence`);
    }
  }
  for (const entry of evidence) {
    if (!entry.reviewerReference.trim()) {
      issues.push(`${itemId}: publication evidence requires reviewerReference`);
    }
    if (!isValidDate(entry.reviewedAt)) {
      issues.push(`${itemId}: publication evidence has invalid reviewedAt`);
    }
    if (!item.review?.version || entry.contentVersion !== item.review.version) {
      issues.push(`${itemId}: publication evidence contentVersion must match review.version`);
    }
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
    'clinicalBoundary',
    'retryGuidance',
  ] as const) {
    const value = feedback[field];
    if (value) validateLocalizedText(value, LOCALES, `feedback.${field}`, id, issues);
  }
  if (clinical) {
    validateLocalizedText(
      feedback.clinicalBoundary,
      LOCALES,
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
        LOCALES,
        `optionFeedback.${optionId}`,
        activityId,
        issues,
      );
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

function validateActivity(activity: AcademyActivity, issues: string[]): void {
  const clinical = activity.contentCategory === 'clinical';
  validateLifecycle(activity, activity.id, issues);
  validateLocalizedText(activity.prompt, LOCALES, 'prompt', activity.id, issues);
  validateLocalizedText(activity.feedback, LOCALES, 'feedback', activity.id, issues);
  validateFeedback(activity.feedbackSpec, activity.id, issues, clinical);
  validateReviewEvidence(activity, activity.id, issues, true);
  validateRetryPolicy(activity, issues);

  if (activity.type === 'mcq') {
    if (!activity.options.length) issues.push(`${activity.id}: mcq options cannot be empty`);
    if (!activity.options.some((option) => option.id === activity.correctOptionId)) {
      issues.push(`${activity.id}: mcq correctOptionId does not match an option`);
    }
    activity.options.forEach((option) =>
      validateLocalizedText(option.text, LOCALES, 'option.text', activity.id, issues));
    validateOptionFeedback(
      activity.id,
      activity.optionFeedback,
      activity.options,
      activity.status === 'approved' || activity.status === 'published',
      issues,
    );
  } else if (activity.type === 'true_false') {
    validateLocalizedText(activity.trueLabel, LOCALES, 'trueLabel', activity.id, issues);
    validateLocalizedText(activity.falseLabel, LOCALES, 'falseLabel', activity.id, issues);
  } else if (activity.type === 'multi_select') {
    if (!activity.options.length) issues.push(`${activity.id}: multi_select options cannot be empty`);
    if (activity.correctOptionIds.length === 0) {
      issues.push(`${activity.id}: multi_select must contain at least one correct option`);
    }
    if (activity.correctOptionIds.some((id) => !activity.options.some((option) => option.id === id))) {
      issues.push(`${activity.id}: multi_select correctOptionIds contains an unknown option`);
    }
    activity.options.forEach((option) =>
      validateLocalizedText(option.text, LOCALES, 'option.text', activity.id, issues));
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
      validateLocalizedText(item.text, LOCALES, 'item.text', activity.id, issues));
  } else if (activity.type === 'matching') {
    validateMatchingActivity(activity, issues);
    activity.leftItems.forEach((item) =>
      validateLocalizedText(item.text, LOCALES, 'leftItem.text', activity.id, issues));
    activity.rightItems.forEach((item) =>
      validateLocalizedText(item.text, LOCALES, 'rightItem.text', activity.id, issues));
  } else {
    validateLocalizedText(activity.scenarioLabel, LOCALES, 'scenarioLabel', activity.id, issues);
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
    validateLocalizedText(branch.label, LOCALES, 'branch.label', activity.id, issues);
    validateLocalizedText(branch.outcomeText, LOCALES, 'branch.outcomeText', activity.id, issues);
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
    validateLocalizedText(node.text, LOCALES, 'node.text', node.id, issues);
    if (node.terminal) {
      validateLocalizedText(node.terminal.debrief, LOCALES, 'terminal.debrief', node.id, issues);
      if (node.choices.length > 0) {
        issues.push(`${node.id}: terminal scenario node cannot contain choices`);
      }
    } else if (node.choices.length === 0) {
      issues.push(`${node.id}: non-terminal scenario node requires choices`);
    }
    for (const choice of node.choices) {
      validateLocalizedText(choice.text, LOCALES, 'choice.text', choice.id, issues);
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
  for (const locale of LOCALES) {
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

  const sourceIds = new Set((pack.sourceReferences ?? []).map((source) => source.id));
  const glossaryIds = new Set((pack.glossaryTerms ?? []).map((term) => term.id));
  const objectiveIds = new Set((pack.objectives ?? []).map((objective) => objective.id));
  const moduleIds = new Set(pack.modules.map((module) => module.id));
  const lessonIds = new Set(pack.lessons.map((lesson) => lesson.id));
  const activityIds = new Set(pack.activities.map((activity) => activity.id));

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

  checkDuplicateWithin(pack.modules, 'module', (module) => {
    validateLifecycle(module, module.id, issues);
    validateLocalizedText(module.title, LOCALES, 'title', module.id, issues);
    validateLocalizedText(module.description, LOCALES, 'description', module.id, issues);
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
    for (const lessonId of module.lessonIds) {
      const lesson = pack.lessons.find((item) => item.id === lessonId);
      if (!lesson) {
        if (module.status !== 'draft' || !plannedIds.has(lessonId)) {
          issues.push(`${module.id}: references unresolved lesson ${lessonId}`);
        }
      } else if (lesson.moduleId !== module.id) {
        issues.push(`${module.id}: lesson ${lessonId} belongs to module ${lesson.moduleId}`);
      } else if (module.status === 'published' && lesson.status !== 'published') {
        issues.push(`${module.id}: published module references non-published lesson ${lessonId}`);
      }
    }
    for (const objectiveId of module.objectiveIds ?? []) {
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
    validateLocalizedText(lesson.title, LOCALES, 'title', lesson.id, issues);
    validateReviewEvidence(lesson, lesson.id, issues, true);
    validateClinicalSources(lesson, lesson.id, issues);
    checkReviewReferences(lesson, lesson.id);
    const owner = pack.modules.find((module) => module.id === lesson.moduleId);
    if (!owner) {
      issues.push(`${lesson.id}: references unknown module ${lesson.moduleId}`);
    } else {
      if (!owner.lessonIds.includes(lesson.id)) {
        issues.push(`${lesson.id}: is not listed by module ${owner.id}`);
      }
      if (lesson.status === 'published' && owner.status !== 'published') {
        issues.push(`${lesson.id}: published lesson belongs to non-published module ${owner.id}`);
      }
    }
    for (const activityId of lesson.activityIds) {
      const activity = pack.activities.find((item) => item.id === activityId);
      if (!activity) issues.push(`${lesson.id}: references unknown activity ${activityId}`);
      else if (lesson.status === 'published' && activity.status !== 'published') {
        issues.push(`${lesson.id}: published lesson references non-published activity ${activityId}`);
      }
    }
    for (const objectiveId of lesson.objectiveIds ?? []) {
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
      validateSection(section, lesson.id, issues, objectiveIds, glossaryIds, sourceIds);
      validateReviewEvidence(section, section.id, issues, true);
      validateClinicalSources(section, section.id, issues);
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
    }
  });

  checkDuplicateWithin(pack.activities, 'activity', (activity) => {
    validateActivity(activity, issues);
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
    validateLocalizedText(objective.statement, LOCALES, 'statement', objective.id, issues);
    validateReviewEvidence(objective, objective.id, issues, true);
    validateClinicalSources(objective, objective.id, issues);
    checkReviewReferences(objective, objective.id);
    if (!moduleIds.has(objective.moduleId)) {
      issues.push(`${objective.id}: references unknown module ${objective.moduleId}`);
    }
    if (objective.lessonId) {
      const lesson = pack.lessons.find((item) => item.id === objective.lessonId);
      if (!lesson) issues.push(`${objective.id}: references unknown lesson ${objective.lessonId}`);
      else if (lesson.moduleId !== objective.moduleId) {
        issues.push(`${objective.id}: lesson ${lesson.id} does not belong to module ${objective.moduleId}`);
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

  checkDuplicateWithin(pack.sourceReferences ?? [], 'source reference', (source) => {
    if (!source.title.trim()) issues.push(`${source.id}: source reference title cannot be empty`);
    if (source.publicationDate && !isValidDate(source.publicationDate)) {
      issues.push(`${source.id}: source publicationDate is invalid`);
    }
    if (source.url !== undefined && !isValidHttpsUrl(source.url)) {
      issues.push(`${source.id}: source url must be a valid HTTPS URL`);
    }
    for (const [field, value] of Object.entries({
      authorityOrAuthor: source.authorityOrAuthor,
      sectionOrPage: source.sectionOrPage,
      relevantContext: source.relevantContext,
      limitations: source.limitations,
      localArtifact: source.localArtifact,
    })) {
      if (value !== undefined && !value.trim()) {
        issues.push(`${source.id}: source ${field} cannot be empty when supplied`);
      }
    }
  });

  checkDuplicateWithin(pack.glossaryTerms ?? [], 'glossary term', (term) => {
    validateLifecycle(term, term.id, issues);
    validateLocalizedText(term.term, LOCALES, 'term', term.id, issues);
    validateLocalizedText(term.definition, LOCALES, 'definition', term.id, issues);
    validateReviewEvidence(term, term.id, issues, true);
    validateClinicalSources(term, term.id, issues);
    checkReviewReferences(term, term.id);
    if (term.aliases !== undefined) {
      if (!isUnknownRecord(term.aliases)) {
        issues.push(`${term.id}: glossary aliases must be localized arrays of strings`);
      } else {
        for (const locale of LOCALES) {
          const aliases = term.aliases[locale];
          if (aliases !== undefined &&
              (!Array.isArray(aliases) ||
                aliases.some((alias) => typeof alias !== 'string' || !alias.trim()))) {
            issues.push(`${term.id}: glossary aliases for "${locale}" must be non-empty strings`);
          }
        }
      }
    }
    for (const sourceId of term.sourceReferenceIds ?? []) {
      if (!sourceIds.has(sourceId)) issues.push(`${term.id}: references unknown source ${sourceId}`);
    }
  });

  for (const lesson of pack.lessons) {
    for (const objectiveId of lesson.objectiveIds ?? []) {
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
): void {
  validateLifecycle(section, section.id, issues);
  switch (section.type) {
    case 'learning_objective':
      if (!objectiveIds.has(section.objectiveId)) {
        issues.push(`${lessonId}: section ${section.id} references unknown objective ${section.objectiveId}`);
      }
      break;
    case 'image':
      if (!section.assetReference.trim()) issues.push(`${section.id}: image requires assetReference`);
      validateLocalizedText(section.altText, LOCALES, 'altText', section.id, issues);
      if (section.caption) validateLocalizedText(section.caption, LOCALES, 'caption', section.id, issues);
      break;
    case 'comparison':
      if (section.items.length < 2) issues.push(`${section.id}: comparison requires at least two items`);
      section.items.forEach((item) => {
        validateLocalizedText(item.label, LOCALES, 'comparison.label', item.id, issues);
        validateLocalizedText(item.body, LOCALES, 'comparison.body', item.id, issues);
      });
      break;
    case 'action_sequence':
      if (section.steps.length === 0) issues.push(`${section.id}: action_sequence requires at least one step`);
      section.steps.forEach((step) =>
        validateLocalizedText(step.text, LOCALES, 'step.text', step.id, issues));
      break;
    case 'reference_card':
      validateLocalizedText(section.body, LOCALES, 'body', section.id, issues);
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
    case 'reflection_prompt':
      validateLocalizedText(section.prompt, LOCALES, 'prompt', section.id, issues);
      break;
    default:
      validateLocalizedText(section.body, LOCALES, 'body', section.id, issues);
      if (section.items) {
        section.items.forEach((item, index) =>
          validateLocalizedText(item, LOCALES, `items[${index}]`, section.id, issues));
      }
      break;
  }
}

export function filterActiveAcademyContent(pack: AcademyContentPack) {
  const issues = validateAcademyContent(pack);
  if (issues.length > 0) throw new AcademyContentValidationError(issues);

  const modules = pack.modules.filter((module) => module.status === 'published');
  const lessons = pack.lessons.filter((lesson) => lesson.status === 'published');
  const activities = pack.activities.filter((activity) => activity.status === 'published');
  const objectives = (pack.objectives ?? []).filter((objective) => objective.status === 'published');
  const glossaryTerms = (pack.glossaryTerms ?? []).filter((term) => term.status === 'published');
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
    ]),
  ]);
  return {
    modules,
    lessons,
    activities,
    objectives,
    glossaryTerms,
    sourceReferences: (pack.sourceReferences ?? []).filter((source) =>
      referencedSourceIds.has(source.id)),
  };
}
