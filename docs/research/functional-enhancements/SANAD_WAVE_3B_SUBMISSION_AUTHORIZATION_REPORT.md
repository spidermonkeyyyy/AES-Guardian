# SANAD Wave 3B — Close the Declaration Submission Authorization Gap

> **Scope:** Remove the identity-optional legacy bypass in `AesGuardianDatabase.submitDeclaration`, harden persistence-boundary caller/ownership/editable-state enforcement, update all legitimate callers and test fixtures with authentic caller identities, and verify fail-closed behavior on branch `migration/aes-guardian` (`HEAD 490a302c3263c04d686ac85d0c96cc59220884ba`).

---

## 1. Executive Summary

Wave 3B eliminates the remaining authorization gap in declaration submission identified at the end of Wave 3:

- **Completed security enforcement:** [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts) (`submitDeclaration(id, requestingUserId)`) now strictly requires a validated, positive safe-integer `requestingUserId` belonging to an existing `exposed_professional` user who owns the target declaration, and atomically enforces `WHERE id = ? AND declared_by_user_id = ? AND status = 'draft'` inside the SQLite transaction.
- **No bypass path:** There is no identity-optional branch or implicit fallback in `submitDeclaration`; ordinary application callers and tests alike must supply the declaring `exposed_professional` user ID. No separate internal bypass operation was required because every legitimate production and test workflow operates on behalf of an explicit declaring user.
- **Zero-regression verification:** All `5` focused database/workflow suites (`182/182` tests, `9.566 s`), `npm run typecheck` (`0` errors), targeted ESLint across all `15` touched files (`0` errors), `git diff --check` (`0`), and `rg` verification of zero single-argument `submitDeclaration(...)` callsites in `src/` passed after the final code/test edit. Across the full `66`-suite Jest run (`1370/1371` tests passing in `38.461 s`), every updated suite (`14/14` calling suites) passed except `declaration-list-migration.test.tsx:327`, which hit its pre-existing intermittent 1-hex-char prefix collision when slicing random `AES-2026-XXXX` references (`10` chars matching both `declaration-card-1` and `declaration-card-3`).

---

## 2. The Original Compatibility Gap

In Wave 3 Batch B:
- `AesGuardianDatabase.updateDraft(id, updates, requestingUserId?)` was tightened to fail closed if `requestingUserId` was omitted, invalid, non-existent, unauthorized by role, or non-owning.
- However, `AesGuardianDatabase.submitDeclaration(id, requestingUserId?: number | null)` intentionally retained an identity-optional compatibility branch (`if (requestingUserId !== undefined)`) so `12` pre-existing test suites calling `db.submitDeclaration(id)` with one argument continued to pass unchanged.
- While the UI caller in `DeclarationFormScreen.tsx` already supplied `activeSubmitContext.userId`, any direct repository invocation omitting `requestingUserId` (or passing `undefined`) skipped role verification, bypassed `existing.declared_by_user_id` ownership validation, and executed the SQLite update `WHERE id = ? AND status = 'draft'` without a `declared_by_user_id` predicate.

---

## 3. Final Authorization Contract

### 3.1 `AesGuardianDatabase.submitDeclaration(id: number, requestingUserId: number)`
At the persistence boundary in [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts):

1. **Mandatory Caller Identity Validation:**
   - Rejects `undefined`, `null`, non-number values, `NaN`, non-finite numbers, floats, unsafe integers (`!Number.isSafeInteger`), and non-positive integers (`requestingUserId <= 0`) with `Unauthorized: requesting user authentication is required to submit a declaration.` before performing any database mutation or side effect.
2. **Account & Role Verification:**
   - Looks up `user = await this.getDemoUser(requestingUserId)` and rejects unknown accounts (`Unauthorized: requesting user account was not found.`).
   - Requires `user.role === 'exposed_professional'`, rejecting `admin_reviewer`, `oh_professional`, `quality_staff`, and `tech_admin` with `Unauthorized: role "<role>" is not permitted to submit declarations.`
3. **Existence & Pre-Transition Ownership Check:**
   - Fetches declaration via internal lookup; if absent, throws `submitDeclaration: declaration not found.` (omitting internal DB and user IDs).
   - Verifies `existing.declared_by_user_id === user.id` **before** checking status so foreign callers cannot probe declaration lifecycle state.
   - Verifies `isValidTransition(existing.status, 'submitted')` (rejecting non-`'draft'` statuses such as `'submitted'`, `'under_review'`, and `'correction_requested'`).
4. **Atomic SQLite Mutation & Transactional Rollback:**
   - Executes inside `await this.db.transaction(...)`:
     ```sql
     UPDATE aes_declarations
     SET status = 'submitted', submitted_at = ?, updated_at = ?
     WHERE id = ? AND declared_by_user_id = ? AND status = 'draft'
     ```
   - Treats `result.rowsAffected === 0` as a failed operation (`submitDeclaration: cannot submit declaration because status or ownership changed.`), aborting prior to `insertNotification` and rolling back any transactional work.
5. **No Sensitive ID Exposure & Zero Side Effects on Failure:**
   - None of the thrown error messages contain numeric declaration IDs or user IDs.
   - Failed authorization, missing target, non-draft status, or concurrent ownership/status drift produces zero notifications and zero audit events.

### 3.2 Parity Tightening on `updateDraft`
- [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts) (`updateDraft`) also added `requestingUserId <= 0` rejection alongside `!Number.isSafeInteger(requestingUserId)` so invalid non-positive IDs fail closed at the type/range check immediately.

---

## 4. All Affected Callsites

### 4.1 Production Application & Database Repository (`src/` non-test)
- **Repository Definition ([AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts)):** No internal methods inside `AesGuardianDatabase` call `this.submitDeclaration`; `submitDeclaration` is strictly called externally.
- **Active UI Submission Caller ([DeclarationFormScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DeclarationFormScreen.tsx)):**
  - Verified as the sole production caller (`await db.submitDeclaration(targetId, activeSubmitContext.userId)`).
  - Re-reads `useDemoRoleStore.getState().activeContext` after async `persistDraft` completes, verifies `canDeclare(activeSubmitContext) && activeSubmitContext.userId === submitContext.userId`, never falls back to a hardcoded ID or untrusted route parameter, and now also guards post-submit navigation (`resetFormState` + `replace`/`navigate`) inside `sessionTokenRef.current === capturedSessionToken` and maps `'cannot submit'` errors cleanly without exposing internal IDs.

### 4.2 Test Suites Updated to Supply Explicit Owning User Identities
Every test callsite previously using the legacy 1-argument `submitDeclaration(id)` signature was audited and updated to pass the draft's actual owning `exposed_professional` user ID:

| Test Suite | Owner Identity Supplied | Notable Fixture Corrections |
| --- | --- | --- |
| [database.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/database.test.ts) | `userId`, `declaringUserId`, `declarerId` | Updated all `16` remaining 1-arg callsites |
| [notification-workflow.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/notification-workflow.test.ts) | `exposedUser1Id` | Updated `8` callsites (including rollback & review tests) |
| [notification-workflow-hardening.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/notification-workflow-hardening.test.ts) | `exposedUser1Id` / `otherUserId` (`99`) | Matched foreign `otherDeclId` to `otherUserId` |
| [admin-review-workflow.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/admin-review-workflow.test.tsx) | `1` (`prof.demo.expose`) | Updated `3` setup calls |
| [admin-review-batch5-acceptance.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx) | `1` (`prof.demo.expose`) | Updated `7` setup calls |
| [correction-workflow.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/correction-workflow.test.tsx) | `1` (`prof.demo.expose`) | Updated `5` setup calls |
| [notification-e2e-journeys.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts) | `exposedId` | Updated `6` calls (including rollback failure case) |
| [oh-coordination-detail-screen.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/oh-coordination-detail-screen.test.tsx) | `1` | Updated `1` setup call |
| [workspace-integration.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/workspace-integration.test.ts) | `exposedUserId` | Updated `1` E2E flow call |
| [wave1b-workflow-continuity.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/wave1b-workflow-continuity.test.tsx) | `1` | Updated `10` setup calls |
| [declaration-list-details-batch4.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx) | `1` for own drafts; inserted second `exposed_professional` via `insertDemoUser` for `d5` & `declIdForeign` | Previously seeded `d5` & `declIdForeign` with `4` (`quality_staff`), which cannot validly submit declarations |
| [declaration-list-migration.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx) | `1` for own drafts; inserted `foreignUserId` (`exposed_professional`) for `foreignDeclarationId` | Previously seeded `foreignDeclarationId` with `4` (`quality_staff`) |

---

## 5. Regression Coverage & Exact Validation Results

### 5.1 New & Expanded Regression Tests ([wave3-draft-continuity-ownership.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx), `19` tests)
Expanded the Wave 3 suite to verify every Wave 3B requirement:
- **Omitted identity direct regression:** Invokes `db.submitDeclaration` directly with a single argument (`(db.submitDeclaration as unknown as (id: number) => Promise<unknown>)(draftId)`) and asserts `Unauthorized` rejection without ID leakage.
- **Invalid/malformed/unsafe callers:** Rejects `undefined`, `null`, `0`, `-42`, `1.5`, `Number.NaN`, `Number.POSITIVE_INFINITY`, `Number.MAX_SAFE_INTEGER + 1`, `'1'`, and `999999` with `Unauthorized` errors, zero DB mutation, zero notifications, and zero audit events.
- **Cross-user & non-declarant role blocking:** Blocks a second `exposed_professional` and all `4` non-declarant roles (`admin_reviewer`, `oh_professional`, `quality_staff`, `tech_admin`), producing zero `insertNotification` calls and zero audit log entries.
- **Missing & non-draft rejections:** Rejects missing IDs (`876543`, `918273`) and non-draft states (`submitted`, `under_review`, `correction_requested`) without exposing internal numeric IDs or allowing status probing by foreign callers.
- **Concurrent ownership/status mutation guards:** Verifies `rowsAffected === 0` aborts cleanly with transactional rollback and zero notification side effects when (1) status changes to `'submitted'` mid-transaction, (2) ownership changes mid-transaction, or (3) persisted owner differs from a stale pre-transaction read.
- **Legitimate submission & notification integrity:** Confirms owning `exposed_professional` can submit valid drafts cleanly (`rowsAffected === 1`, `'submitted'` status, `+1` reviewer notification) both at the repository layer and through `DeclarationFormScreen`.

### 5.2 Validation Runs (Post-Final Edit)

| Check | Scope / Command | Exact Result |
| --- | --- | --- |
| Callsite static check | `rg -n "submitDeclaration\([^,)]+\)" src` | Exit `1` (`0` single-argument callsites remaining in `src/`) |
| Focused DB & workflow suites | `npx jest database.test declaration-workflow wave3-draft-continuity-ownership notification-workflow notification-workflow-hardening --no-coverage` | **`5/5` suites passed, `182/182` tests (`9.566 s`)** |
| TypeScript typecheck | `npm run typecheck` (`tsc --noEmit`) | **Passed (`0` errors)** |
| Targeted ESLint | `npx eslint` on all `15` Wave 3B modified/added `.ts`/`.tsx` files | **Passed (`0` errors; `77` pre-existing warnings, mostly unused imports/`any` in untouched regions)** |
| Diff hygiene | `git diff --check` | **Passed (exit `0`)** |
| Full Jest repository suite | `npx jest --no-coverage` | **`65/66` suites passed, `1370/1371` tests (`38.461 s`)**; `1` failure only in pre-existing [declaration-list-migration.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx#L325-L329) (random 1-hex-char prefix match in `draftReference.slice(0, 10)` returning `declaration-card-1` and `declaration-card-3`) |

> No native Android build or physical/emulator device acceptance run was executed in this checkout.

---

## 6. Remaining Limitations

1. **Simulated demo-identity model:** Caller authentication relies on `useDemoRoleStore` / `demo_users` synthetic accounts rather than cryptographic tokens or a remote identity provider (per offline-first local SQLite architecture).
2. **`createDraft` role/identity validation:** While `updateDraft`, `submitDeclaration`, `getDeclarationById`, and `getDeclarations` validate caller identity and role at the DB boundary, `createDraft` still accepts `declared_by_user_id` directly and relies on foreign-key integrity plus caller UI checks (`canDeclare`); hardening `createDraft` is outside Wave 3B's submission-gap scope.
3. **Pre-existing intermittent test flake (`declaration-list-migration.test.tsx:327`):** Out of scope for Wave 3B and preserved untouched aside from replacing its `foreignDeclarationId` creator `4` (`quality_staff`) with an authentic second `exposed_professional`.

---

## 7. Initial vs. Final Repository State

- **Baseline (`wave3b_baseline_porcelain_v2.txt`):** Branch `migration/aes-guardian`, `HEAD 490a302c3263c04d686ac85d0c96cc59220884ba`, `659` `git status --porcelain=v2 --untracked-files=all` entries (all Wave 1B, Wave 2, and Wave 3 files plus pre-existing workspace files).
- **Wave 3B changes applied:**
  - Updated existing modified files: `AesGuardianDatabase.ts`, `DeclarationFormScreen.tsx`, `database.test.ts` (tracked), plus untracked `wave3-draft-continuity-ownership.test.tsx` and `wave1b-workflow-continuity.test.tsx`.
  - Updated test callers in `10` previously clean tracked test files (`notification-workflow.test.ts`, `notification-workflow-hardening.test.ts`, `admin-review-workflow.test.tsx`, `correction-workflow.test.tsx`, `admin-review-batch5-acceptance.test.tsx`, `notification-e2e-journeys.test.ts`, `declaration-list-migration.test.tsx`, `oh-coordination-detail-screen.test.tsx`, `declaration-list-details-batch4.test.tsx`, `workspace-integration.test.ts`).
  - Added report: `docs/research/functional-enhancements/SANAD_WAVE_3B_SUBMISSION_AUTHORIZATION_REPORT.md` (existing Wave 1, Wave 1B, Wave 2, and Wave 3 reports preserved untouched).
  - No git history or staging operations (`add`, `commit`, `push`, `reset`, `clean`, `stash`) were run; unrelated modified and untracked files from the captured baseline remain intact.
