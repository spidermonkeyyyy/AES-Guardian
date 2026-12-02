# SANAD Functional Enhancement Wave 1

## Ranked opportunities

1. **Keep notification reads and actions bound to the active identity — selected.** `NotificationCentreScreen.loadData` awaited recipient-scoped list and unread-count queries but published their results without checking whether the user/role had changed. Likewise, a notification tap revalidated ownership in the resolver but did not recheck active identity after the asynchronous resolution and before dispatching navigation or marking the item read. Delayed local SQLite work could therefore publish an old feed over the new role’s feed or dispatch an action resolved under the previous role. Deterministic deferred-query regression tests now cover these paths.
2. **Improve interrupted declaration-draft continuity.** `DeclarationFormScreen.tsx` persists explicitly when the user saves and automatically on a step transition; fields are otherwise held in screen state. A process interruption before a save/transition can lose recent edits. A follow-up should define the local checkpoint cadence and failure UX before changing persistence timing, so incomplete or sensitive drafts are not created unexpectedly.
3. **Make CAPA target-date triage more direct.** `PreventionActionRegisterScreen.tsx` displays `target_date` and filters by status, type, and contributing factor, but has no target-date grouping/filter. A local due-date view could help quality staff review actions without changing the state machine; before implementation, confirm whether “due soon” or “past due” labels are permitted and how completed/cancelled actions should be treated.

The notification identity race was selected because it was directly evidenced in current code, violated the screen’s existing recipient-scoping and role-boundary intent, was low-risk to fix without schema/business-rule changes, and had deterministic regression tests. The declaration and CAPA candidates are recommendations only; neither was changed. The known declaration-reference-prefix test discrepancy remains a separate outstanding issue: its search semantics were not changed, its fixture was not altered, and that test was not rerun in this task.

## Implemented batch

The notification centre now:

- Tags each loaded feed with its owning user and role and does not render that feed for another active identity while the next feed is loading.
- Discards stale query results, errors, and completion-state updates unless the response still belongs to the newest request and the same authenticated role/user context.
- Retains the last feed for its original identity, while keeping it hidden from a different active identity if that identity’s load fails; when no feed for the current identity is available, the existing localized load error/retry state is shown.
- Revalidates the active authenticated user and role after asynchronous notification resolution and before dispatch. If identity changes during resolution, navigation and the read mutation are both suppressed; the existing database mutation remains recipient-scoped.
- Prevents a completion callback bound to a previous identity from starting a stale refresh that would supersede the current identity’s in-flight feed request.

The existing recipient-scoped SQLite queries, resolver authorization, role permissions, notification read semantics, navigation routes, and state machines remain authoritative and unchanged. No new UI strings, dependencies, cloud behavior, or persisted data were added.

## Files changed

- `src/features/aes-guardian/screens/NotificationCentreScreen.tsx` — identity-bound request/result handling, feed ownership gating, and post-resolution identity validation.
- `src/features/aes-guardian/__tests__/notification-centre.test.tsx` — tests for late old-identity feed responses, feed hiding while a new identity loads, role changes during notification resolution, and old read-operation completion after a role switch.
- `docs/research/functional-enhancements/SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1_REPORT.md` — this report.

**Pre-existing worktree edits:** The screen and test file were already modified before this task (including the existing AlertDialog confirmation work). Those changes were inspected and retained; the functional changes above were applied to the current worktree rather than replacing those edits. No other application file was edited by this enhancement.

## Validation and limitations

- The new deferred-query tests cover late feed results, identity changes during navigation resolution and read completion, and hiding the prior feed while a new identity loads. All four pass with the implementation; the pre-existing loading presentation remains intact.
- Focused Jest regression run: 4 suites passed, 144 tests passed (`notification-centre.test.tsx`, `notification-workflow.test.ts`, `notification-workflow-hardening.test.ts`, and `notifications.test.ts`).
- `npm run typecheck`: passed.
- Targeted ESLint on the changed screen and test: 0 errors, 14 warnings. Warnings are existing explicit `any` and unused-symbol warnings in these files; no warning was introduced by the new code.
- `git diff --check`: passed. Git emitted existing LF-to-CRLF working-copy warnings for tracked Android build artifacts; those files were not edited by this task.
- No Android build, emulator/device testing, screen-reader/TalkBack, or visual acceptance was performed.

The Jest run emitted pre-existing React Native `act(...)`/animation warnings. The previously documented declaration-list reference-prefix assertion failure was left untouched and remains unresolved pending a separate decision on the intended search contract.

## Repository preservation

| State | Before changes | Final |
|---|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` | Same |
| Branch | `migration/aes-guardian` | `migration/aes-guardian` |
| HEAD | `31b5582f113f86b4e609eb292d80d038b2bc5d9a` | `31b5582f113f86b4e609eb292d80d038b2bc5d9a` |
| Porcelain-v2 entries | 693 existing paths | All 693 baseline paths retained; this report is the only new path |

Baseline porcelain-v2 status was saved to `C:\Users\User\AppData\Local\Temp\sanad-wave1-baseline.txt`; final status was compared against it by path and status code. The two already-dirty implementation/test paths remain modified, with only their working-tree contents extended for this batch. No pre-existing staged, modified, deleted, or untracked path was removed or reverted. No Git staging/ref operation, Android build, cleanup, or dependency change was performed.

**Next recommended batch:** evaluate interruption-safe declaration draft checkpointing, first deciding when a partially completed form becomes a persisted local draft and how save failures are communicated. Keep the known search-contract discrepancy separate.
