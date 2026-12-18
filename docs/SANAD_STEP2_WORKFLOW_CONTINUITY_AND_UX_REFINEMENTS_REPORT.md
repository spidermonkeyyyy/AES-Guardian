# SANAD Step 2 — Workflow Continuity and UX Refinements

## 1. Disposition

**PASS WITH LIMITATIONS — JS/source-level verification complete.** Android build, APK install, emulator/device testing, and physical interaction acceptance remain intentionally deferred to the later final-verification phase.

## 2. Repository and Preservation Audit

- Branch: `migration/aes-guardian`
- HEAD before: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- HEAD after: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Branch and HEAD were unchanged.
- No staging, commit, push, fetch, pull, reset, clean, stash, checkout, or branch switch occurred.
- No Gradle, Android build, APK, install, adb, emulator, or device operation occurred.
- No npm package install, upgrade, remove, or dependency change occurred.
- No database schema or migration change occurred. `CURRENT_SCHEMA_VERSION = 12` was not modified.
- `src/features/academy/modules.ts`, `src/features/aes-guardian/config/clinicalProtocolConfig.ts`, and the clinical/Academy publication gates were not modified.
- The pre-existing dirty worktree and generated/untracked files were preserved.

## 3. Technical Summary

### Objective 1 — Truthful Confirmation and Case/Home Continuity

- `src/navigation/routes.ts:21` now types `submissionConfirmation` as:
  `{ referenceNumber?: string; incidentId?: number; declarationId?: number }`.
- `SubmissionConfirmationScreen` now distinguishes incident and declaration tracks:
  - Incident track loads `getNurseIncidentById(incidentId, userId)` and requires recorded status plus current nurse/user context.
  - Declaration track loads `getDeclarationById(declarationId, userId)` when an ID is supplied and fails closed if missing or unauthorized.
  - Reference-only declaration params remain backward-compatible and stay ready.
- `DeclarationFormScreen` now passes `declarationId: targetId` alongside `referenceNumber` in its submit navigation/replacement. Existing `objectContaining({ referenceNumber })` expectations remain compatible.
- Incident actions retain care as primary, add Open Saved Record as secondary, and add Return Home reset as tertiary.
- Declaration actions provide Open Declaration (or Declarations fallback) and Return Home.
- Hardware Back on confirmation resets to `aesGuardianWorkspace`.
- Local-only confirmation wording is provided in FR/EN/AR through `src/localization/index.ts`.

### Objective 2 — Plain-Language Next Planned Step

- `src/features/aes-guardian/care-plan-follow-up.ts:27` defines `getNextPlannedCareMilestone(plan, referenceIsoDate)`.
- It returns the earliest ordered due/upcoming planned milestone, then a pending undated milestone, and otherwise `null`.
- `src/features/aes-guardian/clinician-dashboard.ts` now consumes this shared helper rather than duplicating milestone lookup.
- `CareFollowUpSummary` renders one localized plain-language next-step sentence for no plan, dated due/upcoming, pending undated, and no remaining milestone cases.

### Objective 3 — Declaration Step 1 Back and Step 5 Return-to-Review

- Step 1 Back no longer calls `validateStep(1)` first. It allows clean/empty exit and preserves dirty valid or unexpected edits by using the existing draft persistence path.
- `DeclarationFormScreen` now tracks `returnToReview`, exposes four Step 5 Modifier actions, and scrolls to the top on section jumps.
- From an edited step, the next button uses `Retour au récapitulatif` / `Return to Summary` / `العودة إلى الملخص`; successful validation and silent persistence restore Step 5.
- Validation failure keeps `returnToReview` active and remains on the edited step.
- Submit passes `declarationId` in addition to `referenceNumber`.

### Objective 4 — Stable Inputs and Arabic Sorting

- `AppTextInput.tsx` keeps `borderWidth: 1` for default and invalid states and changes `borderColor` only.
- `AesDatePicker.tsx` keeps its open-button `borderWidth: 1`.
- `AesFormControl.tsx:16` adds `reserveErrorSpace?: boolean`, defaulting to `false`. Reserved error slots use a one-line `minHeight: 20`, expose `accessibilityRole="alert"` only when error text exists, and retain RTL alignment.
- The nurse date/time/circumstances and declaration incident-date controls enable reserved error space.
- Arabic normalization in `search-utils.ts` already handled Alef variants, Ta-Marbuta, Alef-Maksura, tatweel, diacritics, and Arabic digits; deterministic locale/name/normalized/stable-ID tie-breaking was strengthened in search and glossary sorting.

## 4. Verbatim Full-Suite Jest Result

```text
npx jest --runInBand
Test Suites: 104 passed, 104 total
Tests:       1892 passed, 1892 total
Snapshots:   0 total
Time:        188.387 s
Ran all test suites.
```

Suites: **104 passed / 0 failed / 104 total**.  
Tests: **1892 passed / 0 failed / 1892 total**.  
No skipped suites or skipped tests were reported.

## 5. Verbatim Static Verification

### Typecheck

```text
npm run typecheck
npm notice run sanad-rn@0.1.0 typecheck
npm notice run tsc --noEmit
```

Exit code: `0`.

### ESLint

```text
npm run lint
npm notice run sanad-rn@0.1.0 lint
npm notice run eslint .
✖ 377 problems (0 errors, 377 warnings)
```

Exact result: **0 errors, 377 warnings**.

### Diff Whitespace

```text
git diff --check
warning: in the working copy of 'src/components/AppText.tsx', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx', LF will be replaced by CRLF the next time Git touches it
```

Exit code: `0`; no whitespace errors.

## 6. Open Caveats and Deferred Items

- REQ-P1-07 migration `v13` remains deferred to Step 3.
- Android build/assemble, APK install, emulator acceptance, native status-bar appearance, hardware Back behavior, and physical haptic/RTL verification remain deferred to the final verification phase.
- Arabic sorting should receive a native Hermes/ICU verification pass in Step 4; the unit normalization and comparator tests establish JS-level deterministic behavior.
- Existing React test-renderer `act(...)` console warnings remain in Jest output but did not produce suite or test failures.

## 7. Files Created or Modified in Step 2

- `src/navigation/routes.ts`
- `src/features/aes-guardian/screens/SubmissionConfirmationScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`
- `src/features/aes-guardian/care-plan-follow-up.ts`
- `src/features/aes-guardian/clinician-dashboard.ts`
- `src/features/aes-guardian/components/CarePlanFollowUp.tsx`
- `src/components/saved/AesFormControl.tsx`
- `src/features/academy/search-utils.ts`
- `src/features/academy/glossary.ts`
- `src/features/academy/search-index.ts`
- `src/localization/index.ts`
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/care-plan-follow-up.test.tsx`
- `src/components/__tests__/aes-form-control.test.tsx`
- `src/features/academy/__tests__/search-index.test.ts`
- `src/features/academy/__tests__/glossary-foundation.test.ts`
- `docs/SANAD_STEP2_WORKFLOW_CONTINUITY_AND_UX_REFINEMENTS_REPORT.md`
