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
