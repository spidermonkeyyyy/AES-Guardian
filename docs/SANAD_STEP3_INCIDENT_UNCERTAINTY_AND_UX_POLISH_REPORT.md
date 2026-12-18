# SANAD Step 3 — Incident Uncertainty and UX Polish

## 1. Disposition

**PASS WITH LIMITATIONS — source implementation is complete and ready for Step 4 Android build and device verification.** Android build, APK install, emulator/device operation, and physical acceptance remain intentionally untouched and deferred.

## 2. Repository and Preservation Audit

- Branch: `migration/aes-guardian`
- HEAD before: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- HEAD after: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- No Git mutation or branch operation occurred.
- No Gradle, Android build, APK, adb, emulator, device, dependency, or package operation occurred.
- `CURRENT_SCHEMA_VERSION` is now `13`; no clinical/Academy gates or frozen entrance content changed.
- No new changes were made to `src/features/academy/modules.ts`, `src/features/aes-guardian/config/clinicalProtocolConfig.ts`, `package.json`, `package-lock.json`, or `android/` source.
- Pre-existing dirty and untracked work was preserved.

## 3. Objective 1 — Step 2 cleanup

- `CareFollowUpSummary` now renders `care.followup.noPlan` only in the next-step sentence; the empty-plan segment block no longer duplicates it.
- Declaration Step 5 Modifier actions are placed inline with their corresponding recap sections, retaining `declaration-summary-edit-step-1` through `declaration-summary-edit-step-4`.
- The redundant `if (!returnToReview) setReturnToReview(false)` branch was removed from Step 1 Back handling.
- Step 1 Back now warns clearly and stays on the form when an invalid date is combined with unexpected optional-field text.

## 4. Objective 2 — REQ-P1-07 Migration v13

### Migration and repository

- `AesGuardianDatabase.ts` now uses `CURRENT_SCHEMA_VERSION = 13`.
- Migration 13 adds additive `nurse_incidents` columns for date/time precision and range bounds plus circumstances certainty.
- Defaults preserve compatibility: date/time precision `legacy`, circumstances certainty `unanswered`.
- Pre-v13 create/update paths detect missing uncertainty columns and remain usable through migration 11/12 tests.
- Exact, approximate, unknown, and legacy validation is repository-enforced.
- Approximate overnight time ranges are allowed only when the approximate date range spans multiple dates; no midpoint is calculated.
- Recorded incidents require explicit certainty and complete exact/approximate/known requirements. Partial/unknown circumstances do not require narrative text.
- Existing exact-fields callers are normalized backward compatibly: explicit exact fields imply exact precision and existing text implies known certainty.
- `source_context_ref` remains prohibited.

### Nurse capture

- Date and time use independent exact/approximate/unknown selectors.
- Exact date/time retain the existing picker/input test IDs.
- Approximate date/time use dedicated range controls.
- Unknown date/time clear/range-free reassurance copy is rendered.
- Circumstances uses known/partial/unknown selectors and marks text required only for known.
- Initial defaults remain exact/known with empty date/time/text fields, preserving existing entry contracts without prefilling now.

### Shared formatting and downstream display

- `src/features/aes-guardian/incident-precision-format.ts` provides shared localized date, time, and circumstances formatting.
- It is reused by nurse detail/read-back, personal care, clinician cards, and incident PDF payload generation.
- Grammar uses exact-as-recorded labels, Approx. ranges, explicit unknown labels, legacy labels, and circumstances certainty.

## 5. Objective 3 — Draft, scroll, error and keyboard polish

- Declaration and nurse draft re-entry context states are populated from `updated_at` and shown quietly with localized copy and tabular-number styling.
- Declaration scroll content and fixed footer preserve scrollable bottom space.
- Declaration and nurse validation failures set compact inline alerts and scroll to top.
- `SanadKeyboardToolbar.tsx` already uses only supported `theme`, `doneText`, `button`, and `icon` props. The library default Done action dismisses the keyboard and does not submit the form.

## 6. Verbatim verification

### Full Jest suite

```text
npx jest --runInBand
Test Suites: 105 passed, 105 total
Tests:       1902 passed, 1902 total
Snapshots:   0 total
Time:        227.286 s
Ran all test suites.
```

### Typecheck

```text
npm run typecheck
npm notice run sanad-rn@0.1.0 typecheck
npm notice run tsc --noEmit
```

Exit code `0`.

### ESLint

```text
npm run lint
npm notice run sanad-rn@0.1.0 lint
npm notice run eslint .
✖ 378 problems (0 errors, 378 warnings)
```

Exact result: **0 errors, 378 warnings**.

### Diff check

```text
git diff --check
warning: in the working copy of 'src/components/AppText.tsx', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx', LF will be replaced by CRLF the next time Git touches it
```

Exit code `0`.

## 7. Step 4 Android verification checklist

- Assemble/debug build for RN 0.76.9, Hermes, `newArchEnabled=false`, minSdk 24, targetSdk 35.
- APK install and launch.
- Verify migration 12 -> 13 on a real file-backed database, including row preservation and legacy precision defaults.
- Verify exact/approximate/unknown date and time controls on Android, including date picker and keyboard behavior.
- Verify approximate ranges, overnight time ranges, and no midpoint synthesis.
- Verify draft re-entry timestamps, autosave, validation summary scroll/focus, fixed footer, and keyboard toolbar/Done dismissal.
- Verify FR/EN/AR labels and RTL card/action alignment.
- Verify PDF exact/approximate/unknown/legacy output.
- Verify care/detail surfaces use identical precision grammar.
- Verify physical H1 haptic success-only behavior for valid unknown/partial saves.

## 8. Files touched in Step 3

- `src/core/database/types.ts`
- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/__tests__/migration13-incident-uncertainty.test.ts`
- `src/core/database/__tests__/database.test.ts`
- `src/core/database/__tests__/migration11-nurse-incidents.test.ts`
- `src/core/database/__tests__/migration12-care-plans.test.ts`
- `src/core/database/__tests__/migration8.test.ts`
- `src/core/database/__tests__/migration9.test.ts`
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
- `src/features/aes-guardian/components/CarePlanFollowUp.tsx`
- `src/features/aes-guardian/incident-precision-format.ts`
- `src/features/aes-guardian/incident-summary-pdf.ts`
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `src/features/aes-guardian/__tests__/incident-summary-pdf.test.ts`
- `src/features/aes-guardian/__tests__/care-plan-follow-up.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`
- `src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts`
- `src/localization/index.ts`
- `docs/SANAD_STEP3_INCIDENT_UNCERTAINTY_AND_UX_POLISH_REPORT.md`
