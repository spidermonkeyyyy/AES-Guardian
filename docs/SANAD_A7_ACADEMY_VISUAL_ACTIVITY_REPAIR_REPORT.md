# SANAD — A7 Implementation Report
## Academy Visual Activity Repair & Structural Integrity

**Date:** 2026-12-11  
**Batch:** A7 — Academy Visual Activity Repair & Structural Integrity  
**Status:** Completed at source and Jest test level (Android build, APK installation, emulator testing, and native runtime confirmation remain explicitly deferred to the end of the SANAD programme)  
**Repository:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` @ `6613859de9978f0de6ad048cfd758fcd26a70a35`

---

## 1. Executive Summary & Disposition

Batch A7 audited and repaired the Academy's visual-activity infrastructure (`image_hotspot`), normalized SVG geometry and pan/zoom coordinate mapping, runtime target-selection/deselection/reset reliability, Arabic RTL choice alignment, local asset-registry resolution, and structural orphan accountability, while strictly preserving every clinical boundary, draft/under-review lifecycle state, and the published-only learner loader.

**Final Disposition:** **ACCEPTED AT SOURCE LEVEL FOR NON-CLINICAL VISUAL INFRASTRUCTURE.**  
All `8` targeted A7 files pass focused `ImageHotspotActivity` regression tests (`12/12`), all `16` Academy suites (`273/273`), all `6` navigation security/routing suites (`89/89`), the full repository Jest suite (`107` suites / `1975` tests), TypeScript typecheck (`tsc --noEmit`), targeted ESLint (`0` errors / `0` warnings), full-repo ESLint (`0` errors), and `git diff --check`.  
All three P25 `image_hotspot` activities remain **intentionally unpublished and orphaned** (`retained_orphaned_pending_clinical_and_curriculum_decision`) under machine-checked audit tracking in `src/features/academy/readiness.ts` until clinical authority and curriculum ownership decisions are issued outside A7.

---

## 2. Documents & Authoritative Registers Consulted

The following workspace documents were consulted directly in this task:

- Prior Academy forensic and batch reports:
  - `docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md`
  - `docs/SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_A4_ACADEMY_SOURCE_REGISTRY_METADATA_SCHEMA_RECONCILIATION_REPORT.md`
  - `docs/SANAD_A5_ACADEMY_GLOSSARY_BILINGUAL_TERMINOLOGY_STANDARDIZATION_REPORT.md`
  - `docs/SANAD_A6_NONCLINICAL_ACADEMY_READINESS_AND_EDITORIAL_PREPARATION_REPORT.md`
- Master synthesis, decision, and visual implementation reports:
  - `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
  - `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
  - `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
  - `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
  - `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
  - `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
  - `docs/SANAD_P25_IMAGE_BASED_INTERACTIVE_QUIZ_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md`
  - `docs/SANAD_P16_B_HAND_HYGIENE_EDUCATIONAL_ANIMATION_REPORT.md`
  - `docs/SANAD_P16_C_PPE_DONNING_DOFFING_EDUCATIONAL_ANIMATION_REPORT.md`
  - `docs/SANAD_P16_D_IMMEDIATE_EXPOSURE_RESPONSE_ANIMATION_REPORT.md`
  - `docs/SANAD_P16_E_END_TO_END_ACADEMY_VISUAL_QA_REPORT.md`
  - `docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md`
  - `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`

**Missing Document Acknowledgment:**  
**Research Programme I remains absent** from the workspace repository and was neither inferred nor reconstructed.

---

## 3. Initial Repository State & Preservation Baseline

Measured directly prior to A7 edits via `git branch --show-current`, `git rev-parse HEAD`, and `git status --porcelain=v1 -uall`:

- **Path:** `c:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
- **Pre-A7 Porcelain Totals:** `1022` entries (`0` staged, `154` modified unstaged, `1` deleted unstaged `src/assets/images/welcome/sanad-welcome-illustration.png`, `867` untracked, including all `10` previously affected tracked files under `android/.gradle/`).
- **Preservation Guarantee Observed:** No files were staged, committed, reset, restored, deleted, or moved; `package.json`, `package-lock.json`, database migrations, Help Glossary (`HelpGlossaryScreen`), `src/features/academy/modules.ts`, `src/localization/index.ts`, all `10` tracked `android/.gradle/` files, and the pre-existing deletion `D src/assets/images/welcome/sanad-welcome-illustration.png` were left untouched.

---

## 4. Visual Activity Architecture Findings

Audit of `src/features/academy/activities.ts`, `src/features/academy/visual-assets.ts`, `src/features/academy/activities/image-hotspot-utils.ts`, `src/features/academy/activities/ImageHotspotActivityRenderer.tsx`, `src/features/academy/activities/activity-utils.ts`, `src/features/academy/activities/AcademyActivityRenderer.tsx`, `src/features/academy/activities/ActivityShell.tsx`, `src/features/academy/activities/ActivityChoice.tsx`, and `src/features/academy/validation.ts` established:

1. **Dual Visual Systems Are Properly Segregated:**
   - **P16 (`AcademyEducationalAnimationRenderer.tsx` / `educational-animation-assets.tsx`):** Multi-scene SVG sequences (`lesson-hand-hygiene-rubbing-movements`, `lesson-ppe-donning-doffing-cdc-example-1`, `lesson-immediate-exposure-response`), each attached as an `educational_animation` section in `modules.ts`. Left completely untouched per A7 §5.13.
   - **P23 (`AcademyGlossaryVisual.tsx` / `visual-assets.ts`):** Glossary illustrations keyed by `bundled://ppe-components`, `bundled://sharps-container`, `bundled://exposure-routes`, `bundled://hand-hygiene`.
   - **P25 (`ImageHotspotActivityRenderer.tsx` / `image-hotspot-utils.ts` / `visual-assets.ts`):** Interactive single-stage SVG hotspot identification over a `320 x 260` `viewBox` (`preserveAspectRatio="xMidYMid meet"`) with an accessible choice list (`ActivityChoice`) below the canvas.
2. **All Three Live `image_hotspot` Activities Are Clinical Drafts:** Zero `image_hotspot` activities are `approved` or `published`; `modules.ts` keeps all three at `status: 'under_clinical_review'`, excluded from `filterActiveAcademyContent` and learner-facing practice/revision flows.
3. **Neutral Synthetic Gap Fixed:** Previously `'bundled://image-hotspot'` was handled ambiguously alongside P25 clinical variants by substring `.includes(...)` fallbacks in `ImageHotspotActivityRenderer.tsx` instead of resolving an explicit non-clinical variant.

---

## 5. Inventory & Disposition of the Three Orphaned `image_hotspot` Activities

Verified directly in `src/features/academy/modules.ts` (lines 2754–2960) and cross-referenced against lessons, objectives, and review packages:

| Activity ID | Status / Category / Version | Source Reference | Asset Reference | Geometry Targets | Attachment Status | A7 Disposition & Blocking Missing Decisions |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `activity-p25-hand-rub-palm` | `under_clinical_review` / `clinical` / `0.1.0` | `source-who-handrub-poster-2009` | `bundled://academy/education/activities/image-hotspot/hand-rub-palm@v1` | `3` circles | Unreferenced by any `lesson.activityIds`, `objective.assessmentActivityIds`, or `activity.objectiveIds` | **`retained_orphaned_pending_clinical_and_curriculum_decision`**: Candidate `lesson-hand-hygiene-rubbing-movements` (`P16-B`, animation-only review package) teaches 6 movements (2–7) with `activityIds: []`. Attaching a single palm-rubbing quiz requires curriculum/review-package decision and clinical/nursing/bilingual sign-off (§4.B, §5.13). |
| `activity-p25-ppe-cuff` | `under_clinical_review` / `clinical` / `0.1.0` | `source-cdc-ppe-sequence` | `bundled://academy/education/activities/image-hotspot/ppe-cuff@v1` | `2` polygons | Unreferenced | **`retained_orphaned_pending_clinical_and_curriculum_decision`**: Candidate `lesson-ppe-donning-doffing-cdc-example-1` (`P16-C`, animation-only review package) covers 10 donning/doffing scenes with `activityIds: []`. Requires explicit curriculum alignment plus clinical, bilingual, and visual-clarity approval. |
| `activity-p25-exposure-wash` | `under_clinical_review` / `clinical` / `0.1.0` | `source-guide-national-aes-2025` | `bundled://academy/education/activities/image-hotspot/exposure-wash@v1` | `1` polygon + `1` circle | Unreferenced | **`retained_orphaned_pending_clinical_and_curriculum_decision`**: Ambiguous curriculum ownership across core `draft` `module-react-immediately-lesson-02` (`v1.0.0`) and `P16-D` supplementary `lesson-immediate-exposure-response` (`v0.1.0`); `P25` left `objectiveIds` empty and deferred unresolved clinical blockers `C-1` (antiseptics) and `CR-Q02` (first-aid timing/scope). |

Because repository evidence does **not** establish unambiguous curriculum attachment for any of the three activities without inventing unreviewed `lesson.activityIds` or `objectiveIds` links or altering P16 packages, **none were auto-attached in `modules.ts`**. Instead, `VISUAL_ACTIVITY_ORPHAN_REGISTER`, `getAcademyVisualActivityAudit(pack)`, and integrity validation inside `validateAcademyReadinessRegisters(pack)` (`src/features/academy/readiness.ts`) formally track all three orphans so neither hidden orphans nor missing asset bindings can go undetected.

---

## 6. Exact Defects Identified & Fixed

1. **Cumulative Drag-Pan Exponential Growth & Stale `PanResponder` Closures (`ImageHotspotActivityRenderer.tsx`):**
   - **Before:** `panResponder` initialized once via `useRef(PanResponder.create(...))` captured stale `targets`, `submitted`, `size`, and callbacks across resizes, retries, and prop changes; `onPanResponderMove` added `gesture.dx / gesture.dy` onto `panRef.current` every move tick (compounding displacement quadratically); zooming > 1 disabled tap selection completely; invalid fallback mapped touches with missing `locationX/Y` to `(0, 0)`.
   - **After:** Synced `latestRef` on every render; captured `panStartRef.current = panRef.current` in `onPanResponderGrant` and computed `panStartRef.current + gesture.dx/dy` clamped via `clampHotspotPan`; computed zoomed + panned touch coordinates back to normalized space via `translateTouchPointToNormalized`; dropped missing-coordinate release taps instead of guessing `(0, 0)`; added `pointerEvents="none"` on overlay `zoomSurface`/`Svg`.
2. **Viewport Aspect-Ratio Drift Between Outer Frame and `xMidYMid meet` SVG (`image-hotspot-utils.ts`, `ImageHotspotActivityRenderer.tsx`):**
   - **Before:** Touch coordinates were normalized against the full container box (`width x height`), causing hotspot drift whenever container aspect ratio differed from the `320 x 260` SVG `viewBox` (e.g., wide tablet/landscape layouts or constrained `maxHeight`).
   - **After:** Added `getFittedArtworkRect` using exact `Math.min(width / 320, height / 260)` scaling and centered offsets (`x`, `y`, `width`, `height`), and used `aspectRatio: 320 / 260` + `maxHeight: 320` on the frame.
3. **Non-Deterministic Overlap & Polygon Hit-Testing Edge Cases (`image-hotspot-utils.ts`):**
   - **Before:** `find(...)` returned the first array item on overlapping targets; `pointInPolygon` did not reject non-finite points or `<3` vertices cleanly or guard zero `denominator`.
   - **After:** Added `selectHotspotTarget` ranking candidates deterministically by: (1) direct interior hit, (2) closest centroid distance in rendered `px`, (3) smallest normalized area, (4) source array index, while preserving `MIN_PRACTICAL_TOUCH_RADIUS = 24` (`>= 48dp` target window) and `<= 24px` polygon segment proximity tolerance; guarded `pointInPolygon` against invalid points, `<3` vertices, and `denominator === 0`.
4. **Inconsistent Deselection & Cross-Activity State Leakage (`ImageHotspotActivityRenderer.tsx`):**
   - **Before:** Tapping an already selected target kept it selected until Reset; switching `activity.id` could retain `selectedId`; switching `activityId` / `artworkVariant` could preserve stale zoom/pan offsets.
   - **After:** Toggling an already selected target now deselects back to `null` cleanly (`setSelectedId((current) => (current === target.id ? null : target.id))`); `useEffect` resets `selectedId` on `[activity.id]` and resets zoom/pan refs & state on `[activityId, artworkVariant]`.
5. **Silent Exposure-Wash Artwork Fallback & Unregistered/Empty States (`visual-assets.ts`, `ImageHotspotActivityRenderer.tsx`, `activity-utils.ts`, `validation.ts`):**
   - **Before:** Unrecognized hotspot assets fell back to `'exposure-wash'` artwork (`default:` in SVG switch) and `'bundled://image-hotspot'` used heuristic matching; `activity-utils.ts` maintained a duplicate validator permitting `radius === 0` and degenerate/collinear polygons (`maxX === minX` or `maxY === minY`); `validation.ts` did not enforce unique `correctTargetIds`, `target.correct` vs `correctTargetIds` parity, non-degenerate polygon bounding area, or registered local visual assets for `approved`/`published` `image_hotspot` / `glossaryTerm.visual`.
   - **After:** Added explicit `hotspotVariant` metadata in `visual-assets.ts` (`'neutral-diagram'` for `'bundled://image-hotspot'`); `ImageHotspotActivityRenderer.tsx` renders an accessible missing-asset box (`testID="academy-image-hotspot-missing-asset"`, localized `academy.glossary.visualUnavailable`) for unregistered assets and `testID="academy-image-hotspot-empty-targets"` (localized `academy.activity.unavailable`) when valid targets are empty, keeping Submit disabled; `activity-utils.ts` reuses `isValidHotspotGeometry` and requires `resolveLocalAcademyVisualAsset(activity.assetReference)?.kind === 'image-hotspot'`; `validation.ts` enforces unique `correctTargetIds`, `target.correct` parity, non-degenerate polygon geometry, and registered visual assets on `approved`/`published` records.
6. **Arabic RTL Row Direction, Frame Theme Styling & Text Alignment (`ActivityChoice.tsx`, `ImageHotspotActivityRenderer.tsx`):**
   - **Before:** `ActivityChoice.tsx` hardcoded `flexDirection: 'row'` (breaking RTL placement of the leading choice label vs trailing `✓`); `ImageHotspotActivityRenderer.tsx` lacked frame border color/background tokens and `getAcademyTextLayout(direction)` on fallback/feedback/description texts; SVG unselected outlines were faint `#64748B`.
   - **After:** `ActivityChoice.tsx` uses `flexDirection: getLayoutRowDirection(direction)`; `ImageHotspotActivityRenderer.tsx` applies `palette.borderSubdued`, `palette.surfaceSubdued`, `palette.textSecondary`, and `getAcademyTextLayout(direction)` for light/dark theme contrast and bilingual FR/EN/AR RTL text wrapping.

---

## 7. Implemented Changes (Exact File Paths & Summaries)

| File | Repo Status | Lines | A7 Change Summary |
| :--- | :--- | :--- | :--- |
| `src/features/academy/visual-assets.ts` | `??` (pre-existing) | `63` | Added `ImageHotspotArtworkVariant`, `hotspotVariant` field, and explicit entries for `'bundled://image-hotspot'` (`'neutral-diagram'`) and all three P25 hotspot URIs. |
| `src/features/academy/activities/image-hotspot-utils.ts` | `??` (pre-existing) | `348` | Added `HOTSPOT_VIEWBOX_WIDTH` (`320`), `HOTSPOT_VIEWBOX_HEIGHT` (`260`), `MIN_PRACTICAL_TOUCH_RADIUS` (`24`), `isValidHotspotGeometry`, `getFittedArtworkRect`, `clampHotspotPan`, `translateTouchPointToNormalized`, guarded `pointInPolygon`, aspect-aware `hitTestGeometry`, and deterministic `selectHotspotTarget`. |
| `src/features/academy/activities/ActivityChoice.tsx` | `M` (`+10/-5` vs `HEAD`) | `69` | Switched `flexDirection` from hardcoded `'row'` to `getLayoutRowDirection(direction)` for RTL support. |
| `src/features/academy/activities/ImageHotspotActivityRenderer.tsx` | `??` (pre-existing) | `558` | Rewrote `PanResponder` state syncing & clamped pan, integrated fitted-rect zoomed/panned touch translation, added `[activity.id]` / `[activityId, artworkVariant]` resets, deselection toggle, explicit missing-asset and empty-targets fallbacks, neutral diagram SVG variant, theme border/background tokens, and `getAcademyTextLayout(direction)`. |
| `src/features/academy/activities/activity-utils.ts` | `M` | `383` | Replaced duplicate `isValidHotspotGeometry` with shared import from `./image-hotspot-utils` and required `resolveLocalAcademyVisualAsset(activity.assetReference)?.kind === 'image-hotspot'` in `isValidImageHotspot`. |
| `src/features/academy/validation.ts` | `M` | `2213` | Enforced local asset registration for `approved`/`published` `image_hotspot` & `glossaryTerm.visual`, unique `correctTargetIds`, `target.correct` vs `correctTargetIds` parity, and non-degenerate polygon geometry via `isValidHotspotGeometry`. |
| `src/features/academy/readiness.ts` | `??` (pre-existing) | `2001` | Added `VisualActivityOrphanRecord`, `AcademyVisualActivityAudit`, `VISUAL_ACTIVITY_ORPHAN_REGISTER`, `getAcademyVisualActivityAudit`, and orphan register checks inside `validateAcademyReadinessRegisters`. |
| `src/features/academy/activities/__tests__/ImageHotspotActivity.test.tsx` | `??` (pre-existing) | `686` | Retained P25 compatibility checks and added neutral non-clinical fixtures covering geometry validation, viewport resizing, zoomed/panned hit testing, overlap priority, deselection/reset, cross-activity isolation, missing-asset & empty-target fallbacks, Arabic RTL, dark/light themes, and reduced motion. |

---

## 8. Changes Deliberately Not Made & Why

- **No Modification to `src/features/academy/modules.ts`:** None of the three P25 `image_hotspot` activities were linked into `lesson.activityIds` or `objective.assessmentActivityIds` because `P16-B` and `P16-C` hold animation-only review packages covering multi-step sequences (`6` and `10` scenes), and `P25` (`activity-p25-exposure-wash`) overlaps core vs supplementary lessons with `objectiveIds` empty and open clinical blockers (`C-1`, `CR-Q02`).
- **No Modification to P25 Wording, Answer Keys, Feedback, or Lifecycle Status:** Preserved `status: 'under_clinical_review'` and all clinical copy/targets verbatim (§5.1, §5.2, §5.8, §5.9).
- **No Modification to P16 Animations or `lesson-active-retrieval` `v1.0.0`:** P16 animation assets and published supplementary `v1.0.0` lesson remained untouched (§5.11, §5.13).
- **No Modification to `src/localization/index.ts` or `HelpGlossaryScreen`:** Reused existing localized keys (`academy.glossary.visualUnavailable`, `academy.activity.unavailable`); Help Glossary untouched (§5.12).
- **No Modification to Clinical Blockers (`C-1`, `CR-Q02`, M2 Arabic defect, 7 missing core lessons, 17 missing glossary concepts):** Outside A7 technical scope (§5.3–5.7).

---

## 9. Clinical & Publication Boundaries Preserved

Verified directly via `ImageHotspotActivity.test.tsx`, `academy-content.test.ts`, and `readiness-audit.test.ts`:

- Published-only learner filter (`filterActiveAcademyContent(BUNDLED_ACADEMY_CONTENT)`) continues to expose zero `image_hotspot` activities (`publishedVisualActivityIds: []`) and zero unpublished clinical drafts.
- `AcademyActivityRenderer` blocks any `image_hotspot` activity whose `assetReference` is unregistered in `LOCAL_VISUAL_ASSETS` or fails `isValidImageHotspot`, rendering the localized unavailable notice rather than artwork.
- Visual readiness, clean Jest execution, and passing validation do **not** imply clinical review sign-off; all three P25 visual activities require external clinical, nursing-educational, and bilingual FR/AR approval before promotion beyond `under_clinical_review`.

---

## 10. Tests Added or Modified

Updated `src/features/academy/activities/__tests__/ImageHotspotActivity.test.tsx` (`686` lines, `12` tests total using neutral non-clinical synthetic fixtures on `bundled://image-hotspot` plus non-destructive P25 draft checks):

- P25 live pack validation (circles, polygons, local assets, unpublished/excluded status).
- `getAcademyVisualActivityAudit` & `VISUAL_ACTIVITY_ORPHAN_REGISTER` explicit 3-orphan reconciliation.
- Rejection of degenerate polygons (collinear/collapsed), `radius === 0`, unregistered published assets, and mismatched `target.correct` / `correctTargetIds`.
- Normalized hit testing and `getFittedArtworkRect` across portrait (`240 x 300`), canonical (`320 x 260`), wide landscape (`640 x 260`), and zero-width (`0 x 260`) containers plus `>= 48dp` (`24px` radius) tolerance.
- Concave L-shape polygon `pointInPolygon`, zoom (`2x`) + pan inverse coordinate translation, and `clampHotspotPan` bounds without compounding.
- Deterministic `selectHotspotTarget` tie-breaking across nested/overlapping circles and polygons.
- Resized container (`640 x 260`) `PanResponder` grant/release tap selection, deselection toggle back to disabled Submit, submission feedback, clean Retry reset, and post-Retry re-tap.
- Cross-activity state isolation (`rerender` from `hotspot-activity-1` to `hotspot-activity-2`).
- Missing-asset fallback (`academy-image-hotspot-missing-asset` + `AcademyActivityRenderer` block) and empty/invalid targets guard (`academy-image-hotspot-empty-targets`).
- Arabic (`ar`) RTL `ActivityChoice` `flexDirection: 'row-reverse'`, long multiline French/Arabic labels, Dark & Light theme `borderSubdued`/`surfaceSubdued` styling, and `mockReducedMotion = true` submission.
- P25 draft accessible radio fallback and exclusion from `buildPublishedAcademyPracticeDeck`.

---

## 11. Focused & Full Validation Results

All checks below were executed after all A7 source and test edits were finalized:

| Scope | Command | Result | Exact Outcome & Notes |
| :--- | :--- | :--- | :--- |
| Focused visual activity tests | `npx jest src/features/academy/activities/__tests__/ImageHotspotActivity.test.tsx --runInBand` | **PASS** | Exit `0` — `1` suite, `12/12` tests passed (pre-existing `ThemeProvider` async hydration `act(...)` console warnings only; `0` failures, `0` skipped). |
| Full Academy suites | `npx jest src/features/academy --runInBand` | **PASS** | Exit `0` — `16` suites passed, `273/273` tests passed (covers P16 animations, A1/A2 screens, A4 sources, A5 glossary, A6 readiness, P28 practice, learning engine, missions, search). |
| Navigation & security suites | `npx jest src/navigation --runInBand` | **PASS** | Exit `0` — `6` suites passed, `89/89` tests passed (`AppNavigator.academy-security.test.tsx`, `DirectionalStackBackButton.test.tsx`, `academy-navigation-foundation.test.ts`, etc.). |
| Full repository Jest suite | `npx jest --runInBand` | **PASS** | Exit `0` — `107` suites passed, `1975/1975` tests passed (`0` failures, `0` skipped). |

These source-level and mocked Jest runs validate TypeScript geometry math, validation rules, and component trees in Node/Jest; they do **not** constitute Android APK or native device runtime confirmation.

---

## 12. TypeScript, Lint & Diff Checks

| Check | Command | Exit Code | Exact Outcome |
| :--- | :--- | :--- | :--- |
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | `0` | Passed cleanly with zero type errors. |
| Targeted ESLint | `npx eslint src/features/academy/visual-assets.ts src/features/academy/activities/image-hotspot-utils.ts src/features/academy/activities/ActivityChoice.tsx src/features/academy/activities/ImageHotspotActivityRenderer.tsx src/features/academy/activities/activity-utils.ts src/features/academy/validation.ts src/features/academy/readiness.ts src/features/academy/activities/__tests__/ImageHotspotActivity.test.tsx` | `0` | `0` errors, `0` warnings across all `8` A7 files. |
| Full repo ESLint | `npm run lint` (`eslint .`) | `0` | `0` errors; `379` pre-existing warnings confined to unrelated pre-A7 files. |
| Whitespace / conflict check | `git diff --check` | `0` | Zero whitespace/conflict marker errors (`9` pre-existing LF/CRLF notices in unrelated pre-A7 files). |

---

## 13. Final Repository-State Reconciliation

Verified immediately prior to writing this report (`TOTAL=1022 STAGED=0 M_UNSTAGED=154 D_UNSTAGED=1 UNTRACKED=867 GRADLE_CACHE=10`), and re-verified after creating this single report file:

- Creating `docs/SANAD_A7_ACADEMY_VISUAL_ACTIVITY_REPAIR_REPORT.md` adds `+1` untracked documentation file (`TOTAL=1023`, `UNTRACKED=868`), with `STAGED=0`, `M_UNSTAGED=154`, `D_UNSTAGED=1` (`src/assets/images/welcome/sanad-welcome-illustration.png`), and all `10` tracked `android/.gradle/` files preserved unchanged.
- All A7 source changes sit strictly inside the `8` files listed in Section 7.
- Zero changes to `package.json`, `package-lock.json`, database schemas/migrations, `modules.ts`, `types.ts`, `index.ts`, or `src/localization/index.ts`.

---

## 14. Remaining Technical Risks & Unresolved Decisions

1. **Unresolved Curriculum & Clinical Attachment for the 3 P25 Orphaned Activities:** Requires product/curriculum decision and clinical/bilingual sign-off to either attach each activity (plus align review packages for `P16-B`, `P16-C`, and `module-react-immediately-lesson-02` vs `P16-D`, and resolve `C-1`/`CR-Q02` for `activity-p25-exposure-wash`) or formally withdraw them.
2. **Deferred Native Android Touch / Pinch-Zoom / `react-native-svg` Verification:** Physical multi-touch pinch-zoom responsiveness inside parent `ScrollView`, hardware DPI density scaling, TalkBack exploration over SVG overlays vs `ActivityChoice` radio list, and release-mode Hermes bundle checks cannot be tested in Jest and remain queued for the end-of-programme Android verification pass.
3. **Pre-Existing Native Blocker:** The unrelated N6 `RNSVGPath` startup defect was intentionally excluded from A7 and remains outside this batch.

---

## 15. Explicit Confirmation Regarding Android Build & Runtime Checks

**Confirmed:** **NO** Gradle tasks, **NO** Android builds, **NO** APK generation or installation, **NO** `adb` commands, **NO** emulator launches, and **NO** physical-device tests were executed during Batch A7, per project sequencing instructions deferring native Android verification until the end of the programme.

---

## 16. Recommended Next Action

1. Record product/curriculum and clinical decisions outside A7 for the three P25 orphaned `image_hotspot` activities documented in `VISUAL_ACTIVITY_ORPHAN_REGISTER` (alongside existing A6 clinical/editorial blockers).
2. Proceed only upon explicit authorization to **A8 (Clinical Review & Publication Governance)** once human clinical, nursing-educational, and bilingual FR/AR approvals are obtained, while continuing to defer Android APK/device testing until the programme-end Android verification milestone.
