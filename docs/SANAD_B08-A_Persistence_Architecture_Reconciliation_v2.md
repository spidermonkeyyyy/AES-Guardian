# SANAD B08-A - Persistence Architecture Reconciliation

**Status:** Source gate passed; read-only architecture reconciliation complete  
**Date:** 2026-12-15  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35` (as recorded by the adjacent B06/B07 reports; not independently refreshed for this report)  
**Scope:** Architecture and implementation inspection only. No implementation authorized or performed.

## 1. Executive disposition

The mandatory source gate passed. The Markdown and DOCX engineering blueprints were both confirmed readable and substantively equivalent. The Academy master compendium was also confirmed readable and reviewed for its archival limitations, curriculum gaps, evidence boundaries, and session-only constraints. Programme I was not reconstructed.

The repository already has a local SQLite persistence layer with append-only migrations 1-14. Pillar A personal records and Pillar B clinician-defined care plans, milestones, and reminders have persistence implementations. Academy progress and favorites are in-memory Zustand state and are not stored in SQLite or AsyncStorage. The implementation does not, however, satisfy the approved persistence security boundary: the SQLite database is opened without SQLCipher/encryption or an Android Keystore-backed key; a PDF export/share path exists; and the Android manifest still permits internet access and cleartext traffic despite the offline-only product boundary. `android:allowBackup="false"` is present, but complete backup/device-transfer/extraction behavior has not been demonstrated.

This report distinguishes approved policy from current code, dated repository reports, recommendations, technical risks, and evidence not verified. Older open-question labels in archival documents are not treated as unresolved decisions: the later approved owner decisions govern.

## 2. Source gate and evidence limits

| Required source | Gate result | Reconciliation note |
|---|---|---|
| `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` | Exists and fully readable | Compared with the DOCX blueprint; substantively equivalent. It includes archival repository-status limitations and must not be used as a substitute for direct inspection of the current repository. |
| `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.docx` | Exists and fully readable | Substantively equivalent to the Markdown blueprint. Formatting differences do not change the applicable architecture. |
| `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx` | Exists and fully readable | Reviewed as an archival compendium with stated provenance limitations; it is not a complete reconstruction of every historical discussion or unexported source. |

The compendium's content gaps remain evidence boundaries, not invitations to invent curriculum: the six Pillar I archival packages have no approved crosswalk to the four M1 application slots; M2 Lesson 3 remains a gap; Pillar V is not a complete approved course; and storyboards/concepts do not evidence produced videos. The archive does not prove clinical approval, publication, learner outcomes, device behavior, or current application behavior. No missing Programme I material was reconstructed.

**Evidence hierarchy used here:** approved owner decisions and the explicit scope boundaries in this task; then directly inspected current repository files; then dated implementation/audit reports for history and test claims. A repository report is not treated as proof of the current working tree where it conflicts with live source. In particular, B02's migration inventory ends at 13; the live database and B07 report establish migration 14. The blueprint's P6 open-question table is an earlier question register; its old status labels do not supersede later approved decisions.

## 3. Approved owner decisions and their implementation status

The following are treated as approved dispositions, not open questions. Their approval resolves policy; whether code conforms is assessed separately.

| Decision reference | Approved disposition carried into B08-A | Current implementation / reconciliation |
|---|---|---|
| P6-OQ-010 - Pillar A fields and lifecycle | Persist only the approved, purpose-limited personal exposure record and its defined lifecycle. Keep it separate from institutional declaration/reporting data. | Migration 14 adds a personal lifecycle and approved fields to owner-scoped `nurse_incidents`. B07 reports that UI coverage for all added fields is incomplete. Legacy institutional declaration tables remain in the database. |
| P6-OQ-011 - A-to-B handoff | Handoff is explicit, user-confirmed, and allowlisted; it is not a silent full-record copy or reverse synchronization. | B06's domain contract allows only user confirmation, exposure type, exposure date, and body-fluid category. A complete handoff workflow is not implemented. |
| P6-OQ-012 - Pillar B persistence | Persist only the approved clinician-defined care-plan/follow-up information with provenance. This does not authorize an autonomous or universal clinical scheduler. | Migration 12 persists care plans, milestones, and reminders. Current code includes clinician-entered dates and a conditional J15 path, but also contains a pending-approval protocol configuration with fixed offsets; see Sections 5 and 8. |
| P6-OQ-013 - Retention and deletion | Preserve explicit user control for personal-record deletion; closure is not deletion. Do not silently expire records or cascade-delete dependent care information. | B07 reports explicit user confirmation and owner authorization for personal deletion, with deletion blocked while a care plan depends on the incident. The delete path and cross-record lifecycle still need end-to-end verification. |
| P6-OQ-014 - Encryption and key management | Sensitive operational database content is to be protected at rest using database encryption and platform-backed key protection, including Android Keystore key handling. | Current `DatabaseService` uses `@op-engineering/op-sqlite` `open({ name })` and configures WAL/foreign keys only. No SQLCipher/key pragma or Android Keystore integration was found. This is a material implementation gap. No particular cipher parameters or completed key lifecycle are evidenced in the repository. |
| P6-OQ-015 - Android backup/device transfer | Sensitive operational records are not to be copied through OS backup/device transfer; the app must fail closed for backup/extraction paths. | The manifest sets `android:allowBackup="false"`. No `dataExtractionRules` or `fullBackupContent` resource was found. No device-transfer, backup, or extraction test was performed; the manifest setting alone is not proof of every OEM/platform pathway. |
| P6-OQ-016 - Export/share | Sensitive local records are not generally exportable/shareable in the approved baseline; any exception requires a separately approved, explicit controlled pathway. | A native PDF exporter, `FileProvider`, and JavaScript export/share functions exist. This is a direct discrepancy requiring a later authorized decision-to-code reconciliation; this report does not disable or modify them. |

The authority of these decisions is preserved even where older blueprint/B02 tables still label the corresponding P6-OQ items open. Such labels are dated historical register content and must not be used to reopen the owner's settled decisions. The implementation gaps and technical evidence gaps below do not change that policy status.

## 4. Repository architecture and migrations 1-14

**Verified current implementation:** `src/core/database/AesGuardianDatabase.ts` declares `CURRENT_SCHEMA_VERSION = 14`, and its ordered migration list contains versions 1 through 14. The low-level connection is `src/core/database/DatabaseService.ts`, using `@op-engineering/op-sqlite`. Its open sequence enables WAL (by default) and foreign keys; it does not configure encryption.

| Migration(s) | Persistence responsibility verified in source |
|---|---|
| 1-10 | Initial schema and legacy operational/institutional domains, including `aes_declarations`, reviews/corrections, occupational-health coordination, CAPA, notifications, and operation/idempotency support. These are legacy/operational records, not Academy or research learner records. |
| 11 | Owner-scoped `nurse_incidents` and first-aid checklist data. Source-context status exists; the nullable `source_context_ref` column is rejected when non-null by current validation. |
| 12 | `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders`, with clinician assignment/provenance fields and explicit target dates. |
| 13 | Additive uncertainty fields for incident date/time precision and circumstances certainty. |
| 14 | Additive personal exposure lifecycle, body-fluid category, exposure setting, user-owned PEP note, lifecycle timestamps, and migration of existing incident lifecycle state. Existing care-plan-linked incidents are mapped to `under_follow_up`. |

The migration list is marked append-only. B07 reports migrations 1-13 were not edited and migration 14 was added without replacing prior rows or changing historical `aes_declarations`. Migration 14 is present in the current repository. The v14 implementation and tests are source evidence; no database was opened, migrated, built, or exercised during this read-only batch.

## 5. Pillar A - personal exposure persistence

The current personal record is `nurse_incidents`, separate from the historical/institutional `aes_declarations` representation. The personal table is owner-scoped and stores exposure date/time and their precision, exposure type, body location/mechanism/activity, circumstances, uncertainty, first-aid checklist, source-context status, and (after migration 14) body-fluid category, setting, user PEP note, and the personal lifecycle.

The personal lifecycle is `draft -> recorded -> under_follow_up -> closed`, with no transition out of `closed`. The implementation distinguishes close from delete. Migration 14 maps existing records and leaves historical declaration rows in place. `sexual_assault` is excluded from active personal exposure types; legacy declaration-schema compatibility is retained and is not an instruction to rewrite history.

The PEP note is explicitly user-owned (`pep_note_owner = 'user'`) and is not a clinician assessment, protocol instruction, or PEP recommendation. The domain handoff contract excludes the note and all non-allowlisted fields. No source-patient identifier field is approved. Although `source_context_ref` remains in the historical schema, current write validation rejects non-null values; the field must not be populated with an identifier or treated as an approved opaque-token system. Free-text circumstances remain a residual privacy risk and require careful validation/UI wording.

**Implementation gaps:** B07 records that not every migration-14 field is exposed in the user interface. An end-to-end review must also ensure user-owned record changes/deletion do not silently alter clinician-derived plans, and that data shown in exports, logs, notifications, and role projections follows the same allowlist and ownership rules.

## 6. Pillar B - care plans, reminders, milestones, and provenance

Pillar B has persistent `care_plans`, `follow_up_milestones`, and `care_follow_up_reminders`. The schema records the incident relationship, owner and assigned clinician, plan version, consultation/J0 provenance, conditional J15 indication, clinician-private note, milestone code/status/target date, and reminder state. Current database logic builds reminder categories from existing target dates; it does not establish those dates by itself in `evaluateFollowUpReminders`.

The data boundary remains important: user-reported information must remain labeled as user-reported; clinician-derived plan details, protocol/version provenance, and clinician-private notes must remain clinician-derived and must not be represented as user observations or clinician-confirmed outcomes without the corresponding provenance. Pillar B remains informational and clinician-defined; it is not a diagnostic, PEP, risk-scoring, laboratory-interpretation, or autonomous scheduling engine.

**Scheduling discrepancy/risk:** the schema constrains milestone codes to `J0`, `J15`, `M1_5`, and `M3`; `clinicalProtocolConfig.ts` contains 0/15/45/90-day offsets and marks the configuration `pending_physician_approval`; and seed/demo content contains example target dates. Conversely, the reminder evaluator classifies clinician-provided `target_date` values, and J15 has an explicit conditional/clinician indication path. The existence of codes, offsets, or synthetic dates is not approval for universal clinical scheduling. Future work must prevent pending configuration or seed data from becoming a universal patient schedule and verify that no target date is inferred without the approved clinician-defined input.

## 7. Academy, Zustand, and AsyncStorage

Academy learning progress (`src/features/academy/learner-progress.ts`) and favorites (`favorites.ts`) use plain Zustand in-memory stores. They track content-version-local lesson/activity/objective progress and favorites, without a learner identity. `clearSession()` empties progress and favorites. B13 reports tests that verify Academy interactions do not create AsyncStorage keys and that explicit session clearing resets store state.

The approved boundary is session-only: no persistent learner identity, profile, learning history, scores, or Academy progress in SQLite, AsyncStorage, or another durable store. No T0/T1 research linkage may be added to Academy or ordinary app persistence. A lifecycle-level proof of exactly when the app ends/clears an Academy session was not collected in B08-A; the existence of `clearSession()` and RAM-only stores does not itself prove every app navigation/background edge invokes it.

AsyncStorage has separate app-preference responsibilities in inspected source: biometric preference, theme, onboarding state, local-notification preference/permission flags, and alert dismissal state. It is not the Academy progress store or the SQLite record database. Keep those preference keys separate from clinical record content; their storage and OS backup behavior still need platform verification.

## 8. Encryption, Android backup/extraction, export, and offline boundary

| Surface | Current source evidence | Status against approved boundary |
|---|---|---|
| SQLite encryption | `DatabaseService.open()` calls `open({ name })`, then applies `journal_mode = WAL` and `foreign_keys = ON`; no encryption setup/key pragma was found. | **Gap:** the database is not shown to be encrypted at rest. |
| Android Keystore | No `AndroidKeyStore`/Keystore implementation was found in the inspected `src` and `android` source. | **Gap:** no database-key protection or key lifecycle is implemented/evidenced. |
| Android backup | `AndroidManifest.xml` sets `android:allowBackup="false"`. | **Partial alignment:** no explicit extraction/backup XML or runtime/device-transfer verification was found. Do not claim complete extraction protection from this flag alone. |
| Screen capture | `MainActivity.java` does not set `FLAG_SECURE`. | **Not evidenced as implemented.** This does not relax the separate no-export/share decision. |
| Export/share | `incident-summary-pdf.ts` exposes nurse/clinician PDF export and `shareSanadPdf`; native `SanadPdfExporterModule` uses `FileProvider` with a cache path. | **Discrepancy:** a sensitive export/share pathway exists contrary to the approved baseline. Temporary-file lifecycle and external recipient behavior were not runtime-tested. |
| Offline/network | Product architecture is offline-only: no backend, cloud CMS, sync, OTA content delivery, or telemetry backend; Academy packs are bundled/local. The dated B02 source audit reported no HTTP client calls in non-test `src/`; B08-A did not independently repeat a full-tree dependency/network audit. | **Source/runtime boundary mismatch:** `AndroidManifest.xml` still declares `INTERNET` and `android:usesCleartextTraffic="true"`. No packet capture or native runtime network test was performed. |

The security posture therefore cannot be described as encrypted, extraction-proof, or verified offline at runtime. These are implementation/evidence gaps, not reasons to revise the approved local-only policy. No data backup, key-loss, rooted-device, APK extraction, screenshot, or external-share scenario was exercised in this batch.

## 9. Research-data, source-patient, and institutional exclusions

- No T0/T1 research records, research codes, survey instruments, learner identity, or research linkage belong in ordinary SQLite or Academy state.
- No source-patient identity or source-patient identifier is approved. The schema has no dedicated patient-ID field; source-context references are rejected when supplied, and free text remains a potential leakage channel.
- Pillar A is a user-owned personal exposure record, not a statutory occupational accident declaration, AT/CMI/CNAM filing, HR record, or institutional reporting workflow.
- Legacy institutional declarations, administrative review/CAPA tables, synthetic seed records, and historical status fields remain in the repository. Their persistence is not authorization to present them as the approved Pillar A personal workflow or revive institutional reporting.
- Pillar B content must preserve clinician provenance and privacy; user-owned data and clinician-derived content are not interchangeable.

## 10. Discrepancies, risks, and evidence not verified

### Material discrepancies with approved architecture

1. **Encryption/key protection:** approved encrypted local persistence with Android Keystore protection is not implemented in the inspected SQLite/native source.
2. **Export/share:** PDF generation and external sharing are implemented despite the approved no-general-export/share baseline.
3. **Offline-only enforcement:** the Android manifest retains `INTERNET` and `usesCleartextTraffic="true"`. Source-only searches do not prove zero native or dependency network traffic.
4. **Clinical scheduling:** pending-approval fixed offsets coexist with persistent milestone codes and reminder machinery. The current reminder evaluator uses supplied target dates, but no universal schedule may be inferred or activated.
5. **Migration-14 UI completeness:** B07 reports several approved persisted fields are not yet exposed through a complete UI workflow.
6. **Legacy institutional schema:** historical institutional declarations/review structures coexist with personal records. This is a separation/UX and data-governance risk, not approval for an institutional workflow.

### Technical risks

- Unencrypted SQLite leaves locally stored exposure and care information readable if application storage is extracted.
- `allowBackup="false"` is useful but does not, without Android-version/OEM verification and explicit extraction rules, demonstrate all backup/device-transfer behavior.
- Exported PDFs can create copies outside the database's owner-scoped access controls; cache cleanup, share duration, recipient permissions, and residual-file behavior are unverified.
- Free-text exposure circumstances and clinician notes can contain identifying information even where structured identifier fields are absent.
- Static protocol offsets and date-bearing demo fixtures could be mistaken for approved patient-specific clinical timing.
- Existing AsyncStorage preference data and local notification artifacts have not been tested against platform backup/restore behavior.
- Build/cache artifacts and unrelated tracked/untracked edits are already present; broad cleanup, formatting, regeneration, or restore operations could destroy user work.

### Evidence not verified in this read-only batch

- No native build, Android/Gradle build, app install, emulator/device run, migration execution, or test suite was run.
- No SQLCipher/Keystore runtime behavior, key rotation/recovery/invalidated-key handling, encrypted database migration, or key-loss behavior was demonstrated.
- No Android backup/device-to-device transfer/ADB extraction test or platform-version matrix was run.
- No runtime packet capture or dependency-level network observation was performed.
- No dynamic export/share/temp-file cleanup test, accessibility/session-ending test, or user-facing delete journey was performed.
- Clinical approval of `clinicalProtocolConfig.ts` remains explicitly marked `pending_physician_approval`; no clinical protocol was approved by this architecture report.

## 11. Recommended subsequent batches (not authorized or started)

The repository and inspected source set do not define a canonical B08-B through B08-E breakdown. The following is a recommended work decomposition derived from the verified gaps, not a claim that these are already-approved batch titles or authorization to begin:

| Suggested workstream | Necessary work |
|---|---|
| B08-B - Encrypted local database | Implement and test the approved database-encryption and Android Keystore design; specify key creation, unlock, invalidation, recovery/data-loss, and v14-existing-database migration behavior before rollout. Do not silently wipe or strand existing records. |
| B08-C - Backup, extraction, and export controls | Enforce the approved no-backup/device-transfer and no-general-export/share boundaries across manifest, Android extraction rules, cache/temp files, `FileProvider`, and user-visible export entry points; obtain platform evidence. |
| B08-D - Lifecycle and Pillar A/B integrity | Complete and verify approved-field UI coverage, user-confirmed deletion/closure semantics, dependent care-plan handling, provenance separation, and the non-universal clinician-defined milestone/reminder boundary. |
| B08-E - Persistence acceptance evidence | Run focused migration 1-14 upgrade/failure tests, encryption/key lifecycle tests, persistence/offline/backup/export negative tests, and source-to-decision traceability; report native/device checks separately from unit tests. |

Do not add Academy persistence, T0/T1 storage, source-patient identifiers, universal clinical schedules, or institutional reporting workflows in these or any later persistence work.

## 12. Worktree preservation and batch boundary

The worktree was heavily dirty before this report was created. The read-only baseline showed **177 modified/deleted tracked files and 914 untracked files** (1,091 status entries with all untracked files listed), including application changes, Android/Gradle outputs and caches, and the earlier failed-gate report. This report does not classify or claim ownership of those pre-existing changes.

The earlier report, `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation.md`, was not modified, replaced, deleted, moved, or renamed. Its pre-write SHA-256 at inspection was `6B6E320D5CD625A4404BAD7871254F601F639846181B64854FD9750305B43A31`. All unrelated dirty worktree content must remain untouched. Only this separate v2 Markdown report is authorized as a repository mutation for B08-A.

**Final B08-A disposition:** Source gate passed; persistence architecture has been reconciled; implementation gaps and evidence limits are documented. B08-A is documentation-only. No B08-B or later work has been started, and no implementation was performed.
