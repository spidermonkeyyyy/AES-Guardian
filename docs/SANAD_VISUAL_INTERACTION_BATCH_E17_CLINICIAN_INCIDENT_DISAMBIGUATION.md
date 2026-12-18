# SANAD Visual & Interaction Quality — Batch E17
## Clinician Incident Disambiguation and Localized Detail Header

**Result: PASS — source correction and focused regressions pass; Android runtime was not authorized or performed.**

## Preservation and preflight

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch / HEAD before and after: `migration/aes-guardian` /
  `6613859de9978f0de6ad048cfd758fcd26a70a35` (expected HEAD matched).
- No branch or commit changes were made. Initial status: 19 modified tracked,
  17 untracked, 0 staged, 0 deleted.
- Initial modified tracked paths (19):
  `App.test.tsx`, `App.tsx`, `src/navigation/AppNavigator.tsx`;
  `android/.gradle/8.11.1/checksums/checksums.lock`,
  `android/.gradle/8.11.1/executionHistory/executionHistory.bin` and
  `android/.gradle/8.11.1/executionHistory/executionHistory.lock`,
  `android/.gradle/8.11.1/fileHashes/fileHashes.bin` and
  `android/.gradle/8.11.1/fileHashes/fileHashes.lock`,
  `android/.gradle/buildOutputCleanup/buildOutputCleanup.lock`,
  `android/.gradle/file-system.probe`;
  `src/components/__tests__/aes-form-control.test.tsx`,
  `src/components/saved/AesFormControl.tsx`;
  `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`,
  `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`,
  `src/features/aes-guardian/components/AesScreenContainer.tsx`,
  `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`,
  `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`,
  `src/features/aes-guardian/screens/PersonalCareScreen.tsx`,
  `src/features/aes-guardian/screens/SplashScreen.tsx`.
- Initial untracked paths (17):
  `docs/SANAD_MOTION_TACTILE_BATCH_E3_ROOT_CAUSE_REPORT.md`,
  `docs/SANAD_MOTION_TACTILE_BATCH_E4_TARGETED_CORRECTIONS_REPORT.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E10_KEYBOARD_AND_CARE_NAVIGATION.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E11_ANDROID_REACCEPTANCE.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E12_KEYBOARD_GEOMETRY_AND_NAVIGATION.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E13_ANDROID_ACCEPTANCE.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E14_ORIGIN_PRESERVING_NAVIGATION.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E15_ANDROID_NAVIGATION_ACCEPTANCE.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E16_WHOLE_APP_DEFECT_SWEEP.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E6_DECLARATION_ACCEPTANCE.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E7_CAPTURE_CORRECTIONS.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E8R_ANDROID_REACCEPTANCE.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E8_ANDROID_REACCEPTANCE.md`,
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E9_RUNTIME_CLOSURE.md`,
  `docs/SANAD_VISUAL_INTERACTION_QUALITY_SWEEP_E5.md`,
  `src/navigation/__tests__/origin-preserving-capture-navigation.test.tsx`,
  `src/navigation/openIncidentCapture.ts`.
- Reviewed E16 and earlier clinician-care architecture/role reports; no
  earlier E3–E15 clinician incident-queue defect report was present.
- All pre-existing work, reports, generated Gradle files and user data were
  preserved. No destructive Git, app-data, or database operation occurred.

## Finding and metadata decision

- E16-01 root cause: queue cards and unassigned detail displayed only a
  generic event label and date. Two incidents recorded on the same day
  therefore looked identical before plan creation.
- E16-02 root cause: `DirectionalStackBackButton.tsx` had no title mapping
  for `clinicianCarePlanDetail`, so the native header used the route name.
- `NurseIncident.id` is an existing SQLite `INTEGER PRIMARY KEY AUTOINCREMENT`.
  The clinician-only queue query already returns `id`, `incident_date`,
  `exposure_type`, and `is_synthetic`.
- The existing role-scoped projection and stored taxonomy support showing
  the local record ID as a reference, plus its existing date and translated
  exposure-type enum. The reference is local to this database record; it is
  not an external or institutional identifier.
- Source-context reference, patient/source identity, employee identity,
  anatomical location, device, activity, circumstances, and synthetic status
  are not displayed. No clinical summary, risk label, or interpretation was
  introduced. `source_context_ref` remains undisplayed and unchanged.
- No schema/product decision was needed. The local reference is stable for
  the record lifetime; persistence across database replacement/migration is
  not asserted.

## Correction and affected files

- Queue cards and unassigned detail now show a localized “local event
  reference” label and `#<existing incident id>`, the existing date, and
  the localized exposure type when present.
- Both views use the same reference formatting. The queue stays actionable
  and compact; the assigned-plan card and unassigned filtering are unchanged.
- Navigation still passes `incidentId: incident.id`; detail still resolves
  the matching candidate by exact ID; `createPlan` still calls
  `createCarePlan` with `incident_id: unassigned.id`.
- `clinicianCarePlanDetail` now maps to the existing
  `care.clinician.detailTitle` localization in the native header.
- Changed files:
  `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`,
  `src/localization/index.ts`,
  `src/navigation/DirectionalStackBackButton.tsx`,
  `src/navigation/__tests__/DirectionalStackBackButton.test.tsx`,
  `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`.
- This report is the only additional file created in E17. No database,
  migration, clinical authority, permission, or application-data file changed.

## Regression results

- Synthetic same-date fixtures with the same exposure type show distinct
  `#701` and `#702` references, while the date and descriptor remain equal.
- Pressing incident `#702` navigates with `{ incidentId: 702 }`; detail shows
  `#702`, and the mocked plan-creation call receives `incident_id: 702`.
- A separate synthetic source/employee sentinel is not rendered in queue or
  detail. The create-plan method is mocked; no plan is created.
- Assigned-plan navigation and both unassigned queue entries remain available.
- Header title results: FR “Plan de prise en charge”, EN “Care plan”,
  AR “خطة الرعاية”. These use the same translation key as the detail heading.
- Arabic title alignment/writing direction and right-side Back action are
  covered by the focused navigation test.
- Focused Jest command covering clinician disambiguation, directional titles,
  and navigator authorization: **PASS**, 3 suites / 40 tests.
- `npm run typecheck`: **PASS**.
- Targeted ESLint on all changed TypeScript files: **PASS**, no warnings.
- `git diff --check`: **PASS**.

## Safety, status and remaining limits

- Tests use synthetic in-memory/mock fixtures. The plan-creation method was
  stubbed and no incident row or care-plan row was written.
- No persistent incident/plan or E11/E13 draft was created, changed, submitted, or cleaned.
- No APK build, install, emulator interaction, or Android runtime acceptance
  was performed. Visual wrapping, touch behavior, and native title rendering
  still need a focused FR/EN/AR Android check, especially RTL.
- Final status: 23 modified tracked, 19 untracked, 0 staged, 0 deleted.
  E17 added four modified tracked files and two untracked files; all prior
  worktree entries remain present.
- HEAD and branch remain unchanged at the expected values above.
- Repository preservation confirmed: all pre-existing worktree changes and
  app data were left intact; no stage, commit, push, fetch, reset, clean,
  stash, branch switch, uninstall, or data reset was performed.
