# SANAD Transition — Phase 3: Medical Care Orientation & Follow-Up Schedule Report

## A. Executive summary

**FINAL DISPOSITION: PASS**

Phase 3 adds confidential in-person care orientation, nurse/clinician consultation provenance, J0 completion status, conditional J15/M1.5/M3 follow-up, deterministic offline reminder evaluation, and additive SQLite Migration 12. No laboratory values, diagnostic interpretation, PEP selection, or OS background alarm behavior is implemented.

## B. Pre-start gate & repository baseline

- Confirmed branch `migration/aes-guardian` and HEAD `490a302c3263c04d686ac85d0c96cc59220884ba`.
- Read `docs/SANAD_TRANSITION_PHASE_2_REPORT.md` and `docs/SANAD_NURSE_SPECIALISED_PRODUCT_TRANSITION_AUDIT.md`.
- Phase 2 was recorded PASS with 73 suites / 1,457 tests passing.
- Captured the pre-work porcelain-v2 status outside the repository at `C:\Users\User\.copilot\session-state\548c076b-e93a-49c4-acd1-dafa1769ecc9\files\transition-phase3-initial-status.txt` (1,191 records).
- All pre-existing worktree paths were preserved. No Android build, APK, package manifest, migration 1–11 edit, stage, commit, push, fetch, reset, clean, stash, or branch switch was performed.

## C. SQLite Migration 12 & care-plan / milestone repository contracts

- Incremented the current schema version from 11 to 12 and appended Migration 12 after Migration 11.
- Added `care_plans` with owner/incident linkage, assigned clinician, plan version, in-person referent orientation, consultation provenance/status/date, J0 status/provenance/completion date, conditional J15 status, and clinician-private note.
- Added `follow_up_milestones` for J0, J15, M1.5, and M3 with local target dates and `planned | completed | not_applicable | deferred` lifecycle.
- Added `care_follow_up_reminders` for generic, idempotent in-app reminders with no clinical result or source-patient details.
- Added owner-scoped nurse projections and assigned-clinician projections. Nurse projections omit clinician-private fields; quality/tech/admin roles are denied.
- Added file-backed v10→v12 and v11→v12 migration coverage, FK checks, owner isolation, J15 conditional enforcement, and lab-value/privacy guards.
- Updated synthetic demo seeding and demo reset so synthetic Phase 3 care records are explicit, isolated, and reset/reseeded safely.

## D. Care orientation, confidential J0, conditional J15/M1.5/M3 & in-app reminders (PV-7)

- `PersonalCareScreen` provides in-person occupational-health orientation, consultation `Oui / Non / En attente` controls, provenance badges, J0 status controls, and an `AesEventTimeline` follow-up view.
- J15 remains inactive by default and can only be activated by the assigned clinician with an explicit target date.
- M1.5 and M3 dates are persisted only through the clinician-owned care-plan workflow; no schedule or J15 eligibility is inferred by the nurse UI.
- Added a deterministic calendar evaluator for `upcoming_soon`, `due_today`, `overdue`, and `planned`; deterministic due-date helpers use ISO local dates.
- The Home and Care surfaces refresh and show generic due-reminder banners on launch/focus.
- Reminder generation is idempotent and clears stale active reminders when reference dates advance.
- The UI and code state that reminders are in-app only and that OS background alarms are not present.

## E. Confidentiality, provenance & notification-resolver security verification

- Nurse confirmation provenance is stored as `nurse`; assigned-clinician confirmation is stored as `clinician`.
- J0 stores only pending/completed/not-applicable status and completion date/provenance; no lab values or result strings are accepted or projected.
- Nurse repository projections exclude `clinician_private_note` and assignment identifiers.
- Clinician routes are restricted to `occupational_health_clinician`; nurse routes remain owner-scoped.
- Reminder navigation revalidates the active role, persisted identity, and reminder ownership. Missing, stale, malformed, cross-user, and excluded-role targets fail safely.
- Visible reminder strings contain no incident dates, laboratory information, clinical conclusions, or internal identifiers.

## F. Automated verification (run after final code edit)

- `npm test -- --runInBand`: **75 suites passed; 1,467 tests passed; 0 skipped; exit 0; 107.799 seconds**.
- `npm run typecheck`: **exit 0**.
- `npm run lint`: **exit 0; 0 errors, 376 warnings**.
- `git diff --check`: **exit 0**.

## G. Open clinical confirmations flagged for supervising physician

- PV-7 approval is required for J0, J15, M1.5, M3 interval policy and date calculation.
- Confirm J15 activation conditions, source context requirements, deferral rules, and whether M1.5 means 45 days or 1.5 calendar months.
- Confirm J0 timing, whether J0 status is required for each case, and approved representation of not-applicable cases.
- Confirm in-person referent terminology and the approved contact/orientation process.
- Future native capability separately requires approval if OS background reminders are desired.

## H. Files modified & created

**Modified:** `App.test.tsx`; `src/core/database/AesGuardianDatabase.ts`; `src/core/database/types.ts`; `src/core/database/index.ts`; `src/core/index.ts`; `src/core/database/__tests__/database.test.ts`; `src/core/database/__tests__/migration8.test.ts`; `src/core/database/__tests__/migration9.test.ts`; `src/core/database/__tests__/migration11-nurse-incidents.test.ts`; `src/features/aes-guardian/config/clinicalProtocolConfig.ts`; `src/features/aes-guardian/navigation/notification-navigation-resolver.ts`; `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`; `src/features/aes-guardian/index.ts`; `src/localization/index.ts`; `src/navigation/AppNavigator.tsx`; `src/navigation/AesGuardianTabNavigator.tsx`; `src/navigation/routes.ts`.

**Created:** `src/features/aes-guardian/care-follow-up-reminders.ts`; `src/features/aes-guardian/screens/PersonalCareScreen.tsx`; `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`; `src/core/database/__tests__/migration12-care-plans.test.ts`; `src/features/aes-guardian/__tests__/care-follow-up-phase3.test.ts`; `docs/SANAD_TRANSITION_PHASE_3_REPORT.md`.

**Removed:** None.

## I. Final disposition

**PASS.** Phase 3 meets the in-person care, confidential J0, conditional follow-up, reminder, migration, confidentiality, localization, and automated-verification criteria. Clinical schedule and J15 settings remain explicitly pending supervising-physician approval. The Phase 4 pre-start gate is ready: this report records PASS and SQLite schema version 12.
