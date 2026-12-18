# SANAD B08-B — P6-OQ-012 Persistence Redesign Proposal

**Disposition:** PROPOSAL READY FOR OWNER DECISION  
**Mode:** Read-only architecture and migration design  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Worktree:** Dirty before this report; 1,126 detailed status entries (489 collapsed entries in the recorded status view). All existing changes were treated as user-owned. The requested report path was confirmed absent before creation.

## 1. Scope, sources, and evidence boundaries

The mandatory Markdown engineering blueprint and Academy master compendium were read completely before repository inspection. The Markdown blueprint still lists P6-OQ-012 as open at line 9282: “Is any B information to persist?” and gives “Transient orientation only” as the safe interim. The compendium is an archival source with provenance limitations. Programme I is absent and was not reconstructed.

The repository’s B08-A reconciliation (P6-OQ-012, sections 3 and 6) records a settled boundary: persist user-owned reminders and milestones; keep clinician-derived content transient and regenerate it from an approved protocol version. The B08-B provenance clarification and persistence correction report repeat that interpretation. The migration-13 ratification report ratifies migration 13 prospectively; it is not a separate P6-OQ-012 decision. The available record therefore contains a **document-control/approval discrepancy**: a primary blueprint question remains open while later B08 reports describe an approved decision. This proposal does not silently resolve it. The owner should ratify the operative boundary and the migration scope before implementation.

Also consulted: `docs/SANAD_B08-B_Independent_Final_Acceptance_Audit_v2.md`, `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation_v3.md`, `docs/SANAD_B08-B_P6-OQ-012_Final_Persistence_Correction.md`, `docs/SANAD_B08-B_Final_Protocol_Provenance_Clarification.md`, `docs/SANAD_B08-B_Owner_Baseline_Ratification_Final_Authorization_Verification.md`, and the master requirements/decision register. No missing decision or clinical approval is inferred.

**Fact** below means directly present in inspected source or a named report. **Proposal** means a design recommendation requiring owner approval. **Unresolved** means the available decision evidence is insufficient to choose safely.

## 2. Current repository facts

- `src/core/database/AesGuardianDatabase.ts` migration 12 creates `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders` (approximately lines 543–616). A plan contains clinician assignment, protocol version, referent, consultation and serology states, J15 indication, private note, and approval-provenance fields added later. Milestones have a required `care_plan_id`, standard clinical milestone codes, target date, state and updater provenance. Reminders have a required milestone parent and store generated category/title/message keys plus user read state.
- Migration 15 (approximately lines 680–792) rebuilds and copies these tables. It makes the incident reference nullable with `ON DELETE SET NULL` for plans, but leaves milestones dependent on plans and reminders dependent on milestones. The migration registry currently reaches 17. Migrations 1–17 are frozen under the task instructions; this proposal creates no migration.
- `src/core/database/authorized-care-plan-creation.ts` and `AesGuardianDatabase.createCarePlan()` provide a fixed, transaction-authorized create path. Authorization protects who may create a plan; it does not make clinician-derived plan fields user-owned or compliant with the persistence boundary.
- `src/features/aes-guardian/config/clinicalProtocolConfig.ts` declares `validationStatus: 'pending_physician_approval'`; active version, reviewer, role, and date are null. Follow-up interval/reference constants are present, but no approved active protocol content was identified. The screen also supplies `PV-7-pending-physician-approval` (`ClinicianCarePlanScreens.tsx`, approximately lines 277–328). A version label, interval constant, or matching version string is not approval evidence.
- The database’s `protocol_approval_records` schema stores protocol version, reviewer name, reviewer role, and approval date. It does not bind the approval record to a content digest. Runtime verification can fail closed against configured approval fields, but the inspected configuration has no active approval.
- The clinician screen’s unassigned state exposes a J0 date and plan-assignment action. Its active-plan state edits clinician assessments, dates, indications, milestone states, and a private note. The nurse/personal-care screen reads plans and refreshes protocol-derived reminders. These flows make the current pending-version path appear operational even though it cannot establish genuine approval.
- `deletePersonalExposureRecord()` deletes reminders linked to a plan, detaches the plan by setting `incident_id = NULL`, then deletes the incident (`AesGuardianDatabase.ts`, approximately lines 1797–1844). Existing care-plan/milestone data may therefore remain detached. This behavior and the P6-OQ-013 hard-delete decision require explicit reconciliation; no existing data should be silently rewritten or removed as part of this redesign.
- Existing plans, milestones, and reminders have mixed or unknown historical ownership/provenance. A null updater, missing approval snapshot, or matching later protocol version is not evidence that a row is user-owned or was authorized at creation.

### Ownership classification for new data

| Information | Proposed treatment |
|---|---|
| Clinician assignment, assessment, referent, private note, protocol recommendation, protocol-derived target date or schedule | Transient in-memory/session state only; regenerate from the exact approved protocol release. Never write these fields to personal durable storage. |
| User-authored reminder label/text and user-selected due date/time; user's read/dismiss/complete state | Durable user-owned reminder record, independent of a clinician plan. |
| User-authored milestone label and optional user-selected date; explicit user-confirmed completion state/time | Durable user-owned milestone record, independent of a clinician plan. Do not represent a protocol schedule or clinician-assigned milestone as user-owned. |
| Existing care plans, milestones and reminders | Preserve in place as legacy/unverified historical records. Do not backfill ownership, approval, or current status. Do not use as current guidance. |

## 3. Design alternatives

Both alternatives require a new, owner-authorized migration after version 17. They are designs only; no schema or migration was created.

### Alternative A — Add separate user-owned tables (recommended)

Leave the existing clinical tables intact for historical preservation and stop creating new durable clinician-derived plans/schedules. Add independent tables for user-owned items:

**`user_owned_milestones`**

- `id INTEGER PRIMARY KEY`
- `owner_user_id INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE`
- `incident_id INTEGER NULL REFERENCES nurse_incidents(id) ON DELETE SET NULL` (optional context only; domain writes must verify incident ownership)
- `label TEXT NOT NULL` (user-authored, not a protocol code or generated recommendation)
- `target_date TEXT NULL` (user-selected, not derived from protocol)
- `state TEXT NOT NULL CHECK (state IN ('active','completed','dismissed'))`
- `completed_at TEXT NULL`, `completion_confirmed_by_user_id INTEGER NULL REFERENCES demo_users(id)`
- `created_at TEXT NOT NULL`, `updated_at TEXT NOT NULL`
- A check constraint should require completion time and confirmer exactly when state is `completed`; the domain API should reject completion unless the user explicitly confirms it.

**`user_created_reminders`**

- `id INTEGER PRIMARY KEY`
- `owner_user_id INTEGER NOT NULL REFERENCES demo_users(id) ON DELETE CASCADE`
- `incident_id INTEGER NULL REFERENCES nurse_incidents(id) ON DELETE SET NULL`
- `milestone_id INTEGER NULL REFERENCES user_owned_milestones(id) ON DELETE SET NULL`
- `label TEXT NOT NULL` (user-authored; no generated clinical message key)
- `due_at TEXT NULL` (user-selected)
- `state TEXT NOT NULL CHECK (state IN ('active','read','dismissed','completed'))`
- `created_at TEXT NOT NULL`, `updated_at TEXT NOT NULL`, plus state timestamps as needed.
- Domain validation must ensure any linked milestone belongs to the same owner. Indexes should support owner/state/due-date queries.

No table stores the clinician-derived guidance itself, the protocol schedule, or a protocol-generated reminder. A transient guidance result may carry an approved protocol version and content digest in memory for display/audit context, but must not be copied into these tables.

**Foreign keys and deletion.** User deletion cascades that user’s separately owned rows. Deleting a milestone detaches a linked reminder (`ON DELETE SET NULL`) so the user-created reminder itself is not silently lost. Deleting an incident detaches optional context (`SET NULL`); it must not delete unrelated user-owned entries. Before a personal-record deletion, the UI should disclose linked user-owned items and obtain an explicit choice if policy allows deleting them. Whether the user may delete linked items as part of the record deletion, detach them, or must choose separately remains an owner decision. A domain transaction must enforce owner matching because the single-column incident FK does not encode ownership.

**Migration from v17.** Add only new tables, indexes, and narrowly scoped consistency triggers if required; do not copy any legacy plan, milestone, or reminder rows into them. Existing rows remain byte-for-byte unchanged and are exposed, if needed, only through a clearly marked legacy/unverified read-only view. No migration-time ownership or approval classification is performed. Migration failure must roll back the new DDL transaction; no production rollback may drop these tables after they contain user data. An application rollback should leave the additive schema intact.

**Compatibility/risk.** This has the smallest blast radius and cleanest ownership boundary, but requires new APIs and UI, and old plan-based reminders will no longer be the source of active reminders. Historical data remains available only as unverified history, subject to approved retention/deletion rules. It avoids rewriting mixed-provenance rows, but duplicates some reminder-state concepts during transition and requires a deliberate old-screen cutover.

### Alternative B — Rebuild current milestone/reminder tables with explicit source classes

In migration 18, rebuild the existing tables append-only into a constrained shared model, adding `record_source` such as `legacy_unverified` or `user_owned`, allowing nullable `care_plan_id` and `milestone_id`, and adding explicit `owner_user_id`, user-authored label/date fields, and a distinct user-confirmed state. Keep clinician plans in the legacy clinical table but prohibit new durable clinical plan creation. Existing rows are copied unchanged and tagged only `legacy_unverified`; they must never be treated as user-owned merely because updater fields are null. New writes use only `user_owned` rows and cannot contain protocol codes, generated schedules, or clinician content. Constraints/triggers must prohibit invalid combinations (for example, user-owned rows with a clinical plan parent or legacy rows being updated into user-owned state).

User-created reminders would have an owner and optional user-milestone link, with nullable milestone linkage so standalone reminders survive milestone deletion. Incident and milestone links should detach rather than cascade; user deletion remains an explicit cascade. New user milestones would be independent of clinician plans. The old application projection would have to filter out `legacy_unverified` and never infer approval from plan version.

Migration 18 would need table rebuilds, faithful row-for-row copying of every existing column, index/trigger recreation, and post-migration count/value/FK checks. It must not synthesize source values for old rows beyond a fixed legacy marker that means “unknown,” and must preserve IDs, timestamps, state, and content. Rollback after writes to the new shared model is high risk: old application versions cannot represent standalone rows, and reconstructing old non-null FKs would require dropping or transforming user data. This approach offers a unified query/API surface but increases migration and query complexity, risks accidental legacy promotion, and creates a larger compatibility burden than Alternative A.

### Comparison

| Criterion | Alternative A: separate tables | Alternative B: rebuilt shared tables |
|---|---|---|
| Ownership boundary | Structural separation; strongest and easiest to audit | Depends on every query/write honoring source discriminators and constraints |
| Historical preservation | Leaves legacy rows untouched | Requires exact table rebuild/copy; more opportunities for loss or reinterpretation |
| Migration risk | Low-to-moderate, additive DDL | High, table rebuild and compatibility-sensitive data copy |
| API/UI transition | New isolated APIs; legacy APIs can be retired independently | Existing API shape can be adapted, but callers must distinguish several source classes |
| Accidental current-guidance exposure | Lower; separate tables cannot be confused with active user items by ordinary join | Higher; shared projections can include legacy or clinician-derived rows by mistake |
| Rollback after new writes | Keep additive schema; app rollback can leave it in place | Difficult; standalone rows cannot be represented by old mandatory FKs |

**Recommendation (proposal, not owner approval): Alternative A.** Independent user-owned tables make it harder for ordinary plan projections to misrepresent clinician-derived content as personal state, preserve historical rows without data conversion, and reduce the migration’s destructive surface. The separation should be reinforced by domain-specific APIs and restricted low-level database access, not by naming conventions alone.

## 4. Protocol approval and transient regeneration

**Verified:** the current protocol configuration is pending, with null active version/reviewer/role/date and no approved content source identified. Current interval constants and the pending string `PV-7-pending-physician-approval` cannot generate approved clinical guidance.

**Proposed activation contract:** guidance is available only if (a) an immutable, versioned protocol content artifact exists; (b) its exact version and cryptographic content digest match an approval manifest; (c) approval is explicitly in an approved/published state; (d) reviewer identity, authorized role, and approval date are present and validated against an owner-approved authority policy; and (e) runtime loading verifies the same artifact digest. The current approval table does not bind approval to content, so either an approved signed/versioned manifest or a narrowly added digest field and trusted artifact mechanism is needed. A version match alone, including a later approval for an old version, must not activate historical care plans.

No protocol version, reviewer, role, date, digest, schedule, or clinical content is supplied by this proposal. Those require genuine owner/clinical approval and source evidence. When the contract fails, return no guidance and no protocol-derived schedule; do not fall back to pending constants or cached plan rows.

## 5. Application API and production UI

Replace durable `createCarePlan()` behavior with a read-only/transient `getApprovedGuidance(incidentId, requestingUserId)`-style domain operation that validates the incident and owner, resolves the exact approved artifact, and returns a typed in-memory view. It must not accept a SQL callback or write a care plan. Any clinician-entered assessment/assignment remains transient unless a separate owner-approved persistence decision explicitly changes the boundary.

Add narrowly scoped user operations such as `createUserReminder`, `completeUserMilestone`, `listUserReminders`, `listUserMilestones`, and `dismissUserReminder`. They must enforce authenticated owner identity, incident/milestone ownership, explicit user confirmation for completion, and only write the new user-owned tables. Existing transaction authorization for unrelated protected data remains unchanged.

The production clinician and nurse screens must display exactly one of these states:

1. **Approved guidance available:** show guidance generated in memory from the verified approved artifact, with its exact version/provenance. Do not show it as a saved care plan or persist its schedule.
2. **Awaiting approval:** explain that the protocol is not approved and no clinical guidance/schedule is active. The clinician assignment/create-plan action and protocol-derived date/status editors must be disabled or absent.
3. **Guidance unavailable:** explain that no approved content is configured or its verification failed; show no recommendation, interval, derived reminder, or pending-version “active” affordance.

The current pending-version create action must not appear successful or actionable. Personal-care views should keep explicit user-owned reminders/milestones visually separate from transient protocol guidance and from legacy/unverified historical plans. Exports must never serialize transient guidance as an authorized/persisted plan; legacy entries, if export is owner-approved at all, require an unmistakable historical/unverified label and explicit user selection.

## 6. Historical records, retention, and deletion

- **Plans without creation-time provenance:** retain unchanged as legacy/unverified; exclude from current guidance, current schedules, generated reminders, and any “approved plan” count. Never backfill approval or promote them when a matching protocol is later approved.
- **Milestones with mixed/unknown ownership:** leave in existing tables unchanged. Do not copy to `user_owned_milestones`; a missing updater is not proof of user ownership. Historical read-only access and any future deletion require an owner-approved retention policy.
- **Existing reminders linked to historical milestones:** preserve their stored read/read-state and provenance as historical legacy data; do not regenerate or treat them as currently due clinical reminders. Do not migrate them into the new reminder table.
- **Detached plans after personal-record deletion:** preserve existing rows until a separate retention decision. Do not reattach, relabel, or silently delete them. The current behavior conflicts with the stated P6-OQ-013 hard-delete expectation if detached content can retain personal data; the owner must decide scope and retention before changing deletion behavior.
- **User deletion requests:** new user-owned rows must be deletable by the owner through an explicit, transactional operation. Deleting the user account should cascade that user’s rows. For personal-record deletion, decide whether incident-linked user entries are explicitly deleted, detached and retained, or offered as a separate user choice; no automatic deletion or indefinite retention is assumed. The user-facing warning must state exactly what is removed or retained.

## 7. Risks and verification strategy

Before implementation, obtain a database backup/restore test plan and preserve a pre-migration copy. Migration 18 should be additive under Alternative A, run transactionally, verify schema version and foreign keys, and leave all existing row counts and values unchanged. Never add a destructive down-migration once user-owned rows exist.

Focused tests should prove:

- Pending, missing, mismatched, or digest-invalid protocol approval produces no guidance and no durable plan, milestone schedule, or derived reminder.
- A genuinely approved artifact regenerates guidance in memory only; database snapshots before/after are identical for clinical tables.
- User-created reminders and explicitly user-confirmed milestones persist independently of any care plan; owner isolation and status transitions are enforced.
- Deleting a milestone does not silently delete a linked user reminder; incident deletion follows the explicit owner-approved linked-data choice.
- Existing historical plans/milestones/reminders retain exact stored values and are never promoted, copied, or treated as current.
- Synthetic incidents and any legacy synthetic plans remain excluded from genuine clinical projections, notifications, and exports.
- Existing authorization, transaction rollback, and synthetic-isolation tests continue to pass.
- Migration failure rolls back only new schema changes; application rollback does not drop new user data.

These are proposed tests, not executed tests. No implementation tests were run for this read-only design task.

## 8. Owner decisions required before implementation

1. **Resolve P6-OQ-012 document discrepancy:** ratify whether the B08-A/B boundary is controlling despite the blueprint’s still-open question; confirm that clinician-derived plans, schedules, private notes, and protocol-derived reminders must not be newly persisted.
2. **Authorize migration 18 after schema 17** and choose Alternative A or B. Confirm that legacy rows remain unchanged, unverified, and non-authoritative.
3. **Identify the approved protocol artifact and authority:** approved content/version, reviewer authority/role rules, approval date evidence, content integrity mechanism, and publication/withdrawal process. Until supplied, guidance remains unavailable.
4. **Define user-owned milestone semantics:** what labels and due dates users may create, whether user confirmation is the only completion evidence, and whether a clinician may record user-confirmed status only after an explicit user action.
5. **Define reminder semantics:** whether standalone reminders may contain free text, allowed content/privacy constraints, date/time requirements, and whether reminders can be tied to incidents.
6. **Resolve deletion/retention interaction:** what happens to linked reminders and milestones on personal-record deletion; how detached historical clinician content is retained or deleted under P6-OQ-013; whether users can delete legacy care history.
7. **Approve legacy visibility/export:** whether historical/unverified care-plan data remains visible in-app or exportable, and what warnings/consent are required.

## 9. Change confirmation

This task created only `docs/SANAD_B08-B_P6-OQ-012_Persistence_Redesign_Proposal.md`. No source code, schema, migration, test, configuration, or prior report was changed. Migrations 1–17 remain unchanged. No database mutation, dependency installation, Git staging/commit/push/fetch/reset/clean/checkout/stash, Android/Gradle/APK/emulator/device operation, or B08-C work was performed. No implementation or B08-B acceptance is claimed.
