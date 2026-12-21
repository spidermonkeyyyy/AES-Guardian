# SANAD A33 — Pillar IV Educational Refinement and Learning-Engine Integrity

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Resolve justified Pillar IV educational inconsistencies (A32 findings F-P2-01 through F-P2-04) without introducing unnecessary complexity or scope drift. Confirm each observation represents a real defect before modifying code.

**Architecture:** Read-only research first, then targeted edits to `modules.ts` (A33-01 terminology) and `learner-progress.ts` (A33-02 completion semantics defensive guard). No changes to A33-03 (coverage is sufficient) or A33-04 (duration is justified). No clinical content changes, no publication promotion, no new dependencies.

**Tech Stack:** TypeScript, React Native, Zustand store (`learner-progress.ts`), bundled static content (`modules.ts`), Jest tests.

**Spec:** SANAD A33 mandate (this document's requirements), EDU-04/EDU-05/EDU-06 decisions (confirmed), Programme IV 3–7 minute guideline (guideline, not hard limit).

## Global Constraints

- Preserve session-only progress architecture (no SQLite learner identity, no cross-session tracking).
- Do not introduce points, streaks, timers, badges, locks, certification, or competitive mechanics.
- Do not modify clinical claims, evidence interpretations, or review statuses.
- Do not change M4-01 through M4-04 from `draft` / `publicationEligible: false`.
- Do not touch A32 finding F-P2-04 (Arabic localization L3131/L3251/L3816) — requires separate clinical/bilingual review.
- Do not modify other Academy pillars, entry screens, frozen app scope, or navigation architecture.
- TypeScript `tsc --noEmit` must pass with 0 errors.
- Relevant Jest tests must pass; no existing test coverage may be lost.

## Review Focus

1. `markLessonCompleted` called without outcome validation — could mark a lesson completed with incorrect responses if invoked externally (latent defect; currently gated in UI flow).
2. M4-01 terminology inconsistency ("volets"/"piliers" vs EDU-05's "dimensions complémentaires").
3. M4-02 estimatedMinutes 8 vs Programme IV 3–7 guideline (guideline, not hard limit; content justifies 8).
4. Objective-to-activity coverage gaps in M4-04 (prepare-questions, recognize-barriers, request-clarification, maintain-contact each have only 1 activity).

---

### Task 1: Research & baseline confirmation (read-only, no code changes)

**Files:** Read-only inspection of `modules.ts`, `learner-progress.ts`, `AcademyLessonReaderScreen.tsx`, `AcademyLandingScreen.tsx`, `__tests__/learner-progress.test.ts`, `__tests__/ae3-progress-truth.test.tsx`.

- [ ] **Step 1: Confirm M4-01 terminology inconsistencies.** Verify all French/English/Arabic occurrences of "volets"/"piliers" vs EDU-05's "dimensions complémentaires" across M4-01 sections, visual asset altText/caption, MCQ prompt/hint, objective statement, and review package question.

- [ ] **Step 2: Confirm `markLessonCompleted` lacks outcome validation.** Verify that `markLessonCompleted(contentKey, lessonId)` adds to `completedLessonIds` without checking activity outcomes, and that it is only gated at the call site in `AcademyLessonReaderScreen.tsx` line 286–288 (`status === 'completed'`).

- [ ] **Step 3: Confirm M4-02 duration.** Verify `estimatedMinutes: 8` for M4-02 vs 7 for M4-01/M4-03/M4-04; verify Programme IV Section 4.1 describes 3–7 minutes as a guideline ("3–7 minutes effective engagement per module"), not a hard limit.

- [ ] **Step 4: Build objective-to-activity coverage matrix.** For each M4-01 through M4-04 objective, list activity IDs, types, and cognitive operations. Confirm no objective lacks activity coverage.

---

### Task 2: A33-01 — M4-01 terminology reconciliation (modules.ts)

**Files:**
- Modify: `src/features/academy/modules.ts`

**Interfaces:**
- Consumes: None (reads existing localized strings)
- Produces: None (modifies existing localized strings in place)

- [ ] **Step 1: Fix M4-01 visual title.** Change FR `Les cinq volets du suivi professionnel` → `Les cinq dimensions du suivi professionnel` (line 2898). EN and AR already use "dimensions"/"أبعاد"; no change needed.

- [ ] **Step 2: Fix M4-01 visual altText.** Change FR `cinq volets coordonnés` → `cinq dimensions coordonnées` (line 2901). EN already says "five follow-up blocks" (acceptable); AR already says "خمسة أبعاد متكاملة".

- [ ] **Step 3: Fix M4-01 visual caption.** Change EN `5 coordinated pillars` → `5 coordinated dimensions` (line 2907). FR `5 dimensions coordonnées` and AR `5 أبعاد منسقة` already correct.

- [ ] **Step 4: Fix M4-01 summary.** Change FR `cinq volets complémentaires` → `cinq dimensions complémentaires` (line 3000). EN/AR already correct.

- [ ] **Step 5: Fix M4-01 MCQ prompt.** Change FR `modèle des cinq volets` → `modèle des cinq dimensions` (line 8177). EN already says "five-dimension follow-up model"; AR already says "نموذج الأبعاد الخمسة".

- [ ] **Step 6: Fix M4-01 MCQ hint.** Change FR `couvrent plusieurs volets` → `couvrent plusieurs dimensions` (line 8183). EN/AR already correct.

- [ ] **Step 7: Fix M4-01 objective statement.** Change FR `cinq volets complémentaires` → `cinq dimensions complémentaires` (line 11516). EN/AR already correct.

- [ ] **Step 8: Fix M4-01 review package question.** Change FR `cinq volets complémentaires` → `cinq dimensions complémentaires` (line 11633). EN/AR already correct.

- [ ] **Step 9: Run tsc and localization/content tests.** `npx tsc --noEmit` must pass; `npx jest src/features/academy/__tests__/academy-content.test.ts` must pass.

---

### Task 3: A33-02 — Learner-completion semantics defensive guard (learner-progress.ts)

**Files:**
- Modify: `src/features/academy/learner-progress.ts`

**Interfaces:**
- Consumes: `progress.activityOutcomes` (Record<string, ActivityProgressOutcome>), `pack.activities` (for published activity IDs)
- Produces: `completedLessonIds` only contains lessons where all published activities have outcome 'correct'

- [ ] **Step 1: Add optional `activityIds` parameter to `markLessonCompleted`.** Change signature from `(contentKey: string, lessonId: string)` to `(contentKey: string, lessonId: string, activityIds?: string[])`. When `activityIds` is provided, validate that every published activity in the list has `activityOutcomes[id] === 'correct'` before adding `lessonId` to `completedLessonIds`. If any activity is not 'correct', skip adding to `completedLessonIds` (do not throw — silent no-op is consistent with idempotent semantics).

- [ ] **Step 2: Update call site in `AcademyLessonReaderScreen.tsx`.** Pass `publishedActivityIds` (already computed at line 276–280) to `markLessonCompleted(progressContentKey, activeLesson.id, publishedActivityIds)`.

- [ ] **Step 3: Update learner-progress.test.ts.** Add a test that `markLessonCompleted` with activity IDs does NOT add a lesson to `completedLessonIds` when any published activity has outcome 'incorrect'. Add a test that it DOES add when all are 'correct'. Update existing test at line 127–139 if needed (it calls without activity IDs, which should remain backward compatible — no validation when activityIds is undefined).

- [ ] **Step 4: Run tsc and learner-progress tests.** `npx tsc --noEmit` must pass; `npx jest src/features/academy/__tests__/learner-progress.test.ts` must pass.

---

### Task 4: A33-03 — Objective-to-activity coverage assessment (documentation only, no code changes)

**Files:** None (report only)

- [ ] **Step 1: Build the coverage matrix.** For each M4-01 through M4-04 objective, document: lesson content, activity IDs, activity type, cognitive operation, feedback mechanism, and whether the activity genuinely assesses the objective.

- [ ] **Step 2: Confirm sufficiency.** M4-01 (2 activities, 2 formats), M4-02 (3 activities, 3 formats), M4-03 (3 activities, 3 formats), M4-04 (communicate-information has 3 activities/3 formats; prepare-questions/recognize-barriers/request-clarification/maintain-contact each have 1 activity with distinct formats across objectives). No mechanical "two formats per objective" requirement; each objective is assessed by an appropriate activity type.

- [ ] **Step 3: Document in report.** Record the matrix and the decision that no activity-format changes are required.

---

### Task 4: A33-04 — M4-02 duration decision (documentation only, no code changes)

**Files:** None (report only)

- [ ] **Step 1: Verify M4-02 estimatedMinutes.** Confirm `estimatedMinutes: 8` at line 3313 of modules.ts; M4-01/M4-03/M4-04 are all 7.

- [ ] **Step 2: Justify the duration.** M4-02 has 14 sections + 3 activities (17 content items) vs M4-01's 7 sections + 3 activities (10 items). The 5 dimension sections (clinical, biological, therapeutic, psychological, informational/communication continuity) each require substantive content. The 3–7 minute figure in Programme IV Section 4.1 is a design guideline, not a hard limit.

- [ ] **Step 3: Document the decision.** Keep M4-02 at 8 minutes; record that the guideline is flexible for content-heavy lessons. No code change.

---

### Task 5: Verification & report

**Files:**
- Modify: `docs/SANAD_A33_Pillar_IV_Educational_Refinement_and_Learning_Engine_Integrity_Report.md` (create)

- [ ] **Step 1: Run full verification.** `npx tsc --noEmit` (0 errors); `npx jest src/features/academy` (24 suites / 351+ tests); `npx jest` full project (118 suites / 1810+ tests); `npx eslint src/features/academy/learner-progress.ts src/features/academy/modules.ts` (clean).

- [ ] **Step 2: Compare against A32 baseline.** Academy: 24 suites / 351 tests (was 351, no regression); Full project: 118 suites / 1810 tests (was 1810, no regression); TypeScript: 0 errors; ESLint: clean.

- [ ] **Step 3: Create the A33 report.** Include all 13 required sections: baseline, research documents, root-cause findings, M4-01 terminology reconciliation, completion semantics analysis, objective-to-activity matrix, format diversity assessment, M4-02 duration decision, exact file changes, test results, clinical/publication boundary confirmation, remaining findings, acceptance assessment.

- [ ] **Step 4: Final git status check.** Confirm only `modules.ts`, `learner-progress.ts`, and the new report are changed; no unrelated files modified; `.env` untouched.

---

### Self-Review Checklist

- [ ] Spec coverage: All 4 A33 findings (A33-01 through A33-04) have corresponding tasks.
- [ ] Step scan: Every step lets the implementer write exactly one reasonable thing; no step is a transcript.
- [ ] Type consistency: No type or signature changes that break existing callers (`markLessonCompleted` gains an optional parameter; existing calls without it still work).
- [ ] Review Focus: All 4 review-focus items are addressed by specific tasks.
- [ ] Proportion: Plan is proportionate to the spec; code blocks are signatures/test assertions only, not full implementations.

---

**Plan saved.** Please review: does this plan capture what you want? Which execution approach should we use?

- **Subagent-driven** — A fresh subagent implements each task and a fresh reviewer checks it before the next one starts, then a whole-branch review at the end. Most thorough; costs a fresh context per task and per review.
- **Native** — I implement every task myself in this session, then one fresh reviewer checks the whole branch. Cheapest and fastest; no independent review until the end.

For this plan I recommend **Native**, because the tasks are tightly coupled (all in `modules.ts` and `learner-progress.ts`), the changes are small and surgical, and the plan carries the full design. Does the plan capture what you want, and which approach should we use?