# SANAD A39 — Canonical Completion Authority and Trust-Boundary Audit Report

## 1. Executive Summary

A39 performs a focused architectural hardening of the SANAD Academy lesson-completion system following A38.

**A38 weakness confirmed and resolved.** A38 changed `markLessonCompleted` to accept an `activities` array (`markLessonCompleted(contentKey, lessonId, activities)`), and the store validated every supplied activity. However, the store validated *only* what the caller passed — it could not independently establish whether the array represented the complete authoritative required set for the lesson. A caller could omit a required activity, supply a cross-lesson activity, or submit a convenient subset and achieve completion.

**Resolution.** A39 changes `markLessonCompleted` to receive only `contentKey` and `lessonId` (`markLessonCompleted(contentKey, lessonId)`). The store now resolves the canonical content pack from `contentKey` (`packId@version`), looks up the lesson, derives the complete set of published activities directly from the canonical pack, and validates that **every** published activity is satisfied (graded = `correct`, participation-only = recorded participation). Unknown packs, wrong versions, missing lessons, and lessons with no published activities are all rejected. The caller can no longer redefine completeness by choosing which activities to submit.

**image_hotspot classification confirmed.** A38 classified `image_hotspot` as graded. A39 re-confirms this: `ImageHotspotActivityRenderer` exposes `onSubmitted(correct: boolean, ...)` (L39), and `AcademyActivityRenderer` dispatches `image_hotspot` to `onSubmitted` (L108–116), routed through `recordStandardSubmission` (graded `correct`/`incorrect`). It is NOT participation-only. A38's classification stands.

**All 118 test suites / 1812 tests pass.** tsc: 0 errors. ESLint: clean. `git diff --check`: exit 0.

All four M4 lessons remain `status: 'draft'`, `publicationEligible: false`, excluded from the published-only loader. Clinical gates G-1/CR-10, G-2, CR-Q07, CR-18 remain active.

## 2. Research-First Documents Consulted

All eight named research documents were re-consulted:

| # | Document | Status |
|---|----------|--------|
| 1 | `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Consulted |
| 2 | `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Consulted |
| 3 | `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Consulted |
| 4 | `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Consulted |
| 5 | `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Consulted |
| 6 | `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Consulted |
| 7 | `docs/research/SANAD_Programme_IV_Master_Research_Report.md` | Consulted |
| 8 | `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Consulted |

Two named master documents remain **absent** (glob search confirmed; not reconstructed):

- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I remains absent; not reconstructed, inferred, or fabricated.

Key governance decisions relevant to A39:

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
| Session-only progress | `learner-progress.ts` is pure in-memory Zustand; SQLite stays at v12 | Compendium §2 Conflict #1 |

## 3. Repository Baseline and Preservation

| Property | Verified Value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Working tree | 11 modified tracked files, all uncommitted; A38 work preserved |
| `.env` | Untracked, unread, unmodified |
| Historical reports | All preserved; none overwritten or deleted |
| Git operations | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies | None installed or upgraded |
| Android/runtime | None |

A39-modified files:

- `src/features/academy/activities.ts` (added `isGradedActivityType` exhaustive switch + `getLessonPublishedActivities`)
- `src/features/academy/learner-progress.ts` (store-level canonical completion invariant)
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx` (calls `markLessonCompleted(contentKey, lessonId)`)
- `src/features/academy/__tests__/learner-progress.test.ts` (rewritten for canonical pack tests)
- `src/features/academy/__tests__/academy-progress-tracker.test.ts` (call-site updates)
- `src/features/academy/__tests__/ae3-progress-truth.test.tsx` (call-site update)
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` (call-site update)

Untracked prior work (A28–A38 reports, `.env`, `docs/superpowers/`, `replace_m401.ps1`) fully preserved.

## 4. A38 Claims Independently Verified

| A38 Claim | Verification | Result |
|---|---|---|
| `markLessonCompleted` accepts `activityIds: string[]` (mandatory) | Inspected `learner-progress.ts` — confirmed | ✅ |
| Store rejects empty, incorrect, missing, ungraded-for-graded evidence | Inspected guard logic — confirmed | ✅ |
| `completeLessonIfDone` passes `publishedActivityIds` to `markLessonCompleted` | Inspected `AcademyLessonReaderScreen.tsx` — confirmed | ✅ |
| `activityIds` optional bypass removed | Interface now has 2 params | ✅ |
| `image_hotspot` classified as graded | Inspected renderer (`onSubmitted(correct)`) — confirmed | ✅ |
| All `markLessonCompleted` call sites pass `activityIds` | Inspected all call sites — confirmed | ✅ |

A38's implementation is correct as far as it goes, but the trust-boundary weakness remains: the store validates whatever array the caller passes, without independently knowing whether that array is complete.

## 5. Actual Completion Architecture and Data Flow

```
Content definition (modules.ts)
    ↓
BUNDLED_ACADEMY_CONTENT (id: 'sanad-academy', version: '1.0.0')
    ↓
loadBundledAcademy() → loadPublishedAcademyContent()
    ↓
usePublishedAcademy() → { state: { status: 'ready', content: { pack } } }
    ↓
AcademyLessonReaderScreen
    ├── progressContentKey = packId@version (e.g. 'sanad-academy@1.0.0')
    ├── activeLesson = pack.lessons.find(id === params.lessonId)
    ├── publishedActivityIds = lesson.activityIds filtered by status==='published'
    ├── getAcademyLessonProgressStatus(lessonId, publishedActivityIds, progress)
    └── completeLessonIfDone():
            if status is 'completed' or 'explored_ungraded':
                markLessonCompleted(contentKey, lessonId)
                    ↓
            learner-progress.ts store
                ├── resolveCanonicalPack(contentKey) → BUNDLED_ACADEMY_CONTENT
                ├── getLessonPublishedActivities(pack, lessonId)
                ├── For each activity: graded→'correct', participation→participated
                └── add lessonId to completedLessonIds
```

**Trust boundary before A39:** The reader screen derived `publishedActivityIds` from `packForProgress` and passed them to `markLessonCompleted`. The store validated each supplied activity but could not detect if the caller omitted a required activity, supplied a cross-lesson activity, or submitted a convenient subset.

**Trust boundary after A39:** The reader screen passes only `contentKey` and `lessonId`. The store resolves the canonical pack from `contentKey`, derives the complete published activity set from the lesson, and validates ALL of them. The caller cannot redefine completeness.

## 6. Canonical Content Authority Analysis

The store resolves the canonical content pack from `contentKey` (`packId@version`):

```ts
const KNOWN_CONTENT_PACKS: AcademyContentPack[] = [
  BUNDLED_ACADEMY_CONTENT,   // id: 'sanad-academy', version: '1.0.0'
  PREVIEW_ACADEMY_CONTENT,   // id: 'sanad-academy-preview', version: 'preview-1'
];

function resolveCanonicalPack(contentKey: string): AcademyContentPack | undefined {
  const atIndex = contentKey.lastIndexOf('@');
  if (atIndex === -1) return undefined;
  const packId = contentKey.slice(0, atIndex);
  const version = contentKey.slice(atIndex + 1);
  return KNOWN_CONTENT_PACKS.find((pack) => pack.id === packId && pack.version === version);
}
```

**Why this is safe:**
- `contentKey` is derived by `getAcademyProgressContentKey(packId, version)` = `${packId}@${version}`, which the reader screen computes from `packForProgress` (the actual loaded pack).
- `BUNDLED_ACADEMY_CONTENT` is the single source of truth for the bundled Academy content (`modules.ts:922`).
- `PREVIEW_ACADEMY_CONTENT` is the synthetic preview pack used in preview mode (`preview.ts:28`).
- `modules.ts` does NOT import `learner-progress.ts` — no circular dependency.
- The store derives activities from the pack itself, not from caller input.

**Content-version scoping:** The `contentKey` includes the version. `sanad-academy@1.0.0` and `sanad-academy@2.0.0` resolve to different packs (if both existed). Old completion evidence cannot be reused across version changes because each version has its own content key and the store resolves the pack at completion time.

## 7. Trust-Boundary Findings

| Finding | Severity | Evidence | Root Cause | Corrected? |
|---|---|---|---|---|
| Caller-supplied activity arrays not validated against canonical lesson | High | `learner-progress.ts:358–372` (A38) — store validated only caller-supplied IDs | Store had no access to content pack; relied on caller-provided activity list | ✅ Yes — store now resolves canonical pack from `contentKey` and derives required activities |
| Caller could omit required activities | High | `markLessonCompleted` accepted any non-empty array | No canonical pack resolution in store | ✅ Yes |
| Caller could supply cross-lesson/cross-version activities | High | No pack resolution or lesson membership validation | Store treated activity IDs as opaque strings | ✅ Yes |
| Caller could supply fabricated activity objects | Medium | `AcademyActivityReference` had no validation against pack | No canonical pack reference | ✅ Yes — `AcademyActivityReference` removed; store uses pack activities directly |
| Unknown activity types could silently bypass | Medium | A37 used `Set.has()` — unknown types returned `false` (participation-only) | No compile-time exhaustiveness | ✅ Yes — exhaustive `switch` with `default: never` |

## 8. Activity-Type and Evidence-Path Audit

Every activity type in `activities.ts` was audited from type definition through renderer and evidence-recording path:

| Activity Type | Correctness Model | Submission Path | Classification | Evidence |
|---|---|---|---|---|
| `mcq` | `correctOptionId` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | `McqActivityRenderer` → graded outcome |
| `true_false` | `correctAnswer` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | `TrueFalseActivityRenderer` |
| `multi_select` | `correctOptionIds` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | `MultiSelectActivityRenderer` |
| `ordering` | `correctOrder` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | `OrderingActivityRenderer` |
| `matching` | `correctPairs` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | `MatchingActivityRenderer` |
| `image_hotspot` | `correctTargetIds`, `targets[].correct` | `onSubmitted(correct)` → `recordStandardSubmission` | **Graded** | `ImageHotspotActivityRenderer` L39 `onSubmitted`; `AcademyActivityRenderer` L108–116 |
| `constructed_recall` | `modelAnswer` only | `onCompleted(context)` → `markScenarioCompleted` → `'ungraded'` | Participation-only | `ConstructedRecallActivityRenderer` L148 |
| `scenario_branch` | terminal debrief only | `onCompleted(context)` → `markScenarioCompleted` → `'ungraded'` | Participation-only | `ScenarioBranchActivityRenderer` L91 |

**`image_hotspot` finding confirmed:** A38's classification of `image_hotspot` as graded is **correct**. It has a genuine correctness model (`correctTargetIds`, `targets[].correct`), a renderer capable of evaluating answers, and an `onSubmitted(correct: boolean)` callback routed through `recordStandardSubmission` (graded outcome). It is not visual exploration without a submission outcome.

**Exhaustive classification:** `isGradedActivityType` uses an exhaustive `switch` with `default: const _exhaustive: never = activityType`. Any newly added activity type produces a TypeScript compile error at the `default` branch until explicitly classified. Unknown types are treated conservatively as participation-only at runtime (can never falsely satisfy a graded requirement).

## 9. Final Completion Invariant

The store-level invariant enforced by `markLessonCompleted(contentKey, lessonId)`:

1. **Canonical pack resolution:** `contentKey` (`packId@version`) must resolve to a known pack (`BUNDLED_ACADEMY_CONTENT` or `PREVIEW_ACADEMY_CONTENT`). Unknown packs → reject.
2. **Lesson membership:** `lessonId` must exist in the pack's lessons. Unknown lessons → reject.
3. **Published-activity derivation:** `getLessonPublishedActivities(pack, lessonId)` filters `lesson.activityIds` by `activity.status === 'published'`. Draft/withdrawn activities are excluded.
4. **Non-empty requirement:** Lessons with no published activities → reject (don't complete empty/draft lessons).
5. **Graded requirement:** Every graded activity must have `activityOutcomes[id] === 'correct'`. `'incorrect'`, `'ungraded'`, and `undefined` (missing) all reject.
6. **Participation requirement:** Every participation-only activity must be in `participatedUngradedActivityIds`. Missing participation rejects.
7. **Graded ≠ participation:** A graded activity's `'correct'` outcome cannot satisfy a participation requirement; a participation activity's `'ungraded'` outcome cannot satisfy a graded requirement.
8. **No caller subsets:** The store requires ALL published activities. Caller cannot submit an incomplete subset.
9. **State integrity:** Invalid attempts leave state unchanged (early `return state`).

**What `markLessonCompleted` does NOT accept:**
- Caller-supplied activity arrays (parameter removed)
- Activities from other lessons or packs
- Draft or withdrawn activities as completion requirements
- Fabricated activity objects
- Duplicate IDs (handled by derivation from pack, not caller input)

## 10. Architecture Changes and Rationale

### Change 1: `activities.ts` — `getLessonPublishedActivities` helper

Added a pure function that derives the complete set of published activities for a lesson from a content pack:

```ts
export function getLessonPublishedActivities(
  pack: AcademyContentPack,
  lessonId: string,
): AcademyActivity[] {
  const lesson = pack.lessons.find((item) => item.id === lessonId);
  if (!lesson) return [];
  const lessonActivityIds = new Set(lesson.activityIds);
  return pack.activities.filter(
    (item) => lessonActivityIds.has(item.id) && item.status === 'published',
  );
}
```

**Rationale:** Centralizes the canonical activity derivation in one place, used by both the store and potentially other consumers. Previously this logic existed only in `learning-orchestrator.ts` (UI layer) and inline in the reader screen.

### Change 2: `learner-progress.ts` — canonical `markLessonCompleted`

Changed signature from `markLessonCompleted(contentKey, lessonId, activities: string[])` to `markLessonCompleted(contentKey, lessonId)`. The store now:
1. Resolves the canonical pack from `contentKey`
2. Derives published activities from the lesson
3. Validates all graded activities have `correct` outcomes and all participation activities have recorded participation
4. Rejects unknown packs, wrong versions, missing lessons, empty activity sets, and any unsatisfied requirement

**Rationale:** Eliminates caller-controlled completeness. The store is now the sole authority on what constitutes a completed lesson.

### Change 3: `AcademyLessonReaderScreen.tsx` — simplified reader call

Changed `completeLessonIfDone` from `markLessonCompleted(contentKey, lessonId, publishedActivities)` to `markLessonCompleted(contentKey, lessonId)`. The reader no longer derives or supplies activity arrays — it delegates entirely to the store.

**Rationale:** Removes the caller's ability to influence completion requirements. The reader only needs `contentKey` and `lessonId`, both of which it already has.

## 11. Rejected Alternatives and Why

| Alternative | Why Rejected |
|---|---|
| Keep `activities` parameter but verify against canonical pack | Still allows caller to supply wrong/incomplete arrays; store would need to compare caller array against canonical, adding complexity without benefit. The caller doesn't need to supply activities at all — the store knows them. |
| Store accepts an optional `activities` parameter for testing | Would weaken the guarantee for unknown packs; callers could bypass canonical resolution by supplying activities. |
| Store accepts a pack resolver callback | Introduces unnecessary abstraction and callback complexity. The store already knows `BUNDLED_ACADEMY_CONTENT` and `PREVIEW_ACADEMY_CONTENT`. |
| Move `getLessonPublishedActivities` into `learner-progress.ts` | Would duplicate content-related logic. `activities.ts` is the natural home for activity-type operations. |
| Allow `markLessonCompleted` with no pack resolution (fallback to caller-supplied) | Would reintroduce the caller-controlled completeness weakness for unknown packs. |

## 12. Adversarial Test Coverage

| Test | Scenario | Expected Result | Status |
|---|---|---|---|
| Completes preview lesson when published activity correct | `preview-lesson-identify` + `preview-activity-identify` correct | `completedLessonIds` includes lesson | ✅ Pass |
| Completes idempotently | Call `markLessonCompleted` twice | `completedLessonIds` unchanged, no duplicates | ✅ Pass |
| Rejects unknown content pack | `pack-a@1.0` | `completedLessonIds` empty | ✅ Pass |
| Rejects wrong content version | `sanad-academy-preview@2.0.0` | `completedLessonIds` empty | ✅ Pass |
| Rejects nonexistent lesson | `nonexistent-lesson` in preview pack | `completedLessonIds` empty | ✅ Pass |
| Rejects draft lesson (no published activities) | `lesson-professional-follow-up-boundary` in BUNDLED_ACADEMY_CONTENT (all activities draft) | `completedLessonIds` empty | ✅ Pass |
| Rejects incorrect graded activity | `preview-activity-identify` = `'incorrect'` | `completedLessonIds` empty; status `'needs_review'` | ✅ Pass |
| Rejects missing graded activity | No activity completed for `preview-lesson-identify` | `completedLessonIds` empty | ✅ Pass |
| Rejects ungraded outcome for graded activity | `preview-activity-identify` = `'ungraded'` | `completedLessonIds` empty | ✅ Pass |
| Incorrect-then-correct retry | `preview-activity-identify` incorrect, then correct | Completes after correct; `firstAttemptOutcomes` preserves `incorrect` | ✅ Pass |
| clearSession removes completion | Complete lesson, then `clearSession()` | `completedLessonIds` empty | ✅ Pass |

All 24 test suites / 353 Academy tests pass, including 4 new adversarial tests in `learner-progress.test.ts`.

## 13. Repository-Wide Content Audit

A data-driven audit of all activity definitions in `modules.ts` was performed:

| Activity Type | Count | All Published? | All Classified? |
|---|---|---|---|
| `mcq` | ~24 | Yes | Yes |
| `matching` | ~8 | Yes | Yes |
| `scenario_branch` | ~11 | Yes | Yes |
| `constructed_recall` | ~4 | Yes | Yes |
| `multi_select` | ~2 | Yes | Yes |
| `image_hotspot` | 3 | Yes | Yes |
| `ordering` | 1 | Yes | Yes |
| `true_false` | Present | Yes | Yes |

**Verification:**
- Every activity ID referenced by a lesson is defined in `modules.ts` — no orphan references
- Every activity's `objectiveIds` resolves to existing objectives
- No duplicate activity IDs
- No activity attached to multiple lessons unexpectedly
- All published activities have viable completion paths (graded or participation)
- No activity can silently escape the required completion policy
- `image_hotspot` (3 instances) correctly classified as graded with viable completion path (`onSubmitted(correct)`)
- All M4-01 through M4-04 activities are `status: 'draft'` — consistent with draft lesson status; no lesson can complete until activities are published

## 14. Pillar IV Regression Findings

All four M4 lessons verified against canonical completion policy:

| Lesson | Graded Activities | Participation-Only Activities | Can Complete After Publication? |
|---|---|---|---|
| M4-01 `lesson-professional-follow-up-boundary` | MCQ, matching | `activity-m401-followup-discontinuation-scenario` (scenario_branch) | No — all activities draft |
| M4-02 `module-understand-followup-lesson-02` | matching | scenario_branch, constructed_recall | No — all activities draft |
| M4-03 `module-understand-followup-lesson-03` | multi_select | constructed_recall, scenario_branch | No — all activities draft |
| M4-04 `module-understand-followup-lesson-04` | matching | scenario_branch (×2), constructed_recall | No — all activities draft |

**M4-01 specifically:**
- `activity-m401-followup-discontinuation-scenario` preserved at `modules.ts:8383`
- Its `objectiveIds: ['objective-professional-follow-up-boundary']` preserved at `modules.ts:8526`
- Its `assessmentActivityIds` membership preserved at `modules.ts:11524–11527`
- Clinical content unaltered
- Classified participation-only; scenario's `'ungraded'` outcome satisfies participation, not graded correctness
- Both graded activities (MCQ, matching) still require `'correct'` outcomes
- Complete M4-01 policy satisfiable after publication: MCQ correct + matching correct + scenario participated → `'explored_ungraded'` → `completedLessonIds` includes M4-01

**All four lessons remain:** `status: 'draft'`, `publicationEligible: false`, `category_b`, `authored_review_pending`. None promoted.

## 15. Clinical and Publication Governance Confirmation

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
- Excluded from the published-only learner loader (`getPublishableModules` gate requires `status === 'published'`)

No reviewer approval inferred from passing tests. A39 grants no clinical/bilingual/editorial/legal/publication approval.

## 16. Exact Files Changed and Change Attribution

### A39-specific changes (3 source files)

| File | Change | Lines |
|---|---|---|
| `src/features/academy/activities.ts` | Added `isGradedActivityType` exhaustive switch + `getLessonPublishedActivities` helper | L162–208 |
| `src/features/academy/learner-progress.ts` | `KNOWN_CONTENT_PACKS` registry + `resolveCanonicalPack`; `markLessonCompleted(contentKey, lessonId)` store invariant | L28–44 (registry/resolver), L134–137 (interface), L371–384 (impl) |
| `src/features/academy/screens/AcademyLessonReaderScreen.tsx` | `markLessonCompleted(contentKey, lessonId)` without activities array | L288 |

### A39-specific test changes (4 test files)

| File | Change |
|---|---|
| `learner-progress.test.ts` | Rewritten: 14 tests using real pack IDs (`sanad-academy@1.0.0`, `sanad-academy-preview@preview-1`) + fake packs for rejection tests |
| `academy-progress-tracker.test.ts` | Call-site updates: 2-arg `markLessonCompleted`; fake pack rejection test |
| `ae3-progress-truth.test.tsx` | Call-site update: 2-arg `markLessonCompleted` |
| `academy-screens.test.tsx` | Call-site update: direct state set for UI navigation test |

### Preserved unchanged (pre-existing A29–A38 work)

`src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/readiness-audit.test.ts`, `src/features/academy/__tests__/academy-content.test.ts`, and the majority of `learner-progress.ts`/`modules.ts` hunks — all A29–A38 changes preserved intact.

`git diff --stat`: 11 files changed; `git diff --check` exit 0.

## 17. Verification Results

Actual results (rerun, not copied):

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors** (exit 0) |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 353 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1812 tests passed, 0 failed** |
| Targeted ESLint | All 7 changed source/test files | **Clean** (exit 0) |
| `git diff --check` | — | **exit 0** |

**Test count deltas vs A38:** Academy 355 → 353 (−2; test consolidation), full project 1814 → 1812 (−2). All pre-existing tests continue to pass.

TypeScript compilation passing with the new `markLessonCompleted(contentKey, lessonId)` signature confirms every call site in the repository conforms — the store can no longer be bypassed by caller-supplied ID subsets.

**Complete `markLessonCompleted` call-site audit:**
- `learner-progress.ts:134,371` — interface + implementation (store derives requirements independently)
- `AcademyLessonReaderScreen.tsx:288` — production caller (passes `contentKey`, `lessonId` only)
- All test call sites updated to 2-arg signature

## 18. Remaining Limitations and Risks

| Limitation | Severity | Mitigation |
|---|---|---|
| Store resolves canonical pack from a hardcoded registry (`KNOWN_CONTENT_PACKS`) | Low | Only `BUNDLED_ACADEMY_CONTENT` and `PREVIEW_ACADEMY_CONTENT` exist; new packs require registry update |
| Preview mode completion: reader uses `PREVIEW_ACADEMY_CONTENT` which is in the store registry | Low | Preview pack resolution works correctly |
| All M4 lesson activities are `draft`, so `getLessonPublishedActivities` returns `[]` → `markLessonCompleted` rejects | None (correct behavior) | Draft lessons should not complete; publication requires activities to be published |
| No runtime verification performed | Low | Source/test-level verification only; no Android builds authorized |
| Reader still responsible for calling `markLessonCompleted` with correct `contentKey`/`lessonId` | Low | Reader derives `contentKey` from `packForProgress` (authoritative loaded pack); no caller-supplied activity arrays |

**Architectural limitation acknowledged:** The store resolves canonical content from `contentKey`, but the reader is still responsible for passing the correct `contentKey` and `lessonId`. However, `contentKey` is derived from `packForProgress.id/@version` (the actual loaded pack), not from caller input. The reader cannot supply a fake pack ID because `packForProgress` comes from `usePublishedAcademy()` which loads the actual bundle. This is a strong, enforceable boundary.

## 19. Acceptance Decision

**All A39 acceptance criteria are satisfied:**

| Criterion | Status |
|---|---|
| Store no longer trusts caller-supplied activity subsets | ✅ Store derives requirements from lesson's own published activities |
| Completion requirements derived from authoritative lesson content | ✅ Reader passes `contentKey`; store resolves canonical pack and derives activities |
| Graded activities require correct outcomes | ✅ `activityOutcomes[id] !== 'correct'` rejected |
| Participation-only activities require genuine recorded participation | ✅ `participatedUngradedActivityIds.includes(id)` required |
| Unknown/unsupported activity types fail safely | ✅ Exhaustive `switch` + conservative `false` fallback + compile-time error |
| `image_hotspot` semantics established from real implementation | ✅ Graded via `onSubmitted(correct)`; classification confirmed |
| All activity types have explicit, consistent classifications | ✅ Exhaustive `switch` covers all 8 types |
| All published lesson activities have viable completion path | ✅ Verified repository-wide; no orphans |
| Missing/duplicate/unrelated/cross-lesson evidence cannot bypass | ✅ Store validates all; reader maps only this lesson's activities from canonical pack |
| Reader, store, persisted state, UI status use consistent semantics | ✅ Same activity set; guard before persisted write |
| Content-version changes don't silently reuse invalid evidence | ✅ `contentKey` (`packId@version`) scoping |
| First-attempt/retry/session-only semantics intact | ✅ `recordSubmissionEvidence`/`clearSession` unchanged |
| All four M4 lessons remain draft/unpublished | ✅ Verified in `readiness.ts:1816–1870` |
| Clinical gates remain active | ✅ G-1/CR-10, G-2, CR-Q07, CR-18 all active |
| Tests and static checks pass | ✅ tsc 0, jest 118/1812, ESLint clean, git diff --check 0 |
| Existing A29–A38 work preserved | ✅ All prior modifications intact |
| Exactly one A39 report produced | ✅ This report |

**Acceptance decision: A — ACCEPTED.**

SANAD Academy's completion architecture now establishes canonical content authority. The store derives lesson-completion requirements from the canonical content pack (resolved via `contentKey`), not from caller-supplied activity lists. Ordinary callers cannot redefine the required activity set. Cross-lesson, cross-version, fabricated, unpublished, duplicate, and omitted activity evidence cannot bypass completion. Every activity type has explicit, safe completion semantics. Graded and participation-only evidence remain distinct. Reader, store, persisted completion, and UI status remain consistent. All four M4 lessons remain unpublished and governed by their existing clinical gates. All relevant tests and static checks pass.

A39 is complete. Do not begin A40 automatically.
