# SANAD P12 — Clinician Dashboard Implementation Report

**Disposition:** P12 source-level implementation is complete. Native/device visual acceptance remains pending; no device acceptance is claimed.

## Research materials consulted

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- Programme II and III architecture, clinical-validation, nursing-needs, bilingual-content and integrated-product audits.
- Existing clinician care-plan, follow-up, surveillance, OH coordination and dashboard reports.
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P11_P27_INCIDENT_TIMELINE_AND_FOLLOW_UP_SUMMARY_REPORT.md`

Programme I remains absent and was not reconstructed.

No dedicated P12 feature decision document was found in the researched corpus. P12 was implemented within the current live repository model and existing clinician role boundaries, without inferring a broader dashboard relationship.

## Repository baseline

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- React Native 0.76.9 / React 18.3.1 / Reanimated 3.18.2
- P03, P04, P05 and P11/P27 behavior remained active.
- No Android device or emulator was attached.
- No APK build or installation was performed.
- No Android/Gradle file was regenerated or deleted.
- No database migration or schema change was made.
- No clinical content, interval, PEP behavior, diagnosis, protocol or workflow authority changed.

Existing tracked modifications, untracked files, generated files and Android/Gradle cache paths were preserved.

## Data ownership and authorization

The live model provides explicit clinician assignment:

- `care_plans.assigned_clinician_user_id` identifies the clinician to whom a plan is assigned.
- `care_plans.incident_id` links the plan to exactly one nurse incident.
- `listClinicianCarePlans(requestingClinicianId)` performs `WHERE assigned_clinician_user_id = ?`.
- `getClinicianCarePlan(carePlanId, requestingClinicianId)` also requires both clinician role and matching assignment.
- Creating a care plan assigns it to the clinician who creates it.
- Unassigned recorded incidents are identified separately and are not merged into the assigned-plan dashboard.

The dashboard first calls `listClinicianCarePlans` for the current clinician, then retrieves each full plan only through `getClinicianCarePlan`. This preserves explicit assignment and avoids broad incident reads.

## Dashboard behavior

The clinician home now shows a compact dashboard when the active role is authorized for clinician care.

Displayed workload cards:

- Assigned plans.
- Plans requiring attention.
- Due milestones.
- Upcoming milestones.

Additional count definitions:

- Completed milestones count explicit `status === 'completed'` milestone rows.
- Due milestones count explicit planned milestones whose valid target date is on or before the local reference date.
- Upcoming milestones count explicit planned milestones with a valid future target date.
- Pending plans count plans that have no provided orientation or contain a planned milestone with no target date.
- Plans requiring attention count each plan once if it is pending/incomplete or contains a due milestone.

The dashboard does not calculate a clinical progress percentage and does not include `not_applicable` milestones in workload counts.

## Recent/relevant plans

The dashboard lists the assigned plans returned by the existing repository list, which is ordered by the care-plan `updated_at` and `id` in descending order. Each row shows:

- The existing incident local reference (`#incidentId`).
- The existing plan version.
- The next actionable clinician milestone and date when available.
- An explicit no-next-milestone state when no planned milestone is available.
- A direct route to `clinicianCarePlanDetail` with `carePlanId`.

The dashboard does not expose source-patient fields or clinician-private notes. Full plan projection retrieval occurs only to produce clinician-authorized values; private notes are not rendered.

## Clinical and privacy boundaries

- Dashboard data is limited to the current clinician's `assigned_clinician_user_id`.
- Non-clinician roles receive the existing restricted route or home behavior.
- Passed planned dates are presented only as due; they do not imply attendance or completion.
- Nurse-reported consultation `yes/no/pending` values remain nurse provenance or are shown only according to existing plan/provenance fields.
- Nurse-reported attendance does not increment the completed-milestone count.
- Clinician-confirmed completed milestones must have explicit `status === 'completed'` and clinician provenance in the live model.
- No patient identifiers or source-patient information are added.
- No diagnosis, PEP decision, risk score or clinical recommendation is calculated.

## P03/P04/P05/P11/P27 reconciliation

- P03 theme tokens drive dashboard surfaces, text, borders and warning/info states.
- P04 48dp practical foundation is preserved for plan cards and navigation controls.
- P05 keyboard behavior is unaffected; the dashboard is not an input-heavy screen.
- P11/P27 state helpers provide the shared due/upcoming/completed/pending classification.
- RTL uses the existing layout-direction helper for metric grid and plan rows.
- French, English and Arabic labels were added to the existing localization map.

## Loading, empty and unavailable states

The dashboard distinguishes:

- Loading: `app.loading`
- Empty workload: no assigned care plans
- Unavailable: repository retrieval failure

The dashboard reloads when the clinician home receives focus and whenever the active role or user changes.

## Screens and components covered

| Surface | P12 implementation |
|---|---|
| Clinician home | Assigned workload overview and relevant-plan navigation |
| Clinician care-plan queue | Existing queue remains the detailed assignment and unassigned workflow |
| Clinician care-plan detail | Existing direct destination remains unchanged |
| Shared care-plan helpers | P12 workload counts and next-milestone selection reuse P11/P27 state logic |

No nurse incident, declaration, prevention, surveillance, notification or Academy route behavior was changed.

## Files changed

- `src/features/aes-guardian/clinician-dashboard.ts`
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/features/aes-guardian/__tests__/clinician-dashboard.test.ts`
- `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`
- `src/features/aes-guardian/__tests__/workspace-screen.test.tsx`
- `src/localization/index.ts`
- `docs/SANAD_P12_CLINICIAN_DASHBOARD_IMPLEMENTATION_REPORT.md`

No staged, committed, pushed, fetched, pulled, reset, cleaned, stashed or branch-switched operation was performed.

## Testing

Baseline before P12:

| Check | Result |
|---|---|
| Full Jest | 93 suites / 1,759 tests passed |
| P11/P27/clinician focused baseline | Existing care and clinician suites passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Final P12 verification:

| Check | Result |
|---|---|
| Full Jest | 94 suites / 1,765 tests passed |
| Focused P12/clinician tests | 3 suites / 18 tests passed |
| P12/related care tests | 4 suites / 42 tests passed during implementation |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Focused tests cover:

- Assigned-plan filtering and navigation.
- Explicit due/upcoming/completed/pending counts.
- Missing orientation and target-date incomplete states.
- No double-counting attention plans.
- Nurse-reported attendance versus clinician milestone completion.
- Private-note absence from dashboard rendering.
- Clinician home role exit and locale behavior.
- Light/dark and Arabic RTL existing shared coverage.

## Baseline versus final failures

No baseline or final Jest failures remain after the P12 test-harness correction. No baseline or final TypeScript failures remain. No lint errors remain. ESLint warning count remains 376.

One transient full-suite failure identified that a workspace test mocked `@react-navigation/native` without `useIsFocused`. The mock was corrected for P12 dashboard focus behavior; no product workaround was added.

## Unresolved limitations

- No dedicated P12 approved feature decision document was found in the researched corpus; implementation stayed within the live care-plan model and repository authorization APIs.
- The dashboard does not include nurse-reported consultation as a completed milestone.
- The dashboard does not infer clinical completion from a passed target date.
- Unassigned incident counts are not shown as clinician workload because assignment is established only after plan creation.
- The dashboard does not expose private clinician notes or nurse-private incident details.
- Device-level layout and visual acceptance remain unverified.

## Native/device verification limitations

No Android device or emulator was available and no APK was built or installed. Native verification remains pending for:

- Narrow-screen metric grid wrapping.
- Arabic RTL plan-card placement.
- P03 light/dark/system status surfaces.
- P04 48dp touch and contrast behavior.
- P11/P27 date and milestone text readability.
- Dashboard refresh after returning from a clinician care-plan detail.

## Preservation check

Repository identity remained unchanged:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`

No generated Android/Gradle file was modified. No APK or native configuration artifact was created.

## Recommended next step

Perform an authorized Android visual/touch acceptance run on the clinician home, assigned-plan list and care-plan detail route. Verify narrow-screen metrics, Arabic RTL, P03 appearance modes and dashboard refresh after milestone updates without expanding into P13 surveillance analytics or other catalogue features.
