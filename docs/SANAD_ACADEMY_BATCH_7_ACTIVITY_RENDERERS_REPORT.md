# SANAD Academy - Batch 7 Activity Renderers Report

## Outcome

Batch 7 adds five temporary, learner-facing formative activity renderers to the Batch 6 lesson reader: MCQ, true/false, multi-select, ordering, and matching. Activities are resolved from the validated published-only Academy pack. Scenario activities remain unavailable. No learner attempts or progress are stored.

## Repository baseline and preservation

| Check | Initial | Final |
|---|---|---|
| Branch | `migration/aes-guardian` | `migration/aes-guardian` |
| HEAD | `490a302c3263c04d686ac85d0d96cc59220884ba` | `490a302c3263c04d686ac85d0d96cc59220884ba` |
| Worktree status | 596 porcelain entries: 93 modified, 1 deleted, 502 untracked; 0 staged | 597 porcelain entries: 93 modified, 1 deleted, 503 untracked; 0 staged |

The existing branch remains one commit ahead of its upstream. The checkout already contained extensive unrelated tracked modifications, deletions, untracked work, and generated Android/Gradle state. These were preserved. New activity source files remain unstaged under the pre-existing untracked Academy feature tree; this report is the additional untracked report. No Git state-changing operation was run.

## Inspected files

Inspected the Batch 5 activity contracts, content types, learner loader and validation (`src/features/academy/activities.ts`, `types.ts`, `loader.ts`, `validation.ts`), Academy exports/content pack/tests, the Batch 5 and Batch 6 reports, the Batch 6 lesson reader and Academy screens tests, `usePublishedAcademy.ts`, navigation/security tests, localization definitions and dictionaries, `AppText`, `AesButton`, theme palette usage, and feature exports.

## Files changed and created

**Modified:**

- `src/features/academy/screens/AcademyLessonReaderScreen.tsx` — resolves lesson activity IDs in content order from the published loader pack; shows a generic unavailable state for missing or unpublished references.
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` — synthetic non-clinical activity fixtures and reader/interaction coverage.
- `src/localization/index.ts` — French, English, and Arabic activity UI labels, instructions, submission results, matching and ordering controls, and unavailable states.

**Created:**

- `src/features/academy/activities/activity-utils.ts` — locale and shape guards, set/order/matching evaluators.
- `src/features/academy/activities/ActivityShell.tsx` — shared prompt, instructions, submit action, selection constraints, and post-submit feedback.
- `src/features/academy/activities/ActivityChoice.tsx` — accessible selection control.
- `src/features/academy/activities/AcademyActivityRenderer.tsx` — typed dispatcher and safe unsupported/malformed state.
- `src/features/academy/activities/McqActivityRenderer.tsx`
- `src/features/academy/activities/TrueFalseActivityRenderer.tsx`
- `src/features/academy/activities/MultiSelectActivityRenderer.tsx`
- `src/features/academy/activities/OrderingActivityRenderer.tsx`
- `src/features/academy/activities/MatchingActivityRenderer.tsx`
- `docs/SANAD_ACADEMY_BATCH_7_ACTIVITY_RENDERERS_REPORT.md`

## Renderer behavior and contract compatibility

The existing six activity contracts and loader boundary were not changed. The dispatcher uses the activity discriminant to select one renderer for each of the five supported types; `scenario_branch` never reaches an interactive renderer. Each renderer owns temporary local selection state; no activity definition is mutated and state is isolated by its component instance.

- **MCQ:** shows localized prompt/options, allows one selection, and reveals correctness and feedback only after explicit submission.
- **True/false:** uses the contract’s localized true/false labels and requires explicit submission.
- **Multi-select:** supports toggling multiple options, enforces declared minimum/maximum counts, displays a localized selection hint/range when relevant, and compares the selected set with the contract answer set.
- **Ordering:** starts in supplied item order and uses labeled, tap-based move-up/move-down controls; correctness is evaluated against `correctOrder`.
- **Matching:** each left item receives an accessible set of right-side choices; users can change each pairing before submission, and selected pairs are compared with `correctPairs`. Right-side reuse is permitted because the contract does not prohibit it.

The learner sees only activities referenced by the published lesson and returned as published by the validated loader. Missing/unpublished references, unsupported scenarios, malformed renderer data, and missing locale fields fail closed with localized unavailable/load-error states; they do not render answer keys or internal validation messages. No drafts or withdrawn activities are exposed.

**Contract limitations identified:** the validator checks matching pair references but does not require full left-side coverage, unique left-side mappings, or define whether right-side reuse is allowed. The renderer therefore rejects incomplete/duplicate-left mappings as unavailable, requires one selected pair per left item, and permits right-side reuse; these assumptions are isolated to the UI and do not alter the schema. `FeedbackSpec.distractorExplanation` is one activity-level localized explanation, not a per-option mapping, so it is shown only after an incorrect submission and is not represented as option-specific. The current contract contains retry guidance text but no retry permission/attempt policy; accordingly, the renderer does not offer a retry action. The existing optional `hint` and `accessibleLabels` fields have no defined presentation semantics in this batch and are not exposed.

## Submission, feedback, localization, and accessibility

Submission is explicit; selections are locked after the result is shown. No retries are offered because the contract has no retry authorization field. After submission, the renderer shows a localized correctness result, the existing localized `feedback`, and only supplied localized structured feedback. Distractor explanation appears only after an incorrect response. No score, clinical competence claim, persistence, or attempt history is created.

Content strings are selected by the active FR/EN/AR locale with no French fallback. Controls expose labels, roles, and selected/disabled states; ordering controls have visible localized labels and do not rely on dragging. Matching options are named with both sides of the prospective pair. Submission feedback is placed in a single alert region after submission rather than announcing the entire lesson. Activity cards and long feedback remain within the lesson scroll view. Selection and move controls have practical minimum 48dp touch targets. Arabic RTL text alignment follows existing Academy direction helpers. Tests do not constitute physical TalkBack or 200% font-scale device acceptance.

## Verification

| Command | Result |
|---|---|
| `npm test -- --runInBand src/features/academy/screens/__tests__/academy-screens.test.tsx src/features/academy/__tests__/academy-content.test.ts src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx` | Passed: 4 suites, 71 tests |
| `npm run typecheck` | Passed (`tsc --noEmit`, exit code 0) |
| `git diff --check` | Passed (exit code 0; Git reported existing line-ending warnings for unrelated files) |

Synthetic tests cover all five renderers; selection changes; explicit submission; answer/feedback non-disclosure before submission; correctness and localized feedback; incorrect-only distractor explanation; selection limits; accessible ordering and matching controls; pair changes; Arabic content/direction; long feedback in the scrollable reader; missing activity references; malformed matching data; scenario deferral; draft/withdrawn filtering; lesson activity ordering; existing content validation; and guest navigation/security regressions.

## Deferred work and exclusions

Scenario graph interaction and its branching/accessibility/content review remain deferred. A later content-contract decision should define matching completeness and one-to-one semantics if desired, per-option distractor feedback if required, and explicit retry permission/attempt policy. No real AES/clinical teaching content, clinical recommendations, PFE questions or research data were added. No persistence, SQLite change, migration, dependency, Android build, or device acceptance claim was introduced. Existing reports and worktree changes were preserved; no files were staged or committed.
