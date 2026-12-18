# SANAD P20 — Home Shortcuts Implementation Report

**Disposition:** P20 is complete. Both nurse Home shortcuts are implemented through the existing declaration and nurse incident-list workflows.

## Research materials consulted

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- Existing nurse/declaration navigation and UX reports.
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P11_P27_INCIDENT_TIMELINE_AND_FOLLOW_UP_SUMMARY_REPORT.md`
- `docs/SANAD_P12_CLINICIAN_DASHBOARD_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P18_ACADEMY_PROGRESS_TRACKER_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P19_ACADEMY_SEARCH_IMPLEMENTATION_REPORT.md`

Programme I remains absent and was not reconstructed.

No dedicated P20 decision document was found in the searched corpus. P20 was reconciled with the live nurse Home, declaration route and nurse incident-list component.

## Repository baseline

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- React Native 0.76.9 / React 18.3.1 / Reanimated 3.18.2
- P03, P04, P05, P11/P27, P12, P18 and P19 work remained active.
- No Android device or emulator was attached.
- No APK build or installation was performed.
- No Android/Gradle file was regenerated or deleted.
- No declaration form field, validation rule, draft behavior or submission behavior was changed.

Existing tracked modifications, untracked files, generated files and Android/Gradle cache paths were preserved.

## Existing route and role behavior

### New report

The existing AES declaration entry is the `newDeclaration` stack route. It is:

- Mounted only for `nurseMode`.
- Classified as `CLINICAL_NURSE`.
- Implemented by `DeclarationFormScreen`.
- Accessible without a declaration ID for a new report.
- Already used by the declaration list and declaration details screens.

The P20 shortcut navigates directly to `newDeclaration` with no parameters. It therefore preserves existing declaration creation/draft behavior.

### My incidents

The existing nurse incident-list UI is `NurseCareHubScreen`.

It:

- Loads `listNurseIncidents(activeContext.userId)`.
- Displays recorded incidents and drafts.
- Exposes incident details only for recorded incidents.
- Requires `canAccessNurseWorkspace` and an authenticated nurse user ID.

Because no existing root route was already mounting this list, P20 added the narrow `nurseIncidentList` stack route and mounted `NurseCareHubScreen` through a nurse-authorized route wrapper. It does not create a second incident list or duplicate incident data.

The route is classified as `CLINICAL_NURSE` and is not available to clinicians, guests or other roles.

## Implementation changes

The nurse Home now places two prominent cards immediately after the existing urgent-exposure card:

- **New report**
  - Opens `newDeclaration`.
  - Uses a primary SANAD-green surface.
  - Localized label and description.
- **My incidents**
  - Opens `nurseIncidentList`.
  - Uses an existing theme surface and green incident icon.
  - Localized label and description.

The cards are 48dp-plus touch targets and use logical RTL rows. Existing urgent, education, report, care and profile content remains in place.

No declaration form internals or incident persistence behavior were changed.

## Localization

Added FR/EN/AR strings:

- `nurse.home.newReport`
- `nurse.home.newReportDescription`
- `nurse.home.myIncidents`
- `nurse.home.myIncidentsDescription`

Arabic labels use RTL text alignment and logical row direction. English remains available where the existing application supports English.

## Theme and touch behavior

P20 reuses P03 colors and P04 shared foundations:

- Primary green report card in light/dark/system mode.
- Surface incident card with theme border and text colors.
- 48dp minimum card height and 48dp layout behavior.
- Existing active-opacity/touch feedback.
- Meaningful accessible labels and hints.

P05 keyboard behavior is unaffected because P20 adds no input field or keyboard-scrolling surface.

## Files changed

- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/features/aes-guardian/__tests__/workspace-screen.test.tsx`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/routes.ts`
- `src/navigation/academy-access.ts`
- `src/navigation/DirectionalStackBackButton.tsx`
- `src/navigation/__tests__/academy-navigation-foundation.test.ts`
- `src/localization/index.ts`
- `docs/SANAD_P20_HOME_SHORTCUTS_IMPLEMENTATION_REPORT.md`

No staged, committed, pushed, fetched, pulled, reset, cleaned, stashed or branch-switched operation was performed.

## Testing

Baseline before P20:

| Check | Result |
|---|---|
| Full Jest | 95 suites / 1,771 tests passed |
| Focused P20 route baseline | Existing route/workspace suites passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Final P20 verification:

| Check | Result |
|---|---|
| Full Jest | 95 suites / 1,777 tests passed |
| P20-focused workspace/route/declaration tests | 3 suites / 44 tests passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Focused coverage verifies:

- Both localized shortcut labels.
- `New report` routes to `newDeclaration`.
- `My incidents` routes to `nurseIncidentList`.
- Distinct destinations.
- Nurse route authorization and guest failures.
- Clinician/other-role access remains excluded.
- Repeated report taps retain the same destination.
- Existing declaration draft/edit navigation remains unchanged.
- Existing Home, theme and clinician navigation suites pass.

## Baseline versus final failures

No baseline or final Jest failures remain. No baseline or final TypeScript failures remain. No lint errors remain. ESLint warning count remains 376.

## Declaration-form preservation

`DeclarationFormScreen.tsx` was not modified. P20 opens the existing route with no parameters and introduces no duplicate form or changed field/workflow behavior.

## Remaining limitations

- The native back/stack behavior was not tested on a device.
- Repeated-tap coverage verifies route calls in the test harness, not a native duplicate-stack prevention run.
- P20 device-level P03/P04/RTL visual acceptance remains pending.
- P20 adds a new stack route for the existing `NurseCareHubScreen`; no incident data model or list behavior was changed.

## Native/device verification limitations

No Android device or emulator was available and no APK was built or installed. Native acceptance remains pending for:

- Shortcuts visible at the top/expected Home position.
- Back navigation without duplicate screens.
- Light/dark/system appearance.
- Arabic RTL card placement and icons.
- 48dp physical touch targets.
- New report and My incidents navigation on the installed app.

## P20 disposition

**P20 is complete at source level.** The two shortcuts are prominent and localized, route to existing or existing-component-backed nurse workflows, and do not change declaration or incident behavior.

## Preservation check

Repository identity remained unchanged:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`

No generated Android/Gradle file was modified. No APK or native configuration artifact was created.

## Recommended next step

Proceed to P07 glossary foundation after P20 source-level verification. P20 itself does not require further implementation; native Home/layout acceptance remains a separate device step.
