# SANAD A33 — Pillar IV Educational Refinement and Learning Engine Integrity Report

**Mission:** Research-first refinement of Pillar IV (*Comprendre le suivi*) lessons M4-01 through M4-04, addressing A32 findings F-P2-01, F-P2-02, F-P2-03 and the M4-02 duration question, then produce one A33 report with exactly 13 required sections. A34 is not begun.

**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `77c4a7b feat(academy): author M4-04 follow-up participation lesson (draft)` — verified
**Date:** Sat Dec 19 2026
**Execution mode:** Source/test-level only. All changes remain uncommitted. No git stage/commit/push/fetch/reset/clean/stash/restore/switch/rebase. No dependency installs. No Android builds/runtime verification. `.env` unread and unmodified. Prior A29–A32 work and untracked files preserved; unrelated user work not overwritten.

---

## 1. Baseline

A32 concluded Pillar IV with verdict **B — CONDITIONALLY READY**: structurally and educationally ready for formal human review, but **not** clinically or editorially approved for publication. All four M4 lessons (`M4-01` through `M4-04`) are authored, distinct, coherent, `status: 'draft'`, `publicationEligible: false`, and excluded from the published-only loader.

A32 findings register (`docs/SANAD_A32_Independent_Pillar_IV_Closure_Assessment_Report.md`, L513–517): F-P2-01, F-P2-02, F-P2-03, F-P2-04, O-01. Severity distribution (L521–527): 4 P2, 1 observation, 0 P0/P1. Roadmap (L537–542) assigns F-P2-01/02/03 to A33 and F-P2-04 to A34 after CR-Q03 sign-off; closure/non-authorization L546–579; Appendices A/B/C L582–616; A32 report 622 lines.

Governance gates G-1/CR-10, G-2, CR-Q07, CR-18 remain active; CR-18 is a cross-cutting/legal gate applicable elsewhere. The Blocker `BARAKETI-DOI-CONFLICT` is `lifecycleStatus: 'resolved'` in the register/crosswalk; it was removed from M4-01 `blockerIds` (now `['G-1 / CR-10 & G-2']`, readiness `readiness.ts:1822`). The validator enforces active reciprocal consistency and lifecycle equality, so resolved blockers in active `blockerIds` are flagged and were correctly removed.

Test-count reconciliation from A31.3.1: the apparent 24-vs-19 discrepancy was a reporting error; the actual targeted readiness total is 30 tests (20 `readiness-audit.test.ts` + 10 `b14-b15-readiness-renderers.test.ts`).

## 2. Research Documents

### 2.1 Documents consulted (all in full)

| # | Source | Location | Status |
|---|--------|----------|--------|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | `docs/research/master-synthesis/` | Consulted |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | `docs/research/master-synthesis/` | Consulted |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | `docs/research/master-synthesis/` | Consulted |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | `docs/research/master-synthesis/` | Consulted |
| 7 | `SANAD_Programme_IV_Master_Research_Report.md` | `docs/research/` | Consulted |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | `docs/research/` | Consulted |
| 9 | `SANAD_A30` through `SANAD_A31.3.1` reports | `docs/` | Consulted |

Key governance decisions confirmed from the master registers: EDU-02/03/ADR-11 (`master-synthesis`, L380–382), EDU-04/05/06 (L383–385), pending-review confirmations (L455–456). Programme IV nine-tier separation (`Programme_IV`, L374–388; tiers 2–6 L381–385); gap #4 L658; Section 20 conflicts L663–673. Learning Engine Compendium Deliverable 8 assessment separation L1024–1102; Deliverable 14 gates L1572–1592.

### 2.2 Two named master files — disclosure (absent)

Both documents named in the A33 scope remain **absent** from the repository (glob search confirmed no matches):

- `docs/research/SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `docs/research/SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Equivalent authoritative content was used instead (master-synthesis registers, Learning Engine Compendium, Programme IV report). This substitution is disclosed, not reconstructed. Programme I is confirmed absent (per `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` §1 and Programme IV Report §2.2); not reconstructed, inferred, or fabricated.

### 2.3 Stale A33 artifacts disclosed

- `docs/superpowers/plans/2026-12-19-a33-pillar-iv-refinement.md` (149 lines): stale relative to changed files, counts/line references, M4-01 coverage (says 2 activities/2 formats; source has 3/3), final git status (omits reader screen and 3 test files), and M4-04 coverage characterization. Source wins; not used as a basis for reporting.
- `docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md`: earlier tracked documentation-only M1/M5 baseline freeze ("No source-code or Academy content file was modified in A33" at L14 and L141–143; frozen hashes L122/L1028–1038/L1193–1204). Invalidated by executed A33 source edits; not part of current A33 scope.

## 3. Root-Cause Findings

| Finding | A32 framing | A33 root-cause determination |
|---|---|---|
| F-P2-01 | Five-dimension terminology inconsistency | Inconsistent French vocabulary in M4-01 (`volet`/`pilier`/`pillar` variants vs `dimension`). Unified to the five-dimension term `cinq dimensions du suivi professionnel` across lesson text/visual/comparison/activity/feedback/objective segments; FR/EN/AR parity preserved; `dimensions`-vs-`procedures` distinction kept. |
| F-P2-02 | Completion/status semantics defective | Status calculation at `learner-progress.ts:442–483` already returns `needs_review` for an incorrect latest outcome and `explored_ungraded` for ungraded-only — **stale/misattributed as written**. Real residual defect was store-boundary enforcement: unconditional `markLessonCompleted` relying only on UI gating. |
| F-P2-03 | Objective-to-activity matrix missing | Documentation gap only. Every M4 objective has activity coverage; no mechanical requirement of two formats per objective; no new clinical scenarios added. |
| M4-02 duration | 8 min vs Programme IV 3–7 min guideline | Decided pedagogically: keep `estimatedMinutes: 8`. The 3–7 min figure is a design guideline ("effective engagement per module"), not a hard cap; M4-02 is content-heavy. No artificial shortening/splitting; no code change. |

## 4. M4-01 Terminology Reconciliation (A33-01)

A33-01 unified the five-dimension vocabulary where genuinely referring to the five dimensions, preserving FR/EN/AR parity and the dimensions-vs-procedures distinction. Edits applied in `src/features/academy/modules.ts`:

- L2898 image title: `Les cinq dimensions du suivi professionnel` / `Five coordinated follow-up dimensions` / Arabic equivalent.
- L2901 altText and L2906–2907 caption: five coordinated dimensions (clinical, biological, therapeutic accompaniment, psychological support, file continuity) converging on a re-evaluated plan by the qualified professional; dotted banner bars the misconception "feeling well = follow-up complete".
- L2945–2947 comparison; L3000 summary.
- L8177 MCQ prompt; L8183 hint; L8264 option explanation; L8310 feedback; L8316–8317 feedbackSpec.
- L8357 `Dimensions clinique et thérapeutique encadrées`; L8360 `Dimension biologique prescrite (calendrier médical)` — matching labels unified.
- L8483 rationale; L8520 debrief; L11516 objective statement.

EN/AR already used "dimensions" and were unchanged in several labels. FR/EN/AR parity verified across all edited segments.

No stray five-dimension `volet`/`pilier`/`pillar` wording remains in M4 lesson/activity/objective segments. Remaining matches at L9141/L9254 are unrelated standard-precautions sense and were left untouched. Other dimensions wording at L2921–2923 was a prior M4-01 explanatory-text rewrite (not A33). L13969/L14005 `requiredEvidence` wording is prior review-scope work (not A33).

## 5. Completion Semantics Analysis (A33-02)

A33-02 separated participation, first-attempt outcome, retries, and mastery; session-only progress preserved; no points/streaks/timers/badges/telemetry.

`recordSubmissionEvidence` (`learner-progress.ts:249–295`) already separates immutable `firstAttemptOutcomes`, chronological `retryOutcomes`, latest `activityOutcomes`, and participation lists — unchanged by A33.

Status semantics (unchanged core, now boundary-guarded):
- latest all-correct → status `completed`; `completedLessonIds` set only via the new guard;
- any latest `incorrect` → status `needs_review`;
- ungraded-only / exhausted mix → status `explored_ungraded`;
- UI treats both `completed` and `explored_ungraded` as complete; `completedLessonIds` does **not** imply objective mastery.

Fix: `markLessonCompleted` interface gained optional `activityIds?: string[]` at `learner-progress.ts:112`. Guard at L346–359 silently returns `state` when `activityIds !== undefined` and (`activityIds.length === 0` or any `current.activityOutcomes[activityId] !== 'correct'`). `undefined` preserves backward compatibility. Reader `completeLessonIfDone` (`AcademyLessonReaderScreen.tsx:272–289`) passes `publishedActivityIds` at `AcademyLessonReaderScreen.tsx:287`; guarded call at L287.

UI nuance: `isLessonCompleted` (`AcademyLessonReaderScreen.tsx:317–320`) is `publishedActivityIds.length > 0 && (lessonProgressStatus === 'completed' || lessonProgressStatus === 'explored_ungraded')`; persisted `completedLessonIds` remains all-correct-only. The UI does **not** treat only `completed` as complete.

Regression tests added in `src/features/academy/__tests__/learner-progress.test.ts` L141–228 covering: guarded refusal on no evidence/incorrect/empty activity list; first-attempt correct + `clearSession` reset; incorrect-then-correct retry separation; ungraded scenario remains `explored_ungraded` with no `completedLessonIds`.

## 6. Objective-to-Activity Matrix (A33-03)

Documentation only — no code change. Every objective has activity coverage; formats are diverse per lesson without mechanically requiring two formats per objective; no new clinical scenarios.

| Lesson | Objective | Activities | Formats |
|---|---|---|---|
| M4-01 `lesson-professional-follow-up-boundary` | `objective-professional-follow-up-boundary` (L11514, statement L11516) | `activity-professional-follow-up-boundary` (L8174), `activity-m401-dimensions-matching` (L8292), `activity-m401-followup-discontinuation-scenario` (L8383) | MCQ, matching, scenario_branch |
| M4-02 | `objective-followup-five-dimensions` (L11631, statement L11633) | `activity-m402-dimensions-matching` (L10100), `activity-m402-two-pathways-scenario` (L10198), `activity-m402-constructed-recall` (L10380) | matching, scenario_branch, constructed_recall |
| M4-03 | `objective-followup-results-interpretation` (L11655, statement L11657) | `activity-m403-results-comparison` (L10447), `activity-m403-questions-constructed-recall` (L10573), `activity-m403-scenario-branch` (L10640) | multi_select, constructed_recall, scenario_branch |
| M4-04 | `objective-followup-communicate-information` (L11681) | all 3 at L11691–11693 | matching, scenario_branch, constructed_recall |
| M4-04 | `objective-followup-prepare-questions` (L11702) | `activity-m404-questions-constructed-recall` (L11108/L11109, objectiveIds L11167) | constructed_recall |
| M4-04 | `objective-followup-recognize-barriers` (L11723) | `activity-m404-barriers-matching` (L10831, objectiveIds L10930) | matching |
| M4-04 | `objective-followup-request-clarification` (L11744) | `activity-m404-scenario-clarification` (L10938, objectiveIds L11100) | scenario_branch |
| M4-04 | `objective-followup-maintain-contact` (L11765) | `activity-m404-scenario-clarification` (objectiveIds L11100) | scenario_branch |

M4-01 caveat: `assessmentActivityIds` lists only the first 2 activities (`activity-professional-follow-up-boundary`, `activity-m401-dimensions-matching`, L11524–11527); the third activity `activity-m401-followup-discontinuation-scenario` links to the objective via `objectiveIds: ['objective-professional-follow-up-boundary']` at L8526 (activity `objectiveIds` L8284/L8375/L8526). Lesson-level coverage is 3/3.

## 7. Format Diversity Assessment (A33-03)

Each M4 lesson has 3 activities / 3 distinct formats; diversity is genuine, not mechanically forced to "two formats per objective":

- M4-01: `mcq` (L8174/8175), `matching` (L8292/8293), `scenario_branch` (L8383/8384; activity `objectiveIds` L8375).
- M4-02: `matching` (L10100/10101), `scenario_branch` (L10198/10199; objectiveIds L10190), `constructed_recall` (L10380; objectiveIds L10372).
- M4-03: `multi_select` (L10447/10448; objectiveIds L10439), `constructed_recall` (L10573/10574; objectiveIds L10565), `scenario_branch` (L10640/10641; objectiveIds L10632).
- M4-04: `matching` (L10831/10832; objectiveIds L10930), `scenario_branch` (L10938/10939; objectiveIds L11100), `constructed_recall` (L11108/11109; objectiveIds L11167).

## 8. M4-02 Duration Decision (A33-04)

M4-02 `estimatedMinutes: 8` at `modules.ts:3313` is **kept**. No code change.

Decision rationale: Programme IV's 3–7 minutes is a design guideline ("effective engagement per module"), not a hard cap; session-only RAM constraints keep spaced schedules provisional/advisory. M4-02 is content-heavy (matching + two-pathways scenario + constructed recall across the five dimensions), so 8 minutes is pedagogically justified. No artificial shortening or splitting.

Durations across M4: M4-01 `7` (`modules.ts:2851`), M4-02 `8` (`modules.ts:3313`), M4-03 `7` (`modules.ts:3590`), M4-04 `7` (`modules.ts:3795`).

## 9. Exact File Changes

7 modified tracked files, 398 insertions / 60 deletions (`git diff --numstat`):

| File | + / – | A33 change summary |
|---|---|---|
| `src/features/academy/__tests__/academy-content.test.ts` | 22 / 8 | Prior A31/A32 edits (claim/source mapping counts); not A33 |
| `src/features/academy/__tests__/learner-progress.test.ts` | 89 / 0 | **A33**: 89 new lines / 4 new regression tests (L141–228) |
| `src/features/academy/__tests__/readiness-audit.test.ts` | 148 / 0 | Prior A31/A32 lifecycle invariants + resolved-blocker assertions; not A33 |
| `src/features/academy/learner-progress.ts` | 9 / 2 | **A33**: optional `activityIds` (L112), guard L346–359 |
| `src/features/academy/modules.ts` | 66 / 33 | **A33**: M4-01 terminology hunks (visual/comparison/activity/feedback/objective) |
| `src/features/academy/readiness.ts` | 63 / 16 | Prior A31/A32 edits preserved; not A33 |
| `src/features/academy/screens/AcademyLessonReaderScreen.tsx` | 1 / 1 | **A33**: guarded `completeLessonIfDone` call passing `publishedActivityIds` (L287) |

A33-specific source edits are confined to `learner-progress.ts`, `modules.ts` (terminology hunks only), and `AcademyLessonReaderScreen.tsx`; the three test additions are A33 regression tests. Prior A29–A32 hunks in `modules.ts` (broad explanatory-text rewrite L2921; `source-decret-2000-1985` L3802/L12860–12875; Baraketi DOI lifecycle/locator L13151–13207; `claim-followup-prepare-questions` L13248–13264; review-scope wording L13972/L14008; `profesional`→`professionnel` L11049/L11078) were identified as **not A33** and left as-is. `recordSubmissionEvidence` (`learner-progress.ts:249–295`) and status logic were untouched.

`git diff --check` exit 0; no whitespace or marker issues.

## 10. Test Results

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors** |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 355 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1814 tests passed, 0 failed** |
| Targeted ESLint | `npx eslint` across all 7 modified files | **Clean** |
| `git diff --check` | — | **exit 0** |

Count deltas vs A32 (24/351 Academy, 118/1810 full): **+4 tests** in both suites, attributable to the 4 new A33 regression tests in `learner-progress.test.ts` (before A33 that file had 14 tests; now 18 / 466 lines). Academy: 24 → 355; full project: 118 → 1814.

Learner-progress regression coverage (A33-02): guarded refusal on no-evidence/incorrect/empty activity list; first-attempt correct + `clearSession` reset; incorrect-then-correct retry separation; ungraded scenario remains `explored_ungraded` with no `completedLessonIds`.

Readiness: `readiness-audit.test.ts` 20 tests (A31/A32 lifecycle invariants + resolved-blocker assertions, green); combined readiness 2 suites / 30 tests; learner-progress + readiness-audit 2 suites / 38 tests.

All four M4 lessons remain excluded from the published-only loader; readiness lifecycle `draft`, `category_b`, `authored_review_pending`; readiness `readiness.ts:1816–1870` M4-01/M4-02 `blockerIds: ['G-1 / CR-10 & G-2']`, M4-03/M4-04 `['G-1 / CR-10 & G-2', 'CR-Q07']`.

## 11. Clinical/Publication Boundary Confirmation

- All four M4 lessons remain `status: 'draft'`, `publicationEligible: false`, excluded from the published-only loader; reviews pending; no clinical/bilingual/editorial approval granted or claimed.
- Gates G-1/CR-10, G-2, CR-Q07, CR-18 remain active; CR-18 is cross-cutting/legal.
- Excluded finding F-P2-04 (Arabic localization defects in `src/localization/index.ts` at L3131, L3251, L3816) remains **untouched**, per scope exclusion.
- No clinical scenarios added; no autonomous diagnoses, risk calculations, treatment/PEP choices, schedules, thresholds, or professional-decision substitution introduced. Content stays within Programme IV educational boundaries (no replacement of qualified-professional evaluation).
- Baraketi evidence: canonical DOI `10.1016/j.ajic.2026.10.021` (superseded `10.1016/j.ajic.2025.09.020`), PMID `42962767`, retrieval `reported_url_only`, abstract-level evidence only — limitations preserved, not concealed.

## 12. Remaining Findings

- Two master research documents remain absent and are disclosed rather than reconstructed: `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` and `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` (Section 2.2).
- Stale A33 plan `docs/superpowers/plans/2026-12-19-a33-pillar-iv-refinement.md` disagrees with source on file counts, M4-01 coverage, git status, and M4-04 characterization; source wins.
- Stale baseline-freeze artifact `docs/SANAD_ACADEMY_BATCH_A33_REVIEWER_BASELINE_FREEZE.md` is invalidated by the executed A33 source edits.
- Prior-work hunks in `modules.ts` not part of A33 remain intact (Section 9); untracked prior work (A28–A32 reports, `docs/2026-12-19_exemplary_academy-lesson-03_report.md`, `docs/superpowers/`, `replace_m401.ps1`, `.env`) preserved.
- M4-01 `assessmentActivityIds` lists only 2 of 3 activities; third links via `objectiveIds` at L8526 (documented in Section 6, not a defect).
- No commits, staging, dependency changes, or runtime verification occurred; all verification is source/test-level.

## 13. Acceptance Assessment

A33 is **complete and conditionally accepted**, mirroring the A32 posture: structurally and educationally refined, not clinically/editorially approved.

| A33 requirement | Status |
|---|---|
| A33-01 five-dimension vocabulary unified (FR/EN/AR parity, dimensions-vs-procedures) | ✅ Implemented + verified |
| A33-02 participation/first-attempt/retries/mastery separated; store-boundary guard; regression tests | ✅ Implemented + verified |
| A33-03 objective→activity matrix for all 4 lessons; no mechanical two-format rule; no new clinical scenarios | ✅ Verified (documentation only) |
| A33-04 M4-02 duration kept at 8 min (guideline not hard cap) | ✅ Decided; no code change |
| F-P2-01/02/03 addressed; F-P2-04 excluded and untouched | ✅ |
| Gates G-1/CR-10, G-2, CR-Q07, CR-18 active; lessons draft/not publication-eligible | ✅ Confirmed |
| Verification: tsc 0 errors; academy 24/355; full 118/1814; ESLint clean; git diff --check 0 | ✅ Passed |
| Exactly 13 report sections; A34 not begun; all changes uncommitted | ✅ This report |

**Bottom line:** Pillar IV M4-01 through M4-04 remain educationally refined and draft-status, eligible for formal human review but not for clinical/editorial publication or promotion out of `draft` until the independent clinical gates and named-reviewer sign-offs are resolved. A33 changes are uncommitted; A34 is not begun.

---
