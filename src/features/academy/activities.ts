import type {
  AcademyContentPack,
  FeedbackSpec,
  LocalizedText,
  ReviewableContent,
} from './types';

export interface ActivityBase extends ReviewableContent {
  id: string;
  prompt: LocalizedText;
  instructions?: LocalizedText;
  accessibleLabels?: LocalizedText;
  feedback: LocalizedText;
  feedbackSpec?: FeedbackSpec;
  glossaryTermIds?: string[];
  objectiveIds?: string[];
  hint?: LocalizedText;
}

export interface ActivityRetryPolicy {
  allowRetry: boolean;
}

export interface ActivityOptionFeedback {
  optionId: string;
  explanation: LocalizedText;
}

export type MatchingPairingPolicy = 'one_to_one' | 'right_reuse_allowed';

export interface McqActivity extends ActivityBase {
  type: 'mcq';
  retryPolicy?: ActivityRetryPolicy;
  options: Array<{ id: string; text: LocalizedText }>;
  correctOptionId: string;
  optionFeedback?: ActivityOptionFeedback[];
}

export interface TrueFalseActivity extends ActivityBase {
  type: 'true_false';
  retryPolicy?: ActivityRetryPolicy;
  correctAnswer: boolean;
  trueLabel: LocalizedText;
  falseLabel: LocalizedText;
}

export interface MultiSelectActivity extends ActivityBase {
  type: 'multi_select';
  retryPolicy?: ActivityRetryPolicy;
  options: Array<{ id: string; text: LocalizedText }>;
  correctOptionIds: string[];
  minimumSelections?: number;
  maximumSelections?: number;
  optionFeedback?: ActivityOptionFeedback[];
}

export interface OrderingActivity extends ActivityBase {
  type: 'ordering';
  retryPolicy?: ActivityRetryPolicy;
  items: Array<{ id: string; text: LocalizedText }>;
  correctOrder: string[];
}

export interface MatchingActivity extends ActivityBase {
  type: 'matching';
  retryPolicy?: ActivityRetryPolicy;
  pairingPolicy?: MatchingPairingPolicy;
  leftItems: Array<{ id: string; text: LocalizedText }>;
  rightItems: Array<{ id: string; text: LocalizedText }>;
  correctPairs: Array<{ leftId: string; rightId: string }>;
}

export interface ConstructedRecallActivity extends ActivityBase {
  type: 'constructed_recall';
  modelAnswer: LocalizedText;
  comparisonGuidance?: LocalizedText;
  reflectionPrompt?: LocalizedText;
}

export interface ScenarioBranch {
  id: string;
  label: LocalizedText;
  outcomeText: LocalizedText;
  nextBranchId?: string;
}

export interface ScenarioChoice {
  id: string;
  text: LocalizedText;
  feedback: FeedbackSpec;
  nextNodeId: string;
}

export interface ScenarioTerminal {
  state: 'completed' | 'not_completed';
  debrief: LocalizedText;
}

export interface ScenarioNode {
  id: string;
  text: LocalizedText;
  choices: ScenarioChoice[];
  terminal?: ScenarioTerminal;
}

export interface ScenarioBranchActivity extends ActivityBase {
  type: 'scenario_branch';
  retryPolicy?: ActivityRetryPolicy;
  scenarioLabel: LocalizedText;
  branches: ScenarioBranch[];
  initialBranchId: string;
  terminalBranchIds: string[];
  fictionalCase?: boolean;
  nodes?: ScenarioNode[];
  initialNodeId?: string;
}

export type HotspotNormalizedPoint = {
  x: number;
  y: number;
};

export type HotspotGeometry =
  | {
      type: 'circle';
      cx: number;
      cy: number;
      radius: number;
    }
  | {
      type: 'polygon';
      points: HotspotNormalizedPoint[];
    };

export interface ImageHotspotTarget {
  id: string;
  label: LocalizedText;
  geometry: HotspotGeometry;
  correct: boolean;
  correctFeedback?: LocalizedText;
  incorrectFeedback?: LocalizedText;
}

export interface ImageHotspotActivity extends ActivityBase {
  type: 'image_hotspot';
  retryPolicy?: ActivityRetryPolicy;
  assetReference: string;
  altText: LocalizedText;
  sceneDescription?: LocalizedText;
  correctTargetIds: string[];
  targets: ImageHotspotTarget[];
}

export type AcademyActivity =
  | McqActivity
  | TrueFalseActivity
  | MultiSelectActivity
  | OrderingActivity
  | MatchingActivity
  | ConstructedRecallActivity
  | ScenarioBranchActivity
  | ImageHotspotActivity;

// Activity types that require a graded 'correct' outcome before a lesson can be
// marked completed. Participation-only types (constructed_recall, scenario_branch)
// record ungraded participation and must not satisfy a graded completion
// requirement.
//
// This function is exhaustive over AcademyActivity['type']: any newly added
// activity type must be explicitly classified here, otherwise TypeScript reports
// an error at the `default` branch. Unknown types are treated conservatively as
// participation-only so they can never falsely satisfy a graded requirement.
export function isGradedActivityType(activityType: AcademyActivity['type']): boolean {
  switch (activityType) {
    case 'mcq':
    case 'true_false':
    case 'multi_select':
    case 'ordering':
    case 'matching':
    case 'image_hotspot':
      return true;
    case 'constructed_recall':
    case 'scenario_branch':
      return false;
    default: {
      const _exhaustive: never = activityType;
      return false;
    }
  }
}

/**
 * Derives the complete set of published activities belonging to a lesson,
 * directly from the canonical content pack. This is the authoritative source
 * for lesson-completion requirements: the store uses it instead of trusting
 * any caller-supplied activity list.
 *
 * The filter mirrors `filterActiveAcademyContent` in validation.ts so that the
 * store and the reader derive the same required-activity set. Activities that
 * are unpublished, image_hotspot (excluded from the active pack), or not
 * referenced by the lesson are excluded.
 */
export function getLessonPublishedActivities(
  pack: AcademyContentPack,
  lessonId: string,
): AcademyActivity[] {
  const lesson = pack.lessons.find((item) => item.id === lessonId);
  if (!lesson) return [];
  const lessonActivityIds = new Set(lesson.activityIds);
  return pack.activities.filter(
    (item) =>
      lessonActivityIds.has(item.id) &&
      item.status === 'published' &&
      item.type !== 'image_hotspot',
  );
}
