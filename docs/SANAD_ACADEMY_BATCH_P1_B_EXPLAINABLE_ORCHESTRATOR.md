# SANAD Academy — Batch P1-B: Explainable Learning Orchestrator

## Status and scope

Implemented a bounded, deterministic, session-local orchestration foundation. It offers an optional next activity or provisional revision revisit in the lesson reader. It does not claim to diagnose a learner, infer competence, or improve learning outcomes.

No clinical content, learner profile, persistence, database/schema, publication state, or external service was added or changed. Suggestions never hide activities or require the learner to follow them.

## Research-first consultation and governing decisions

Consulted before implementation:

- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`, especially the orchestration architecture and evidence/limitations sections.
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`, including the architecture and feedback specifications, interpreted under Programme IV’s corrections.
- `docs/SANAD_ACADEMY_BATCH_P1_A_ASSESSMENT_INTEGRITY.md` and the live code/tests it describes.
- A29, A37–A40 reports/package; master requirements and decision register; approved scope/roadmap; evidence/source and clinical-validation registers; repository reality audit.
- Prior reports record consultation of Academy batches 5–15, research/content reports A1–A40, and Programme II and III. Programme I remains unavailable and was not reconstructed.

The governing rules were: A29 observations are not mastery; `firstAttemptOutcomes` remain immutable; retries remain chronological; hints are optional; ungraded work is not correctness evidence; due-revision status is display-derived and provisional; production loading is published-only; learner evidence remains volatile and content-version isolated.

**Evidence basis:** the selector is a product recommendation grounded in the internal Programme IV architecture and existing A29/A37/A38 contracts. This batch makes no claim that its routing is educationally effective. No external clinical or educational claim was added, so no new external source is presented as authority for the implementation.

## Repository preflight and P1-A comparison

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- The initial worktree was already extensively modified, including Academy content/tests, AES screens/navigation, untracked reports and generated `android/.gradle` files. Those were treated as user-owned; no Git state or generated Android/Gradle files were changed intentionally.
- Live P1-A code confirmed the report’s core claims: non-solved ordering helper, optional localized hints, version-keyed first-attempt/retry evidence, A29 outcome semantics, and session reset. The pre-change focused `npx jest src/features/academy --runInBand` run passed 8 suites/156 tests; the report’s 194-test count included a broader Academy/navigation selector and is not directly comparable.
- Production remains published-only. Earlier A37/A39 reports and current loader/content tests confirm no published core module; production currently exposes only the supplementary active-retrieval lesson. Therefore multi-activity routing is primarily exercised through synthetic preview fixtures until reviewed content is legitimately published.

## Implementation

- Added `AcademyLearningEvent`, a typed transient contract carrying `packId@version`, activity/objective IDs, attempt number, outcome/graded distinction, and hint-use state. It contains no identity, patient data, timestamps, or constructed-recall text. Events are consumed into the existing session-only evidence store; no duplicate event log was introduced.
- Added `createAcademyLearningEvent` and `getAcademyNextAttemptNumber`; stale attempt numbers are rejected before evidence mutation.
- Added `selectNextLearningStep`, a pure selector that:
  - returns the next published activity in authored lesson order;
  - may offer a further published activity only when both activities share an explicit, published objective/assessment relationship and the latest response was incorrect;
  - distinguishes hint viewing and ungraded scenario participation without inferring a learner state;
  - offers a linked activity for an objective whose existing session reminder is due, using A37’s display derivation and preserving the provisional schedule;
  - returns no recommendation for mismatched content versions, inaccessible/draft content, missing activities, or completed work.
- Integrated a localized FR/AR/EN suggestion beside its target activity. The full authored lesson remains visible and available, so learners can ignore the suggestion.
- Extended validation to reject cycles in authored objective prerequisite relationships. Existing module/lesson/objective/activity links are sufficient for this bounded selector; no unauthored concept graph or concept-level diagnosis was introduced.

## Files changed

- Added: `src/features/academy/learning-orchestrator.ts`, `src/features/academy/__tests__/learning-orchestrator.test.ts`.
- Updated: `src/features/academy/learner-progress.ts`, its tests, Academy content validation and tests, Academy exports, lesson reader and screen tests, and `src/localization/index.ts`.
- Added this report. No `modules.ts` content, publication evidence, A40 candidate, SQLite schema, clinical workflow, or generated Android/Gradle file was changed intentionally.

## Regression coverage and results

Covered initial authored order; incorrect then correct and correct then incorrect histories; retry chronology; objective-link absence/conflict; optional hint use; ungraded scenario completion; due versus not-yet-due reminders; content-version isolation; missing/completed activities; session reset behavior; invalid time input; cyclic prerequisites; FR/AR text and Arabic RTL; and visibility of other activities while a suggestion is present.

- `npx jest src/features/academy --runInBand --silent` — **9 suites, 170 tests passed**.
- `npm run typecheck` — passed.
- Targeted ESLint over all P1-B source/test files — passed.
- `git diff --check` — passed.

No native build, APK installation, Android/device validation, learner evaluation, or external linguistic review was performed.

## Boundaries and remaining work

This is a small rule-based foundation, not a concept-DAG engine. It does not select explanations, contrasting examples, prerequisites, or hints as adaptive destinations because the current authored content does not provide reviewed concept-level mappings for those routes. The single published production activity also limits visible multi-step orchestration until appropriate content has completed its review/publication lifecycle. No draft was promoted.

The optional reason copy and interaction have not been independently reviewed in French or Arabic. In-session due reminders remain provisional, and an accurate answer, completed activity, or suggestion is not evidence of mastery or clinical competence.
