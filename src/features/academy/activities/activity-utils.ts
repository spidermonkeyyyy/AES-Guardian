import type {
  AcademyActivity,
  MatchingActivity,
  MultiSelectActivity,
  OrderingActivity,
  ScenarioBranchActivity,
} from '../activities';
import type { AcademyLocale, LocalizedText } from '../types';

const ACTIVITY_LOCALES: AcademyLocale[] = ['fr', 'en', 'ar'];

function isUnknownRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function activityText(
  value: LocalizedText | undefined,
  locale: AcademyLocale,
): string | undefined {
  const text = value?.[locale]?.trim();
  return text || undefined;
}

function hasValidOptionFeedback(
  optionFeedback: unknown,
  optionIds: unknown[],
): boolean {
  if (optionFeedback === undefined) return true;
  if (!Array.isArray(optionFeedback)) return false;
  const feedbackIds: string[] = [];
  for (const entry of optionFeedback) {
    if (!isUnknownRecord(entry)) return false;
    const record = entry;
    if (typeof record.optionId !== 'string' ||
        !optionIds.includes(record.optionId) ||
        !isLocalizedTextRecord(record.explanation) ||
        !hasLocales(record.explanation)) return false;
    feedbackIds.push(record.optionId);
  }
  return new Set(feedbackIds).size === feedbackIds.length;
}

function hasLocales(value: LocalizedText | undefined): value is LocalizedText {
  return isUnknownRecord(value) &&
    ACTIVITY_LOCALES.every((locale) => {
      const text = value[locale];
      return typeof text === 'string' && text.trim().length > 0;
    });
}

function isLocalizedTextRecord(value: unknown): value is LocalizedText {
  return isUnknownRecord(value) && ACTIVITY_LOCALES.every((locale) => {
    const text = value[locale];
    return typeof text === 'string';
  });
}

function hasUniqueIds(ids: unknown[]): boolean {
  return ids.length > 0 &&
    ids.every((id) => typeof id === 'string' && id.trim().length > 0) &&
    new Set(ids).size === ids.length;
}

function isValidOrdering(activity: OrderingActivity): boolean {
  if (!Array.isArray(activity.items) || !Array.isArray(activity.correctOrder)) return false;
  const itemIds = activity.items.map((item) => item?.id);
  return hasUniqueIds(itemIds) &&
    activity.items.every((item) => item && typeof item === 'object' && hasLocales(item.text)) &&
    activity.correctOrder.length === itemIds.length &&
    new Set(activity.correctOrder).size === itemIds.length &&
    activity.correctOrder.every((id) => itemIds.includes(id));
}

function isValidMatching(activity: MatchingActivity): boolean {
  if (!Array.isArray(activity.leftItems) ||
      !Array.isArray(activity.rightItems) ||
      !Array.isArray(activity.correctPairs)) return false;
  const leftIds = activity.leftItems.map((item) => item?.id);
  const rightIds = activity.rightItems.map((item) => item?.id);
  const pairLeftIds = activity.correctPairs.map((pair) => pair?.leftId);
  return hasUniqueIds(leftIds) &&
    hasUniqueIds(rightIds) &&
    activity.leftItems.every((item) => item && typeof item === 'object' && hasLocales(item.text)) &&
    activity.rightItems.every((item) => item && typeof item === 'object' && hasLocales(item.text)) &&
    activity.correctPairs.length === leftIds.length &&
    hasUniqueIds(pairLeftIds) &&
    pairLeftIds.length === leftIds.length &&
    pairLeftIds.every((id) => leftIds.includes(id)) &&
    activity.correctPairs.every((pair) => pair && typeof pair === 'object' && rightIds.includes(pair.rightId));
}

function isValidMultiSelect(activity: MultiSelectActivity): boolean {
  if (!Array.isArray(activity.options) || !Array.isArray(activity.correctOptionIds)) return false;
  const optionIds = activity.options.map((option) => option?.id);
  const minimum = activity.minimumSelections ?? 1;
  const maximum = activity.maximumSelections ?? optionIds.length;
  return hasUniqueIds(optionIds) &&
    activity.options.every((option) => option && typeof option === 'object' && hasLocales(option.text)) &&
    hasValidOptionFeedback(activity.optionFeedback, optionIds) &&
    hasUniqueIds(activity.correctOptionIds) &&
    activity.correctOptionIds.every((id) => optionIds.includes(id)) &&
    minimum >= 1 &&
    Number.isInteger(minimum) &&
    maximum >= minimum &&
    Number.isInteger(maximum) &&
    maximum <= optionIds.length &&
    activity.correctOptionIds.length >= minimum &&
    activity.correctOptionIds.length <= maximum;
}

function isValidScenario(activity: ScenarioBranchActivity, locale: AcademyLocale): boolean {
  const nodes = activity.nodes;
  if (!activity.fictionalCase ||
      !Array.isArray(nodes) ||
      nodes.length === 0 ||
      !nodes.every((node) => Boolean(node) && typeof node === 'object') ||
      !hasUniqueIds(nodes.map((node) => node.id)) ||
      typeof activity.initialNodeId !== 'string') return false;

  const nodeIds = nodes.map(({ id }) => id);
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const choiceIds: string[] = [];

  for (const node of nodes) {
    if (!node || typeof node !== 'object' ||
        !hasLocales(node.text) || !activityText(node.text, locale) ||
        !Array.isArray(node.choices)) return false;
    if (node.terminal) {
      if ((node.terminal.state !== 'completed' && node.terminal.state !== 'not_completed') ||
          node.choices.length > 0 ||
          !hasLocales(node.terminal.debrief) ||
          !activityText(node.terminal.debrief, locale)) return false;
    } else if (node.choices.length === 0) {
      return false;
    }

    for (const choice of node.choices) {
      if (!choice || typeof choice !== 'object' ||
          typeof choice.id !== 'string' ||
          !choice.id.trim() ||
          !hasLocales(choice.text) ||
          !activityText(choice.text, locale) ||
          typeof choice.nextNodeId !== 'string' ||
          !nodeIds.includes(choice.nextNodeId) ||
          !isValidFeedbackSpec(choice.feedback)) return false;
      choiceIds.push(choice.id);
    }
  }
  if (new Set(choiceIds).size !== choiceIds.length) return false;

  const entry = nodesById.get(activity.initialNodeId);
  if (!entry) return false;

  const visiting = new Set<string>();
  const visited = new Set<string>();
  const reachesTerminal = new Map<string, boolean>();
  let hasCycle = false;
  const visit = (nodeId: string): boolean => {
    if (visiting.has(nodeId)) {
      hasCycle = true;
      return false;
    }
    const knownResult = reachesTerminal.get(nodeId);
    if (knownResult !== undefined) return knownResult;
    const node = nodesById.get(nodeId);
    if (!node) return false;

    visiting.add(nodeId);
    let result = node.terminal !== undefined;
    for (const choice of node.choices) {
      if (visit(choice.nextNodeId)) result = true;
    }
    visiting.delete(nodeId);
    visited.add(nodeId);
    reachesTerminal.set(nodeId, result);
    return result;
  };

  return visit(entry.id) &&
    !hasCycle &&
    visited.size === nodes.length &&
    nodes.every((node) => reachesTerminal.get(node.id) === true);
}

function isValidFeedbackSpec(value: unknown): boolean {
  if (value === undefined) return true;
  if (!isUnknownRecord(value)) return false;
  return [
    'outcome',
    'rationale',
    'distractorExplanation',
    'clinicalBoundary',
    'retryGuidance',
  ].every((field) => {
    const localized = value[field];
    return localized === undefined ||
      (isLocalizedTextRecord(localized) && hasLocales(localized));
  });
}

export function isRenderableActivity(
  activity: AcademyActivity | undefined,
  locale: AcademyLocale,
): boolean {
  if (!activity ||
      typeof activity !== 'object' ||
      activity.status !== 'published' ||
      !hasLocales(activity.prompt) ||
      !activityText(activity.prompt, locale) ||
      !hasLocales(activity.feedback) ||
      !activityText(activity.feedback, locale)) return false;

  if (activity.instructions && !hasLocales(activity.instructions)) return false;
  if (activity.hint && !hasLocales(activity.hint)) return false;
  if (activity.accessibleLabels && !hasLocales(activity.accessibleLabels)) return false;

  const feedbackSpec = activity.feedbackSpec;
  if (feedbackSpec && (typeof feedbackSpec !== 'object' || Array.isArray(feedbackSpec))) return false;
  if (feedbackSpec && [
    feedbackSpec.outcome,
    feedbackSpec.rationale,
    feedbackSpec.distractorExplanation,
    feedbackSpec.clinicalBoundary,
    feedbackSpec.retryGuidance,
  ].some((value) => value !== undefined && !hasLocales(value))) return false;
  if (activity.retryPolicy !== undefined &&
      (typeof activity.retryPolicy !== 'object' ||
        activity.retryPolicy === null ||
        typeof activity.retryPolicy.allowRetry !== 'boolean')) return false;

  switch (activity.type) {
    case 'mcq': {
      if (!Array.isArray(activity.options)) return false;
      const optionIds = activity.options.map((option) => option?.id);
      return hasUniqueIds(optionIds) &&
        activity.options.every((option) => option && typeof option === 'object' && hasLocales(option.text)) &&
        optionIds.includes(activity.correctOptionId) &&
        hasValidOptionFeedback(activity.optionFeedback, optionIds);
    }
    case 'true_false':
      return typeof activity.correctAnswer === 'boolean' &&
        hasLocales(activity.trueLabel) &&
        hasLocales(activity.falseLabel) &&
        Boolean(activityText(activity.trueLabel, locale)) &&
        Boolean(activityText(activity.falseLabel, locale));
    case 'multi_select':
      return isValidMultiSelect(activity);
    case 'ordering':
      return isValidOrdering(activity);
    case 'matching':
      return activity.pairingPolicy !== undefined &&
        isValidMatching(activity) &&
        (activity.pairingPolicy === 'right_reuse_allowed' ||
          (activity.pairingPolicy === 'one_to_one' &&
            new Set(activity.correctPairs.map(({ rightId }) => rightId)).size === activity.correctPairs.length));
    case 'scenario_branch':
      return hasLocales(activity.scenarioLabel) &&
        Boolean(activityText(activity.scenarioLabel, locale)) &&
        isValidScenario(activity, locale);
    default:
      return false;
  }
}

export function equalIdSets(selected: string[], expected: string[]): boolean {
  return selected.length === expected.length &&
    selected.every((id) => expected.includes(id)) &&
    expected.every((id) => selected.includes(id));
}

export function isCorrectOrdering(selected: string[], expected: string[]): boolean {
  return selected.length === expected.length &&
    selected.every((id, index) => id === expected[index]);
}

export function isCorrectMatching(
  selected: Record<string, string>,
  activity: MatchingActivity,
): boolean {
  const selectedPairs = Object.entries(selected);
  const expected = activity.correctPairs;
  return selectedPairs.length === activity.leftItems.length &&
    expected.length === activity.leftItems.length &&
    expected.every((pair) => selected[pair.leftId] === pair.rightId) &&
    (activity.pairingPolicy === 'right_reuse_allowed' ||
      (activity.pairingPolicy === 'one_to_one' &&
        new Set(selectedPairs.map(([, rightId]) => rightId)).size === selectedPairs.length));
}
