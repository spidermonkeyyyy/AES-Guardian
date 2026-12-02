# SANAD Wave 9 — Integration Closure & File-Backed Persistence Acceptance

## Disposition

**PASS WITH LIMITATIONS — Functional integration closed subject to the limitations below.**

Wave 9 verified close/reopen persistence on a temporary file-backed SQLite database, migration failure rollback and retry, and the already established connected workflow/authorization/transaction guarantees. It also fixed one confirmed role-boundary defect: OH professionals could read declaration review and correction-response histories through APIs that bypassed the coordination-scoped declaration reader. No schema or workflow-state-machine change was made.

The file-backed test covers representative persisted records and relations, not every lifecycle operation. Wave 8 and existing focused suites provide the complementary connected in-memory SQLite and transaction coverage. Remaining work belongs to the separately planned UI/accessibility/localization/RTL acceptance phase, followed by Android build/install/device acceptance and final release review.

## Baseline and preservation

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Baseline: complete `git status --porcelain=v2 --untracked-files=all` captured before editing; 702 entries.
- The final comparison retained all 702 baseline paths with the same porcelain-v2 status. The pre-existing modified `src/core/database/AesGuardianDatabase.ts` remained modified; Wave 9 made only the documented, focused authorization change in that file.
- Relative to the baseline, Wave 9 added a modification to `src/core/database/NativeSQLiteAdapter.ts` and added the test and this report. No baseline path was removed, renamed, or reverted.

## Persistence acceptance and coverage map

The existing adapter used Node's built-in `node:sqlite` `DatabaseSync` and supported `close()`, but always opened `:memory:`. Its constructor now accepts an optional database filename while retaining `:memory:` as the default. Tests use an isolated OS temporary directory, the production `AesGuardianDatabase.initialize()` migration path, and deterministic cleanup; no dependency or database abstraction was added.

| Journey / persistence boundary | Production path exercised | Wave 9 file-backed result |
|---|---|---|
| Declaration, review, correction | `createDraft` → `submitDeclaration` → `createAdministrativeReview` → `createCorrectionResponse`; reload declaration and review history | Ownership/status and correction response remain linked after close/reopen; latest declaration is `resubmitted`. |
| OH coordination | `createOhCoordination` → `acknowledgeOhCoordination` → `createOhFollowUpEvent`; reload coordination and events | Coordination state, assigned OH user, and separate follow-up event persist. The follow-up note is checked only through the authorized OH read. |
| CAPA | `reserveCapaCreationOperation` → `createPreventionActionForOperation` → `updatePreventionActionStatus`; reload operation and action | Operation remains committed and linked to its action; action ownership and `in_progress` status persist. |
| Notifications and audit | Existing workflow mutation transactions and persisted `in_app_notifications` / `audit_events` | Rows are present before close and counts match after reopening; representative recipient/event records are reloaded. Wave 8 and existing suites assert event content, transaction correspondence, and rollback behavior. |
| Schema and migration | `MIGRATIONS` and `getAppliedVersions()` through normal initialization | All migration versions remain applied after reopening; `PRAGMA foreign_key_check` returns no violations. |
| Failed setup and retry | Failure injected into migration 10's schema-version insert | Migration transaction rolls back without publishing the migration-10 column; retry initializes successfully, and the result survives a second close/reopen. Existing database-service tests additionally cover initialization readiness and retry behavior. |

This is real file-backed SQLite persistence coverage. The complete connected lifecycle, including resubmission/review and OH/CAPA completion paths, remains covered by Wave 8's real in-memory SQLite integration test and existing focused transaction/state-machine suites; those paths were not all repeated against the file-backed fixture. Navigation hosts and native/device execution are outside this database test.

## Role and operation contract

The following matrix is derived from database operation guards and existing workflow tests/reports, not from an illustrative permission proposal:

| Role | Declaration, review, correction | OH coordination | CAPA / surveillance |
|---|---|---|---|
| `exposed_professional` | Creates, edits, and submits own drafts; accesses own declaration and responds to own correction request. | Receives the permitted coordination status/milestone projection; not private OH follow-up notes. | No CAPA mutation or surveillance query. |
| `admin_reviewer` | Retrieves the review work and records administrative reviews; may access review history. | Creates coordination; existing creator/state restrictions apply to cancellation. | Surveillance aggregates are permitted; CAPA status mutation is denied. |
| `oh_professional` | Declaration detail and review/correction history are available only through the authorized coordination scope; arbitrary direct history access is denied. | Acknowledges, records follow-up, and completes under the existing acknowledged/state contract. | Surveillance aggregates are permitted; no automatic OH-to-CAPA relationship exists. |
| `quality_staff` | No private declaration narrative, review history, or correction-response content. | OH coordination detail is not available. | Creates and transitions CAPA under the existing state machine; surveillance remains aggregate-oriented. |
| `tech_admin` | No clinical or declaration workflow authority. | No clinical OH workflow authority. | No CAPA or surveillance authority; notification APIs retain their existing exclusion. |

The surveillance projection specifically permits `quality_staff`, `admin_reviewer`, and `oh_professional`, and rejects `exposed_professional` and `tech_admin`; it returns aggregates/distributions rather than identity, reference, narrative, or clinical follow-up fields. Notifications and read-state mutations remain recipient-scoped. Database methods validate the persisted local demo-user role and ownership; the application remains responsible for establishing the active local demo identity and does not claim independent server authentication.

## Confirmed defect and fix

**Confirmed authorization defect:** `getDeclarationById` and the OH-specific `getDeclarationForCoordinationInternal` contract prohibit unrestricted OH declaration retrieval, but `getCorrectionResponses` and `getDeclarationReviewHistory` previously permitted an `oh_professional` caller to request histories by arbitrary declaration ID. The exposed content includes private correction/review text and bypassed the established coordination boundary.

**Fix:** both history methods now reject `oh_professional` with the existing localized-independent generic authorization error style, directing use of authorized coordination access. The file-backed regression verifies both direct reads are rejected while the OH user's linked coordination-scoped declaration read still succeeds. No other permission, workflow transition, notification, or schema behavior changed.

## Existing guarantees retained and limitations

- Wave 8's connected SQLite journey covers declaration correction/resubmission/review, OH coordination/follow-up/completion, CAPA creation/completion, recipient notifications, audit history, and separation of declaration/OH/CAPA aggregates.
- Existing database suites cover migration versions 5–9, database initialization retry/readiness, audit-repair rollback, notification/audit transaction failures, recipient scoping, role boundaries, CAPA operation replay/reconciliation, competing CAPA transitions, and competing OH acknowledgements/transitions. These suites were run again in Wave 9.
- Existing transaction tests verify rollback of primary state and associated audit/notification/operation data on injected failures where the operation contract writes them atomically. Declaration administrative review history is not treated as a general audit-event requirement.
- Migration chain is versions 1–10. No migration was added. Migration 10 rollback/retry and repeated initialization are covered by the new file-backed test; versions 5–9 and initialization failure/readiness behavior are covered by existing migration/database tests.
- No remote service or cloud dependency is used for these workflows. SQLite remains the local authoritative store.
- File-backed acceptance verifies representative workflow records, relationships, notifications, and audit persistence, but is not a full device/process-level journey. The adapter exposes the Node `node:sqlite` test/runtime path; this does not establish React Native native-device SQLite acceptance.
- No new general audit-event contract, cross-workflow dependency, automatic OH/CAPA linkage, permission, or state transition was introduced.

## Validation

| Command | Result |
|---|---|
| `npm test -- --runInBand src/core/database/__tests__/file-backed-workflow-persistence-wave9.test.ts` | Passed: 1 suite, 2 tests. |
| `npm test -- --runInBand src/core/database/__tests__` | Passed: 17 suites, 321 tests. Includes migration, notification, CAPA idempotency, audit repair, database-service, and Wave 8 integration suites. |
| `npm test -- --runInBand` | Passed: 69 suites, 1,405 tests, 0 snapshots. No flaky or order-dependent failure observed. |
| `npm run typecheck` | Passed; exit status 0. |
| `npx eslint src/core/database/NativeSQLiteAdapter.ts src/core/database/AesGuardianDatabase.ts src/core/database/__tests__/file-backed-workflow-persistence-wave9.test.ts` | Passed; 0 errors and 24 warnings. Warnings are legacy unused imports/constants and explicit `any` findings in the existing database implementation/adapter; the new test has no reported warning. |
| `git diff --check` | Passed; no whitespace errors. |

The full Jest run emitted existing UI-test console warnings but completed successfully. No Android build, emulator, install, or device validation was run.

## Final repository comparison

The final porcelain-v2 comparison was made against the captured 702-entry baseline. All baseline paths retained their original status; no pre-existing path was removed or reverted. The Wave 9 additions/edits are:

| Path | Final disposition |
|---|---|
| `src/core/database/NativeSQLiteAdapter.ts` | Newly modified tracked path: optional file path, in-memory default preserved. |
| `src/core/database/AesGuardianDatabase.ts` | Pre-existing modified path, still modified: two narrow OH history authorization guards added. |
| `src/core/database/__tests__/file-backed-workflow-persistence-wave9.test.ts` | New: file-backed reopen, migration rollback/retry, and OH authorization regression coverage. |
| `docs/SANAD_WAVE_9_INTEGRATION_CLOSURE_REPORT.md` | New: this report. |

No other path was changed by Wave 9. No stage, commit, push, fetch, branch switch, reset, clean, or stash was performed. No Android build or generated Android artifact modification occurred.
