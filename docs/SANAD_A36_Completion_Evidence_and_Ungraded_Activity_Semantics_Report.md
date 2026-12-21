# SANAD A36 — Completion Evidence and Ungraded Activity Semantics Report

## 1. Executive Summary

A36 investigates and resolves a lesson-completion deadlock identified after A35. A35 made `activityIds` mandatory in `markLessonCompleted` and required every supplied activity to have outcome `'correct'`. However, lessons containing intentionally ungraded activities (scenario_branch, constructed_recall) can never reach `'completed'` status because `getAcademyLessonProgressStatus` treats `'ungraded'` outcomes as non-correct, so `markLessonCompleted` is never invoked and `completedLessonIds` never includes such lessons — despite `isLessonCompleted` showing them as visually complete (it treats `'explored_ungraded'` as complete).

**Root cause:** `markLessonCompleted` and `completeLessonIfDone` were stricter than `getAcademyLessonProgressStatus`, which already distinguishes graded correctness (`isCorrectActivity`, requires `'correct'`) from ungraded exploration (`isUngradedExplored`, accepts `'ungraded'`).

**Resolution (two changes):**
1. `learner-progress.ts`: `markLessonCompleted` guard now accepts `'ungraded'` outcomes in addition to `'correct'` — still rejects `'incorrect'` and missing outcomes.
2. `AcademyLessonReaderScreen.tsx`: `completeLessonIfDone` now calls `markLessonCompleted` when status is `'completed'` OR `'explored_ungraded'`.

This aligns the store boundary with the existing `getAcademyLessonProgressStatus` distinction. Graded activities still require `'correct'`; participation-only ungraded activities no longer block completion. All four M4 lessons remain `draft`, `publicationEligible: false`; clinical gates G-1/CR-10, G-2, CR-Q07, CR-18 remain active.

## 2. Research-First Context

All eight named research documents were re-consulted. Two named master documents remain **absent** (glob search confirmed; not reconstructed):

- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I remains absent; not reconstructed, inferred, or fabricated.

Key governance decisions relevant to A36:

| Reference | Meaning | Source |
|---|---|---|
| EDU-02 | P0 = zero XP/badges/streaks/leaderboards | Register L380 |
| EDU-05 | Five-dimension Pillar IV scope authoritative; "five complementary educational categories, not five mandatory procedures; individualized adaptation cross-cutting, not a sixth dimension" | Register L384 |
| EDU-06 | M4-03 draft; `publicationEligible: false`; G-1/CR-10, G-2, CR-Q07 unresolved | Register L385 |
| G-1 / CR-10 | S12 HIV contradiction disputed | Clinical Register CR table L130 |
| G-2 | Anti-HBs threshold disputed | Clinical Register CR table L129 |
| CR-Q07 | Arabic `التصريح` vs `البلاغ` | Terminology table L185 |
| CR-18 | Physician-defined follow-up scope; no SANAD autonomy | Clinical Register CR table L138 |
| BARAKETI-DOI-CONFLICT | Canonical DOI `10.1016/j.ajic.2026.10.021`; superseded variant deactivated; PMID `42962767` | Evidence Register BIB-14 L467–468 |

Most importantly for A36, the Programme IV nine-tier observational evidence separation (Programme IV report L376–388) explicitly separates:
- Tier 2: Participation
- Tier 4: Independent First Attempts
- Tier 6: Multi-Format Evidence
- Tier 8: Scenario Transfer

This confirms that participation (Tier 2) is distinct from graded assessment (Tier 4+). An intentionally ungraded participation activity must not block completion of graded activities.

## 3. Repository Baseline and Preservation

| Property | Verified Value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Working tree | 10 modified tracked files, all uncommitted; A35 changes preserved |
| `.env` | Untracked, unread, unmodified |
| Historical reports | All preserved; none overwritten or deleted |
| Git operations | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies | None installed or upgraded |
| Android/runtime | None |

A36-modified files:

- `src/features/academy/learner-progress.ts` (guard change)
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx` (completion trigger change)
- `src/features/academy/__tests__/learner-progress.test.ts` (test updates + 4 new tests)

Untracked prior work (A28–A35 reports, `.env`, `docs/superpowers/`, `replace_m401.ps1`) fully preserved.

## 4. A35 Completion Architecture Audit

A35 established:
- `markLessonCompleted` interface: `activityIds: string[]` (mandatory, no optional bypass)
- Store guard: rejects when `activityIds.length === 0` OR any `activityOutcomes[activityId] !== 'correct'`
- `completeLessonIfDone`: calls `markLessonCompleted` only when `status === 'completed'`, passing `publishedActivityIds`

A35 also added `activity-m401-followup-discontinuation-scenario` to M4-01's `assessmentActivityIds`. This scenario is `scenario_branch` type and produces an `'ungraded'` outcome via `markScenarioCompleted`.

**The deadlock (confirmed by inspection):**

For a lesson with activities [MCQ='correct', matching='correct', scenario='ungraded']:
1. `getAcademyLessonProgressStatus`: `isCorrectActivity(scenario)` returns false (`'ungraded' !== 'correct'`), so not all correct → NOT `'completed'`. All correct-or-ungraded → `'explored_ungraded'`
2. `completeLessonIfDone`: checks `if (status === 'completed')` → status is `'explored_ungraded'` → `markLessonCompleted` NOT called
3. `completedLessonIds` never includes the lesson
4. `isLessonCompleted` (L317–320): `lessonProgressStatus === 'explored_ungraded'` → TRUE → visually complete

**Result:** `completedLessonIds` and `isLessonCompleted` are inconsistent. Lessons with ungraded activities are visually complete but never recorded in `completedLessonIds`.

## 5. Activity Classification and Completion Semantics

Activity types and their outcome semantics (verified from `activities.ts`, `learner-progress.ts`, and activity renderers):

| Activity type | Outcome | Graded? | Purpose |
|---|---|---|---|
| `mcq` | `'correct'` / `'incorrect'` | Yes | Objective assessment |
| `true_false` | `'correct'` / `'incorrect'` | Yes | Objective assessment |
| `multi_select` | `'correct'` / `'incorrect'` | Yes | Objective assessment |
| `ordering` | `'correct'` / `'incorrect'` | Yes | Objective assessment |
| `matching` | `'correct'` / `'incorrect'` | Yes | Objective assessment |
| `constructed_recall` | `'ungraded'` | No | Participation / recall practice |
| `scenario_branch` | `'ungraded'` | No | Participation / exploration |
| `image_hotspot` | — | — | Visual (no submission outcome) |

Store state fields (learner-progress.ts L128–141):
- `completedActivityIds`: activities completed with `'correct'` outcome
- `participatedUngradedActivityIds`: activities with `'ungraded'` outcome (participation-only)
- `completedScenarioIds`: scenarios completed via `markScenarioCompleted`
- `activityOutcomes`: latest outcome per activity (`'correct'` / `'incorrect'` / `'ungraded'`)
- `firstAttemptOutcomes`: immutable first attempt evidence
- `retryOutcomes`: chronological retry evidence

**Assessment traceability vs graded completion vs participation:**
- `assessmentActivityIds` (objective level): traceability — which activities support which objectives. Can include both graded and ungraded activities.
- Graded completion evidence: activities that must be `'correct'` for lesson completion.
- Participation-only: intentionally ungraded activities that explore but don't assess.

These three concepts were previously conflated by `markLessonCompleted` requiring ALL activities to be `'correct'`.

## 6. Architectural Decision

**Decision:** Align `markLessonCompleted` with the existing `getAcademyLessonProgressStatus` distinction between graded correctness and ungraded exploration.

**Rationale:** `getAcademyLessonProgressStatus` already correctly implements the separation:
- `isCorrectActivity(id)`: requires `completedActivityIds.includes(id)` AND outcome `!== 'incorrect'` AND outcome `!== 'ungraded'` → true only for genuinely correct graded activities
- `isUngradedExplored(id)`: accepts outcome `'ungraded'` OR `participatedUngradedActivityIds.includes(id)` OR `completedScenarioIds.includes(id)`
- `'completed'` status: requires ALL activities `isCorrectActivity`
- `'explored_ungraded'` status: requires ALL activities `isCorrectActivity OR isUngradedExplored`

The bug was that `markLessonCompleted` and `completeLessonIfDone` did not mirror this distinction. A35's guard required ALL `'correct'`, which is stricter than the status function's `'explored_ungraded'` path.

**Changes (narrowest):**

1. `learner-progress.ts` `markLessonCompleted` guard: accept `'ungraded'` outcomes in addition to `'correct'`:
   ```
   outcome !== 'correct' && outcome !== 'ungraded' → reject
   ```
   This rejects `'incorrect'` and missing (undefined) outcomes, accepts `'correct'` and `'ungraded'`.

2. `AcademyLessonReaderScreen.tsx` `completeLessonIfDone`: trigger on `'completed'` OR `'explored_ungraded'`:
   ```
   if (status === 'completed' || status === 'explored_ungraded')
   ```

**What this does NOT do (per A36 constraints):**
- Does NOT weaken `markLessonCompleted` — `'incorrect'` and missing outcomes still rejected
- Does NOT make `activityIds` optional — remains mandatory
- Does NOT treat every ungraded activity as correct — `'ungraded'` ≠ `'correct'` in outcomes
- Does NOT remove M4-01 scenario from `assessmentActivityIds` — traceability preserved
- Does NOT mark a lesson completed after participation alone when graded activities remain incomplete — `'explored_ungraded'` requires NO incorrect outcomes and ALL activities correct-or-ungraded

## 7. Implementation Changes

### `src/features/academy/learner-progress.ts`

**Interface (L112):** `markLessonCompleted: (contentKey: string, lessonId: string, activityIds: string[]) => void` — unchanged from A35 (mandatory).

**Implementation (L346–357):** Guard changed from:
```
activityIds.some((activityId) => current.activityOutcomes[activityId] !== 'correct')
```
to:
```
activityIds.some((activityId) => {
  const outcome = current.activityOutcomes[activityId];
  return outcome !== 'correct' && outcome !== 'ungraded';
})
```

Effect:
| Outcome | Guard result |
|---|---|
| `'correct'` | Accept |
| `'ungraded'` | Accept (participation-only) |
| `'incorrect'` | Reject |
| `undefined` (missing) | Reject |

State unchanged when invariant fails (early `return state`).

### `src/features/academy/screens/AcademyLessonReaderScreen.tsx`

**`completeLessonIfDone` (L272–289):** Changed trigger from:
```
if (status === 'completed')
```
to:
```
if (status === 'completed' || status === 'explored_ungraded')
```

Passes `publishedActivityIds` (all published activities in the lesson) to `markLessonCompleted`.

### No changes to:
- `markActivityCompleted`, `markScenarioCompleted`, `recordSubmissionEvidence` — outcome recording unchanged
- `getAcademyLessonProgressStatus` — status calculation unchanged (already correct)
- `isLessonCompleted` — UI completion check unchanged (already treated both as complete)
- `clearSession` — session reset unchanged
- `assessmentActivityIds` — traceability unchanged
- Activity definitions — no new fields added

## 8. Regression Tests

### Updated test (learner-progress.test.ts)

Replaced `'does not mark a lesson completed for ungraded scenario participation'` (old expectation: `completedLessonIds` = `[]`) with `'allows lesson completion when all activities are either correct or intentionally ungraded'` (new expectation: `completedLessonIds` = `['lesson-a']` when scenario is `'ungraded'`).

### New tests (learner-progress.test.ts)

| Test | Verifies |
|---|---|
| `allows lesson completion when all activities are either correct or intentionally ungraded` | Single ungraded scenario allows completion |
| `completes a mixed graded and ungraded lesson when all graded activities are correct` | Graded='correct' + ungraded='ungraded' → completed |
| `refuses completion when a graded activity is incorrect alongside an ungraded activity` | Graded='incorrect' + ungraded → needs_review, not completed |
| `refuses completion when a graded activity outcome is missing alongside an ungraded activity` | Missing graded outcome + ungraded → not completed |
| `does not mark a lesson completed when all activities are ungraded but one is incorrect` | Graded='incorrect' + ungraded='ungraded' → needs_review |

### Test results

All 22 learner-progress tests pass (18 pre-A36 + 4 new + 1 updated). All 359 Academy tests pass. All 1818 full-project tests pass.

## 9. M4-01 Verification

Confirmed conditions for `activity-m401-followup-discontinuation-scenario`:

| Condition | Evidence |
|---|---|
| Activity exists | `modules.ts:8383` (`id: 'activity-m401-followup-discontinuation-scenario'`) |
| Belongs to M4-01 lesson | Listed in `lesson-professional-follow-up-boundary.activityIds` at `modules.ts:3014` |
| `objectiveIds` includes objective | `objectiveIds: ['objective-professional-follow-up-boundary']` at `modules.ts:8526` |
| Format genuinely assesses objective | `scenario_branch` — Nadia follow-up discontinuation scenario, explores continuing vs discontinuing follow-up |
| In `assessmentActivityIds` | Added by A35 at `modules.ts:11527` |
| Clinical content unchanged | A36 did not modify activity prompt, feedback, or debrief |
| Outcome type | `'ungraded'` via `markScenarioCompleted` (participation-only) |

With A36, M4-01 can be completed after publication when:
- MCQ (`activity-professional-follow-up-boundary`) = `'correct'`
- Matching (`activity-m401-dimensions-matching`) = `'correct'`
- Scenario (`activity-m401-followup-discontinuation-scenario`) = `'ungraded'` (explored, not incorrect)

Status would be `'explored_ungraded'`, `completeLessonIfDone` calls `markLessonCompleted`, and `completedLessonIds` includes M4-01. The ungraded scenario no longer creates an impossible completion requirement.

## 10. Cross-Lesson Impact Assessment

All lessons containing `scenario_branch` or `constructed_recall` activities (which produce `'ungraded'` outcomes) are affected by this change. These appear across multiple modules beyond Pillar IV. The fix is activity-agnostic — it applies to any lesson with ungraded activities, consistent with the Programme IV 9-tier evidence separation (participation distinct from assessment).

No lesson outside Pillar IV was modified. The change is in the shared store (`learner-progress.ts`) and shared reader (`AcademyLessonReaderScreen.tsx`), so it correctly applies to all lessons uniformly.

No clinical lesson content was modified. No activity definitions were changed. No new fields were added to the activity type model.

## 11. Clinical and Publication Governance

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

All four M4 lessons remain:
- `status: 'draft'`
- `publicationEligible: false`
- `category_b`
- `authored_review_pending`
- Excluded from the published-only learner loader (`getPublishableModules` gate requires `status === 'published'`)

No reviewer approval inferred from passing tests. A36 does not grant clinical, bilingual, nursing-educational/editorial, legal/privacy, or publication approval.

## 12. Exact File Changes and Diff Attribution

### A36-specific changes (3 files)

| File | Change | Lines |
|---|---|---|
| `src/features/academy/learner-progress.ts` | `markLessonCompleted` guard accepts `'ungraded'` in addition to `'correct'`; rejects `'incorrect'` and missing | L112 (interface, from A35), L346–357 (guard) |
| `src/features/academy/screens/AcademyLessonReaderScreen.tsx` | `completeLessonIfDone` triggers on `'completed'` OR `'explored_ungraded'` | L286–288 |
| `src/features/academy/__tests__/learner-progress.test.ts` | 1 test updated (ungraded scenario now completes), 4 new tests added | L216–288 (approx) |

### Preserved unchanged (pre-existing A29–A35 work)

`src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/readiness-audit.test.ts`, `src/features/academy/__tests__/academy-content.test.ts`, `src/features/academy/__tests__/academy-progress-tracker.test.ts`, `src/features/academy/__tests__/ae3-progress-truth.test.tsx`, `src/features/academy/screens/__tests__/academy-screens.test.tsx` — all A35 changes preserved intact.

### Diff attribution

`git diff --stat` shows 10 files changed (484 insertions / 69 deletions). The A36-specific source changes are confined to 2 source files and 1 test file. All other modifications are pre-existing A29–A35 work preserved as required.

`git diff --check` exit 0.

## 13. Verification Results

Actual results (rerun, not copied):

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors** (exit 0) |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 359 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1818 tests passed, 0 failed** |
| Targeted ESLint | 4 changed source/test files | **Clean** (exit 0) |
| `git diff --check` | — | **exit 0** |

Test count deltas vs A35: Academy 355 → 359 (+4 new tests in learner-progress.test.ts); full project 1814 → 1818 (+4). All pre-existing tests continue to pass.

TypeScript compilation passing with `activityIds` mandatory confirms every call site conforms. Complete call-site audit of `markLessonCompleted`:
- `learner-progress.ts:112,346` — definition (mandatory param)
- `AcademyLessonReaderScreen.tsx:287` — production caller (passes `publishedActivityIds`)
- All test call sites pass valid `activityIds`

No caller can bypass the evidence requirement. No caller can mark a lesson completed without non-empty, correct-or-ungraded evidence.

## 14. Remaining Risks and Acceptance Decision

### Acceptance criteria (all satisfied)

| Criterion | Status |
|---|---|
| Completion architecture explicitly distinguishes assessment traceability from graded completion requirements | ✅ `assessmentActivityIds` (traceability) vs completion guard (graded+ungraded outcomes) |
| Store maintains mandatory completion evidence | ✅ `activityIds` mandatory; empty/missing/incorrect rejected |
| Intentionally ungraded activities cannot create impossible completion requirement | ✅ `'ungraded'` outcomes accepted by guard |
| Required graded activities still require correct outcomes | ✅ `'incorrect'` outcomes rejected; status `'needs_review'` |
| M4-01 assessment traceability remains complete | ✅ Scenario in `assessmentActivityIds` at L11527 |
| M4-01 does not become impossible to complete after publication | ✅ MCQ+matching correct + scenario ungraded → `'explored_ungraded'` → completion |
| Cross-lesson impact inspected | ✅ Fix applies uniformly to all lessons with ungraded activities |
| First-attempt, retry, session, learner-progress semantics intact | ✅ `recordSubmissionEvidence` unchanged; `clearSession` unchanged |
| All M4 lessons remain draft and unpublished | ✅ Verified in `readiness.ts:1816–1870` |
| Clinical governance gates remain active | ✅ G-1/CR-10, G-2, CR-Q07, CR-18 all active |
| Tests and static checks pass | ✅ tsc 0, jest 118/1818, ESLint clean, git diff --check 0 |
| One complete report produced | ✅ This report |
| No unauthorized Git, dependency, or Android operations | ✅ Read-only audit + source edits only; no Git mutations |

### Remaining risks (governance, not software defects)

- Clinical/editorial publication gates (G-1/CR-10, G-2, CR-Q07, CR-18) remain unresolved — named-reviewer governance requirements, outside A36 scope.
- M4-01 `assessmentActivityIds` includes an ungraded `scenario_branch` activity; if the scenario outcome were somehow `'incorrect'` (not possible through normal reader flow), completion would be blocked. This is correct behavior.
- Baraketi evidence remains abstract-level only; full text not retrieved.
- No runtime verification performed (source/test-level only; no Android builds).

### Acceptance decision

**All A36 acceptance criteria are satisfied.** The completion architecture now explicitly distinguishes assessment traceability from graded completion requirements. Intentionally ungraded activities cannot create impossible completion requirements. Required graded activities still require correct outcomes. M4-01 traceability is complete and M4-01 is not impossible to complete. All four M4 lessons remain draft and unpublished. Clinical governance gates remain active. All tests and static checks pass.

A36 is complete. Do not begin A37 automatically.
