# SANAD B08-A - Persistence Architecture Reconciliation (Final Policy Reconciliation)

**Status:** Source gate passed; architecture reconciled against approved owner decisions  
**Date:** 2026-12-15  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35` (as recorded by B06/B07; not independently refreshed)  
**Scope:** Read-only architecture reconciliation. B08-A is documentation-only; no subsequent implementation stage is authorized by this report.

## 1. Disposition

The mandatory source gate passed. The Markdown and DOCX engineering blueprints were both confirmed fully readable and substantively equivalent. The Academy master compendium was also fully readable and reviewed, including its archival limitations, curriculum gaps, evidence boundaries, and session-only constraints. Programme I was not reconstructed.

The current repository has an append-only SQLite migration chain through version 14, with separate institutional/legacy declaration records and owner-scoped Pillar A personal exposure records. It also persists Pillar B care-plan and milestone data and generates persistent reminder rows. That implementation must be reconciled with the approved Pillar B boundary: user-owned reminders and milestones may persist; clinician-derived content is transient and regenerated from an approved protocol version, with protocol-version provenance preserved where applicable. Existing care-plan persistence is provisional implementation, not permission to persist all clinician-derived content.

The user's approved hard-delete right is not fully implemented: `deletePersonalExposureRecord` rejects deletion when a dependent care plan exists, and the schema's foreign-key cascade means a direct incident delete would also remove linked care-plan data, milestones, and reminders. Deletion must not be redefined as archival, indefinite retention, or an automatic cascade. The approved PDF export/share path is permitted; current source includes user-initiated local PDF generation and a system share sheet, but does not show the required personal-record footer or a dedicated print action. Encryption, backup/extraction, and offline runtime evidence remain incomplete.

This report distinguishes approved policy, current implementation, discrepancies, risks, recommendations, and evidence not collected. Earlier P6-OQ labels found in older documents are historical: they are not treated as unresolved where the later approved decisions described here settle the policy.

## 2. Source gate and evidence boundaries

| Required source | Gate result | Evidence treatment |
|---|---|---|
| `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` | Exists and fully readable | Compared with the DOCX counterpart; substantively equivalent. Its archived repository snapshot is not a substitute for inspecting the current working tree. |
| `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx` | Exists and fully readable | Substantively equivalent to the Markdown blueprint. Formatting differences do not change applicable requirements. |
| `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx` | Exists and fully readable | Reviewed as an archival compendium with stated provenance limitations; it does not reproduce every historical conversation or prove current application behavior. |

The Academy evidence does not justify inventing missing curriculum. In particular, six Pillar I archival packages remain distinct from four M1 application slots without an approved crosswalk; M2 Lesson 3 remains a gap; Pillar V is not a complete approved course; and storyboards/concepts do not evidence produced videos. The archive does not prove clinical approval, publication, learner outcomes, device behavior, or current implementation. No missing Programme I material was reconstructed.

**Evidence hierarchy:** the approved decisions and boundaries stated in the current owner direction; inspected current repository files; then dated implementation/audit reports for history and prior test results. B02's migration inventory ending at 13 is superseded as a statement of current schema by the live `CURRENT_SCHEMA_VERSION = 14` and B07's migration-14 report. Older open-question labels are not used to reopen settled owner decisions.

**No runtime claims:** no build, test suite, migration execution, Android/device run, packet capture, export/share runtime test, backup/extraction test, or cryptographic test was performed for this report.

## 3. Approved owner decisions and current implementation

The policy column below is authoritative for this reconciliation. Implementation status is a separate description of repository evidence and does not change or reopen the approved decision.

| Decision | Approved owner decision | Current implementation and disposition |
|---|---|---|
| **P6-OQ-010 - Pillar A fields** | The approved user-facing personal-record field set is exactly: exposure date/time; exposure type; body-fluid category; source status, including unknown; exposure setting; and the user's own PEP note. These are personal/user-owned fields. No source-patient identifiers or source-patient data are included. | Migration 14 adds `body_fluid_category`, `exposure_setting`, `user_pep_note`, user-only `pep_note_owner`, and `personal_lifecycle` to `nurse_incidents`; date/time and exposure type pre-exist. B07 reports not all migration-14 fields are exposed through the UI. The wider table also contains inherited/technical fields listed in Section 5; their presence does not make them approved user-facing fields. |
| **P6-OQ-011 - A-to-B handoff** | Handoff is explicit and user-confirmed, limited to its approved allowlisted payload; it is not silent full-record transfer or reverse synchronization. | B06's domain contract permits confirmation, exposure type, exposure date, and body-fluid category only. A complete handoff workflow is not evidenced as implemented. |
| **P6-OQ-012 - Pillar B persistence** | Persist **user-owned reminders and milestones**. **Clinician-derived content is transient** and regenerated from an approved protocol version. Preserve protocol-version provenance where applicable. Existing care-plan tables are provisional and do not authorize persistence of all clinician-derived content. | Current code persists broad `care_plans` and `follow_up_milestones`, including clinician-derived plan details, target dates/status, and private notes. It also stores reminder rows keyed to those clinician-linked milestones. `plan_version` is persisted, but the inspected creation path uses `PV-7-pending-physician-approval`; this does not establish an approved protocol version or prove regeneration from one. The current schema therefore exceeds the approved boundary. Detailed field-level comparison is in Section 6. |
| **P6-OQ-013 - User deletion** | The user has explicit control to hard-delete their personal exposure record after a warning. There is no automatic expiry. The right is not replaced by archival, soft deletion, or indefinite retention. | The database method requires explicit confirmation and ownership, but blocks deletion when any dependent `care_plans` row exists. Migration 12's composite foreign key declares `ON DELETE CASCADE` on the care-plan reference to the incident, so deleting the incident cascades to its care plan; milestones and reminders then cascade through their parent rows. The dependency guard is an implementation discrepancy, and the cascade creates a separate data-separation issue. |
| **P6-OQ-014 - Encryption** | Use SQLCipher database encryption, wrap/protect the database key with Android Keystore, and allow database access only after device unlock. | The inspected `DatabaseService` opens `op-sqlite` with `open({ name })` and configures WAL/foreign keys; no SQLCipher setup or Keystore key wrapping was found. Ordering database access behind device unlock was not verified. No cipher parameters or key-recovery policy are inferred here. |
| **P6-OQ-015 - Backup/extraction** | Set `android:allowBackup="false"`; configure extraction rules to exclude the database; inform users that their records remain on their device. | `allowBackup="false"` is present. No `dataExtractionRules` or `fullBackupContent` rule was found under the inspected Android app source. Localized UI strings state that personal records are stored on the device and not sent to HR / are stored locally, but platform backup and device-transfer behavior has not been tested. |
| **P6-OQ-016 - PDF export/share** | Permit user-initiated local PDF export, a footer identifying the PDF as a personal record and not an institutional report, printing, and sharing through the system share sheet. | User-initiated local PDF generation and system `ACTION_SEND` share sheet are present. PDF wording disclaims an institutional filing but does not identify the document as a personal record in the inspected footer/payload. A page-number footer and `DEMO - UNOFFICIAL` watermark exist. No dedicated print action/API was found; whether a system share-sheet target can print depends on the device and was not verified. Additional fields included in the PDF need review against the approved record field set. This allowed export/share path is **not** itself a policy discrepancy. |

The approved decisions are not unresolved. The repository gaps and missing runtime evidence identified here are compliance work, not a basis to revise those decisions.

## 4. Repository persistence architecture and migrations 1-14

**Verified source:** `src/core/database/AesGuardianDatabase.ts` sets `CURRENT_SCHEMA_VERSION = 14` and lists ordered migrations 1 through 14. `src/core/database/DatabaseService.ts` wraps `@op-engineering/op-sqlite`; it opens a named database, enables WAL by default, and enables foreign keys. Its inspected connection setup does not configure encryption.

| Migration(s) | Persistence responsibility found in source |
|---|---|
| 1-10 | Initial schema and legacy/operational records, including `aes_declarations`, administrative reviews/corrections, occupational-health coordination, CAPA, notifications, and operation/idempotency support. These are not Academy learner or T0/T1 research tables. |
| 11 | Owner-scoped `nurse_incidents` and first-aid checklist data. Source-context status exists; non-null `source_context_ref` is rejected by current validation. |
| 12 | `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders`. |
| 13 | Additive incident date/time precision and circumstances-certainty fields. |
| 14 | Additive personal exposure lifecycle, body-fluid category, setting, user-owned PEP note, and lifecycle timestamps; migrates incident lifecycle state and marks existing care-plan-linked recorded incidents `under_follow_up`. |

The migration list is marked append-only. B07 reports migrations 1-13 were not edited and migration 14 was appended without rewriting historical `aes_declarations`. The v14 source and test files are present, but no migration was executed as part of this read-only report.

The storage architecture contains separate representations:

- **Personal Pillar A:** owner-scoped `nurse_incidents`, with an explicitly user-owned personal lifecycle and approved subset of personal fields.
- **Legacy/institutional:** `aes_declarations` and associated review/correction and operational structures. Their continued presence is historical implementation, not authorization for an institutional reporting workflow.
- **Pillar B:** provisional care-plan, milestone, and reminder implementation in migration 12; its persisted contents must be narrowed to the approved boundary described below.
- **Academy/research:** no Academy SQLite progress tables or T0/T1 research tables are part of migrations 1-14.

## 5. Pillar A - exact approved fields and inherited schema

### Approved personal-record fields

The approved user-facing field set is:

1. Exposure date/time, including explicit date/time precision or unknown states where applicable.
2. Exposure type.
3. Body-fluid category.
4. Source status, including unknown; this records status only, not source-patient identity.
5. Exposure setting.
6. The user's own PEP note, explicitly user-owned and not clinician advice or a PEP recommendation.

The personal lifecycle is `draft -> recorded -> under_follow_up -> closed`, with no transition out of `closed`. Closing does not equal deletion. Migration 14 maps existing incident rows; it does not convert institutional declaration rows into personal records. Active exposure types exclude `sexual_assault`; legacy declaration values/schema are preserved rather than rewritten.

### Additional legacy, inherited, or technical fields

The broader `nurse_incidents` table and TypeScript model also contain fields beyond the approved user-facing list, including:

- Internal `id`, `owner_user_id`, `idempotency_key`, `is_synthetic`, creation/update timestamps, lifecycle timestamps, and general `status`.
- Date/time precision/range and timezone metadata.
- Anatomical location, device/mechanism, nursing activity, circumstances, circumstances certainty, and first-aid checklist data inherited from prior incident-capture implementation.
- `source_context_status` and nullable legacy `source_context_ref`. The current validator rejects a non-null `source_context_ref`; it is not an approved source-patient identifier or an approved opaque-token system.
- Legacy/inherited schema and values supporting historical institutional declarations, including their different lifecycle.

These columns are not additional approvals. A column's existence, migration, or historical use does not authorize exposing it as a new user-facing personal field or including it in exports. `source_context_status` is permitted as the approved source-status field only within its non-identifying boundary; the current schema values include `not_recorded`, `unknown`, and `context_only`.

The PEP note is owned by the user (`pep_note_owner = 'user'`). It must not be recast as a clinician assessment, protocol instruction, diagnosis, or generated PEP choice. Free-text fields remain a privacy risk because a user could enter identifying details despite structured exclusions.

### Current implementation gaps

- B07 reports that UI coverage for all migration-14 fields is incomplete.
- The database has more fields than the approved user-visible contract. Field-level mapping of screen inputs, list/detail views, projections, notification text, logs, and PDF output remains necessary.
- No source-patient identifier field is approved. The residual `source_context_ref` column must remain rejected/unused; no user may be encouraged to enter an identifier there.
- User-controlled hard deletion is blocked by a dependent care plan; see Section 7.

## 6. Pillar B - approved persistence boundary and actual stored data

### Approved boundary

- Persist **user-owned reminders and milestones**.
- Keep **clinician-derived content transient**, regenerated from an approved protocol version rather than treated as durable personal-record content.
- Preserve the protocol-version provenance associated with clinician-derived content where applicable.
- Continue to distinguish a user's reported information from a clinician's assessment, instruction, or confirmation.
- Do not infer a universal schedule. J0/J15/M1.5/M3 labels, dates, offsets, or reminder windows do not authorize a universal patient schedule or an autonomous clinical scheduler.

This approval does not mean that all fields currently present in `care_plans` and `follow_up_milestones` are approved for persistence. Those tables are provisional legacy implementation and must not be used to expand the approved boundary.

### What current code stores

Migration 12 and current database methods persist:

| Current table | Information persisted in source |
|---|---|
| `care_plans` | Incident and owner linkage; assigned clinician ID; `plan_version`; referent type; orientation status; consultation status/date/provenance; J0 serology status/date/provenance; J15 indication and condition note; clinician-private note; synthetic marker and timestamps. |
| `follow_up_milestones` | Parent care-plan ID; milestone code (`J0`, `J15`, `M1_5`, `M3`); target date; status; completion time; `updated_by_role` and `updated_by_user_id`; timestamps. |
| `care_follow_up_reminders` | Owner ID; milestone ID; reminder category; target date; title/message keys; read flag/read time; creation time and idempotency key. `refreshFollowUpReminders` derives rows from planned milestone target dates and changes stale unread rows to read. |

The schema thus durably stores clinician-linked content and its dates/statuses, not only user-owned reminder and milestone information. `clinician_private_note` and clinician-assigned data are persisted. `plan_version` supplies a version-shaped field, but the inspected UI creates a plan with `PV-7-pending-physician-approval`; no evidence establishes that this is an approved protocol version or that clinician-derived content is transiently regenerated from one. New milestone insertion initially stores null `updated_by_role` and `updated_by_user_id`; later update methods set clinician provenance in some paths. Therefore a protocol/version field on the parent row does not by itself prove complete provenance for every persisted milestone/content row.

### Precise divergence

1. Clinician-derived plan fields, private notes, target dates, milestones, and status are stored durably despite the approved transient/regenerate boundary.
2. Reminder rows are owner-scoped and have user-facing read state, but current generation derives them from persisted clinician-linked milestone target dates. Ownership metadata does not convert their source dates/content into user-authored data.
3. The current implementation does not demonstrate regeneration from a verified approved protocol version. The version used on the create path is explicitly marked pending physician approval.
4. Provenance is mixed and incomplete: consultation/J0 fields have provenance columns; milestone rows have optional updater provenance; reminder rows have none beyond ownership/milestone linkage.

### Recommendations, not implementation

Subsequent authorized work should identify which values are genuinely user-owned milestone/reminder state versus clinician-derived plan output, keep the latter transient and reproducible from an approved version, and preserve the applicable protocol-version provenance without inventing a final schema in this reconciliation. Existing care-plan tables should be treated as provisional until that mapping is completed. No schema or code change is made here.

## 7. P6-OQ-013 - hard deletion, dependencies, and ownership

### Approved decision

The user may explicitly hard-delete their personal exposure record after a warning. There is no automatic expiry. Do not silently substitute archival, soft deletion, indefinite retention, or automatic cascade deletion for the approved user-controlled operation.

### Current implementation and relationship

`deletePersonalExposureRecord(incidentId, requestingUserId, confirmedByUser)`:

- requires `confirmedByUser === true`;
- checks the requesting user owns the incident;
- checks for a dependent `care_plans` row;
- throws and refuses deletion when one exists;
- otherwise issues `DELETE FROM nurse_incidents`.

The implementation is therefore not a complete user deletion right: the dependency guard is a direct discrepancy. The inspected search found no production screen call to this method; the migration-14 test exercises it, including a test that expects dependent-plan deletion to be rejected. A user-visible warning/deletion journey was not verified.

Migration 12 links `care_plans` to `nurse_incidents` with a composite foreign key using `ON DELETE CASCADE`. `follow_up_milestones` cascade from `care_plans`, and `care_follow_up_reminders` cascade from milestones. Therefore, removing only the application-level guard and issuing the existing incident `DELETE` would remove linked care-plan/milestone/reminder data as well. That would be automatic cascade deletion of dependent clinician-derived information, which is not an acceptable silent substitute for an ownership-aware design.

### Architectural implication and recommendation

The personal exposure record is user-owned; clinician-derived information has different provenance and ownership. Supporting both the user's hard-delete right and preservation of clinician-owned information requires decoupling the dependent relationship before deletion in a way that does not retain a correlatable source-patient identifier or silently keep a copy of the user's personal record. Any retained clinician content must have an independently justified owner, purpose, access/retention rule, and applicable approved-protocol provenance. If that cannot be established, the system must not claim it can preserve such content independently. The final relationship and data treatment require the appropriate approved design; this report does not propose a final schema or reinterpret the decision.

The deletion warning should explain the actual effect on linked information and any already-exported copies. A database hard delete cannot recall a PDF a user has already saved, printed, or shared. The current `confirmedByUser` boolean check is not, by itself, evidence that the required warning is shown or understood.

## 8. P6-OQ-016 - permitted PDF export, printing, and sharing

### Approved behavior

User-initiated local PDF export is permitted. The document must carry a footer identifying it as a personal record and not an institutional report. Printing is permitted. Sharing through the system share sheet is permitted. Export/share is not a prohibited feature and is not inherently a policy discrepancy.

### Current implementation evidence

- Nurse incident detail and clinician care-plan detail screens expose an export action. The action obtains an authorized export snapshot, generates a PDF locally, and calls native share behavior; the user initiates the flow by tapping the UI action.
- `SanadPdfExporterModule.java` writes the PDF under the app cache path `sanad-p17/`.
- The native module creates `ACTION_SEND` with MIME type `application/pdf`, passes a `FileProvider` URI with a read grant, and opens an Android chooser. This is a system share-sheet path at source level.
- The PDF payload includes a disclaimer in English/French/Arabic that it is an unofficial informational summary and not an official statutory or institutional filing. The generated watermark is `DEMO - UNOFFICIAL`.
- The page footer seen in the native generator contains a page number; the disclaimer is a separate limitations section, not the required footer phrase identifying the exported document as the user's personal record.
- A `cleanupPdf` native method exists, and generation removes prior `.pdf` files in its cache directory. No automatic cleanup invocation was seen in the inspected screen call paths.
- The nurse/clinician export payload currently includes exposure date/time/type, internal incident reference, status, anatomy, device, activity, circumstances, and selected care-plan/milestone information. It does not show all approved personal fields (body-fluid category, source status, exposure setting, user's own PEP note) in the inspected payload. The presence of inherited fields in the data model does not itself approve them for export.
- No explicit print API, print UI action, or Android `PrintManager` integration was found in the inspected path. A compatible print target might be offered by an installed system share target, but that is device-dependent and unverified.

### Implementation status

| Approved behavior | Source-level status | Remaining evidence/gap |
|---|---|---|
| User-initiated local PDF | Implemented at source level through an explicit UI action and cache-based generation | No Android runtime or local-file behavior test in B08-A. |
| Personal-record, not institutional-report footer | Not shown as implemented. The PDF has non-institutional disclaimer text and a demo watermark, but no explicit personal-record footer in inspected code. | Update/verify in later authorized work; no change in this batch. |
| Printing | No dedicated print path found | Whether the system share sheet exposes a print target was not tested. |
| System share sheet | Implemented at source level using Android chooser/`ACTION_SEND` and `FileProvider` | No device-level recipient, permission-grant, or post-share cleanup verification. |

The export path is allowed by policy; the incomplete footer/print evidence and field-selection review are implementation gaps, not a prohibition on PDF export or sharing.

## 9. P6-OQ-014 and P6-OQ-015 - encryption and extraction protection

### SQLCipher and Android Keystore

**Approved requirement:** SQLCipher database encryption; Android Keystore key wrapping; database access only after device unlock.

**Current implementation:** the inspected `DatabaseService` calls `open({ name: this.options.name })`, then applies `PRAGMA journal_mode = WAL` and `PRAGMA foreign_keys = ON`. No SQLCipher configuration, encryption key pragma, or `AndroidKeyStore` integration was found in the inspected database/native source. No evidence proves that database opening is gated on device unlock; an optional application-level biometric preference/lock is not equivalent evidence of OS device-unlock gating.

**Gaps / evidence boundary:** SQLCipher, Keystore wrapping, and pre-unlock access denial are implementation gaps. Cipher parameters, key wrapping format, key lifecycle, rotation, invalidation handling, and key recovery/data-loss policy are not specified here and are not invented. No encryption or key behavior was runtime tested.

### Backup and extraction

**Approved requirement:**

- `android:allowBackup="false"`;
- Android extraction rules exclude the database;
- users are informed that records remain on their device.

**Current implementation evidence:**

- `android/app/src/main/AndroidManifest.xml` contains `android:allowBackup="false"`.
- No `dataExtractionRules` or `fullBackupContent` reference/resource was found in the inspected `android/app/src/main` tree. The database-exclusion rule is therefore not evidenced in current source.
- Localized submission-confirmation/help strings in English, French, and Arabic state that records are stored on the device / locally and that there is no HR transmission or server backup. The confirmation screen uses the personal-record confirmation string for the incident path.
- No platform or device test was run to verify backup exclusion, device-to-device transfer, Android-version/OEM behavior, or extraction.

The source manifest flag and user-facing text are source-level configuration/evidence only. They do not prove complete platform backup/extraction protection. Backup rules are incomplete or not evidenced until the database exclusion is configured and platform behavior is tested.

## 10. Offline-only, Academy, and other preserved boundaries

### Offline-only operation

The approved product is offline-only: no backend, cloud CMS, synchronization, OTA content delivery, or telemetry backend. Academy content is bundled/local. The manifest still declares `android.permission.INTERNET` and `android:usesCleartextTraffic="true"`. A dated B02 source audit reported no HTTP clients in non-test `src/`, but B08-A did not independently repeat a full dependency/native network audit. No packet capture or runtime network test was performed. These manifest settings and the lack of runtime evidence are unresolved implementation/verification issues; they do not alter the offline-only requirement.

### Academy state

`src/features/academy/learner-progress.ts` and `favorites.ts` use plain Zustand in-memory stores. `clearSession()` clears progress and favorites. B13 reports tests that observed no AsyncStorage keys after Academy progress actions and verified explicit clearing. Academy progress and favorites remain session-only: no persistent learner identity, profile, or learning history. No Academy SQLite tables are in migrations 1-14.

AsyncStorage source usage is for app preferences/state such as biometric preference, theme, onboarding, local notification preferences/permission flags, and alert dismissal; it is not Academy progress storage. B08-A did not verify every app lifecycle/session-ending edge or Android backup behavior for those settings.

### Research and source-patient exclusions

- No T0/T1 research records, codes, survey instruments, learner identity, or research linkage in ordinary SQLite.
- No source-patient identifiers, source-patient records, chart access, or source data in SANAD. The nullable inherited `source_context_ref` is rejected when non-null; free text remains a residual privacy risk.
- Pillar A is a user-owned personal exposure record, not a statutory occupational accident declaration, AT/CMI/CNAM filing, HR record, or institutional reporting workflow.
- Legacy institutional declaration/review/CAPA persistence remains in the repository as legacy implementation, not approved scope for an institutional reporting workflow.

### Pillar B and clinical boundary

- No autonomous PEP decision engine, diagnostic engine, individual risk calculator, treatment recommendation engine, or laboratory interpretation engine.
- No universal J0/J15/M1.5/M3 clinical schedule. Existing codes/offsets and synthetic dates are not schedule authorization.
- Follow-up remains clinician-defined; clinician-derived content is transient and regenerated from an approved protocol version with protocol-version provenance where applicable.
- User-owned information must remain distinct from clinician-derived content and clinician-confirmed outcomes. Existing persisted care-plan rows do not waive this distinction.

## 11. Discrepancies, risks, and unverified evidence

### Implementation discrepancies

1. **Pillar B persistence:** current care-plan/milestone storage persists broad clinician-derived content, dates, private notes, and statuses; approved boundary permits user-owned reminders/milestones while clinician-derived content is transient and regenerated from an approved protocol version.
2. **Protocol provenance:** `plan_version` is present, but the inspected create path labels it `PV-7-pending-physician-approval`. The repository does not evidence approved-version regeneration; milestone provenance fields are nullable and initial rows are inserted without updater provenance.
3. **Pillar A deletion:** deletion is blocked by a dependent care-plan guard despite the approved explicit user hard-delete right after warning. Direct deletion would cascade related care-plan, milestone, and reminder rows, so simply removing the guard would create unintended cascade behavior.
4. **Pillar A field coverage:** B07 reports not all approved migration-14 fields are available in the UI. Additional legacy/inherited fields must not be silently promoted to approved fields.
5. **PDF footer and printing:** PDF export/share is permitted and source-level flow exists; the required personal-record footer and dedicated print path are not evidenced.
6. **PDF content scope:** current payload includes additional inherited record/care-plan fields while omitting some approved personal fields. Must reconcile the export allowlist with the approved user-facing data contract.
7. **SQLCipher/Keystore/device-unlock access:** not implemented/evidenced in inspected source.
8. **Database extraction exclusion:** manifest disables backup, but explicit Android extraction rules excluding the DB were not found.
9. **Offline source configuration:** `INTERNET` and cleartext traffic remain in manifest; runtime no-network behavior is unverified.

### Technical risks

- Unencrypted SQLite can expose local exposure/care information if application storage is extracted.
- Android backup settings without DB extraction rules and device-level verification do not establish comprehensive backup/transfer exclusion.
- Existing cascade relationships couple user-owned and clinician-derived data. A direct delete could remove clinician-owned information; a guard that prevents delete violates the approved user right.
- A shared incident identifier can preserve a link between the two data domains even if a screen stops displaying the incident. Any later separation must avoid retaining a source-patient identifier or an unintended correlatable copy.
- PDFs may be printed/shared/saved outside app control. An app hard delete cannot recall those copies; the user warning must communicate this consequence accurately.
- Free text can contain identifying details despite the absence of an approved structured source-patient identifier.
- Pending-approval offsets and demo target dates can be mistaken for clinical directions if they appear in user-facing content.
- Existing Gradle/cache and unrelated dirty worktree content must not be broadly cleaned or regenerated.

### Evidence not collected

- No build, test suite, Gradle/Android build, install, emulator/device test, or migration execution.
- No SQLCipher encryption, Keystore key-wrap, pre-unlock denial, key invalidation, rotation, recovery, or encrypted upgrade test.
- No Android backup/device-transfer/extraction test or OS/OEM matrix.
- No packet capture or dependency/native network activity observation.
- No dynamic PDF generation, footer rendering, print, share recipient, URI-grant, cache-cleanup, or post-export deletion test.
- No user-facing hard-delete warning/journey test or dependent-data decoupling verification.
- No lifecycle test proving all Academy exit/session-reset paths clear memory.
- No clinical approval of the repository's `clinicalProtocolConfig.ts`; it is marked `pending_physician_approval`.

## 12. B08 stage decomposition

The agreed sequence is:

| Stage | Scope |
|---|---|
| B08-A | Persistence architecture reconciliation |
| B08-B | Pillar A/Pillar B persistence and lifecycle correction |
| B08-C | SQLCipher and Android Keystore |
| B08-D | Android backup and extraction protection |
| B08-E | Migration, security and offline validation |
| B08-F | Independent final audit and acceptance |

This report completes B08-A only. The table records the agreed order and scope; it is not authorization to begin a later stage. No B08-B or other subsequent stage has been started.

## 13. Worktree preservation and final boundary

At the start of this v3 correction, the worktree contained **177 modified/deleted tracked files and 915 untracked files** (1,092 status entries with all untracked files listed). The worktree was already heavily dirty; those changes are not attributed to this report. Only creation of this new v3 Markdown file is authorized here.

The following existing reports were preserved and not edited:

- `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation.md`
- `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation_v2.md`

The prior inspection recorded SHA-256 values of `6B6E320D5CD625A4404BAD7871254F601F639846181B64854FD9750305B43A31` for the failed-gate report and `9804EB22202FFAD71B82272E2C1C5028E3FD7E5D2A3015E38C2E523CC1EDF719` for v2. These are preservation references, not modified files.

**Final B08-A disposition:** Source gate passed. Approved decisions and repository behavior have been reconciled, including the corrected Pillar B persistence boundary, hard deletion, allowed PDF export/share, backup/extraction, encryption, and Pillar A field set. Evidence limitations and implementation discrepancies are explicit. This is documentation-only; no code, test, migration, configuration, dependency, Android, or other repository file was modified, and B08-B was not started.
