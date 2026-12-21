# SANAD A37 — Completion Evidence Classification and Store Invariant Report

## 1. Executive Summary

A37 performs a focused architectural correction following A36. A36 resolved the lesson-completion deadlock by allowing `markLessonCompleted` to accept both `correct` and `ungraded` outcomes and by triggering completion for both `completed` and `explored_ungraded` statuses. A36's behaviour is legitimate and preserved, but A37 identifies and closes a remaining weakness: the store accepted `ungraded` for every activity ID supplied to `markLessonCompleted`, without independently knowing whether that activity is intentionally ungraded or requires a correct graded outcome.

**Root cause:** The store boundary did not enforce the distinction between graded completion evidence and participation-only evidence. A caller could supply a graded activity with an `'ungraded'` outcome and have it accepted as satisfying completion.

**Resolution (three changes):**
1. `activities.ts`: added `isGradedActivityType()` — classifies `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `image_hotspot` as graded (require `'correct'`); `constructed_recall`, `scenario_branch` as participation-only (require ungraded participation).
2. `learner-progress.ts`: `markLessonCompleted` now takes two arrays — `gradedActivityIds` (each must have outcome `'correct'`) and `participationActivityIds` (each must have recorded ungraded participation). Empty evidence, incorrect outcomes, missing outcomes, ungraded outcomes for graded activities, and non-participated participation activities are all rejected. Invalid attempts leave state unchanged.
3. `AcademyLessonReaderScreen.tsx`: splits `publishedActivityIds` into graded and participation arrays using `isGradedActivityType` and passes both to `markLessonCompleted`.

All three A37 acceptance dimensions are satisfied: the store independently enforces the graded/participation distinction, A36's legitimate behaviour (lessons with ungraded participation remain completable) is preserved, and all four M4 lessons remain `draft`, `publicationEligible: false`. Clinical gates G-1/CR-10, G-2, CR-Q07, CR-18 remain active.

## 2. Research-First Context

All eight named research documents were re-consulted. Two named master documents remain **absent** (glob search confirmed; not reconstructed):

- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I remains absent; not reconstructed, inferred, or fabricated.

Key governance decisions relevant to A37:

| Reference | Meaning | Source |
|---|---|---|
| EDU-02 | P0 = zero XP/badges/streaks/leaderboards | Register L380 |
| EDU-05 | Five-dimension Pillar IV scope authoritative; five complementary educational categories, not five mandatory procedures; individualized adaptation cross-cutting | Register L384 |
| EDU-06 | M4-03 draft; `publicationEligible: false`; G-1/CR-10, G-2, CR-Q07 unresolved | Register L385 |
| G-1 / CR-10 | S12 HIV serology disputed | Clinical Register CR table L130 |
| G-2 | Anti-HBs threshold disputed | Clinical Register CR table L129 |
| CR-Q07 | Arabic `التصريح` vs `البلاغ` | Terminology table L185 |
| CR-18 | Physician-defined follow-up scope; no SANAD autonomy | Clinical Register CR table L138 |
| BARAKETI-DOI-CONFLICT | Canonical DOI `10.1016/j.ajic.2026.10.021`; superseded variant deactivated; PMID `42962767` | Evidence Register BIB-14 L467–468 |

The Programme IV nine-tier observational evidence separation (Programme IV report L376–388) explicitly separates participation (Tier 2) from independent first attempts (Tier 4) and multi-format evidence (Tier 6). This confirms participation is distinct from graded assessment — the foundation of A37's classification.

## 3. Repository Baseline and Preservation

| Property | Verified Value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Working tree | 11 modified tracked files, all uncommitted; A35/A36 changes preserved |
| `.env` | Untracked, unread, unmodified |
| Historical reports | All preserved; none overwritten or deleted |
| Git operations | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies | None installed or upgraded |
| Android/runtime | None |

A37-modified files:

- `src/features/academy/activities.ts` (added `isGradedActivityType`)
- `src/features/academy/learner-progress.ts` (store-level invariant)
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx` (graded/participation split)
- `src/features/academy/__tests__/learner-progress.test.ts` (test updates + 4 adversarial tests)
- `src/features/academy/__tests__/academy-progress-tracker.test.ts` (call-site update)
- `src/features/academy/__tests__/ae3-progress-truth.test.tsx` (call-site update)
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` (call-site update)

Untracked prior work (A28–A36 reports, `.env`, `docs/superpowers/`, `replace_m401.ps1`) fully preserved.

## 4. A36 Architecture Audit

A36 established:
- `markLessonCompleted` interface: `activityIds: string[]` (mandatory, no optional bypass)
- Store guard: accepts `'correct'` OR `'ungraded'` for every supplied activity; rejects `'incorrect'` and missing
- `completeLessonIfDone`: triggers on `status === 'completed'` OR `status === 'explored_ungraded'`, passing all `publishedActivityIds`

**The remaining weakness (confirmed by inspection):** The store treated `'ungraded'` as satisfying *any* activity in the list, without knowing whether that activity required graded correctness. Concretely:

| Adversarial scenario | A36 behaviour | A37 fix |
|---|---|---|
| Graded activity with `'ungraded'` outcome supplied as completion evidence | Accepted (ungraded !== incorrect) | Rejected (graded requires `'correct'`) |
| Graded activity with missing outcome supplied | Rejected (undefined !== correct/ungraded) | Still rejected |
| Participation activity with no recorded participation supplied | Accepted if outcome happened to be 'ungraded' | Rejected (must be in `participatedUngradedActivityIds`) |
| Graded-correct activity passed as participation evidence | Accepted | Rejected (participation requires `participatedUngradedActivityIds` membership) |
| Empty evidence list | Rejected | Still rejected |

The store could not distinguish graded from participation-only evidence. A37 closes this gap.

## 5. Activity Classification

The activity type model (`src/features/academy/activities.ts`) defines eight types:

| Type | Has correctness field? | Classification | Example usage |
|---|---|---|---|
| `mcq` | `correctOptionId` | Graded | M4-01 `activity-professional-follow-up-boundary` |
| `true_false` | `correctAnswer` | Graded | Synthetic test fixtures |
| `multi_select` | `correctOptionIds` | Graded | M4-03 `activity-m403-results-comparison` |
| `ordering` | `correctOrder` | Graded | — |
| `matching` | `correctPairs` | Graded | M4-01 `activity-m401-dimensions-matching` |
| `image_hotspot` | `correctTargetIds` | Graded | M2/M3 image hotspot activities |
| `constructed_recall` | None (modelAnswer only) | Participation-only | M4-02 `activity-m402-constructed-recall` |
| `scenario_branch` | None (terminal debrief only) | Participation-only | M4-01 `activity-m401-followup-discontinuation-scenario` |

**Classification rule (new `isGradedActivityType` in `activities.ts`):** graded = `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `image_hotspot`; participation-only = `constructed_recall`, `scenario_branch`.

This derivation is unambiguous and type-based — no new activity field was needed, consistent with A37's directive to avoid unnecessary abstractions. The existing `type` field already expresses the required semantics.

## 6. Architectural Decision

**Decision:** Represent three distinct concepts explicitly at the store boundary:

| Concept | Store representation | Required state |
|---|---|---|
| A. Objective assessment traceability | `assessmentActivityIds` (objective level, unchanged) | Traceability only; not completion policy |
| B. Graded completion requirements | `gradedActivityIds` array argument | Outcome `'correct'` for every ID |
| C. Participation-only completion | `participationActivityIds` array argument | Recorded in `participatedUngradedActivityIds` for every ID |

**Mandatory store invariant** — `markLessonCompleted` rejects (state unchanged) when:
1. Both arrays empty (no evidence);
2. Any `gradedActivityIds` activity has `activityOutcomes[id] !== 'correct'` (covers incorrect, ungraded, missing);
3. Any `participationActivityIds` activity is not in `participatedUngradedActivityIds` (covers missing participation).

Only when all required activities satisfy their respective state does the store add the lesson to `completedLessonIds`.

**What this does NOT do (per A37 constraints):**
- Does NOT weaken `markLessonCompleted` — `'incorrect'` and missing outcomes still rejected;
- Does NOT make `activityIds` optional — two mandatory arrays;
- Does NOT treat every ungraded activity as correct — `'ungraded'` ≠ `'correct'` for graded activities;
- Does NOT remove M4-01 scenario from `assessmentActivityIds` — traceability preserved;
- Does NOT mark a lesson completed after participation alone when graded activities remain incomplete.

**A36 behaviour preserved:** lessons containing intentionally ungraded participation activities remain completable when all actual requirements (graded correct + participation recorded) are satisfied.

## 7. Store-Level Invariant

The guard in `learner-progress.ts` (L351–357):

```ts
const requiredActivityIds = [...gradedActivityIds, ...participationActivityIds];
if (
  requiredActivityIds.length === 0 ||
    gradedActivityIds.some((activityId) => current.activityOutcomes[activityId] !== 'correct') ||
    participationActivityIds.some(
      (activityId) => !current.participatedUngradedActivityIds.includes(activityId),
    )
) {
  return state;
}
```

Behaviour matrix:

| Graded activity outcome | Participation activity state | Guard result |
|---|---|---|
| `'correct'` | participated | Accept |
| `'correct'` | not participated | Reject (participation missing) |
| `'incorrect'` | participated | Reject (graded incorrect) |
| `'ungraded'` | participated | Reject (graded not correct) |
| `undefined` (missing) | any | Reject (graded missing) |
| any | not participated | Reject (participation missing) |

State is unchanged on rejection (early `return state`); only valid attempts add to `completedLessonIds`.

The store no longer relies exclusively on the reader to enforce the distinction — the invariant is enforced at the store boundary regardless of caller.

## 8. Reader and Status Consistency

`AcademyLessonReaderScreen.tsx` `completeLessonIfDone` (L282–302) now:
1. Computes `publishedActivityIds` (published activities in the lesson) — unchanged;
2. Splits them into `gradedActivityIds` and `participationActivityIds` using `isGradedActivityType`;
3. Passes both arrays to `markLessonCompleted`.

`getAcademyLessonProgressStatus` is unchanged — it already correctly distinguishes `isCorrectActivity` (requires `'correct'`) from `isUngradedExplored` (accepts `'ungraded'`).

**Consistency guaranteed:**
- Reader derives completion requirements from the same type-based policy as the store;
- `completed` and `explored_ungraded` retain their existing semantics;
- Persisted completion state (`completedLessonIds`) is only set when the store invariant passes;
- No lesson is visually completed (`isLessonCompleted` treats both statuses as complete) while its persisted state contradicts the policy — because `markLessonCompleted` is only invoked after the guard passes;
- Retry and first-attempt evidence remain distinct (`recordSubmissionEvidence` unchanged);
- Session-only progress remains intact (`clearSession` unchanged).

## 9. Regression Tests

### Updated tests (learner-progress.test.ts)

All `markLessonCompleted` call sites updated to pass two arrays:

| Test | Before | After |
|---|---|---|
| records lesson completion idempotently | `markLessonCompleted(key, 'lesson-a', ['activity-a'])` | `markLessonCompleted(key, 'lesson-a', ['activity-a'], [])` |
| refuses ... lacks all-correct outcomes | `['activity-a']` → `['activity-a'], []` | `['activity-a'], []` |
| marks completed first attempt | `['activity-a', 'activity-b']` | `['activity-a', 'activity-b'], []` |
| incorrect-then-correct retry | `['activity-a']` ×2 | `['activity-a'], []` ×2 |
| ungraded scenario completes | `['scenario-a']` | `[], ['scenario-a']` |
| mixed graded + ungraded (4 tests) | `['activity-graded', 'scenario-ungraded']` | `['activity-graded'], ['scenario-ungraded']` |

### New adversarial tests (learner-progress.test.ts, +4 tests)

| Test | Verifies |
|---|---|
| refuses completion when a graded activity has an ungraded outcome | `'ungraded'` cannot satisfy graded requirement |
| refuses completion when a graded activity has no recorded outcome | missing outcome rejected |
| refuses completion when a participation activity has no recorded participation | missing participation rejected |
| refuses to satisfy a participation requirement with a graded-correct activity | graded evidence cannot substitute for participation |

### Updated call sites (other test files)

- `academy-progress-tracker.test.ts`: activity-published is graded → `['activity-published'], []`
- `ae3-progress-truth.test.tsx`: activity-active-retrieval is `mcq` (graded) → `['activity-active-retrieval'], []`
- `academy-screens.test.tsx`: activity-hidden-answer is `mcq` (graded) → `['activity-hidden-answer'], []`

**Test results:** learner-progress 26 tests pass (22 pre-A37 + 4 adversarial); Academy 24 suites / 363 tests; full project 118 suites / 1822 tests. No tests deleted or weakened.

## 10. M4-01 Verification

Confirmed conditions for `activity-m401-followup-discontinuation-scenario`:

| Condition | Evidence |
|---|---|
| Activity exists | `modules.ts:8383` (`id: 'activity-m401-followup-discontinuation-scenario'`) |
| Belongs to M4-01 lesson | Listed in `lesson-professional-follow-up-boundary.activityIds` at `modules.ts:3014` |
| `objectiveIds` includes objective | `objectiveIds: ['objective-professional-follow-up-boundary']` at `modules.ts:8526` |
| Format genuinely assesses objective | `scenario_branch` — Nadia follow-up discontinuation scenario |
| In `assessmentActivityIds` | Added by A35 at `modules.ts:11527`, preserved by A37 |
| Clinical content unchanged | A37 did not modify activity prompt, feedback, or debrief |
| Classification | `scenario_branch` → participation-only → requires ungraded participation |

With A37, M4-01 can be completed after publication when:
- MCQ (`activity-professional-follow-up-boundary`) = `'correct'` → graded requirement satisfied;
- Matching (`activity-m401-dimensions-matching`) = `'correct'` → graded requirement satisfied;
- Scenario (`activity-m401-followup-discontinuation-scenario`) = participated ungraded → participation requirement satisfied.

Status would be `'explored_ungraded'`, `completeLessonIfDone` calls `markLessonCompleted` with `gradedActivityIds=[mcq, matching]` and `participationActivityIds=[scenario]`, and `completedLessonIds` includes M4-01. The ungraded scenario no longer creates an impossible completion requirement, while the two graded MCQ/matching activities still require `'correct'` outcomes.

## 11. Cross-Lesson Impact

All lessons containing `scenario_branch` or `constructed_recall` activities (participation-only) are correctly handled — their ungraded participation satisfies the participation requirement rather than blocking completion. All lessons containing `mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `image_hotspot` (graded) require `'correct'` outcomes.

The fix is activity-agnostic and type-based, applied uniformly via `isGradedActivityType` in the shared store and reader. No lesson outside Pillar IV was modified. No clinical lesson content, activity definitions (beyond the added helper), or review packages were changed. `image_hotspot` activities (3 in modules.ts at L4655, L4730, L4790) are correctly classified as graded.

`markLessonCompleted` call-site audit (all sites now conform to two-array contract — tsc confirms):

| File | Line(s) | Graded | Participation |
|---|---|---|---|
| `learner-progress.ts` | 112, 351 | interface + impl | — |
| `AcademyLessonReaderScreen.tsx` | 295 | derived per activity type | derived per activity type |
| `learner-progress.test.ts` | 131–292 | various | various |
| `academy-progress-tracker.test.ts` | 94, 95, 117 | `['activity-published'], []` | — |
| `ae3-progress-truth.test.tsx` | 274 | `['activity-active-retrieval'], []` | — |
| `academy-screens.test.tsx` | 772 | `['activity-hidden-answer'], []` | — |

## 12. Clinical and Publication Governance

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

No reviewer approval inferred from passing tests. A37 does not grant clinical, bilingual, nursing-educational/editorial, legal/privacy, or publication approval.

## 13. Exact File Changes and Diff Attribution

### A37-specific changes

| File | Change | Lines |
|---|---|---|
| `src/features/academy/activities.ts` | Added `isGradedActivityType` helper + `gradedActivityTypes` set | L162–175 |
| `src/features/academy/learner-progress.ts` | `markLessonCompleted` two-array interface + store invariant guard | L112–116, L351–357 |
| `src/features/academy/screens/AcademyLessonReaderScreen.tsx` | Split publishedActivityIds into graded/participation; import helper | L34, L282–302 |
| `src/features/academy/__tests__/learner-progress.test.ts` | Call-site updates + 4 adversarial tests | L131–304 |
| `src/features/academy/__tests__/academy-progress-tracker.test.ts` | Call-site updates | L94, L95, L117 |
| `src/features/academy/__tests__/ae3-progress-truth.test.tsx` | Call-site update | L274 |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | Call-site update | L772 |

### Preserved unchanged (pre-existing A29–A36 work)

`src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/readiness-audit.test.ts`, `src/features/academy/__tests__/academy-content.test.ts`, and the majority of `learner-progress.ts`/`modules.ts` hunks — all A29–A36 changes preserved intact.

`git diff --stat`: 11 files changed; `git diff --check` exit 0.

## 14. Verification Results

Actual results (rerun, not copied):

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors** (exit 0) |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 363 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1822 tests passed, 0 failed** |
| Targeted ESLint | All 7 changed source/test files | **Clean** (exit 0) |
| `git diff --check` | — | **exit 0** |

Test count deltas vs A36: Academy 359 → 363 (+4 adversarial tests in `learner-progress.test.ts`); full project 1818 → 1822 (+4). All pre-existing tests continue to pass.

TypeScript compilation passing with the new two-array `markLessonCompleted` signature confirms every call site in the repository conforms — no caller can pass a single array or omit required evidence arrays.

## 15. Remaining Risks and Acceptance Decision

### Acceptance criteria (all satisfied)

| Criterion | Status |
|---|---|
| Completion architecture explicitly distinguishes assessment traceability from graded completion requirements | ✅ `assessmentActivityIds` (traceability) vs `gradedActivityIds`/`participationActivityIds` (completion) |
| Store maintains mandatory completion evidence | ✅ Both arrays mandatory; empty rejected |
| Intentionally ungraded activities cannot create impossible completion requirement | ✅ Participation-only activities require participation, not `'correct'` |
| Required graded activities still require correct outcomes | ✅ `'incorrect'`, `'ungraded'`, missing all rejected for graded |
| M4-01 assessment traceability remains complete | ✅ Scenario in `assessmentActivityIds` at L11527 |
| M4-01 does not become impossible to complete after publication | ✅ MCQ+matching correct + scenario participated → completion |
| Cross-lesson impact inspected | ✅ Fix applies uniformly via `isGradedActivityType` |
| First-attempt, retry, session, learner-progress semantics intact | ✅ `recordSubmissionEvidence` unchanged; `clearSession` unchanged |
| All M4 lessons remain draft and unpublished | ✅ Verified in `readiness.ts:1816–1870` |
| Clinical governance gates remain active | ✅ G-1/CR-10, G-2, CR-Q07, CR-18 all active |
| Tests and static checks pass | ✅ tsc 0, jest 118/1822, ESLint clean, git diff --check 0 |
| One complete report produced | ✅ This report |
| No unauthorized Git, dependency, or Android operations | ✅ Read-only audit + source edits only; no Git mutations |

### Remaining risks (governance, not software defects)

- Clinical/editorial publication gates (G-1/CR-10, G-2, CR-Q07, CR-18) remain unresolved — named-reviewer governance requirements, outside A37 scope.
- Baraketi evidence remains abstract-level only; full text not retrieved.
- No runtime verification performed (source/test-level only; no Android builds).
- The reader is responsible for passing the complete, correct graded/participation split; the store enforces that everything passed is satisfied but cannot independently know if the reader omitted a required activity. This is mitigated by the reader deriving the split directly from `packForProgress?.activities` (authoritative pack data).

### Acceptance decision

**All A37 acceptance criteria are satisfied.** The store-level invariant now independently enforces the distinction between graded completion evidence and participation-only evidence. Intentionally ungraded activities cannot create impossible completion requirements. Required graded activities still require correct outcomes. M4-01 traceability is complete and M4-01 is not impossible to complete. All four M4 lessons remain draft and unpublished. Clinical governance gates remain active. All tests and static checks pass.

A37 is complete. Do not begin A38 automatically.
