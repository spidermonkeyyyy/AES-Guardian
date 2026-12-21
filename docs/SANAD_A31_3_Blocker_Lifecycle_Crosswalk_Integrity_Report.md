# SANAD A31.3 — Blocker Lifecycle Crosswalk Integrity and Test Hardening

**Mission:** Close the remaining blocker lifecycle validation gaps identified by the independent A31.2 audit.

**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
**Branch:** `migration/aes-guardian`
**HEAD:** `77c4a7b feat(academy): author M4-04 follow-up participation lesson (draft)` — verified
**Date:** Sat Dec 19 2026
**Execution mode:** Narrow implementation and test-hardening batch. No Git mutations. No dependency installation. No Android build. `.env` unread and unmodified.

---

## 1. Actual Repository Baseline and Preservation Confirmation

| Property | Value |
|---|-------|
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b feat(academy): author M4-04 follow-up participation lesson (draft)` |
| HEAD matches expected | Yes |
| Modified tracked files (A31/A31.1/A31.3, preserved) | `src/features/academy/modules.ts`, `src/features/academy/readiness.ts`, `src/features/academy/__tests__/academy-content.test.ts`, `src/features/academy/__tests__/readiness-audit.test.ts` |
| Untracked files | `.env` (pre-existing, **unread, unmodified**), A28/A29/A30/A31/A31.1/A31.2/A31.3 report files |
| Operations performed | No stage/commit/push/fetch/reset/clean/stash/restore/rebase/switch. No dependency installation. No Android build. |
| Staged changes | None |

The worktree is fully preserved. No unrelated work was modified.

---

## 2. Research-First Documents Consulted

| # | Source | Location | Status |
|---|--------|----------|--------|
| 1 | `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` | — | **ABSENT** — not found in repository (confirmed again in A31.3; not reconstructed) |
| 2 | `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` | — | **ABSENT** — not found in repository (confirmed again in A31.3; not reconstructed) |
| 3 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 4 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 5 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | `docs/research/master-synthesis/` | Consulted in full |
| 6 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | `docs/research/master-synthesis/` | Consulted |
| 7 | `SANAD_Academy_Master_Completion_Roadmap.md` | `docs/academy/` | Consulted |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | `docs/research/` | Consulted |
| 9 | Programme II, III, IV | `docs/research/` | Consulted (Programme I absent — not reconstructed) |
| 10 | `SANAD_A30_Pillar_IV_Final_Reconciliation_Audit_Report.md` | `docs/` | Consulted in full |
| 11 | `SANAD_A31_Pillar_IV_Cross_Lesson_Reconciliation_Report.md` | `docs/` | Consulted in full |
| 12 | `SANAD_A31_1_Baraketi_Blocker_Lifecycle_Reconciliation_Report.md` | `docs/` | Consulted in full |
| 13 | `SANAD_A31_2_Blocker_Lifecycle_Validator_Integrity_Audit.md` | `docs/` | Consulted in full |

### Two named master files — disclosure

Both documents named in items 1 and 2 are **absent from the repository** (search repeated in A31.3; only an unrelated `AES_GUARDIAN_UI_IMPLEMENTATION_BLUEPRINT.md` surfaced). Equivalent authoritative content was used: the master-synthesis registers, the learning-engine compendium, and the Programme IV report. This substitution is disclosed, not reconstructed.

### Programme I

Confirmed absent. **Not reconstructed, inferred, or fabricated**, per mandate.

---

## 3. Root Cause of the Lifecycle Crosswalk Validation Gap

The A31.2 audit identified that `validateAcademyReadinessRegisters` compared `atomicBlockerCodes` and `affectedContentIds` between register and crosswalk entries, but did **not** compare `lifecycleStatus`. This meant:

- A register entry marked `resolved` could be paired with a crosswalk entry marked `active` (or vice versa) without producing a validation error.
- The lifecycle agreement between register and crosswalk was implicitly trusted rather than explicitly enforced.

Additionally, the validator read blocker/slot data directly from module-level constants (`CLINICAL_BLOCKED_ITEMS_REGISTER`, `ACADEMY_19_CORE_SLOT_READINESS_RECORDS`, `CANONICAL_BLOCKER_CROSSWALK`), making it impossible to test lifecycle invariants with controlled data without mutating shared global fixtures.

---

## 4. Exact Implementation Changes

### File: `src/features/academy/readiness.ts`

**4a. Lifecycle equality enforcement (A31.3-01)**

Added `crosswalk.lifecycleStatus !== blocker.lifecycleStatus` to the crosswalk drift condition in `validateAcademyReadinessRegisters` (lines 2651–2656). The condition now reads:

```typescript
} else if (
  crosswalk.atomicBlockerCodes.join('|') !== blocker.groupedBlockerCodes.join('|') ||
  crosswalk.affectedContentIds.join('|') !== blocker.affectedContentIds.join('|') ||
  crosswalk.lifecycleStatus !== blocker.lifecycleStatus
) {
  issues.push(`clinical blocker ${blocker.blockerId}: CANONICAL_BLOCKER_CROSSWALK drifted from register record`);
}
```

This produces an explicit, identifiable validation error whenever register and crosswalk lifecycle states disagree:
| Register | Crosswalk | Result |
|---|---|---|
| active | active | Pass |
| resolved | resolved | Pass |
| active | resolved | Fail (drift error) |
| resolved | active | Fail (drift error) |

**4b. Testability refactor**

Added a `BlockerValidationData` interface and an optional `data` parameter to `validateAcademyReadinessRegisters`, allowing controlled blocker register, slot records, and crosswalk data to be injected:

```typescript
export interface BlockerValidationData {
  blockerRegister: ClinicalBlockerRegisterRecord[];
  slotRecords: CoreSlotReadinessRecord[];
  crosswalk: CanonicalBlockerCrosswalkRecord[];
}

export function validateAcademyReadinessRegisters(
  pack: AcademyContentPack,
  data?: BlockerValidationData
): string[]
```

When `data` is omitted, the validator falls back to the module's canonical register, slot records, and crosswalk — preserving all existing behavior. When provided, the overridden data is used for blocker-specific consistency checks (direction A: slot→blocker; direction B: blocker→slot; crosswalk integrity). The `coreSlotById` lookup used in direction B was also updated to derive from the injected `slotRecords` rather than the module constant, so controlled slot data is fully honored.

**4c. No existing checks weakened.** All structural, reciprocal consistency, terminology, source, and crosswalk checks remain intact and now additionally cover lifecycle equality.

### File: `src/features/academy/__tests__/readiness-audit.test.ts`

**4d. New test block: "SANAD A31.3 blocker lifecycle validation invariants"**

Five focused negative scenarios, each using `structuredClone` on `BUNDLED_ACADEMY_CONTENT` and the real register/crosswalk/slot records to build isolated fixtures (no mutation of shared globals):

| # | Scenario | Expected result |
|---|---|---|
| 1 | Active blocker references a core slot that omits it from `blockerIds` | Validation fails |
| 2 | Resolved blocker incorrectly present in active `blockerIds` | Validation fails |
| 3 | Register/crosswalk lifecycle statuses disagree | Validation fails |
| 4 | Required crosswalk record missing | Validation fails |
| 5 | Active blocker listed by slot but `affectedContentIds` omits the slot | Validation fails |

Each test asserts the exact validation error message is present in the returned issues array.

---

## 5. Test Scenarios and Results

| Check | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | **0 errors** |
| Readiness validator tests | `npx jest readiness-audit.test.ts b14-b15-readiness-renderers.test.ts` | **2 suites / 19 tests passed, 0 failed** (14 original + 5 new) |
| Academy test suite | `npx jest src/features/academy` | **24 suites / 350 tests passed, 0 failed** (345 original + 5 new) |
| Full project suite | `npx jest` | **118 suites / 1809 tests passed, 0 failed** (1804 original + 5 new) |
| Targeted ESLint | `npx eslint readiness.ts readiness-audit.test.ts` | **Clean** |

### Baseline comparison (A31.2)

| Metric | A31.2 baseline | A31.3 actual | Change |
|---|---|---|---|
| TypeScript errors | 0 | 0 | None |
| Academy suites/tests | 24 / 345 | 24 / 350 | +5 tests |
| Full project suites/tests | 118 / 1804 | 118 / 1809 | +5 tests |
| ESLint | Clean | Clean | None |

All new tests pass. No existing tests were weakened or removed.

---

## 6. Lifecycle Governance Traceability Findings

The repository does **not** provide a separate, authoritative resolution reference or decision record for blocker lifecycle transitions (e.g., a formal governance ledger or transition log). The Baraketi resolution is traceable only through:

- The `CLINICAL_BLOCKED_ITEMS_REGISTER` entry title: `"Baraketi AJIC DOI conflict resolved — canonical DOI established..."`
- The `unresolvedQuestion` field: `"None remaining — canonical DOI 10.1016/j.ajic.2026.10.021 established; ... deactivated ..."`
- The `lifecycleStatus: 'resolved'` field on both register and crosswalk entries
- The `source-baraketi-2026` record's `bibliographicDiscrepancy` block documenting both DOI values
- Remaining `remainingBlockers` narratives across readiness records noting the DOI is resolved

Per the A31.3 mandate ("Do not invent a new governance system"), this is documented as a **governance limitation**: the validator enforces that register and crosswalk lifecycle states agree, but it does not independently verify the legitimacy of a lifecycle transition. The legitimacy of marking `BARAKETI-DOI-CONFLICT` as `resolved` rests on the documented evidence (canonical DOI established, superseded variant deactivated, full-text limitation preserved), not on an external governance artifact.

No blocker was promoted to `resolved` other than `BARAKETI-DOI-CONFLICT`, which was already resolved in A31.1.

---

## 7. Remaining Limitations

| Limitation | Detail |
|---|---|
| Lifecycle transition governance | No separate authoritative resolution reference exists; validator enforces register/crosswalk agreement but not transition legitimacy |
| Full-text retrieval | Baraketi full text remains unretrieved (`retrieval_status: 'reported_url_only'`); abstract/bibliographic scope only |
| Independent clinical gates | G-1/CR-10, G-2, CR-Q07, CR-18 remain active and unresolved, unrelated to Baraketi DOI |

None of these limitations affect the correctness of the lifecycle validation implemented in A31.3.

---

## 8. Clinical and Publication Boundary Confirmation

| Boundary | Status |
|---|---|
| `BARAKETI-DOI-CONFLICT` remains resolved | ✓ `lifecycleStatus: 'resolved'` in register and crosswalk |
| Canonical DOI | ✓ `10.1016/j.ajic.2026.10.021` (source record `source-baraketi-2026`) |
| Superseded variant deactivated | ✓ `10.1016/j.ajic.2025.09.020` documented as non-canonical |
| Full-text retrieval unverified | ✓ `retrievalStatus: 'reported_url_only'` preserved |
| G-1 / CR-10 active | ✓ `lifecycleStatus: 'active'`, unresolved |
| G-2 active | ✓ `lifecycleStatus: 'active'`, unresolved |
| CR-Q07 active | ✓ `lifecycleStatus: 'active'`, unresolved |
| CR-18 active | ✓ active (via TN-OCC-ROLE-TERMINOLOGY aliases), unresolved |
| All four lessons `status: 'draft'` | ✓ M4-01 through M4-04 |
| All four `publicationEligible: false` | ✓ M4-01 through M4-04 |
| All four excluded from published-only loader | ✓ |
| All four reviews pending | ✓ clinical, bilingual, educational, editorial, legal/privacy |

No clinical approval or publication promotion is authorized. A31.3 is technical governance hardening, not clinical approval or Pillar IV closure.

---

## Acceptance Criteria

| Criterion | Status |
|---|---|
| Register/crosswalk lifecycle mismatches explicitly rejected | ✓ Implemented and tested (scenario 3) |
| Active blocker reciprocal consistency enforced | ✓ Preserved and tested (scenarios 1, 5) |
| Resolved blockers excluded from active readiness | ✓ Implemented and tested (scenario 2) |
| Missing crosswalk records detectable | ✓ Preserved and tested (scenario 4) |
| Five required negative test scenarios covered | ✓ All 5 pass |
| Historical Baraketi evidence intact | ✓ Register/crosswalk entries retained with full traceability |
| Independent clinical gates intact | ✓ G-1/CR-10, G-2, CR-Q07, CR-18 all active and unresolved |

**A31.3 PASSES.** All acceptance criteria are met.

---

*End of report — SANAD A31.3, 2026-12-19*