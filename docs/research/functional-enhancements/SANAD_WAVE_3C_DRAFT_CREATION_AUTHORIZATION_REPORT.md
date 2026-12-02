# SANAD Wave 3C — Secure Declaration Draft Creation at the Persistence Boundary

> **Scope:** Require and validate explicit authenticated caller identity (`requestingUserId`) in `AesGuardianDatabase.createDraft`, enforce `exposed_professional` authorization and payload-owner consistency at the SQLite persistence boundary, update all production and test callers with real declaring identities, and verify fail-closed behavior on branch `migration/aes-guardian` (`HEAD 490a302c3263c04d686ac85d0c96cc59220884ba`).

---

## 1. Executive Summary

Wave 3C completes persistence-boundary authorization across the full declaration creation, editing, and submission lifecycle:

- **Hardened creation contract:** [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts) (`createDraft(input, requestingUserId)`) now mandates `requestingUserId: number` as an explicit caller identity argument validated through a shared private helper `requireExposedProfessionalCaller(requestingUserId, actionDescription)`.
- **Derived owner & payload verification:** If `input.declared_by_user_id` is supplied, it must match the validated `user.id`; if omitted, ownership still derives strictly from the validated caller `user.id`. The SQLite `INSERT INTO aes_declarations` binds `user.id` rather than trusting payload input, and unauthorized or malformed calls fail before any database insert, notification, or audit event occurs.
- **No bypass path & zero-regression validation:** All `1` production callsite (`DeclarationFormScreen.tsx`) and `14` direct-call test suites were updated to pass authentic `exposed_professional` caller identities. Static checks confirm zero single-argument `createDraft(...)` or `submitDeclaration(...)` calls remain in `src/`, `npm run typecheck` passed (`0` errors), targeted ESLint across all `16` Wave 3C `.ts`/`.tsx` files passed (`0` errors), `git diff --check` exited `0`, focused Wave 3C Jest suites passed (`7/7` suites, `216/216` tests), and the full repository Jest suite passed (`66/66` suites, `1374/1374` tests in `43.331 s`).

---

## 2. Before / After Creation Contract

### Before Wave 3C
- `createDraft(input)` accepted a single object argument where `declared_by_user_id: number` was taken directly from `input` without caller authentication, existence checking, or role verification at the persistence boundary.
- Any caller could pass another user's ID or an unauthorized role's user ID in `input.declared_by_user_id` if calling `AesGuardianDatabase.createDraft` directly outside the UI form.

### After Wave 3C
In [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L802-L882):

1. **Shared Fail-Closed Caller Validation (`requireExposedProfessionalCaller`):**
   - Rejects `undefined`, `null`, non-number values, `NaN`, non-finite numbers, floats (`!Number.isSafeInteger`), `0`, and negative numbers (`requestingUserId <= 0`) with:
     `Unauthorized: requesting user authentication is required to create a declaration draft.`
   - Resolves `user = await this.getDemoUser(requestingUserId)`; throws `'Unauthorized: requesting user account was not found.'` when absent.
   - Requires `user.role === 'exposed_professional'`; throws `` `Unauthorized: role "${user.role}" is not permitted to create a declaration draft.` `` for `admin_reviewer`, `oh_professional`, `quality_staff`, and `tech_admin`.
   - Reused across `createDraft`, `updateDraft`, and `submitDeclaration` for uniform caller validation.
2. **Payload Owner Verification & Caller-Derived Binding:**
   - `input.declared_by_user_id` is now optional (`declared_by_user_id?: number`).
   - If `'declared_by_user_id' in input && input.declared_by_user_id !== undefined && input.declared_by_user_id !== user.id`, throws `'Unauthorized: payload owner does not match the authenticated caller.'` before validation or SQL execution.
   - `INSERT INTO aes_declarations` always writes `user.id` as `declared_by_user_id`.
3. **Preserved Validation, Defaults & Non-Leaky Errors:**
   - Continues validating `incident_type` against `AES_INCIDENT_TYPES`, generating `AES-YYYY-XXXXXX` reference numbers, defaulting `status` to `'draft'`, nullable optional columns (`null`), and schema timestamps.
   - All authorization error messages exclude numeric user IDs and declaration IDs.
   - Failures occur prior to `INSERT`, producing zero declarations, zero notifications, and zero audit events.

---

## 3. Production & Test Callsites Updated

### 3.1 Production Application & Database Repository (`src/` non-test)
- **Repository Definition ([AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L830-L882)):** No internal methods inside `AesGuardianDatabase` invoke `this.createDraft`.
- **Declaration Form Persistence ([DeclarationFormScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DeclarationFormScreen.tsx#L553)):** Sole production `createDraft` callsite; updated `persistDraft` (`runSave`) to pass the re-validated active demo user's `saveUserId` as the explicit second argument (`db.createDraft({ ... }, saveUserId)`).
- **Mock/Spy-Only Tests (`0` direct calls needing migration):** [declaration-workflow.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/declaration-workflow.test.tsx) and [wave2-date-and-register-search.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/wave2-date-and-register-search.test.tsx) only mock/spy `db.createDraft` error behavior.

### 3.2 Direct-Call Test Suites Migrated (`14` files)

| Test File | `createDraft(` Calls / References | Owner Identity Context Supplied |
| --- | --- | --- |
| [database.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/database.test.ts) | `24` | `userId`, `declaringUserId`, `declarerId` |
| [notification-workflow-hardening.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/notification-workflow-hardening.test.ts) | `18` | `exposedUser1Id`, `user6Id`, `otherUserId` |
| [notification-workflow.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/notification-workflow.test.ts) | `7` | `exposedUser1Id` |
| [wave3-draft-continuity-ownership.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx) | `26` (`25` calls/mocks + `1` comment) | `ownerId`, `owner.id`, `otherExposedId`, `userId`, plus negative/auth cases |
| [declaration-list-details-batch4.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx) | `11` | `1` for primary user, `foreignUserId` (`exposed_professional`) for foreign drafts |
| [wave1b-workflow-continuity.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/wave1b-workflow-continuity.test.tsx) | `10` | `1` (`exposed_professional`) |
| [admin-review-batch5-acceptance.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx) | `7` | `1` (`exposed_professional`) |
| [notification-e2e-journeys.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts) | `6` | `exposedId` |
| [correction-workflow.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/correction-workflow.test.tsx) | `5` | `1` (`exposed_professional`) |
| [declaration-list-migration.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx) | `5` | `1` for own drafts, `foreignUserId` (`exposed_professional`) for foreign draft |
| [admin-review-workflow.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/admin-review-workflow.test.tsx) | `3` | `1` (`exposed_professional`) |
| [oh-coordination-detail-screen.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/oh-coordination-detail-screen.test.tsx) | `2` | `1` (`exposed_professional`) |
| [declaration-coordination-status.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/declaration-coordination-status.test.tsx) | `1` | `1` (`exposed_professional`) |
| [workspace-integration.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/workspace-integration.test.ts) | `1` | `exposedUserId` |

---

## 4. Regression Coverage & Verification Results

### 4.1 Wave 3C Persistence-Boundary Tests ([wave3-draft-continuity-ownership.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx))
Added `Batch C (Wave 3C): Draft Creation Ownership & Authorization Enforcement (SQLite Boundary)` (`3` tests; `22/22` tests passing across Batches A, B, and C):
- **Authorized creation & derived ownership:** Verifies `exposed_professional` succeeds both with matching `declared_by_user_id` and with omitted `declared_by_user_id`, assigns `'draft'` status, generates `AES-YYYY-XXXXXX` reference numbers, initializes nullable fields, and completes subsequent `updateDraft` + `submitDeclaration`.
- **Missing & malformed caller rejections:** Verifies direct 1-argument `createDraft`, `undefined`, `null`, `0`, `-1`, `-42`, `1.5`, `NaN`, `+Infinity`, `-Infinity`, `Number.MAX_SAFE_INTEGER + 1`, `'1'`, and unknown user ID `999999` all throw `Unauthorized` errors without exposing numeric IDs and leave `aes_declarations`, `in_app_notifications`, and `audit_events` unchanged.
- **Role & payload-owner enforcement:** Verifies all `4` non-declarant roles (`admin_reviewer`, `oh_professional`, `quality_staff`, `tech_admin`) are blocked regardless of payload owner, verifies mismatched `declared_by_user_id` supplied by an otherwise valid `exposed_professional` (including `null`) is rejected before `INSERT`, and preserves existing `invalid incident_type` validation.

### 4.2 Exact Command Results (Post-Final Edit)

| Check | Command / Scope | Observed Result |
| --- | --- | --- |
| Single-arg callsite audit | Node AST/token scan for `createDraft(` & `submitDeclaration(` across `src/` | `ONE_ARG_createDraft: NONE`; `ONE_ARG_submitDeclaration: NONE` (`exit 0`) |
| TypeScript typecheck | `npm run typecheck` (`tsc --noEmit`) | **Passed (`0` errors)** |
| Targeted ESLint | `npx eslint` on all `16` Wave 3C `.ts`/`.tsx` files | **Passed (`0` errors; `77` pre-existing warnings)** |
| Diff hygiene | `git diff --check` | **Passed (`exit 0`)** |
| Focused Wave 3C Jest suites | `npx jest database.test declaration-workflow wave3-draft-continuity-ownership wave2-date-and-register-search notification-workflow notification-workflow-hardening declaration-coordination-status --no-coverage` | **`7/7` suites passed, `216/216` tests (`14.037 s`)** |
| Wave 3 suite | `npx jest wave3-draft-continuity-ownership --no-coverage` | **`1/1` suite passed, `22/22` tests (`7.797 s`)** |
| Full repository Jest suite | `npx jest --no-coverage` | **`66/66` suites passed, `1374/1374` tests (`43.331 s`)** |

> No native Android build was run and no generated Android artifacts were modified.

---

## 5. Remaining Limitations & Environment Notes

1. **Local synthetic demo identity model:** Caller validation relies on `useDemoRoleStore` and local SQLite `demo_users` rather than cryptographic tokens or remote identity federation, matching SANAD's offline-first design.
2. **In-memory `@op-engineering/op-sqlite` mock behavior:** In React Native screen tests backed by [op-sqlite.js](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/__mocks__/@op-engineering/op-sqlite.js), `INSERT` rows omitted `created_at`/`updated_at` from the explicit SQL column list (relying on SQLite schema `DEFAULT`), so the mock store leaves those schema-default columns `undefined` in RN unit tests while real SQLite (`sql.js` in [database.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/database.test.ts)) populates them.

---

## 6. Repository Preservation & Final State

- **Verified Checkout:** `c:/Users/User/Desktop/sure/AES-Guardian-phase0.2`, branch `migration/aes-guardian`, `HEAD 490a302c3263c04d686ac85d0c96cc59220884ba`.
- **Files Changed for Wave 3C:**
  - `14` tracked files modified (`AesGuardianDatabase.ts`, `DeclarationFormScreen.tsx`, and `12` test suites).
  - `2` pre-existing untracked test files updated (`wave3-draft-continuity-ownership.test.tsx`, `wave1b-workflow-continuity.test.tsx`).
  - `1` new report added (`docs/research/functional-enhancements/SANAD_WAVE_3C_DRAFT_CREATION_AUTHORIZATION_REPORT.md`).
- **Preservation Guarantee:** All `670` baseline working-tree entries (including previous Wave 1, 1B, 2, 3, and 3B reports and unrelated modified/untracked workspace files) were preserved. Zero prohibited git operations (`add`, `commit`, `push`, `fetch`, checkout/switch, `reset`, `clean`, `stash`) or Android builds were executed.
