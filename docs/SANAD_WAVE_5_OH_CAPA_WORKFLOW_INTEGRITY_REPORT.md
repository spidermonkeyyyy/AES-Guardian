# SANAD Wave 5 — OH and CAPA Workflow Integrity

## Existing workflow contracts and demonstrated gaps

- Occupational-health coordination is created by `admin_reviewer`, acknowledged and followed up by `oh_professional`, and completed only after acknowledgement. An admin may cancel a pending coordination only when they created it. Follow-up events are associated with a coordination; recording `follow_up_completed` also completes it. Creation, milestones, acknowledgement, and completion notify the existing intended recipients.
- CAPA creation is quality-staff-only and already uses durable operation IDs plus a transaction for the action, creation audit, notification, and operation commit. Its established transitions remain `proposed → in_progress → completed|cancelled` and `in_progress → completed|cancelled`; completion requires a note.
- Inspection found OH role/state reads outside the mutation transaction, unconditional state updates without affected-row checks, cancellation without enforcing the documented creator requirement, and follow-up recording permitted before acknowledgement despite the workflow UI/state progression. OH audit calls ran after persistence as separate best-effort writes, so their history could disagree with the committed operation. CAPA status transitions likewise validated a pre-transaction snapshot and updated without a status predicate or affected-row check. Follow-up event ordering had no final tie-breaker.
- CAPA creation already normalized fields and used `parseIsoDate` for strict calendar-date validation in the Wave 5 starting worktree; that behavior was retained.

## Changes and integrity guarantees

- OH mutations now validate the active caller’s persisted role inside the SQLite transaction. Coordination/declaration state is re-read there; transitions use expected-state predicates and require exactly one affected row. Cancellation additionally verifies the creating admin. Follow-up events require an acknowledged coordination, validate date-only values or valid ISO timestamps at the persistence boundary, and roll back with the completion update if that update is stale.
- OH audit events for creation, acknowledgement, follow-up, completion, and cancellation are written in the same transaction as their state/event changes. The OH screens no longer issue separate audit writes after success. Existing notification recipients, event types, translation keys, idempotency keys, and SQLite storage remain unchanged and transactional.
- CAPA status updates now revalidate the caller and current action within the transaction, check the established transition and completion-note requirements against that state, update only the expected prior status, and reject zero-row updates before audit or notification insertion. The status, completion metadata, audit event, and existing notification are atomic. A missing post-commit readback is now an explicit error rather than a non-null assertion.
- OH detail timeline ordering now resolves equal event dates and timestamps by event ID. The follow-up form rechecks the current role context immediately before persistence and suppresses stale-context success feedback. Persistence errors shown by the OH creation/follow-up forms use existing localized generic recovery text rather than raw database errors or identifiers.
- Role boundaries and existing data projections are unchanged: `tech_admin` remains excluded from clinical OH operations; CAPA write access remains quality-staff-only; quality-facing CAPA views remain separate from OH follow-up detail. No OH-to-CAPA relationship or automatic conversion was added.

## Regression coverage

Added or extended coverage for competing OH acknowledgements and CAPA transitions, atomic history/notification counts, rollback on OH audit failure, cancellation by a non-creator admin, invalid caller identities, follow-up before acknowledgement, invalid calendar dates, stable event ordering, and localized generic recovery errors. Existing database-backed lifecycle, transaction-failure, role-boundary, notification, detail/register, and workspace tests remain in place.

## Validation results

| Command | Result |
|---|---|
| `npm test -- --runInBand --silent` | **Pass**, 66 suites, 1,390 tests |
| `npm test -- --runInBand --silent src/features/aes-guardian/__tests__/oh-coordination-workflow.test.ts src/core/database/__tests__/notification-workflow-hardening.test.ts src/features/aes-guardian/__tests__/prevention-action-workflow.test.ts src/features/aes-guardian/__tests__/oh-coordination-detail-screen.test.tsx src/features/aes-guardian/__tests__/capa-workflow-integration.test.tsx src/features/aes-guardian/__tests__/workspace-integration.test.ts` | **Pass**, 6 suites, 170 tests |
| `npm test -- --runInBand --silent src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts src/features/aes-guardian/__tests__/oh-coordination-batch6-acceptance.test.tsx src/features/aes-guardian/__tests__/prevention-action-create-ui.test.tsx src/features/aes-guardian/__tests__/prevention-action-detail-ui.test.tsx src/features/aes-guardian/__tests__/prevention-action-register-ui.test.tsx` | **Pass**, 5 suites, 142 tests |
| `npm run typecheck` | **Pass** |
| Targeted `npx eslint` on the changed database, audit, OH screens, and OH/CAPA tests | **Pass**, 0 errors and 83 warnings; warnings are existing unused imports/`any` findings in these worktree files |
| `git diff --check` | **Pass**; Git emitted a line-ending notice for the pre-existing `src/features/aes-guardian/prevention-date-format.ts` worktree change |

One earlier full-suite run had a single failure in the unrelated declaration-list search test (65/66 suites); that test passed alone (9 tests), and the subsequent full-suite run passed all 66 suites and 1,390 tests. No unrelated test change was made to address the transient failure.

## Limitations and repository preservation

- SQLite and its audit history remain device-local and mutable; this work does not claim legally immutable audit records.
- No device or Android acceptance was performed. No Android build or generated Android artifact change was made.
- Baseline branch and HEAD were `migration/aes-guardian` and `490a302c3263c04d686ac85d0c96cc59220884ba`. Baseline `git status --porcelain=v2 --untracked-files=all` contained 680 paths (28 tracked modifications and 652 untracked paths). Final status contains 687 paths (34 tracked modifications and 653 untracked paths): all 680 baseline paths remain, six previously clean tracked paths became modified, and this report is the only newly untracked path. No baseline paths were missing. Existing Wave 4 and other reports were preserved.
- No staging, commit, push, fetch, branch switch, reset, clean, or stash operation was performed.
