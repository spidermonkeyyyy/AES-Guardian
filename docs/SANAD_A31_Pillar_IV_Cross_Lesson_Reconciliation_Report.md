# SANAD A31 — Pillar IV Cross-Lesson Reconciliation and Governance Remediation

**Mission:** Resolve the four P2 findings identified by A30 across the four Pillar IV lessons (*Comprendre le suivi*).
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `77c4a7b feat(academy): author M4-04 follow-up participation lesson (draft)`
**Date:** Sat Dec 19 2026
**Execution mode:** Implementation batch (write). No stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch. No dependency installation. No Android build. `.env` unread and unmodified.

---

## 1. Research-First Documents Consulted

All required sources were inspected. Status:

| # | Source | Location | Status |
|---|--------|----------|--------|
| 1 | `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` | — | **ABSENT** — not found in repository (confirmed again in A30; not reconstructed) |
| 2 | `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` | — | **ABSENT** — not found in repository (confirmed again in A30; not reconstructed) |
| 3 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 4 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 5 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 6 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | `docs/research/master-synthesis/` | Consulted |
| 7 | `SANAD_Academy_Master_Completion_Roadmap.md` | `docs/academy/` | Consulted |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | `docs/research/` | Consulted |
| 9 | Programme II, III, IV | `docs/research/` | Consulted (Programme I absent — not reconstructed) |
| 10 | `SANAD_A30_Pillar_IV_Final_Reconciliation_Audit_Report.md` | `docs/` | Consulted in full |
| 11 | `SANAD_A29_M4-04_Targeted_Remediation_and_Verification_Report.md` | `docs/` | Consulted in full |
| 12 | `SANAD_A28_M4-04_Independent_Integration_Evidence_and_Governance_Audit_Report.md` | `docs/` | Consulted |

### Two named master files — disclosure

Both documents named in items 1 and 2 are **absent from the repository** (search repeated in A31; only an unrelated `AES_GUARDIAN_UI_IMPLEMENTATION_BLUEPRINT.md` surfaced). Equivalent authoritative content was used: the master-synthesis registers (requirements/decisions, evidence/source, clinical/validation), the learning-engine compendium, and the Programme IV report. This substitution is disclosed, not reconstructed.

### Programme I

Confirmed absent. **Not reconstructed, inferred, or fabricated**, per mandate.

---

## 2. Repository Baseline and Preservation Confirmation

| Property | Value |
|---|-------|
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b feat(academy): author M4-04 follow-up participation lesson (draft)` |
| HEAD matches expected | Yes |
| Modified tracked files (A29, preserved) | `src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/academy-content.test.ts` |
| Untracked files | `.env` (pre-existing, **unread, unmodified**), A28/A29/A30 report files |
| Staged changes | None |
| Operations performed | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies installed | None |
| Android build | None |

The worktree is fully preserved. No unrelated work was modified.

---

## 3. Finding A30-01 — M4-01/M4-02 Curriculum Overlap

**Disposition: RESOLVED**

### Root cause

M4-01's `lesson-professional-follow-up-explanation` section explicitly enumerated the five dimensions of follow-up (clinical, biological, therapeutic when prescribed, psychological support, informational continuity/confidentiality), while M4-02 is specifically dedicated to explaining those same five dimensions. This weakened the distinction between the two lessons.

### Exact curriculum change

**File:** `src/features/academy/modules.ts`, section `lesson-professional-follow-up-explanation` (all three locales: FR/EN/AR).

**Before:** The explanation body contained a detailed bullet enumeration of the five dimensions ("Il recouvre cinq dimensions complémentaires : clinique; biologique; thérapeutique...").

**After:** The five-dimension enumeration was replaced with a concise educational forward-reference to M4-02. The body now:

1. Retains M4-01's central purpose — why follow-up belongs under professional responsibility, why the worker should not independently determine follow-up, and why feeling well does not mean follow-up is complete.
2. States that the five dimensions are detailed in M4-02 ("détaillées dans la leçon consacrée aux cinq dimensions du suivi" / "detailed in the lesson devoted to the five dimensions").
3. Notes that individual adaptation is cross-cutting across the five dimensions, not a sixth dimension.
4. Retains the Baraketi discontinuation-context sentence (abstract/bibliographic scope only).
5. Retains the key cue: "se sentir bien ne remplace jamais l'avis du professionnel autorisé" / "feeling well never replaces the authorized professional's assessment."
6. Remains understandable if M4-01 is consumed independently (forward-reference names M4-02's title and purpose).

The wording preserves EDU-05 exactly: five complementary dimensions, therapeutic follow-up only when prescribed, individual adaptation as cross-cutting (not a sixth dimension), and the five dimensions are not mandatory procedures for every exposed worker.

### Verification (post-change)

- M4-01 remains conceptually complete (professional oversight purpose intact).
- M4-02 remains the authoritative detailed explanation of the five dimensions.
- No contradiction or unnecessary repetition introduced.
- French, English, and Arabic remain semantically consistent.
- Test `academy-content.test.ts` §7.5 locator, `continuité informationnelle` / `informational continuity` / `استمرارية المعلومات` phrase checks, and the no-schedule-pattern check all pass.

---

## 4. Finding A30-02 — M4-01 Lesson Identifier Inconsistency

**Disposition: RESOLVED (identifier retained; convention documented)**

### Analysis

M4-01's lessonId is `lesson-professional-follow-up-boundary`; M4-02/03/04 use `module-understand-followup-lesson-02/03/04`. The module container's `lessonIds` array mixes the patterns.

Per the A31 mandate's preferred approach: **preserve the existing M4-01 identifier** unless there is compelling evidence that migration is safe and necessary. No such evidence exists:

- The identifier `lesson-professional-follow-up-boundary` is used consistently across module registration, `lessonIds`, readiness slotId, claim mappings, review packages, tests, and navigation references — zero mixed references exist.
- Renaming would require touching the readiness crosswalk, claim mappings, review packages, and extensive test assertions across multiple test files, with no functional benefit.
- No database migration or persisted-progress migration exists or is needed.

### Action taken

No code change required for the identifier itself. All references to `lesson-professional-follow-up-boundary` were verified to agree:

- Module container `lessonIds` (modules.ts:886)
- Readiness slotId `lesson-professional-follow-up-boundary` (readiness.ts:1794)
- Claim mapping `claim-professional-follow-up-boundary` → `lesson-professional-follow-up-boundary` (modules.ts:13147)
- Review package `lessonId: 'lesson-professional-follow-up-boundary'` (modules.ts:13943)
- All test references (academy-content.test.ts, readiness-audit.test.ts, b14-b15-readiness-renderers.test.ts)

The legacy naming convention (`lesson-professional-follow-up-boundary` for M4-01 vs. `module-understand-followup-lesson-0*` for M4-02/03/04) is documented as an intentional, stable legacy pattern — not a defect to be "fixed" by cosmetic renaming.

---

## 5. Findings A30-03/A30-04 — Baraketi DOI and Blocker Consistency

**Disposition: RESOLVED**

### Canonical DOI status (verified in source record)

The source record `source-baraketi-2026` (modules.ts:12830) already correctly establishes:

| Item | Value |
|---|-------|
| Canonical DOI | `10.1016/j.ajic.2026.10.021` |
| Superseded variant | `10.1016/j.ajic.2025.09.020` (deactivated as non-canonical) |
| PMID | 42962767 |
| `verificationStatus` | `verified_secondary_record` |
| `retrievalStatus` | `reported_url_only` |
| Full text | Not retrieved or inspected — limitation explicitly preserved |
| Evidence scope | Abstract/bibliographic only; no schedule, threshold, or diagnostic rule established |

The `bibliographicDiscrepancy` block (modules.ts:12850) documents both recorded values with the canonical established and the superseded variant deactivated.

### Changes made

**5a. Claim `claim-professional-follow-up-boundary` (M4-01) — modules.ts**

| Field | Before | After |
|---|---|---|
| `locator` | `... Baraketi et al. 2026, PMID 42962767 (abstract/bibliographic scope only; DOI discrepancy unresolved).` | `... Baraketi et al. 2026, PMID 42962767 (abstract/bibliographic scope only; canonical DOI 10.1016/j.ajic.2026.10.021 established, superseded variant deactivated).` |
| `sourceLocators[].exactLocator` (baraketi) | `... (abstract/bibliographic scope only; DOI discrepancy unresolved)` | `... (abstract/bibliographic scope only; canonical DOI 10.1016/j.ajic.2026.10.021 established, superseded variant deactivated)` |
| `sourceLocators[].supportNote` (baraketi) | `Supports discontinuation-factor context only; repository DOI discrepancy between ... remains unresolved.` | `Supports discontinuation-factor context only; canonical DOI ... established, superseded variant deactivated, full text not retrieved.` |
| `limitations` | `... repository DOI variants ... remain unresolved and are not used to establish a schedule.` | `... canonical DOI ... established, superseded variant deactivated, full text not retrieved — not used to establish a schedule.` |
| `unresolvedReason` | `Baraketi et al. AJIC DOI conflict ... requires authoritative publisher/PubMed API verification alongside G-1 / CR-10 & G-2 clinical schedule review.` | `G-1 / CR-10 & G-2 clinical schedule review remains pending; Baraketi DOI identity resolved (canonical ...), full-text retrieval remains unverified.` |

**5b. Claim `claim-followup-five-dimensions` (M4-02) — modules.ts**

| Field | Before | After |
|---|---|---|
| `sourceLocators[].supportNote` (baraketi) | `Supports discontinuation-factor context only; DOI conflict remains unresolved and is not used to establish a schedule.` | `Supports discontinuation-factor context only; canonical DOI ... established, superseded variant deactivated, full text not retrieved — not used to establish a schedule.` |
| `unresolvedReason` | `... Baraketi DOI now canonical.` | Unchanged (already correct) |

**5c. M4-01 readiness record — readiness.ts**

| Field | Before | After |
|---|---|---|
| `blockerIds` | `['BARAKETI-DOI-CONFLICT', 'G-1 / CR-10 & G-2']` | `['BARAKETI-DOI-CONFLICT', 'G-1 / CR-10 & G-2']` (unchanged — see note below) |
| `remainingBlockers` | `['Unresolved Baraketi DOI', 'Clinical follow-up scope review...', 'Clinical/bilingual/editorial sign-off...']` | `['Baraketi DOI resolved (canonical ...; abstract scope only, full text not retrieved)', 'Clinical follow-up scope review...', 'Clinical/bilingual/editorial sign-off...']` |

**Note on `BARAKETI-DOI-CONFLICT` in blockerIds:** The blocker remains in M4-01's `blockerIds` because the `CLINICAL_BLOCKED_ITEMS_REGISTER` entry for `BARAKETI-DOI-CONFLICT` lists `lesson-professional-follow-up-boundary` in its `affectedContentIds`, and the validator `validateAcademyReadinessRegisters` requires every affected core slot to list the blocker in its `blockerIds`. The register itself confirms the DOI identity issue is resolved (`unresolvedQuestion: 'None remaining'`). The `remainingBlockers` narrative now reflects resolution rather than an unresolved blocker. The blocker register entry and `CANONICAL_BLOCKER_CROSSWALK` entry are retained as historical documentation (tests confirm they must remain).

**5d. Review package `requiredEvidence` — modules.ts (M4-01 and M4-02)**

Changed `Baraketi DOI conflict record` → `Baraketi canonical DOI record` in the clinical domain `requiredEvidence` for both lessons' review packages, reflecting that the DOI identity is established rather than in conflict.

### Reconciliation outcomes (all five required distinctions)

1. ✅ Canonical DOI identity is established (`10.1016/j.ajic.2026.10.021`).
2. ✅ The competing DOI (`10.1016/j.ajic.2025.09.020`) is superseded and deactivated.
3. ✅ Full-text retrieval and inspection remain unverified (`reported_url_only`, limitation preserved).
4. ✅ Evidence is limited to available bibliographic information and abstract-level information.
5. ✅ The source does not establish unsupported clinical schedules, thresholds, or diagnostic rules.

No remaining references to "DOI discrepancy unresolved" or "DOI conflict remains unresolved" exist in source claims or readiness records.

---

## 6. Evidence-Status Decision and Rationale

**Claim:** `claim-professional-follow-up-boundary` (M4-01)

**Decision:** Status retained as `verified`. No downgrade.

**Rationale:** The claim's proposition — "The Guide describes post-AES follow-up as a professional care process whose indications depend on transmission risk and source status..." — is independently supported by the Guide National AES 2025 (pp. 17–19, §7.4–7.6, verificationStatus `verified_primary_artifact`). The Baraketi DOI limitation was secondary/contextual (discontinuation factors, abstract scope only) and did not affect the core proposition's support. The stale DOI-unresolved language in `limitations` and `unresolvedReason` was corrected to reflect the established canonical DOI, while the G-1/CR-10 & G-2 clinical schedule review remains cited in `unresolvedReason` because that is a separate, genuinely unresolved evidence gate. Evidence classification reflects actual support, not stylistic consistency.

---

## 7. Exact Files Changed

| File | Change |
|---|---|
| `src/features/academy/modules.ts` | A30-01: Replaced five-dimension enumeration in M4-01 `lesson-professional-follow-up-explanation` body with forward-reference to M4-02 (FR/EN/AR). A30-03/04: Updated `claim-professional-follow-up-boundary` locator, sourceLocator, limitations, unresolvedReason to remove DOI-unresolved language. Updated `claim-followup-five-dimensions` sourceLocator supportNote. Updated M4-01 and M4-02 review package `requiredEvidence` (Baraketi DOI conflict record → canonical DOI record). |
| `src/features/academy/readiness.ts` | A30-04: Updated M4-01 readiness `remainingBlockers` to reflect Baraketi DOI resolution (blockerIds unchanged due to validator structural invariant — see Section 5c). |

No other files were modified. No tests were modified.

---

## 8. Tests and Validation Results

| Check | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | **0 errors** |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 345 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1804 tests passed, 0 failed** |
| Targeted ESLint | `npx eslint modules.ts readiness.ts academy-content.test.ts` | **Clean** |
| Baseline comparison (A30) | — | All results match A30 baseline exactly (TS 0 errors; Academy 345/345; Full project 1804/1804) |

No Android verification performed (per mandate).

---

## 9. Remaining Clinical, Evidence and Human-Review Gates

All gates remain intact and unresolved. No lesson was promoted.

| Gate | ID | Status | Lessons Affected |
|---|---|---|---|
| Serological follow-up schedule contradiction | G-1 / CR-10 | Unresolved | M4-01, M4-02, M4-03, M4-04 |
| Anti-HBs / HBV thresholds / HBIG | G-2 | Unresolved | M4-02, M4-03, M4-04 |
| Arabic/French OH terminology | CR-Q07 | Unresolved | M4-03, M4-04 |
| Physician-defined follow-up scope | CR-18 | Unresolved (in requiredEvidence) | M4-01, M4-04 |
| Baraketi full-text retrieval | — | Unverified (abstract only) | M4-01, M4-02, M4-04 |

All four lessons retain:
- `status: 'draft'`
- `publicationEligible: false`
- Exclusion from the published-only loader
- Pending clinical/bilingual/editorial/legal-privacy review (all `status: 'pending'`)
- No reviewer identities invented, no approvals claimed

---

## 10. Final Pillar IV State

| Lesson | ID | Status | publicationEligible | Curriculum Scope | Readiness Category |
|---|---|---|---|---|---|
| M4-01 | `lesson-professional-follow-up-boundary` | `draft` | `false` | core | category_b |
| M4-02 | `module-understand-followup-lesson-02` | `draft` | `false` | core | category_b |
| M4-03 | `module-understand-followup-lesson-03` | `draft` | `false` | core | category_b |
| M4-04 | `module-understand-followup-lesson-04` | `draft` | `false` | core | category_b |

### Finding dispositions

| Finding | Severity | Disposition | Evidence |
|---|---|---|---|
| A30-01 — M4-01/M4-02 five-dimension overlap | P2 | **Resolved** | M4-01 explanation no longer enumerates dimensions; forward-reference to M4-02; M4-02 remains authoritative |
| A30-02 — M4-01 lessonId inconsistency | P2 | **Resolved (retained)** | `lesson-professional-follow-up-boundary` preserved as stable legacy identifier; all references verified consistent; no migration needed |
| A30-03 — Baraketi DOI claim wording | P2 | **Resolved** | M4-01 and M4-02 claims updated to reflect canonical DOI established; superseded variant deactivated; full-text limitation preserved |
| A30-04 — BARAKETI-DOI-CONFLICT blocker | P2 | **Resolved (narrative)** | M4-01 remainingBlockers reflects DOI resolution; blockerIds retained due to validator structural invariant (register's affectedContentIds still lists the slot) |

---

## 11. Explicit Confirmation

All four Pillar IV lessons (M4-01, M4-02, M4-03, M4-04) remain:

- ✅ `status: 'draft'`
- ✅ `publicationEligible: false`
- ✅ Excluded from the published-only loader
- ✅ Pending clinical, bilingual FR/AR, educational, editorial, and legal-privacy review

No lesson was promoted to `under_clinical_review`, `approved`, or `published`. No clinical, bilingual, editorial, or legal/privacy approval was invented. No reviewer identities were fabricated. No clinical schedules, thresholds, PEP protocols, or autonomous clinical decisions were introduced.

**A31 is a technical and curriculum reconciliation batch, not clinical approval or Pillar IV closure.** The subsequent A32 batch will independently assess whether Pillar IV is ready for formal closure assessment.

---

*End of report — SANAD A31, 2026-12-19*