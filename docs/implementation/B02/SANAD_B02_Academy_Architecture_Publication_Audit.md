# SANAD B02 — Academy Architecture and Publication Audit (Deliverable D)

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B02 — Master Repository Discrepancy Audit & Architecture Mapping  
**Date:** 2026-12-14

---

## 1. Curriculum & Manifest Verification (`src/features/academy/modules.ts`)

- **5 Modules (`ACADEMY_MODULES`, `modules.ts:800-922`):** All 5 modules (`module-understand-aes`, `module-react-immediately`, `module-consult-promptly`, `module-understand-followup`, `module-prevent-aes`) are **`status: 'draft'`**.
- **19 Core Lesson Slots (`lessonIds`):**
  - **12 Substantive Core Records:** 6 `under_clinical_review` (`lesson-aes-definition`, `lesson-aes-routes-categories`, `lesson-aes-fluids-and-risk`, `lesson-immediate-response-boundary`, `lesson-professional-consultation-boundary`, `lesson-professional-follow-up-boundary`) + 6 `draft` (`lesson-aes-exposure-and-reporting`, `module-react-immediately-lesson-02`, `module-react-immediately-lesson-04`, `lesson-prevention-system-safety`, `lesson-prevention-standard-precautions`, `lesson-prevention-sharps-workspace`).
  - **7 Placeholders (`plannedLessonIds`):** `module-react-immediately-lesson-03` (intentionally deferred), `module-consult-promptly-lesson-02/03/04`, `module-understand-followup-lesson-02/03/04`.
- **8 Supplementary Lessons (`modules.ts:189-798, 930-1381`):**
  - `lesson-active-retrieval` (`published`, v1.0.0 — **only published lesson**)
  - `lesson-active-retrieval-v1-1`, `v1-2`, `v1-3` (`draft`, not in `supplementaryLessonIds`)
  - 4 `under_clinical_review` const lessons in `supplementaryLessonIds`: `lesson-p14-reporting-and-prevention-scenario`, `lesson-immediate-exposure-response`, `lesson-hand-hygiene-rubbing-movements`, `lesson-ppe-donning-doffing-cdc-example-1`.
- **Other Bundled Counts:** 27 `activities` (1 `published`, 10 `under_clinical_review`, 16 `draft`), `objectives` (1 `published`, 10 `under_clinical_review`, 9 `draft` per B00/modules.ts), 28 `glossaryTerms` (14 `under_clinical_review`, 14 `draft`, **0 `published`**), 12 `sourceReferences`, 16 `claimMappings` (15 `verified`, 1 `secondary_record`), 16 `reviewPackages` (0 signed core approvals).

---

## 2. Publication Pipeline & Published-Content Discrepancy (`loader.ts`, `validation.ts`)

- **Lifecycle Enforced:** `draft → under_clinical_review → approved → published`; `withdrawn` terminal.
- **`filterActiveAcademyContent` (`validation.ts:1842-1918`):**
  - Filters `modules`, `lessons`, `activities`, `objectives`, `glossaryTerms` strictly to `status === 'published'`.
  - **Result in Production:** `modules: []` (0 published modules), `lessons: [lesson-active-retrieval]`, `activities: [activity-active-retrieval]`, `glossaryTerms: []`, `supplementaryLessonIds: ['lesson-active-retrieval']`.
- **Parent-Draft vs. Published-Child Reachability:**
  - `lesson-active-retrieval` has `moduleId: 'module-understand-aes'` (`draft`). Navigating to `AcademyModuleScreen` (`lines 76-85`) yields `academy.module.notFound`.
  - However, because `lesson-active-retrieval` has `curriculumScope: 'supplementary'` and is listed in `supplementaryLessonIds` (`modules.ts:6199`), `AcademyLandingScreen.tsx:97-103`, `usePublishedAcademy.ts:49-54`, `AcademyLessonReaderScreen.tsx:137-140`, and `learning-orchestrator.ts:147-149` expose it in production as a standalone supplementary lesson.
- **Publication Blockers (`GOV-001`, `P6-OQ-020`):** Zero core lessons have signed named clinical, nursing-educational, bilingual FR/AR, editorial, and publication approvals.

---

## 3. Activity Engine, Orphan `image_hotspot`, & Learning Engine

- **7 Supported Renderers (`AcademyActivityRenderer.tsx`, `activities.ts`):** `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `constructed_recall` (ungraded), `scenario_branch`.
- **3 Orphan `image_hotspot` Records (`modules.ts:2754, 2829, 2889`):**
  - IDs: `activity-p25-hand-rub-palm`, `activity-p25-ppe-cuff`, `activity-p25-exposure-wash` (all `under_clinical_review`).
  - **Verified Orphan Status:** Referenced **nowhere** in any module or lesson in `modules.ts`. `ImageHotspotActivityRenderer.tsx` and `validation.ts:570-639` exist, and `AcademyActivityRenderer.tsx:108` dispatches `image_hotspot`, but `filterActiveAcademyContent` excludes them because they are `under_clinical_review`. Must remain unattached and unpublished (`B15`).
- **Session-Only Learning Engine (`learner-progress.ts:297-402`):**
  - `useAcademyProgressStore` is pure in-memory Zustand (`byContentVersion: {}`), zero `AsyncStorage` or SQLite persistence, zero AI grading, zero points/XP/streaks/badges/timers/locks/certificates.
- **Missions Route (`AcademyMissionsScreen.tsx`, `missions.ts:1-212`, `AppNavigator.tsx:266`):**
  - Mounted in `AppNavigator.tsx`. `missions.ts` builds suggestions from published modules/lessons/activities using `completed` / `explored_ungraded` statuses (no XP/badges/streaks), but the "Missions" naming/route requires explicit owner disposition (`UI-12`, `ISS-020`).

---

## 4. Academy Media & Curriculum Gaps

- **Media (`*AnimationAssets.tsx`):** 3 animation records exist as TypeScript/SVG storyboard/motion assets (`HandHygieneAnimationAssets.tsx`, `ImmediateExposureResponseAnimationAssets.tsx`, `PpeDonningDoffingAnimationAssets.tsx`). **Zero `.mp4` / `.webm` video files or subtitle tracks (`.vtt`/`.srt`) exist** in the repository (`P6-OQ-025` open).
- **Curriculum Gaps Preserved:**
  - Pillar I 6 archival lessons vs 4 M1 slots (`ISS-005`, `P6-OQ-022`).
  - M2 L3 (`module-react-immediately-lesson-03`) intentionally deferred placeholder (`P6-OQ-023`).
  - Pillar III L1–L2 & Pillar IV L1–L2 original manuscripts missing in archive.
  - Pillar V (`Prévenir les AES`) lacks research compendium (`ISS-007`, `P6-OQ-024`) — not invented.
  - **Programme I absent** — not reconstructed.
