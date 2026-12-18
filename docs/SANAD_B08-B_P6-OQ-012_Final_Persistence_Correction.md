# SANAD B08-B — P6-OQ-012 Final Persistence Boundary Correction

**Date:** 2026-12-16  
**Mode:** Focused implementation assessment; blocked before schema or source changes  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Disposition:** **BLOCKED — OWNER DECISION REQUIRED**

## Result

The HIGH-severity P6-OQ-012 persistence violation is confirmed, but no implementation change was made. The existing schema cannot independently persist user-owned milestones and reminders without anchoring them to a clinician-derived care plan. Reusing the current rows, omitting a care plan while retaining milestone state, or fabricating a placeholder plan would either continue persisting clinician-derived data or violate the existing foreign-key model. A separate user-owned persistence model requires a migration after version 17.

The instruction was to stop and explain this limitation before introducing a migration. Migrations 1–17 remain unchanged, and no new migration was created. No user data or historical records were modified.

## Sources and decision evidence

Read completely before repository inspection:

1. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
2. `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I remains absent and was not reconstructed. Also inspected:

- `docs/SANAD_B08-B_Independent_Final_Acceptance_Audit_v2.md`
- `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation_v3.md`
- `docs/SANAD_B08-B_Final_Protocol_Provenance_Clarification.md`
- `docs/SANAD_B08-B_Final_Boundary_Hardening_and_Verification.md`
- `docs/SANAD_B08-B_Owner_Baseline_Ratification_Final_Authorization_Verification.md`
- Relevant B08-B persistence-boundary and lifecycle correction reports.

The B08-A reconciliation and later B08-B provenance report identify P6-OQ-012 as requiring durable user-owned reminders/milestones and transient clinician-derived content regenerated from an approved protocol. The engineering blueprint still labels P6-OQ-012 as an owner question and gives “transient orientation only” as the safe interim state. The migration-13 ratification report is not a separate ratification of P6-OQ-012. The available record therefore contains an approval/document-control discrepancy; this assessment does not infer a new owner decision.

The code’s `src/features/aes-guardian/config/clinicalProtocolConfig.ts` sets `validationStatus` to `pending_physician_approval` and all active protocol version/reviewer/date fields to `null`. No approved protocol version/content was identified for regeneration. Existing database verification is designed to fail closed without a matching approval row, but a pending version string is not approval evidence.

## Repository state and scope inspected

The repository root, branch, and HEAD matched the values above. Before this report was created, the worktree already contained 1,125 status entries, with extensive tracked and untracked changes. Those changes were treated as user-owned. The report path was confirmed absent before creation.

Inspected the care-plan creation helper and service method, care-plan/milestone/reminder schema, reminder creation and read-state methods, projections/exports, production clinician screen, nurse journey, deletion/detached-plan behavior, protocol configuration, and relevant database tests. Key locations:

- `src/core/database/AesGuardianDatabase.ts`
  - Migration 12 schema: `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders` around lines 540–616.
  - Migration 15 table rebuild and copied legacy rows around lines 680–792.
  - Approved-protocol configuration/verification around lines 1002–1079 and 1177–1183.
  - Existing care-plan projections around lines 2132–2274.
  - Reminder generation and read state around lines 2479–2679.
  - Confirmed personal-record deletion and detached plan behavior around lines 1797–1844.
  - `createCarePlan()` around lines 2037–2061.
- `src/core/database/authorized-care-plan-creation.ts`: typed validation and durable plan/milestone inserts around lines 12–179.
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`: production creation action and hardcoded `PV-7-pending-physician-approval` around lines 277–328.
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`: reminder display/read callers and nurse plan projections.
- `src/features/aes-guardian/config/clinicalProtocolConfig.ts`: no active approved protocol version/content.

## Root cause and persistence classification

`createCarePlan()` currently writes a durable `care_plans` row and multiple `follow_up_milestones` rows through the authorized transaction. The authorization boundary validates access and approval provenance but does not make the stored clinician-derived content user-owned.

| Data | Current persistence/ownership classification |
|---|---|
| `care_plans.assigned_clinician_user_id` | Clinician assignment; not user-owned milestone data. |
| `plan_version`, approval snapshot fields | Protocol provenance metadata. A `pending-physician-approval` value cannot establish approval. |
| `referent_type`, orientation and clinical assessment/status fields, clinician private note | Clinician-derived content; must not be durably created as personal-record guidance under the stated boundary. |
| `follow_up_milestones.target_date` and initial scheduled status | Clinician-derived schedule in the current create flow. |
| Milestone completion/status | Mixed provenance in the existing schema; can be user-owned only when explicitly user-confirmed and represented separately from a clinician-supplied target/schedule. |
| Reminder owner/read state | User-owned interaction state. Current reminder rows are generated from milestones and cannot exist without a milestone parent. |
| Existing historical plans, milestones, reminders | Mixed/legacy data; provenance cannot safely be reclassified from the current row shape alone. Preserve without retroactive authorization or silent deletion. |

Schema facts causing the block:

1. `follow_up_milestones.care_plan_id` is `NOT NULL` and references `care_plans(id)`.
2. The milestone table stores the code, target date, state, completion time, updater and timestamps together; it has no independent user-owned milestone identity/source classification.
3. `care_follow_up_reminders.milestone_id` is `NOT NULL` and references `follow_up_milestones(id)`. The current refresh path derives reminders from approved plan milestones.
4. A care-plan row requires clinician assignment and a protocol version and includes clinician-derived fields. Creating one as a technical parent would preserve prohibited durable state, even if its projection were hidden.
5. Existing deletion deliberately detaches and retains a care plan with its milestones. Rewriting or deleting those rows as part of this correction could destroy historical/user state or imply provenance not present.

Thus, the current schema can retain existing user read-state and historical reminder/milestone rows, but it cannot safely express new user-owned milestone/reminder state independently of clinical-plan persistence. A distinct user-owned milestone/reminder schema and carefully specified handling of legacy rows would require a new migration after 17. No such migration is authorized in this task.

## Before/after behavior

| Area | Before | This assessment |
|---|---|---|
| New care-plan creation | Attempts to persist clinician-assigned plan and milestone schedule using a pending version; startup approval normally fails closed because configured active protocol fields are null. | Unchanged; no source changes. The path remains known noncompliant if a caller supplies a matching test/approval record, and must not be treated as corrected. |
| Approved guidance | No approved version/content is configured in the protocol configuration. | No content was fabricated. Safe runtime state remains unavailable until a genuine approved protocol source exists. |
| Existing care plans/milestones/reminders | Persisted, with mixed historical provenance; some plan projections are sanitized by provenance checks. | Left intact. No historical row was deleted, rewritten, relabeled, or retroactively authorized. |
| Reminder/read state | Reminder rows are linked to plan milestones; user read state can be updated. | Left intact. No existing reminder state was changed. |
| User-owned standalone milestones/reminders | Not representable independently under current foreign keys/domain API. | Still unsupported pending an authorized schema change. |

The production UI’s pending plan action is not repaired in this blocked batch; it must be replaced with an explicit unavailable/pending-guidance state when implementation resumes. Until then, the current path must not be represented as successfully activating approved clinical guidance.

## Historical-data treatment

No existing care-plan, milestone, reminder, or incident row was changed or removed. Historical care plans without creation-time provenance remain unverified and must not become current merely because an approval record is added later. Existing milestone/reminder provenance is mixed and cannot be safely reclassified as user-owned or clinician-derived from the schema alone. No provenance was invented.

## Tests and validation

No implementation was made, so no test result is claimed as evidence of correction. The requested database/workflow suites, typecheck, lint, and `git diff --check` were **not run** in this blocked assessment; they cannot validate a correction that could not safely be implemented without the required schema decision. No dependency installation or autofix was performed.

## Required owner decisions to unblock

1. Authorize or reject a new migration after 17 that separates user-owned milestone completion and user-created reminders from clinician-derived plan/schedule data. The migration design must preserve old rows as legacy/unverified and must not infer ownership from missing updater provenance.
2. Provide or identify the genuinely approved protocol content/version and approval authority needed to regenerate transient clinical guidance. Until then, clinical guidance must remain unavailable; a pending label/version is not approval.
3. Confirm the allowed handling and retention of detached historical care-plan content after personal-record deletion, or provide an already-approved retention decision.

Once these decisions exist, implementation can add independent user-owned persistence, keep clinician-derived data transient, render the explicit unavailable state when approval is absent, and test that approved guidance is regenerated without writing clinical content. No B08-B acceptance is claimed.

## Read-only and change confirmation

No implementation, test, configuration, migration, database, or Android file was changed. Migrations 1–17 remain unchanged. No Git staging, commit, push, fetch, reset, clean, checkout, or stash was performed. No dependencies were installed and no Android/Gradle/APK/emulator/device operation or B08-C work was performed. The sole file created in this batch is this report.
