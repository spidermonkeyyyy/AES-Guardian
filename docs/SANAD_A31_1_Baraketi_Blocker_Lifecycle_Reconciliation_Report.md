# SANAD A31.1 — Baraketi Blocker Lifecycle Reconciliation

**Mission:** Complete the unresolved portion of A30-04 by reconciling the historical Baraketi DOI discrepancy with the active Academy blocker/readiness system.

**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `77c4a7b feat(academy): author M4-04 follow-up participation lesson (draft)` — verified
**Date:** Sat Dec 19 2026
**Execution mode:** Implementation batch (write). No stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch. No dependency installation. No Android build. `.env` unread and unmodified.

---

## 1. Actual Repository Baseline and Preservation Confirmation

| Property | Value |
|---|-------|
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b feat(academy): author M4-04 follow-up participation lesson (draft)` |
| HEAD matches expected | Yes |
| Modified tracked files (A31, preserved) | `src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/academy-content.test.ts` |
| Untracked files | `.env` (pre-existing, **unread, unmodified**), A28/A29/A30/A31 report files |
| Staged changes | None |
| Operations performed | None (no stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch) |
| Dependencies installed | None |
| Android build | None |

The worktree is fully preserved. No unrelated work was modified.

---

## 2. Research-First Documents Consulted

All required sources were inspected. Status:

| # | Source | Location | Status |
|---|--------|----------|--------|
| 1 | `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` | — | **ABSENT** — not found in repository (confirmed again in A31.1; not reconstructed) |
| 2 | `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` | — | **ABSENT** — not found in repository (confirmed again in A31.1; not reconstructed) |
| 3 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 4 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 5 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 6 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | `docs/research/master-synthesis/` | Consulted |
| 7 | `SANAD_Academy_Master_Completion_Roadmap.md` | `docs/academy/` | Consulted |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | `docs/research/` | Consulted |
| 9 | Programme II, III, IV | `docs/research/` | Consulted (Programme I absent — not reconstructed) |
| 10 | `SANAD_A30_Pillar_IV_Final_Reconciliation_Audit_Report.md` | `docs/` | Consulted in full |
| 11 | `SANAD_A31_Pillar_IV_Cross_Lesson_Reconciliation_Report.md` | `docs/` | Consulted in full |

### Two named master files — disclosure

Both documents named in items 1 and 2 are **absent from the repository** (search repeated in A31.1; only an unrelated `AES_GUARDIAN_UI_IMPLEMENTATION_BLUEPRINT.md` surfaced). Equivalent authoritative content was used: the master-synthesis registers, the learning-engine compendium, and the Programme IV report. This substitution is disclosed, not reconstructed.

### Programme I

Confirmed absent. **Not reconstructed, inferred, or fabricated**, per mandate.

---

## 3. Root Cause of the Stale Active Blocker

`BARAKETI-DOI-CONFLICT` was marked as resolved in its `unresolvedQuestion` field ("None remaining — canonical DOI 10.1016/j.ajic.2026.10.021 established..."), yet it continued to be treated as an **active clinical blocker**:

1. It appeared in M4-01's active readiness `blockerIds` (`readiness.ts`).
2. `CLINICAL_BLOCKED_ITEMS_REGISTER` had no lifecycle status field — every entry was implicitly active.
3. `CANONICAL_BLOCKER_CROSSWALK` had no lifecycle status field — every entry was implicitly active.
4. `validateAcademyReadinessRegisters` enforced bidirectional consistency between register `affectedContentIds` and slot `blockerIds` for **all** blockers, with no notion of resolved vs. active.

Result: a resolved historical DOI conflict was incorrectly represented as a live, unresolved clinical blocker on M4-01.

---

## 4. Register and Validator Architecture

### Before A31.1

| Component | Structure | Lifecycle concept |
|---|---|---|
| `ClinicalBlockerRegisterRecord` | `blockerId`, `groupedBlockerCodes`, `title`, `affectedContentIds`, ... | None — all entries implicitly active |
| `CanonicalBlockerCrosswalkRecord` | `registerEntryId`, `atomicBlockerCodes`, `status: 'open_external_adjudication_required'`, ... | None — all entries implicitly active |
| `validateAcademyReadinessRegisters` | Enforced `slot.blockerIds` ↔ `blocker.affectedContentIds` consistency for all blockers | No resolved/active distinction |

### After A31.1

| Component | Change |
|---|---|
| `ClinicalBlockerRegisterRecord` | Added `lifecycleStatus: 'active' | 'resolved'` field |
| `CanonicalBlockerCrosswalkRecord` | Added `lifecycleStatus: 'active' | 'resolved'` field |
| All 9 active blockers | Set `lifecycleStatus: 'active'` |
| `BARAKETI-DOI-CONFLICT` | Set `lifecycleStatus: 'resolved'` in register and crosswalk |
| M4-01 readiness `blockerIds` | Removed `BARAKETI-DOI-CONFLICT` (now `['G-1 / CR-10 & G-2']`) |
| `validateAcademyReadinessRegisters` | (a) Slot→blocker loop: flags resolved blockers appearing in active `blockerIds`; skips `affectedContentIds` consistency for resolved blockers. (b) Blocker→slot loop: skips `blockerIds` consistency check for `lifecycleStatus === 'active'` blockers only. Structural checks (non-empty `affectedContentIds`, terminology, sources, crosswalk drift) still apply to all blockers regardless of lifecycle. |

This is the narrowest technically correct lifecycle correction: it introduces a resolved/active distinction without deleting the historical record, without suppressing validation errors, and without weakening validation globally. Active blockers retain full consistency enforcement; resolved blockers are tracked as historical evidence.

---

## 5. Exact Files Changed and Rationale

| File | Change | Rationale |
|---|---|---|
| `src/features/academy/readiness.ts` | Added `lifecycleStatus: 'active' | 'resolved'` to `ClinicalBlockerRegisterRecord` and `CanonicalBlockerCrosswalkRecord` interfaces; set all 9 active blockers to `'active'`; set `BARAKETI-DOI-CONFLICT` to `'resolved'` in register and crosswalk; removed `BARAKETI-DOI-CONFLICT` from M4-01 readiness `blockerIds`; updated `validateAcademyReadinessRegisters` to skip resolved blockers in active-consistency checks and flag any resolved blocker appearing in active `blockerIds` | Establishes the resolved/active lifecycle distinction; M4-01 no longer carries a resolved DOI conflict as an active blocker; validator enforces lifecycle-aware consistency without weakening global validation |
| `src/features/academy/__tests__/readiness-audit.test.ts` | Added assertions: `baraketiBlocker.lifecycleStatus === 'resolved'`, `crosswalk.lifecycleStatus === 'resolved'`, M4-01 `blockerIds` does not contain `BARAKETI-DOI-CONFLICT` and does contain `G-1 / CR-10 & G-2` | Verifies the resolved state is correctly represented and the active blocker is absent from M4-01 |

No other files were modified. No tests were weakened or removed.

---

## 6. Historical Traceability Retained

The `BARAKETI-DOI-CONFLICT` record is **not deleted**. It remains fully traceable:

| Element | Value |
|---|---|
| Register entry | Present with `blockerId: 'BARAKETI-DOI-CONFLICT'`, `lifecycleStatus: 'resolved'` |
| `affectedContentIds` | `['lesson-professional-follow-up-boundary', 'claim-professional-follow-up-boundary', 'claim-followup-five-dimensions']` — intact |
| `affectedTerminologyIds` | `['term-medical-follow-up']` — intact |
| `CANONICAL_BLOCKER_CROSSWALK` entry | Present with `registerEntryId: 'BARAKETI-DOI-CONFLICT'`, `lifecycleStatus: 'resolved'` |
| `title` | `'Baraketi AJIC DOI conflict resolved — canonical DOI established, superseded variant deactivated (PMID 42962767)'` — intact |
| `unresolvedQuestion` | `'None remaining — canonical DOI ... established; ... deactivated ...'` — intact |
| Source record `source-baraketi-2026` | `doi: '10.1016/j.ajic.2026.10.021'`, `retrievalStatus: 'reported_url_only'`, `bibliographicDiscrepancy` documenting both DOI values — intact |
| M4-04 remainingBlockers | Notes `'BARAKETI-DOI-CONFLICT resolved (canonical DOI ...); abstract-scope limitation preserved'` — intact |

---

## 7. Active Blocker State After Remediation

| Blocker | lifecycleStatus | On M4-01 active blockerIds? | Status |
|---|---|---|---|
| `BARAKETI-DOI-CONFLICT` | `resolved` | No | Resolved historical evidence |
| `G-1 / CR-10 & G-2` | `active` | Yes | Active clinical evidence gate |
| `CR-Q07` | `active` | — | Active clinical evidence gate |
| All other blockers | `active` | — | Active clinical evidence gates |

M4-01's active `blockerIds` is now `['G-1 / CR-10 & G-2']` only. The resolved DOI conflict no longer appears as an active blocker on any slot.

---

## 8. Independent Clinical Gates Preserved

The following gates are **untouched** and remain unresolved:

| Gate | ID | Status |
|---|---|---|
| Serological follow-up schedule contradiction | G-1 / CR-10 | Unresolved (active blocker) |
| Anti-HBs / HBV thresholds / HBIG | G-2 | Unresolved (active blocker) |
| Arabic/French OH terminology | CR-Q07 | Unresolved (active blocker) |
| Physician-defined follow-up scope | CR-18 | Unresolved (active blocker, via TN-OCC-ROLE-TERMINOLOGY aliases) |

The Baraketi full-text limitation is preserved (`retrievalStatus: 'reported_url_only'`, full text not retrieved, abstract/bibliographic scope only). No clinical schedule, threshold, or diagnostic rule is inferred from Baraketi. No publication promotion or clinical approval is authorized.

---

## 9. Test and Validation Results

| Check | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | **0 errors** |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 345 tests passed, 0 failed** |
| Full project suite | `npx jest` | **118 suites / 1804 tests passed, 0 failed** |
| Targeted ESLint | `npx eslint readiness.ts readiness-audit.test.ts` | **Clean** |
| Baseline comparison (A31) | — | All results match A31 baseline exactly (TS 0 errors; Academy 345/345; Full project 1804/1804) |

No Android verification performed (per mandate).

---

## 10. Remaining Limitations and Unresolved Questions

| Item | Detail |
|---|---|
| Baraketi full-text retrieval | Unverified — `retrievalStatus: 'reported_url_only'`; abstract/bibliographic scope only |
| G-1 / CR-10 | Serological follow-up schedule contradiction unresolved — requires Ministry/specialist clinician adjudication |
| G-2 | Anti-HBs / HBV thresholds / HBIG unresolved — requires physician + hepatologist/ID specialist |
| CR-Q07 | Arabic/French OH terminology unresolved — requires qualified bilingual reviewer |
| CR-18 | Physician-defined follow-up scope unresolved — requires named medical supervisor scope confirmation |

None of these are affected by A31.1. The Baraketi DOI identity is resolved; only the full-text retrieval limitation remains, which is correctly preserved as a separate evidence limitation, not a clinical blocker.

---

## 11. Explicit Confirmation — All Four Pillar IV Lessons Remain Drafts and Unpublished

| Lesson | ID | Status | publicationEligible | Loader exclusion | Reviews pending |
|---|---|---|---|---|---|
| M4-01 | `lesson-professional-follow-up-boundary` | `draft` | `false` | Excluded | Clinical, bilingual FR/AR, educational, editorial, legal/privacy |
| M4-02 | `module-understand-followup-lesson-02` | `draft` | `false` | Excluded | Clinical, bilingual FR/AR, educational, editorial, legal/privacy |
| M4-03 | `module-understand-followup-lesson-03` | `draft` | `false` | Excluded | Clinical, bilingual FR/AR, educational, editorial, legal/privacy |
| M4-04 | `module-understand-followup-lesson-04` | `draft` | `false` | Excluded | Clinical, bilingual FR/AR, educational, editorial, legal/privacy |

All four lessons remain:
- ✅ `status: 'draft'`
- ✅ `publicationEligible: false`
- ✅ Excluded from the published-only loader
- ✅ Pending clinical, bilingual FR/AR, educational, editorial, and legal-privacy review

No lesson was promoted to `under_clinical_review`, `approved`, or `published`. No clinical approval or publication authorization is implied.

---

**Acceptance criterion met:** The repository consistently represents the Baraketi DOI discrepancy as resolved historical evidence (`lifecycleStatus: 'resolved'`) rather than an active blocker, while preserving the separate full-text limitation and all independent clinical gates (G-1/CR-10, G-2, CR-Q07, CR-18).

**A31.1 is not clinical approval, publication authorization, or Pillar IV closure.**

---

*End of report — SANAD A31.1, 2026-12-19*