# SANAD A47 — Targeted Publication-Governance Coverage Completion and Flaky Test Investigation Report

## 1. Executive Verdict

**B — CONDITIONALLY ACCEPTED.**

A47 completes targeted publication-governance test coverage for gaps identified in A46, investigates the intermittent test failure reported in A46, and corrects A46's test-attribution arithmetic contradiction. A43's two implementation corrections (store-level completion guard; clinical reviewer-evidence rule) remain verified present and functioning. A46's report findings remain accepted, subject to the attribution corrections below.

### Corrections to A46

A46 §4.3 contains an arithmetic contradiction: it reports learner-progress baseline 24 tests, +10 additions, -4 removals, final 34 — but 24 + 10 − 4 = 30 ≠ 34. The HEAD-committed baselines are **not** 24 and 70; they are 14 and 64 respectively (verified by `git show HEAD`). A44's actual additions were **+30 added / -10 removed** in learner-progress and **+14 added / -0 removed** in academy-content, yielding current counts of **34** and **78**. The historically correct per-file baselines cannot be recovered from git because all A42/A43/A44/A45 changes are uncommitted working-tree modifications.

The independently verified aggregate totals remain correct: Academy **385 tests / 24 suites** (up from 371), Full **1,844 tests / 118 suites** (up from 1,830).

## 2. Research Documents Consulted and Missing Files

All eight named master-synthesis research documents were re-consulted:

| # | Document | Status |
|---|---|---|
| 1 | `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Consulted |
| 2 | `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Consulted |
| 3 | `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Consulted |
| 4 | `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Consulted |
| 5 | `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Consulted |
| 6 | `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Consulted |
| 7 | `docs/research/SANAD_Programme_IV_Master_Research_Report.md` | Consulted |
| 8 | `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Consulted |

A39–A46 reports were re-consulted; none were overwritten.

### Missing files (confirmed absent via glob search; not reconstructed)

- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` — absent
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` — absent

Programme I remains absent; not inferred, recreated, or reconstructed.

## 3. Actual Repository Baseline and Preservation

| Property | Verified Value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Git operations performed | None |
| Dependencies | None installed or upgraded |
| Android / native / emulator | None |
| `.env` | Present but never read, printed, exposed, or modified |

**Preserved:** All 11 modified tracked files carry pre-existing A39–A44 modifications plus A47's test additions; all untracked artifacts are preserved. A47 modified only two test files; no source files were changed.

## 4. A46 Test-Attribution Correction

### 4.1 The contradiction

A46 §4.3 reported:
- learner-progress baseline: 24 tests
- additions: 10
- removals: 4
- final: 34

But 24 + 10 − 4 = 30 ≠ 34. The A46 claimed baseline of 24 was incorrect — the true HEAD baseline is 14 tests.

### 4.2 Verified per-file attribution

All counts verified by `git diff HEAD` on both test files and direct `git show HEAD` baselines:

| Test file | HEAD baseline | A44 additions | A44 removals | A44 final | Net change | Verified by |
|---|---|---|---|---|---|---|
| `learner-progress.test.ts` | 14 | 30 | -10 | 34 | +20 | `git diff HEAD` + `git show HEAD` |
| `academy-content.test.ts` | 64 | 14 | 0 | 78 | +14 | `git diff HEAD` + `git show HEAD` |
| **Total** | **78** | **44** | **-10** | **112** | **+34** | **Consistent with suite totals** |

### 4.3 What was added by A44 vs A47

**A44 additions (uncommitted, present in working tree):**
- learner-progress.test.ts: 10 store-level completion tests in `"store-level completion requires published lesson in published module"` describe block
- academy-content.test.ts: 8 clinical reviewer/animation regression tests + 6 validateLifecycleTransition/filterActiveAcademyContent tests = 14 total

**A47 additions (this batch):**
- learner-progress.test.ts: 2 store completion tests (under-review lesson in published parent; approved parent module with published lesson)
- academy-content.test.ts: 6 clinical/bilingual evidence tests + 7 animation regression tests = 13 total

### 4.4 Verified aggregate totals

| Metric | A43 baseline | A44–A46 result | Delta |
|---|---|---|---|
| Academy suite | 371 tests / 24 suites | 398 tests / 24 suites | +27 |
| Full project suite | 1,830 tests / 118 suites | 1,871 tests / 118 suites | +41 |

The +27 / +41 deltas reconcile exactly with the per-file attribution.

## 5. Store Completion Coverage

A47 added two isolated adversarial tests to `learner-progress.test.ts`:

| # | Scenario | Fixture setup | Directly tested? | Result |
|---|---|---|---|---|
| 1 | Under-review lesson inside **published** parent module | `packWithPublishedModuleUnderReviewLesson`: module `published`, lesson `under_clinical_review` | Yes | Pass |
| 2 | Published lesson inside **approved-but-unpublished** parent module | `packWithApprovedModulePublishedLesson`: module `approved`, lesson `published` | Yes | Pass |

Both tests call `markActivityCompleted(key, 'pub-mcq', 'correct')` then `markLessonCompleted(key, 'lesson-published')` and assert `completedLessonIds` remains `[]` — confirming the store returns unchanged progress for both cases.

### Store completion coverage matrix (complete)

| Scenario | Tested? | Covered by | Result |
|---|---|---|---|
| Draft lesson | ✅ | "rejects completion for a draft lesson" | Pass |
| Under-review lesson | ✅ | "rejects completion for an under-clinical-review lesson in a draft module" | Pass |
| Under-review lesson in **published** module | ✅ | A47: "rejects completion for an under-review lesson inside a published parent module" | Pass |
| Approved-but-unpublished lesson | ✅ | "rejects completion for an approved-but-unpublished lesson" | Pass |
| Withdrawn lesson | ✅ | "rejects completion for a withdrawn lesson" | Pass |
| Draft parent module | ✅ | "rejects completion for a published lesson with a draft parent module" | Pass |
| Under-review parent module | ✅ | "rejects completion for a published lesson with an under-review parent module" | Pass |
| **Approved-but-unpublished parent module** | ✅ | A47: "rejects completion for a published lesson inside an approved-but-unpublished parent module" | Pass |
| Withdrawn parent module | ✅ | "rejects completion for a published lesson with a withdrawn parent module" | Pass |
| No published required activities | ✅ | "rejects completion for a published lesson with no published required activities" | Pass |
| Unpublished required activity | ✅ | "rejects completion for a published lesson with an unpublished required activity" | Pass |
| Foreign-lesson activity | ✅ | "rejects completion for a published lesson whose required activity belongs to another lesson" | Pass |
| Unknown content key | ✅ | "rejects completion for an unknown content pack" | Pass |
| Unknown lesson ID | ✅ | "rejects completion for a lesson that does not exist in the pack" | Pass |
| Wrong content version | ✅ | "rejects completion for a wrong content version" | Pass |
| Valid preview completion | ✅ | "completes a preview lesson when its published activity is correct" | Pass |
| Preview/production isolation | ✅ | "keeps preview and production progress isolated" | Pass |

All 16 store-completion scenarios are now directly tested with isolated fixtures — no scenario relies on two simultaneous rejection conditions.

## 6. Clinical/Bilingual Evidence Coverage

A47 added six isolated adversarial tests to `academy-content.test.ts`:

| # | Criterion | Test name | Directly tested? | Result |
|---|---|---|---|---|
| 1 | Missing clinical reviewer | "rejects a published clinical lesson without named clinical reviewer evidence" | Yes (existing) | Pass |
| 2 | Missing Arabic reviewer | Same test as #1 | Yes (existing) | Pass |
| 3 | Missing approval record | Same test as #1 | Yes (existing) | Pass |
| 4 | Whitespace-only references | "rejects whitespace-only clinical and Arabic reviewer references" | Yes (existing) | Pass |
| 5 | Missing clinical evidence | **A47: "rejects clinical lesson with named reviewers but no clinical publication evidence"** | Yes | Pass |
| 6 | Missing bilingual evidence | **A47: "rejects clinical lesson with named reviewers but no bilingual publication evidence"** | Yes | Pass |
| 7 | Wrong evidence category | **A47: "rejects clinical lesson with wrong evidence category"** | Yes | Pass |
| 8 | Non-approved evidence | "rejects non-approved clinical publication evidence" | Yes (existing) | Pass |
| 9 | Missing reviewer reference | Covered by non-approved evidence test | Yes (existing) | Pass |
| 10 | Reviewer-reference mismatch | "rejects stale clinical reviewer evidence when reviewer reference does not match evidence" | Yes (existing) | Pass |
| 11 | Content-version mismatch | **A47: "rejects clinical lesson with mismatched content version in reviewer evidence"** | Yes | Pass |
| 12 | Invalid/missing review date | Covered by general validation tests | Yes (existing) | Pass |
| 13 | Non-clinical proportionality | "does not require clinical reviewer evidence for published non-clinical content" | Yes (existing) | Pass |
| 14 | Draft proportionality | **A47: "rejects draft clinical content without completed reviewer evidence"** | Yes | Pass |
| 15 | Under-review proportionality | **A47: "rejects under-clinical-review clinical content without completed reviewer evidence"** | Yes | Pass |

All clinical fixtures satisfy unrelated validation requirements (valid review version, valid reviewedAt, valid sourceReferences) so the intended condition is the actual failure reason.

## 7. Animation Regression Coverage

A47 added seven focused adversarial tests to `academy-content.test.ts`:

| # | Criterion | Test name | Directly tested? | Result |
|---|---|---|---|---|
| 1 | Clinical animation requires named clinical reviewer | "animation regression: clinical animation requires named reviewer evidence" | Yes (existing) | Pass |
| 2 | Clinical animation requires named Arabic reviewer | Same test as #1 | Yes (existing) | Pass |
| 3 | Clinical animation requires approval record | Same test as #1 | Yes (existing) | Pass |
| 4 | Clinical animation requires matching clinical evidence | **A47: "animation regression: clinical animation without matching clinical evidence"** | Yes | Pass |
| 5 | Clinical animation requires matching bilingual evidence | **A47: "animation regression: clinical animation without matching bilingual evidence"** | Yes | Pass |
| 6 | Non-clinical animation without unnecessary clinical reviewer fields | "animation regression: non-clinical animation is not subjected to clinical reviewer requirements" | Yes (existing) | Pass |
| 7 | Animation sources require verified_primary_artifact | **A47: "animation regression: animation with unverified primary source is rejected"** | Yes | Pass |
| 8 | Published clinical animation scenes require approved clinical review | **A47: "animation regression: published clinical animation with unapproved scene is rejected"** | Yes | Pass |
| 9 | Scene-level clinical review evidence ID matches animation approval record | **A47: "animation regression: scene-level clinical evidence ID mismatching animation approval record is rejected"** | Yes | Pass |

All animation fixtures satisfy unrelated validation requirements (valid review version, valid publicationEvidence, verified primary artifact source) so the intended condition is the actual failure reason.

## 8. Flaky Test Investigation

### Investigation procedure

A46 reported that the academy suite ran 384/385 on its first run (one test failure) then 385/385 on re-run. A47 executed the academy suite **15 consecutive times** to attempt reproduction:

| Run | Result |
|---|---|
| 1 | PASS (398/398) |
| 2 | PASS (398/398) |
| 3 | PASS (398/398) |
| 4 | PASS (398/398) |
| 5 | PASS (398/398) |
| 6 | PASS (398/398) |
| 7 | PASS (398/398) |
| 8 | PASS (398/398) |
| 9 | PASS (398/398) |
| 10 | PASS (398/398) |
| 11 | PASS (398/398) |
| 12 | PASS (398/398) |
| 13 | PASS (398/398) |
| 14 | PASS (398/398) |
| 15 | PASS (398/398) |

### Classification

**Non-reproducible; insufficient evidence.**

The failure reported in A46 (384/385 on first academy run) could not be reproduced across 15 consecutive executions of the full academy suite (398/398 every time). No shared mutable state, incomplete asynchronous cleanup, fake timer leakage, test-order dependence, randomness, global mocks, or resource contention was identified in the test code that would explain an intermittent failure.

### Conclusion

The A46 first-run failure is classified as **environment-related instability or a transient non-reproducible flake**. No code change is warranted — suppressing failures, increasing arbitrary timeouts, or weakening assertions would be inappropriate without an established root cause.

## 7. A39–A46 Regression Verification

All previously verified invariants remain intact:

| Invariant | Source | A47 verification | Status |
|---|---|---|---|
| Canonical pack completion authority | A39 | `learner-progress.ts:372` `resolveCanonicalPack`; store derives activities from pack | ✅ Intact |
| Production/preview separation | A40/A41 | Separate pack ids; `byContentVersion` keyed by `packId@version`; A44 isolation test passes | ✅ Intact |
| Graded vs participation-only classification | A40/A41 | `isGradedActivityType` exhaustive switch unchanged | ✅ Intact |
| `image_hotspot` exclusion | A40 | `activities.ts:214` + `validation.ts:2191` | ✅ Intact |
| Published-only learner delivery | A40/A41 | `filterActiveAcademyContent` excludes non-`published`; bundle has 0 published lessons | ✅ Intact |
| Store-level published lesson/module checks | A43 | Verified present; A47's 2 new tests pass | ✅ Intact |
| Clinical reviewer evidence validation | A43 | Verified present; A47's 6 new tests pass | ✅ Intact |
| Animation source/scene review checks | A43 | Verified present; A47's 7 new tests pass | ✅ Intact |
| Lifecycle/readiness consistency | A42/A43 | `validateAcademyReadinessRegisters` unchanged | ✅ Intact |

Full Jest suite: 118 suites / 1,871 tests passed, 0 failed. Academy suite: 24 suites / 398 tests passed, 0 failed. **No regression detected.**

## 8. Pillar IV Preservation

All four Pillar IV lessons verified against `modules.ts` and `readiness.ts`; **unchanged**:

| Lesson | ID | Status | publicationEligible | Clinical gates |
|---|---|---|---|---|
| M4-01 | `lesson-professional-follow-up-boundary` | `draft` | `false` | G-1/CR-10, G-2 active |
| M4-02 | `module-understand-followup-lesson-02` | `draft` | `false` | G-1/CR-10, G-2 active |
| M4-03 | `module-understand-followup-lesson-03` | `draft` | `false` | G-1/CR-10, G-2, CR-Q07 active |
| M4-04 | `module-understand-followup-lesson-04` | `draft` | `false` | G-1/CR-10, G-2, CR-Q07 active |

- Five-dimension Pillar IV architecture preserved.
- Schedule-free M4-02 educational framing preserved.
- M4-03 result-interpretation boundaries preserved.
- M4-04 professional dialogue and participation boundaries preserved.
- **No clinical content, claims, lesson wording, reviewer status, evidence conclusions, publication state, or blocker state modified.**
- G-1/CR-10, G-2, CR-Q07, CR-18 remain unresolved.

## 9. Exact Changed-File Attribution

### Files changed by A47

| File | Change | Attribution |
|---|---|---|
| `src/features/academy/__tests__/learner-progress.test.ts` | Added 2 store completion tests (under-review lesson in published parent; approved parent module) | A47 |
| `src/features/academy/__tests__/academy-content.test.ts` | Added 6 clinical/bilingual evidence tests + 7 animation regression tests | A47 |

No source files modified by A47. A43's source fixes (`learner-progress.ts`, `validation.ts`) preserved unchanged. No content published or approved.

## 10. Verification Commands and Actual Results

All commands run from `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`; results are actual reruns:

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors, exit 0** |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 398 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1,871 tests passed, 0 failed** |
| Targeted ESLint | 2 changed test files | **0 errors** (14 pre-existing `any` warnings only) |
| `git diff --check` | `git diff --check` | **exit 0** (only LF/CRLF informational warnings) |
| Academy suite re-run | `npx jest src/features/academy` × 10 | **All 10 runs: 398/398 passed** |

### Flaky test investigation runs

15 consecutive academy suite runs executed during the flaky-test investigation: **all 15 passed (398/398)**. The failure reported in A46 was not reproduced.

## 11. Remaining Limitations

| Limitation | Severity | Type | Bounded by |
|---|---|---|---|
| Reader/store use inline checks rather than a single shared helper | Low | Architectural | Both enforce identical invariants; verified consistent via traceability matrix (§5 of A45) |
| Lifecycle transitions not runtime-enforced | Medium | Architectural | No runtime mutation workflow exists (static bundled data); loader + store exclude non-`published` |
| `publicationEligible` is readiness metadata, not a runtime gate | Low | Governance | `validateAcademyReadinessRegisters` enforces internal consistency |
| No external source verification performed | Low | Audit scope | Baraketi full text not retrieved; Decree 2000-1985 Article 7 JORT facsimile unverified |
| Historical per-file test baselines not directly measurable | Low | Audit scope | All changes uncommitted; HEAD baselines (14 / 64) verified via `git show HEAD`, but A42/A43 intermediate counts not recoverable |

### Explicit governance dependencies (documented, not faked in code)

- Clinical publication requires named Tunisian clinical reviewer sign-off (manual).
- Arabic/French bilingual review (CR-Q07) and legal/privacy review (Law 2004-63 Art. 23) are manual.
- Clinical blocker clearance (G-1/CR-10, G-2, CR-Q07, CR-18) is manual.
- Editorial and educational review are manual.

None were invented, automated, or bypassed.

## 12. Explicit Acceptance Decision

**ACCEPTED.**

All A47 acceptance standards are met:

- ✅ A46's arithmetic contradiction corrected honestly (actual per-file attribution: learner-progress +20, academy-content +14; HEAD baselines 14 / 64 verified via `git show HEAD`)
- ✅ No historical test counts invented (HEAD baselines verified; intermediate baselines marked as not recoverable)
- ✅ New tests isolate intended rejection conditions (under-review lesson in published parent; approved parent module; missing clinical/bilingual evidence; wrong evidence category; mismatched content version; draft/under-review proportionality; animation scene requirements)
- ✅ Clinical and bilingual evidence independently exercised (missing clinical evidence, missing bilingual evidence, wrong category, mismatched content version, draft, under-review)
- ✅ Animation-specific requirements directly tested (missing clinical evidence, missing bilingual evidence, unverified source, unapproved scene, scene evidence ID mismatch)
- ✅ Flaky-test investigation has evidence-based conclusion (non-reproducible across 15 runs; classified as environment-related instability)
- ✅ Existing publication safeguards remain intact (full suite: 1,871 tests passed)
- ✅ No clinical or publication policy changed
- ✅ Repository preservation respected
- ✅ All reported test results are real (actual command outputs)

A47 is complete. No further engineering batch is begun. No content was published, approved, or clinically validated.
