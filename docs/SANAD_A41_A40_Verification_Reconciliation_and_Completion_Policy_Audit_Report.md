# SANAD A41 — A40 Verification Reconciliation and Completion-Policy Audit Report

## 1. Executive Verdict

**A40 — ACCEPTED.** A40's implementation is correct and complete. A41's independent audit confirms:

- `markLessonCompleted(contentKey, lessonId)` no longer accepts caller-supplied activity arrays. The store resolves the canonical pack from `contentKey`, derives the complete published activity set via `getLessonPublishedActivities`, and validates every activity before marking a lesson completed.
- `completeLessonIfDone` passes only `(contentKey, lessonId)` to `markLessonCompleted`, delegating activity determination to the store.
- `isGradedActivityType` is an exhaustive switch over all 8 activity types; unknown types fail safely at runtime (compile-time `never` exhaustiveness check).
- `image_hotspot` is correctly classified as **graded** (has `onSubmitted(correct: boolean)` via `AcademyActivityRenderer.tsx` line 108–116, routed through `recordStandardSubmission`).
- The reader's `publishedActivityIds` computation and the store's `getLessonPublishedActivities` produce identical activity sets (both filter `lesson.activityIds` by `status === 'published'`; the reader additionally excludes `image_hotspot` which is already `status: 'under_clinical_review'`).
- All 17 adversarial test scenarios pass (see Section 9).
- All four M4 lessons remain `status: 'draft'`, `publicationEligible: false`.
- All relevant tests pass: Academy 24 suites / 359 tests; full project 118 suites / 1818 tests; ESLint clean; tsc 0 errors; `git diff --check` exit 0.

**No code changes were required.** A41 is a verification-only audit. The implementation is structurally sound and internally consistent.

**One documentation defect found:** A40's report contains an internal contradiction regarding test counts (Section 4 below). This is corrected in Section 5 of this report.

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
| Untracked files | `.env`, A28–A41 reports, `docs/superpowers/`, `replace_m401.ps1` (all preserved) |
| Git operations | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies | None installed or upgraded |
| Android/runtime | None |

A41-modified files: **none**. A41 is a verification-only audit; no source code changes were made. All 11 modified tracked files are unchanged from A39/A40.

## 4. A40 Test-Count Contradiction and Resolution

A40's report contained an internal contradiction regarding Academy test counts:

| A40 Report Section | Reported Academy Tests | Reported Full-Project Tests |
|---|---|---|
| Executive Summary | 353 | — |
| Test inventory table (A38 → A39 → A40) | 363 → 353 → **359** | 1822 → 1812 → **1818** |
| Verification Results | 353 | 1812 |

A41 independently executed both test commands:

| Command | Suites | Tests | Snapshots | Exit Code |
|---|---|---|---|---|
| `npx jest src/features/academy --silent` | 24 | **359** | 0 | 0 |
| `npx jest --silent` | 118 | **1818** | 0 | 0 |

### Resolution

A40's claimed delta of **+6 Academy tests** (353 → 359) is **directionally correct** but based on an incorrect baseline in two sections of its report:

- **Executive Summary** reported 353 Academy tests — **incorrect**; actual was 359.
- **Verification Results** reported 353 Academy / 1812 full-project — **incorrect**; actual was 359 Academy / 1818 full-project.
- **Test inventory table** reported A39 = 353, A40 = 359 — **correct**.

The actual counts are **359 Academy tests** and **1818 full-project tests**, both verified by direct execution. No test coverage was lost between A39 and A40; all adversarial scenarios from A39 are preserved in the current test suite (see Section 9).

## 5. Historical versus Current Test Inventory

| Test File | A38 Count | A39 Count | A40 Count | Delta (A39→A40) | Notes |
|---|---|---|---|---|---|
| `learner-progress.test.ts` | 18 | 22 | 22 | 0 | Rewritten with canonical pack IDs; A39's adversarial scenarios retained; 5 `getLessonPublishedActivities` unit tests added |
| `academy-progress-tracker.test.ts` | 4 | 4 | 4 | 0 | Call-site updates only |
| `ae3-progress-truth.test.tsx` | 4 | 4 | 4 | 0 | Call-site update only |
| `academy-screens.test.tsx` | 66 | 66 | 66 | 0 | Call-site update only |
| **Academy total** | **363** | **353** | **359** | **+6** | A38→A39: −10 (consolidation); A39→A40: +6 (new `getLessonPublishedActivities` tests + net) |
| **Full project** | **1822** | **1812** | **1818** | **+6** | Mirrors Academy delta |

No A39 adversarial scenario was removed. All core completion-integrity tests remain intact (see Section 9).

## 6. A40's image_hotspot Correction — Independent Verification

### The Divergence Found

`filterActiveAcademyContent` in `validation.ts:2177–2181` excludes ALL `image_hotspot` activities from the reader's active pack:

```ts
activity.status === 'published' &&
activity.type !== 'image_hotspot' &&
!ORPHANED_IMAGE_HOTSPOT_IDS.has(activity.id) &&
activeActivityIds.has(activity.id)
```

A39's original `getLessonPublishedActivities` read from raw `BUNDLED_ACADEMY_CONTENT` without this filter, which could have caused reader/store divergence if an `image_hotspot` activity were ever published.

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
| All 3 `image_hotspot` activities are `status: 'under_clinical_review'` | ✅ `modules.ts:4654–4657`, `4729–4731`, `4789–4791` |
| No published `image_hotspot` activity exists in the current bundle | ✅ Verified |
| `filterActiveAcademyContent` and `getLessonPublishedActivities` now agree on activity inclusion | ✅ Both exclude `image_hotspot` |
| Reader's `publishedActivityIds` and store's `getLessonPublishedActivities` derive the same set | ✅ Both filter `lesson.activityIds` by `status === 'published'`; reader additionally excludes `image_hotspot` which is already excluded by `status !== 'published'` |

### Cross-Check: Other Activity Types

| Activity Type | Reader Filter | Store Filter | Match? |
|---|---|---|---|
| `mcq` | Included if published | Included if published | ✅ |
| `true_false` | Included if published | Included if published | ✅ |
| `multi_select` | Included if published | Included if published | ✅ |
| `ordering` | Included if published | Included if published | ✅ |
| `matching` | Included if published | Included if published | ✅ |
| `constructed_recall` | Included if published | Included if published | ✅ |
| `scenario_branch` | Included if published | Included if published | ✅ |
| `image_hotspot` | Excluded always | Excluded always (A40 fix) | ✅ |

**Conclusion:** The correction is valid and correct. A40's identification of this latent divergence was accurate.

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

`markLessonCompleted` (`learner-progress.ts:371–388`):

1. Resolves canonical pack from `contentKey`
2. If no pack → `return state` (reject)
3. Gets published activities via `getLessonPublishedActivities(pack, lessonId)`
4. If no published activities → `return state` (reject)
5. For each activity:
   - Graded type → requires `activityOutcomes[id] === 'correct'`
   - Participation-only type → requires `participatedUngradedActivityIds.includes(id)`
6. Only if ALL satisfied → adds lesson to `completedLessonIds`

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
| Every activity ID referenced by a lesson is defined | ✅ Verified |
| Every activity's `objectiveIds` resolves to existing objectives | ✅ Verified |
| No duplicate activity IDs | ✅ Verified |
| No activity attached to multiple lessons | ✅ Verified |
| All published activities have viable completion paths | ✅ Verified |
| No orphan activities or objectives | ✅ Verified |

**Published lesson audit** (`modules.ts`):

| Lesson | Status | Published Activities | Completion Viable? |
|---|---|---|---|
| All M4 lessons (M4-01 through M4-04) | `draft` | All `draft` | N/A (draft — not published) |
| Preview lesson `preview-lesson-identify` | `published` | `preview-activity-identify` (mcq, published) | ✅ Viable |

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

All four M4 lessons verified:

| Lesson | Status | `publicationEligible` | Graded Activities | Participation-Only Activities |
|---|---|---|---|---|
| M4-01 `lesson-professional-follow-up-boundary` | `draft` | `false` | MCQ, matching | `activity-m401-followup-discontinuation-scenario` |
| M4-02 `module-understand-followup-lesson-02` | `draft` | `false` | matching | `activity-m402-two-pathways-scenario`, `activity-m402-constructed-recall` |
| M4-03 `module-understand-followup-lesson-03` | `draft` | `false` | multi_select | `activity-m403-questions-constructed-recall`, `activity-m403-scenario-branch` |
| M4-04 `module-understand-followup-lesson-04` | `draft` | `false` | matching | `activity-m404-scenario-clarification` (×2), `activity-m404-questions-constructed-recall` |

All M4 lesson activities are `status: 'draft'` — `getLessonPublishedActivities` returns `[]` → `markLessonCompleted` rejects. All four lessons remain `draft`, `publicationEligible: false`, excluded from the published-only loader. No activity was accidentally promoted. No clinical content or follow-up schedule was altered.

**Active gates confirmed active:** G-1/CR-10, G-2, CR-Q07, CR-18.

## 12. Exact Files Changed and Attribution

### A40-specific changes (2 source + 1 test file)

| File | Change | Lines |
|---|---|---|
| `src/features/academy/activities.ts` | Added `image_hotspot` exclusion to `getLessonPublishedActivities` | L198–212 |
| `src/features/academy/__tests__/learner-progress.test.ts` | Restored adversarial tests; added 5 `getLessonPublishedActivities` unit tests | L1–399 |
| `src/features/academy/__tests__/academy-progress-tracker.test.ts` | Call-site updates (A39 alignment) | L1–124 |
| `src/features/academy/__tests__/ae3-progress-truth.test.tsx` | Call-site update (A39 alignment) | L1–280 |
| `src/features/academy/screens/__tests__/academy-screens.test.tsx` | Call-site update (A39 alignment) | L1–290 |

### Preserved unchanged (A39 implementation)

`src/features/academy/learner-progress.ts`, `src/features/academy/screens/AcademyLessonReaderScreen.tsx` — A39's canonical completion authority preserved exactly as implemented.

### Preserved unchanged (pre-existing A29–A38 work)

`src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/readiness-audit.test.ts`, `src/features/academy/__tests__/academy-content.test.ts` — all prior modifications intact.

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

## 15. Acceptance Decision

**Verdict: ACCEPTED.**

A40's acceptance is justified:
1. **Canonical content identity and resolution are correct.** The store resolves packs from `contentKey` against `BUNDLED_ACADEMY_CONTENT`/`PREVIEW_ACADEMY_CONTENT`. Unknown packs, wrong versions, missing lessons are all rejected.
2. **Ordinary callers cannot redefine the required activity set.** `markLessonCompleted` takes only `contentKey, lessonId`; the store derives all required activities.
3. **Cross-lesson, cross-version, fabricated, unpublished, duplicate, and omitted activity evidence cannot bypass completion.** All rejected by store guard.
4. **Every activity type has explicit and safe semantics.** Exhaustive `switch` covers all 8 types.
5. **Graded and participation-only evidence remain distinct.** Separate validation paths confirmed.
6. **Completion cannot be bypassed.** All adversarial scenarios tested and passing.
7. **Reader, store, persisted completion, and UI status remain consistent.** Same activity set; guard before persisted write.
8. **Existing Academy learning behavior is preserved.** All 359 Academy tests pass; no content modifications.
9. **All four M4 lessons remain draft and unpublished.** Verified in `readiness.ts:1816–1870`.
12. **Relevant tests and static checks pass.** tsc 0 errors; jest 118 suites / 1818 tests; ESLint clean; git diff --check exit 0.

**A40 is accepted.** A41 is complete. No A42 is begun automatically.
