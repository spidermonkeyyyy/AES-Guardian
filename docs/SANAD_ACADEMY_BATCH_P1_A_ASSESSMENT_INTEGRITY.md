# SANAD Academy — Batch P1-A: Assessment Integrity, Activity Reliability & Learning Evidence Foundation

**Programme:** SANAD Academy — Programme IV Implementation (Batch P1-A)  
**Branch:** `migration/aes-guardian`  
**Execution Scope:** Bounded implementation of Assessment Integrity, Ordering Reliability, A29 Semantic Preservation, and Optional Hint Rendering/Tracking  
**Report Path:** `docs/SANAD_ACADEMY_BATCH_P1_A_ASSESSMENT_INTEGRITY.md`

---

## 1. Executive Summary & Batch Boundary

Batch P1-A establishes trustworthy assessment evidence and activity interaction reliability in SANAD Academy so future Programme IV learning-engine batches can rely on accurate learner interaction records without violating settled SANAD product, clinical, privacy, or bilingual governance constraints.

Within its strict bounded scope, Batch P1-A delivers four verified implementation workstreams:

- **Workstream A (Ordering Reliability):** Eliminated the solved-on-arrival ordering defect in `OrderingActivityRenderer` by introducing pure Fisher-Yates permutation logic (`createInitialOrderingOrder` in `src/features/academy/activities/ordering-utils.ts`) that guarantees any ordering item list with `>= 2` distinct items renders and resets into a permutation distinct from `correctOrder`, leaves source pack arrays immutable, remains stable across React re-renders of the same activity instance, handles degenerate inputs safely, and supports deterministic testing via injectable `randomFn`.
- **Workstream B (Session-Only First-Attempt vs. Retry Evidence):** Extended `AcademyProgressSnapshot` and `useAcademyProgressStore` in `src/features/academy/learner-progress.ts` with immutable write-once `firstAttemptOutcomes`, chronological `retryOutcomes`, session-local `hintedActivityIds`, and unified helper `getAcademyAssessmentEvidenceSummary`. Immediate or repeated retries append to `retryOutcomes` and update A29 latest `activityOutcomes` without ever overwriting `firstAttemptOutcomes`.
- **Workstream C (A29 Preservation & Participation vs. Correctness Clarity):** Verified `src/features/academy/learning-engine.ts` preserves cumulative historical evidence (`correctCount`, `attemptCount`, `incorrectCount`) while setting `state` and `lastOutcome` per A29; updated localized `academy.objective.correctResponseObserved` labels across FR/EN/AR to avoid claiming "(one attempt)" when retries occur; and updated `AcademyProgressScreen.tsx` to surface first-attempt outcomes, retry counts, and optional hint views alongside latest status without erasing ungraded vs. graded distinctions.
- **Workstream D (Optional Non-Punitive Hint Support):** Added reusable accessible UI component `ActivityHintToggle.tsx` wired across `ActivityShell.tsx` (covering `mcq`, `true_false`, `multi_select`, `ordering`, `matching`), `ConstructedRecallActivityRenderer.tsx`, `ScenarioBranchActivityRenderer.tsx`, `AcademyActivityRenderer.tsx`, and `AcademyLessonReaderScreen.tsx`. Hints are localized (`FR`/`EN`/`AR` with RTL parity), tracked per attempt (`hintUsed` on `firstAttemptOutcomes` vs. `retryOutcomes`) and reset cleanly between attempts, never penalize scores or trigger incorrect outcomes, and never inspect or store `constructed_recall` free-text input.

All checks required for Batch P1-A passed after the final code edit: `npm run typecheck` (`tsc --noEmit`, exit 0), ESLint across all 19 touched/added Academy and localization files (exit 0), `git diff --check` (exit 0), and all 10 Academy and Academy-navigation Jest suites (`194 / 194` tests passing). In the full repository Jest run (`npx jest --runInBand`), `86 / 88` suites (`1,709 / 1,711` tests) passed; the 2 failing tests are pre-existing unrelated AES prevention UI touch-target tests outside Batch P1-A scope (`prevention-action-register-ui.test.tsx:359` and `prevention-overview-ui.test.tsx:178`).

---

## 2. Mandatory Research-First Record

Per the research-first protocol, existing SANAD research documents, master synthesis registers, and prior Academy implementation audits were consulted before inspecting live targets or editing code:

- **Programme IV Research Foundation:**
  - `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
  - `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- **Master Synthesis Registers & Audits (`docs/research/master-synthesis/`):**
  - `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`
  - `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
  - `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
  - `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
  - `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
  - `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
  - `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
  - `SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md`
- **Research Programme I Confirmation:** Verified absent across `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md` and subsequent programme records; not reconstructed or assumed.
- **Research Programme II (`docs/research/research-programme-ii/`):**
  - `SANAD_Research_Programme_II_Batch1.md`
  - `SANAD_Research_Programme_II_Batch2.md`
  - `SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md`
  - `SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md`
  - `SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md`
  - `SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md`
- **Research Programme III (`docs/research/research-programme-iii/`):**
  - `SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
  - `SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md`
  - `SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
  - `SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
  - `SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`
  - `SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md`
- **Academy Batches & Audits (`docs/`):**
  - Implementation Batches 5–15 (`SANAD_ACADEMY_BATCH_5_SCHEMA_VALIDATION_REPORT.md` through `SANAD_ACADEMY_BATCH_15_INTEGRATION_QA_REPORT.md`)
  - Research & Content Batches `A1`–`A40`, with dedicated deep focus on `SANAD_ACADEMY_BATCH_A24_EDUCATIONAL_EXCELLENCE.md` through `SANAD_ACADEMY_BATCH_A29_TRUTHFUL_LEARNING_PROGRESS.md`, `SANAD_ACADEMY_BATCH_A37_END_TO_END_LEARNING_LOOP.md`, `SANAD_ACADEMY_BATCH_A38_TRUTHFUL_REVISION_MESSAGING_AND_SESSION_LIFECYCLE.md`, `SANAD_ACADEMY_BATCH_A39_PUBLISHED_SUPPLEMENTARY_LESSON_QUALITY.md`, and `SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`.

---

## 3. Baseline Repository Inspection & Confirmed Defects

Inspection of live repository files prior to Batch P1-A edits confirmed the following exact baseline behavior and discrepancies:

1. **Ordering Initial-State Defect (`src/features/academy/activities/OrderingActivityRenderer.tsx`):**
   - `OrderingActivityRenderer` initialized React state via `useState(() => activity.items.map(({ id }) => id))` and reset via `resetSelection={() => setOrderedIds(activity.items.map(({ id }) => id))}`. Whenever an ordering item list was authored in `correctOrder`, the activity opened and reset already solved.
   - Two existing tests in `src/features/academy/screens/__tests__/academy-screens.test.tsx` implicitly depended on the unshuffled initial order `[order-a, order-b, order-c]`.
2. **First-Attempt Overwrite Defect (`src/features/academy/learner-progress.ts`):**
   - `AcademyProgressSnapshot` tracked only `activityOutcomes: Record<string, ActivityProgressOutcome>`, overwriting prior submissions on retry (`markActivityCompleted`). `firstAttemptOutcomes` and `retryOutcomes` did not exist.
3. **A29 Objective State & Copy Alignment (`learning-engine.ts`, `AcademyModuleScreen.tsx`, `AcademyLandingScreen.tsx`, `AcademyRevisionScreen.tsx`, `src/localization/index.ts`):**
   - `learning-engine.ts` already preserved cumulative `attemptCount`, `correctCount`, and `incorrectCount` while computing `state` (`'correct_response_observed'` or `'in_progress'`) and `getObjectiveDisplayState` (`'due_for_revision'` when due).
   - `AcademyLandingScreen` and `AcademyProgressScreen` already distinguished interaction completion (`'All interactions completed'` / `'Toutes les interactions terminées'`) from latest observed correctness, **except** `academy.objective.correctResponseObserved` read `'Latest response correct (one attempt)'` / `'Dernière réponse correcte (une tentative)'` / `'آخر إجابة صحيحة (محاولة واحدة)'`, which misstated attempt count when retries existed, and `AcademyProgressScreen` did not display first-attempt vs. retry divergence or hint usage.
4. **Unused `ActivityBase.hint` Contract (`src/features/academy/activities.ts`, `activity-utils.ts`, `ActivityShell.tsx`):**
   - `ActivityBase.hint?: LocalizedText` was declared and locale-validated in `activity-utils.ts`, yet no renderer rendered `hint` and `learner-progress.ts` had no session-local hint tracking.

---

## 4. Governing Constraints & Explicit Exclusions Preserved

All settled SANAD architectural, clinical, and product constraints remained intact:

- **Offline-first, deterministic local architecture:** Zero network calls, zero AI/LLM/NLP grading, zero external telemetry.
- **Session-only volatile learner progress:** Zero SQLite schema migrations (`CURRENT_SCHEMA_VERSION` untouched), zero persistent learner profiles, full wipe on `clearSession()`, strict isolation by `getAcademyProgressContentKey(pack.id, pack.version)`.
- **Strict domain separation:** No link to AES declarations, source-patient records, care plans, roles, T0/T1/PFE identifiers, or auth accounts.
- **Constructed recall privacy:** Typed free-text in `ConstructedRecallActivityRenderer` remains ephemeral local component state cleared on blur/background/reset and is never inspected, graded, or stored in `useAcademyProgressStore` or callbacks.
- **Non-punitive UX:** Zero XP, points, streaks, timers, certification badges, content locks, or hint penalties.
- **Localization & RTL parity:** `fr` and `ar` treated first-class alongside `en`, preserving RTL layout direction (`writingDirection` and row/alignment helpers) on all new UI elements.
- **Explicit Exclusions:** Did not alter clinical wording in `src/features/academy/modules.ts`, publish `A40` `v1.3.1`, merge `HelpGlossary`, add npm dependencies, implement an adaptive orchestrator/concept DAG/misconception classifier/FSRS/BKT, or redesign Academy screens beyond targeted P1-A needs.

---

## 5. Workstream A — Ordering Activity Initial-State Fix

### Implementation
- **`src/features/academy/activities/ordering-utils.ts`:**
  - Exported pure helper `createInitialOrderingOrder(items, correctOrder, randomFn = Math.random): string[]`.
  - Safely returns `[]` for empty/non-array `items` and `[items[0].id]` for single-item activities without mutating `items` or `correctOrder`.
  - Clones `[...items.map((item) => item.id)]`, applies Fisher-Yates shuffle clamping non-finite or out-of-range `randomFn()` values to `[0, 1)`.
  - Uses `isCorrectOrdering` to verify whether the shuffled order equals a valid `correctOrder`; if `shuffled` has `>= 2` items and still matches `correctOrder`, swaps the first pair of distinct IDs to guarantee a non-solved permutation while remaining safe on malformed `correctOrder` or identical duplicate IDs.
- **`src/features/academy/activities/OrderingActivityRenderer.tsx`:**
  - Initialized `orderedIds` via `useState(() => createInitialOrderingOrder(activity.items, activity.correctOrder, randomFn))`.
  - Preserved initial order stability across React re-renders of the same `activity.id`, updating cleanly only when `activity.id` changes (`previousActivityId` ref).
  - Updated `resetSelection` on `ActivityShell` to call `createInitialOrderingOrder(activity.items, activity.correctOrder, randomFn)` so retries also begin from a guaranteed non-solved order.
  - Preserved all existing `>= 48dp` `moveUp` / `moveDown` buttons and accessibility labels.

---

## 6. Workstream B — Session-Only First-Attempt vs. Retry Evidence

### Implementation (`src/features/academy/learner-progress.ts`)
- Added exported contracts:
  - `ActivitySubmissionContext { hintUsed?: boolean }`
  - `ActivityAttemptEvidence { outcome: ActivityProgressOutcome; hintUsed: boolean }`
  - `AcademyAssessmentEvidenceSummary` (unique `attemptedCount`, `submittedCount`, first-attempt breakdowns `firstAttemptCorrectCount` / `Incorrect` / `Ungraded` / `HintUsed`, latest breakdowns `latestCorrectCount` / `Incorrect` / `Ungraded`, plus `retryCount`, `retryCorrectCount`, `hintedActivityCount`).
- Extended `AcademyProgressSnapshot` and `EMPTY_ACADEMY_PROGRESS` with:
  - `firstAttemptOutcomes: Record<string, ActivityAttemptEvidence>` — write-once per `contentKey` + `activityId` within a session; strictly immutable across immediate or subsequent retries.
  - `retryOutcomes: Record<string, ActivityAttemptEvidence[]>` — ordered chronological retries appended strictly after `firstAttemptOutcomes` is already populated.
  - `hintedActivityIds: string[]` — session-local deduplicated list of activities where a hint was opened.
- Extracted shared helper `recordSubmissionEvidence` used uniformly by both `markActivityCompleted` and `markScenarioCompleted` (`'ungraded'`), preventing duplicate logic and ensuring scenarios never count toward graded correctness.
- Added `markActivityHintViewed(contentKey, activityId)` to record optional hint exploration independently without marking attempts, completions, errors, or objective assessments.
- Added pure selector `getAcademyAssessmentEvidenceSummary(progress)` so downstream screens and modules read honest, non-inflated session counts without manual array scans.

---

## 7. Workstream C — A29 Semantics & Participation vs. Correctness Clarity

### Verification & Refinements
- Verified `src/features/academy/learning-engine.ts` continues to follow A29:
  - First `'correct'` -> `correctCount: 1`, `state: 'correct_response_observed'`, `revisionDueAt` scheduled.
  - Later `'incorrect'` -> `attemptCount` and `incorrectCount` increment while preserving `correctCount: 1`, setting `lastOutcome: 'incorrect'` and `state: 'in_progress'`.
  - Due timestamps transition display state via `getObjectiveDisplayState` to `'due_for_revision'` cleanly.
- Updated `academy.objective.correctResponseObserved` across FR, EN, and AR in `src/localization/index.ts` from `"(one attempt)"` / `"(une tentative)"` / `"(محاولة واحدة)"` to `"(provisional observation)"` / `"(observation provisoire)"` / `"(ملاحظة مؤقتة)"`, aligning objective state labels when multiple attempts occur.
- Refactored `src/features/academy/screens/AcademyProgressScreen.tsx` to extract shared helper `renderActivityProgressItems` (eliminating duplicate activity status loops across core module lessons and supplementary lessons) and render secondary metadata line `academy-progress-activity-detail-${activity.id}` when:
  - retries occurred (`retryOutcomes[activityId]?.length > 0`), or
  - first attempt outcome differs from latest outcome, or
  - an optional hint was viewed (`hintUsed` or `hintedActivityIds`).
- Added FR, EN, and AR localization keys (`academy.progress.firstAttempt`, `academy.progress.retriesCount`, `academy.progress.hintViewed`, `academy.progress.outcomeCorrect`, `academy.progress.outcomeIncorrect`, `academy.progress.outcomeUngraded`) ensuring semantic equivalence and RTL rendering.

---

## 8. Workstream D — Optional Hint UI & Per-Attempt Tracking

### Implementation
- **Created `src/features/academy/activities/ActivityHintToggle.tsx`:**
  - Renders an accessible outlined toggle (`AesButton`, `>= 48dp` tap target, `testID="academy-activity-hint-toggle-${activityId}"`) and collapsible hint card (`accessibilityRole="summary"`, `testID="academy-activity-hint-${activityId}"`) only when localized `hintText` exists.
  - Supports FR (`Afficher l’indice` / `Masquer l’indice` / `Indice facultatif`), EN (`Show hint` / `Hide hint` / `Optional hint`), and AR RTL (`إظهار التلميح` / `إخفاء التلميح` / `تلميح اختياري`).
- **Updated `ActivityShell.tsx`:**
  - Tracks local `hintVisible` and `hintUsedInAttempt` state; opening a hint before submission marks `hintUsedInAttempt = true` and notifies `onHintUsed?.()` without recording failure.
  - Forwards `{ hintUsed: hintUsedInAttempt }` on `submit` to `onSubmitted`.
  - Resets `hintVisible = false` and `hintUsedInAttempt = false` cleanly on Retry and when `activity.id` changes.
- **Updated `ConstructedRecallActivityRenderer.tsx` & `ScenarioBranchActivityRenderer.tsx`:**
  - Rendered `ActivityHintToggle` consistently when `activity.hint` is localized.
  - Passed `{ hintUsed: hintUsedInAttempt }` on completion/reveal, reset hint visibility and per-attempt flag on `clearResponse` / `restart`, and preserved constructed-recall ephemeral text privacy.
- **Updated Standard Renderers & Orchestration:**
  - Typed `onSubmitted?: (correct: boolean, context?: ActivitySubmissionContext) => void` and forwarded `onHintUsed` in `McqActivityRenderer.tsx`, `TrueFalseActivityRenderer.tsx`, `MultiSelectActivityRenderer.tsx`, `OrderingActivityRenderer.tsx`, `MatchingActivityRenderer.tsx`, `AcademyActivityRenderer.tsx`, and `AcademyLessonReaderScreen.tsx`.

---

## 9. Changed & Added File Inventory

### New Files Created in Batch P1-A (3 code/test files + 1 report)
1. `src/features/academy/activities/ordering-utils.ts` — Pure Fisher-Yates non-solved ordering permutation helper.
2. `src/features/academy/activities/ActivityHintToggle.tsx` — Reusable non-punitive localized hint toggle & summary card.
3. `src/features/academy/activities/__tests__/OrderingActivityRenderer.test.tsx` — Unit and RNTL component tests for `createInitialOrderingOrder` and `OrderingActivityRenderer`.
4. `docs/SANAD_ACADEMY_BATCH_P1_A_ASSESSMENT_INTEGRITY.md` — This implementation and verification report.

### Existing Files Modified in Batch P1-A (16 files)
1. `src/features/academy/activities/OrderingActivityRenderer.tsx`
2. `src/features/academy/activities/ActivityShell.tsx`
3. `src/features/academy/activities/AcademyActivityRenderer.tsx`
4. `src/features/academy/activities/McqActivityRenderer.tsx`
5. `src/features/academy/activities/TrueFalseActivityRenderer.tsx`
6. `src/features/academy/activities/MultiSelectActivityRenderer.tsx`
7. `src/features/academy/activities/MatchingActivityRenderer.tsx`
8. `src/features/academy/activities/ConstructedRecallActivityRenderer.tsx`
9. `src/features/academy/activities/ScenarioBranchActivityRenderer.tsx`
10. `src/features/academy/learner-progress.ts`
11. `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
12. `src/features/academy/screens/AcademyProgressScreen.tsx`
13. `src/localization/index.ts`
14. `src/features/academy/__tests__/learner-progress.test.ts`
15. `src/features/academy/activities/__tests__/ConstructedRecallActivityRenderer.test.tsx`
16. `src/features/academy/screens/__tests__/academy-screens.test.tsx`

*Note on working tree hygiene:* Pre-existing uncommitted modifications and untracked research/AES/Academy files present on branch `migration/aes-guardian` before Batch P1-A began were left completely untouched.

---

## 10. Verification & Automated Check Evidence

All verification commands below were executed **after the final code and test edits** on branch `migration/aes-guardian`:

1. **TypeScript Typecheck:**
   - Command: `npm run typecheck` (`tsc --noEmit`)
   - Result: **Passed** (`exit code 0`, 0 errors)

2. **ESLint on All 19 Batch P1-A Source & Test Files:**
   - Command: `npx eslint src/features/academy/activities/ordering-utils.ts src/features/academy/activities/OrderingActivityRenderer.tsx src/features/academy/activities/ActivityHintToggle.tsx src/features/academy/activities/ActivityShell.tsx src/features/academy/activities/AcademyActivityRenderer.tsx src/features/academy/activities/McqActivityRenderer.tsx src/features/academy/activities/TrueFalseActivityRenderer.tsx src/features/academy/activities/MultiSelectActivityRenderer.tsx src/features/academy/activities/MatchingActivityRenderer.tsx src/features/academy/activities/ConstructedRecallActivityRenderer.tsx src/features/academy/activities/ScenarioBranchActivityRenderer.tsx src/features/academy/learner-progress.ts src/features/academy/screens/AcademyLessonReaderScreen.tsx src/features/academy/screens/AcademyProgressScreen.tsx src/features/academy/activities/__tests__/OrderingActivityRenderer.test.tsx src/features/academy/activities/__tests__/ConstructedRecallActivityRenderer.test.tsx src/features/academy/__tests__/learner-progress.test.ts src/features/academy/screens/__tests__/academy-screens.test.tsx src/localization/index.ts`
   - Result: **Passed** (`exit code 0`, 0 errors, 0 warnings)

3. **Whitespace & Diff Hygiene Check:**
   - Command: `git diff --check`
   - Result: **Passed** (`exit code 0`)

4. **Focused Academy & Academy Navigation Jest Run:**
   - Command: `npx jest src/features/academy src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx --runInBand`
   - Result: **Passed** (`Test Suites: 10 passed, 10 total`; `Tests: 194 passed, 194 total`)
   - Covered suites:
     - `OrderingActivityRenderer.test.tsx` (non-solved permutation, RNG clamping, immutability, re-render stability, retry reset, empty/single/duplicate/malformed inputs, hint toggle & reset)
     - `ConstructedRecallActivityRenderer.test.tsx` (hint toggle, zero free-text leakage in completion payload, hint reset on clear)
     - `learner-progress.test.ts` (immutable `firstAttemptOutcomes`, chronological `retryOutcomes`, ungraded scenarios, non-punitive `markActivityHintViewed`, truthful `getAcademyAssessmentEvidenceSummary`, A29 historical `correctCount` retention, `clearSession`, version isolation)
     - `academy-screens.test.tsx` (order tap controls from non-solved initial permutation, retry non-solved reset, full lesson-to-progress flow across FR/EN/AR RTL, `allowRetry: false` immutability, scenario optional hint)
     - `learning-engine.test.ts`, `academy-content.test.ts`, `missions.test.ts`, `search-index.test.ts`, `academy-navigation-foundation.test.ts`, `AppNavigator.academy-security.test.tsx`

5. **Full Repository Jest Run:**
   - Command: `npx jest --runInBand`
   - Result: `Test Suites: 2 failed, 86 passed, 88 total`; `Tests: 2 failed, 1,709 passed, 1,711 total` (`exit code 1`)
   - Failing suites (2 pre-existing unrelated AES prevention UI tests in files untouched by Batch P1-A):
     - `src/features/aes-guardian/__tests__/prevention-action-register-ui.test.tsx` (`filter and navigation controls meet the 48dp minimum target`, `expect(createStyle.height).toBeGreaterThanOrEqual(48)` received `undefined`)
     - `src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx` (`keeps overview controls at accessible touch-target height`, `expect(StyleSheet.flatten(...).height).toBeGreaterThanOrEqual(48)` received `undefined`)

---

## 11. Known Limitations & Handoff Readiness

- **Authored Hints Coverage:** `ActivityHintToggle` renders automatically whenever an authored activity provides localized `hint` text; existing curated curriculum content in `src/features/academy/modules.ts` was preserved untouched per P1-A constraints, so optional hints appear in runtime UI wherever authored or previewed.
- **Session-Only Volatile Semantics:** All first-attempt records, retry arrays, and `hintedActivityIds` remain strictly in volatile Zustand memory per content version and clear on session termination or explicit user reset, matching SANAD privacy governance.
- **Readiness for Subsequent Programme IV Batches:** Downstream P1-B+ work (e.g., adaptive sequencing orchestrator, misconception-tagged corrective feedback, new activity renderers, or bilingual `A40` `v1.3.1` publication packs) can now read immutable `firstAttemptOutcomes`, chronological `retryOutcomes`, `hintedActivityIds`, and `getAcademyAssessmentEvidenceSummary` directly from `learner-progress.ts` with verified activity ordering reliability.
