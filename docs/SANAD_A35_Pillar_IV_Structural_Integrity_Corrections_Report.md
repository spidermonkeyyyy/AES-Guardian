# SANAD A35 — Pillar IV Structural Integrity Corrections Report

## 1. Executive Summary

A35 is a narrow implementation and documentation correction batch that resolves the three bounded findings established by the independent A34 audit:

| A34 Finding | A35 Resolution | Status |
|---|---|---|
| F-A34-01: `markLessonCompleted` does not universally enforce completion-with-evidence because `activityIds` is optional. | Made `activityIds` mandatory in the interface and implementation; store now rejects empty, missing-outcome, incorrect, and ungraded evidence; all call sites updated. | ✅ Resolved |
| F-A34-02: M4-01 objective `assessmentActivityIds` omits `activity-m401-followup-discontinuation-scenario`, which is linked to the objective via `objectiveIds`. | Added the missing activity ID to `objective-professional-follow-up-boundary.assessmentActivityIds` at `modules.ts:11527`; bidirectional consistency verified. | ✅ Resolved |
| F-A34-03: A33 attributed a 3–7-minute Programme IV guideline to justify M4-02's 8-minute estimate, but no such guideline exists in source. | Corrected interpretation in this report: Programme IV references "3–6 minute mobile sessions" and a "single 5-min session," not 3–7 minutes. `estimatedMinutes: 8` preserved as a pedagogical estimate with no unsupported guideline attribution. | ✅ Resolved |

All three A34 findings are resolved. All four M4 lessons remain `status: 'draft'`, `publicationEligible: false`, excluded from the published-only loader; clinical/editorial gates G-1/CR-10, G-2, CR-Q07, CR-18 remain active. No source or test changes outside the defined scope were made.

## 2. Research-First Context

Before modifying anything, all eight named research documents were re-consulted:

1. `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
2. `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
3. `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
4. `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
5. `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
6. `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
7. `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
8. `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`

Two named master documents remain **absent** (glob search confirmed; not reconstructed):

- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I remains absent; not reconstructed, inferred, or fabricated.

Key governance facts used as authority:

| Reference | Meaning | Source |
|---|---|---|
| EDU-02 | P0 = zero XP/badges/streaks/leaderboards | Register L380 |
| EDU-05 | Five-dimension Pillar IV scope authoritative; schedule material blocked behind G-1/CR-10 & G-2 | Register L384 |
| EDU-06 | M4-03 draft; `publicationEligible: false`; G-1/CR-10, G-2, CR-Q07 unresolved | Register L385 |
| G-1 / CR-10 | S12 HIV serology disputed; 3 contradictory Guide statements | Clinical Register CR table L130 |
| G-2 | Anti-HBs threshold interpretation disputed | Clinical Register CR table L129 |
| CR-Q07 | `التصريح` vs `البلاغ` Arabic terminology | Terminology table L185 |
| CR-18 | Physician-defined follow-up scope; no SANAD autonomy | Clinical Register CR table L138 |
| BARAKETI-DOI-CONFLICT | Canonical DOI `10.1016/j.ajic.2026.10.021`; superseded `10.1016/j.ajic.2025.09.020`; PMID `42962767` | Evidence Register BIB-14 L467–468 |
| `getPublishableModules` gate | Requires `status === 'published'` + non-null reviewers | Clinical Register L307–312 |

Programme IV duration language actually present (verified in source): "3–6 minute mobile sessions" (Programme IV report L744/L101) and "single 5-min session" (L240/L248). No 3–7-minute guideline exists.

## 3. Repository Baseline and Preservation

| Property | Verified Value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Working tree | 7 modified tracked files, all uncommitted; preserved |
| `.env` | Untracked, unread, unmodified |
| Historical reports | All preserved; none overwritten or deleted |
| Git operations | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies | None installed or upgraded |
| Android/runtime | None |

Modified tracked files (preserved prior A29–A34 work plus A35 changes):

- `src/features/academy/modules.ts`
- `src/features/academy/learner-progress.ts`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/academy/__tests__/learner-progress.test.ts`
- `src/features/academy/__tests__/academy-content.test.ts`
- `src/features/academy/__tests__/academy-progress-tracker.test.ts`
- `src/features/academy/__tests__/ae3-progress-truth.test.tsx`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `src/features/academy/readiness.ts` (untouched by A35)
- `src/features/academy/__tests__/readiness-audit.test.ts` (untouched by A35)

Untracked prior work (A28–A34 reports, `docs/superpowers/`, `replace_m401.ps1`, `.env`) fully preserved.

## 4. A34 Findings Reconciliation

A34 verdict was **B — CONDITIONALLY ACCEPTED** with three bounded findings. A35 resolves all three:

1. **F-A34-01 Completion guard caller-dependent:** The optional `activityIds` argument allowed the store invariant to be bypassed. A35 made it mandatory and removed the `undefined` bypass path. The store now universally enforces completion-with-evidence.
2. **F-A34-02 M4-01 traceability gap:** `assessmentActivityIds` listed only 2 of 3 linked activities. A35 added the missing scenario activity, completing bidirectional traceability.
3. **F-A34-03 Unsupported duration attribution:** A33's "3–7 minute Programme IV guideline" is not in the source document. A35 corrects the record and preserves `estimatedMinutes: 8` without the false attribution.

## 5. Completion Integrity Correction (A35-01)

### Change: `src/features/academy/learner-progress.ts`

**Interface (L112):** `markLessonCompleted: (contentKey: string, lessonId: string, activityIds?: string[]) => void` → `markLessonCompleted: (contentKey: string, lessonId: string, activityIds: string[]) => void`

`activityIds` is now mandatory; omitting it is a compile-time error (TypeScript enforces across all call sites).

**Implementation (L346–356):** Removed the `activityIds !== undefined` bypass. The guard now unconditionally enforces:

1. Non-empty activity ID list (`activityIds.length === 0` rejects).
2. Every supplied activity must have current outcome `correct` (`activityOutcomes[activityId] !== 'correct'` rejects).
3. Missing outcomes reject (lookup returns `undefined`, which `!== 'correct'`).
4. Incorrect outcomes reject.
5. Ungraded outcomes reject (ungraded `!== 'correct'`).
6. State unchanged when invariant fails (early `return state`).

No silent compatibility bypass remains. The store API now universally enforces the completion invariant regardless of caller.

### Call-site audit

Every `markLessonCompleted` call site in the repository (excluding `node_modules`) now supplies `activityIds`:

| File | Line(s) | Call | Passes `activityIds`? |
|---|---|---|---|
| `learner-progress.ts` | 112, 346 | Definition (interface + impl) | Mandatory param |
| `AcademyLessonReaderScreen.tsx` | 287 | Production caller | Yes (`publishedActivityIds`) |
| `learner-progress.test.ts` | 131, 132, 147, 149, 150, 166, 191, 200, 221 | Test callers | Yes (all updated) |
| `academy-progress-tracker.test.ts` | 94, 95, 117 | Test callers | Yes (all updated) |
| `academy-screens.test.tsx` | 772 | Test caller | Yes (`['activity-hidden-answer']`) |
| `ae3-progress-truth.test.tsx` | 274 | Test caller | Yes (`['activity-active-retrieval']`) |

No caller can omit `activityIds` (TypeScript would reject). No caller can mark a lesson completed without evidence. `publishedActivityIds` at `AcademyLessonReaderScreen.tsx:276–280` accurately represents published activities required for completion; for M4 draft lessons all activities are `draft` so `publishedActivityIds` is `[]` and `markLessonCompleted` never fires — completion remains blocked by publication status, consistent with A34.

## 6. Completion Regression Tests (A35-01)

All `markLessonCompleted` test call sites were updated to supply valid evidence (not weakened). The four existing A33 regression tests in `learner-progress.test.ts` (L141–228) continue to pass and now exercise the mandatory contract:

- `refuses to mark a lesson completed when guarded activities lack all-correct outcomes` — empty list, incorrect, missing evidence all rejected.
- `marks a lesson completed when every guarded activity is correct on first attempt` — all-correct permits; `clearSession` resets.
- `marks a lesson completed only after an incorrect-then-correct retry succeeds` — first-attempt immutability preserved (`firstAttemptOutcomes` stays `incorrect`), completion only under latest-outcome contract.
- `does not mark a lesson completed for ungraded scenario participation` — ungraded outcome rejected; `explored_ungraded` distinguishable from completion.

Updated call sites in `academy-progress-tracker.test.ts` (L94, L95, L117), `academy-screens.test.tsx` (L772), and `ae3-progress-truth.test.tsx` (L274) now pass valid `activityIds` where appropriate, asserting the new required contract rather than weakening the invariant.

No tests were deleted or weakened. `clearSession` behavior, first-attempt immutability, retry chronology, latest-outcome semantics, session-only progress, and ungraded exploration distinctions are all preserved.

## 7. M4-01 Assessment Traceability Correction (A35-02)

### Verification of conditions (all confirmed)

| Condition | Evidence |
|---|---|
| Activity exists | `activity-m401-followup-discontinuation-scenario` at `modules.ts:8383` |
| Belongs to M4-01 lesson | Listed in `lesson-professional-follow-up-boundary.activityIds` at `modules.ts:3014` |
| `objectiveIds` includes objective | `objectiveIds: ['objective-professional-follow-up-boundary']` at `modules.ts:8526` |
| Format/content genuinely assesses objective | `scenario_branch` activity about follow-up discontinuation (Nadia case), assessing whether learner contacts referring team rather than self-discontinuing |
| No duplicate/invalid ID | ID is unique, correctly formatted, resolves to an existing activity |

### Correction

Added `activity-m401-followup-discontinuation-scenario` to `objective-professional-follow-up-boundary.assessmentActivityIds` at `modules.ts:11524–11527`:

```
assessmentActivityIds: [
  'activity-professional-follow-up-boundary',
  'activity-m401-dimensions-matching',
  'activity-m401-followup-discontinuation-scenario',   // added by A35
],
```

### Bidirectional consistency verified

- Every assessment activity ID references an existing activity. ✅
- Every listed activity belongs to `lesson-professional-follow-up-boundary`. ✅
- Every linked activity's `objectiveIds` references an existing objective (`objective-professional-follow-up-boundary`). ✅
- No orphan activity or objective introduced. ✅
- No additional activity added. ✅
- Scenario clinical content unaltered. ✅
- No two-formats-per-objective requirement imposed. ✅

The test invariant in `academy-content.test.ts` (L486–496, L515–517) was updated to reflect that this scenario is now part of the objective's assessment activities (`expectedUngradedActivityIds['lesson-professional-follow-up-boundary']` set to `[]`), keeping `assessmentActivityIds === lesson.activityIds` consistent for this lesson.

## 8. M4-02 Duration Decision and Source Attribution (A35-03)

### Preserved

`estimatedMinutes: 8` at `modules.ts:3313` — unchanged. No shortening or splitting of M4-02.

### Source attribution corrected

A33-04 attributed a Programme IV "3–7 minute" guideline ("effective engagement per module"). Verified against `SANAD_Programme_IV_Master_Research_Report.md`: **no 3–7-minute guideline exists**. Actual Programme IV language:

| Programme IV reference | Source line | Content |
|---|---|---|
| 3–6 minute mobile sessions | L744, L101 | "fatigued ward nurses taking 3–6 minute mobile sessions"; "poor fit for 3–6 min solo break shifts" |
| Single 5-min session | L240, L248 | Adaption frameworks designed for "single 5-min session" |
| Multi-day spacing provisional | L41 | `[1, 3, 7, 21]`-day spacing "provisional / advisory" |

### Corrected interpretation

M4-02's 8-minute estimate is retained as a **pedagogical estimate justified by content and activity structure** (matching + two-pathways scenario + constructed recall across five dimensions). It is **not** described as exceeding an established Programme IV guideline, because no such guideline exists. A design preference or contextual reference (3–6 min, 5 min) is explicitly distinguished from a formal acceptance constraint. The unsupported 3–7-minute attribution is not repeated anywhere in A35.

## 9. Curriculum and Scope Preservation

No Pillar IV curriculum was reopened. No new lessons, activities, or clinical scenarios were authored. No clinical protocol changes were made:

- No autonomous diagnosis, risk calculations, PEP decisions, treatment selection/modification.
- No serological thresholds, clinical follow-up schedules, HBV protocol decisions.
- No substitution for qualified-professional evaluation.
- No persistence, telemetry, points, streaks, timers, badges, certification, or clinical competence claims added.

All four M4 lessons remain unchanged in status:
- `status: 'draft'`
- `publicationEligible: false`
- `category_b`
- `authored_review_pending`
- Excluded from the published-only learner loader (`getPublishableModules` gate requires `status === 'published'`).

F-P2-04 localization defects (`src/localization/index.ts` L3131, L3251, L3816) remain untouched per prior scope exclusion.

## 10. Clinical and Publication Governance

All governance restrictions preserved and confirmed active:

| Gate/Item | Status | Evidence |
|---|---|---|
| G-1 / CR-10 | Active, unresolved | `readiness.ts:1822`, M4-01/M4-02 `blockerIds: ['G-1 / CR-10 & G-2']` |
| G-2 | Active, unresolved | `readiness.ts:1846`, M4-03/M4-04 `blockerIds` include G-2 |
| CR-Q07 | Active, unresolved | `readiness.ts:1846`, M4-03/M4-04 `blockerIds` include CR-Q07 |
| CR-18 | Active | Physician-defined follow-up scope; no SANAD autonomy |
| BARAKETI-DOI-CONFLICT | Resolved | Canonical DOI `10.1016/j.ajic.2026.10.021`; superseded variant deactivated; PMID `42962767`; abstract-level evidence limitations preserved |
| Baraketi PMID/DOI | Abstract-level only | Full text not retrieved; not used to establish schedule |
| Organic Law 2004-63 Art. 23 | Referenced | Confidentiality boundary; not full-text re-verified |
| Decree 2000-1985 Art. 7 | Referenced | Prior A29–A32 evidence, preserved |

No reviewer approval inferred from passing tests. No lesson promoted to `under_clinical_review`, `approved`, or `published`. Formal human clinical, bilingual, nursing-educational/editorial, legal/privacy reviews remain separate governance requirements.

## 11. Exact File Changes and Diff Attribution

A35 changes are confined to the scope; all other working-tree modifications are pre-existing A29–A34 work preserved unchanged.

### A35-specific changes

| File | Change | Lines |
|---|---|---|
| `src/features/academy/learner-progress.ts` | `activityIds` mandatory; guard universally enforced | L112 (interface), L346–356 (impl) |
| `src/features/academy/modules.ts` | `activity-m401-followup-discontinuation-scenario` added to `assessmentActivityIds` | L11527 |
| `src/features/academy/__tests__/learner-progress.test.ts` | Call sites updated to pass `activityIds` | L127–139, L141–156, L158–182, L184–212, L214–228 |
| `src/features/academy/__tests__/academy-progress-tracker.test.ts` | Call sites updated to pass `activityIds` | L94, L95, L117 |
| `src/features/academy/__tests__/ae3-progress-truth.test.tsx` | Call site updated to pass `activityIds` | L274 |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | Call site updated to pass `activityIds` | L771–772 |
| `src/features/academy/__tests__/academy-content.test.ts` | Ungraded list updated for M4-01 traceability consistency | L486–496 |

### Preserved unchanged (pre-existing A29–A34 work)

`src/features/academy/readiness.ts`, `src/features/academy/__tests__/readiness-audit.test.ts`, and the majority of `modules.ts` hunks (Baraketi DOI resolution, `source-decret-2000-1985`, review-scope wording, terminology fixes) are untouched by A35.

`git diff --stat`: 10 files changed; `git diff --check` exit 0.

## 12. Verification Results

Actual results (rerun, not copied):

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors** (exit 0) |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 355 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1814 tests passed, 0 failed** |
| Targeted ESLint | All 8 modified source/test files | **Clean** (exit 0) |
| `git diff --check` | — | **exit 0** |

Test counts are unchanged from A33 (355 Academy / 1814 full); no tests were added or removed by A35 — existing call sites were adapted to the mandatory contract. The 4 A33 regression tests continue to cover the completion invariant under the new mandatory `activityIds` contract.

TypeScript compilation passing with `activityIds` now mandatory confirms **every call site in the repository conforms** — no caller can omit the argument.

## 13. Remaining Risks and Acceptance Decision

### Acceptance criteria (all satisfied)

| Criterion | Status |
|---|---|
| Completion evidence argument mandatory | ✅ `activityIds: string[]` (no `?`) |
| Store cannot persist completion without non-empty, all-correct evidence | ✅ Guard at `learner-progress.ts:346–356` |
| Every call site conforms to new contract | ✅ tsc 0 errors; all 9 call sites pass `activityIds` |
| Regression tests cover invariant and preserve prior semantics | ✅ 4 A33 tests pass; first-attempt immutability, retry chronology, clearSession, ungraded distinction preserved |
| M4-01 assessment traceability complete and internally consistent | ✅ `assessmentActivityIds` includes all 3 linked activities |
| M4-02 eight-minute estimate justified without unsupported guideline attribution | ✅ Corrected in this report; no 3–7-minute claim |
| All four lessons remain draft and unpublished | ✅ Verified in `readiness.ts:1816–1870` |
| Existing worktree changes preserved | ✅ All A29–A34 modifications intact |
| tsc, Academy tests, full tests, ESLint, diff check pass | ✅ All green |
| Exactly one A35 report produced | ✅ This report |

### Remaining risks (governance, not software defects)

- Clinical/editorial publication gates (G-1/CR-10, G-2, CR-Q07, CR-18) remain unresolved — these are named-reviewer governance requirements, outside A35 scope.
- M4-01 `assessmentActivityIds` now includes an ungraded `scenario_branch` activity; the store guard will reject completion for it unless its outcome is `correct` (scenarios are graded `'ungraded'` in the reader), so completion remains blocked for draft M4 lessons regardless.
- Baraketi evidence remains abstract-level only; full text not retrieved.
- No runtime verification performed (source/test-level only; no Android builds).

### Acceptance decision

**All three A34 findings are resolved.** A35 is complete. Pillar IV structural defects F-A34-01, F-A34-02, and F-A34-03 are corrected. All four M4 lessons remain draft and unpublished; clinical/editorial publication gates remain separate governance requirements owned by named reviewers. A35 does not proceed to another batch automatically; A36 is not begun.
