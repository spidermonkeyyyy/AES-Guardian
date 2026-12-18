# SANAD P16-A — Educational Animation Foundation Report

## Outcome

P16-A adds a reusable, offline-first animation definition and renderer to Academy lessons. It establishes publication and clinical-review gates and a local asset-registration contract. It does **not** add learner-facing clinical animation content for hand hygiene, PPE, or exposure response.

## Research and product authority consulted

The research programme and implementation reports were reviewed before inspecting or changing implementation. Relevant materials included:

- Master synthesis and governance: `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`, `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`, `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`, `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`, `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`, `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`, and `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`.
- The Academy compendium and Programme IV research: `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md` and `docs/research/SANAD_Programme_IV_Master_Research_Report.md`.
- Academy batch reports A1–A40: `docs/SANAD_ACADEMY_BATCH_A1_PRODUCT_REALITY_AND_BLUEPRINT.md` through `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`.
- Relevant Programme II/III research: `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md`, `SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md`, `SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md`, `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`, `SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`, `SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`, and `SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md`.
- Feature implementation reports: `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`, `SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`, `SANAD_P07_GLOSSARY_FOUNDATION_IMPLEMENTATION_REPORT.md`, `SANAD_P08_LOTTIE_UI_FEEDBACK_IMPLEMENTATION_REPORT.md`, `SANAD_P18_ACADEMY_PROGRESS_TRACKER_IMPLEMENTATION_REPORT.md`, `SANAD_P19_ACADEMY_SEARCH_IMPLEMENTATION_REPORT.md`, `SANAD_P21_APPLICATION_WIDE_LANGUAGE_IMPLEMENTATION_REPORT.md`, `SANAD_P22_FAVORITES_IMPLEMENTATION_REPORT.md`, `SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md`, and `SANAD_P28_PRESSURE_FREE_PRACTICE_MODE_IMPLEMENTATION_REPORT.md`.
- Prior motion/feedback reports: `docs/SANAD_MOTION_TACTILE_BATCH_E3_ROOT_CAUSE_REPORT.md` and `docs/SANAD_MOTION_TACTILE_BATCH_E4_TARGETED_CORRECTIONS_REPORT.md`.

No P16-specific approved decision/specification or prior educational-animation implementation report was found. Programme I remains absent and was not reconstructed. The roadmap is marked candidate for approval, so it was not treated as a new P16 product authorization. The requested P16-A scope and the existing governance decisions were reconciled with live repository behavior; any later clinical content still requires the applicable approval.

## Baseline and preservation

- Baseline branch: `migration/aes-guardian`.
- Baseline HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`; final branch and HEAD are unchanged.
- Baseline checks: 100 Jest suites / 1,825 tests passed; TypeScript passed; ESLint reported 0 errors and 375 warnings; `git diff --check` passed.
- Repository work was already present, including modified Android/Gradle paths and numerous tracked and untracked files. These were preserved. No Android/Gradle path was edited for P16-A.
- No stage, commit, network fetch, dependency installation, APK build, or APK installation was performed.

## Architecture and dependency decision

The live stack already contains React Native 0.76, Reanimated 3, and `react-native-svg`. Repository inspection found no existing educational-animation engine or animation artwork pipeline; the Academy visual glossary uses a separate visual registry. The existing animation and asset approach was therefore assessed rather than inferred from prior reports.

| Option | Assessment |
|---|---|
| Reanimated with locally registered scene components | Selected. Uses the installed motion capability for restrained scene transitions and permits bundled SVG/React visuals without network access or image sequences. |
| Bundled frame sequences | Not selected. No reviewed frame assets exist; sequences would add storage and rendering cost without an approved learning sequence. |
| Lottie | Not selected. It would add an engine/dependency and authored animation assets; no demonstrated need outweighs the existing stack. |
| Runtime/network animation assets | Rejected for this offline foundation. Missing local assets must not trigger fetches. |

No dependency or package manifest was changed. Scene visuals are static, locally bundled components; Reanimated animates the transition between the active scene, not clinical details. Only the current scene is mounted. Asset sizes/performance cannot be measured yet because this batch contributes no animation artwork and the registry is intentionally empty. No device or native performance acceptance is claimed.

## Content model, validation, and asset contract

`AcademyEducationalAnimation` extends the existing reviewable-content lifecycle and includes a stable ID, definition version, localized title and description, clinical-sensitivity classification, source-reference IDs, optional playback interval, and ordered scenes. Each scene includes a stable ID, URI, localized label/explanation/alt text, optional source references, optional previous/next navigation metadata, and an optional pause-and-reflect prompt.

The Academy validator checks stable/unique IDs, lifecycle state, localized fields, at least two scenes, source-register references, scene metadata, and playback intervals (1,500–30,000 ms when specified). It enforces that a published lesson cannot reference an unpublished or missing animation. Clinical-sensitive content in approved/published states additionally requires named clinical and Arabic reviewers, matching publication evidence, and verified primary source artifacts. The loader exposes only published definitions. The renderer independently falls back for unavailable or non-published definitions, and a missing asset displays localized fallback content without a network request.

Future visual assets must be bundled and registered in `src/features/academy/educational-animation-assets.tsx`. The URI contract is:

`bundled://academy/education/animations/<animation-id>/<scene-id>@v1`

The registered component receives the scene definition and current theme palette. Keep artwork locale-neutral where possible; localized instructional text and alt text remain in the content definition. Never mirror the clinical illustration for RTL; only layout and text alignment follow the application direction.

## Renderer and Academy integration

`AcademyEducationalAnimationRenderer` is a new educational component, separate from P08 feedback components. It presents a large visual area, localized scene context, step count, accessible previous/next controls, and user-started play/pause/resume/replay. Playback does not start automatically; its optional interval is bounded by validation. Reduced-motion mode omits animated playback controls and retains manual scene navigation. Palette colors come from the existing theme hook, and controls meet the shared minimum touch target.

The lesson reader renders an animation only through an existing `educational_animation` lesson section. Existing published lesson loading and search are retained; published animation text contributes to the containing lesson's existing search result. Opening or stepping through an animation does not complete an activity or lesson, alter Academy progress, or mutate P22 Favorites. No clinical sequence, lesson, or test fixture was added to the bundled learner pack.

## Verification

| Check | Baseline | Final |
|---|---:|---:|
| Focused Academy animation/content/search tests | — | 3 suites, 69 tests passed |
| Full Jest suite | 100 suites, 1,825 tests passed | 101 suites, 1,840 tests passed |
| TypeScript (`tsc --noEmit`) | Passed | Passed |
| ESLint | 0 errors, 375 warnings | 0 errors, 375 warnings |
| `git diff --check` | Passed | Passed |

The focused tests cover definition validation and lifecycle filtering, lesson-reader integration, missing local assets, ordering/navigation and playback, localization, RTL, reduced motion, theme behavior, offline rendering, and non-mutation of progress and favorites. Synthetic content is test-only and non-clinical. Existing Academy content, search, progress, favorites, and practice tests also pass in the full suite.

## Limitations and next steps

P16-A is an architecture foundation, not completion of the planned educational animations. The asset registry and production animation content remain empty. Before adding any hand-hygiene, PPE, or immediate-exposure-response sequence:

1. Establish the applicable product/content approval for each animation and its lesson placement.
2. Select and document authoritative sources; obtain the required qualified clinical and Arabic review evidence for clinical-sensitive content.
3. Author and optimize bundled scene components, register each URI, and verify localized labels, explanations, and alternative text.
4. Add focused content and publication tests; confirm the published parent lesson and animation versions remain aligned.
5. Test transitions, reduced-motion behavior, theme, RTL controls, and performance on supported devices before claiming device acceptance.

No first-aid, antiseptic, PEP, timing, serology, or treatment guidance was authored or published in this batch.
