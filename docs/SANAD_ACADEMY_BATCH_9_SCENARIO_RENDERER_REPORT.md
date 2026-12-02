# SANAD Academy Batch 9 — Scenario Renderer Report

## Result

Implemented a learner-facing renderer for the existing published `scenario_branch` graph contract. It starts at the validated entry node, preserves authored choice order, requires explicit confirmation, follows the selected choice's stable `nextNodeId`, and shows only the traversed path and terminal debrief. Scenario interpretation remains neutral: the renderer does not infer a correct branch, score, pass/fail result, or clinical competence.

## Repository state

| State | Branch | HEAD | Worktree |
|---|---|---|---|
| Initial | `migration/aes-guardian` | `490a302c3263c04d686ac85d0d96cc59220884ba` | 598 porcelain entries: 0 staged, 94 tracked unstaged (93 modified, 1 deleted), 504 untracked |
| Final | `migration/aes-guardian` | `490a302c3263c04d686ac85d0d96cc59220884ba` | 599 porcelain entries: 0 staged, 94 tracked unstaged (93 modified, 1 deleted), 505 untracked |

The worktree was already substantially modified before this batch, including generated Android/Gradle state. Those changes were preserved. No files were staged or committed, and no Git state-changing operation was performed.

## Inspected and changed files

Preflight inspected the existing Batch 5–8 reports, activity contracts, graph and publication validation, published-only loader, dispatcher, shared activity shell, five renderers and utilities, lesson reader, Academy tests, and FR/EN/AR localization.

Batch 9 changed:

- `src/features/academy/activities.ts` — adds optional scenario retry authorization using the existing `ActivityRetryPolicy`.
- `src/features/academy/validation.ts` — validates a supplied retry policy for scenarios as well as other activities; omission remains valid.
- `src/features/academy/activities/activity-utils.ts` — adds a fail-closed runtime guard for localized scenario graph structure, unique IDs, destinations, reachability, terminal nodes, and cycles.
- `src/features/academy/activities/AcademyActivityRenderer.tsx` — dispatches validated scenarios and uses the existing localized unavailable state when runtime validation fails.
- `src/features/academy/activities/ScenarioBranchActivityRenderer.tsx` — new scenario learner renderer.
- `src/localization/index.ts` — adds FR/EN/AR scenario instructions, step, confirmation, completion, and review labels.
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` — adds synthetic branching, disclosure, confirmation, stale/double-tap, localization/RTL, retry, and fail-closed coverage; verifies reader ordering and draft/withdrawn isolation.
- `src/features/academy/__tests__/academy-content.test.ts` — covers optional scenario retry-policy validation.
- `docs/SANAD_ACADEMY_BATCH_9_SCENARIO_RENDERER_REPORT.md` — this report.

The lesson reader required no source change: its existing published activity lookup and ordered dispatcher integration already render the new type without altering activity order.

## Contract and interaction

The renderer consumes `ScenarioBranchActivity.nodes`, `initialNodeId`, each node's `text` and authored `choices`, the choice's `id`, localized `text`, `feedback`, and `nextNodeId`, and a terminal node's localized `debrief`. It does not introduce another scenario model or navigate by array position or translated text.

The learner sees only the current node and its choices. Selecting a choice does not advance or reveal feedback; the localized confirmation button follows exactly that selected edge. Choice feedback is displayed after confirmation at the destination. A terminal node displays its debrief and neutral completion state. Reviewing a completed scenario displays only the traversed nodes and choices; unvisited branches are never disclosed. Repeated or stale confirmation/choice events cannot advance from an old node.

The actual Batch 8 contract did not include `retryPolicy` on `ScenarioBranchActivity`, despite this batch requiring scenario retry to obey it. The smallest additive fix was to use the established optional `ActivityRetryPolicy` type on scenarios. Missing policy and explicit `allowRetry: false` both disable retry; only `allowRetry: true` shows restart, and only after terminal completion. Restart clears selection, visited path, transition feedback, and review state. All state is component-local and discarded on unmount. Validation does not require the optional policy, preserving existing content compatibility, but rejects malformed supplied values.

The scenario runtime guard and unchanged published-only loader prevent malformed or non-published content from being rendered. A runtime-invalid graph displays the existing localized unavailable message rather than guessing a destination. FR/EN/AR UI strings and scenario content are read for the selected locale without French fallback. Choice controls expose radio roles and selected state; confirmation, review, retry, completion, and step context have accessible labels/roles. Text direction uses the application's LTR/RTL layout helpers.

## Verification

- `npm test -- --runInBand --silent src/features/academy src/navigation src/core/auth/__tests__` — **passed**, 8 suites, 146 tests.
- `npm run typecheck` — **passed** (`tsc --noEmit`).
- `git diff --check` — **passed**. Git emitted existing line-ending warnings for unrelated `src/components/AppText.tsx` and `src/features/aes-guardian/prevention-date-format.ts`; no whitespace errors were reported.
- No Android build or device test was run.

## Limitations and exclusions

No clinical or PFE content was added. The existing contract does not define branch correctness, so no correct/incorrect or safe/unsafe interpretation is displayed. The existing publication/review validation remains the approval boundary; this batch did not weaken or redesign it. There is no persistent progress, attempt history, analytics, or learner data. Device-level accessibility acceptance is not claimed.

No dependency, database, migration, Android, or unrelated application change was introduced. No Batch 10 work was started.

## Final verification

Final verification after report creation confirmed branch `migration/aes-guardian`, unchanged HEAD `490a302c3263c04d686ac85d0d96cc59220884ba`, 599 porcelain entries, 0 staged, 94 tracked unstaged, 505 untracked, and 1 deleted. The report exists at the requested path. No changes were staged or committed.
