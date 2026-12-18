# SANAD B03 — Navigation, Route Retirement and Workflow Integrity

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B03  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Initial branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Final branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Date:** 2026-12-14

## 1. Executive status

B03 implementation is complete for the explicitly approved retirement scope:

- Academy Missions route, implementation and mission-only search behavior are removed.
- Admin/CAPA route declarations and route registrations are removed.
- The standalone `helpGlossary` route and implementation are removed.
- In-lesson Academy glossary routes and content remain.
- The Academy remains independently reachable in patient/guest and clinician/nurse contexts.
- The published-only Academy loader remains authoritative.
- The welcome/entrance route and Pillar A/B retained workflows were preserved.
- Database migrations 1–13 were not modified.
- No APK, Gradle build, emulator, staging, commit, reset, clean or stash occurred.

**Final acceptance:** **Accepted** for the implemented B03 route retirement scope. Native Android route rendering remains subject to normal runtime/device validation, but no native build was performed.

## 2. Initial repository state

At the start of B03:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Staged files: 0
- Existing owner work was dirty and extensive.
- B02 baseline and the closure pass state were preserved.
- No branch switch or destructive operation occurred.

## 3. Mandatory research reconciled

Inspected:

- SANAD master synthesis and approved scope/architecture documents.
- Master requirements and decision register.
- Evidence/source and clinical validation registers.
- B02 whole-application architecture map and traceability reports.
- B02 batch readiness and discrepancy registers.
- B04 Shared Design System report and closure report.
- B13 Academy infrastructure report and closure report.
- Academy compendium.
- Available Programme II, III and IV materials.
- Actual live navigation, route, screen and test files.

Programme I is absent and was not reconstructed or treated as authorization.

## 4. Live route and dependency inventory

Before implementation:

- Live `RootStackParamList` declared 45 routes in the historical B02 snapshot.
- Live `AppNavigator` contained 35 mounted routes in the historical B02 snapshot.
- Live route inventory was reconciled against the current source:
  - current declared route count: 33
  - current mounted `<Stack.Screen>` count: 33
- Academy access was centralized through `academy-access.ts`.
- Academy routes used `loadPublishedAcademyContent` / `usePublishedAcademy`.
- Missions used `missions.ts`, `AcademyMissionsScreen.tsx`, progress state and mission search entries.
- Standalone Help Glossary used `HelpGlossaryScreen.tsx`, profile/workspace entry points and nurse education entry points.
- Admin/CAPA functionality depended on declared routes, route-specific screens, workspace cards, notification/navigation types and tests.

## 5. Route disposition

### Retained core/Academy routes

- `aesSplash`
- `aesAccess`
- `aesLanguageSelect`
- `aesDisclaimer`
- `aesDemoPicker`
- `academy`
- `academyModule`
- `academyLesson`
- `academyGlossary`
- `academyFavorites`
- `academyProgress`
- `academySearch`
- `academyReferences`
- `academyRevision`
- `academyPractice`
- `aesGuardianWorkspace`
- `declarations`
- `newDeclaration`
- `declarationDetails`
- `submissionConfirmation`
- `ohCoordinationQueue`
- `ohCoordinationDetail`
- `recordFollowUpEvent`
- `notificationCentre`
- `urgentFirstAid`
- `incidentCapture`
- `personalCare`
- `nurseIncidentDetail`
- `nurseIncidentList`
- `clinicianCareQueue`
- `clinicianCareDetail`
- `clinicianCarePlanDetail`

`urgentFirstAid` remains retained as an existing Pillar B supporting screen because it is already role-gated and its implementation is explicitly deferred clinically; B03 did not alter its clinical protocol or timer.

### Retired routes

- `academyMissions`
- `helpGlossary`
- `adminReviewQueue`
- `adminReviewAction`
- `correctionResponse`
- `createCoordination`
- `declarationCoordinationStatus`
- `surveillanceDashboard`
- `preventionOverview`
- `preventionRegister`
- `preventionCreate`
- `preventionActionDetail`

## 6. Academy Missions removal

Removed:

- `src/features/academy/screens/AcademyMissionsScreen.tsx`
- `src/features/academy/missions.ts`
- `src/features/academy/__tests__/missions.test.ts`
- Route declaration and public-access classification.
- AppNavigator import and `<Stack.Screen>` registration.
- Feature-barrel export.
- Landing-screen Missions tool and mission availability logic.
- Search-index Mission result type and Mission-only search code.
- Mission translations in French, English and Arabic.
- Mission-only tests and stale mission navigation fixtures.

The Academy still retains module, lesson, activity, glossary, search, references, favorites, progress and revision functionality. No replacement completion or gamification system was introduced.

## 7. Admin/CAPA retirement

Deleted only route-specific implementation or test surfaces:

- `AdminReviewQueueScreen.tsx`
- `AdminReviewActionScreen.tsx`
- `CorrectionResponseScreen.tsx`
- `CreateCoordinationScreen.tsx`
- `DeclarationCoordinationStatusScreen.tsx`
- `SurveillanceDashboardScreen.tsx`
- `PreventionOverviewScreen.tsx`
- `PreventionActionRegisterScreen.tsx`
- `PreventionActionCreateScreen.tsx`
- `PreventionActionDetailScreen.tsx`
- Their retired route-specific test suites.

The following reusable implementation surfaces were preserved:

- Pillar B OH coordination queue/detail/follow-up screens.
- Declaration list/detail/form/submission screens.
- Nurse and clinician care screens.
- Shared design-system components.
- Notification navigation for retained Pillar A/B destinations.

No database migration or migration-1-to-13 implementation was changed.

## 8. Standalone help glossary retirement

Removed:

- `helpGlossary` route declaration and public-access classification.
- `HelpGlossaryScreen.tsx`.
- AppNavigator registration and feature-barrel export.
- Profile, workspace-header and nurse-education navigation entry points.
- Mission/standalone Help Glossary translation debris.
- Standalone Help Glossary test fixtures.

Preserved:

- `academyGlossary` route.
- In-lesson Academy glossary screen and published glossary data.
- Academy glossary search and detail behavior.
- Patient/guest and clinician/nurse access to Academy and its in-lesson glossary.

## 9. Academy independence and publication integrity

Verified:

- Patient/guest Academy access is public and does not require an AES declaration or care plan.
- Clinician/nurse Academy access uses the same public Academy route family.
- Academy remains available independently of role-selected clinical work.
- App navigation uses the existing published-only loader.
- `lesson-active-retrieval` remains `under_clinical_review`.
- Draft modules and lessons remain filtered out.
- Under-clinical-review and approved-but-unpublished content remain inaccessible.
- No retired route remains an indirect route to Academy content.

## 10. Navigation and back-navigation integrity

The stack title map and route access inventory were narrowed to retained routes.

Retained route parameters remain:

- `academyLesson: { moduleId, lessonId, preview?, revision?, objectiveId? }`
- `declarationDetails: { declarationId }`
- `submissionConfirmation: { referenceNumber?, incidentId?, declarationId? }`
- `ohCoordinationDetail: { coordinationId }`
- `recordFollowUpEvent: { coordinationId }`
- `nurseIncidentDetail: { incidentId }`
- `clinicianCareDetail: { coordinationId }`
- `clinicianCarePlanDetail: { carePlanId?, incidentId? }`

Back-navigation now uses existing stack `goBack()` behavior and no retired route in active production navigation.

## 11. Tests

### Updated tests

- `src/navigation/__tests__/academy-navigation-foundation.test.ts`
- `src/navigation/__tests__/AppNavigator.academy-security.test.tsx`
- `src/navigation/__tests__/DirectionalStackBackButton.test.tsx`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx`
- `src/features/academy/__tests__/academy-content.test.ts`
- `src/features/academy/__tests__/b13-infrastructure.test.ts`
- `src/features/academy/__tests__/search-index.test.ts`
- `src/features/academy/__tests__/ae3-search-filters.test.tsx`
- Declaration/migration and Batch 4 suites were narrowed to removed reviewer/correction routes.

### Targeted test result

The focused B03/Academy/navigation run passed:

- 3 suites passed in the final navigation rerun.
- 116 tests passed for the Academy/navigation rerun.
- The previously failing stale assertions were corrected and rerun.

### Complete Jest result

`npm test -- --watchAll=false`

- **98 suites passed**
- **98 suites total**
- **1,633 tests passed**
- **1,633 tests total**
- **0 snapshots**
- **62.641 seconds**

### TypeScript

`npm run typecheck`

- Passed.
- `tsc --noEmit` exited successfully.

### Lint

`npm run lint`

- **0 errors**
- **325 warnings**
- Exit succeeded.

The warnings are pre-existing repository-wide warnings; no lint errors remain.

## 12. Final route-reference audit

Production-source searches found no active production references to:

- `academyMissions`
- `AcademyMissionsScreen`
- `buildAcademyMissions`
- `helpGlossary`
- `HelpGlossaryScreen`
- `adminReviewQueue`
- `adminReviewAction`
- `correctionResponse`
- `createCoordination`
- `declarationCoordinationStatus`
- `surveillanceDashboard`
- `preventionOverview`
- `preventionRegister`
- `preventionCreate`
- `preventionActionDetail`

Remaining matches are classified as:

- route-retirement assertions in tests;
- historical or architecture documentation;
- database metric field names unrelated to route registration;
- localization/domain concepts not used as navigation destinations;
- generic navigation test fixtures.

No dangling production `<Stack.Screen>` or `navigate()` call remains for a retired route.

## 13. Repository preservation

Final state:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Staged files: 0
- Modified tracked files: 144
- Deleted tracked files: 30
- Total tracked changed files: 174
- Untracked files: 901

The 30 deleted tracked files include B03 retirements plus one pre-existing deleted welcome illustration.

Pre-existing owner modifications were preserved. B03 did not use reset, clean, checkout or stash.

## 14. B03 changed files

### Modified production/navigation files

- `src/navigation/routes.ts`
- `src/navigation/academy-access.ts`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/DirectionalStackBackButton.tsx`
- `src/features/aes-guardian/index.ts`
- `src/features/aes-guardian/navigation/notification-navigation-resolver.ts`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationListScreen.tsx`
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/features/academy/screens/AcademySearchScreen.tsx`
- `src/features/academy/search-index.ts`
- `src/features/academy/readiness.ts`
- `src/localization/index.ts`

### Modified tests

- `src/navigation/__tests__/academy-navigation-foundation.test.ts`
- `src/navigation/__tests__/AppNavigator.academy-security.test.tsx`
- `src/navigation/__tests__/DirectionalStackBackButton.test.tsx`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `src/features/academy/screens/__tests__/ae1-journey-continuity.test.tsx`
- `src/features/academy/__tests__/academy-content.test.ts`
- `src/features/academy/__tests__/b13-infrastructure.test.ts`
- `src/features/academy/__tests__/search-index.test.ts`
- `src/features/academy/__tests__/ae3-search-filters.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx`
- `src/features/aes-guardian/__tests__/n5-interaction-navigation-polish.test.tsx`
- `src/features/aes-guardian/__tests__/phase2d1-corrective-verification.test.ts`
- `src/features/aes-guardian/__tests__/phase2d1-2-final-verification.test.ts`
- `src/features/aes-guardian/__tests__/notification-navigation.test.ts`
- `App.test.tsx`

### Deleted implementation files

- `src/features/academy/missions.ts`
- `src/features/academy/screens/AcademyMissionsScreen.tsx`
- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
- `src/features/aes-guardian/screens/AdminReviewQueueScreen.tsx`
- `src/features/aes-guardian/screens/AdminReviewActionScreen.tsx`
- `src/features/aes-guardian/screens/CorrectionResponseScreen.tsx`
- `src/features/aes-guardian/screens/CreateCoordinationScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationCoordinationStatusScreen.tsx`
- `src/features/aes-guardian/screens/SurveillanceDashboardScreen.tsx`
- `src/features/aes-guardian/screens/PreventionOverviewScreen.tsx`
- `src/features/aes-guardian/screens/PreventionActionRegisterScreen.tsx`
- `src/features/aes-guardian/screens/PreventionActionCreateScreen.tsx`
- `src/features/aes-guardian/screens/PreventionActionDetailScreen.tsx`

### Deleted retired test suites

- `src/features/academy/__tests__/missions.test.ts`
- `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
- `src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx`
- `src/features/aes-guardian/__tests__/admin-review-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/correction-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/capa-workflow-integration.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-coordination-status.test.tsx`
- `src/features/aes-guardian/__tests__/oh-coordination-batch6-acceptance.test.tsx`
- `src/features/aes-guardian/__tests__/prevention-action-create-ui.test.tsx`
- `src/features/aes-guardian/__tests__/prevention-action-detail-ui.test.tsx`
- `src/features/aes-guardian/__tests__/prevention-action-register-ui.test.tsx`
- `src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx`
- `src/features/aes-guardian/__tests__/surveillance-dashboard-ui.test.tsx`
- `src/features/aes-guardian/__tests__/surveillance-dashboard.test.ts`
- `src/features/aes-guardian/__tests__/wave1b-workflow-continuity.test.tsx`
- `src/features/aes-guardian/__tests__/wave2-date-and-register-search.test.tsx`

## 15. Preservation and prohibited operations

Confirmed:

- database migrations 1–13 unchanged;
- no package or dependency change by B03;
- no Android native configuration changed;
- no APK or emulator build;
- no Gradle build;
- no commit;
- no staging;
- no reset;
- no clean;
- no checkout or branch switch;
- no stash;
- no fetch or push.

Existing owner modifications and unrelated files were not reverted.
