# SANAD — Final Owner Decisions and Android Acceptance Readiness

**Date:** 2026-12-17
**Agent:** GitHub Copilot
**Mode:** Read-only research and documentation
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
**Expected HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`

## 1. Repository baseline and preservation

The live repository reports branch `migration/aes-guardian` and HEAD `6613859de9978f0de6ad048cfd758fcd26a70a35`, which matches the expected B21 and verification baseline.

Read-only work counted 191 tracked/deleted worktree entries and 333 untracked entries. The worktree was already dirty and remains dirty. Existing tracked and untracked work was preserved.

No source file, database, migration, dependency, Git state or Android artifact was changed. No Gradle, APK/AAB, emulator or physical-device operation was performed.

## 2. Mandatory documents consulted

The following mandatory documents were consulted completely through full-file read or full-file byte scanning and targeted authority extraction:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I is absent and was not reconstructed.

The implementation blueprint contains P6-OQ-012, P6-OQ-027 and P6-OQ-028 at the consolidated register. The Academy compendium was reviewed for cross-document scope but contains no controlling P6 decision record for these identifiers.

## 3. Exact sources inspected

- `docs/SANAD_B21_Final_Documentation_Source_Readiness_Report.md`
- `docs/SANAD_Final_Security_Remediation_Report.md`
- `docs/SANAD_Final_Security_Verification_B22_Preflight_Report.md`
- `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation_v2.md`
- `docs/SANAD_B08-A_Persistence_Architecture_Reconciliation_v3.md`
- `docs/SANAD_B08-B_P6-OQ-012_Persistence_Redesign_Proposal.md`
- `docs/SANAD_B08-B_Final_Persistence_Boundary_and_Startup_Approval_Correction.md`
- `docs/SANAD_B08-B_Final_Protocol_Provenance_Clarification.md`
- `docs/SANAD_B08-B_Migration17_FileBacked_Provenance_Verification.md`
- `docs/SANAD_B08-B1_Final_Targeted_Acceptance.md`
- `docs/SANAD_B08-B1_Workflow_Regression_Remediation.md`
- `docs/SANAD_B01_Consolidated_Report.md`
- `package.json`
- `src/core/database/DatabaseEncryption.ts`
- `src/core/database/DatabaseService.ts`
- `src/core/database/AesGuardianDatabase.ts`
- `src/core/database/__tests__/database-encryption.test.ts`
- `src/privacy/biometric.ts`
- `src/privacy/BiometricLockGate.tsx`
- `src/privacy/__tests__/security-source-hardening.test.ts`
- `android/app/src/main/AndroidManifest.xml`
- `android/app/src/main/res/xml/sanad_backup_rules.xml`
- `android/app/src/main/res/xml/sanad_data_extraction_rules.xml`
- `android/app/src/main/java/com/sanad/MainActivity.java`
- `android/app/src/main/java/com/sanad/SanadBiometricModule.java`
- `android/app/src/main/java/com/sanad/SanadKeystoreModule.java`
- `android/app/src/main/java/com/sanad/MainApplication.java`
- `android/app/src/main/java/com/sanad/SanadPdfExporterModule.java`
- `src/features/aes-guardian/incident-summary-pdf.ts`
- Installed `@op-engineering/op-sqlite` Gradle/CMake/bridge sources

## 4. P6-OQ-012 — persistence decision analysis

### Unresolved question

Whether SANAD may persist any Pillar B content beyond session/transient clinical orientation, and if so exactly which user-owned versus clinician-derived fields may be stored. The controlling approved boundary is stated by B08 reconciliation:

- Persist user-owned reminders and milestones.
- Keep clinician-derived content transient and regenerate it from an approved protocol version.
- Preserve protocol-version provenance where applicable.
- Existing care-plan tables are provisional and do not authorize persistence of broad clinician-derived content.

The unresolved owner action is to ratify this boundary and authorize any new migration after schema 17.

### Existing approved behavior

The repository already enforces several user/clinician boundaries:

- No PEP, diagnosis, risk score or lab-interpretation engine is implemented.
- Clinician-derived write paths are fail-closed while protocol approval is missing.
- P24 reminder targets fail closed.
- Independent notification scheduling remains disabled until approved protocol guidance exists.
- Existing historical care-plan and milestone rows remain migration-compatible and unchanged.

### Alternative A — separate user-owned tables

Recommended design:

- Add separate `user_owned_milestones`.
- Add separate `user_created_reminders`.
- Leave existing clinical tables unchanged for historical/read compatibility.
- Store only user-authored labels, user-selected dates and user-confirmed completion state.
- Never copy clinician plans, protocol codes, target schedules or private notes into the new tables.
- Use owner and incident ownership checks in domain APIs.
- Detach optional incident/milestone links rather than silently deleting independent reminders.

Consequences:

- Smallest destructive database surface.
- Preserves existing migration history and historical values.
- Requires a new additive migration and new domain/UI APIs.
- Legacy care-plan-based reminders may stop functioning in the active projection.
- Deletion/retention semantics must explicitly define linked reminders and milestones.

### Alternative B — rebuild shared tables

Alternative design:

- Rebuild care-plan/milestone/reminder structures into a shared model with explicit `record_source`.
- Tag historical rows as `legacy_unverified`.
- Add owner and user-authored fields.
- Prevent clinical and user-owned records from mixing through constraints and domain checks.

Consequences:

- Larger migration blast radius.
- Requires exact row copy, index/trigger recreation and count/value/FK verification.
- Raises legacy-row reinterpretation and rollback risk.
- Old application versions cannot represent standalone user-owned rows safely.
- Shared projections require strict source filtering and are easier to misconfigure.

### Migration implications

No migration 18 is currently present and none was added.

- Alternative A requires an owner-authorized additive migration after version 17.
- Alternative B requires a destructive/rebuild-style migration and exact compatibility testing.
- In either alternative, migration failure must be transactional.
- Existing rows must remain unchanged.
- Rollback must not discard newly created user-owned data.
- P6-OQ-013 deletion/retention semantics must be resolved before implementation.

### Risks and compatibility

Primary risks:

- Accidentally promoting pending or legacy clinical content to current guidance.
- Losing or reinterpreting historical IDs, timestamps or states.
- Silently deleting independent user-owned reminders.
- Mixing clinician/private content with user-owned state.
- Retaining unsupported reminder notifications after app rollback.

Alternative A is the recommended lower-risk architecture.

### Recommendation

**Recommendation only — not an owner decision:** Ratify P6-OQ-012 as written in B08 reconciliation and authorize Alternative A after a genuine protocol/artifact and deletion/retention decision is supplied.

No implementation of Alternative A or B is recommended for this document-preparation task.

## 5. Proposed P6-OQ-027 — Android validation matrix

This matrix is a proposal requiring owner approval. It is not a signed decision or approved validation scope.

| ID | Area / OS-API | Preconditions | Exact procedure | Expected result | Evidence | Pass/fail criteria | Known limitations |
|---|---|---|---|---|---|---|---|
| M01 | SQLCipher native build, API 24/28/35 physical or emulator | Exact approved source, package lock and Android SDK; no build authorization until P6-OQ-028 | Perform authorized Gradle/native compilation; inspect native logs and call `isSQLCipher()` from a test/native probe | Build completes and native SQLCipher target reports true | Build log, Gradle effective properties, CMake cache, `isSQLCipher` output, artifact hash | Pass only if true in every approved build variant | Emulator and source-only checks cannot replace physical crypto validation |
| M02 | Existing plaintext database migration | Existing copy with migrations 1–17 and representative records | Install pre-migration fixture or copy; launch; confirm encrypted migration; restart | Data and schema remain, plaintext final database is gone, encrypted database opens | Pre/post row counts, hashes, schema version, migration log, database header | Pass if every sample record matches and FK/integrity checks pass | Do not use real user data unless owner-approved |
| M03 | Interrupted migration | Copy of representative plaintext database | Interrupt export, verification, rename and recovery phases in separate runs | No silent wipe; restart selects plaintext recovery or verified encrypted state safely | Crash state names, filesystem listing, app logs, row counts | Pass if no data loss and ambiguous state fails closed | Fault injection is invasive and requires an approved test APK |
| M04 | Encrypted restart/integrity | Completed migration fixture | Force-stop, reboot, reopen twice | Restart opens encrypted database and migrations remain at 17 | App startup result, query counts, integrity/FK output | Pass if no recreate/reseed/data loss | Reboot-before-unlock may differ |
| M05 | Keystore normal retrieval | Secure lock device, Android 24+ or approved API | Install and launch; obtain key; force-stop; reopen | Same database remains decryptable | Key/envelope metadata only, no key material; success/failure log | Pass if no plaintext fallback or key leak | Never capture raw key bytes |
| M06 | Reboot and first unlock | Devices covering API 24/28/35 | Reboot before unlocking; launch app; then unlock and relaunch | Before unlock, data access fails closed or is denied; after unlock it opens normally | Reboot timestamps, screenshot-safe log, app state | Pass if no plaintext or key exposure | OEM behavior and APIs may differ |
| M07 | Corrupted envelope | Test-only copy and backup | Corrupt key envelope bytes; launch | App fails closed and reports a safe error | Corrupt-file evidence, log, startup state | Pass if no plaintext fallback or database recreation | Recovery policy is owner-dependent |
| M08 | Keystore invalidation | Test-only install/key envelope | Delete or invalidate Android Keystore key | Existing encrypted database cannot open and app fails closed | KeyStore state, app startup result | Pass if no fallback or overwrite | Records may become unrecoverable |
| M09 | Reinstall/data deletion | Test-only install | Reinstall app and delete app data separately | Unrecoverable old database is not recreated with the same records | Install/reinstall timestamps, database listing | Pass if fail-close behavior matches approved policy | A newly allocated database key will not decrypt old records |
| M10 | Cloud backup exclusion | Android 12+ approved devices/emulators | Enable backup, install fixture, trigger backup/restore | Database and envelope excluded | Backup event/adb evidence, restore database listing | Pass if records/key envelope absent | OEM cloud implementation may vary |
| M11 | Device-to-device transfer | Supported Android devices | Start Android device-transfer/nearby setup with fixture app | Protected database/key envelope excluded | Transfer summary, destination database listing | Pass if no SANAD operational data/key envelope appears | Transfer behavior can vary by API/OEM |
| M12 | FLAG_SECURE | API 24/28/35 physical/emulators | Screenshot, screen recording and recents/task snapshot | Protected app window is blocked or redacted | Captured outputs, recents/task screenshot | Pass if protected content is never exposed | Third-party capture or OEM layers may differ |
| M13 | Background/task snapshot | Physical devices | Background app with sensitive route visible; switch tasks and reopen | Protected content hidden in task preview and app relocks as policy requires | Video/screen transition evidence | Pass if no record data appears in task preview | Physical evidence required |
| M14 | Lock default-on | Device credential-capable physical devices | Fresh install with no preference; inspect app lock | Lock defaults enabled when secure lock exists | UI state, native availability and resume behavior | Pass if enabled and no unauthenticated bypass | Devices with no secure lock must follow explicit policy |
| M15 | Authenticated disable | Strong biometric and device-credential devices | Enable lock, attempt cancel/failed auth; then successful device credential/biometric | Cancel/failure leaves lock enabled; success explicitly disables | Prompt and preference evidence | Pass if preference changes only after success | Weak biometric is prohibited |
| M16 | Strong biometric fallback | Strong-biometrics vs weak-only devices | Enumerate availability and attempt unlock | Strong or device credential succeeds; weak-only cannot be used | Availability result and prompt evidence | Pass if weak-only is not accepted | API 24 and OEM availability vary |
| M17 | Offline behavior | Approved physical/emulator matrix | Disable networking, packet capture, launch and perform Pillar A/B/C workflows | Core local workflows operate without network | Packet capture, app logs, route results | Pass if no network requirement or active cloud workflow | Diagnostics or OS services are outside app control |
| M18 | PDF export/share | Physical device | Export nurse and clinician incident PDFs; share to test recipient; clean cache | PDF is local, labeled personal record, and share flow works | PDF file, generated page, share destination receipt | Pass if personal-record label is present and cache cleanup works | Printing target availability is device-dependent |

## 6. P6-OQ-028 — proposed written authorization request

The following is a request for approval, not authorization.

**Requested scope**

Authorize a named final Android validation executor to perform:

- React Native source reconciliation.
- Gradle and CMake/native compilation for the exact approved HEAD.
- APK generation for approved debug or release build scopes.
- Emulator execution on the approved API list.
- Physical-device execution on approved owner-supplied or owner-approved devices.
- Test-only database fixtures and synthetic data only.
- Source-level packet capture and Android backup/device-transfer validation.
- Screenshot, screen recording and task-snapshot testing.

**Not authorized unless separately listed**

- AAB/Play submission.
- Cloud backup restore with real personal data.
- Real user database migration.
- Third-party distribution or publication.
- OTA, sync, CMS or backend setup.
- Production signing key creation or use.
- Destructive database or file deletion.
- Migration 18 or changes to migrations 1–17.
- Source changes outside B22 scope.

**Data safety requirements**

- Synthetic fixtures only by default.
- No real exposure records or personal identifiers.
- No screenshots containing real records.
- No key material or wrapped-key material in reports.
- Exported test PDFs must be deleted after evidence capture.
- Key and database test files must remain isolated to test devices.

**Acceptance authority**

The authorization document should name:

- Requesting owner.
- Build executor.
- Security/technical acceptance authority.
- Clinical/privacy acceptance authority if clinical evidence is in scope.
- Final signatory.
- Exact source HEAD and branch.
- Lockfile/hash.
- Package ID and build variant.

**Required sign-off**

P6-OQ-028 should state whether the exact matrix in P6-OQ-027 is approved, whether the APK may be generated and where it may be executed. It should also record acceptance-owner identities and any permitted deviations.

## 7. Security acceptance traceability matrix

| Requirement | Implementation file/method | Automated test | Required Android/device test | Expected evidence | Status |
|---|---|---|---|---|---|
| SQLCipher native build | `package.json`, op-sqlite Gradle/CMake/bridge | `database-encryption.test.ts`, security source test | M01 | Native build log, `isSQLCipher` true | Source configured; native unverified |
| Encryption key valid | `DatabaseEncryption.ts`, `SanadKeystoreModule.getDatabaseEncryptionKey()` | invalid-key and bridge tests | M05-M09 | Safe failure/success logs only | Source implemented; native unverified |
| Plaintext key isolation | `SanadKeystoreModule.java` | source hardening test | M05-M09 | Envelope metadata, no key material | Source implemented; native unverified |
| Existing database migration | `DatabaseEncryption.migratePlaintextDatabase`, native promotion | migration export test | M02-M03 | Pre/post row counts and integrity | Source implementation present; interrupted recovery defect remains in native syntax |
| Temporary/recovery state | `SanadKeystoreModule.recoverDatabaseMigration/promoteEncryptedDatabase` | restart and export-failure tests | M03-M04 | State-by-state filesystem evidence | **Defect found:** recovery method is nested inside Java `promoteEncryptedDatabase` and cannot compile as a standalone method |
| Migration verification | `PRAGMA schema_version/integrity_check/foreign_key_check` | export test and source mock | M02-M04 | Query results and app state | Source present; native unverified |
| Verified encrypted final | `isPlaintextDatabase()` plus key/open | encrypted-open test | M04 | Header/key/open evidence | Cannot be cryptographically distinguished from an old plaintext file solely by header; key/open is the final verification step |
| Future-schema fail-close | `AesGuardianDatabase.runInitialization()` | migration/database tests | M04 | `DB_UNSUPPORTED_SCHEMA`, no data change | Implemented/source-tested |
| Android backup | `AndroidManifest.xml`, backup XML | manifest source test | M10 | Backup/restore exclusion evidence | Source configured; device unverified |
| Device transfer | data-extraction XML | manifest source test | M11 | Destination no protected files | Source configured; device unverified |
| Credential lock default-on | `biometric.ts.initialize()` | biometric/default-on test | M14 | Fresh-install preference evidence | Implemented/source-tested |
| Authenticated disable | `biometric.ts.disable()`, profile screen | cancellation and disable tests | M15 | Prompt success/failure evidence | Implemented/source-tested |
| Strong/device credential | `SanadBiometricModule.java` | source hardening test | M16 | Availability/prompt evidence | Implemented/source; native unverified |
| Weak biometric prohibited | native authenticator mask | source hardening test | M16 | Weak-only device cannot unlock | Implemented/source; native unverified |
| Screenshot protection | `MainActivity.FLAG_SECURE` | source hardening test | M12 | Screenshot/recording/task evidence | Source implemented; device unverified |
| Background privacy | `BiometricLockGate` and app lifecycle | lock resume test | M13 | Task snapshot/video evidence | Source implemented; device unverified |
| Offline behavior | Manifest cleartext/permission, no active caller | broad Jest suite | M17 | Packet capture/no network requirement | Source verified; runtime unverified |
| PDF export/share | incident PDF and native exporter | PDF tests | M18 | Generated PDF and share target | Implemented/source-tested; print target device-dependent |
| PDF personal-record label | incident-summary payload/native drawing | PDF tests | M18 | PDF screenshot/page content | Implemented/source-tested |

## 8. Migration recovery state-machine determination

The implementation cannot reliably classify every interrupted state without a persistent migration marker or an explicit verification record.

Known safe state distinctions:

- Plain text final file: `isPlaintextDatabase` can identify SQLite header and start migration.
- Encrypted final file: header is not the plaintext SQLite header and final database can be opened with the key.
- Temporary encrypted file alone: recovery promotes it.
- Preserved plaintext file alone: current implementation fails closed.
- Final and temporary files: the final is treated as authoritative, temporary and recovery files are cleaned.

Defect:

`SanadKeystoreModule.java` contains `recoverDatabaseMigration()` nested inside `promoteEncryptedDatabase()` between Java statements. An annotation/Java method cannot be declared inside another method. This source would not compile as currently written. The implementation therefore is not native-ready until that native defect is corrected by a future authorized change.

Missing durable state information:

- No migration phase marker.
- No atomic marker for “temporary export verified”.
- No marker tying the encrypted final to the expected key and successful integrity verification.
- No marker identifying a successfully promoted final database after crash.

Therefore, the recovery implementation can distinguish common file states, but it cannot cryptographically guarantee that an encrypted final database is the verified migration result versus another encrypted file. It relies on header classification plus key/open verification.

## 9. P6-OQ-027 — approval request summary

Owner approval is required for:

- OS/API levels.
- Physical-device count and models.
- Emulator API set.
- Build variant.
- Synthetic database fixture ownership.
- Strong biometric and weak-only test coverage.
- Device-credential reset and lock-screen behavior.
- Reboot/first-unlock tests.
- Backup and transfer method.
- Acceptance evidence retention.

No proposed matrix item is owner-approved until P6-OQ-027 is signed.

## 10. P6-OQ-028 — authorization request summary

P6-OQ-028 should answer in writing:

1. Is APK generation permitted?
2. Is Gradle/native compilation permitted?
3. Is emulator execution permitted?
4. Is physical-device execution permitted?
5. Which devices/API levels are approved?
6. What source HEAD/lockfile/build variant is approved?
7. Which synthetic data and key/certificate handling rules apply?
8. Who executes and who accepts?
9. What artifact, hash and evidence manifest is required?
10. What operations are explicitly prohibited?

This report does not supply approval.

## 11. Remaining blockers and unresolved decisions

- P6-OQ-027 matrix is not signed.
- P6-OQ-028 authorization is not granted.
- Native Keystore migration code has a source-compilation defect.
- Native SQLCipher build effectiveness is unverified.
- Real migration and interrupted-recovery behavior is unverified.
- Reinstall and Keystore invalidation data-loss behavior requires owner recovery policy.
- P6-OQ-012 is unresolved for independent persistence and migration 18.
- P6-OQ-013 retention/deletion remains unresolved.
- P6-OQ-020 and P6-OQ-026 content/Arabic publication remain unresolved.
- P6-OQ-025 media assets remain unresolved.

## 12. Facts, interpretations and recommendations

**Facts**

- Mandatory documents were consulted.
- P6-OQ-027 and P6-OQ-028 are absent as signed/written artifacts.
- P6-OQ-012 has an authoritative approved boundary and two existing proposals.
- Native source contains an invalid nested Java method.
- No Android build/device evidence is available.

**Interpretations**

- Source-level security work is not sufficient for B22 authorization.
- The SQLCipher configuration appears correctly wired at package/build level but remains native-unverified.
- P6-OQ-017 default-on and authenticated-disable policy is implemented at source level.
- Alternative A is safer than Alternative B for P6-OQ-012.

**Recommendations**

- Owner to sign P6-OQ-027 and P6-OQ-028.
- Owner to decide P6-OQ-012 and any migration 18 only after a separate implementation cycle.
- Native Java/Kotlin code must be corrected and source-compiled before B22. This report does not authorize or implement that change.

## 13. Final disposition

**OWNER DECISIONS READY WITH EXPLICIT LIMITATIONS**

The decision/evidence package is ready for owner review. Native source review found a compilation defect that is not corrected in this read-only task. P6-OQ-027 and P6-OQ-028 remain absent. B22 must not be authorized or started.
