# SANAD B08-B1 — Production Guidance Fail-Closed Correction

**Disposition:** PARTIALLY CORRECTED  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`

## Repository state and sources

At the start of this batch the worktree was heavily dirty, with approximately 490 collapsed status entries. Existing changes were treated as user-owned. No Git staging, history mutation, dependency installation, Android/Gradle operation, or B08-C work was performed.

The two mandatory Markdown sources were read completely before repository inspection:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I remains absent and was not reconstructed. Also consulted the B08-B P6-OQ-012 redesign proposal and blocked correction report, `SANAD_B08-B_Independent_Final_Acceptance_Audit_v2.md`, `SANAD_B08-A_Persistence_Architecture_Reconciliation_v3.md`, `SANAD_B08-B_Final_Protocol_Provenance_Clarification.md`, `SANAD_B08-B_Final_Persistence_Boundary_and_Startup_Approval_Correction.md`, and the B08-B owner-baseline ratification/authorization verification report.

## Inspected entry points and root cause

Inspected the protocol configuration and startup approval verification, clinician care-plan queue/detail and creation route, nurse home/incident/detail/clinician-dashboard/first-aid flows, Personal Care schedule/reminder views, profile notification controls, and local notification initialization/reconciliation.

`clinicalProtocolConfig.ts` remains `pending_physician_approval`; its active version, reviewer, reviewer role, and approval date are all null. The clinician detail route previously exposed care-plan creation and schedule editing using `PV-7-pending-physician-approval`. Nurse and Personal Care screens could also present persisted plan-derived follow-up information, while local notifications reconciled milestone targets without requiring verified protocol approval.

## Changes and behavior

Added a shared guidance-state resolver. It permits the approved state only when configuration status, non-pending version, reviewer identity/role, valid approval date, and startup verification all agree on the exact protocol version. An exact pending configuration is labelled **awaiting approval**; missing, inconsistent, invalid, or mismatched verification is **unavailable**. Verification read failures are logged and fail closed.

The clinician creation and schedule-editing actions were removed; relevant screens now show explicit guidance state and retain read-only incident/export behavior. Nurse and Personal Care screens no longer present plan-derived schedules/reminders as active. The clinician dashboard and protocol-dependent first-aid content require verified approval. Existing OS reminders are cancelled and local scheduling is disabled; the current reminder implementation derives solely from clinical plan milestones. The profile control that implied those reminders could be activated was removed. English, French, and Arabic guidance-state messaging was added.

The current configuration has no approved protocol, so production guidance is not active. The approved state is covered at the resolver level, but no clinical content or protocol schedule was invented. No database rows were changed or deleted; no historical plan was retroactively authorized. Migrations 1–17 were not modified.

Files changed or added for this correction:

- `src/features/aes-guardian/clinical-guidance-state.tsx`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
- `src/features/aes-guardian/screens/PersonalCareScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
- `src/notifications/localNotifications.ts`
- `src/localization/index.ts`
- `src/features/aes-guardian/__tests__/clinical-guidance-state.test.ts`
- `src/features/aes-guardian/__tests__/clinical-guidance-screen.test.tsx`
- `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`
- `src/features/aes-guardian/__tests__/workspace-screen.test.tsx`
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `src/features/aes-guardian/__tests__/n5-interaction-navigation-polish.test.tsx`
- `src/notifications/__tests__/localNotifications.test.ts`

## Validation

- Focused guidance-state, pending clinician screen, and local-notification tests: **3 suites passed; 12 tests passed**.
- Focused Nurse Home reminder regression: **passed**.
- `npm run typecheck`: **passed**.
- `npm run lint -- --format stylish`: **exit code 0**. Linting the correction files after cleanup also exited 0 with no warnings.
- `git diff --check`: **passed**; Git emitted line-ending notices for existing dirty files.
- Broader clinician/nurse workflow run: **4 suites failed; 26 tests failed and 46 passed**. Failures include `jest.spyOn(...).mockResolvedValue/mockRejectedValueOnce is not a function` when tests spy on methods exposed through the bound `ApplicationDatabase` proxy, plus workflow fixture/test warnings. The complete failure set is not attributed to this correction or dismissed as pre-existing; it remains unresolved and prevents claiming the broader workflow gate passed.

## Remaining limitations and disposition

This is a production UI/application-flow fail-closed correction, **not full P6-OQ-012 persistence compliance**. Existing care-plan and milestone persistence remains in the schema and existing historical rows were deliberately preserved. The separate user-owned reminder/milestone persistence model and treatment of legacy ownership still require the previously identified owner/schema decision. The current OS notification path is disabled rather than replaced with standalone user-owned reminders.

Because focused checks pass but the broader workflow suites remain failing, disposition is **PARTIALLY CORRECTED**. This report does not claim B08-B acceptance.
