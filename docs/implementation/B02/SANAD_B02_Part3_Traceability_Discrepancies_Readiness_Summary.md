# SANAD B02 — Part 3: Traceability, Discrepancies, Batch Readiness & Executive Summary (Deliverables G–J)

## Contents

- Deliverable G — Master Requirement-to-Code Traceability Matrix
- Deliverable H — Discrepancy, Risk and Contradiction Register
- Deliverable I — Batch Readiness and Architecture Handover
- Deliverable J — B02 Executive Summary

---

# Deliverable G — Master Requirement-to-Code Traceability Matrix

# SANAD B02 — Master Requirement-to-Code Traceability Matrix (Deliverable G)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14  
**Status Vocabulary:** `Implemented — source verified` | `Partially implemented` | `Missing` | `Contradictory` | `Legacy / excluded` | `Blocked by owner decision` | `Requires runtime verification` | `Cannot be verified from available evidence`

| Req ID | Concise Original Meaning | Authoritative Source | Actual Implementation & Evidence | Status | Gap / Discrepancy | Dependency | Target Batch | Owner Decision | Risk |
|---|---|---|---|---|---|---|---|---|---|
| `SYS-001` | SANAD identity; green theme; no RespiraCare | Eng Spec I §9 | `app.json`, `App.tsx`, `AndroidManifest.xml`, `src/theme/`; RespiraCare removed except `test-repo.js` | **Partially implemented** | Obsolete `test-repo.js` remains at root | None | B03, B04 | Tagline/acronym | Legacy brand leak |
| `SYS-002` | 3 bounded pillars (A, B, independent C) | Eng Spec I §4.2, `P6.2.2` | `AppNavigator.tsx`, `AesGuardianTabNavigator.tsx` | **Partially implemented** | Legacy `urgentFirstAid`, `helpGlossary`, `academyMissions` mounted; unmounted CAPA/Admin in `routes.ts` | B02 | B03, B18 | Route disposition | Scope creep |
| `SYS-003` | Offline-only; no backend/CMS/sync/OTA | Eng Spec I §9, VIII `P5.6` | `DatabaseService.ts`, `modules.ts`; `0` `fetch`/Supabase calls in `src/` | **Partially implemented** | `INTERNET` + `usesCleartextTraffic=true` in `AndroidManifest.xml:5,18`; dormant Supabase/React Query in `package.json` | B02 | B07, B22 | `P6-OQ-008` | Unintended network surface |
| `SYS-004` | Synthetic-only demo/test data | Eng Spec I §9 | `is_synthetic` in `nurse_incidents`, `care_plans`; `demo_users` | **Implemented — source verified** | UI distinction of synthetic vs operational records needs review | B06 | B06, B20 | None | Demo/real confusion |
| `SYS-005` | No institutional auth / HIS / telemetry | Eng Spec I §9 | `boundaries.ts`, `use-demo-role.ts` (5 synthetic roles) | **Implemented — source verified** | None | B02 | B03, B07 | Local role scope | Over-scoping auth |
| `UX-001` | SANAD green identity & UI Kitten/Eva | Eng Spec I §9 | `SanadUiKittenProvider.tsx`, `ThemeContext.tsx`, `aesColors.ts` | **Implemented — source verified** | `src/components/saved/` duplicates some primitives | B02 | B04 | None | Style drift |
| `UX-002` | Non-competitive learning experience | Eng Spec I §9 | `activities/*`, `learner-progress.ts` (no XP/badges) | **Partially implemented** | `AcademyMissionsScreen.tsx` / `academyMissions` route mounted | B13 | B15, B16 | `UI-12` (`academyMissions`) | Perceived gamification |
| `NAV-001..002` | Independent Academy access (no A/B gate) | Eng Spec I §9, `P6-REQ-012` | `academy-access.ts`, `AesGuardianTabNavigator.tsx:91` | **Implemented — source verified** | Verify clinician mode parity (`ClinicianModeHomeScreen`) | B02 | B03, B18 | `P6-OQ-009` | Hidden role gate |
| `LOC-001` | FR/EN/AR working locale baseline | Eng Spec I §9 | `src/localization/index.ts` (FR/EN/AR symmetric maps) | **Implemented — source verified** | Confirm if EN is full release locale | B02 | B05 | `P6-OQ-026` | Scope mismatch |
| `LOC-002` | Arabic RTL & bidi isolation | Eng Spec I §9 | `AndroidManifest.xml:16` (`supportsRtl=true`), `App.tsx:57` | **Requires runtime verification** | Device RTL/bidi rendering unverified | B05 | B05, B22 | `P6-OQ-027` | Broken Arabic UI |
| `LOC-003..004` | Human-reviewed FR/AR; fail-closed clinical fallback | Eng Spec I §9, `P6-REQ-023` | `index.ts:4498,4647,5136,5168,5262` (3 AR bugs); `t()` L5844 falls back to FR | **Contradictory** | 3 live AR clinical bugs; `t()` silent FR fallback; `CR-Q07` (`التصريح` vs `البلاغ`) | B02 | B05, B13, B14 | `P6-OQ-020`, `P6-OQ-026` | Unsafe clinical Arabic |
| `EXP-001` | Local structured AES exposure record | Eng Spec I §9, IV | `DeclarationFormScreen.tsx`, `AesGuardianDatabase.ts` | **Implemented — source verified** | Exact field set pending approval | B06, B08 | B09, B10 | `P6-OQ-010` | Unapproved fields |
| `EXP-002` | Separate from statutory AT/CMI/CNAM filing | Eng Spec I §9 | `AesDeclaration` lifecycle (`submitted`, `under_review`, `closed`), `administrative_reviews` | **Contradictory** | Legacy review/submission states imply institutional filing; routes unmounted | B06 | B09 | `P6-OQ-010` | Legal/scope confusion |
| `EXP-003` | No source-patient identifiers | Eng Spec I §9 | `NurseIncident.source_context_status`; free-text fields in `AesDeclaration` | **Partially implemented** | Free-text `circumstances`, `exposure_description`, `notes` lack identifier warnings | B06 | B06, B09 | `P6-OQ-010` | PII in free text |
| `EXP-004` (`007..017`) | Signed Pillar A field dictionary & lifecycle | Eng Spec I §9, IV | `types.ts:170-218`, `DeclarationFormScreen.tsx:1419` (`sexual_assault`) | **Blocked by owner decision** | `sexual_assault` selectable in UI; `REQ-P1-07` open | B02 | B06, B09 | `P6-OQ-010`, `P6-OQ-013`, `REQ-P1-07` | Wrong schema/lifecycle |
| `CARE-001` | Care orientation + 5 prompts + uncertainty | Eng Spec I §9, IV | `NurseIncidentCaptureScreen.tsx` (Migration 13 uncertainty), `PersonalCareScreen.tsx` | **Partially implemented** | Legacy `UrgentFirstAidScreen` still mounted at `AppNavigator.tsx:321` | B06 | B11, B12 | `ISS-012` | Legacy first-aid hazard |
| `CARE-002` | Clinician-defined follow-up & provenance | Eng Spec I §9, IV | `care_plans`, `follow_up_milestones` (`consultation_provenance`, `j0_provenance`, `updated_by_role`) | **Implemented — source verified** | Persistent `care_plans` vs transient default | B06 | B11, B12 | `P6-OQ-012` | Unapproved persistence |
| `CARE-003` | No PEP, diagnosis, risk, or lab engine | Eng Spec I §9 | Verified absent in `src/features/aes-guardian/` | **Implemented — source verified** | `clinicalProtocolConfig.ts` still `pending_physician_approval` | B11 | B11 | `REQ-P0-02` | Clinical liability |
| `CARE-004` | No universal clinical scheduler | Eng Spec I §9 | `clinicalProtocolConfig.ts:19-22` (`J0, J15, M1_5, M3`), `care-follow-up-reminders.ts` | **Contradictory** | Guide 2025 offsets encoded in config; `P6-OQ-012` open for reminders | B06 | B11, B12 | `P6-OQ-012` | Auto-scheduling creep |
| `CARE-005` (`009..020`) | Signed Pillar B workflow & closure contract | Eng Spec I §9, IV | `ClinicianCarePlanScreens.tsx`, `OhCoordination*` | **Blocked by owner decision** | Persistence & A→B handoff unresolved | B06 | B11, B12 | `P6-OQ-011`, `P6-OQ-012` | Unapproved data flow |
| `ACA-001` | Independent Academy core pillar | Eng Spec I §9 | `academy-access.ts`, `AcademyLandingScreen` | **Implemented — source verified** | None | B03 | B16, B18 | None | None |
| `ACA-002` | 5 pillars, 19 core slots; Pillar V not invented | Eng Spec I §9, `P6.12` | `modules.ts`: 5 draft modules, 12 core lessons, 7 `plannedLessonIds` | **Partially implemented** | 6 Pillar I archive lessons vs 4 M1 slots; Pillar V research missing | B13 | B14 | `P6-OQ-022..024` | Content loss/fabrication |
| `ACA-003..004` | Published-only loader; 5-state lifecycle; `withdrawn` terminal | Eng Spec I §9, `P6-DEC-014` | `validation.ts:1842-1918` (`filterActiveAcademyContent`), `loader.ts` | **Implemented — source verified** | `lesson-active-retrieval` published under draft module (reachable via supplementary only) | B02 | B13, B14 | `P6-OQ-021` | Draft leak or broken UX |
| `ACA-005` / `DATA-004` | Session-only Academy progress; no SQLite | Eng Spec I §9, `P6-DEC-013` | `learner-progress.ts:297-402` (Zustand RAM); 0 Academy tables in DB | **Implemented — source verified** | Session-reset event semantics open | B13 | B16 | `P6-OQ-019` | Persistence creep |
| `ACA-006..007`, `012` | No AI grading/XP/badges/timers; explanatory feedback | Eng Spec I §9, `P6-DEC-018` | 7 renderers in `activities/`; `image_hotspot` orphaned | **Partially implemented** | `image_hotspot` infrastructure exists; `AcademyMissionsScreen` mounted | B13 | B15, B16 | `UI-12`, `image_hotspot` | Prohibited mechanics |
| `ACA-008..009`, `GOV-001..003` | 6 distinct human review gates; citations ≠ approval | Eng Spec I §9 | `modules.ts` (12 refs, 16 claims, 16 review packages, 0 signed approvals) | **Blocked by owner decision** | Zero signed named reviewer approvals on core lessons | B13 | B14 | `P6-OQ-020` | Unapproved clinical text |
| `ACA-010..011`, `OPS-002` | Offline animated videos + subtitles; no false claims | Eng Spec I §9 | `*AnimationAssets.tsx` (3 storyboard/SVG assets; 0 MP4s) | **Missing** | No production video files or subtitle tracks | B13, B14 | B17 | `P6-OQ-025` | Missing core media |
| `DATA-001` | Local-only operational storage | Eng Spec I §9, VIII | `AesGuardianDatabase.ts` (Migrations 1–13) | **Implemented — source verified** | Monolithic 6,015-line DB class | B07 | B08 | `P6-OQ-010`, `P6-OQ-012` | Coupling/tech debt |
| `DATA-002` | Zero T0/T1 research codes in SQLite | Eng Spec I §9, VIII | Verified absent from `AesGuardianDatabase.ts` | **Implemented — source verified** | None | B06 | B08 | None | Loi 2004-63 breach |
| `DATA-003`, `LIFE-*` | Retention, deletion, backup, export rules | Eng Spec VIII `P5.4.3` | `allowBackup=false`; `deleteAesDeclaration` unguarded; PDF export exists | **Blocked by owner decision** | No retention/purge policy; PDF export/share unapproved | B06, B07 | B08, B09 | `P6-OQ-013`, `P6-OQ-015..016` | Data retention/leak |
| `SEC-*`, `PRIV-*`, `NET-*`, `LOG-*` | DB encryption, lock, `FLAG_SECURE`, zero-net, safe logs | Eng Spec VIII `P5.5–P5.7` | Unencrypted `op-sqlite`; `INTERNET` + cleartext in manifest; `biometric-lock-disable` bypass; no `FLAG_SECURE` | **Partially implemented / Blocked** | Encryption, key mgmt, lock bypass, `FLAG_SECURE`, `INTERNET` removal open | B02 | B07, B08, B19 | `P6-OQ-008`, `P6-OQ-014`, `P6-OQ-017` | Local data exposure |
| `TST-*`, `QA-*`, `TEST-*`, `PERF-*` | Synthetic tests; separate test vs clinical status | Eng Spec I §9, VIII | 112 test files (`jest.config.js`); not executed in B00/B02 | **Cannot be verified from available evidence** | Live test baseline not yet run; 2 historical CAPA failures | B03–B19 | B20 | Test baseline sign-off | Unverified regressions |
| `OPS-001`, `P6-REQ-001..030` | Offline Android (`com.sanad`, SDK 24–35); B00–B22 gates | Eng Spec X `P6.15` | `build.gradle` (`com.sanad`, 24–35, `minifyEnabled false`); B00/B01 done | **Requires runtime verification** | Native build & device acceptance gated on B21 | B21 | B22 | `P6-OQ-027..028` | Premature APK release |

---

# Deliverable H — Discrepancy, Risk and Contradiction Register

# SANAD B02 — Discrepancy, Risk and Contradiction Register (Deliverable H)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. B02 Code-to-Specification Discrepancy Register

| ID | Severity | Discrepancy | Evidence (File & Lines) | Impact | Owner Decision | Affected Batch | Safe Disposition |
|---|---|---|---|---|---|---|---|
| **B02-D01** | **Critical** | SQLite database (`op-sqlite`) is completely unencrypted (`no SQLCipher`, `no PRAGMA key`) | `DatabaseService.ts:53`, `AesGuardianDatabase.ts` | Local exposure/care records readable on rooted/extracted device | `P6-OQ-014` | B07, B08 | Keep unencrypted until owner decides encryption/key architecture |
| **B02-D02** | **Critical** | Zero core Academy lessons are published (`modules: []`); `0` signed clinical/bilingual approvals | `modules.ts:800-922`, `validation.ts:1846` | Production core Academy is empty; `lesson-active-retrieval` reachable only as supplementary | `P6-OQ-020`, `P6-OQ-021` | B13, B14 | Maintain fail-closed `published`-only loader |
| **B02-D03** | **Critical** | Legacy `UrgentFirstAidScreen` + 300s countdown template still mounted in `AppNavigator` | `AppNavigator.tsx:321-323`, `NurseJourneyScreens.tsx:785-930` | Dormant clinical safety hazard if `validationStatus` flag changes | `ISS-012` | B03, B11, B12 | Keep gated now; unmount/exclude in B03/B11 |
| **B02-D04** | **High** | 3 live Arabic clinical defects in `index.ts` (shifted line numbers) + silent FR fallback in `t()` | `src/localization/index.ts:4498,4647,5136,5168,5262,5844` | Mistranslated clinical terms & silent French fallback in Arabic | `P6-OQ-020`, `P6-OQ-026`, `CR-Q07` | B05, B14 | Fix Arabic strings with MD sign-off; block silent clinical fallback |
| **B02-D05** | **High** | `AndroidManifest.xml` declares `INTERNET` and `usesCleartextTraffic="true"`; `package.json` has dormant Supabase/React Query | `AndroidManifest.xml:5,18`, `package.json` | Violates offline-only network-zero posture | `P6-OQ-008` | B07, B22 | Audit & remove/gate in B07 with owner sign-off |
| **B02-D06** | **High** | `BiometricLockGate` includes `biometric-lock-disable` ("Disable and continue") bypass without authentication | `src/privacy/BiometricLockGate.tsx` | Any user can dismiss local lock overlay | `P6-OQ-017` | B07 | Decide app-lock & `FLAG_SECURE` requirements |
| **B02-D07** | **High** | `sexual_assault` compatibility type is still selectable in Pillar A Step 2 UI | `DeclarationFormScreen.tsx:1419-1429`, `types.ts:191-192` | Non-occupational category exposed in AES wizard | `B00` §7 | B06, B09, B10 | Owner to confirm removal vs migration-only retention |
| **B02-D08** | **High** | Monolithic `AesGuardianDatabase.ts` (6,015 lines) mixes Pillar A, Pillar B, legacy Admin/CAPA, and notifications | `src/core/database/AesGuardianDatabase.ts` | High coupling; violates feature-owned data boundaries (`P6.5.1`) | None (arch) | B06, B08 | Refactor incrementally via thin feature adapters in B08+ |
| **B02-D09** | **Medium** | `routes.ts` declares 45 routes, 10 legacy Admin/CAPA/Surveillance routes unmounted; `academyMissions` & `helpGlossary` still mounted | `routes.ts:1-54`, `AppNavigator.tsx:247-330` | Dead route types; `academyMissions` may conflict with `ACA-007` | `ISS-020`, `UI-12` | B03, B16 | Disposition `academyMissions`, `helpGlossary`, and unmounted types |
| **B02-D10** | **Medium** | 3 `image_hotspot` activities (`activity-p25-*`) are `under_clinical_review` and completely orphaned from lessons | `modules.ts:2754,2829,2889` | Dead content/renderer surface | `B15` | B15 | Keep unattached/unpublished unless approved |
| **B02-D11** | **Medium** | 0 production `.mp4`/`.webm` videos or subtitle tracks exist; only SVG/TS storyboard assets | `*AnimationAssets.tsx` | Animated video direction (`ACA-010`) unimplemented | `P6-OQ-025` | B17 | Define media spec & produce assets in B17 |
| **B02-D12** | **Low** | Obsolete RespiraCare `test-repo.js` at repo root; `BreathingAnimation.tsx` already removed | `test-repo.js:1-25` | Broken script referencing deleted `./src/types/alert` | `REQ-P1-08` | B03 / B20 | Remove/quarantine with owner authorization |

---

## 2. Preservation of B01 Contradictions (`CON-01` through `CON-11`)

All 11 B01 contradictions remain explicitly tracked and **un-erased**:
- **`CON-01` (Academy SQLite vs Session-Only):** Live repo uses Zustand RAM (`learner-progress.ts`) and Migration 13 for Pillar B uncertainty — aligned with Eng Spec `ACA-005`. Nov 29 Migration 13 proposal is superseded.
- **`CON-02` (Animated Videos):** Live repo has 0 MP4s (only SVG storyboards). Eng Spec `ACA-010` supersedes Programme IV exclusion; resolved in **B17**.
- **`CON-03` (`UrgentFirstAidScreen`):** Live repo still mounts route (`AppNavigator.tsx:321`) with runtime gate. Eng Spec `ISS-012` supersedes Nov 29 revival; excluded in **B03/B11**.
- **`CON-04` (Badges/Milestones):** Live repo has no XP/badges; `AcademyMissionsScreen` mounted. Eng Spec `ACA-007` supersedes `ADR-11`; dispositioned in **B03/B16**.
- **`CON-05` (6 vs 7 Renderers + `image_hotspot`):** Live repo has 7 renderers + 3 orphaned `image_hotspot` records. Resolved in **B15**.
- **`CON-06` (6 Pillar I Archive vs 4 M1 Slots):** Live `modules.ts` has 4 M1 slots. Crosswalk pending owner in **B14** (`P6-OQ-022`).
- **`CON-07` (Tunisian Guide 2025 Internal Conflicts):** S12 HIV, anti-HBs `≥10` vs `>100`, 4h vs 48h conflation remain open pending MD sign-off in **B11/B14**.
- **`CON-08` (`J0/J15/M1_5/M3` & Pillar B Persistence):** Live repo persists `care_plans` & Guide 2025 offsets (`pending_physician_approval`). `P6-OQ-012` & `CARE-004` resolved in **B08/B11/B12**.
- **`CON-09` (MD vs DOCX Spec):** Substantively identical (`0.9869` heading similarity); no code impact.
- **`CON-10` (`supportsRtl=true`):** Verified present in `AndroidManifest.xml:16`; device RTL verified in **B22**.
- **`CON-11` (Binôme 2013–2014 PEP Materials):** Quarantined per Compendium §5; excluded from live code.

---

# Deliverable I — Batch Readiness and Architecture Handover

# SANAD B02 — Batch Readiness and Architecture Handover (Deliverable I)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. B03–B22 Readiness Assessment

| Batch | Architecturally Ready? | Decision Ready? | Implementation Ready? | Blocking Owner Decisions / Upstream Gates | Reusable Assets vs. Changes Needed |
|---|---|---|---|---|---|
| **B03 (App Shell & Navigation)** | **Yes** | **Conditional** | **Conditionally Ready** | `P6-OQ-009`, `ISS-012` (`urgentFirstAid`), `UI-12` (`academyMissions`), legacy `routes.ts` cleanup | Reuse `AppNavigator.tsx`, `AesGuardianTabNavigator.tsx`, `academy-access.ts`; unmount `urgentFirstAid` & disposition legacy routes |
| **B04 (Shared Design System)** | **Yes** | **Yes** (minor a11y floor `ISS-011`) | **Ready** | None blocking core UI | Reuse `ThemeContext`, `SanadUiKittenProvider`, `AppText` (48dp `AppButton` verified); consolidate `src/components/saved/` |
| **B05 (Localization & RTL)** | **Yes** | **Conditional** | **Conditionally Ready** | `P6-OQ-026` (EN scope & fallback), `CR-Q07`, named AR reviewer (`P6-OQ-020`) | Reuse `src/localization/index.ts`; fix L4498/L4647/L5136/5168/5262; block silent FR fallback on clinical keys |
| **B06 (Domain & Validation)** | **Yes** | **No** | **Blocked** | `P6-OQ-010` (A fields), `P6-OQ-011` (A→B), `REQ-P1-07`, `sexual_assault` | Pure TypeScript types/validators; extract from monolithic `AesGuardianDatabase.ts` |
| **B07 (Privacy, Security, Zero-Net)** | **Yes** | **Conditional** | **Conditionally Ready** | `P6-OQ-008` (`INTERNET`/Supabase), `P6-OQ-014` (encryption), `P6-OQ-017` (lock/screenshot) | Audit `AndroidManifest.xml`, `BiometricLockGate.tsx`, `package.json`, logging |
| **B08 (Local Persistence)** | **Yes** | **No** | **Blocked** | `P6-OQ-010`, `P6-OQ-012..016` (**Hard Gate**) | Preserve Migrations 1–13; do not add Academy SQLite tables; no silent wipe |
| **B09–B10 (Pillar A)** | **Yes** | **No** | **Blocked** | `B06`, `B08`, `P6-OQ-010`, `P6-OQ-013`, `P6-OQ-016` | Reuse `DeclarationFormScreen.tsx` & `AesDeclaration`; remove `sexual_assault` if approved |
| **B11–B12 (Pillar B)** | **Yes** | **No** | **Blocked** | `B06`, `P6-OQ-012`, `REQ-P0-02` (MD sign-off), `ISS-012`, `ISS-021` | Reuse `NurseIncidentCaptureScreen.tsx`, `ClinicianCarePlanScreens.tsx`; keep `UrgentFirstAidScreen` excluded |
| **B13 (Academy Loader Infra)** | **Yes** | **Yes** | **Ready** | `P6-OQ-026` (locale gate) | Reuse `loader.ts`, `validation.ts`, `usePublishedAcademy.ts` |
| **B14 (19-Slot Content Readiness)** | **Yes** | **No** | **Blocked** | `P6-OQ-020` (named reviewers), `P6-OQ-022` (6→4 M1), `P6-OQ-023` (M2 L3), `P6-OQ-024` (Pillar V) | Reuse `modules.ts` structure; do not fabricate placeholders or Pillar V |
| **B15 (Activity Renderers & P28)** | **Yes** | **Conditional** | **Conditionally Ready** | `image_hotspot` disposition | Reuse 7 renderers; keep `constructed_recall` ungraded & `image_hotspot` orphaned |
| **B16 (Session Learning Engine)** | **Yes** | **Conditional** | **Conditionally Ready** | `P6-OQ-019` (session reset), `UI-12` (`academyMissions`) | Reuse `learner-progress.ts`, `learning-orchestrator.ts` (RAM-only) |
| **B17 (Animated Media)** | **No** | **No** | **Blocked** | `P6-OQ-025` (codec, size, subtitles, narration) + B14 scripts | `*AnimationAssets.tsx` SVGs are storyboards only; MP4 pipeline needed |
| **B18 (Cross-Pillar Isolation)** | **Yes** | **Conditional** | **Blocked on B03–B16** | `P6-OQ-011` | Verify A/B/C isolation & zero cross-pillar state leaks |
| **B19 (Reliability & Diagnostics)** | **Yes** | **Conditional** | **Blocked on B07–B08** | Diagnostic retention (`P5.7.3`) | Reuse `App.tsx` DB retry; redact logs |
| **B20 (Automated Testing Gate)** | **Yes** | **Yes** | **Blocked on B09–B19** | None | Reuse 112 Jest suites + `typecheck` + `lint` |
| **B21 (Pre-Android Gate)** | **Yes** | **No** | **Blocked on B20** | All open release blockers signed/deferred | Final diff & traceability dossier |
| **B22 (Final Android Acceptance)** | **No** | **No** | **Hard Blocked on B21** | `P6-OQ-027` (device matrix), `P6-OQ-028` (APK authorization) | `android/` build, emulator/device, packet capture |

---

## 2. Recommended Next Batch & Parallelization

- **Recommended Immediate Next Batches (No Domain-Decision Blockers):**
  - **Parallel Track 1:** **B04** (Shared Design System consolidation) + **B13** (Academy Loader/Schema hardening, keeping `published`-only fail-closed).
  - **Conditional Track 2 (once `P6-OQ-008`/`009` confirmed):** **B03** (Shell/Route cleanup) + **B05** (Localization fallback & key audit, holding clinical Arabic edits until MD/bilingual sign-off) + **B07** (Security/network hygiene).
- **Mandatory Preservation Rules for All Coding Agents:**
  1. Preserve the dirty worktree (`154` modified, `1` deleted, `882` untracked) — never run `git reset`, `clean`, `stash`, or bulk formatting.
  2. Never touch `AesGuardianDatabase.ts` Migrations 1–13 or add Academy SQLite tables.
  3. Never execute APK builds or emulator tests before **B22**.

---

# Deliverable J — B02 Executive Summary

# SANAD B02 — Executive Summary (Deliverable J)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Mode:** Strictly Read-Only — No Implementation, No Tests, No Builds, No Git Mutations  
**Date:** 2026-12-14

---

## 1. What Was Inspected & Verified

B02 verified the live repository `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` against `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` (v6.0, 13 Dec 2026), `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.docx` (v2, 13 Dec 2026), recovered Master Synthesis/Programme II–IV/Legal `05C–05G` records, and the B00/B01 reports.

- **Verified Baseline:** Branch `migration/aes-guardian`, HEAD `6613859de9978f0de6ad048cfd758fcd26a70a35`, `0` staged files, `154` modified tracked files, `1` deleted tracked file, `882` untracked files (`-uall`), `0` submodules, `0` nested `.git` directories.
- **Read-Only Inspection Commands Executed:**
  1. `git status --short`, `git status --short -uall`, `git rev-parse --abbrev-ref HEAD`, `git rev-parse HEAD`, `git diff --cached --name-status` (baseline & worktree verification).
  2. Python read-only AST/regex/file-walk probes (`b02_baseline_and_probe.py`, `b02_deep_probe.py`, `b02_probe3.py`) inspecting `App.tsx`, `routes.ts`, `AppNavigator.tsx`, `AesGuardianTabNavigator.tsx`, `AesGuardianDatabase.ts`, `types.ts`, `DeclarationFormScreen.tsx`, `NurseJourneyScreens.tsx`, `clinicalProtocolConfig.ts`, `modules.ts`, `validation.ts`, `loader.ts`, `learner-progress.ts`, `missions.ts`, `src/localization/index.ts`, `src/theme/tokens/spacing.ts`, `AppText.tsx`, `AppButton.tsx`, `src/privacy/BiometricLockGate.tsx`, `AndroidManifest.xml`, `android/app/build.gradle`, `package.json`, and `test-repo.js`.

---

## 2. Most Important Findings & Discrepancies

1. **Architecture & Persistence:** The app is genuinely offline-first (`0` `fetch`/Supabase/React Query calls in `src/`), and Academy progress is strictly session-only in Zustand RAM (`learner-progress.ts`). However, `AesGuardianDatabase.ts` (6,015 lines) is a monolithic persistence layer, `op-sqlite` is **unencrypted** (`B02-D01`), `AndroidManifest.xml` still declares `INTERNET` and `usesCleartextTraffic="true"` (`B02-D05`), and `BiometricLockGate.tsx` has a `biometric-lock-disable` bypass (`B02-D06`).
2. **Navigation & Legacy Scope:** `RootStackParamList` declares 45 routes, while `AppNavigator.tsx` mounts 35 (10 Admin/CAPA/Surveillance routes are unmounted). However, `urgentFirstAid` (`UrgentFirstAidScreen`), `academyMissions`, and `helpGlossary` remain mounted (`B02-D03`, `B02-D09`).
3. **Pillar A & B Boundaries:** `sexual_assault` remains selectable in `DeclarationFormScreen.tsx:1419-1429` (`B02-D07`). Pillar B's `J0, J15, M1_5, M3` milestones originate from the Tunisian *Guide National AES 2025* (`clinicalProtocolConfig.ts` is `pending_physician_approval`), and `care_plans` persistence remains open (`P6-OQ-012`).
4. **Academy Publication & Media:** `filterActiveAcademyContent` (`validation.ts:1842`) exposes `0` core modules (all 5 `draft`) and `1` published supplementary lesson (`lesson-active-retrieval`), reachable via `AcademyLandingScreen` / `usePublishedAcademy` rather than `AcademyModuleScreen`. Three `image_hotspot` activities are orphaned (`B02-D10`), and `0` production `.mp4` videos exist (`B02-D11`).
5. **Localization & Test Inventory:** Three live Arabic clinical defects exist in `src/localization/index.ts` at **updated line numbers** (`L4498`, `L4647`, `L5136/5168/5262`), `t()` silently falls back to French (`L5844`), `112` test files exist (unexecuted in B02), and `test-repo.js` is an obsolete RespiraCare artifact.

---

## 3. Readiness & Recommended Next Step

- **Ready Now (Architecturally & Decision-Ready):** **B04** (Shared Design System) and **B13** (Academy Loader/Schema Infrastructure).
- **Conditionally Ready (Pending Minor Owner Dispositions):** **B03** (Shell/Route cleanup), **B05** (Localization/RTL), **B07** (Security/Network hygiene).
- **Blocked on Owner Decisions:** **B06**, **B08**, **B09–B12**, **B14**, **B17**, and **B22** (hard-gated on B21).

**B02 is complete. STOP here and await project-owner review before starting B03/B04/B13.**

---
