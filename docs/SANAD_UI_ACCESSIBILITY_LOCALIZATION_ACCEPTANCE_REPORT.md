# SANAD UI, Accessibility, Localization & RTL Acceptance

**Disposition: PASS WITH MINOR LIMITATIONS — source and automated acceptance complete; device acceptance remains outstanding.**

This was a focused refinement of the current SANAD UI, not a redesign. It preserves navigation, role permissions, workflow state machines, and database behavior. The findings below are based on the current source and tests; no screen is claimed as visually accepted on an emulator or device.

## Evidence and scope

- **Source inspection:** the 26 routes in `src/navigation/AppNavigator.tsx`, role-dependent tab visibility in `AesGuardianTabNavigator.tsx`, screen authorization boundaries, locale/direction helpers, theme provider, shared typography/icon primitives, and relevant existing acceptance reports were reviewed.
- **Automated component/unit tests:** focused Jest suites and the full Jest suite were run; exact results are below. They verify source behavior and selected layout/accessibility properties, not physical touch bounds or spoken TalkBack output.
- **Screenshot/rendering tests:** none were run for this pass. Earlier Phase 3E/3G reports and screenshots are historical evidence only and were not treated as verification of the current worktree.
- **Emulator/device:** NOT VERIFIED. No Android build, install, emulator, or device run was performed.

`PML` in the matrix means **PASS WITH MINOR LIMITATION**: source and relevant automated coverage were reviewed, but visual behavior, actual touch bounds, and increased-font-scale behavior remain unverified on a device. `FR/EN/AR` means the screen uses the existing translation dictionaries; `RTL` means it follows the shared locale/layout-direction behavior. These are not claims of professional review of clinical/legal translations.

## Screen-by-screen acceptance matrix

| Route / screen | Source | Relevant roles / visibility | FR/EN/AR and RTL | Theme, accessibility and font scale | Focused test evidence | Finding / disposition |
|---|---|---|---|---|---|---|
| `aesSplash` — Splash | `screens/SplashScreen.tsx` | Pre-role selection | Localized; locale selector and RTL layout | Brand/token styling; 48 dp locale controls; large-font/device layout NOT VERIFIED | `onboarding-demo-entry.test.tsx` | P1 control target corrected; PML |
| `aesAccess` — Access | `screens/AccessScreen.tsx` | Pre-auth/demo entry | Localized; shared locale direction | Shared text/button semantics; font-scale/device behavior NOT VERIFIED | `onboarding-demo-entry.test.tsx` | No source blocker found; PML |
| `aesLanguageSelect` — Language selection | `screens/LanguageSelectionScreen.tsx` | Pre-role selection | FR/EN/AR selection and RTL | Accessible selection controls; device scale NOT VERIFIED | `onboarding-demo-entry.test.tsx` | No source blocker found; PML |
| `aesDisclaimer` — Prototype disclaimer | `screens/PrototypeDisclaimerScreen.tsx` | Pre-role selection | Localized; RTL-aware layout | Checkbox/continue semantics; long-copy scaling NOT VERIFIED | `onboarding-demo-entry.test.tsx` | No source blocker found; PML |
| `aesDemoPicker` — Demo account picker | `screens/DemoAccountPickerScreen.tsx` | Five selectable demo roles | Localized role descriptions; RTL-aware | Role choices expose selection; device target/scale NOT VERIFIED | `onboarding-demo-entry.test.tsx` | No source blocker found; PML |
| `aesGuardianWorkspace` — Workspace | `screens/AesGuardianWorkspaceScreen.tsx` | All five demo roles; dashboard content is role-dependent | Localized; shared RTL row/layout handling | Theme-aware text; role/header actions use accessible names and 48 dp targets; font-scale/device behavior NOT VERIFIED | `workspace-screen.test.tsx`, `workspace-integration.test.ts` | P1 target/selection and safe reset feedback corrected; PML |
| `declarations` — Declaration list | `screens/DeclarationListScreen.tsx` | `exposed_professional`; `admin_reviewer` sees its authorized list view | Localized filters/search; RTL row direction | Search/clear and list semantics; large-font/device layout NOT VERIFIED | `declaration-list-migration.test.tsx`, `declaration-list-details-batch4.test.tsx` | Search assertion now uses a unique full reference; PML |
| `newDeclaration` — Declaration form | `screens/DeclarationFormScreen.tsx` | `exposed_professional` | Localized form; RTL-aware | Form labels/errors and 48 dp back target; long-label/device scale NOT VERIFIED | `declaration-workflow.test.tsx` | P1 back target corrected; PML |
| `declarationDetails` — Declaration details | `screens/DeclarationDetailsScreen.tsx` | Authorized declaration owner and `admin_reviewer` view/actions | Localized tabs/status; RTL-aware | Labeled detail/status sections; device focus and scale NOT VERIFIED | `declaration-list-details-batch4.test.tsx`, `declaration-workflow.test.tsx` | No source blocker found; PML |
| `submissionConfirmation` — Submission confirmation | `screens/SubmissionConfirmationScreen.tsx` | `exposed_professional` workflow | Localized confirmation; RTL-aware | Confirmation semantics; device announcement/scale NOT VERIFIED | `declaration-workflow.test.tsx` | No source blocker found; PML |
| `adminReviewQueue` — Administrative review queue | `screens/AdminReviewQueueScreen.tsx` | `admin_reviewer` only | Localized filters; RTL-aware | Filter pills meet 48 dp minimum; device contrast/scale NOT VERIFIED | `admin-review-workflow.test.tsx`, `admin-review-batch5-acceptance.test.tsx` | P1 filter targets corrected; PML |
| `adminReviewAction` — Administrative review action | `screens/AdminReviewActionScreen.tsx` | `admin_reviewer` only | Localized actions/errors; RTL-aware | Labeled decisions and errors; dialog focus/device scale NOT VERIFIED | `admin-review-workflow.test.tsx`, `admin-review-batch5-acceptance.test.tsx` | No source blocker found; PML |
| `correctionResponse` — Correction response | `screens/CorrectionResponseScreen.tsx` | Authorized `exposed_professional` owner | Localized correction flow; RTL-aware | Form labels and validation source-reviewed; device scale NOT VERIFIED | `correction-workflow.test.tsx` | No source blocker found; PML |
| `ohCoordinationQueue` — OH coordination queue | `screens/OhCoordinationQueueScreen.tsx` | `oh_professional` | Localized; RTL-aware | Labeled queue/actions; device focus/scale NOT VERIFIED | `oh-coordination-batch6-acceptance.test.tsx`, `oh-coordination-workflow.test.ts` | No source blocker found; PML |
| `ohCoordinationDetail` — OH coordination detail | `screens/OhCoordinationDetailScreen.tsx` | `oh_professional`, `admin_reviewer`, and authorized declaration owner projections | Localized; RTL-aware | Role-specific actions and labels; spoken order/device scale NOT VERIFIED | `oh-coordination-detail-screen.test.tsx`, `oh-coordination-workflow.test.ts` | No source blocker found; PML |
| `createCoordination` — Create coordination | `screens/CreateCoordinationScreen.tsx` | `admin_reviewer` | Localized form; RTL-aware | Labeled controls/errors; device dialog/scale NOT VERIFIED | `oh-coordination-batch6-acceptance.test.tsx`, `oh-coordination-workflow.test.ts` | No source blocker found; PML |
| `recordFollowUpEvent` — OH follow-up event | `screens/OhFollowUpEventScreen.tsx` | `oh_professional` | Localized; RTL-aware | Labeled follow-up inputs; device error announcement/scale NOT VERIFIED | `oh-coordination-workflow.test.ts`, `oh-coordination-detail-screen.test.tsx` | No source blocker found; PML |
| `declarationCoordinationStatus` — Declaration coordination status | `screens/DeclarationCoordinationStatusScreen.tsx` | Authorized `exposed_professional` owner | Localized status; RTL-aware | Status text and empty/error source-reviewed; device scale NOT VERIFIED | `declaration-coordination-status.test.tsx` | No source blocker found; PML |
| `surveillanceDashboard` — Surveillance dashboard | `screens/SurveillanceDashboardScreen.tsx` | `quality_staff`, `admin_reviewer`, `oh_professional` under current capability boundary | Localized dates/filters; RTL layout and LTR date values | Accessible metrics/filters; responsive date layout has source tests; large-scale device rendering NOT VERIFIED | `surveillance-dashboard-ui.test.tsx`, `surveillance-dashboard.test.ts` | No new defect confirmed; PML |
| `preventionOverview` — Prevention overview | `screens/PreventionOverviewScreen.tsx` | `quality_staff`, `admin_reviewer`, `oh_professional` | Localized aggregate/status content; RTL-aware | Aggregate labels/statuses; compact/large-font device bounds NOT VERIFIED | `prevention-overview-ui.test.tsx` | No source blocker found; PML |
| `preventionRegister` — Prevention/CAPA register | `screens/PreventionActionRegisterScreen.tsx` | Eligible read roles: `quality_staff`, `admin_reviewer`, `oh_professional`; management is quality-only | Localized search/status/pagination; RTL-aware | 48 dp round-arrow controls; full-list scale/device behavior NOT VERIFIED | `prevention-action-register-ui.test.tsx`, `prevention-action-workflow.test.ts` | P1 shared arrow fallback label corrected; PML |
| `preventionCreate` — Prevention/CAPA create | `screens/PreventionActionCreateScreen.tsx` | `quality_staff` only | Localized; RTL-aware | Form labels/errors and shared controls; device scale/focus NOT VERIFIED | `prevention-action-create-ui.test.tsx`, `capa-workflow-integration.test.tsx` | No source blocker found; PML |
| `preventionActionDetail` — Prevention action detail | `screens/PreventionActionDetailScreen.tsx` | Eligible view roles above; lifecycle management is quality-only | Localized; RTL-aware | Accessible status/actions; 48 dp localized back control; device scale NOT VERIFIED | `prevention-action-detail-ui.test.tsx`, `capa-workflow-integration.test.tsx` | P1 shared arrow fallback label corrected; PML |
| `helpGlossary` — Help/glossary | `screens/HelpGlossaryScreen.tsx` | All demo roles | Localized search/tabs; RTL-aware | Tabs/chips/search-clear controls meet 48 dp minimum; device scale NOT VERIFIED | `help-glossary-profile.test.tsx` | P1 interactive target sizing corrected; PML |
| `aesGuardianProfile` — Profile/settings | `screens/AesGuardianProfileScreen.tsx` | All demo roles; technical reset is `tech_admin` only | Localized role/language/settings; RTL-aware | Selected role state and 48 dp role/language/link/reset targets; device scale NOT VERIFIED | `help-glossary-profile.test.tsx` | P1 touch targets and generic localized reset errors corrected; PML |
| `notificationCentre` — Notification centre | `screens/NotificationCentreScreen.tsx` | Authorized operational roles; `tech_admin` excluded | Localized notifications/errors; RTL-aware | Recipient-safe labels and read-state UI source-reviewed; TalkBack/device scale NOT VERIFIED | `notification-centre.test.tsx`, `notification-navigation.test.tsx`, `notification-localization.test.tsx` | No new blocker found; PML |

## Findings and dispositions

### P0 — blockers

**None confirmed in the inspected source or automated tests.** This does not establish device-level reachability, TalkBack order, or visual usability.

### P1 — localization/accessibility/usability

- **Resolved — undersized interactive targets and missing selection state:** enlarged the splash locale controls, review filter pills, declaration-form back target, profile role/language/navigation/reset controls, and glossary tabs/chips/search-clear action to at least 48 dp. Profile role choices now expose selected state.
- **Resolved — reset feedback and privacy:** reset success counts and audit-reset description use FR/EN/AR translations and locale-aware number formatting. Reset denial, unavailable context, and failure feedback are localized; raw database exception text is no longer shown to users.
- **Resolved — shared arrow-button fallback:** `AesRoundArrowButton` now uses the localized next-step string when a caller does not provide a label. Existing callers with specific labels retain them. FR/EN/AR coverage was added.
- **Resolved — declaration-search test ambiguity:** one existing test used the first 10 characters of a generated reference, which also matched another seeded record. The test now searches the full reference in lowercase; the production search behavior was not changed.

### P2 — visual consistency and remaining limitations

- The application has SANAD theme tokens, `ThemeProvider`/`useTheme()`, Eva/UI Kitten integration, `AppText`/`AppTextInput`, and the `AppIcon` registry. Source usage is not fully uniform: some legacy AES surfaces still rely on fixed palette values rather than theme-derived colors. No contrast failure was established by this source-only pass; light/dark contrast remains a device check.
- Existing Arabic layout helpers and locale subscription are used across active screens. The source scan found no direct `I18nManager.isRTL` usage or direct native `<Text>`/`<TextInput>` in active AES screens. Native language names are intentional; comments and design documentation are not user-facing strings.
- Shared animated components use the existing reduced-motion mechanism where applicable, with source tests for the navigation reduced-motion branch. System reduced-motion behavior was not exercised on Android. `BreathingAnimation` remains an unreferenced component with an unguarded loop; it is not mounted in the audited active routes and was not changed.
- Increased text scaling, actual bounds/tap-edge behavior, Arabic mixed-direction rendering, dark-mode contrast, dialog focus, screen-reader announcements, and visual truncation remain NOT VERIFIED on device.

## Validation results

| Command | Result |
|---|---|
| `npm test -- --runInBand src/features/aes-guardian/__tests__/workspace-screen.test.tsx src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx src/features/aes-guardian/__tests__/declaration-workflow.test.tsx src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx` | PASS — 5 suites, 120 tests |
| `npm test -- --runInBand src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx` | PASS after correcting the non-unique search term in the test |
| `npm test -- --runInBand` | PASS — 69 suites, 1,411 tests, 0 snapshots |
| `npm run typecheck` | PASS — exit 0 |
| `npm run lint` | PASS — exit 0, 0 errors, 388 warnings |
| `git diff --check` | PASS |

The declaration-list migration test initially failed both in a full run and when isolated because its 10-character query matched two seeded references. This was a deterministic test expectation collision, not an order-dependent UI failure; after switching the test to the full generated reference, its focused run and the final full suite passed. Jest emitted existing React Native `act(...)` console warnings in some suites; they did not cause test failures. ESLint warnings are repository-wide, and no new lint errors were reported.

## Device acceptance still required

Before device acceptance can be claimed, build and install through the separately authorized Android workflow, then verify the route matrix at compact and baseline sizes, FR/EN/AR, light/dark, and increased font scales (at least 1.3×). Measure interactive bounds and neighbor overlap; exercise RTL navigation, mixed-direction identifiers, forms, validation, dialogs, keyboard and safe-area behavior; verify TalkBack traversal, selected/error announcements, focus return, and reduced-motion behavior; inspect contrast and clipping; and retain current screenshots/rendering evidence. No Android build, generated Android change, emulator run, or device acceptance was performed in this phase.

## Repository preservation

- Initial branch: `migration/aes-guardian`; HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`.
- The captured baseline contained **705** porcelain-v2 path records: 45 tracked working-tree modifications and 660 untracked paths. All baseline records and statuses remained unchanged in the pre-report comparison.
- This phase intentionally edited the following source/test paths; some were already modified before this phase and were preserved/integrated:
  - `src/localization/index.ts`
  - `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx`
  - `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
  - `src/features/aes-guardian/screens/SplashScreen.tsx`
  - `src/features/aes-guardian/screens/AdminReviewQueueScreen.tsx`
  - `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
  - `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
  - `src/features/aes-guardian/components/AesRoundArrowButton.tsx`
  - `src/features/aes-guardian/__tests__/workspace-screen.test.tsx`
  - `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
  - `src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx`
  - `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
  - `src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx`
  - `src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx`
- This report is the only new documentation path: `docs/SANAD_UI_ACCESSIBILITY_LOCALIZATION_ACCEPTANCE_REPORT.md`.
- No database schema, workflow authorization, state machine, navigation contract, dependency, Android manifest, generated Android artifact, or product backend changed.
- No stage, commit, push, fetch, branch switch, reset, clean, or stash operation was performed.
- Final branch/HEAD remain `migration/aes-guardian` / `490a302c3263c04d686ac85d0c96cc59220884ba`. Final porcelain-v2 status contains **713** path records: 52 tracked working-tree modifications and 661 untracked paths. Comparison against the 705-record baseline found **0 differences** for all baseline paths/statuses and **8 new status records**: the seven previously clean source/test paths shown above plus this report. All seven other edited paths were already present in the baseline status and remain present.
- Final `git diff --check`: PASS. The only output was Git's line-ending advisory for the pre-existing `src/features/aes-guardian/prevention-date-format.ts`; no whitespace error was reported.
