# B08-B Critical Authorization and Historical Lifecycle Corrections

## Status

- **Date:** 2026-12-16
- **Agent:** GitHub Copilot
- **Repository:** `spidermonkeyyyy/AES-Guardian`
- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
- **Disposition:** **NOT READY — CORRECTIONS REQUIRED**

The worktree was heavily dirty before this batch. Immediately before creating this report, Git showed 478 changed/untracked/deleted status entries and no staged changes. Existing user changes, including unrelated feature files and Android/Gradle artifacts, were preserved. File-level diffs in several touched files include pre-existing work, so their entire diff is not attributed to this batch.

## Sources and governing boundaries

The following authoritative Markdown sources were read completely:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Relevant B08-B material consulted:

- `docs/SANAD_B08-B_Independent_Adversarial_Audit.md`
- `docs/SANAD_B08-B_Owner_Baseline_Ratification_Final_Authorization_Verification.md`
- `docs/SANAD_B08-B_Final_Persistence_Authorization_Boundary_Audit.md`
- `docs/SANAD_B08-B_Final_Historical_Read_and_Startup_Integrity_Audit.md`

The owner ratification dated 2026-12-15 recognizes migration 13 prospectively as the baseline, freezes migrations 1–13, and requires migrations 14–17 to remain append-only. Programme I is absent and was not reconstructed. The standalone approved-scope, decision, evidence/validation-register and repository-audit materials, and separate Programme II–IV source files, were not available in the source collection; no missing material was inferred.

## Files inspected and implementation files changed

Files inspected for the implementation and regression paths:

- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/DatabaseService.ts`
- `src/core/database/NativeSQLiteAdapter.ts`
- `src/core/database/authorized-care-plan-creation.ts`
- `src/core/database/types.ts`
- `src/core/database/index.ts`
- `src/core/index.ts`
- `src/core/database/demo-scenario-seeder.ts`
- `src/core/database/__tests__/database.test.ts`
- `src/core/database/__tests__/protocol-startup-approval.test.ts`
- `src/core/database/__tests__/migration14-personal-exposure-record.test.ts`
- `src/core/database/__tests__/migration15-file-backed.test.ts`
- `src/core/database/__tests__/migration17-file-backed.test.ts`
- `App.tsx`
- `src/features/aes-guardian/navigation/notification-navigation-resolver.ts`
- `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx`
- The feature test files listed below, for fixture access and application-facing behavior.

Production caller inventory reviewed: `App.tsx` initializes the database through the application facade; `AesGuardianWorkspaceScreen.tsx` reads applied schema versions through a domain API; `notification-navigation-resolver.ts` and `demo-scenario-seeder.ts` use the application-facing database surface. The audited production callers do not require raw SQL.

Implementation files changed for this batch:

- `App.tsx`
- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/DatabaseService.ts`
- `src/core/database/NativeSQLiteAdapter.ts`
- `src/core/database/authorized-care-plan-creation.ts` (new)
- `src/core/database/types.ts`
- `src/core/database/index.ts`
- `src/core/database/demo-scenario-seeder.ts`
- `src/core/index.ts`
- `src/features/aes-guardian/navigation/notification-navigation-resolver.ts`
- `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx`

Focused regression and fixture-access changes:

- `src/core/database/__tests__/database.test.ts`
- `src/core/database/__tests__/protocol-startup-approval.test.ts`
- `src/core/database/__tests__/migration17-file-backed.test.ts`
- `src/features/aes-guardian/__tests__/notification-centre.test.tsx`
- `src/features/aes-guardian/__tests__/oh-coordination-workflow.test.ts`
- `src/features/aes-guardian/__tests__/prevention-action-workflow.test.ts`
- `src/features/aes-guardian/__tests__/workspace-integration.test.ts`
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx`
- `src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx`

The migration 14, 15 and 17 file-backed tests were also exercised. They were already present in the dirty worktree; they were not rewritten as part of this batch.

## Authorization operation and adjacent mutation boundary

**Before:** Care-plan creation delegated a privileged transaction callback capable of arbitrary SQL, making the authorization check broader than the intended domain action.

**After:** `createCarePlan()` invokes the shared typed `insertAuthorizedCarePlan()` operation inside an immediate transaction. It accepts domain data, not a SQL callback, database handle or executor. Within the transaction it revalidates the clinician and incident owner roles, recorded incident status, nonsynthetic status, exact persisted protocol approval tuple, and absence of an existing plan. It inserts one plan and only the explicitly supplied validated milestones. The operation has no inputs for updating existing plans, incidents, roles or approval records.

The production-facing `ApplicationDatabase` type and runtime facade omit raw SQL/transaction methods, fixture-user mutation, startup-verification and lifecycle methods. Test fixture access is guarded to the test environment and is not exported from the application root barrel. Application callers were moved to domain-facing APIs. The adapter-name security exception was removed; both adapters use the same domain helper. Adapter transaction serialization and immediate transactions are used to prevent concurrent same-incident creation from sharing a check/write window.

The regression suites cover facade method exposure, one-plan creation, transaction-local clinician/approval revalidation, rollback, concurrent same-incident attempts, and equivalent rejection of a synthetic incident using the production-service and file-backed adapters. The creation operation itself cannot fabricate an approval or modify incident ownership/status/synthetic state because those actions are not part of its typed inputs.

**Residual boundary limitation:** the lower-level implementation classes remain internal infrastructure modules with SQL methods for migrations and test fixtures. The supported application facade/barrels hide those methods, but source code that deliberately imports implementation modules directly is not prevented by a language-level capability boundary. Production callers reviewed for this batch use the application facade; continued enforcement depends on keeping low-level imports internal.

There is no dedicated test that attempts a nested transaction while an authorized creation is active. The facade withholds transaction access and the creation path retains no reusable authorization context, but nested-transaction behavior is not claimed as independently regression-tested.

## Adapter parity

The `NativeSQLiteAdapter`-specific constructor-name exception was removed. The shared authorization helper now applies the same checks to both adapter paths. The parity regression verifies that a synthetic incident is rejected consistently rather than relying on adapter identity. Production and file-backed adapters still have different infrastructure implementations; domain policy is shared.

## Migration 14 historical lifecycle disposition

Migration 14 promoted care-plan-linked incidents to `under_follow_up` without recording whether that state came from the migration or a later legitimate user action. Available provenance cannot safely distinguish those cases. Resetting such incidents could overwrite valid user changes; retaining the state does not establish that it represents genuine follow-up.

No corrective migration was added and migration 14 was not edited. Historical plans remain unauthorized absent genuine creation-time provenance; later approval does not retroactively authorize them. Synthetic records are not treated as genuine clinical follow-up. Existing milestones, reminders and care-plan records were not discarded.

This finding remains unresolved pending a safe provenance design or owner decision. No historical lifecycle value was guessed or overwritten.

## Synthetic-record isolation

Nurse and clinician export snapshots now explicitly exclude synthetic incidents at the snapshot/query boundary, independently of care-plan sanitization. Clinician queues and P24 targets also exclude synthetic-attached records. Tests exercise synthetic incident creation rejection, projections/exports, current-plan exclusion and detached-plan behavior while preserving nonsynthetic personal-record exports.

## Migrations and repository safety

No migration SQL or registry entry was edited by this batch; no new migration was created. Migrations 1–13 remain frozen and migrations 14–17 were not rewritten. The registry was already dirty relative to repository HEAD because the worktree contained user changes. The previously recorded migration fingerprint could not be reproduced using the current ad hoc extraction boundaries, so an independent byte-for-byte comparison against the pre-batch dirty registry is **not claimed**. The mismatch is a verification limitation, not evidence that a migration was edited in this batch.

No Git staging, commit, push, fetch, reset, clean, checkout or stash was performed. No dependencies were installed. No Gradle, APK, emulator or device operation was performed. B08-C was not started.

## Validation actually run

| Command | Result |
|---|---|
| `npm test -- --runInBand src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration17-file-backed.test.ts src/core/database/__tests__/protocol-startup-approval.test.ts` | Passed: 4 suites, 25 tests |
| `npm test -- --runInBand src/core/database/__tests__/migration14-personal-exposure-record.test.ts src/core/database/__tests__/migration15-file-backed.test.ts src/core/database/__tests__/migration17-file-backed.test.ts src/core/database/__tests__/protocol-startup-approval.test.ts src/core/database/__tests__/database.test.ts` | Passed: 5 suites, 99 tests |
| `npm run typecheck` | Passed (`tsc --noEmit`, exit code 0) |
| `npm run lint -- --format stylish` | Passed: 0 errors, 329 warnings |
| `git diff --check` | Passed; Git emitted line-ending notices for already-dirty files |

No full test suite was run. No Android build or runtime validation was run.

## Remaining risks and blockers

1. Migration 14’s lifecycle promotion cannot be safely reversed with current provenance; no non-destructive correction was derivable. This remains a required unresolved audit finding.
2. Byte-for-byte migration verification against the pre-batch dirty registry could not be independently reproduced because the saved fingerprint and current extraction boundaries differ. No migration definitions were edited during this batch, but that is not a byte-comparison result.
3. Lower-level SQL-capable implementation modules remain importable by code that bypasses the supported application facade. Reviewed production callers use the facade, but module-boundary enforcement is not unforgeable.
4. Nested transaction attempts do not have a dedicated regression test.
5. Standalone scope/decision/evidence/validation/repository-audit and Programme II–IV source files were unavailable. Programme I remains absent.

No independent acceptance is claimed.
