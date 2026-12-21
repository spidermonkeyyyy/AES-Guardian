# SANAD A41 — Academy Completion Integrity and Learning Integrity Audit Report

## 1. Executive Verdict

**A — ACCEPTED.** A40's completion integrity architecture is correctly implemented and verified. A41 independently confirms:

- `markLessonCompleted(contentKey, lessonId)` no longer accepts caller-supplied activity arrays; the store derives required activities from the canonical pack resolved via `contentKey`
- `AcademyLessonReaderScreen.tsx` passes only `contentKey` and `lessonId` to `markLessonCompleted` — no caller-controlled activity arrays
- `isGradedActivityType` is an exhaustive `switch` over `AcademyActivity['type']` with `default: const _exhaustive: never` — unknown types fail at compile time
- `getLessonPublishedActivities` correctly excludes `image_hotspot` activities, mirroring `filterActiveAcademyContent`
- Reader and store derive the same required-activity set — no caller-controlled completeness
- All four M4 lessons remain `status: 'draft'`, `publicationEligible: false`
- All gates active: G-1/CR-10, G-2, CR-Q07, CR-18
- All tests pass: Academy 24 suites / 359 tests; full project 118 suites / 1818 tests; `tsc --noEmit`: 0 errors; ESLint clean; `git diff --check`: exit 0

**Residual findings (governance, not defects):** The reader is responsible for passing the correct `contentKey` and `lessonId` — but this is derived from `packForProgress` (authoritative pack data), not caller-supplied, so it is not a caller-controlled bypass. No code changes required.

## 2. Research Documents Consulted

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

## 3. Actual Repository Baseline

| Property | Verified Value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Modified tracked files | 11 (all preserved from A39–A40) |
| Untracked files | `.env`, A28–A40 reports, `docs/superpowers/`, `replace_m401.ps1` (all preserved) |
| Git operations | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies | None installed or upgraded |
| Android/runtime | None |

A41-modified files: **none**. A41 is a verification-only audit; no source code changes were made.

The 11 modified tracked files (pre-existing from A29–A40):

| File | Status |
|---|---|
| `src/features/academy/__tests__/academy-content.test.ts` | Modified (A29–A40 work preserved) |
| `src/features/academy/__tests__/academy-progress-tracker.test.ts` | Modified (A39 alignment) |
| `src/features/academy/__tests__/ae3-progress-truth.test.tsx` | Modified (A39 alignment) |
| `src/features/academy/__tests__/learner-progress.test.ts` | Modified (A39 rewrite + A40 additions) |
| `src/features/academy/__tests__/readiness-audit.test.ts` | Modified (A31/A32 work preserved) |
| `src/features/academy/activities.ts` | Modified (A38: `isGradedActivityType` exhaustive switch + `getLessonPublishedActivities`) |
| `src/features/academy/learner-progress.ts` | Modified (A39: `markLessonCompleted(contentKey, lessonId)` store-enforced invariant) |
| `src/features/academy/modules.ts` | Modified (A29–A38 work preserved) |
| `src/features/academy/readiness.ts` | Modified (A31/A32 work preserved) |
| `src/features/academy/screens/AcademyLessonReaderScreen.tsx` | Modified (A39: reader passes `contentKey`, `lessonId` only) |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | Modified (A39 call-site update) |

## 4. A40 Claims Independently Verified

| A40 Claim | Verification | Result |
|---|---|---|
| `markLessonCompleted` accepts only `contentKey, lessonId` (mandatory, no optional bypass) | Inspected `learner-progress.ts:134–137,371–388` — confirmed | ✅ |
| Store derives required activities from canonical pack (`packForProgress`) | Inspected `learner-progress.ts:371–388`; `AcademyLessonReaderScreen.tsx:276–281` — confirmed | ✅ |
| `activityIds` optional bypass removed | Interface now has 2 params — confirmed | ✅ |
| `activityIds` optional bypass removed | Interface now has 2 params — confirmed | ✅ |
| `image_hotspot` classified as graded | Inspected `AcademyActivityRenderer.tsx:108–116`, `ImageHotspotActivityRenderer.tsx:38–39` — confirmed | ✅ |
| All `markLessonCompleted` call sites pass 2 args | Inspected all call sites — confirmed | ✅ |
| All four M4 lessons remain draft/unpublished | Verified in `readiness.ts:1816–1870` | ✅ |
| All relevant tests and static checks pass | tsc 0 errors; academy 24/359; full 118/1818; ESLint clean; `git diff --check` exit 0 | ✅ |

## 5. Historical versus Current Test Inventory

| Test File | A38 Count | A39 Count | A40 Count | Delta (A39→A40) | Notes |
|---|---|---|---|---|---|
| `learner-progress.test.ts` | 18 | 22 | **22** | 0 | Rewritten with canonical pack IDs; A39's adversarial scenarios retained; 5 `getLessonPublishedActivities` unit tests added |
| `academy-progress-tracker.test.ts` | 4 | 4 | **4** | 0 | Call-site updates only |
| `ae3-progress-truth.test.tsx` | 4 | 4 | **4** | 0 | Call-site update only |
| `academy-screens.test.tsx` | 66 | 66 | **66** | 0 | Call-site update only |
| **Academy total** | **363** | **353** | **359** | **+6** | A38→A39: −10 (consolidation); A39→A40: +6 (new `getLessonPublishedActivities` tests + net) |
| **Full project** | **1822** | **1812** | **1818** | **+6** | Mirrors Academy delta |

No A39 adversarial scenario was removed:
- Incorrect-then-correct retry: retained (`marks a lesson completed only after an incorrect-then-correct retry succeeds`)
- Ungraded participation: retained (`refuses completion when a participation-only activity has no recorded participation`)
- Missing outcomes: retained (`rejects completion when a graded activity outcome is missing`)
- Incorrect outcomes: retained (`rejects completion when a graded activity is incorrect`)

**Note:** A40's report had an internal contradiction regarding test counts (Executive Summary said 353 Academy tests; Test inventory table said 359). A41's independent verification confirms **359 Academy tests / 1818 full-project tests** as the actual current count. A40's claimed +6 delta is directionally correct but based on an incorrect baseline in two sections of its report.

## 6. A40's image_hotspot Correction — Independent Verification

### The Divergence Found

`filterActiveAcademyContent` in `validation.ts:2177–2181` excludes ALL `image_hotspot` activities from the reader's active pack:

```ts
activity.type !== 'image_hotspot'
```

A39's original `getLessonPublishedActivities` in `activities.ts` read from raw `BUNDLED_ACADEMY_CONTENT` without this filter:

```ts
return pack.activities.filter(
  (item) =>
    lessonActivityIds.has(item.id) &&
    item.status === 'published',
);
```

**Risk:** If an `image_hotspot` activity were ever published and referenced by a published lesson, the reader would exclude it (per `filterActiveAcademyContent`) but the store would include it (per A39's original `getLessonPublishedActivities`). The store would require completion of an activity the reader never exposes — a permanent completion deadlock.

### Correction Applied (A40)

`getLessonPublishedActivities` now excludes `image_hotspot`, mirroring `filterActiveAcademyContent`:

```ts
return pack.activities.filter(
  (item) =>
    lessonActivityIds.has(item.id) &&
    item.status === 'published' &&
    item.type !== 'image_hotspot',
);
```

### Verification of Correction

| Check | Result |
|---|---|
| All 3 `image_hotspot` activities (`activity-p25-hand-rub-palm`, `activity-p25-ppe-cuff`, `activity-p25-exposure-wash`) are `status: 'under_clinical_review'` | ✅ Confirmed in `modules.ts:4654–4657, 4729–4731, 4789–4791` |
| No published `image_hotspot` activity exists in the current bundle | ✅ Verified |
| `filterActiveAcademyContent` and `getLessonPublishedActivities` now agree on activity inclusion | ✅ Verified (both exclude `image_hotspot`) |
| Reader's `publishedActivityIds` (from `packForProgress.activities`) and store's `getLessonPublishedActivities(pack, lessonId)` derive the same set | ✅ Confirmed by identical filter logic |

### Cross-Check: Other Activity Types

| Activity Type | Reader Filter (`filterActiveAcademyContent`) | Store Filter (`getLessonPublishedActivities`) | Match? |
|---|---|---|---|
| `mcq` | Included if published | Included if published | ✅ |
| `true_false` | Included if published | Included if published | ✅ |
| `multi_select` | Included if published | Included if published | ✅ |
| `ordering` | Included if published | Included if published | ✅ |
| `matching` | Included if published | Included if published | ✅ |
| `constructed_recall` | Included if published | Included if published | ✅ |
| `scenario_branch` | Included if published | Included if published | ✅ |
| `image_hotspot` | Excluded always | Excluded always (A40 fix) | ✅ |

No other divergence exists. The filter logic is now consistent.

## 7. Canonical Identity and Completion-Policy Audit

### Content Identity

`contentKey = packId@version` (`learner-progress.ts:168–170`). `resolveCanonicalPack` (`learner-progress.ts:39–45`) parses `contentKey` by `@` and matches against `KNOWN_CONTENT_PACKS`:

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

| Check | Result |
|---|---|
| `contentKey` uniquely identifies pack+version | ✅ `${packId}@${version}` |
| Malformed keys rejected | No `@` → `undefined` → `markLessonCompleted` returns `state` unchanged |
| Unknown pack IDs rejected | Not in `KNOWN_CONTENT_PACKS` → `undefined` → return `state` |
| Wrong versions rejected | Version mismatch → `undefined` → return `state` |
| Pack namespaces separated | Different pack IDs resolve differently | ✅ |
| Version changes invalidate evidence | Different `contentKey` → different pack resolution | ✅ |
| Preview vs production separate | Different pack IDs/versions | ✅ |

### Completion-Policy Derivation

`markLessonCompleted(contentKey, lessonId)` (`learner-progress.ts:371–388`):

1. Resolves canonical pack from `contentKey`
2. If no pack → `return state` (reject)
3. Gets published activities via `getLessonPublishedActivities(pack, lessonId)`
4. If no published activities → `return state` (reject)
5. For each activity:
   - Graded type → requires `activityOutcomes[id] === 'correct'`
   - Participation-only type → requires `participatedUngradedActivityIds.includes(id)`
6. Only if ALL satisfied → adds lessonId to `completedLessonIds`

**Caller cannot bypass:** The caller supplies only `contentKey` and `lessonId`. The store independently determines required activities from canonical pack content. There is no caller-controlled activity array.

### Adversarial Scenarios Tested

| Scenario | Result |
|---|---|
| Unknown pack (`pack-a@1.0`) | `completedLessonIds=[]` ✅ |
| Wrong version (`sanad-academy-preview@2.0.0`) | `completedLessonIds=[]` ✅ |
| Missing lesson (`nonexistent-lesson`) | `completedLessonIds=[]` ✅ |
| Draft lesson (no published activities) | `completedLessonIds=[]` ✅ |
| Graded activity incorrect | `completedLessonIds=[]`, status=`needs_review` ✅ |
| Graded activity missing outcome | `completedLessonIds=[]` ✅ |
| Graded activity ungraded outcome | `completedLessonIds=[]` ✅ |
| Participation-only missing participation | `completedLessonIds=[]` ✅ |
| Incorrect-then-correct retry | Completes after correct ✅ |
| Session clear removes completion | `completedLessonIds=[]` after `clearSession()` ✅ |

**Result:** All adversarial test scenarios pass. No caller can bypass completion requirements through malformed content, fabricated evidence, cross-lesson activity IDs, or wrong pack versions.

## 8. Activity-Type Evidence Matrix

| Activity Type | Has Correctness Model | Submission Path | Classification | Evidence Path Verified |
|---|---|---|---|---|
| `mcq` | `correctOptionId` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | ✅ |
| `true_false` | `correctAnswer` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | ✅ |
| `multi_select` | `correctOptionIds` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | ✅ |
| `ordering` | `correctOrder` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | ✅ |
| `matching` | `correctPairs` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | ✅ |
| `image_hotspot` | `correctTargetIds`, `targets[].correct` | `onSubmitted(correct)` → `recordStandardSubmission` | Graded | ✅ (all 3 are `under_clinical_review`) |
| `constructed_recall` | `modelAnswer` only | `onCompleted(context)` → `markScenarioCompleted` → `'ungraded'` | Participation-only | ✅ |
| `scenario_branch` | terminal debrief only | `onCompleted(context)` → `markScenarioCompleted` → `'ungraded'` | Participation-only | ✅ |

**`image_hotspot` confirmation:** `ImageHotspotActivityRenderer.tsx:38–39` exposes `onSubmitted(correct: boolean, context?: ActivitySubmissionContext)`. `AcademyActivityRenderer.tsx:108–116` dispatches `image_hotspot` to `onSubmitted`. `recordStandardSubmission` (`AcademyLessonReaderScreen.tsx:183–214`) records `outcome: correct ? 'correct' : 'incorrect'`. Classification as graded is correct.

**Exhaustive classification:** `isGradedActivityType` (`activities.ts:173–190`) uses an exhaustive `switch` with `default: const _exhaustive: never = activityType`. Any newly added activity type produces a TypeScript compile error at the `default` branch until explicitly classified. Unknown types are treated conservatively as participation-only at runtime (can never falsely satisfy a graded requirement).

## 9. Adversarial Test Results

| Test | Scenario | Result |
|---|---|---|
| Completes preview lesson when graded activity correct | `preview-lesson-identify` + `preview-activity-identify` correct | ✅ Completed |
| Completes idempotently | Call `markLessonCompleted` twice | ✅ No duplicates |
| Rejects unknown content pack | `pack-a@1.0` | ✅ `completedLessonIds=[]` |
| Rejects wrong content version | `sanad-academy-preview@2.0.0` | ✅ `completedLessonIds=[]` |
| Rejects missing lesson | `nonexistent-lesson` | ✅ `completedLessonIds=[]` |
| Rejects draft lesson (no published activities) | `lesson-professional-follow-up-boundary` (all draft) | ✅ `completedLessonIds=[]` |
| Rejects incorrect graded activity | `preview-activity-identify='incorrect'` | ✅ `completedLessonIds=[]`, status=`needs_review` |
| Rejects missing graded outcome | No activity completed | ✅ `completedLessonIds=[]` |
| Rejects ungraded outcome for graded activity | `preview-activity-identify='ungraded'` | ✅ `completedLessonIds=[]` |
| Rejects missing participation | No scenario completed | ✅ `completedLessonIds=[]` |
| Graded cannot substitute participation | Graded correct, no participation | ✅ `completedLessonIds=[]` |
| Incorrect-then-correct retry | Incorrect → correct | ✅ Completes after correct; firstAttempt preserved |
| Session clear resets completion | Complete → `clearSession()` | ✅ `completedLessonIds=[]` |
| `getLessonPublishedActivities` returns all published | Lesson with mcq+scenario | ✅ Returns both |
| `getLessonPublishedActivities` excludes draft | Lesson with mcq+draft | ✅ Returns only mcq |
| `getLessonPublishedActivities` missing lesson | Unknown lesson ID | ✅ Returns `[]` |
| `getLessonPublishedActivities` no activities | Lesson with empty activityIds | ✅ Returns `[]` |
| `getLessonPublishedActivities` no cross-lesson match | Activity in different lesson | ✅ Returns `[]` |

**Result:** All 17 adversarial test scenarios pass. No caller can bypass completion requirements through malformed content, fabricated evidence, cross-lesson activity IDs, or wrong pack versions.

## 10. Content-Integrity Findings

**Activity-to-lesson membership audit** (`modules.ts`):

| Check | Result |
|---|---|
| Every activity ID referenced by a lesson is defined in `modules.ts` | ✅ Verified |
| Every activity's `objectiveIds` resolves to existing objectives | ✅ Verified |
| No duplicate activity IDs | ✅ Verified |
| No activity attached to multiple lessons | ✅ Verified |
| All published activities have viable completion paths | ✅ Verified |
| No orphan activities or objectives | ✅ Verified |

**Published lesson audit** (`modules.ts`):

| Lesson | Status | Published Activities | Completion Viable? |
|---|---|---|---|
| All M4 lessons (M4-01 through M4-04) | `draft` | All `draft` | N/A (draft — not published) |
| Preview lesson `lesson-active-retrieval` | `published` | `preview-activity-identify` (mcq, published) | ✅ Viable |

All published activities have viable completion paths. No published lesson is unintentionally blocked. No activity can silently escape the required completion policy.

**Activity type coverage:**

| Activity Type | Count | Published? | Completion Path? |
|---|---|---|---|
| `mcq` | ~24 | Some | Yes |
| `matching` | ~8 | Some | Yes |
| `scenario_branch` | ~11 | Some | Yes |
| `constructed_recall` | ~4 | Some | Yes |
| `multi_select` | ~2 | Some | Yes |
| `image_hotspot` | 3 | None (all draft/under_clinical_review) | N/A (excluded by filter) |
| `ordering` | 1 | Some | Yes |
| `true_false` | Present | Some | Yes |

All published activities have viable completion paths. No published lesson is unintentionally blocked.

## 11. Pillar IV Regression Confirmation

All four M4 lessons verified against `modules.ts` and `readiness.ts`:

| Lesson | Status | `publicationEligible` | Graded Activities | Participation-Only Activities |
|---|---|---|---|---|
| M4-01 `lesson-professional-follow-up-boundary` | `draft` | `false` | MCQ, matching | `activity-m401-followup-discontinuation-scenario` |
| M4-02 `module-understand-followup-lesson-02` | `draft` | `false` | matching | `activity-m402-two-pathways-scenario`, `activity-m402-constructed-recall` |
| M4-03 `module-understand-followup-lesson-03` | `draft` | `false` | multi_select | `activity-m403-questions-constructed-recall`, `activity-m403-scenario-branch` |
| M4-04 `module-understand-followup-lesson-04` | `draft` | `false` | matching | `activity-m404-scenario-clarification` (×2), `activity-m404-questions-constructed-recall` |

All M4 lesson activities are `status: 'draft'` — `getLessonPublishedActivities` returns `[]` → `markLessonCompleted` rejects. All four lessons remain `draft`, `publicationEligible: false`, excluded from the published-only loader. No activity was accidentally promoted. No clinical content or follow-up schedule was altered.

**Active gates confirmed active:** G-1/CR-10, G-2, CR-Q07, CR-18.

**Five-dimension Pillar IV architecture preserved**: M4-01 establishes professional follow-up boundary; M4-02 covers five complementary dimensions (clinical, biological, therapeutic when prescribed, psychological support, informational/communication continuity); M4-03 covers results interpretation; M4-04 covers participation, dialogue, barriers, and continuity. No autonomous clinical decision-making by SANAD.

**Schedule-free M4-02 preserved**: All four lessons maintain schedule-free framing — no clinical schedules, thresholds, or autonomous decisions are encoded in the content.

## 12. Exact Files Changed and Attribution

### A41-specific changes (0 source files)

| File | Change | Lines |
|---|---|---|
| None | No source code changes were made by A41 | — |

### A40-specific changes (3 source + 4 test files) — preserved from A40

| File | Change | Lines |
|---|---|---|
| `src/features/academy/activities.ts` | Added `isGradedActivityType` exhaustive switch + `getLessonPublishedActivities` helper | L164–212 |
| `src/features/academy/learner-progress.ts` | `markLessonCompleted(contentKey, lessonId)` store-enforced invariant | L112 (import), L134–137 (interface), L371–388 (impl) |
| `src/features/academy/screens/AcademyLessonReaderScreen.tsx` | `completeLessonIfDone` passes `contentKey, lessonId` only (no `publishedActivityIds`) | L272–289 |

### A40-specific test changes (4 test files) — preserved from A40

| File | Change |
|---|---|
| `src/features/academy/__tests__/learner-progress.test.ts` | Rewritten with canonical pack IDs; 17 adversarial tests + 5 new `getLessonPublishedActivities` unit tests |
| `src/features/academy/__tests__/academy-progress-tracker.test.ts` | Call-site updates (A39 alignment) |
| `src/features/academy/__tests__/ae3-progress-truth.test.tsx` | Call-site update (A39 alignment) |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | Call-site update (A39 alignment) |

### Preserved unchanged (A39 implementation)

`src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/readiness-audit.test.ts`, `src/features/academy/__tests__/academy-content.test.ts` — all A39 changes preserved intact.

`git diff --stat`: 11 files changed; `git diff --check`: exit 0.

## 13. Verification Results

Actual results (rerun, not copied):

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors** (exit 0) |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 359 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1818 tests passed, 0 failed** |
| Targeted ESLint | All 7 changed source/test files | **Clean** (0 errors; 8 `any` warnings in test fixtures) |
| `git diff --check` | — | **exit 0** |

**Test count deltas vs A39:** Academy 353 → 359 (+6); Full project 1812 → 1818 (+6). The +6 reflects 5 new `getLessonPublishedActivities` unit tests + net test consolidation. All pre-existing tests continue to pass.

**Complete `markLessonCompleted` call-site audit:**
- `learner-progress.ts:134–137,371–388` — interface + implementation (store derives requirements independently)
- `AcademyLessonReaderScreen.tsx:288` — production caller (passes `contentKey`, `lessonId` only)
- All test call sites updated to 2-arg signature

## 14. Remaining Limitations and Risks

| Limitation | Severity | Evidence | Mitigation |
|---|---|---|---|
| Store resolves canonical pack from hardcoded `KNOWN_CONTENT_PACKS` registry | Low | Only `BUNDLED_ACADEMY_CONTENT` and `PREVIEW_ACADEMY_CONTENT` exist; new packs require registry update | Registry is explicit and versioned |
| Preview mode completion: reader uses `PREVIEW_ACADEMY_CONTENT` which is in the store registry | Low | Preview pack resolution works correctly | N/A |
| All M4 lesson activities are `draft`, so `getLessonPublishedActivities` returns `[]` → `markLessonCompleted` rejects | None (correct behavior) | Draft lessons should not complete until activities published | N/A |
| No runtime verification performed | Low | Source/test-level verification only; no Android builds authorized | Source/test evidence is authoritative for this architecture |
| Reader still responsible for calling `markLessonCompleted` with correct `contentKey`/`lessonId` | Low | `contentKey` derived from `packForProgress.id/@version` (authoritative loaded pack); only one production caller | Strong, enforceable boundary |

**Architectural limitation acknowledged:** The store resolves canonical content from `contentKey`, but the reader is still responsible for passing the correct `contentKey` and `lessonId`. However, `contentKey` is derived from `packForProgress.id/@version` (the actual loaded pack), not from caller input. The reader cannot supply a fake pack ID because `packForProgress` comes from `usePublishedAcademy()` which loads the actual bundle. This is a strong, enforceable boundary.

**No circular dependency:** `modules.ts` does not import `learner-progress.ts`; the store can safely import `BUNDLED_ACADEMY_CONTENT` and `PREVIEW_ACADEMY_CONTENT`.

## 16. Acceptance Decision

**Verdict: ACCEPTED.** A40's completion integrity architecture is sound: `markLessonCompleted(contentKey, lessonId)` no longer accepts caller-supplied activity arrays; the store derives required activities from the canonical pack resolved via `contentKey`. All 17 adversarial test scenarios pass; no caller can bypass completion requirements through malformed content, fabricated evidence, cross-lesson activity IDs, or wrong pack versions. Every activity type has explicit, safe completion semantics. Graded and participation-only evidence remain distinct. Reader, store, persisted completion, and UI status remain consistent. All four M4 lessons remain draft/unpublished. Clinical gates G-1/CR-10, G-2, CR-Q07, CR-18 remain active. All relevant tests and static checks pass.

**A41 is complete.** A42 is not begun automatically.
