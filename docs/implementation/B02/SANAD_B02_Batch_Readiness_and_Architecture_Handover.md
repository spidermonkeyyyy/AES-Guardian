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
