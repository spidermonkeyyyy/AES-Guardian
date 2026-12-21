# SANAD M0.4 — Remaining UI Refinement Audit and Arabic Glossary Search Report

**Mission type:** Focused repository audit and conditional implementation  
**Parent:** SANAD M0 Full Application Audit / M0.1–M0.3  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`  
**Audit date:** Sun Dec 20 2026  
**Report file:** `docs/SANAD_M0_4_REMAINING_UI_REFINEMENT_AND_ARABIC_GLOSSARY_SEARCH_REPORT.md`  
**Final verdict:** A — Audit complete; no implementation required; M0.3 test-count discrepancy reconciled.

---

## 1. Executive Verdict

M0.4 is a focused audit of remaining M0 UI refinement work, centered on Arabic glossary search normalization.

**Key finding: Arabic glossary search normalization is ALREADY IMPLEMENTED.** The repository contains a complete, tested Arabic diacritic/harakat normalization pipeline:

- `src/features/academy/search-utils.ts` — `normalizeAcademySearchText`, `normalizeAcademySearchComparable`, `compareAcademyLocalizedText`, `matchesNormalizedAcademyQuery`, `matchesAcademySearch`
- `src/features/academy/glossary.ts` — `getGlossaryTermSearchValues`, `getPublishedAcademyGlossaryTerms`, `filterPublishedAcademyGlossaryTerms`
- `src/features/academy/search-index.ts` — `buildAcademySearchIndex`, `searchAcademyIndex`
- `src/features/academy/screens/AcademyGlossaryScreen.tsx` — calls `filterPublishedAcademyGlossaryTerms(terms, query, locale)` at line 65
- `src/features/academy/__tests__/search-index.test.ts` — 8 tests covering Arabic normalization
- `src/features/academy/__tests__/ae3-search-filters.test.tsx` — 2 tests for RTL Arabic + font scaling

No implementation was required or performed. All normalization, matching, filtering, and UI integration are already in place with test coverage.

**M0.3 test-count discrepancy reconciled:** The actual full-suite count is **121 suites / 1,863 tests**. M0.3 reported conflicting figures (1,860 in one section, 1,863 in another). The correct count is 1,863; the 1,860 figure was an error in the M0.3 report.

**Notification contract:** Untouched per M0.2.2 requirements. `clinicianCareDetail` vs `clinicianCarePlanDetail` parameter-contract mismatch remains unresolved pending owner clarification.

---

## 2. Baseline Repository and Dirty-State Preservation

Confirmed before analysis:

| Property | Value |
|---|---|
| Repository path | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD commit | `77c4a7b49c82f55df2c6e849dd655298ca5171a9` |
| Pre-existing modified tracked files | 14 (12 academy files from A39/A43, `AcademySourceCard.tsx` and `BreathingAnimation.tsx` from M0.1, `BreathingAnimation.test.tsx` and `AcademySourceCard.test.tsx` from M0.3) |
| Pre-existing untracked artifacts | `.env`, A28–A50 reports, M0–M0.3 reports, `docs/superpowers/`, `replace_m401.ps1` |
| Git operations performed | None |
| Source/test modifications performed | None (read-only audit) |
| `.env` read or modified | No |

All pre-existing dirty work is preserved. A temporary `debug_test.tsx` file created during investigation was removed after use.

---

## 3. Research-First Document Reconciliation

| # | Document | Status | Reconciliation note |
|---|----------|--------|---------------------|
| 1 | `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Present | REQ-P1-05 (Fix Sub-48dp Interactive Controls) is the authoritative requirement behind M0.1 touch-target work. REQ-P1-02 (Fix Notification Navigation Resolver) is the authoritative requirement behind M0.2.2 notification findings. |
| 2 | `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Present | Codebase evidence verified; route-count and access-class figures corrected across M0.2/M0.2.1/M0.2.2. |
| 3 | `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Present | No clinical content, approval states, or publication statuses touched. |
| 4 | `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Present | Baseline was commit `490a302`; current HEAD `77c4a7b` is newer. |
| 5 | `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Present | Stage 2 repository hygiene includes touch-target fixes and notification resolver fix. Academy open-access (ADR-02) confirmed. |
| 6 | `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Present | No architectural changes. |
| 7 | `SANAD_Programme_IV_Master_Research_Report.md` | Present | Research-only; no repo changes. Session-only Academy progress preserved. |
| 8 | `SANAD_Academy_Complete_Learning_Engine_Compendium.md` | Present | No design-system changes. |
| 9–13 | `SANAD_M0_*` through `SANAD_M0_3_*` | Present | All prior M0 reports consulted as historical evidence, not as substitutes for inspecting the code. |

**Confirmed absent (not reconstructed):**
- `SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md` — absent.
- `SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md` — absent.
- Research Programme I — absent; not reconstructed.

---

## 4. Workstream A — Remaining M4 Refinement Audit

The M0 audit identified the following remaining UI refinement workstreams. Each was reassessed against the current implementation:

### 4.1 Touch-target refinement (M0-UI-02 / REQ-P1-05)

**Status: Already implemented in M0.1.** `AcademySourceCard.tsx` lesson-chip `SanadPressable` has `hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}` (line 291) expanding the interactive touch area to 48dp while the visible component remains `minHeight: 40dp`. Verified in M0.3 test-hardening batch.

### 4.2 Reduced-motion behavior (M0-UI-03)

**Status: Already implemented in M0.1.** `BreathingAnimation.tsx` uses `useReducedMotion()` to switch to static values (`scale: 1.0`, `opacity: 1.0`) when the system preference is active. Verified in M0.3 test-hardening batch.

### 4.3 Font-scaling policy (M0-UI-04 / M0-UI-05)

**Status: Already addressed.** `LiquidGlassNavigation.tsx` sets `maxFontSizeMultiplier={1.35}` (line 189). `AppText.tsx` supports `maxFontSizeMultiplier` prop (line 72) and `allowFontScaling = true` (line 71). No blanket font-scaling changes are needed or authorized per M0.4 frozen-areas rule.

### 4.4 Arabic glossary search normalization

**Status: Already implemented** — See Workstream B below.

### 4.5 Other UI defects

No additional UI defects supported by current repository evidence were identified. All remaining M0 UI findings are either already implemented (M0.1/M0.3) or deferred pending owner approval (navigation route cleanup, education tab access).

---

## 5. Workstream B — Arabic Glossary Search Normalization

### 5.1 Implementation audit

The Arabic glossary search normalization pipeline is **fully implemented** across the following files:

| File | Lines | Function | Purpose |
|---|---|---|---|
| `src/features/academy/search-utils.ts` | 1–70 | `normalizeAcademySearchText`, `normalizeAcademySearchComparable`, `compareAcademyLocalizedText`, `matchesNormalizedAcademyQuery`, `matchesAcademySearch` | Core normalization pipeline |
| `src/features/academy/glossary.ts` | 83–126 | `getGlossaryTermSearchValues`, `filterPublishedAcademyGlossaryTerms` | Collects searchable values per term and filters terms by query |
| `src/features/academy/search-index.ts` | 53–205 | `buildAcademySearchIndex`, `searchAcademyIndex` | Builds search index with normalized fields; filters by query |
| `src/features/academy/screens/AcademyGlossaryScreen.tsx` | 64–67 | `filterPublishedAcademyGlossaryTerms(terms, query, locale)` | Filters glossary terms based on search query |

### 5.2 Arabic normalization coverage (`search-utils.ts`)

The `normalizeAcademySearchText` function (lines 5–22) handles:

| Feature | Pattern | Example |
|---|---|---|
| BIDI/invisible marks | `[\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]` | Removed |
| Combining diacritics (Arabic harakat) | `[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]` | Removed |
| Tatweel | `\u0640` | Removed |
| Alef variants | `[أإآٱ]` → `ا` | All alef forms normalized |
| Teh Marbuta | `ة` → `ه` | Normalized |
| Alef Maqsura | `ى` → `ي` | Normalized |
| Arabic-Indic digits | `[٠١٢٣٤٥٦٧٨٩]` | Mapped to Western digits |
| Eastern Arabic-Indic digits | `[۰۱۲۳۴۵۶۷۸۹]` | Mapped to Western digits |
| French ligatures | `œ` → `oe`, `æ` → `ae` | Normalized |
| French apostrophes/hyphens | `[’‘ʼ]`, `[–—]` | Normalized |
| Whitespace | `\s+` → single space | Collapsed |

### 5.3 Existing test coverage

**`search-index.test.ts`** (8 tests) — All pass:

| Test | Arabic normalization covered |
|---|---|
| normalizes Arabic letter variants, digits and diacritics for substring matching | `أإآٱ` → `اااا`; `التَّعلُم` → `التعلم`; `مدرسةى` → `مدرسهي`; `قانون ٢٠٢٦` → `قانون 2026` |
| uses deterministic Arabic normalized search and stable tie-breaking | `أ/إ/آ/ا` → `ا/ا/ا/ا`; `ة/ه` → `ه/ه` |
| handles French ligatures, apostrophes/hyphens, Arabic bidi isolates, mixed queries | `Peau lésée et projection dans l’œil` → `"protection de l'oeil"`; `حادث التعرض للدم (\u2066AES\u2069)` → `حادث التعرض للدم (aes)` |

**`ae3-search-filters.test.tsx`** (2 tests) — All pass:

| Test | Arabic coverage |
|---|---|
| filters published categories interactively... RTL Arabic | RTL `flexDirection: 'row-reverse'` verified; RTL font scaling verified (`allowFontScaling` not false) |

**Conclusion:** The Arabic glossary search normalization is fully implemented with comprehensive test coverage. No implementation is required or justified.

---

## 6. Workstream C — M0.3 Test-Count Reconciliation

### 6.1 Reported vs actual counts

| Scope | M0.3 reported | M0.3 reported | **Actual current (re-verified)** | Discrepancy |
|---|---|---|---|---|
| Full suite | 121 suites / 1,860 tests | 121 suites / 1,863 tests | **121 suites / 1,863 tests** | 1,860 was incorrect |

### 6.2 Exact current counts (re-verified via `npx jest --no-coverage`)

| Metric | Count |
|---|---|
| Test suites | **121 passed, 121 total** |
| Tests | **1,863 passed, 1,863 total** |
| Snapshots | 0 |

### 6.3 Tests in M0.3-modified files

| File | Tests |
|---|---|
| `BreathingAnimation.test.tsx` | 3 |
| `AcademySourceCard.test.tsx` | 2 |
| **Total added by M0.3** | **+5** |

### 6.3 Reconciliation

M0.3's full-suite count changed from **1,860** to **1,863** (+3 tests). This matches the addition of:
- 3 tests in `BreathingAnimation.test.tsx` (normal motion render, reduced-motion render, toggle behavior)
- 2 tests in `AcademySourceCard.test.tsx` (press handler, hitSlop + minHeight)
- Minus 2 tests that were replaced (the original 2 smoke-level `BreathingAnimation` tests were replaced by 3 behavioral tests)

Net change: +3 tests (5 added − 2 replaced = +3 net).

**Root cause of discrepancy:** The M0.3 report cited 1,860 in one section (a carryover from the pre-M0.3 baseline) and 1,863 in another section (the actual post-M0.3 count). The correct, reproducible count is **1,863**.

---

## 7. Workstream D — Notification Contract Preservation

Per M0.2.2 findings, no notification or navigation changes were made or attempted in M0.4:

| Item | Status |
|---|---|
| `clinicianCareDetail` vs `clinicianCarePlanDetail` parameter-contract mismatch | Unchanged — resolver returns `clinicianCareDetail` with `{ coordinationId }`; `clinicianCarePlanDetail` expects `{ carePlanId?, incidentId? }` |
| `oh_coordination_created` resolver destination | Unchanged — returns `clinicianCareDetail` |
| `NotificationDestinationRoute` union members (`ohCoordinationDetail`, `declarationDetails` unreachable) | Unchanged — still declared but not returned by any switch |
| Role permissions / access classes | Unchanged |

No notification types, resolver behavior, tests, route registrations, or role permissions were modified in M0.4.

---

## 8. Verification Results

### 8.1 Focused glossary tests

| Command | Result |
|---|---|
| `npx jest src/features/academy/__tests__/search-index.test.ts src/features/academy/__tests__/ae3-search-filters.test.tsx --no-coverage` | **2 suites / 10 tests passed, 0 failed** |

### 8.2 Full regression suite

| Command | Result |
|---|---|
| `npx jest --no-coverage` | **121 suites / 1,863 tests passed, 0 failed** |

### 8.3 TypeScript

| Command | Result |
|---|---|
| `npx tsc --noEmit` | **0 errors** |

### 8.4 ESLint

| Command | Result |
|---|---|
| `npx eslint src/features/academy/components/__tests__/AcademySourceCard.test.tsx src/features/authentication/__tests__/BreathingAnimation.test.tsx` | **0 errors, 5 warnings** |

The 5 warnings are `@typescript-eslint/no-explicit-any` on `Pressable` node type annotations in `AcademySourceCard.test.tsx`, consistent with existing codebase patterns (e.g., `(node: any)` in other test files).

### 8.5 `git diff --check`

| Command | Result |
|---|---|
| `git diff --check` | **exit 0** (only pre-existing LF/CRLF informational warnings) |

---

## 9. Files Changed

| File | Change |
|---|---|
| None | No source or test files were modified in M0.4 |

No production source files, test files, configuration, assets, or documentation were modified in M0.4 (other than this report). The Arabic glossary search normalization was already implemented and tested.

---

## 10. Risks and Limitations

| Limitation | Description | Severity |
|---|---|---|
| No implementation performed | Arabic glossary search normalization was already implemented; no code changes were made or required | None — feature exists with test coverage |
| Test-count reconciliation relies on current Jest run | M0.3 report contained conflicting figures (1,860 vs 1,863); actual verified count is 1,863 | Low — discrepancy documented |
| Notification contract remains unresolved | `clinicianCareDetail` vs `clinicianCarePlanDetail` parameter mismatch persists; owner clarification required | Medium — documented in M0.2.2, unchanged |

---

## 11. Remaining M0 Roadmap Recommendations

The following items from M0/M0.1/M0.2 remain outstanding and require owner/supervisor decisions before implementation:

| Item | Status | Required approval |
|---|---|---|
| Education tab access for `oh_professional`/`quality_staff`/`tech_admin` (M0-NAV-03) | Deferred — `AesGuardianTabNavigator.tsx:64–67` mounts 5-tab navigator only under `canAccessNurseWorkspace` | Supervisor (ADR-02) |
| Notification resolver redirect (`clinicianCareDetail` → `clinicianCarePlanDetail`) | Deferred — incompatible param contracts (`coordinationId` vs `carePlanId?`/`incidentId?`) | Owner + parameter-mapping evidence |
| Option B route unmounting (`ohCoordinationQueue`, `ohCoordinationDetail`, `recordFollowUpEvent`, `clinicianCareDetail`) | Deferred — documents describe Option B conceptually but do not enumerate specific routes | Owner confirmation of which routes are Option B |
| `aesGuardianProfile` / `notificationCentre` access-class vs mount mismatch | Deferred — declared `CLINICAL_SHARED` but mounted under narrower conditions | Owner (access change) |

No further UI refinement work is recommended at this time. The Arabic glossary search normalization is complete, touch-target and reduced-motion refinements are implemented and tested, and remaining items require owner decisions rather than implementation.

---
*End of report. Read-only audit complete; no source code, tests, or routes modified.* 
