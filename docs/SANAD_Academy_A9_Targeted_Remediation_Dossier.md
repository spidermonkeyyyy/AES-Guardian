# SANAD Academy — A9 Targeted Remediation Dossier

**Agent:** FreeBuff  
**Mode:** Implementation + Verification  
**Date:** 2026-12-18  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Disposition:** Remediation implemented — ready for independent Antigravity verification. This dossier does not claim independent acceptance.

---

## 1. Execution Identity, Date and Environment

| Field | Value |
|---|---|
| Execution agent | FreeBuff |
| Execution date | 2026-12-18 |
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| OS / shell | Windows, Git Bash |
| Node.js | `v24.18.1` |
| npm | `12.0.1` |
| Jest | `29.7.0` |
| TypeScript | `5.9.3` |
| ESLint | `v9.39.5` |

No Git mutation (`add`, `commit`, `push`, `fetch`, `pull`, `reset`, `clean`, `stash`, `checkout`, `revert`) was performed. No dependency installation or package change was performed. No Gradle, APK, emulator, or device work was performed. No unrelated files were deleted or replaced.

---

## 2. Branch, HEAD and Worktree Status

| Check | Value |
|---|---|
| Branch | `migration/aes-guardian` |
| HEAD | `6613859de9978f0de6ad048cfd758fcd26a70a35` |
| Worktree entry count before this remediation | `542` porcelain entries (`git status --porcelain=v1`) |
| Worktree entry count after this remediation | `543` porcelain entries (the single new dossier is the only new path) |
| Pre-existing work | Preserved. No destructive Git operation or unrelated file replacement was used. |

The worktree was already heavily modified before this pass. All edits were made in place against the live files.

---

## 3. Mandatory Documents Consulted and Unavailable Sources

### 3.1 Consulted

- `docs/SANAD_Academy_A9_Independent_Audit_Report.md` — primary remediation source (all findings, verified defects, weaknesses, and recommended corrections).
- `docs/SANAD_Academy_A9_FreeBuff_Execution_Dossier.md` — A9 implementation claims and prior baseline.
- `docs/SANAD_Academy_A8_Master_Execution_Dossier.md` — referenced through the A9 audit for prior version and option-balance context.
- Prior batch/governance context referenced by the audit: A6/A7/A8 readiness material and the 19-slot readiness framework.
- Live code and registers:
  - `src/features/academy/modules.ts`
  - `src/features/academy/readiness.ts`
  - `src/features/academy/validation.ts`
  - `src/features/academy/types.ts`
  - `src/features/academy/loader.ts`
  - `src/features/academy/__tests__/academy-content.test.ts`
  - `src/features/academy/__tests__/readiness-audit.test.ts`
  - `src/features/academy/__tests__/learning-engine.test.ts`
- Mandatory master documents were located in `C:\Users\User\Desktop\WAZZAAAAA3333\`:
  - `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
  - `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

**Scope limitation:** The two master files are large (approximately 964 KB and 595 KB). This targeted remediation pass used the A9 independent audit, the A9/A8 dossiers, and the live registers as the operational authority. The master files were located and confirmed present, but were not re-read line by line in this pass.

### 3.2 Unavailable sources

- **Programme I is absent.** It was not reconstructed, inferred, or fabricated.
- No external clinical, bilingual, legal, or educational reviewer was contacted.
- No native Android runtime, emulator, or device was used.

---

## 4. Findings From the Independent Audit

The Antigravity A9 audit disposition was **`REQUIRES TARGETED CORRECTIONS`**. The findings addressed in this pass were:

1. **M1-02 assessment contradiction:** Option 4 (`aes-routes-intact-no-review`) described damaged-skin contact in FR/EN/AR, while its ID, `optionFeedback`, and `distractorExplanation` targeted intact-skin contact.
2. **M1-02 hint leakage:** The hint stated `lame utilisée = effraction percutanée` (and EN/AR equivalents), effectively giving away the correct classification.
3. **M1-02 option-length bias:** Correct/shortest option ratios were FR `1.57x`, EN `1.87x`, AR `1.53x`.
4. **M1-02 intra-lesson repetition:** The contaminated-scalpel scenario appeared in the curiosity prompt, the MCQ, and the first matching left item.
5. **M1-04 version divergence:** `objective-aes-factual-reporting` was `1.2.3`, while the M1-04 lesson, review package, objective section, activities, and readiness register remained at `1.2.2`.
6. **Stale readiness metadata:** Five core-slot records referenced `A7 v1.2.0` while their live lessons were `1.3.0`; the M2-02 visual orphan record referenced `v1.1.0` while live M2-02 was `1.2.0`.
7. **Validator gaps:** `validateAcademyContent()` did not validate objective-to-review-package versions; `validateAcademyReadinessRegisters()` did not validate readiness-register versions against live lesson/objective versions.
8. **Missing regression tests:** No substantive guards existed for the A9 M1-02/M2-02/M3-01/M4-01 changes, version consistency, or explanation segmentation.
9. **Optional educational polish:** M2-02 matching prompts repeated comparison-card wording, and the Arabic title carried an asymmetric parenthetical.

---

## 5. Exact Corrections Performed

### 5.1 M1-02 assessment quality

- Rewrote Option 4 in FR/EN/AR as a coherent **intact-skin misclassification** misconception. The option now says that this is simple intact-skin contact needing no professional evaluation.
- Kept the existing option-specific feedback for Option 4, which now matches the rewritten option: it states that a skin breach is not intact-skin contact and warrants professional evaluation.
- Updated `feedbackSpec.distractorExplanation` in FR/EN/AR so it addresses treating a wound as intact-skin contact rather than dismissing damaged-skin contact.
- Replaced the answer-revealing hint with a three-part reasoning scaffold: nature of the material, route of contact, and skin integrity at the entry point. The hint does not state the correct classification or reproduce the correct option’s decisive wording.
- Rebalanced all four option lengths in FR/EN/AR to a target of `<= 1.25x` longest/shortest.
- Differentiated the M1-02 vignettes:
  - Curiosity prompt: suture-needle puncture during wound closure, plus the uncertain cuticle-crack example.
  - MCQ: contaminated scalpel blade cutting the glove and finger.
  - Matching left item `m102-left-puncture`: contaminated glass shard while sorting a tray.
- Preserved M1-02 lifecycle, status, clinical category, review version, objective identity, and the 19-slot curriculum.

### 5.2 M1-04 version reconciliation

- M1-04 lesson `review.version`: `1.2.2` → `1.2.3`.
- M1-04 objective `objective-aes-factual-reporting` `review.version`: already `1.2.3`; retained.
- M1-04 learning-objective section `lesson-aes-reporting-objective` `review.version`: `1.2.2` → `1.2.3`.
- M1-04 review package `contentVersion`: `1.2.2` → `1.2.3`.
- M1-04 four activities’ `review.version`: `1.2.2` → `1.2.3`.
- M1-04 readiness-register entries for lesson, objective, and four activities: `1.2.2` → `1.2.3`.
- M1-04 review-package reviewer questions updated from `v1.2.2` to `v1.2.3` wording that describes the prerequisite/version alignment.
- Non-objective M1-04 child sections were left at `1.2.2` because they were not modified; this preserves the architecture’s independent child versioning.

### 5.3 Readiness-register reconciliation

- Updated M1-04 lesson/objective/activity remaining-blocker text so `A7 v1.2.2` is not presented as the current review target.
- Preserved historical `A7 v1.2.2` provenance in `baselineFreezeNote` and clarified current `v1.2.3` metadata.
- Updated five core-slot blocker descriptions (M1-01, M1-02, M1-03, M3-01, M4-01) from stale `A7 v1.2.0` to current `v1.3.0` while explicitly retaining `A7 v1.2.0 historical baseline`.
- Updated the M1-04 core-slot remaining blocker to current `v1.2.3`.
- Updated `VISUAL_ACTIVITY_ORPHAN_REGISTER` for `activity-p25-exposure-wash` from M2-02 `v1.1.0` to `v1.2.0`.
- Did not attach, promote, or change the status of the three P25 orphan activities.

### 5.4 M2-02 optional polish

- Removed the asymmetric Arabic parenthetical `(الوخز والجلد المتضرر)` from the M2-02 title. The Arabic title now matches the FR/EN level of detail: `فهم ما يذكره الدليل: الماء الجاري والصابون`.
- Rewrote the four matching left items as short workplace statements/questions rather than verbatim comparison-card phrases.
- Preserved all four conceptual distinctions, `pairingPolicy: 'right_reuse_allowed'`, the existing `correctPairs` mapping, feedbackSpec content, clinical boundaries, and FR/EN/AR parity.

### 5.5 Validator improvements

- Added `parseReviewVersion` and `isObjectiveVersionConsistentWithPackage` in `validation.ts`.
- Added review-package validation that:
  - requires an explicit objective `review.version` when the package links that objective;
  - requires package `contentVersion` to validate the objective version;
  - rejects an objective version newer than the package `contentVersion`;
  - accepts an objective version that matches or lags the package version, because unchanged independently versioned objectives legitimately remain at an older version when the parent lesson/package advances.
- Added `reviewPackagesWithObjectiveVersionMismatch` to `getAcademySourceRegistryAudit()`.
- Added readiness-register validation comparing `NON_CLINICAL_CONTENT_READINESS_REGISTER.version` with live `review.version` for lesson and objective records. Missing live or register versions are reported and are not treated as matches. Historical `baselineFreezeNote` metadata remains distinct from current-version metadata.

### 5.6 Regression tests

Added five new tests and updated two existing expectations. See Section 11.

---

## 6. Exact Files Modified

1. `src/features/academy/modules.ts`
2. `src/features/academy/readiness.ts`
3. `src/features/academy/validation.ts`
4. `src/features/academy/__tests__/academy-content.test.ts`
5. `src/features/academy/__tests__/readiness-audit.test.ts`
6. `docs/SANAD_Academy_A9_Targeted_Remediation_Dossier.md` — this report (new file)

No localization, navigation, database, native Android, P15/P16 media, or A40 lifecycle files were changed.

---

## 7. M1-02 Before/After Assessment Findings

### 7.1 Option 4 contradiction

| Locale | Before | After |
|---|---|---|
| FR | `La conduite est identique à celle d’un contact sur peau lésée, sans avis médical nécessaire.` | `Il s’agit d’un simple contact sur peau saine : aucune évaluation professionnelle n’est nécessaire.` |
| EN | `Management is identical to damaged-skin contact and needs no medical review.` | `This is simple contact on intact skin: no professional evaluation is needed here.` |
| AR | `التدبير مطابق لتلامس الجلد المتضرر ولا يحتاج إلى رأي طبي.` | `يتعلق الأمر بمجرد تلامس مع جلد سليم: لا حاجة إلى أي تقييم مهني إطلاقاً.` |

Option 4’s existing feedback now matches the option and ID in all three locales:

- FR: `Une effraction cutanée n’est pas un contact sur peau saine et justifie une évaluation professionnelle.`
- EN: `A skin breach is not intact-skin contact and warrants professional evaluation.`
- AR: `الاختراق الجلدي ليس تلامساً مع جلد سليم ويستوجب تقييماً مهنياً.`

`feedbackSpec.distractorExplanation` was updated in all three locales to address the intact-skin misclassification.

### 7.2 Hint answer leakage

Before, the hint contained `lame utilisée = effraction percutanée` / `used blade = percutaneous breach` / `شفرة مستعملة = اختراق عبر الجلد`.

After, the hint states a reasoning scaffold:

- FR: `Avant de choisir, distinguez trois éléments : la nature du matériel en cause, la voie de contact, et l’état d’intégrité de la peau au point d’entrée.`
- EN: `Before choosing, separate three elements: the nature of the material involved, the route of contact, and whether skin integrity was breached at the entry point.`
- AR: `قبل الاختيار، ميّز ثلاثة عناصر: طبيعة المادة المعنية، ومسار التلامس، وهل اخترقت سلامة الجلد عند نقطة الدخول.`

### 7.3 Option-length balance

Option order: 1 = needles-only distractor, 2 = correct percutaneous option, 3 = same-mucosal distractor, 4 = intact-no-review distractor.

| Locale | Before lengths | Before ratio | After lengths | After ratio |
|---|---|---:|---|---:|
| FR | `[137, 87, 92, 92]` | `1.57x` | `[94, 113, 91, 98]` | `1.24x` |
| EN | `[118, 76, 63, 76]` | `1.87x` | `[81, 97, 82, 81]` | `1.20x` |
| AR | `[87, 65, 66, 57]` | `1.53x` | `[68, 82, 71, 71]` | `1.21x` |

All three locales are now within the `1.25x` target.

### 7.4 Vignette differentiation

| Item | Before | After |
|---|---|---|
| M1-02 curiosity prompt | Scalpel blade cut | Suture-needle puncture during wound closure + uncertain cuticle crack |
| M1-02 MCQ | Scalpel blade cut | Scalpel blade cut (retained as the single scalpel example) |
| M1-02 matching `m102-left-puncture` | Scalpel blade cut | Contaminated glass shard while sorting a tray |

The M1-02 MCQ remains distinct from M2-01’s Salma eye-splash scenario.

---

## 8. M1-04 Version Reconciliation Matrix

| Entity | Before | After | Notes |
|---|---|---|---|
| Lesson `lesson-aes-exposure-and-reporting` | `1.2.2` | `1.2.3` | Current lesson version |
| Objective `objective-aes-factual-reporting` | `1.2.3` | `1.2.3` | Retained A9 prerequisite update |
| Section `lesson-aes-reporting-objective` | `1.2.2` | `1.2.3` | Tracks shared objective |
| Review package `lesson-aes-exposure-and-reporting` | `1.2.2` | `1.2.3` | Package binds lesson and objective |
| Activity `activity-aes-factual-reporting` | `1.2.2` | `1.2.3` | M1-04 activity |
| Activity `activity-aes-reporting-register-matching` | `1.2.2` | `1.2.3` | M1-04 activity |
| Activity `activity-aes-reporting-filing-boundary` | `1.2.2` | `1.2.3` | M1-04 activity |
| Activity `activity-aes-reporting-constructed-recall` | `1.2.2` | `1.2.3` | M1-04 activity |
| Readiness register: M1-04 lesson | `1.2.2` | `1.2.3` | Current version |
| Readiness register: M1-04 objective | `1.2.2` | `1.2.3` | Current version |
| Readiness register: M1-04 activities (4) | `1.2.2` | `1.2.3` | Current versions |
| Other M1-04 sections | `1.2.2` | `1.2.2` | Unmodified child sections; independent versioning retained |

Review package `contentVersion` now equals lesson `review.version`, objective `review.version`, and the M1-04 activity versions. Historical `A7 v1.2.2` provenance remains in readiness `baselineFreezeNote` text.

---

## 9. Readiness-Register Corrections

| Target | Correction |
|---|---|
| M1-04 lesson record | Version `1.2.3`; current blocker text uses `current v1.2.3`; historical `A7 v1.2.2` retained in `baselineFreezeNote`. |
| M1-04 objective record | Version `1.2.3`; blocker text updated to `Independent v1.2.3 editorial/bilingual sign-off`; historical provenance retained. |
| M1-04 activity records | Version `1.2.3`; blocker and FR/AR text explicitly reference `v1.2.3 activity`; historical provenance retained. |
| M1-01 core slot | Current review reference `v1.3.0`; `A7 v1.2.0 historical baseline` preserved. |
| M1-02 core slot | Current review reference `v1.3.0`; `A7 v1.2.0 historical baseline` preserved. |
| M1-03 core slot | Current review reference `v1.3.0`; `A7 v1.2.0 historical baseline` preserved. |
| M3-01 core slot | Current review reference `v1.3.0`; `A7 v1.2.0 historical baseline` preserved. |
| M4-01 core slot | Current review reference `v1.3.0`; `A7 v1.2.0 historical baseline` preserved. |
| M1-04 core slot | Remaining blocker updated to `current v1.2.3`. |
| P25 `activity-p25-exposure-wash` orphan record | Candidate M2-02 version updated from `v1.1.0` to `v1.2.0`; orphan status and clinical governance unchanged. |

No pending clinical, legal, bilingual, or educational review was marked complete.

---

## 10. Validator Changes and Rationale

### 10.1 Objective-to-review-package validation

Added in `src/features/academy/validation.ts`:

- `parseReviewVersion(version)` — parses strict `major.minor.patch` versions.
- `isObjectiveVersionConsistentWithPackage(objectiveVersion, packageVersion)` — returns true when:
  - both versions are present and equal; or
  - both are semver and the objective version is older than or equal to the package version;
  - returns false when either version is missing, when versions are non-semver and not identical, or when the objective version is newer than the package version.

Rationale: A9 advanced eight lesson/review-package versions to `1.3.0` while their unchanged objectives remained at `1.2.0`. Requiring equality would force unrelated objective version bumps. The defect pattern in M1-04 was the opposite: the objective changed to `1.2.3` while the package stayed at `1.2.2`. The validator therefore detects a stale package when the linked objective is newer than the package, while accepting independently versioned objectives that legitimately lag. Missing versions are reported and never accepted as matches.

`getAcademySourceRegistryAudit()` now exposes `reviewPackagesWithObjectiveVersionMismatch`.

### 10.2 Readiness-register version validation

Added in `src/features/academy/readiness.ts` inside `validateAcademyReadinessRegisters()`:

- Lesson and objective entries in `NON_CLINICAL_CONTENT_READINESS_REGISTER` are compared with live `review.version`.
- Missing register version produces an issue.
- Missing live `review.version` produces an issue and is not treated as a match.
- A live version mismatch produces an issue.
- Historical provenance in `baselineFreezeNote` remains separate from the current `version` field.

Glossary entries using legacy `version: 'A5'` and activity entries remain outside this specific lesson/objective version check; the task scope specified lesson and objective records.

---

## 11. Regression Tests Added

### 11.1 `src/features/academy/__tests__/academy-content.test.ts`

Added a `SANAD A9 targeted remediation` test block with four tests:

1. **M1-02 remediation guard**
   - Option 4 wording targets intact skin in FR/EN/AR and no longer says damaged skin.
   - Option 4 feedback and `distractorExplanation` match the intact-skin misconception.
   - Hint no longer contains the leaked percutaneous phrasing and contains the reasoning scaffold.
   - FR/EN/AR option-length ratios are `<= 1.25`.
   - All options have FR/EN/AR text.
   - M1-02 MCQ retains the scalpel scenario and does not contain the M2-01 eye-splash scenario.
   - Curiosity prompt and matching activity no longer repeat the scalpel vignette and are not verbatim copies of the MCQ prompt.

2. **M2-02 reconstruction guard**
   - Arabic title no longer contains `الإشارة المرجعية` or the removed parenthetical.
   - FR/EN/AR titles retain the running-water/soap wording.
   - Comparison section exists with the three expected comparison items.
   - Matching activity is registered on the M2-02 lesson.
   - `pairingPolicy` remains `right_reuse_allowed`.
   - `correctPairs` mapping remains valid.
   - Left/right items have FR/EN/AR text.
   - Rewritten left items are not verbatim comparison-card strings.

3. **M3-01 / M4-01 / segmentation guard**
   - M3-01 review package still documents the Arabic omission of `VHB si connu` and all review domains remain `pending`.
   - M4-01 learner-facing reference card does not expose PMID/DOI/`10.1016` text.
   - `source-baraketi-2026` still retains the unresolved DOI discrepancy in the source registry.
   - All eight A9-improved explanations have at least three paragraph blocks in FR/EN/AR and retain key clinical statements.

4. **Objective-to-package validation guard**
   - Baseline `reviewPackagesWithObjectiveVersionMismatch` is empty.
   - M1-04 objective and package are both `1.2.3`.
   - Objective newer than package is detected.
   - Missing objective version is detected.
   - Missing package version is detected.
   - Both versions absent are detected.
   - Existing supplementary A40 package remains valid; legacy `lesson-active-retrieval` has no review package.

Updated existing expectations:
- M1-04 `expectedVersion`: `1.2.2` → `1.2.3`.
- Publication-evidence fixture `contentVersion`: `1.2.2` → `1.2.3`.

### 11.2 `src/features/academy/__tests__/readiness-audit.test.ts`

Added one test:

- `validateAcademyReadinessRegisters()` returns `[]` for the live pack.
- M1-04 register lesson/objective entries are `1.2.3`; historical `A7 v1.2.2` is preserved in `baselineFreezeNote` while current blocker text does not present it as current.
- M1-04 lesson, objective, package, and objective section are all `1.2.3`.
- Live lesson/register version mismatch is detected.
- Missing live `review.version` is detected and not treated as a match.
- Five core-slot blocker descriptions reference current `v1.3.0` and preserve `A7 v1.2.0 historical baseline`.
- M1-04 core slot references current `v1.2.3`, not `A7 v1.2.2`.
- M2-02 orphan record references `v1.2.0`, not `v1.1.0`.
- Published-only loader returns zero lessons/activities/modules in FR, EN, and AR.

---

## 12. Exact Verification Commands and Results

| Check | Command | Exit | Observed Result |
|---|---|---:|---|
| Focused Academy & localization Jest | `npx jest src/features/academy src/localization --no-coverage --runInBand` | `0` | **24/24 suites passed; 339/339 tests passed; 0 failed; 0 skipped; 0 snapshots.** Known pre-existing `act(...)` console warnings from `AcademyProgressScreen`/theme animation tests. |
| Full repository Jest | `npm test -- --watchAll=false --runInBand` | `0` | **117/117 suites passed; 1,790/1,790 tests passed; 0 failed; 0 skipped; 0 snapshots.** Same pre-existing `act(...)` warnings. |
| TypeScript | `npm run typecheck` | `0` | `tsc --noEmit` reported 0 errors. |
| Targeted ESLint | `npx eslint src/features/academy src/localization` | `0` | 0 errors, 0 warnings. |
| Full repository ESLint | `npm run lint` | `0` | `0` errors, `317` warnings — all pre-existing outside `src/features/academy` and `src/localization`. |
| Whitespace/diff check | `git diff --check` | `0` | Clean exit. Emitted 9 standard LF/CRLF warnings on pre-existing untouched files (`android/.../merger.xml`, `AppText.tsx`, `AppTextInput.tsx`, `wave3-draft-continuity-ownership.test.tsx`). |
| Direct `modules.ts` inspection | Node + TypeScript transpile hook requiring `src/features/academy/modules.ts` | `0` | Confirmed 20 lessons, 47 activities, M1-04 version matrix (`lesson/objective/package/objective section/4 activities = 1.2.3`), option-length ratios FR `1.24x`, EN `1.20x`, AR `1.21x`, rewritten option 4/hint/feedback, M2-02 Arabic title, comparison presence, matching `right_reuse_allowed` and `correctPairs`. |
| Validation functions | `validateAcademyContent`, `validateAcademyReadinessRegisters`, `getAcademySourceRegistryAudit`, loader inspection | `0` | Executed through the Jest suite in `academy-content.test.ts` and `readiness-audit.test.ts`, where all return `[]` / empty mismatch arrays and the published-only loader returns empty content in FR/EN/AR. |

**Standalone validator probe limitation:** A standalone Node TypeScript-hook probe of `validation.ts` failed because `validation.ts` imports the React Native TSX `educational-animation-assets` module. The required validation functions were therefore executed through the Jest runtime, where they are asserted directly. This is a runtime limitation of the standalone Node probe, not a test failure.

**Known warnings:** The focused and full Jest runs emit pre-existing React `act(...)` warnings from `AcademyProgressScreen`, `OrderingActivityRenderer`, and `ThemeProvider`-related animation tests. They are unrelated to this remediation.

---

## 13. Remaining Clinical, Bilingual, Legal and Educational Holds

All holds remain open and unchanged:

- Clinical blockers register: 10 entries / 13 atomic codes, including `CR-Q07`, `C-1`, `CR-Q02`, `CR-21 / CR-Q08`, `G-1 / CR-10 & G-2`, `H-1`, `M2-AR-SEMANTIC`, `PEAU-SAINE-LESEE`, `TN-OCC-ROLE-TERMINOLOGY`, and `BARAKETI-DOI-CONFLICT`.
- All 17 lesson review packages remain `pending`; 0 published learners-facing items in FR/EN/AR.
- M3-01 Arabic omission of `VHB si connu` remains explicitly documented and unresolved; it was not silently corrected.
- M4-01 unresolved Baraketi PMID/DOI discrepancy remains in the source registry; the learner-facing card no longer exposes it.
- M2-01 protected Arabic phrase `هذه المتابعة` remains verbatim.
- M2-02 Arabic title harmonization still requires independent bilingual reviewer confirmation.
- M1-02 clinical boundaries, `PEAU-SAINE-LESEE`, and percutaneous terminology variants remain under clinical review.
- `CR-Q07` reporting terminology remains unresolved.
- Seven Category C placeholders remain unauthored: M2-03, M3-02, M3-03, M3-04, M4-02, M4-03, M4-04.
- P25 orphan activities remain `under_clinical_review` and detached.
- A40 lifecycle and `lesson-active-retrieval-v1-3` v1.3.3 remain unchanged.
- M5-01 v1.2.1 remains unchanged.
- Module 2 and Module 4 clinical/educational/bilingual/legal review packages remain pending.

---

## 14. Remaining Owner Decisions

Unchanged from the A9 audit:

- `OWN-A40-LEGACY`: authorize replacing legacy `lesson-active-retrieval` with `lesson-active-retrieval-v1-3` in `supplementaryLessonIds` and retiring `v1.0.0–v1.2.0`.
- `P6-OQ-021` / `OWN-TRACK-A-GATE`: authorize the Track A review/release path versus parent-module `published` gating.
- `OWN-META-GLOSSARY`: withdraw the `9` UI meta-glossary terms while keeping `term-retrieval`.
- `P6-OQ-022`: decide Module 1 viral risk comparison placement inside the 19-slot ceiling.
- `P6-OQ-025`: approve the P15 video bitrate/APK budget cap before motion production.

---

## 15. Limitations of Mocked Tests and Absence of Native Android Validation

- Jest and React Native Testing Library run in a mocked Node runtime. They do not verify Android APK bundling, native module behavior, real-device layout, 360dp wrapping of multi-paragraph explanations, or RTL rendering.
- The M2-02 matching activity’s contextualized left items and the M1-02 option text were verified structurally and semantically in mocked tests, not visually on a device.
- No emulator, physical device, Gradle build, APK, or native Android test was run.
- No external human clinical, bilingual, legal, or educational review was performed.
- Programme I remains absent and unverified.
- The two large master specification files were located but were not re-read in full during this targeted pass; the A9 audit and live registers were the operational authority.
- The standalone Node probe of `validation.ts` was not usable because of its React Native TSX import chain; validation was executed through Jest instead.

---

## 16. Final Disposition and Unresolved Issues

**Disposition:** Targeted A9 remediation is implemented and verified by the listed automated checks. The worktree and all protected governance invariants remain intact. The dossier is ready for independent Antigravity verification.

**Resolved in this pass:**

- M1-02 Option 4 contradiction, hint leakage, option-length bias, and intra-lesson vignette repetition.
- M1-04 version divergence across lesson, objective section, review package, activities, and readiness register.
- Stale `A7 v1.2.0`/`M2-02 v1.1.0` readiness references with historical provenance preserved.
- Objective-to-review-package validator coverage and audit field.
- Readiness-register version validator coverage.
- Regression guards for M1-02, M2-02, M3-01, M4-01, explanation segmentation, and version consistency.
- Optional M2-02 matching contextualization and Arabic title parity.

**Unresolved issues (intentionally not resolved here):**

- All clinical, bilingual, legal, and educational holds listed in Section 13.
- Owner decisions listed in Section 14.
- Any native Android or visual verification.
- Independent human acceptance of the A9 remediation. The next audit must be performed separately by Antigravity.
