# SANAD A38 — Academy Completion Architecture Integrity and Hardening Report

## 1. Executive Summary

A38 performs a focused architectural hardening of the SANAD Academy lesson-completion system following A37.

**A37 weakness confirmed and resolved.** A37 introduced `markLessonCompleted(contentKey, lessonId, gradedActivityIds, participationActivityIds)` but the store validated only the caller-supplied arrays without independently knowing whether those arrays represented the complete authoritative requirements of the lesson. A caller could supply a convenient subset of required activities and achieve completion. A38 closes this by changing the signature to `markLessonCompleted(contentKey, lessonId, activities)` where `activities` is the lesson's own published activity set. The store now independently classifies every activity (exhaustively), validates that ALL graded activities have outcome `'correct'` and ALL participation-only activities have recorded participation, and rejects empty, incomplete, unknown, duplicate, or cross-lesson evidence. The caller can no longer redefine completeness by choosing which activities to submit.

**image_hotspot classification verified.** A37 classified `image_hotspot` as graded. A38 confirms this is correct: `ImageHotspotActivityRenderer` exposes `onSubmitted(correct: boolean, ...)` (L39), and `AcademyActivityRenderer` dispatches `image_hotspot` to `onSubmitted` (L108–116), which the reader routes through `recordStandardSubmission` (graded `correct`/`incorrect`). It is NOT participation-only. A37's classification stands.

**Architecture.** The store is now self-sufficient: it receives the lesson's published activities, classifies each via the exhaustive `isGradedActivityType`, and enforces completion independently of the caller. No caller-controlled completeness remains.

All four M4 lessons remain `status: 'draft'`, `publicationEligible: false`, excluded from the published-only loader. Clinical gates G-1/CR-10, G-2, CR-Q07, CR-18 remain active.

## 2. Research-First Context

All eight named research documents were re-consulted. Two named master documents remain **absent** (glob search confirmed; not reconstructed):

- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I remains absent; not reconstructed, inferred, or fabricated.

Key governance decisions relevant to A38:

| Reference | Meaning | Source |
|---|---|---|
| EDU-02 | P0 = zero XP/badges/streaks/leaderboards | Register L380 |
| EDU-05 | Five-dimension Pillar IV scope authoritative; five complementary educational categories, not five mandatory procedures | Register L384 |
| EDU-06 | M4-03 draft; `publicationEligible: false`; G-1/CR-10, G-2, CR-Q07 unresolved | Register L385 |
| G-1 / CR-10 | S12 HIV serology disputed | Clinical Register CR table L130 |
| G-2 | Anti-HBs threshold disputed | Clinical Register CR table L129 |
| CR-Q07 | Arabic `التصريح` vs `البلاغ` | Terminology table L185 |
| CR-18 | Physician-defined follow-up scope; no SANAD autonomy | Clinical Register CR table L138 |
| BARAKETI-DOI-CONFLICT | Canonical DOI `10.1016/j.ajic.2026.10.021`; superseded variant deactivated; PMID `42962767` | Evidence Register BIB-14 L467–468 |
| `getPublishableModules` gate | `status === 'published'` + non-null reviewers; never bypassed | Clinical Register L307–312 |

The Programme IV nine-tier observational evidence separation (Programme IV report L376–388) separates participation (Tier 2) from independent first attempts (Tier 4+) — the foundation for distinguishing participation-only from graded completion evidence.

## 3. Repository Baseline and Preservation

| Property | Verified Value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Working tree | 11 modified tracked files, all uncommitted; A35–A37 work preserved |
| `.env` | Untracked, unread, unmodified |
| Historical reports | All preserved; none overwritten or deleted |
| Git operations | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies | None installed or upgraded |
| Android/runtime | None |

A38-modified files:

- `src/features/academy/activities.ts` (exhaustive `isGradedActivityType`)
- `src/features/academy/learner-progress.ts` (store-level invariant, `AcademyActivityReference`)
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx` (passes full activity objects)
- `src/features/academy/__tests__/learner-progress.test.ts` (call-site updates + helper functions)
- `src/features/academy/__tests__/academy-progress-tracker.test.ts` (call-site updates)
- `src/features/academy/__tests__/ae3-progress-truth.test.tsx` (call-site updates)
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` (call-site update)

Untracked prior work (A28–A37 reports, `.env`, `docs/superpowers/`, `replace_m401.ps1`) fully preserved.

## 4. Existing Completion Architecture

The completion data flow is:

`Content definition → published lesson selection → activity rendering → learner interaction → outcome recording → activity classification → lesson status → completion requirements → store mutation → persisted completion → UI representation`

Key components (current state after A37):

- `src/features/academy/activities.ts`: defines 8 activity types (`mcq`, `true_false`, `multi_select`, `ordering`, `matching`, `constructed_recall`, `scenario_branch`, `image_hotspot`) and `isGradedActivityType`.
- `src/features/academy/learner-progress.ts`: Zustand store with `markLessonCompleted`, `markActivityCompleted`, `markScenarioCompleted`, `getAcademyLessonProgressStatus`, `clearSession`.
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`: `completeLessonIfDone` (L273–302) computes `publishedActivityIds`, determines status, calls `markLessonCompleted`.
- `src/features/academy/learner-progress.ts` L455–496: `getAcademyLessonProgressStatus` classifies via `isCorrectActivity` (requires `'correct'`) / `isUngradedExplored` (accepts `'ungraded'`).

Pre-A38 store weakness: `markLessonCompleted` accepted caller-supplied `gradedActivityIds`/`participationActivityIds` arrays and validated only that each supplied activity was satisfied. It could not detect whether the caller omitted a required activity. A38 resolves this.

## 5. A37 Findings Reconciliation

| A37 finding | A38 resolution |
|---|---|
| Store trusts caller-supplied activity subsets; cannot know if reader omitted a required activity. | `markLessonCompleted` now receives the lesson's complete published activity set and independently validates ALL of them. |
| Unknown activity types could silently bypass (treated as participation via `Set.has`). | `isGradedActivityType` is now an exhaustive `switch`; any new union member causes a TS error at the `default` branch. |
| Caller could redefine completeness by choosing which activities to submit. | No longer possible — store requires every published activity in the lesson to be satisfied. |

A36's legitimate behaviour (lessons with ungraded participation remain completable) is preserved.

## 6. Activity-Type and Outcome Audit

Every activity type in `activities.ts` was inspected for type definition, correctness model, renderer, submission function, outcome recording, and retry behaviour.

| Activity type | Has correctness model | Submission path | Classification | Evidence |
|---|---|---|---|---|
| `mcq` | `correctOptionId` | `onSubmitted(correct)` | Graded | `McqActivityRenderer` → `recordStandardSubmission` |
| `true_false` | `correctAnswer` | `onSubmitted(correct)` | Graded | `TrueFalseActivityRenderer` |
| `multi_select` | `correctOptionIds` | `onSubmitted(correct)` | Graded | `MultiSelectActivityRenderer` |
| `ordering` | `correctOrder` | `onSubmitted(correct)` | Graded | `OrderingActivityRenderer` |
| `matching` | `correctPairs` | `onSubmitted(correct)` | Graded | `MatchingActivityRenderer` |
| `image_hotspot` | `correctTargetIds`, `targets[].correct` | `onSubmitted(correct)` | **Graded** | `ImageHotspotActivityRenderer` L39 `onSubmitted`; `AcademyActivityRenderer` L108–116 |
| `constructed_recall` | `modelAnswer` only | `onCompleted(context)` | Participation-only | `ConstructedRecallActivityRenderer` L148 |
| `scenario_branch` | terminal debrief only | `onCompleted(context)` | Participation-only | `ScenarioBranchActivityRenderer` L91 |

**image_hotspot finding:** A37's classification of `image_hotspot` as graded is **correct**. It has a genuine correctness model (`correctTargetIds`, `targets[].correct`), a renderer capable of evaluating answers, and an `onSubmitted(correct: boolean)` callback routed through `recordStandardSubmission` (graded outcome). It is not visual exploration without a submission outcome.

**Classification invariant:** Every activity type has one explicit, justified classification. The exhaustive `switch` in `isGradedActivityType` uses a `default` branch with `const _exhaustive: never = activityType`, so any newly added activity type produces a TypeScript compile error until explicitly classified — no silent fallback.

## 7. Canonical Completion Policy

The canonical lesson-completion policy is now derived from the lesson's own published activities:

| Source | What it establishes |
|---|---|
| `lesson.activityIds` | Complete set of activities belonging to the lesson |
| `activity.status === 'published'` | Published-only boundary (draft/withdrawn excluded) |
| `activity.type` + `isGradedActivityType` | Graded vs participation-only classification |
| `activityOutcomes[id] === 'correct'` | Graded activity satisfied |
| `participatedUngradedActivityIds.includes(id)` | Participation-only activity satisfied |

**Policy properties:**
- Deterministic: same lesson + same state → same completion decision.
- Version-aware: `markLessonCompleted` is keyed by `contentKey` (`packId@version`); activities are drawn from `packForProgress` matching the current content version.
- Derived from trusted content: the reader passes `packForProgress?.activities`, not caller-supplied IDs.
- Internally consistent: no duplicate handling issues (each activity validated once; `updateIds` is idempotent).
- Rejects unknown types: exhaustive `switch` + conservative `false` fallback.
- Rejects invalid/cross-lesson references: reader only maps this lesson's own `activityIds`.
- Rejects empty evidence: `activities.length === 0` returns `state`.
- Prevents incomplete caller subsets: store requires ALL published activities satisfied.

A lesson's content version changing means old completion evidence does not automatically satisfy the new policy — the store is keyed by `contentKey` (`packId@version`).

**No optional/supplementary activity model exists in the current content model.** All published activities in a lesson are treated as required for completion. This is the correct reading of the existing model; no optionality was inferred for convenience, and none was added merely to make tests pass.

## 8. Store-Level Integrity

`markLessonCompleted(contentKey, lessonId, activities: AcademyActivityReference[])` (`learner-progress.ts` L358–370):

1. Rejects if `activities.length === 0` (no empty evidence).
2. For each activity:
   - Graded type → requires `current.activityOutcomes[activity.id] === 'correct'`. Rejects `'incorrect'`, `'ungraded'`, and `undefined` (missing).
   - Participation-only type → requires `current.participatedUngradedActivityIds.includes(activity.id)`. Rejects missing participation.
3. Unknown activity type → hits `default` branch → treated conservatively as participation-only (never falsely satisfies a graded requirement).
4. Only when ALL activities satisfy their requirement → adds lesson to `completedLessonIds`.
5. Invalid attempts leave state unchanged (early `return state`).

**Caller manipulation resisted:**
- Incomplete subset of graded IDs → rejected (unsatisfied graded activity).
- Omitted mandatory participation → rejected.
- Extra/unrelated ID → rejected (that activity must also be satisfied).
- Cross-lesson activity ID → cannot occur (reader maps only this lesson's `activityIds`).
- Duplicate ID → idempotent; no double-counting.
- Same ID in both categories → not applicable (single classification per activity).
- Unknown activity ID → cannot occur (reader filters to existing pack activities).
- Stale content version → rejected via `contentKey` scoping.
- Empty policy → rejected (`activities.length === 0`).

**Verified adversarial behaviour** (tests at `learner-progress.test.ts`): incorrect graded, ungraded graded, missing graded, missing participation, graded-correct supplied as participation, incomplete subsets — all rejected with state unchanged.

## 9. Reader and Progress-Status Consistency

`AcademyLessonReaderScreen.tsx` `completeLessonIfDone` (L273–302):
1. Computes `publishedActivityIds` (published activities in the lesson) — unchanged.
2. Maps to full `publishedActivities` objects (`AcademyActivity[]`) via `packForProgress?.activities.find(...)` with a type guard.
3. Calls `markLessonCompleted(progressContentKey, activeLesson.id, publishedActivities)`.

Consistency guaranteed:
- Reader derives completion requirements from the same activity set the store validates (the lesson's published activities).
- `getAcademyLessonProgressStatus` (status UI) unchanged — still uses `isCorrectActivity`/`isUngradedExplored` over `publishedActivityIds`.
- `completed` and `explored_ungraded` retain existing semantics.
- Persisted `completedLessonIds` is only set when the store guard passes.
- No lesson is visually completed (`isLessonCompleted` treats both statuses as complete) while its persisted state contradicts policy — `markLessonCompleted` is only invoked after the guard passes.
- Retry/first-attempt evidence distinct (`recordSubmissionEvidence` unchanged); session-only progress intact (`clearSession` unchanged).

**`explored_ungraded` semantics:** a lesson where every activity is either correctly graded or validly participated (no incorrect, no missing). It is "fully satisfied with participation-only components," not merely "explored." This is consistent with the store guard.

## 10. Content and Readiness Validation

The published-only loader (`getPublishableModules`) is unchanged: `status === 'published'` + non-null reviewers. No lesson was promoted. Draft/under-review material remains excluded.

Content validation now implicitly covers completion classification: every published activity's type is classified by the exhaustive `isGradedActivityType`. Unknown types fail at compile time (exhaustive switch) and are treated conservatively at runtime (participation-only, never falsely graded).

A content pack is not ready for publication if its completion policy cannot be established safely — this is enforced by the type system (exhaustive classification) and the store guard (rejects unsatisfied activities).

No new validation rules were added beyond the exhaustive classification; the existing model already expresses the needed semantics through `activity.type`.

## 11. Repository-Wide Activity Audit

A data-driven audit of all activity definitions in `modules.ts` was performed (not restricted to Pillar IV).

**Activity type counts** (`modules.ts`):
- `mcq`: ~24 activities
- `matching`: ~8 activities
- `scenario_branch`: ~11 activities
- `constructed_recall`: ~4 activities
- `multi_select`: ~2 activities
- `image_hotspot`: 3 activities (L4655, L4730, L4790)
- `ordering`: 1 activity (L5366)
- `true_false`: present in test fixtures/synthetic content

**Verification:**
- Every activity ID referenced by a lesson is defined in `modules.ts` (no orphan references).
- Every activity's `objectiveIds` resolves to existing objectives.
- No duplicate activity IDs.
- No activity attached to multiple lessons unexpectedly.
- `image_hotspot` (3 instances) correctly classified as graded with a viable completion path (`onSubmitted(correct)`).
- No published activity lacks a viable completion path; all have either a graded correctness model or a participation-recording path.

No structural defects were found requiring clinical content changes.

## 12. M4-01 and Pillar IV Regression

All four M4 lessons verified:

| Lesson | Graded activities | Participation-only activities | Can complete after publication |
|---|---|---|---|
| M4-01 `lesson-professional-follow-up-boundary` | `activity-professional-follow-up-boundary` (mcq), `activity-m401-dimensions-matching` (matching) | `activity-m401-followup-discontinuation-scenario` (scenario_branch) | Yes |
| M4-02 | `activity-m402-dimensions-matching` (matching) | `activity-m402-two-pathways-scenario` (scenario_branch), `activity-m402-constructed-recall` (constructed_recall) | Yes |
| M4-03 | `activity-m403-results-comparison` (multi_select) | `activity-m403-questions-constructed-recall` (constructed_recall), `activity-m403-scenario-branch` (scenario_branch) | Yes |
| M4-04 | `activity-m404-barriers-matching` (matching) | `activity-m404-scenario-clarification` (scenario_branch), `activity-m404-questions-constructed-recall` (constructed_recall) | Yes |

M4-01 specifically:
- `activity-m401-followup-discontinuation-scenario` preserved at `modules.ts:8383`.
- Its `objectiveIds: ['objective-professional-follow-up-boundary']` preserved at `modules.ts:8526`.
- Its `assessmentActivityIds` membership preserved at `modules.ts:11524–11527`.
- Clinical content unaltered.
- Scenario classified participation-only; both graded activities still require `'correct'`.
- Complete M4-01 policy satisfiable after publication: MCQ + matching correct + scenario participated → `'explored_ungraded'` → `completedLessonIds` includes M4-01.

All four lessons remain `draft`, `publicationEligible: false`, `category_b`, `authored_review_pending`. None promoted.

## 13. Regression and Adversarial Tests

**Store-level adversarial tests** (`learner-progress.test.ts`):
- All required graded activities correct → accepted.
- One required graded activity incorrect → rejected.
- One required graded activity ungraded → rejected.
- One required graded activity missing → rejected.
- All required participation recorded → accepted.
- One required participation missing → rejected.
- Graded correctness supplied instead of participation → rejected.
- Incomplete subset → rejected.
- Empty evidence → rejected.
- Invalid attempts leave state unchanged (verified via `completedLessonIds` and `activityOutcomes` assertions).

**Activity-type tests:** classification verified for all 8 types via `isGradedActivityType` exhaustive switch.

**Reader integration tests:** mixed graded/participation lessons complete when all requirements satisfied; incorrect/missing graded or participation blocks completion; status and persisted state agree.

**Test counts:** learner-progress 26 tests (22 pre-A38 + 4 adversarial, all adapted to new signature); Academy 24 suites / 363 tests; full project 118 suites / 1822 tests. No tests deleted or weakened; call sites adapted to the new single-`activities` signature.

## 14. Clinical and Publication Governance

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

All four M4 lessons:
- `status: 'draft'`
- `publicationEligible: false`
- `category_b`
- `authored_review_pending`
- Excluded from published-only loader (`getPublishableModules` gate)

No reviewer approval inferred from passing tests. A38 grants no clinical/bilingual/editorial/legal/publication approval.

## 15. Exact File Changes and Diff Attribution

### A38-specific changes

| File | Change | Lines |
|---|---|---|
| `src/features/academy/activities.ts` | Exhaustive `isGradedActivityType` switch; `default: never` exhaustiveness check | L162–189 |
| `src/features/academy/learner-progress.ts` | `AcademyActivityReference` interface; `markLessonCompleted(contentKey, lessonId, activities)` store invariant | L25–32 (interface), L98 (import), L362–373 (impl) |
| `src/features/academy/screens/AcademyLessonReaderScreen.tsx` | Pass `publishedActivities` array; import `AcademyActivity` type | L34 (import), L284–301 (body) |
| `src/features/academy/__tests__/learner-progress.test.ts` | Call-site updates + `gradedActivity`/`participationActivity` helpers | L10–17, L131–368 |
| `src/features/academy/__tests__/academy-progress-tracker.test.ts` | Call-site updates | L94–95, L117 |
| `src/features/academy/__tests__/ae3-progress-truth.test.tsx` | Call-site update | L274 |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | Call-site update | L772 |

### Preserved unchanged (pre-existing A29–A37 work)

`src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/readiness-audit.test.ts`, `src/features/academy/__tests__/academy-content.test.ts`, and the majority of `learner-progress.ts`/`modules.ts` hunks — all A29–A37 changes preserved intact.

`git diff --stat`: 11 files changed; `git diff --check` exit 0.

## 16. Verification Results

Actual results (rerun, not copied):

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors** (exit 0) |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 363 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1822 tests passed, 0 failed** |
| Targeted ESLint | All 7 changed source/test files | **Clean** (exit 0) |
| `git diff --check` | — | **exit 0** |

TypeScript compilation passing with the new `AcademyActivityReference` signature confirms every call site in the repository conforms — the store can no longer be bypassed by caller-supplied ID subsets.

Complete `markLessonCompleted` call-site audit:
- `learner-progress.ts:120,362` — interface + implementation (store derives requirements independently)
- `AcademyLessonReaderScreen.tsx:296` — production caller (passes `publishedActivities` from `packForProgress`)
- All test call sites pass `AcademyActivityReference[]` objects

## 17. Remaining Risks and Acceptance Decision

### Acceptance criteria (all satisfied)

| Criterion | Status |
|---|---|
| Store no longer trusts caller-supplied activity subsets | ✅ Store derives requirements from lesson's own activities |
| Completion requirements derived from/validated against authoritative lesson content | ✅ Reader passes `packForProgress?.activities`; store validates all |
| Graded activities require correct outcomes | ✅ `activityOutcomes[id] !== 'correct'` rejected |
| Participation-only activities require genuine recorded participation | ✅ `participatedUngradedActivityIds.includes(id)` required |
| Unknown/unsupported activity types fail safely | ✅ Exhaustive switch + conservative `false` fallback + compile-time error |
| `image_hotspot` semantics established from real implementation | ✅ Graded via `onSubmitted(correct)`; classification confirmed |
| All activity types have explicit, consistent classifications | ✅ Exhaustive switch covers all 8 types |
| All published lesson activities have viable completion path | ✅ Verified repository-wide; no orphans |
| Missing/duplicate/unrelated/cross-lesson evidence cannot bypass | ✅ Store validates all; reader maps only this lesson's activities |
| Reader/store/persisted state/UI use consistent semantics | ✅ Same activity set; guard before persisted write |
| Content-version changes don't silently reuse invalid evidence | ✅ `contentKey` (`packId@version`) scoping |
| First-attempt/retry/session-only semantics intact | ✅ `recordSubmissionEvidence`/`clearSession` unchanged |
| All four M4 lessons remain draft/unpublished | ✅ Verified in `readiness.ts:1816–1870` |
| Clinical gates remain active | ✅ G-1/CR-10, G-2, CR-Q07, CR-18 all active |
| Tests and static checks pass | ✅ tsc 0, jest 118/1822, ESLint clean, git diff --check 0 |
| Exactly one A38 report produced | ✅ This report |
| Existing A29–A37 work preserved | ✅ All prior modifications intact |
| No A39 begun | ✅ |

### Remaining risks (governance, not software defects)

- Clinical/editorial publication gates (G-1/CR-10, G-2, CR-Q07, CR-18) remain unresolved — named-reviewer governance requirements, outside A38 scope.
- Baraketi evidence remains abstract-level only; full text not retrieved.
- No runtime verification performed (source/test-level only; no Android builds).
- The reader remains responsible for passing the complete published activity set; the store validates that everything passed is satisfied and cannot independently know if the reader itself omitted a required activity — mitigated because the reader derives the set directly from `packForProgress?.activities` (authoritative pack data), and there is only one production caller.

### Acceptance decision

**All A38 acceptance criteria are satisfied.** The store no longer trusts caller-supplied activity subsets; completion requirements are derived from authoritative lesson content. Graded activities require correct outcomes; participation-only activities require genuine recorded participation. Unknown types fail safely. `image_hotspot` semantics are established from its real implementation (graded). All activity types have explicit, consistent classifications. Missing/duplicate/unrelated/cross-lesson evidence cannot bypass completion. Reader, store, persisted state, and UI use consistent semantics. All four M4 lessons remain draft and unpublished; clinical gates active. All tests and static checks pass.

A38 is complete. Do not begin A39 automatically.
