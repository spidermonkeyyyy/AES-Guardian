# SANAD Functional Enhancement Wave 3 Report

> **Scope:** Implementation of Batch A (declaration draft continuity, focus/tab persistence, async race protection, and post-submission reset) and Batch B (SQLite draft update/submission ownership and editable-state enforcement) on `migration/aes-guardian` (`HEAD 490a302c3263c04d686ac85d0c96cc59220884ba`), preserving all pre-existing working-tree files and prior wave reports.

---

## 1. Executive Summary

Wave 3 strengthens two critical offline declaration workflow guarantees in SANAD:

1. **Declaration Draft Continuity & Race Protection (`Batch A`):** Hardened [DeclarationFormScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DeclarationFormScreen.tsx) with synchronous field snapshot/revision tracking (`formStateRef`, `formRevisionRef`, `savedRevisionRef`), session/request versioning (`sessionTokenRef`, `loadVersionRef`), `useIsFocused` blur-flush and focus-return verification, locale-switch isolation, serialized draft saves (`inFlightSaveRef`), role-revocation checks, and post-submission form state reset—while keeping Wave 2's strict calendar-date (`isValidIsoDate`) and no-UTC-shifting (`formatLocalIsoDate`) rules intact.
2. **Draft Update Ownership & Editable-State Integrity (`Batch B`):** Hardened [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts) (`updateDraft` and `submitDeclaration`) to validate caller identity (`requestingUserId`), enforce `exposed_professional` authorization and record ownership (`declared_by_user_id === user.id`), enforce `'draft'` status atomically at the SQLite `UPDATE` boundary, reject missing/stale/concurrently transitioned records with `rowsAffected === 0` checks, and omit internal database and user IDs from error messages.

All `9` targeted Jest suites (`223/223` tests, `15.722 s`), including `17` new tests in [wave3-draft-continuity-ownership.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx), as well as the full repository Jest run (`66/66` suites, `1369/1369` tests, `40.764 s`), `npm run typecheck`, targeted ESLint (`0` errors), and `git diff --check` passed after the final code/test edit. No Android native build or device run was executed.

---

## 2. Batch A — Draft Continuity, Focus Sync & Race Protection

### 2.1 Root Causes Addressed
Previously in `DeclarationFormScreen.tsx`:
- `locale` and `navigation` were in the hydration `useEffect` dependency array, so changing UI language while editing an existing draft re-ran `getDeclarationById` and overwrote unsaved fields.
- Leaving or returning to the `declare` tab had no blur-flush or focus re-verification, leaving edited drafts unpersisted on tab blur or leaving an externally submitted draft lingering when returning to the tab.
- Async hydration lacked request/session version guards against `declarationId` or demo-role switches mid-load, and lacked a dirty-edit guard (`hasUserEditsRef`).
- `persistDraft` returned early on `isSavingRef.current`, risking dropped edits, skipped `updateDraft` flushes before `handleSubmit`, or failed submissions when an initial `createDraft` was still in-flight.
- `handleSubmit` navigated away without resetting local draft refs/fields, and forwarded raw repository error strings to `Alert.alert`.

### 2.2 Implemented Changes (`DeclarationFormScreen.tsx`)
- **Session, Scope & Hydration Versioning:**
  - Keyed editing scope via `buildScopeKey(editId, currentUserId, activeContext.role, activeContext.isAuthenticated)` and stored `locale` / `navigation` / `isFocused` in refs so language changes or re-renders do not trigger re-hydration.
  - Added `loadVersionRef` and `sessionTokenRef` plus `hasUserEditsRef` so late-resolving `getDeclarationById` calls cannot overwrite newer declarations, role switches, or newer local edits.
- **Synchronous Snapshot & Dirty Tracking:**
  - Centralized field mutations in `updateIncidentDateField`, `updateIncidentTypeField`, `updateTextField`, and `applyFormSnapshot`, updating `formStateRef` synchronously alongside React state and advancing `formRevisionRef`.
- **Serialized Persistence & Catch-Up Flush:**
  - Replaced the `isSavingRef` early return in `persistDraft` with an `inFlightSaveRef` await + `while (true)` revision catch-up loop so concurrent saves never issue duplicate `createDraft` calls, newer edits typed during an in-flight write are flushed via `updateDraft(existingDraftId, ..., saveUserId)`, and `submitDeclaration` waits for and flushes the latest valid state first.
  - Preserved Wave 2's strict calendar-date guard: invalid ISO dates (`!isValidIsoDate(trimmedDate)`) are never written to SQLite and never silently normalized.
- **Focus & Back Navigation Continuity:**
  - Idle mounts and untouched tab blurs (`!hasUserEditsRef.current`) do not create empty phantom drafts.
  - Leaving focus (`isFocused`: `true -> false`) while not submitting flushes valid dirty edits silently (`persistDraft({ silent: true, onlyIfDirty: true })`) while keeping wizard step and in-memory inputs intact.
  - Step 1 back navigation (`handlePrevStep`) flushes valid dirty edits cleanly before `navigation.goBack()`.
  - Returning to focus (`false -> true`) checks `db.getDeclarationById(activeDraftId, currentUserId)`: if the draft is missing or no longer `'draft'`, `resetFormState(undefined, formatLocalIsoDate())` resets cleanly; local dirty edits are never overwritten.
- **Post-Submit Reset & Safe Alerts:**
  - Successful `handleSubmit` calls `resetFormState(undefined, formatLocalIsoDate())` before navigating to `submissionConfirmation` (`replace` when available, else `navigate`).
  - Failed submissions preserve all entered values and map raw error strings to localized non-leaky alert text (`form.unauthorized`, `form.saveDraftError`, or `error.generic`).

---

## 3. Batch B — Draft Update & Submission Ownership Integrity

### 3.1 `AesGuardianDatabase.updateDraft(id, updates, requestingUserId)`
Hardened at the repository boundary in [AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts):
- Requires a valid integer `requestingUserId` (`typeof === 'number' && Number.isSafeInteger`), rejecting `undefined`, `null`, non-integers, unknown accounts, and any role other than `exposed_professional`.
- Checks ownership (`existing.declared_by_user_id !== user.id`) before checking `existing.status !== 'draft'`, avoiding status disclosure to non-owners.
- Enforces `WHERE id = ? AND declared_by_user_id = ? AND status = 'draft'` atomically in SQL and throws if `result.rowsAffected === 0`.
- Excludes internal numeric declaration IDs and user IDs from thrown error messages.

### 3.2 `AesGuardianDatabase.submitDeclaration(id, requestingUserId?)`
- Validates caller identity, `exposed_professional` role, and declaration ownership whenever `requestingUserId !== undefined` (failing closed on `null`, non-integers, unknown users, wrong roles, and foreign owners; preserving optional omitted signature compatibility for legacy callers).
- Adds atomic `AND status = 'draft'` (and `AND declared_by_user_id = ?` when caller-scoped) inside the SQLite transaction and aborts with zero notifications if `result.rowsAffected === 0`.
- Updated the two existing `updateDraft` callsites in [database.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/database.test.ts) to pass `userId`.

---

## 4. Files Changed in Wave 3

### Modified Files (`git diff --numstat` vs `HEAD 490a302c`)
- [src/core/database/AesGuardianDatabase.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts) (`+89 / -14` cumulative across Wave 2 + Wave 3; Wave 3 adds caller/ownership/editable-state enforcement in `updateDraft` and `submitDeclaration`)
- [src/core/database/__tests__/database.test.ts](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/__tests__/database.test.ts) (`+2 / -2`; passes `userId` to `updateDraft`)
- [src/features/aes-guardian/screens/DeclarationFormScreen.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DeclarationFormScreen.tsx) (`+621 / -175` cumulative across Wave 2 + Wave 3; Wave 3 implements continuity, focus flush, serialization, race protection, and post-submit reset)

### Added Files
- [src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx) (`17` tests covering Batch B boundary security + Batch A continuity/race scenarios)
- [docs/research/functional-enhancements/SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_3_REPORT.md](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/functional-enhancements/SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_3_REPORT.md) (this report)

> Pre-existing modified, staged, and untracked files captured in the Wave 3 baseline were preserved unchanged outside Wave 3's scope.

---

## 5. Verification Summary

All checks below ran cleanly after the final source and test edit:

| Check | Command | Result |
| --- | --- | --- |
| Targeted Wave 3 & regression suites | `npx jest wave3-draft-continuity-ownership database.test declaration-workflow declaration-list-details-batch4 correction-workflow wave1b-workflow-continuity wave2-date-and-register-search workspace-integration boundaries.test --no-coverage` | `9/9` suites passed, `223/223` tests (`15.722 s`) |
| Full Jest repository suite | `npx jest --no-coverage` | `66/66` suites passed, `1369/1369` tests (`40.764 s`) |
| TypeScript check | `npm run typecheck` (`tsc --noEmit`) | Passed (`0` errors) |
| Targeted ESLint | `npx eslint src/core/database/AesGuardianDatabase.ts src/core/database/__tests__/database.test.ts src/features/aes-guardian/screens/DeclarationFormScreen.tsx src/features/aes-guardian/__tests__/wave3-draft-continuity-ownership.test.tsx` | `0` errors (`26` pre-existing warnings in `AesGuardianDatabase.ts` and `DeclarationFormScreen.tsx`; `0` warnings in tests) |
| Diff hygiene | `git diff --check` | Passed (clean whitespace/conflict markers) |
