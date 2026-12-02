# SANAD Academy - Batch 8 Activity Semantics Report

## Outcome

Batch 8 makes matching policy, retry authorization, and optional per-option explanations explicit in the typed Academy content contract. The published-only loader remains unchanged and continues validating the complete pack before filtering. The five non-scenario renderers now consume these semantics; no scenario interaction was added.

## Repository baseline and preservation

| Check | Initial | Final |
|---|---|---|
| Branch | `migration/aes-guardian` | `migration/aes-guardian` |
| HEAD | `490a302c3263c04d686ac85d0c96cc59220884ba` | `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Worktree status | 597 porcelain entries: 93 modified, 1 deleted, 503 untracked; 0 staged | See final status below; no staged changes |

The worktree was already substantially dirty, with generated Android/Gradle state and extensive unrelated changes. All existing content and reports were preserved. No Git state-changing operation was performed.

## Inspected files

Inspected the Batch 5 contracts, validators and learner loader (`activities.ts`, `types.ts`, `validation.ts`, `loader.ts`); the Batch 6 reader/navigation and their tests; Batch 7 shared shell, activity renderers, utility functions and synthetic fixtures; the Academy content tests; FR/EN/AR localization; and the Batch 5, Batch 6 and Batch 7 reports. Source code and current consumers were checked independently of prior report claims.

## Files changed and created

**Modified:**

- `src/features/academy/activities.ts` — additive typed matching, retry and option-feedback fields.
- `src/features/academy/validation.ts` — retry, matching-policy, correct-pair and option-feedback publication validation.
- `src/features/academy/activities/activity-utils.ts` — renderer-side shape guards and policy-aware correctness.
- `src/features/academy/activities/ActivityShell.tsx` — retry authorization, reset callback and pairing instructions.
- `src/features/academy/activities/ActivityOptionFeedback.tsx` — selected-option explanation presentation.
- `src/features/academy/activities/McqActivityRenderer.tsx`
- `src/features/academy/activities/MultiSelectActivityRenderer.tsx`
- `src/features/academy/activities/TrueFalseActivityRenderer.tsx`
- `src/features/academy/activities/OrderingActivityRenderer.tsx`
- `src/features/academy/activities/MatchingActivityRenderer.tsx`
- `src/features/academy/__tests__/academy-content.test.ts`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `src/localization/index.ts` — retry and matching-policy instructions in French, English and Arabic.

**Created:**

- `docs/SANAD_ACADEMY_BATCH_8_ACTIVITY_SEMANTICS_REPORT.md`

The Academy source and test files were already part of the untracked Academy worktree at preflight. Existing staged and unstaged changes were not staged, committed, or reverted.

## Exact contract additions and compatibility

`src/features/academy/activities.ts` now defines:

```ts
export interface ActivityRetryPolicy {
  allowRetry: boolean;
}

export interface ActivityOptionFeedback {
  optionId: string;
  explanation: LocalizedText;
}

export type MatchingPairingPolicy = 'one_to_one' | 'right_reuse_allowed';
```

`retryPolicy?: ActivityRetryPolicy` is added to MCQ, true/false, multi-select, ordering and matching. Missing policy means retry is disabled. `optionFeedback?: ActivityOptionFeedback[]` is added only to MCQ and multi-select. Explanations are keyed by stable `optionId`, not translated text or array position.

`pairingPolicy?: MatchingPairingPolicy` is added to matching. It is optional at the TypeScript level so existing draft fixtures and draft content remain compatible, but approved/published matching content must set a recognized value. No legacy content is automatically assigned a pairing meaning. Existing activity IDs and all other fields are retained.

## Matching validation and learner interaction

The validator rejects missing or invalid pairing policies on approved/published matching activities; empty or duplicate item IDs; empty matching sides; unknown references; duplicate left-side mappings; and any correct-pair set that does not cover every left item exactly once. `one_to_one` rejects reused correct right items. `right_reuse_allowed` permits them. A policy-less draft can remain valid when its left-side mappings are complete, but has no inferred reuse semantics and cannot be published.

The matching renderer displays a localized explanation of the selected rule. In `one_to_one`, an option already assigned to another left item is disabled; the current left item's own assignment remains selectable, so learners can change a pair and release the old right-side option. `right_reuse_allowed` permits using the same right option for multiple left items. Both policies require one selected right item for every left item before submission. Policy identifiers are not displayed.

## Retry and per-option feedback behavior

Retry is available only after an activity has been submitted and only when `retryPolicy.allowRetry === true`. Pressing retry clears the submitted result and resets that renderer's temporary selection (including ordering back to its original supplied order). The learner must submit again for a new result. Missing or false policy shows no retry control, even if retry guidance exists. No attempt count/history is kept; state is component-local and is lost on unmount.

The validator checks each supplied option-feedback record for a stable, unique option ID that exists in the activity. Approved/published records require a non-empty FR/EN/AR explanation. Draft records may keep incomplete localized text but malformed records and unknown IDs are rejected. The renderer reveals explanations only after submission and only for selected options, alongside the selected option's localized label. Nothing is shown before submission, and explanations for unselected options are never exposed. The existing activity-level localized feedback and `FeedbackSpec` remain supported and retain their prior meaning; activity-level distractor explanation is not treated as option-specific feedback.

## Published-content boundary and safety

`loadBundledAcademy()` and `loadPublishedAcademyContent()` were not weakened or expanded. They validate before filtering; invalid published policy or explanation data fails through the existing Academy content load error path. Learner routes continue to receive published content only. Renderer-side checks also fail closed for malformed/missing localized data. Scenario activities remain unsupported. No draft/author-preview route or loader was added.

## Verification

| Command | Result |
|---|---|
| `npm test -- --runInBand src/features/academy/screens/__tests__/academy-screens.test.tsx src/features/academy/__tests__/academy-content.test.ts src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx` | Passed: 4 suites, 85 tests |
| `npm run typecheck` | Passed (`tsc --noEmit`, exit code 0) |
| `git diff --check` | Passed (exit code 0; Git emitted existing line-ending warnings for unrelated files) |

Coverage includes both matching policies and their validation/selection rules; missing published policy; incomplete, duplicate, and unknown pairings; legacy policy-less draft compatibility; malformed retry policy; unknown and incompletely localized option feedback; no pre-submit disclosure; selected-only feedback; retry disabled by default and by explicit false; authorized retry/reset/resubmission; unmount state loss; all five activity types; scenario deferral; published-content filtering; and Academy navigation/security regressions.

## Remaining limitations and exclusions

The existing model has no per-option retry policy or attempt limits; neither is introduced. Activity-level distractor feedback remains activity-wide. Scenario branching remains deferred. No real AES/clinical teaching content, clinical recommendations, PFE data, persistence, SQLite change, migration, dependency, Android build, or device acceptance claim was introduced.

## Final repository state

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0d96cc59220884ba`
- Worktree status: 598 porcelain entries (93 modified, 1 deleted, 504 untracked).
- Staged files: 0; 94 tracked files remain unstaged.
- No files were staged or committed; existing worktree changes and prior reports were preserved.
