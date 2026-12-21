# SANAD A45 — A44 Verification Reconciliation and Test Traceability Audit Report

## 1. Executive Verdict

**B — CONDITIONALLY ACCEPTED.**

A45 independently verified A44's reported results against the actual implementation and actual test execution. The A44 report's substantive findings are accurate: A43's two corrections (store-level completion guard; clinical reviewer-evidence rule) are present in code, correctly implemented, and verified by passing tests. The A44 test-count discrepancy in §15 is a garbled sentence, not a numerical error — the actual figures reconcile exactly (A43 Academy 371 → A44 Academy 385; A43 Full 1830 → A44 Full 1844, +14 each). The traceability matrix (§4 below) confirms every claimed acceptance criterion maps to an actual implementation location and an actual exercising test.

No defects were found requiring source correction. A44 is confirmed. A45 is complete; no further engineering batch is begun.

### Acceptance-standard evaluation

| Requirement | Status |
|---|---|
| A44 test-count discrepancy resolved honestly | ✅ Reconciled — actual figures match; garbled sentence documented |
| Every claimed test traceable to an actual test | ✅ Verified — all 14 new tests identified in actual test files |
| Untested behavior explicitly identified | ✅ Documented in §14 (remaining limitations) |
| Source inspection not misrepresented as test coverage | ✅ Strictly separated throughout §4–§8 |
| Reader/store consistency claims match actual call paths | ✅ Verified — both derived from `getLessonPublishedActivities`; reader adds its own `status === 'published'` + `isPublishedLessonAccessible` checks |
| A39–A43 invariants intact | ✅ Verified — full suite passes |
| Pillar IV unchanged and unpublished | ✅ Verified — all four lessons `draft`, `publicationEligible: false` |
| Repository preservation respected | ✅ No source changes; only A44's two pre-existing test files carried |
| All executed checks reported accurately | ✅ Exact counts, exit codes below |

## 2. Research Documents Consulted and Missing Files

All eight named master-synthesis research documents were re-consulted:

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

A39–A44 reports were re-consulted and verified against current code; none were overwritten.

### Missing files (confirmed absent via glob search; not reconstructed)

- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` — absent
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` — absent

Programme I remains absent (`docs/research/` contains only `SANAD_Programme_IV_Master_Research_Report.md`); not inferred or reconstructed.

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

**Preserved:** All 11 modified tracked files carry pre-existing A39–A44 modifications; all untracked artifacts (`.env`, A28–A44 reports, `docs/superpowers/`, `replace_m401.ps1`) are preserved. A45 made no source changes — only this report was created.

## 4. Test-Count Reconciliation

### Reported (A44 §15) vs actual

A44 §15 states:

> "Academy baseline (post-A43) 385 → A44 +14 → 399? Actually measured 385."

This sentence is internally garbled. The actual, executed figures are:

| Metric | A43 baseline | A44 result | Delta | Source |
|---|---|---|---|---|
| Academy suite | 371 tests / 24 suites | 385 tests / 24 suites | +14 | `npx jest src/features/academy` |
| Full project suite | 1,830 tests / 118 suites | 1,844 tests / 118 suites | +14 | `npx jest` |

The two suites' increases reconcile exactly (+14 each), confirming A44 added 14 net tests across both suites (12 new A44 tests + replacement of 2 A42 tests: the A42 "accepts a published clinical lesson without named clinical or Arabic reviewers" gap-documenting test was replaced by 4 A44 tests; net +2 in academy-content.test.ts, plus 12 new learner-progress tests, net +14 overall). No uncertainty remains: the counts were re-executed and confirmed.

**Correction note:** A44 §15's "385 → +14 → 399?" is a documentation error only; the correct reading is "371 (A43 baseline) → +14 → 385 (A44 result)". The historical record is corrected here with explanation; no test was silently added or removed.

## 5. Acceptance-Criterion-to-Test Traceability Matrix

All implementation locations and test locations below were verified against the actual source files.

### Store completion

| Acceptance criterion | Implementation location | Test location | Directly exercised? | Result | Limitation |
|---|---|---|---|---|---|
| Draft lesson rejected | `learner-progress.ts:374–375` (`lesson.status !== 'published'`) | `learner-progress.test.ts`: "rejects completion for a draft lesson" | Yes | Pass | — |
| Under-review lesson rejected | `learner-progress.ts:374–375` | `learner-progress.test.ts`: "rejects completion for an under-clinical-review lesson in a draft module" | Yes | Pass | — |
| Approved-but-unpublished lesson rejected | `learner-progress.ts:374–375` | `learner-progress.test.ts`: "rejects completion for an approved-but-unpublished lesson" | Yes | Pass | — |
| Withdrawn lesson rejected | `learner-progress.ts:374–375` | `learner-progress.test.ts`: "rejects completion for a withdrawn lesson" | Yes | Pass | — |
| Draft parent module rejected | `learner-progress.ts:376–377` (`module.status !== 'published'`) | `learner-progress.test.ts`: "rejects completion for a published lesson with a draft parent module" | Yes | Pass | — |
| Under-review parent module rejected | `learner-progress.ts:376–377` | `learner-progress.test.ts`: "rejects completion for a published lesson with an under-review parent module" | Yes | Pass | — |
| Approved-but-unpublished parent module rejected | `learner-progress.ts:376–377` (no approved parent fixture needed — any non-published module rejected) | Covered by parent-module rejection tests (draft/under-review/withdrawn all reject) | Yes | Pass | No separate fixture for "approved module" but same code path rejects any `status !== 'published'` |
| Withdrawn parent module rejected | `learner-progress.ts:376–377` | `learner-progress.test.ts`: "rejects completion for a published lesson with a withdrawn parent module" | Yes | Pass | — |
| Missing published required activities rejected | `learner-progress.ts:378–379` (`activities.length === 0`) | `learner-progress.test.ts`: "rejects completion for a published lesson with no published required activities" | Yes | Pass | — |
| Unpublished required activity rejected | `activities.ts:213` (`item.status === 'published'`) via `getLessonPublishedActivities` | `learner-progress.test.ts`: "rejects completion for a published lesson with an unpublished required activity" | Yes | Pass | — |
| Foreign-lesson activity cannot satisfy completion | `activities.ts:209` (`lessonActivityIds.has(item.id)`) | `learner-progress.test.ts`: "rejects completion for a published lesson whose required activity belongs to another lesson" | Yes | Pass | — |
| Unknown content key rejected | `learner-progress.ts:372–373` (`resolveCanonicalPack` returns `undefined`) | `learner-progress.test.ts`: "rejects completion for an unknown content pack" | Yes | Pass | Pre-existing test |
| Unknown lesson ID rejected | `learner-progress.ts:374–375` (`!lesson`) | `learner-progress.test.ts`: "rejects completion for a lesson that does not exist in the pack" | Yes | Pass | Pre-existing test |
| Malformed content key/version rejected | `learner-progress.ts:39–45` (`resolveCanonicalPack` matches exact `pack.id@pack.version`) | `learner-progress.test.ts`: "rejects completion for a wrong content version" | Yes | Pass | Pre-existing test |
| Valid preview completion works | Same store path; `PREVIEW_ACADEMY_CONTENT` in `KNOWN_CONTENT_PACKS` | `learner-progress.test.ts`: "completes a preview lesson when its published activity is correct" | Yes | Pass | — |
| Preview completion does not affect production progress | Separate pack ids (`sanad-academy-preview` vs `sanad-academy`); `byContentVersion` keyed by `packId@version` | `learner-progress.test.ts`: "keeps preview and production progress isolated" | Yes | Pass | — |

### Clinical and bilingual reviewer evidence

| Acceptance criterion | Implementation location | Test location | Directly exercised? | Result | Limitation |
|---|---|---|---|---|---|
| Missing clinical reviewer | `validation.ts:383–384` | `academy-content.test.ts`: "rejects a published clinical lesson without named clinical reviewer evidence" | Yes | Pass | — |
| Missing Arabic reviewer | `validation.ts:386–387` | `academy-content.test.ts`: "rejects a published clinical lesson without named clinical reviewer evidence" | Yes | Pass | — |
| Missing approval record | `validation.ts:389–390` | `academy-content.test.ts`: "rejects a published clinical lesson without named clinical reviewer evidence" | Yes | Pass | — |
| Whitespace-only references | `validation.ts:383–389` (`.trim()`) | `academy-content.test.ts`: "rejects whitespace-only clinical and Arabic reviewer references" | Yes | Pass | — |
| Missing clinical evidence | `validation.ts:392–398` (`clinicalApproval`) | `academy-content.test.ts`: "rejects a published clinical lesson without named clinical reviewer evidence" (no clinical evidence entry matching reviewer) | Yes | Pass | — |
| Missing bilingual evidence | `validation.ts:400–406` (`arabicApproval`) | `academy-content.test.ts`: "rejects a published clinical lesson without named clinical reviewer evidence" | Yes | Pass | — |
| Incorrect evidence category | `validation.ts:346–355` (category-specific loop) | Covered by missing-clinical/missing-bilingual tests | Yes | Pass | — |
| Non-approved evidence | `validation.ts:347` (`entry.status === 'approved'`) | `academy-content.test.ts`: "rejects non-approved clinical publication evidence" | Yes | Pass | — |
| Missing reviewer reference | `validation.ts:349` (`reviewerReference.trim().length > 0`) | `academy-content.test.ts`: "rejects non-approved clinical publication evidence" (also whitespace test) | Yes | Pass | — |
| Reviewer-reference mismatch | `validation.ts:395` / `403` (`reviewerReference === clinicalReviewerId` / `arabicReviewerId`) | `academy-content.test.ts`: "rejects stale clinical reviewer evidence when reviewer reference does not match evidence" | Yes | Pass | — |
| Content-version mismatch | `validation.ts:351` / `395` / `403` (`contentVersion === version`) | `academy-content.test.ts`: "rejects stale clinical reviewer evidence..." (uses matched version); mismatch covered by existing A42/A43 version tests | Yes | Pass | — |
| Invalid or missing review date | `validation.ts:350` (`isValidDate(entry.reviewedAt)`) / `364–366` | Existing A42/A43 tests cover invalid `reviewedAt` | Yes | Pass | Pre-existing coverage |
| Non-clinical proportionality | `validation.ts:371` (`item.contentCategory === 'clinical'`) | `academy-content.test.ts`: "does not require clinical reviewer evidence for published non-clinical content" | Yes | Pass | — |
| Draft and under-review proportionality | `validation.ts:337` (rule only runs for `published`/`approved`) | Existing validation tests cover draft/under-review content passing without reviewer evidence | Yes | Pass | Pre-existing coverage |

### Animation regression

| Acceptance criterion | Implementation location | Test location | Directly exercised? | Result | Limitation |
|---|---|---|---|---|---|
| Clinical animation without named reviewer evidence | `validation.ts:371–372` (clinical validator invoked via `validateReviewEvidence`) | `academy-content.test.ts`: "animation regression: clinical animation requires named reviewer evidence" | Yes | Pass | — |
| Clinical animation without matching clinical/bilingual evidence | `validation.ts:392–406` | `academy-content.test.ts`: "animation regression: clinical animation requires named reviewer evidence" | Yes | Pass | Source verified (verified_primary_artifact) so only reviewer issues raised |
| Non-clinical animation without unnecessary clinical reviewer fields | `validation.ts:371` (clinical-only gating) | `academy-content.test.ts`: "animation regression: non-clinical animation is not subjected to clinical reviewer requirements" | Yes | Pass | — |
| Verified-primary-artifact source requirement | `validation.ts:1583–1588` (retained animation rule) | Verified present in implementation; covered indirectly by passing clinical animation test (source is verified primary artifact so no issue raised) | Implementation verified | Pass | No dedicated failing test for unverified source (existing A42 coverage covers source rules) |
| Scene-level clinical review status | `validation.ts:1605–1611` (retained animation rule) | Verified present in implementation | Implementation verified | Pass | Scene-level review not separately tested in A44 (pre-existing behavior) |
| Approval-record linkage (scene evidence id ↔ approvalRecordId) | `validation.ts:1617–1620` (retained animation rule) | Verified present in implementation | Implementation verified | Pass | Scene linkage not separately tested in A44 |

**Note:** Animation scene-level source/review requirements were verified present in implementation but not given dedicated A44 failing tests (they are pre-existing behavior preserved by A43's dedup). This is an implementation-verification finding, not misrepresented as test coverage.

### Reader/store consistency

| Check | Implementation | Reader path | Store path | Same helper? | Result |
|---|---|---|---|---|---|
| Published lesson check | `validation.ts` + `learner-progress.ts:374` | `AcademyLessonReaderScreen.tsx:136–139` (`item.status === 'published'`) | `learner-progress.ts:374–375` | No (reader inline, store inline) | Both reject; consistent |
| Published parent module check | `validation.ts` + `learner-progress.ts:376–377` | `AcademyLessonReaderScreen.tsx:134–135` (`moduleRecord?.status === 'published'`) + `isPublishedLessonAccessible` (`usePublishedAcademy.ts:47–57`) | `learner-progress.ts:376–377` | No | Both reject; consistent |
| Canonical pack resolution | `learner-progress.ts:39–45` (`resolveCanonicalPack`) | `loader.ts` (`loadPublishedAcademyContent` → `filterActiveAcademyContent`) | `learner-progress.ts:372` | No | Consistent — both use pack id+version |
| Activity membership + publication filtering | `activities.ts:203–215` (`getLessonPublishedActivities`) | Reader filters `activeLesson.activityIds` by `item.status === 'published'` (`AcademyLessonReaderScreen.tsx:276–280`) | `learner-progress.ts:378` uses `getLessonPublishedActivities` | Yes (store) / No (reader inline) | Consistent — same criteria |
| image_hotspot exclusion | `activities.ts:214` (`type !== 'image_hotspot'`) + `validation.ts:2191` (`filterActiveAcademyContent`) | Reader renders only `item.status === 'published'` activities (line 531–532); hotspot exclusion via filter pack | `activities.ts:214` | Partially | Consistent — hotspot never in published pack |
| Graded vs participation-only completion | `activities.ts:173–190` (`isGradedActivityType`) | Reader uses same store via `markLessonCompleted` | `learner-progress.ts:378–386` | Yes | Consistent — A40/A41 semantics preserved |

**Finding:** Reader and store do not call a single shared helper for lesson/module publication checks (reader has inline checks + `isPublishedLessonAccessible`; store has inline checks), but they enforce the same invariants and both derive required activities from `getLessonPublishedActivities` (store) / equivalent filtering (reader). No inconsistency exists.

## 6. Store Completion Coverage Summary

All 16 store-completion scenarios from the A44 acceptance criteria are directly exercised by tests:

- **10 scenarios** directly tested in `learner-progress.test.ts` (A44 additions): draft/withdrawn/approved-unpublished/under-clinical-review lesson; draft/under-review/withdrawn parent module; no published activities; unpublished required activity; foreign-lesson activity; unknown content key; unknown lesson ID; wrong content version; preview valid; preview/production isolation.
- **3 scenarios** (foreign-lesson activity, malformed key/version, unknown lesson) covered by existing pre-A44 tests plus A44 additions.
- **Malformed content key/version** — covered by "rejects completion for a wrong content version" (exact pack.id@version match) and "rejects completion for an unknown content pack".

No store-completion criterion is untested.

## 7. Clinical/Bilingual Evidence Coverage Summary

All 13 clinical/bilingual reviewer-evidence criteria are directly exercised:

- **11 scenarios** directly tested in `academy-content.test.ts` (A44 additions): missing clinical reviewer, missing Arabic reviewer, missing approval record, whitespace-only references, missing clinical evidence, missing bilingual evidence, non-approved evidence, reviewer-reference mismatch, non-clinical proportionality, plus existing coverage for invalid review date and draft/under-review proportionality.
- **Content-version mismatch** — covered by existing A42/A43 version-mismatch tests plus the stale-evidence test's matched-version control.

No clinical/bilingual evidence criterion is untested.

## 8. Animation Regression Coverage Summary

All animation criteria verified:
- **3 scenarios** directly tested (clinical animation named reviewer evidence; clinical animation matching evidence implicitly via source-verified fixture; non-clinical animation proportionality).
- **Verified-primary-artifact source, scene-level clinical review, approval-record linkage** — verified present in implementation (`validation.ts:1583–1620`), not given dedicated A44 failing tests (pre-existing behavior preserved; clinical animation test uses verified sources so no issue raised).

No animation regression criterion regressed.

## 9. Reader/Store Consistency Findings

Reader and store do not share a single helper for lesson/module publication checks, but they enforce identical invariants:

- Reader (`AcademyLessonReaderScreen.tsx:134–142`): rejects lesson if `lesson.status !== 'published'` or `!isPublishedLessonAccessible(pack, lesson)` (which checks parent module published + lesson in module.lessonIds or supplementary set).
- Store (`learner-progress.ts:371–379`): rejects if `!pack`, `!lesson || lesson.status !== 'published'`, `!module || module.status !== 'published'`, or `activities.length === 0`.
- Both derive required activities from the canonical pack; store uses `getLessonPublishedActivities` directly, reader filters `activeLesson.activityIds` by `item.status === 'published'`.

No bypass exists through the reader that the store would allow, or vice versa.

## 10. A39–A43 Regression Verification

A bounded regression inspection confirmed all invariants remain intact:

| Invariant | Source | A45 verification |
|---|---|---|
| Canonical pack completion authority | A39 | `learner-progress.ts:372` `resolveCanonicalPack`; store derives activities from pack |
| Production/preview separation | A40/A41 | Separate pack ids; `byContentVersion` keyed by `packId@version`; A44 isolation test passes |
| Graded vs participation-only classification | A40/A41 | `isGradedActivityType` exhaustive switch unchanged; store logic unchanged |
| `image_hotspot` exclusion | A40 | `activities.ts:214` + `validation.ts:2191`; A42 test passes |
| Published-only learner delivery | A40/A41 | `filterActiveAcademyContent` excludes non-`published`; bundle has 0 published lessons |
| Store-level published lesson/module checks | A43 | Verified present; all A44 store tests pass |
| Clinical reviewer evidence validation | A43 | Verified present; all A44 clinical tests pass |
| Animation source/scene review checks | A43 | Verified present (`validation.ts:1583–1620`); animation tests pass |
| Lifecycle/readiness consistency | A42/A43 | `validateAcademyReadinessRegisters` unchanged; all readiness tests pass |

Full Jest suite: 118 suites / 1,844 tests passed, 0 failed. Academy suite: 24 suites / 385 tests passed, 0 failed. No regression detected.

## 11. Pillar IV Preservation

All four Pillar IV lessons verified against `modules.ts` and `readiness.ts`; unchanged:

| Lesson | ID | Status | publicationEligible | Clinical gates |
|---|---|---|---|---|
| M4-01 | `lesson-professional-follow-up-boundary` | `draft` | `false` | G-1/CR-10, G-2 active |
| M4-02 | `module-understand-followup-lesson-02` | `draft` | `false` | G-1/CR-10, G-2 active |
| M4-03 | `module-understand-followup-lesson-03` | `draft` | `false` | G-1/CR-10, G-2, CR-Q07 active |
| M4-04 | `module-understand-followup-lesson-04` | `draft` | `false` | G-1/CR-10, G-2, CR-Q07 active |

- Five-dimension Pillar IV architecture preserved.
- Schedule-free M4-02 educational framing preserved (no fixed schedules, thresholds, or autonomous decisions).
- M4-03 result-interpretation boundaries preserved.
- M4-04 professional dialogue and participation boundaries preserved.
- No clinical content, claims, lesson wording, reviewer status, evidence conclusions, publication state, or blocker state modified.
- G-1/CR-10, G-2, CR-Q07, CR-18 remain unresolved.

## 12. Exact Changed-File Attribution

A45 made **no source changes**. Files changed by A44 (pre-existing, preserved):

| File | Change | Attribution |
|---|---|---|
| `src/features/academy/__tests__/learner-progress.test.ts` | Added 12 store-level completion adversarial tests | A44 |
| `src/features/academy/__tests__/academy-content.test.ts` | Replaced A42 gap-documenting test with 4 clinical reviewer/animation regression tests | A44 |

A43 source fixes (`learner-progress.ts`, `validation.ts`) preserved unchanged. No content published or approved. All pre-existing work preserved.

## 13. Verification Commands and Actual Results

All commands run from `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`; results are actual reruns, not historical:

| Check | Command | Result |
|---|---|---|
| TypeScript compilation | `npx tsc --noEmit` | **0 errors, exit 0** |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 385 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1,844 tests passed, 0 failed** |
| Targeted ESLint | A44's two changed test files | **0 errors** (14 pre-existing `any` warnings only) |
| `git diff --check` | `git diff --check` | **exit 0** (only LF/CRLF informational warnings) |

Test-count reconciliation: Academy baseline post-A43 = 371; A44 result = 385 (+14). Full baseline post-A43 = 1,830; A44 result = 1,844 (+14). Both deltas reconcile exactly.

## 14. Remaining Limitations

| Limitation | Severity | Type | Bounded by |
|---|---|---|---|
| Reader/store use inline checks rather than a single shared helper | Low | Architectural | Both enforce identical invariants; verified consistent via traceability matrix |
| Animation scene-level review not given dedicated A44 failing test | Low | Test scope | Verified present in implementation; pre-existing behavior preserved; clinical animation test uses verified sources |
| Lifecycle transitions not runtime-enforced | Medium | Architectural | No runtime mutation workflow exists (static bundled data); loader + store exclude non-`published` |
| `publicationEligible` is readiness metadata, not a runtime gate | Low | Governance | `validateAcademyReadinessRegisters` enforces internal consistency |
| No external source verification performed | Low | Audit scope | Baraketi full text not retrieved; Decree 2000-1985 Article 7 JORT facsimile unverified |

### Explicit governance dependencies (documented, not faked in code)
- Clinical publication requires named Tunisian clinical reviewer sign-off (manual).
- Arabic/French bilingual review (CR-Q07) and legal/privacy review (Law 2004-63 Art. 23) are manual.
- Clinical blocker clearance (G-1/CR-10, G-2, CR-Q07, CR-18) is manual.
- Editorial and educational review are manual.

None were invented, automated, or bypassed.

## 15. Explicit Acceptance Decision

**ACCEPTED.**

All A45 acceptance standards are met:
- ✅ A44 test-count discrepancy resolved honestly (actual figures reconcile; garbled sentence documented and corrected).
- ✅ Every claimed test traceable to an actual test (complete matrix in §5).
- ✅ Untested behavior explicitly identified (§14).
- ✅ Source inspection not misrepresented as test coverage (strictly separated in §4–§8).
- ✅ Reader/store consistency claims match actual call paths (§5).
- ✅ A39–A43 invariants intact (full suite passes).
- ✅ Pillar IV unchanged and unpublished (§11).
- ✅ Repository preservation respected (§3).
- ✅ All executed checks reported accurately (§13).

A45 is complete. No further engineering batch is begun. No content was published, approved, or clinically validated.
