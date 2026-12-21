# SANAD M0.10 — Repository Privacy Hygiene and Synthetic-Data Boundary Verification Report

**Mission type:** Independent read-only repository privacy hygiene and synthetic-data boundary verification (no build, no device, no source or configuration changes)  
**Parent:** SANAD M0 Full Application Audit / M0.5–M0.9  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Audit date:** Sun Dec 20 2026  
**Report file:** `docs/SANAD_M0_10_REPOSITORY_PRIVACY_HYGIENE_AND_SYNTHETIC_DATA_VERIFICATION_REPORT.md`  
**Final verdict:** A — Read-only verification complete. No new application source or configuration file was modified; no new P0 defect was found; no new P1 defect was introduced. The tracked tree contains no tracked secrets, signing material, keystores, service-account files, or personal PII in tracked text. The synthetic-data boundary is enforced in code and in the demo seed. One **pre-existing P1** remains open and is carried forward from M0.9: the tracked `test-repo.js` fictional patient vignette, now accompanied by an untracked duplicate at `docs/archive/test-repo.js`; disposition requires owner authorization under REQ-P1-08. Repository hygiene gaps (`.env` untracked and not ignored; `.gitignore` missing `google-services.json` and generic `*.keystore`) and a tracked historical emulator database artifact are recorded as **recommendations only**, not applied.

---

## 0. Supersession and Boundary Statement

- This report is the M0.10 deliverable. It does **not** rewrite, replace, or amend any historical report, including `docs/SANAD_M0_9_APPLICATION_DATA_PROTECTION_AND_PRIVACY_AUDIT_REPORT.md`, `docs/SANAD_M0_8_HAPTICS_NATIVE_BRIDGE_CORRECTION_REPORT.md`, or any Academy/audit report.
- M0.10 is a read-only audit. `.gitignore`, `test-repo.js`, `docs/archive/test-repo.js`, `.env`, `android/app/proguard-rules.pro`, `replace_m401.ps1`, and all application source were left untouched. Every suggested correction below is a recommendation requiring owner authorization.
- M0.9 F01 (`test-repo.js`, P1) is re-confirmed in the current tree. M0.10 adds an **untracked** duplicate of the same vignette at `docs/archive/test-repo.js` and repository-hygiene observations beyond M0.9's scope.
- The pre-existing dirty working tree was preserved exactly as found. This report is the only file created by M0.10.
- The `.env` file was **never opened, read, printed, copied, hashed, or modified**. Only its presence, on-disk metadata (existence and byte size), tracking status, and ignore status were checked via filesystem/Git metadata commands.
- One source clarification is recorded relative to earlier working notes: `initializeDatabase()` only invokes the demo-scenario seeder when `options.seedDemoScenario === true` (`src/core/database/index.ts:222–225`). The production startup call `await initializeDatabase()` in `App.tsx:28` passes no options, so demo-scenario seeding is **not** automatic at app launch. Seeding is reachable through the opt-in option, the exported seeding helpers, and the `tech_admin`-gated reset action in the workspace UI (§7.4). No historical report is affected; M0.9 did not assert automatic seeding.

---

## 1. Scope, Constraints, Method, and Limits

### 1.1 Questions answered by M0.10

| # | Verification question | Outcome |
|---|---|---|
| Q1 | Are there tracked secrets, credentials, signing files, keystores, or environment files in the current index? | No (§4, §5) |
| Q2 | Were any sensitive files ever added in Git history? | No for the scanned sensitive classes (§4.1, §5.3) |
| Q3 | Is the untracked `.env` covered by `.gitignore`? | No — untracked and not ignored (§4.2, F02) |
| Q4 | Are there personal PII, real patient data, or real contact emails in tracked text or tracked data artifacts? | No personal PII; institutional public contacts and fictional/example addresses only (§6) |
| Q5 | Is the synthetic/demo boundary enforced in schema, writes, reads, and seeded demo records? | Yes in the current tree (§7) |
| Q6 | Can app code import/export or transmit local data? | No such surfaces found (§7.6) |
| Q7 | Does the repository contain known leaked work in untracked files? | No secrets found; untracked `replace_m401.ps1` is pattern-clean (§8, F06) |
| Q8 | Are the 8 `master-synthesis` documents reconciled and are the absent master documents left unreconstructed? | Yes (§2) |

### 1.2 Constraints honored

- No Android/Gradle build, APK/AAB generation, emulator, or physical-device test was run.
- No Git mutation of any kind: no stage, commit, push, fetch, reset, clean, stash, restore, rebase, or branch switch.
- `.env` was isolated from inspection (existence/tracking/ignore metadata only).
- No `minifyEnabled` change, no new SQLCipher/encryption work, no cloud/auth/sync/telemetry/permission work.
- Narrow, evidence-based, reversible: this single report file under `docs/`.

### 1.3 Method

- Inventory and tracking state: `git ls-files`, `git status --porcelain`, `git diff --stat`, `git check-ignore -v`, `git log --all --diff-filter=A` (history addition scan), PowerShell `Test-Path`/file listing (`.env` metadata only).
- Text scanning: `git grep` over the tracked index and `Select-String` over the explicit untracked-file list (excluding `.env` by path). Pattern classes: private key headers, cloud/API token shapes, `service_role`, `SUPABASE`, `supabase.co`, `google-services.json`, `api_key=`, `client_secret`, `private_key`, `password\s*[:=]`, email shape, and domain-specific name markers.
- Data artifact inspection: tracked `.db` inspected read-only in memory using Node.js v24.18.1 `node:sqlite` (`DatabaseSync`) to list table row counts and search stored text; tracked `.sql`/`.csv` inspected directly.
- Source verification for the synthetic boundary: full-file/line-numbered reads of `src/core/database/AesGuardianDatabase.ts`, `src/core/database/index.ts`, `src/core/database/demo-scenario-seeder.ts`, `src/core/database/authorized-care-plan-creation.ts`, `src/services/repositories/auth-repository.mock.ts`, `src/features/authentication/hooks/use-auth.ts`, `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx`, `App.tsx`, and `src/localization/index.ts`.

### 1.4 Process notes

- A mistyped shell command (`ital g=git grep ...`) failed harmlessly during evidence gathering; no file was touched and the intended read-only searches were rerun.
- `git status --porcelain` collapses fully untracked directories into single entries; the untracked count of **48** refers to the 48 individual untracked files confirmed by directory listing (41 direct `docs/*.md`, 1 plan under `docs/superpowers/plans/`, `docs/archive/test-repo.js`, `.env`, `android/app/proguard-rules.pro`, `replace_m401.ps1`, and 2 new test files).
- No network request, install, build, or database write was performed.

### 1.5 Limits

- Regex-based scanning cannot prove the semantic absence of arbitrary secret material; scans covered the documented high-signal pattern classes and known provider prefixes.
- The untracked `.env` content was intentionally not classified; a real environment file should be assumed to contain local values until handled by the owner.
- Binary artifacts not tracked as `.db` (PNG screenshots and similar) were not OCR-inspected; the `.db` artifact was inspected by value, and no tracked archive/binary signing files exist.
- Preview/HTML/UI-dump `.xml` files were searched textually for secrets, emails, and name markers; they are historical emulator UI captures, not runtime app inputs.
- Source-level verification cannot prove runtime or release-build behavior (unchanged from M0.9); no build was allowed.

---

## 2. Research-First Document Reconciliation

`docs/research/master-synthesis/` contains **8 tracked Markdown documents** (0 untracked). All 8 were used as the reconciliation baseline for this batch.

| # | Document | Status | M0.10 reconciliation note |
|---|---|---|---|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Present, tracked | REQ-P1-08 keeps `test-repo.js` removal/quarantine conditional on owner authorization — re-confirmed and still open (F01). REQ-P3-02 keeps `minifyEnabled` deferred; `android/app/build.gradle` still shows `minifyEnabled false` (§4.3). REQ-P3-01 predates the SQLCipher/Keystore implementation already present in the tree; no new encryption work was added in M0.10. |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Present, tracked | Source-level evidence recorded in §§4–8 below with line references. |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Present, tracked | No clinical content, approval state, or publication status was modified. The synthetic-data notices verified in §7.5 are localization strings only, not clinical guidance. |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Present, tracked | Baseline architectural constraints confirmed: offline-first local SQLite, demo accounts only, no cloud/auth/sync/telemetry. |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Present, tracked | Confirms `test-repo.js` disposition is pending owner authorization (§2.7, REQ-P1-08) and Stage 5+ hardening for `minifyEnabled`/encryption; M0.10 stayed within scope. |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Present, tracked | Confirms offline-first PFE boundary and absence of external synchronization/telemetry. |
| 7 | `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md` | Present, tracked | Present in the directory; **not enumerated in M0.9 §3**, which listed six of the eight files. M0.10 reconciles it here without rewriting M0.9. |
| 8 | `SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md` | Present, tracked | Present in the directory; likewise omitted from M0.9 §3's six-row enumeration. Reconciled here; no discrepancy found with M0.10 findings. |

**Directory verification (`docs/research/`):** `functional-enhancements` (7 files), `master-synthesis` (8), `open-source` (21), `research-programme-ii` (6), `research-programme-iii` (6), plus `SANAD_Academy_Complete_Learning_Engine_Compendium.md` and `SANAD_Programme_IV_Master_Research_Report.md` directly under `docs/research/`.

**Confirmed absent and not reconstructed:** `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`; `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`; Research Programme I.

---

## 3. Working-Tree Baseline and Preservation State

| Item | State at audit start |
|---|---|
| Branch / HEAD | `migration/aes-guardian` / `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| `git status --porcelain` entries | 67 = 19 modified tracked + 48 untracked |
| Tracked files in index | 3,030 |
| Tracked data files (`.json/.xml/.csv/.db/.sql/.yaml/.yml`) | 682 |
| Modified tracked `android/` files | 2: `AndroidManifest.xml` (+1) and `SanadHapticsModule.java` (26+/26−) — M0.8 work, untouched |

**19 modified tracked files (pre-existing work, preserved):**

- Android M0.8: `android/app/src/main/AndroidManifest.xml`, `android/app/src/main/java/com/sanad/SanadHapticsModule.java`
- Dependency/config work: `package.json`, `package-lock.json` (prior removal of `@supabase/supabase-js` and `@tanstack/react-query`), `opencode.jsonc`
- Academy workspace changes (13): 7 source files — `activities.ts`, `AcademySourceCard.tsx`, `learner-progress.ts`, `modules.ts`, `readiness.ts`, `AcademyLessonReaderScreen.tsx`, `validation.ts` — plus 6 test files — `academy-content.test.ts`, `academy-progress-tracker.test.ts`, `ae3-progress-truth.test.tsx`, `learner-progress.test.ts`, `readiness-audit.test.ts`, `academy-screens.test.tsx`
- Authentication UI: `src/features/authentication/widgets/BreathingAnimation.tsx`

**48 untracked entries (pre-existing work, preserved):**

- `.env` (untracked, never read; see §4.2)
- `android/app/proguard-rules.pro`
- `replace_m401.ps1`
- `docs/archive/test-repo.js`
- 41 direct `docs/*.md` reports/plans (A28–A50, M0–M0.9, M0_FULL, plans/reports)
- `docs/superpowers/plans/2026-12-19-a33-pillar-iv-refinement.md`
- `src/features/academy/components/__tests__/AcademySourceCard.test.tsx`
- `src/features/authentication/__tests__/BreathingAnimation.test.tsx`

M0.10 made **zero** changes to any of these 67 entries. After this report is written, the working tree contains 68 entries (19 modified + 49 untracked) — the single addition being this report file.

---

## 4. Repository Privacy Hygiene

### 4.1 Tracked file inventory and sensitive path scan

- **Zero tracked files** match the sensitive-path classes scanned: `.env`, `*.jks`, `*.keystore`, `*.p12`, `*.p8`, `*.pem`, `*.key`, `*.mobileprovision`, `google-services.json`, `keystore.properties`, `*.aab`, `*.apk`.
- **History addition scan** (paths added in any commit reachable in the repository history): **zero** additions matching `*.jks`, `*.keystore`, `*.p12`, `*.p8`, `.env`, `google-services.json`, or `keystore.properties`.
- Only one `.env*` file exists in the repository: the untracked `.env` at the repository root. No `.env.example`/`.env.template` variants were found.

### 4.2 `.env` and `.gitignore` coverage

Evidence collected without reading `.env`:

| Check | Result |
|---|---|
| `.env` exists on disk | Yes (untracked; 9,896 bytes; never opened) |
| `git ls-files -- .env` | Exit 0, no output → not tracked |
| `git check-ignore -v .env` | Exit 1 → **not ignored** |
| Other tracked/untracked `.env*` files | None |
| `git check-ignore -v google-services.json` | Exit 1 → not ignored |
| `git check-ignore -v android/app/google-services.json` | Exit 1 → not ignored |
| `git check-ignore -v foo.keystore` | Exit 1 → not ignored |

Current `.gitignore` already covers `*.jks`, `*.p8`, `*.p12`, `*.key`, `*.mobileprovision`, `android/app/release.keystore`, and `android/keystore.properties`, but does **not** cover `.env` (or `.env.*`), `google-services.json`, or a generic `*.keystore` filename. Since `.env` is untracked, an accidental `git add .` would stage it. Recommendation only: add `.env`, `.env.*` (with any intentional template exception), `google-services.json`, and `*.keystore` to `.gitignore` (F02, F03). No `.gitignore` edit was made in M0.10.

### 4.3 Release configuration sanity (source-level only)

- `android/app/build.gradle`: release build type has `debuggable false` and `minifyEnabled false`; `debuggableVariants = []`; debug build type has `debuggable true`. This matches REQ-P3-02 (minification and shrink deferral) and M0.9 findings F02 surface; no change was made and no release-build effectiveness is claimed.
- `android/app/proguard-rules.pro` is untracked (2,264 bytes, minimal React Native keep rules, comment stating minification is deferred to Stage 5+). It is pattern-clean (§8, F06). The file's presence on disk does not alter current build behavior because `minifyEnabled` is false.
- **No build was run**, so ProGuard effectiveness and runtime behavior remain unverified and deferred to final Android acceptance.

---

## 5. Tracked Secret and Credential Scan

### 5.1 High-signal pattern classes

Scans over the tracked index produced **zero hits** for:

- Private key headers (`BEGIN ... PRIVATE KEY`)
- Google API key prefix `AIza`
- AWS access key prefix `AKIA`
- GitHub token prefix `ghp_`
- JWT token header pattern
- `service_role`, `SUPABASE`, `supabase.co`
- `google-services.json`
- `api_key=`, `client_secret`, `private_key`
- Tracked signing/credential-store files (§4.1)

### 5.2 Triaged hits (no credential found)

| Pattern | Raw matches | Triage |
|---|---|---|
| `sk-` | 3 | False positives — task headings/testIDs, not tokens |
| `password\s*[:=]` | 619 files | 422 docs, 192 other, 5 `src` files; all 5 are auth interfaces/hooks/mock only — no hardcoded credentials. 189 XML hits are UI-dump attributes `password="false"`. Markdown hits are a typed signature `readonly onSubmit: (email: string, password: string) => void;` inside gluestack skill documentation. The single `.txt` hit is `evidence/SANAD_phase4_batch1b_capa_error_logcat.txt` lines 22–24, an Android `AccessibilityNodeInfo` false positive. |

### 5.3 Authentication implementation check

The only wired authentication repository is `MockAuthRepository` (`src/services/repositories/auth-repository.mock.ts`), imported directly by `src/features/authentication/hooks/use-auth.ts:4–6`. Its `login(email, _password)` **ignores the password** and derives the demo role from the email substring; user IDs are synthetic (`${role}-demo`, `user-${Date.now()}`). No real credentials, tokens, or authentication endpoints are present.

---

## 6. Personal Data / PII Review of Tracked Text and Data Artifacts

### 6.1 Email review (11 tracked files)

| Location class | Content | Assessment |
|---|---|---|
| `docs/SANAD_ACADEMY_BATCH_A23_REVIEWER_OUTREACH_PACK.md` | Public institutional contacts: CNOM/CROM Tunis (`conseilregionaltunis@gmail.com`), ISST (`isst@social.gov.tn`), official `+216` numbers | Institutional public outreach contacts, not personal PII; no action without owner direction |
| `evidence/` and `docs/` XML/text captures | Logcat system/APEX/upstream author strings (e.g., `dm-devel@redhat.com`, `Jason@zx2c4.com`) | OS/upstream software strings, not app user data |
| `docs/dump.xml` | `nom@exemple.com` ×2 | Placeholder example address |
| root `dump.xml` (16,801 bytes) | `nurse@respiracare.org` ×1 | Legacy fictional app domain, not a real person |
| `package-lock.json` | `@izs.me` npm author metadata | Public package metadata |
| Test files | `@example.test`, `@evil.test`, `@test.com` | Reserved/test domains |

### 6.2 Names and medical vignettes

| File | Status | Finding |
|---|---|---|
| `test-repo.js` (tracked, 773 bytes, SHA-256 `252BE11B517E286FE0A62514C7CF8D883552712F5387C195E9810B6922B88650`) | **Tracked** | Fictional patient vignette containing `Ahmed Bensalem`, `BPCO · GOLD III` (name markers ×1 each, `patient` ×3). This is M0.9 F01 (P1, pre-existing); disposition requires owner authorization under REQ-P1-08. |
| `docs/archive/test-repo.js` (untracked, 748 bytes, SHA-256 `33E14E000A8C43AFDF87E48C23A9AF9637E3A2D1B431B63B112DD5CF410D610A`) | **Untracked** | Same fictional vignette (`Bensalem/Ahmed/BPCO/GOLD` ×1, `patient` ×3). Archive duplicate of the tracked file; not an app asset, not imported by app code (zero `test-repo` references in tracked non-doc `src`). Should be handled together with the tracked file under owner decision REQ-P1-08. |
| `docs/seed_test_data.sql` (tracked) | Tracked | Contains 0 emails and 0 `Bensalem`/name markers; test fixture rows only (IDs, dates, types, generic comments). |
| Tracked emulator DB | Tracked | No name markers (`Bensalem/Ahmed/BPCO/GOLD/respiracare/exemple.com` = 0); only 5 demo accounts; 0 emails (§6.4). |

### 6.3 Tracked data artifact inventory (682 files)

| Type | Count | Predominant content |
|---|---:|---|
| `.xml` | 637 | Emulator UI dumps/screenshots history (`evidence/` 188; `docs/screenshots/**` and acceptance folders ~420+; `android/app/src/main` resources 8; build/intermediate XML 17; `docs/*.xml` 4) |
| `.json` | 23 | Tool/MCP configs (`.agents/`, `.claude/`, `.codebuddy/`, `.cursor/`, `.gemini/`, `.kiro/`, `.mcp.json`), `app.json`, `tsconfig.json`, `skills-lock.json`, `package.json`/lock, `phase3h-react-native-config.json` |
| `.yaml`/`.yml` | 19 | Tool/skill/CI configuration |
| `.csv` | 1 | `docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-copy-manifest.csv` |
| `.sql` | 1 | `docs/seed_test_data.sql` — fixtures only |
| `.db` | 1 | `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/aes_guardian-v13-emulator.db` — historical emulator snapshot (§6.4) |

### 6.4 Tracked historical emulator database artifact (read-only inspection)

Inspected with Node.js `DatabaseSync` in read-only use (no writes):

- **16 tables.** Non-empty: `administrative_reviews` 3, `aes_declarations` 4, `audit_events` 25, `capa_creation_operations` 1, `demo_users` 5, `in_app_notifications` 10, `nurse_incidents` 3, `oh_coordinations` 3, `oh_follow_up_events` 6, `prevention_actions` 6, `schema_versions` 13, `sqlite_sequence` 9.
- `demo_users` contains only the 5 seeded demo accounts. **Zero emails** stored. **Zero matches** for `Bensalem`, `Ahmed`, `BPCO`, `GOLD`, `respiracare`, `exemple.com`. Two benign occurrences of "patient" appear in demo nursing instruction text.
- **Schema/data note:** all 3 stored `nurse_incidents` rows have `is_synthetic = 0` while their text describes synthetic training scenarios (e.g., "Synthetic training scenario only", idempotency markers `E8R-SYNTH-PARTIAL-...`, `E11-KEYBOARD-CYCLE-1...`). This is a historical v13-era emulator snapshot whose rows pre-date the current write-time synthetic enforcement (`is_synthetic` added in migration 12; demo seed now sets `is_synthetic = 1` explicitly). No real person's data is present. Recorded as F04 (informational/low risk) — consider excluding or annotating historical test artifacts before any public release.

---

## 7. Synthetic-Data Boundary Verification

### 7.1 Demo accounts

`src/core/database/AesGuardianDatabase.ts`, migration 2 seed (lines 197–202) inserts exactly 5 demo users via `INSERT OR IGNORE`:

| Username | Display name | Role |
|---|---|---|
| `prof.demo.expose` | Professionnel Exposé (Démo) | `exposed_professional` |
| `admin.demo.review` | Administrateur RH (Démo) | `admin_reviewer` |
| `medecin.demo.sst` | Médecin du Travail (Démo) | `oh_professional` |
| `qualite.demo` | Responsable Qualité (Démo) | `quality_staff` |
| `admin.demo.tech` | Administrateur Technique (Démo) | `tech_admin` |

The `demo_users` table has no password column; roles are constrained; all display names carry the "(Démo)" marker.

### 7.2 Authentication

- `MockAuthRepository` is the sole wired authentication implementation; `login()` ignores the password argument and maps the email substring to a demo role; IDs are synthetic demo IDs. `resetPassword()` is a no-op mock.
- No real identity provider, account verification, or credential storage is wired. No cloud/auth/sync/telemetry dependency remains in `package.json` (prior working-tree removal of Supabase and react-query; zero source references).

### 7.3 `is_synthetic` schema, write, and read enforcement

- **Schema:** migration 12 (`AesGuardianDatabase.ts:537`) adds `is_synthetic INTEGER NOT NULL DEFAULT 0 CHECK (is_synthetic IN (0, 1))` to `nurse_incidents` (line 540–541). Migrations 13–17 (lines 621, 637, 681, 800, 831) preserve the column; current schema version is **17**.
- **Write protection:** `createNurseIncident` protected-field rejection (lines 1475–1486) refuses caller-supplied `is_synthetic`, `owner_user_id`, `status`, and `personal_lifecycle`. App-created inserts (lines 1518, 1547, 1586) omit `is_synthetic`, so ordinary user records receive the default `0` and cannot self-label as synthetic.
- **Read enforcement:** reads filter on `is_synthetic = 0` (lines 2095–2098, 2250); an incident whose `is_synthetic !== 0` is rejected at line 1974. Care-plan creation requires `is_synthetic === 0` for both the plan and the linked incident (lines 1102–1114), and `src/core/database/authorized-care-plan-creation.ts` independently rejects synthetic incidents.
- **Net effect:** synthetic rows cannot be created through normal record creation, cannot be relabeled by callers, and are excluded from ordinary clinical/workflow reads and care plans. Only the private demo seeder writes `is_synthetic = 1`.

### 7.4 Demo scenario seed and reset

- `seedStandardScenarioInternal` (line 6074, `private`) seeds 4 `AES-2026-DEMO-*` declarations, CAPA actions, notifications, and **one `nurse_incidents` row with explicit `is_synthetic = 1`** (lines 6492–6508; `idempotency_key = 'demo:phase3:synthetic-care'`; circumstances text: "Synthetic demonstration record; no real person or source details."). It resolves actors by role from `demo_users` and fails closed if a role is missing.
- **Invocation path and gating:** `initializeDatabase(options)` calls `seedDemoScenarioIfEmpty(db)` only when `options.seedDemoScenario === true` (`src/core/database/index.ts:222–225`). `seedDemoScenarioIfEmpty` delegates to `db.seedStandardScenario()` (`demo-scenario-seeder.ts:53–57`). The production startup call in `App.tsx:28` uses `initializeDatabase()` with no options, so no demo scenario is seeded automatically at launch. No production caller passes `seedDemoScenario: true` (only tests/reports reference it). Public exports `seedStandardScenario`/`seedDemoScenarioIfEmpty` exist in `src/core/database/index.ts:110`.
- **Reset:** `resetDemoScenario(userId)` (lines 6542–6582) first validates the user as `tech_admin` (lines 6543–6548) and fails closed otherwise. Inside a single transaction it deletes scenario/care/incident/audit tables, reseeds via the internal seeder, and logs the `DEMO_DATA_RESET` audit event. The only production UI trigger is `AesGuardianWorkspaceScreen.tsx:156`, which passes the active user ID and shows localized success/failure dialogs. The UI does not grant a privilege the database does not enforce.

### 7.5 Localization notices (fr/en/ar)

User-visible synthetic/demo notices exist across all three locales in `src/localization/index.ts`:

- `workspace.disclaimerText` — fr line 2423, en 3884, ar 5347+
- `profile.demoAccountNotice` — fr 2606, en 4067
- `onboarding.picker.syntheticNotice` — fr 3016, en 4477

These are UI disclosures only; they do not replace the code-level synthetic enforcement in §7.3.

### 7.6 External data-movement and import/export surfaces

Non-test `src` scans returned **zero hits** for:

- File/media import-export: `DocumentPicker`, `document-picker`, `expo-sharing`, `Sharing.`, `Clipboard.`, `readAsStringAsync`, `content://`, `file://`
- Export/launch surfaces: `Share.share`, `printAsync`, `Print.`, `MailComposer`, `composeAsync`, `IntentLauncher`
- Network APIs: `fetch`, `axios`, `XMLHttpRequest`, `WebSocket`

The only URLs in non-test `src` are static Academy reference links in `src/features/academy/modules.ts` (reference text, not fetched by app code). No cloud sync, telemetry, or external transmission path was introduced or found in this batch. Runtime permission behavior is unchanged; no permission was added by M0.10 (M0.8's `VIBRATE` remains the only prior addition).

---

## 8. Untracked Work Review

The 48 pre-existing untracked files were scanned explicitly by path (excluding `.env`), treating them as user work to preserve:

| Item | Finding |
|---|---|
| 41 `docs/*.md` + `docs/superpowers/plans/2026-12-19-a33-pillar-iv-refinement.md` | Documentation/plans; no secrets. `SUPABASE` mentions occur only in existing M0.5/M0.9/M0_FULL audit reports describing the removed dependency. Email-regex hits in A45/A46/A48 reports are npm output false positives (`***@pack.version`). |
| `replace_m401.ps1` | 15 lines, 2,114 bytes (~2.1 KB); local content-replacement utility targeting old/new French strings in `src/features/academy/modules.ts`; pattern-clean, no secrets. Recommendation: do not commit; retain or delete by owner decision (F06). |
| `android/app/proguard-rules.pro` | 2,264 bytes; minimal React Native keep rules; comment notes minification deferred to Stage 5+; pattern-clean. Effective only if minification is later enabled by owner decision. |
| `src/features/academy/components/__tests__/AcademySourceCard.test.tsx` | New test file; clean; no sensitive data. |
| `src/features/authentication/__tests__/BreathingAnimation.test.tsx` | New test file; clean; no sensitive data. |
| `docs/archive/test-repo.js` | Archive duplicate of the tracked vignette (§6.2); same P1 item, not separately scanned in M0.9. |
| `.env` | Untracked, **not read**, not ignored; metadata only (§4.2). Recommend adding ignore coverage and never committing it. |

No untracked file other than the intentionally uninspected `.env` contains a secret-pattern match.

---

## 9. Findings Register

Severity uses the M0 audit scale: P0 blocking compromise/data loss; P1 must resolve before publication/acceptance; P2 should resolve before release; P3 low-risk hardening; INFO contextual.

| ID | Severity | Finding | Evidence | Status / required disposition |
|---|---|---|---|---|
| **F01** | **P1 (pre-existing)** | Tracked `test-repo.js` contains a fictional patient vignette (`Ahmed Bensalem`, `BPCO · GOLD III`); an untracked archive duplicate exists at `docs/archive/test-repo.js`. | §6.2; M0.9 F01; REQ-P1-08 | **Open — owner authorization required.** Do not delete/modify in a read-only batch. Options remain owner-selected removal/quarantine/rewrite per REQ-P1-08; apply to both copies together. |
| **F02** | **P2 (repository hygiene)** | `.env` is untracked but **not ignored** by `.gitignore`, so an indiscriminate `git add` could commit local environment values. No tracked `.env` and no evidence of committed secrets. | §4.2; `git check-ignore -v .env` exit 1 | **Recommendation only.** Owner should add `.env` (and `.env.*` with any template exception) to `.gitignore` and keep `.env` untracked. Do not commit `.env`; rotate local values only if an actual exposure is later confirmed. |
| **F03** | **P3 (defensive hygiene)** | `.gitignore` lacks `google-services.json` and a generic `*.keystore` (specific `android/app/release.keystore` and `*.jks` are covered). Zero tracked occurrences now or in history. | §4.1–4.2 | **Recommendation only.** Add `google-services.json` and `*.keystore` to `.gitignore` before any future Firebase/native-signing work. |
| **F04** | **P3 / INFO** | Tracked historical emulator snapshot `docs/screenshots/SANAD_STEP4_ANDROID_VERIFICATION/aes_guardian-v13-emulator.db` contains synthetic/test data, including 3 `nurse_incidents` rows with `is_synthetic = 0` predating current enforcement. No real PII/emails found. | §6.4 | **Recommendation only.** Consider excluding historical database binaries from any public release artifact or annotating provenance; do not alter the historical evidence file without owner approval. |
| **F05** | **INFO** | Tracked text contains public institutional contacts (A23 outreach pack) and fictional placeholder emails (`nom@exemple.com`, `nurse@respiracare.org`); no personal PII found. | §6.1 | **Accepted as-is** pending owner preference; no scrubbing recommended unilaterally. |
| **F06** | **INFO** | Untracked local utility `replace_m401.ps1` and untracked `android/app/proguard-rules.pro` are pattern-clean. | §8 | Preserve or remove by owner decision; do not commit `replace_m401.ps1` unless deliberately intended. |
| **F07** | **INFO** | Seeding hook in `initializeDatabase` is gated on `options.seedDemoScenario === true`; production `App.tsx:28` does not pass it, so demo scenario seeding is not automatic at startup. Reset remains reachable only through the `tech_admin`-checked reset action. | §7.4 | **No defect.** Recorded to keep future audits accurate; no code change recommended. |

---

## 10. Positive Controls Verified

1. **No tracked secrets or signing material:** zero tracked `.env`/keystore/P12/P8/PEM/key/release artifacts and zero history additions of the scanned sensitive classes (§4, §5).
2. **No hardcoded credentials:** `password` matches in `src` are type signatures/mock plumbing only (5 files); auth is the password-ignoring demo mock (§5.2–5.3).
3. **No personal PII in tracked text or data artifacts:** only institutional public contacts, upstream/system strings, placeholders, and the single pre-existing fictional vignette (F01) (§6).
4. **Synthetic boundary enforced in code:** `is_synthetic` column with CHECK constraint; caller write protection; read filters and care-plan rejection; only private seeder writes `is_synthetic = 1`; demo seed explicitly flags its synthetic care record (§7.3–7.4).
5. **Demo-only data model:** 5 "(Démo)" accounts, no password column, mock auth, localized demo/synthetic disclosures in fr/en/ar (§7.1, §7.2, §7.5).
6. **No external import/export or network surfaces** in non-test app code; no new permissions; existing privacy/security controls (M0.9) remain in place (§7.6).
7. **Untracked work is pattern-clean** excluding the intentionally unread `.env` (§8).
8. **Research reconciliation complete:** 8/8 master-synthesis docs accounted for; absent master docs and Programme I not reconstructed (§2).

---

## 11. Recommendations (Not Applied)

In priority order; none of these were executed in M0.10:

1. **Owner decision under REQ-P1-08 (F01):** remove, quarantine, or rewrite both `test-repo.js` and its untracked archive duplicate `docs/archive/test-repo.js` under a documented process. Until then, do not publish the repository containing the vignette.
2. **Harden `.gitignore` (F02, F03):** add `.env`, `.env.*` (except intentional templates), `google-services.json`, and `*.keystore`. Keep `.env` untracked locally; never read or commit it.
3. **Owner review of tracked historical test artifacts (F04):** decide whether the v13 emulator database and emulator UI dumps under `docs/screenshots/` and `evidence/` remain in the publication surface; no PII was found, so this is a provenance/packaging preference rather than a breach.
4. **Keep `minifyEnabled=false` and `debuggable false` for release until Stage 5+** per REQ-P3-02; evaluate ProGuard rules only when minification is approved and verified by a real release build in the final Android acceptance phase.
5. **Keep `.env`-like and local utility files out of commits:** `replace_m401.ps1` and `android/app/proguard-rules.pro` remain untracked pending owner decision.
6. **No SQLCipher/Keystore changes required:** existing infrastructure already implements the data-at-rest boundary verified in M0.9; no new encryption work is recommended in this batch.

---

## 12. Decisions and Constraints Preserved

- Read-only audit; **no application source, configuration, manifest, Gradle, `.gitignore`, or historical report edits** were made. The only M0.10 output is this report.
- No Android/Gradle build, APK/AAB, emulator, or device test was performed; final Android acceptance remains postponed.
- No Git mutations; the pre-existing 67 dirty entries were preserved as found.
- `.env` remained unread throughout.
- M0.9/M0.8 and historical reports were not rewritten; the M0.9 §3 enumeration gap (6 of 8 master-synthesis docs listed) is documented here transparently instead.
- No `minifyEnabled` enabling, no new SQLCipher/encryption work, and no cloud, auth, sync, telemetry, or permission additions.
- M0.4/M0.5–M0.8 protections (`FLAG_SECURE`, `allowBackup=false`, backup/data-extraction exclusions, `usesCleartextTraffic=false`, `supportsRtl=true`, no `INTERNET` permission) were not touched; M0.8 Android diff stat remained unchanged (2 files, 26+/26−).
- The fictional-vignette finding remains open pending owner authorization; no destructive cleanup was performed.

---

## 13. Residuals, Unverified Items, and Outstanding Approvals

### 13.1 Unverified by M0.10

- Runtime/release behavior of the Android build, ProGuard (if later enabled), haptics (`VIBRATE`), biometric gate, and native modules — all deferred to final Android acceptance; no build allowed.
- Semantic completeness of secret scanning beyond the enumerated pattern classes; the untracked `.env` content was intentionally not inspected.
- OCR/content review of binary screenshot images (only tracked text/XML/DB artifacts were scanned).

### 13.2 Outstanding external approvals (carried forward)

- **Named physician:** first-aid branching C-1/CR-Q02, `clinicalProtocolConfig.ts` pending approval, Academy publications.
- **Named Arabic clinical reviewer:** three localization fixes, including `التصريح` vs `البلاغ`.
- **Supervisor:** education tab ADR-02.
- **Owner (now including M0.10 items):** dual Option A/B routes; notification resolver targeting legacy `clinicianCareDetail`; `test-repo.js` and `docs/archive/test-repo.js` disposition (REQ-P1-08); `.gitignore` hygiene changes (F02–F03); tracked historical emulator DB disposition (F04); disposition of untracked `replace_m401.ps1`/`proguard-rules.pro`.

---

## 14. Files Touched by M0.10

| Path | Action |
|---|---|
| `docs/SANAD_M0_10_REPOSITORY_PRIVACY_HYGIENE_AND_SYNTHETIC_DATA_VERIFICATION_REPORT.md` | **Created** (this report only) |

No other file was created, modified, or deleted. Working-tree status after writing: 68 porcelain entries = 19 modified tracked + 49 untracked; `git diff --stat -- android/` unchanged at 2 files (26 insertions, 26 deletions); `git diff --check` clean.

---

## 15. Evidence Appendix (Key Checks)

| Check | Result |
|---|---|
| `git status --porcelain` (start) | 67 entries: 19 modified tracked, 48 untracked |
| `git status --porcelain` (after report) | 68 entries: 19 modified tracked, 49 untracked |
| Tracked file count | 3,030 |
| Tracked sensitive extension/path scan | 0 matches (`.env`, jks, keystore, p12, p8, pem, key, mobileprovision, google-services.json, keystore.properties, aab, apk) |
| History addition scan | 0 additions of scanned sensitive paths |
| Tracked secret-pattern classes | 0 matches (`AIza`, `AKIA`, `ghp_`, private-key header, JWT header, `service_role`, `SUPABASE`, `supabase.co`, `google-services.json`, `api_key=`, `client_secret`, `private_key`); `sk-` 3 false positives |
| `git check-ignore -v` `.env`, `google-services.json`, `android/app/google-services.json`, `foo.keystore` | All exit 1 (not ignored) |
| `.env` handling | Exists, untracked, 9,896 bytes metadata only; never read |
| Tracked DB artifact (`aes_guardian-v13-emulator.db`) | 16 tables; demo/synthetic data only; 0 emails; 0 name markers; 3 `nurse_incidents` rows with `is_synthetic = 0` documented |
| Synthetic enforcement source checks | `AesGuardianDatabase.ts` migrations 12–17, protected fields 1475–1486, filters 1974/2095–2098/2250, care-plan guard 1102–1114, seed 6074–6530 (incident `is_synthetic = 1` 6492–6508), reset 6542–6582; `authorized-care-plan-creation.ts` rejects synthetic |
| Production seeding gate | `src/core/database/index.ts:222–225` requires `options.seedDemoScenario === true`; `App.tsx:28` passes none |
| External import/export/network scan (non-test `src`) | 0 hits for picker/sharing/clipboard/file-URI/share/print/mail/intent/network APIs |
| `android/app/build.gradle` release | `debuggable false`, `minifyEnabled false`, `debuggableVariants = []` |
| Master-synthesis docs | 8 tracked present; 2 master docs absent (not reconstructed); Programme I absent |
