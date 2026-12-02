# SANAD Functional Enhancement Wave 2 Report

> **Scope:** Focused implementation of Batch A (strict ISO calendar-date validation and date-picker integration) and Batch B (prevention register search, clear-filters recovery, and pagination reset) on `migration/aes-guardian` (`HEAD 490a302c3263c04d686ac85d0c96cc59220884ba`), building cleanly atop the pre-existing working tree without altering unrelated files or historical reports.

---

## 1. Executive Summary

Wave 2 delivers two high-value data-integrity and usability upgrades in SANAD's existing offline SQLite workflows:

1. **Strict Calendar-Date Integrity (Batch A):** Replaced UTC-shifted default date initialization and regex-only date checks with shared Gregorian calendar validation from `src/components/saved/dateOnly.ts` (`parseIsoDate`, `isValidIsoDate`, `formatLocalIsoDate`, `datePartsToUtcDate`), integrated `AesDatePicker` into both `DeclarationFormScreen` and `PreventionActionCreateScreen`, aligned localization keys (`validation.incidentDateInvalid`, `form.incidentDate.placeholder`, `prevention.create.validation.targetDate`), and hardened CAPA repository target-date checks in `AesGuardianDatabase`.
2. **Prevention Register Search, Clear Filters & Pagination Reset (Batch B):** Integrated `AesSearchBar`, shared diacritic/case/whitespace search normalization (`normalizeSearchText`), clear-filters recovery (`prevention.register.clearFilters`), role-scoped async stale-response checks, and `AesPagination` (`REGISTER_PAGE_SIZE = 10`) into `PreventionActionRegisterScreen`.

All `10` Wave 2 targeted Jest suites (`189/189` tests), the full repository Jest run (`65/65` suites, `1352/1352` tests), `npm run typecheck`, targeted ESLint (`0` errors), and `git diff --check` passed after the final code/test edit. No Android build or device acceptance run was executed (per task constraints).

---

## 2. Batch A — Strict Calendar-Date Validation & Date-Only Rules

### 2.1 Implementation & Workflow Benefits
- **`src/components/saved/dateOnly.ts`:** Retained pure calendar arithmetic in `parseIsoDate` (`YYYY-MM-DD`, Gregorian leap-year rules `year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)`, zero JS `Date` timezone conversion) and exported `isValidIsoDate` and `datePartsToUtcDate`.
- **`src/components/saved/AesDatePicker.tsx`:** Added `disabled?: boolean` so read-only/locked recovery states (such as durable CAPA reconciliation in `PreventionActionCreateScreen`) disable both manual typing (`editable={!disabled}`) and opening the calendar modal (`disabled` button state) while preserving `AesDatePicker`'s non-normalizing behavior on invalid text.
- **`src/features/aes-guardian/prevention-date-format.ts`:** Removed the duplicate `parseDateOnly` helper and delegated date-only parsing/conversion to `parseIsoDate` and `datePartsToUtcDate`.
- **`src/features/aes-guardian/screens/DeclarationFormScreen.tsx`:**
  - Switched initial new-declaration date default from `new Date().toISOString().split('T')[0]` (which shifts calendar dates around UTC midnight in extreme timezones) to `formatLocalIsoDate()`.
  - Wired `AesDatePicker` (`testID="declaration-incident-date-picker"`, `inputTestID="declaration-incident-date-input"`) into Step 1 so manual entry and calendar selection share identical validation.
  - Added `getIncidentDateError` enforcing required check (`validation.incidentDateRequired`) + strict calendar validity (`isValidIsoDate` -> `validation.incidentDateInvalid`) across `validateStep(1)`, `validateStep(5)`, `validateAll()`, and guarded `persistDraft()` against persisting invalid dates to SQLite.
- **`src/features/aes-guardian/screens/PreventionActionCreateScreen.tsx` & `src/core/database/AesGuardianDatabase.ts`:**
  - Wired `AesDatePicker` (`testID="prevention-create-target-date-picker"`, `inputTestID="prevention-create-target-date-input"`, `disabled={uncertain || !!operationId}`) and replaced regex-only validation with `isValidIsoDate`.
  - Updated `AesGuardianDatabase.normalizeCapaCreationPayload` to validate optional `target_date` via `parseIsoDate(targetDate)` instead of regex-only `/^\d{4}-\d{2}-\d{2}$/`, preserving the canonical error message format.
- **`src/localization/index.ts`:** Aligned `form.incidentDate.placeholder` (`YYYY-MM-DD`), `validation.incidentDateInvalid`, and `prevention.create.validation.targetDate` across FR, EN, and AR to state the ISO `YYYY-MM-DD` real calendar-date requirement accurately.

### 2.2 Validation Rules & Edge Cases Covered
- **Accepted:** Valid ordinary ISO dates (`2026-03-15`, `2025-11-30`) and valid Gregorian leap days (`2024-02-29`, `2000-02-29`), plus empty optional CAPA `target_date`.
- **Rejected without silent normalization:**
  - Impossible month/day combinations: `2026-02-31`, `2026-04-31`, `2026-06-31`, `2026-09-31`, `2026-11-31`.
  - Invalid leap days: `2023-02-29`, `2100-02-29`.
  - Out-of-range months/days: `2026-13-01`, `2026-00-10`, `2026-01-00`.
  - Malformed, non-ISO, unpadded, incomplete, or timestamp strings in date-only fields: `2026-03`, `2026-3-5`, `31/12/2026`, `2026/03/15`, `2026-03-15T10:00:00Z`.
- **No timezone shifting:** Validated `formatLocalIsoDate(new Date(2026, 0, 1, 23, 45)) === '2026-01-01'` and formatting stability under `Pacific/Kiritimati` and `America/Adak`.

---

## 3. Batch B — Prevention Register Search, Clear Filters & Pagination

### 3.1 Implementation & Searchable Fields
- **`src/localization/search.ts`:** Added `normalizeSearchText`, matching `DeclarationListScreen`'s NFD decomposition, stripping of Latin combining marks and Arabic diacritics (`\u0300-\u036f`, `\u0610-\u061a`, `\u064b-\u065f`, `\u0670`, `\u06d6-\u06ed`), lowercasing, trimming, and internal whitespace collapsing.
- **`src/features/aes-guardian/screens/PreventionActionRegisterScreen.tsx`:**
  - Added `AesSearchBar` (`prevention-register-search`), client-side search matching via `matchesActionSearch`, clear-filters control (`prevention-register-clear-filters`) using `prevention.register.clearFilters`, empty search recovery (`prevention-register-empty-clear` with `prevention.register.searchEmpty`), and `AesPagination` (`REGISTER_PAGE_SIZE = 10`, `prevention-register-pagination`).
  - Added `handleSearchChange`, `handleClearSearch`, `handleSelectStatus`/`Type`/`Factor`, and `handleClearFilters` so any query/filter change or reset returns `page` cleanly to `1` (plus `Math.min(page, totalPages)` clamping and effect sync if items shrink after focus refresh).
  - Kept inline `×` (`handleClearSearch`) focused on clearing the search query + resetting `page = 1`, while Clear (`prevention.register.clearFilters`) resets `searchQuery`, `filterStatus`, `filterType`, `filterFactor`, and `page` together.
  - Added role/identity reset on user/role switch and `canViewPreventionActions(current)` re-checking in async repository completions.
- **`src/localization/index.ts`:** Added FR/EN/AR keys `prevention.register.searchLabel`, `prevention.register.searchPlaceholder`, `prevention.register.searchClear`, `prevention.register.searchEmpty`, `prevention.register.previousPage`, `prevention.register.nextPage`, and `prevention.register.page`.

### 3.2 Searchable Fields & Privacy / Authorization Boundaries
- **Intentionally searchable (strictly fields already displayed in register cards):**
  - `reference_code`
  - `title`
  - `description`
  - Localized `action_type` label (`FR`/`EN`/`AR`)
  - Localized `contributing_factor` label (`FR`/`EN`/`AR`)
  - Localized `status` label (`FR`/`EN`/`AR`)
  - Raw `target_date` (`YYYY-MM-DD`) and localized formatted date (`formatPreventionDate`)
- **Explicitly excluded from search:** internal database `id`, `created_by_user_id`, non-displayed CAPA fields (`rationale`, `surveillance_reference`, `completion_notes`, raw timestamps), private occupational-health records, and unpermitted declaration data.
- **Role boundaries preserved:** `quality_staff` (read/search + create CTA), `admin_reviewer` and `oh_professional` (read/search without create CTA), `exposed_professional` and `tech_admin` (blocked without invoking `listPreventionActions`).

---

## 4. Files Changed

### Modified Tracked Files (`git diff --numstat`)
- `src/core/database/AesGuardianDatabase.ts` — `+2 / -1` (CAPA `target_date` validation via `parseIsoDate`)
- `src/features/aes-guardian/prevention-date-format.ts` — `+5 / -24` (reuse `parseIsoDate` and `datePartsToUtcDate`)
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — `+39 / -19` (`AesDatePicker`, `formatLocalIsoDate`, strict calendar validation & guard)
- `src/features/aes-guardian/screens/PreventionActionCreateScreen.tsx` — `+13 / -9` (`AesDatePicker`, strict calendar validation)
- `src/features/aes-guardian/screens/PreventionActionRegisterScreen.tsx` — `+198 / -13` (`AesSearchBar`, search, clear filters, `AesPagination`, identity guards)
- `src/localization/index.ts` — `+37 / -9` (accurate ISO date validation/placeholder strings + prevention register search/pagination keys across FR/EN/AR)
- *(Pre-existing Wave 1B tracked modifications preserved intact: `AdminReviewQueueScreen.tsx` `+96 / -14`, `DeclarationDetailsScreen.tsx` `+314 / -88`, `OhCoordinationDetailScreen.tsx` `+209 / -43`)*

### Modified Pre-Existing Untracked Paths & New Untracked Files
- Modified pre-existing untracked files:
  - `src/components/saved/dateOnly.ts` (`isValidIsoDate`, exported `datePartsToUtcDate`)
  - `src/components/saved/AesDatePicker.tsx` (`disabled` prop support)
- Added files:
  - `src/localization/search.ts`
  - `src/features/aes-guardian/__tests__/wave2-date-and-register-search.test.tsx`
  - `docs/research/functional-enhancements/SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_2_REPORT.md`

---

## 5. Tests & Validation Results

All checks below ran after the final edit to source and test files:

### 5.1 Targeted Wave 2 & Regression Jest Suites (`10/10` suites, `189/189` tests passed, `13.41 s`)
- `prevention-action-workflow.test.ts`: PASS
- `workspace-integration.test.ts`: PASS
- `phase2d1-corrective-verification.test.ts`: PASS
- `prevention-date-format.test.ts`: PASS
- `aes-date-picker.test.tsx`: PASS (`5.335 s`)
- `capa-workflow-integration.test.tsx`: PASS (`7.923 s`)
- `prevention-action-register-ui.test.tsx`: PASS (`8.525 s`)
- `declaration-workflow.test.tsx`: PASS (`9.834 s`)
- `prevention-action-create-ui.test.tsx`: PASS (`10.938 s`)
- `wave2-date-and-register-search.test.tsx`: PASS (`11.376 s`)

### 5.2 Full Repository Jest Suite (`npx jest --no-coverage`)
- **Result:** **`65/65` suites passed, `1352/1352` tests passed (`36.77 s`)** (`1323` pre-Wave 2 tests + `29` Wave 2 test cases in `wave2-date-and-register-search.test.tsx`).

### 5.3 TypeScript, ESLint, and Git Diff Checks
- `npm run typecheck` (`tsc --noEmit`): **Passed (`0` errors)**.
- Targeted ESLint across all Wave 2 files (`dateOnly.ts`, `AesDatePicker.tsx`, `search.ts`, `localization/index.ts`, `prevention-date-format.ts`, `DeclarationFormScreen.tsx`, `PreventionActionCreateScreen.tsx`, `PreventionActionRegisterScreen.tsx`, `wave2-date-and-register-search.test.tsx`, plus `AesGuardianDatabase.ts`): **Passed (`0` errors; pre-existing warnings only on untouched lines of `DeclarationFormScreen.tsx` and `AesGuardianDatabase.ts`)**.
- `git diff --check`: **Passed (`exit code 0`)**.

---

## 6. Remaining Limitations, Known Discrepancies & Next Batch

- **No Android / device acceptance:** All checks ran in Jest + RNTL; no native Android build or device run was executed in this checkout.
- **Direct repository `db.createDraft` legacy fixture tolerance:** Existing `workspace-integration.test.ts:265` calls `db.createDraft` directly with `'2026-11-12T14:30:00Z'`; per task instructions not to break existing storage contracts or unrelated suites, strict ISO calendar-only enforcement (`isValidIsoDate`) was placed in `DeclarationFormScreen` UI/submission/draft-persistence paths while repository CAPA `target_date` enforces `parseIsoDate`.
- **Known declaration reference-prefix search discrepancy (untouched):** `src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx:322` (probabilistic collision when querying a short `AES-YYYY-X` prefix across random 6-digit generated references) remains untouched awaiting an explicit search-contract decision; `DeclarationListScreen.tsx` was not modified.
- **Recommended next batch (Wave 3):** Declaration draft continuity & persistent `declare` tab unsaved/post-submit reset + `db.updateDraft` ownership check, and (pending domain-owner approval on closure rules and notification semantics) the `under_review -> closed` declaration lifecycle transition.

---

## 7. Initial & Final Repository State

- **Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- **Branch / HEAD:** `migration/aes-guardian` at `490a302c3263c04d686ac85d0c96cc59220884ba` (unchanged; no commits, staging, resets, switches, pushes, or stashes performed).
- **Wave 2 initial baseline (`git status --porcelain=v2 --untracked-files=all`):** `647` entries (`3` modified tracked screens from Wave 1B + `644` untracked files).
- **Wave 2 final state:** Preserved every baseline entry untouched other than intentional Wave 2 source edits, adding only `src/localization/search.ts`, `src/features/aes-guardian/__tests__/wave2-date-and-register-search.test.tsx`, and this report.
