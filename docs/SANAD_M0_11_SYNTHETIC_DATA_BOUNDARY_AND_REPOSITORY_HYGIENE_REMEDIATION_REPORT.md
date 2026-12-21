# SANAD M0.11 — Synthetic-Data Boundary and Repository Hygiene Remediation Report

**Date:** 2026-12-20  
**Branch / HEAD:** `migration/aes-guardian` / `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Mission:** Bounded `.gitignore` remediation plus read-only audit of synthetic-data semantics, repository artifacts, and encryption/privacy claims. No Android/Gradle build, APK/AAB, emulator, device test, or Git mutation.

## Final verdict

**Part B complete; overall conditional / not release-ready.**

- **Part A — NOT COMPLIANT:** seeded rows are synthetic (`is_synthetic = 1`), but user-entered persistence lacks synthetic-only enforcement: records default to `0`, free text persists, and UI/localization claim “100% synthetic” without enforcement. No app source changed (no approved PFE requirement permits correction).
- **Part B — COMPLETE:** four patterns appended; `.env` metadata ignored without content access; zero tracked matches.
- **Part C — UNCHANGED:** `test-repo.js` and archive duplicate; REQ-P1-08 owner decision open.
- **Part D — UNCHANGED:** historical emulator DB; packaging decision open.
- **Part E — RECONCILED:** SQLCipher/Keystore source path exists; plaintext SQLite is not an implemented encryption boundary; runtime/device verification deferred.
- **Part F — FOCUSED TESTS PASS:** 6 suites / 127 tests; full Jest has one pre-existing failure (121 total / 120 passed / 1 failed; 1,870 tests passed, 0 failed); `tsc`/ESLint exit 0; no new test.

## 1. Exact repository state

Initial: HEAD `77c4a7b49c82f55df2c6e849dd655298ca5171a9`, branch `migration/aes-guardian`; `git status --porcelain=v1` = **77 entries (25 modified + 52 untracked)**. `.gitignore` unmodified. `.env` existed untracked; never opened, read, printed, hashed, copied, or modified.

After the `.gitignore` edit (before this report): **77 entries (26 modified + 51 untracked)**; `.env` became ignored and left normal porcelain output.

Concurrent external work (untouched by M0.11): modified `src/components/index.ts` (+4 lines), `src/localization/index.ts` (+8 lines); untracked `src/components/SanadAccordion.tsx`, `src/components/__tests__/SanadAccordion.test.tsx` (mtimes 20:11–20:16Z). Final snapshot: **82 entries (28 modified + 54 untracked)** including this report; counts may shift from ongoing external edits. M0.11 modified only `.gitignore` and added this report.

## 2. Part A — Synthetic-data boundary analysis

### 2.1 Actual `is_synthetic` semantics

- Migration 12 (`src/core/database/AesGuardianDatabase.ts:540–541`) defines `is_synthetic INTEGER NOT NULL DEFAULT 0 CHECK (is_synthetic IN (0,1))` on `nurse_incidents`; migration 15 preserves/copies it (`:568`, `:721`, `:735–747`).
- **Seeded demo records are synthetic (`is_synthetic = 1`).** `seedStandardScenarioInternal` seeds declarations, CAPAs, reviews, OH coordination/follow-up, prevention actions, notifications, audit events, and an explicit incident (`demo:phase3:synthetic-care`, `is_synthetic = 1`, `status = 'recorded'`, circumstances `Synthetic demonstration record; no real person or source details.`, `:6486–6529`).
- **User-entered incidents default to `0`.** `createNurseIncident` (`:1469–1633`) excludes the flag from caller fields (`:1475–1487`) and inserts via default `0`; migration-12 tests confirm default `0` (`migration12-care-plans.test.ts:57–58`). `updateNurseIncident` (`:1635–1741`) also excludes it.
- **Clinical-workflow polarity is `is_synthetic = 0`.** Care-plan reads require plan and incident `is_synthetic = 0` plus protocol approval (`:1094–1124`); care-plan creation rejects non-zero (`authorized-care-plan-creation.ts:100`); incident export rejects non-zero (`:1974`); pending-care-plan/status queries filter `= 0` (`:2095–2098`, `:2250`). Seeded synthetic incidents are excluded from clinical workflow; manual records are admitted.
- **Seeding is opt-in.** `initializeDatabase` (`src/core/database/index.ts:193`) calls `seedDemoScenarioIfEmpty(db)` only when `options.seedDemoScenario === true` (`:222–225`); `App.tsx:28` calls `initializeDatabase()` with no options and no production caller passes `true`. `resetDemoScenario(userId)` is `tech_admin`-only (`AesGuardianDatabase.ts:6542–6589`) and deletes without an `is_synthetic = 1` filter before reseeding.

### 2.2 Data-entry and persistence model

Free-text persistence: `demo_users.display_name`; `aes_declarations` (`circumstances`, `exposure_description`, `protective_measures_taken`, `department_code`, `notes`); `administrative_reviews` (`comments`, `correction_reason`); `correction_responses.response_text`; `oh_coordinations`/`oh_follow_up_events.administrative_note`; `prevention_actions` (`title`, `description`, `rationale`, `surveillance_reference`, `completion_notes`); `in_app_notifications` (`title_key`, `message_key`, `entity_reference`); `capa_creation_operations.payload_json`; `nurse_incidents` (`circumstances`, `anatomical_location`, `device_or_mechanism`, `nursing_activity`, `user_pep_note`); `care_plans` (`clinician_private_note`, `j15_condition_note`); and generated/seed `audit_events.description`. New care-plan/private-note writes are blocked by `requireTransientClinicalCareContent()` (`AesGuardianDatabase.ts:1127–1129`; called at `:2318`, `:2346`, `:2374`, `:2415`, `:2451`, `:2488`), but existing rows remain in schema.

Reachable text-entry UI (no synthetic/demo enforcement on any screen):

- `DeclarationFormScreen.tsx`: 5 inputs (`departmentCode`, `notes`, `circumstances`, `exposureDescription`, `protectiveMeasures`); autosave `db.updateDraft` (`:563`) / `db.createDraft` (`:595`); submit `db.submitDeclaration` (`:994`).
- `NurseIncidentCaptureScreen.tsx`: 4 inputs (time fields, optional `pepNote`); draft maps `circumstances` (`:251`) and `user_pep_note` (`:256–257`); saves via `db.createNurseIncident` (`:278`) / `db.updateNurseIncident` (`:285`).
- `OhFollowUpEventScreen.tsx`: administrative note (`:263`, 300-char limit) via `db.createOhFollowUpEvent` (`:141–146`).
- `ConsultationPreparationScreen.tsx`: 3 inputs (`:276`, `:297`, `:303`) held in memory; handoff acceptance persists to DB.

No content-pattern or real-world/identifiable-data rejection exists in reviewed persistence methods. `PrototypeDisclaimerScreen.tsx` checkbox gates local state only; `handleAccept` writes `setFirstLaunchCompleted(true)` (AsyncStorage `@aes_guardian_first_launch_completed_v1`, in-memory fallback) and navigates to `aesDemoPicker`; no DB boundary/validation written. Localization claims “All data, incidents, personnel, and IDs are 100% synthetic” and “No real medical data is stored or transmitted” (FR `:3012–3013`/`:3020`; EN `:4475–4476`/`:4483`; AR `:5940–5941`/`:5948`), plus `profile.privacyContent` (`:2618`/`:4081`/`:5546`) and `workspace.disclaimerText` (`:2427`/`:3890`/`:5355`); verified present after concurrent localization edits.

### 2.3 Requirements comparison, verdict, minimal proposal

- `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md:340` (ARCH-04) scopes “Synthetic prototype boundary — `is_synthetic = 1` on all seeded records” to seeded rows, not a system-wide guarantee.
- `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md:293` requires prototype/synthetic-only mode until pending physician items (`:276`) are signed off: “No real nurse AES records may be created or stored.”
- `ADR-07` (`:344`) remains `awaiting_supervisor_approval` (PFE Scenario 2 only); `REQ-P3-01` SQLCipher and `REQ-P3-02` `FLAG_SECURE`/minification remain `deferred`.

**Verdict: NOT COMPLIANT.** The runtime permits and clinically requires non-synthetic records (`is_synthetic = 0`) with unrestricted free text; seeded synthetic records are excluded from clinical workflow; reset is not synthetic-filtered; UI asserts an absolute synthetic-only guarantee without enforcement. Effective semantics are “0 = real/manual record eligible for clinical workflow; 1 = seeded demo record excluded,” opposite a fail-closed synthetic-only gate.

**Minimal correction proposal (not implemented; requires approved scope/owner decision):** (a) enforce synthetic-only persistence at the DB/service boundary rejecting non-synthetic/real-world/identifiable records, align role/workflow/reset/export semantics and `is_synthetic` polarity, and add tests proving prohibited real-world data cannot silently enter; or (b) if PFE remains an unenforced demonstration prototype, correct register/UI/localization claims and record accepted residual risk. No source or claim changed.

## 3. Part B — `.gitignore` remediation

Exactly four lines appended (35–38) after `.code-review-graph/`: `.env`, `.env.*`, `google-services.json`, `*.keystore`. Diff: `1 file changed, 4 insertions(+)`, hunk `@@ -32,3 +32,7 @@`; no unrelated pattern changed. No `.env` template exception existed or was created.

`git check-ignore -v`: line 35 matches `.env`, `android/.env`; line 36 matches `.env.local`, `.env.production`, `android/app/.env.example`, `config/.env.test`; line 37 matches root and `android/app/google-services.json`; line 38 matches `release.keystore`, `android/app/debug.keystore`, `android/app/release.keystore` (pre-existing line 19 also matches). `--no-index` confirmed identical hypothetical matches. `.env` metadata only: exists, 9,896 bytes, mtime `2026-12-19T20:43:15.5933645Z`; `git status --porcelain=v1 --ignored -- .env` → `!! .env`; absent from normal status; never read/hashed/copied/modified. `git ls-files` probes for `.env`, `.env.*`, `*.env*`, `google-services.json`, and `*.keystore` returned zero tracked files.

## 4. Part C — `test-repo.js` and `docs/archive/test-repo.js` (unchanged)

- `test-repo.js`: tracked (`100644`, blob `458783680bdbc78de06b64118b9fd9cde2fcdacf`), 773 bytes, SHA-256 `252BE11B517E286FE0A62514C7CF8D883552712F5387C195E9810B6922B88650`, 25 CRLF, mtime `2026-11-18T17:52:52.6532996Z`.
- `docs/archive/test-repo.js`: untracked, 748 bytes, SHA-256 `33E14E000A8C43AFDF87E48C23A9AF9637E3A2D1B431B63B112DD5CF410D610A`, 0 CRLF, mtime `2026-12-20T18:38:29.9481408Z`.
- After CRLF→LF normalization, contents are byte-equal (`NORMALIZED_EQUAL=True`): same 25-line vignette with `Ahmed Bensalem` / `BPCO · GOLD III` and a stale test-alert scenario.
- Zero imports/requires: `git grep -l -I -E 'test-repo' -- ':!docs/**' ':!test-repo.js'` returned zero matches (exit 1). Its legacy `require` targets (`./src/services/repositories/alert-repository.mock`, `./src/types/alert`) do not exist (`Test-Path` false; `git ls-files` empty). A binary substring hit exists only in tracked Gradle cache `android/.gradle/8.11.1/executionHistory/executionHistory.bin` (not an import).
- **Unresolved owner decision REQ-P1-08** (`SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md:232–239`, `awaiting_user_approval`): remove from working tree and clean history or quarantine before public access, supervisor review, or institutional demo; owner must confirm (`SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md:140`; `SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md:173`). **Safest disposition:** after owner approval, quarantine both copies outside app/runtime and purge the tracked copy from reachable history before public/institutional exposure. Not deleted/relocated under M0.11 (no authorization; history rewriting prohibited).

## 5. Part D — Historical emulator database (unchanged)

Tracked `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/aes_guardian-v13-emulator.db` (`100644`, blob `74a09ef99783d37b82027a8e45a2fac7b9b2bad3`), 266,240 bytes, SHA-256 `52E3BA7B66F9B6A7A84A19173F4554BD6BFCFBAC200B729ABB26AD2CFA2B0FB0`, mtime `2026-12-09T08:44:22.8898169Z`. Read-only `node:sqlite` (`{ readOnly: true }`) inspection; file and tracked `-shm`/`-wal` sidecars untouched.

- `PRAGMA user_version = 0`; 16 tables; `schema_versions` only 1–13 (latest `2026-12-09T08:22:54Z`); migrations 14–17 absent (no `protocol_approval_records`, `pillar_a_b_handoff`, or newer care-plan columns).
- Row counts: `demo_users` 5; `aes_declarations` 4; `administrative_reviews` 3; `audit_events` 25; `nurse_incidents` 3; `oh_coordinations` 3; `oh_follow_up_events` 6; `prevention_actions` 6; `in_app_notifications` 10; `capa_creation_operations` 1; care/correction tables 0.
- All 3 `nurse_incidents` rows: `owner_user_id = 1` (`prof.demo.expose`), **`is_synthetic = 0`**; idempotency keys random/timer-generated (not `demo:phase3:synthetic-care`); circumstances show manual/test entry: id 1 `Synthetic training scenario only`; id 2 `E8R-SYNTH-PARTIAL-2026-12-02-10:30 E9-EDIT` with three `not_completed` first-aid steps; id 3 `E11-KEYBOARD-CYCLE-1 E11-KEYBOARD-CYCLE-2\nE13-KEYBOARD-CYCLE-1\nE13-KEYBOARD-CYCLE-2`.
- **Meaning:** rows came from the pre-fix manual/test workflow, whose default is non-synthetic (`is_synthetic = 0`). Although content is synthetic/test-labelled, the file carries a legacy SQLite schema, demo users, declarations/reviews/audit data, and test content beyond the canonical demo dataset. **Packaging:** exclude from release packaging or replace with a documented sanitized reference after owner decision; untouched here.

## 6. Part E — Encryption and privacy claim reconciliation

- **DB encryption at rest:** current source (`src/core/database/DatabaseEncryption.ts`) wires SQLCipher via `@op-engineering/op-sqlite` `open({ name, encryptionKey })`, requires Android Keystore bridge `SanadKeystoreModule.java` (AES-GCM alias `sanad.database.sqlcipher.v1`, wrapped-key envelope), fails closed otherwise, and migrates legacy plaintext via transient validation plus `ATTACH ... KEY` / `sqlcipher_export`. Non-SQLCipher/test contexts can open plaintext; **plaintext SQLite is not an encryption boundary**. Source grep found no Gradle-level SQLCipher reference (only the Keystore alias string); runtime behavior was not build-verified. Encryption is **source-wired, runtime-unverified** pending the deferred Android phase.
- **Android backup/restore restrictions:** source-verified in `AndroidManifest.xml`: `allowBackup="false"`, `fullBackupContent="@xml/sanad_backup_rules"`, `dataExtractionRules="@xml/sanad_data_extraction_rules"`.
- **Screen-capture protection:** `FLAG_SECURE` present in native source; runtime/device behavior unverified.
- **Local authentication:** biometric gate is UI-only and fail-open (M0.9 F02); not a DB/cryptographic boundary.
- **Runtime network isolation:** manifest has no `INTERNET` permission (only `android.permission.VIBRATE`), `usesCleartextTraffic="false"`, `supportsRtl="true"`; static source verified only.
- **Static vs runtime:** all findings are static/read-only or local Node/Jest checks; no build, emulator, or device runtime verification.
- **Deferred hardening preserved:** no new SQLCipher/encryption work; REQ-P3-01 and REQ-P3-02 remain `deferred`; `minifyEnabled false` in `android/app/build.gradle` (not enabled); ProGuard/runtime behavior deferred.
- **Historical mismatch (not rewritten):** master research baseline `490a302` documented schema 12/plain SQLite, `INTERNET` present, cleartext allowed, no `FLAG_SECURE`, SQLCipher absent; current HEAD `77c4a7b` tree has schema 17 with SQLCipher/Keystore wiring, no `INTERNET`, `cleartext=false`, `FLAG_SECURE`, `allowBackup=false`. Programme IV reports describe schema 12/session-only Academy. M0.9/M0.10 audited the current tree; M0.9 made no seeding/`initializeDatabase` mention. Earlier reports were not rewritten.

## 7. Part F — Commands, tests, verification

| Check | Result |
|---|---|
| Focused relevant Jest (`npx jest --no-coverage --runInBand src/privacy/__tests__/security-source-hardening.test.ts src/core/database/__tests__/database-encryption.test.ts src/core/database/__tests__/demo-reset.test.ts src/core/database/__tests__/migration12-care-plans.test.ts src/core/database/__tests__/protocol-startup-approval.test.ts src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx`) | **6/6 suites passed; 127/127 tests passed; exit 0; 13.197 s** (`m0_11_jest_focused.log`) |
| Full Jest (`npx jest --no-coverage`, `m0_11_jest_full.log`) | **121 total / 120 passed / 1 failed; 1,870 tests passed / 0 failed; exit 1** |
| `npx tsc --noEmit` (`m0_11_tsc.log`) | exit 0, 0 errors |
| `npx eslint . --ext .ts,.tsx` (`m0_11_eslint.log`) | exit 0, 0 errors / 336 warnings |
| `git diff --check` | exit 0 (pre-existing CRLF advisories only) |

**Full-suite failure (pre-existing, out of scope):** `src/navigation/__tests__/AppNavigator.academy-security.test.tsx` fails at import time: `TypeError: Cannot read properties of undefined (reading 'out')` at `src/hooks/useMotion.ts:54:19` (`Easing.out(Easing.cubic)`), reached via `usePressFeedback.ts:8` → `AesCard.tsx:18` → `AppNavigator.tsx:52`. The test’s local `jest.mock('react-native-reanimated', ...)` (`AppNavigator.academy-security.test.tsx:61–69`) omits `Easing`; pre-existing dirty `src/hooks/useMotion.ts` imports it at module scope. Untouched by M0.11; reported, not fixed. M0.8/M0.10 baseline: 120 suites / 1,862 tests / 0 failures; current 1,870 reflects pre-existing dirty test work.

**No new test:** no approved PFE requirement test proves prohibited real-world data cannot silently enter; existing `is_synthetic` tests merely confirm current implementation (e.g., default `0`). Enforcement test belongs with approved Part A correction.

## 8. Exact modified files

- **Modified tracked file (only M0.11 change):** `.gitignore` — 4 appended lines.
- **New untracked deliverable:** this report (`docs/SANAD_M0_11_SYNTHETIC_DATA_BOUNDARY_AND_REPOSITORY_HYGIENE_REMEDIATION_REPORT.md`).
- **Unchanged/verified:** `test-repo.js`; `docs/archive/test-repo.js`; historical emulator DB; all other pre-existing work; no app/Android/test/historical-report source modified by M0.11; no Git mutation of any kind performed. Section 1 concurrent edits were external.

## 9. Residual risks and owner decisions

1. **REQ-P1-08:** owner must confirm removal/quarantine and history-cleaning for both `test-repo.js` copies.
2. **Part A policy:** supervisor/owner must choose enforced synthetic-only persistence (requires approved scope/source change) or truthful register/UI claims; current absolute 100%-synthetic claims without enforcement risk misrepresentation.
3. **Historical emulator DB:** owner must approve exclusion/quarantine/sanitized replacement for public packaging.
4. **Pre-existing test failure:** `AppNavigator.academy-security.test.tsx` vs `useMotion.ts`/Reanimated mock; full suite cannot be called green.
5. **Android runtime deferred:** SQLCipher/Keystore, `FLAG_SECURE`, backup/data-extraction rules, haptics, ProGuard/`minifyEnabled=false`, and no-`INTERNET` enforcement need later authorized build/emulator/device evidence.
6. **Carried M0.9 findings:** UI-only fail-open biometric gate; 64-hex DB key crossing RN bridge; unencrypted cached PDFs and notification SharedPreferences (`launch_payload`); no new work authorized.
7. **Local `.env`:** now ignored in working tree; no history purge or secret-rotation assessment performed; content remains unread.
8. **Untracked tooling:** `replace_m401.ps1` and `proguard-rules.pro` pattern-clean per M0.10 F06; owner retention decision pending.
9. **External approvals pending:** named physician (C-1/CR-Q02, `clinicalProtocolConfig.ts`, Academy publications), named Arabic clinical reviewer (localization fixes including `التصريح` vs `البلاغ`), supervisor (ADR-01/02/07, PFE-02, REQ-P0-07), owner (dual Option A/B routes, notification resolver target, above items). Two master docs and Research Programme I remain absent; not reconstructed.

## 10. Completion statement

M0.11 completed authorized `.gitignore` remediation, read-only analyses, preservation checks, and verification. It did not implement unapproved app-source changes, delete/relocate protected artifacts, enable minification, add encryption work, or modify clinical content/publication/approval records. Synthetic-only boundary remains **Not compliant** pending owner/supervisor decision; full Jest is **not green** from the pre-existing motion/test mismatch.
