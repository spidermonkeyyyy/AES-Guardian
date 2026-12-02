# SANAD Functional Enhancement Wave 1B Report

> **Note on report naming:** `docs/research/functional-enhancements/SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1_REPORT.md` already existed as an untracked file from an earlier run on commit `31b5582` (whose `NotificationCentreScreen` identity-race hardening was already committed in `490a302`). Per user confirmation, this report uses `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1B_REPORT.md` so the pre-existing file remains completely untouched.

---

## 1. Executive Summary

Wave 1B advances SANAD's existing offline SQLite workflows on `migration/aes-guardian` (`HEAD 490a302c3263c04d686ac85d0c96cc59220884ba`) by fixing real workflow continuity, stale-view race conditions, and audit-history display gaps across the declaration details, administrative review queue, and occupational-health coordination screens.

Specifically, this batch:

1. Added focus-regain synchronization (`useIsFocused`), active-scope stale-response cancellation, and render-time stale-data gating across `DeclarationDetailsScreen`, `AdminReviewQueueScreen`, and `OhCoordinationDetailScreen`.
2. Fixed review-history rendering in `DeclarationDetailsScreen` so administrative review outcomes use localized review-outcome translations (`review.outcome.*`) rather than `AesStatusBadge` declaration tokens, and now display `correction_reason` and declarant `review.response` entries with FR/EN/AR localization, Arabic RTL alignment, and zero exposed internal user/database IDs.
3. Re-validated active context before `OhCoordinationDetailScreen` completion alerts execute and prevented concurrent duplicate mutations with `actionLockRef`.
4. Added 8 focused continuity, localization/RTL, role-isolation, and async-race regression tests in `src/features/aes-guardian/__tests__/wave1b-workflow-continuity.test.tsx`.

All 8 targeted workflow Jest suites (`173/173` tests), `npm run typecheck`, targeted ESLint (`0` errors), `git diff --check`, and the full repository Jest run (`64/64` suites, `1323/1323` tests) passed after the final code edit. Android build/device acceptance was not run (per task constraints).

---

## 2. Prioritized Functional Improvement Opportunities

| Rank | Opportunity | Workflow Impact | Decision / Status |
|---|---|---|---|
| **1 (Selected — Wave 1B)** | **Workflow focus sync, identity/route race guards, and complete review/correction history** (`DeclarationDetailsScreen`, `AdminReviewQueueScreen`, `OhCoordinationDetailScreen`) | Returning from correction response, admin review, or OH follow-up event screens left parent screens stale until app reload; rapid role/route/filter switches lacked request versioning and render-time scope gating; `DeclarationDetailsScreen` review history passed `ReviewOutcome` keys into declaration badge styles and omitted correction reasons and declarant responses. | **Implemented and validated in Wave 1B.** |
| **2** | **Declaration closure transition (`under_review -> closed`)** | `under_review -> closed` exists in database transitions, status badges, and queue/list concepts, while `createAdministrativeReview` only sets `under_review` or `correction_requested` and no UI/notification triggers closure. | **Deferred** (requires domain-owner approval on closure preconditions and notification recipients/wording). |
| **3** | **Strict ISO calendar date validation (`parseIsoDate`) & date-picker consistency** (`DeclarationFormScreen`, `PreventionActionCreateScreen`) | Regex-only checks accept invalid calendar dates such as `2026-02-31`, while `validation.incidentDateInvalid` localization keys exist unused. | **Recommended next batch (Wave 2)** — high user-facing data-integrity value, zero unresolved domain policy blockers. |
| **4** | **Prevention register search and clear-filters UX** | Improves CAPA triage using existing `AesSearchBar` patterns and unused `prevention.register.clearFilters` localization key without adding unapproved overdue/due-date business labels. | Candidate for Wave 2 / Wave 3. |
| **5** | **Declaration draft continuity & persistent `declare` tab state + `updateDraft` ownership guard** | Improves draft editing/resumption reliability and prevents stale post-submit form state across tab navigation. | Candidate for Wave 2 / Wave 3. |

**Why Rank 1 was chosen:** Focus staleness and mid-flight async races affect every multi-screen user journey already live in SANAD (declaration correction loop, administrative triage loop, and occupational-health follow-up logging), and missing correction reasons/responses in declaration review history broke continuity between declarants and reviewers — all fixable cleanly within existing SQLite, role-boundary, theme, and FR/EN/AR architecture without new dependencies or unapproved domain rules.

---

## 3. Implemented Changes & Affected Workflows

### 3.1 `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx`
- **Workflow benefit:** Exposed professionals and administrative reviewers returning from `CorrectionResponseScreen`, `AdminReviewActionScreen`, or `CreateOhCoordinationScreen` see updated declaration status, banners, coordination summary, and review history automatically while keeping their active tab (`activeTab`) intact.
- **Technical changes:**
  - Added `useIsFocused()` focus-regain detection (`wasFocusedRef` + `loadData({ background: hasCurrentDataRef.current })`) so focus regain refreshes silently when current scope data is already loaded.
  - Added `requestVersionRef`, `isMountedRef`, `activeScopeRef`, `loadedScope`, and `isCurrentRequest()` checks across all sequential async queries (`getDeclarationById`, `getDeclarationReviewHistory`, `getOhCoordinationByDeclaration`) and switched `useDemoRoleStore.getState().activeContext` checks against `requestedScope`.
  - Added render-time `hasStaleState` gating (`loading || hasStaleState`) so previous user/declaration state or stale `notFound` flags never flash during identity or `declarationId` transitions.
  - Removed dead `submitting` state references from action buttons.
  - Replaced `<AesStatusBadge status={...} domain="declaration" />` in the Status tab review history with localized review-outcome badges mapped to `aesBannerColors.warning` (`correction_requested`), `aesBannerColors.success` (`transmission_verified`), and `aesBannerColors.info` (`acknowledged`) via `t('review.outcome.${outcome}' as TranslationKey, locale)`.
  - Rendered `review.correction_reason` (resolved via `resolveDemoNarrative` with `reviewAction.correctionReasonLabel`) and `review.response` (`review.declarantResponseHeader`, formatted `responded_at`, and `response_text`) with Arabic RTL support (`row-reverse`, `textAlign: 'right'`) and without rendering internal `reviewer_user_id` or `responding_user_id`.

### 3.2 `src/features/aes-guardian/screens/AdminReviewQueueScreen.tsx`
- **Workflow benefit:** Administrative reviewers returning from `AdminReviewActionScreen` see reviewed declarations leave or update within the active filter without stale cards or accidental filter-switch spinner hangs.
- **Technical changes:**
  - Added `useIsFocused()` focus-regain background refresh when `wasFocusedRef` transitions `false -> true` with current scope loaded, while keeping `background = false` on explicit filter/page/identity changes so `<FlatList>` cleanly transitions through loading state during filter changes.
  - Stored `locale` in `localeRef` for the error fallback and excluded `locale` from `loadQueue`'s `useCallback` dependencies so runtime FR/EN/AR switching re-renders existing queue cards and pagination synchronously without triggering an unnecessary reload.
  - Added `requestVersionRef`, `loadedScope`, `isMountedRef`, immediate identity-reset `useEffect`, `canReview(current)` re-validation in `isCurrentRequest()`, and render-time `(!hasCurrentData && ...)` gating.

### 3.3 `src/features/aes-guardian/screens/OhCoordinationDetailScreen.tsx`
- **Workflow benefit:** Occupational-health professionals returning from `OhFollowUpEventScreen` immediately see newly recorded follow-up events and completion state, while private OH events cannot leak if the active role switches during an async load or confirmation prompt.
- **Technical changes:**
  - Added `useIsFocused()` focus-regain background reload.
  - Added `requestVersionRef`, `loadedScope`, `activeScopeRef`, `isMountedRef`, and `isCurrentRequest()` checks across both `getOhCoordinationById` and `getOhFollowUpEvents`.
  - Re-checked `canFollowUp(useDemoRoleStore.getState().activeContext)` before querying private `getOhFollowUpEvents` and inside `handleComplete`'s confirmation dialog callback before mutating SQLite or logging audit events; guarded both `handleAcknowledge` and `handleComplete` with `actionLockRef`.
  - Added render-time `hasStaleData` gating (`loading || hasStaleData`).

---

## 4. Files Changed

### Modified Tracked Files (`git diff --stat` / `--numstat`)
- `src/features/aes-guardian/screens/AdminReviewQueueScreen.tsx` — `+96 / -14` lines (focus sync, `localeRef`, race guards, and render gate).
- `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx` — `+314 / -88` lines (focus sync, multi-await race guards, render gate, review outcome/correction/response history UI and styles).
- `src/features/aes-guardian/screens/OhCoordinationDetailScreen.tsx` — `+209 / -43` lines (focus sync, multi-await race/event-isolation guards, action lock + confirm context recheck, render gate).
- Total across modified tracked files: `3 files changed, 619 insertions(+), 145 deletions(-)`.

### Added Files
- `src/features/aes-guardian/__tests__/wave1b-workflow-continuity.test.tsx` — 8 new Jest + RNTL tests covering focus-regain refreshes, tab preservation, FR/EN/AR/RTL review-history rendering with zero leaked user IDs, async `declarationId`/filter/role race cancellation, private OH event isolation, and `handleComplete` confirmation context re-validation.
- `docs/research/functional-enhancements/SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1B_REPORT.md` — this report.

---

## 5. Validation Results

All post-edit checks below ran after the final edit to source and test files:

### 5.1 Targeted Workflow & Regression Jest Suites
Command:
```sh
npx jest src/features/aes-guardian/__tests__/wave1b-workflow-continuity.test.tsx src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx src/features/aes-guardian/__tests__/correction-workflow.test.tsx src/features/aes-guardian/__tests__/admin-review-workflow.test.tsx src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx src/features/aes-guardian/__tests__/oh-coordination-detail-screen.test.tsx src/features/aes-guardian/__tests__/oh-coordination-batch6-acceptance.test.tsx src/features/aes-guardian/__tests__/theme-foundation.test.ts --no-coverage
```
Result: **Passed (`8/8` test suites, `173/173` tests, `18.395 s`)**
- `theme-foundation.test.ts`: PASS
- `oh-coordination-detail-screen.test.tsx`: PASS (`8.93 s`)
- `admin-review-workflow.test.tsx`: PASS (`9.736 s`)
- `admin-review-batch5-acceptance.test.tsx`: PASS (`10.294 s`)
- `declaration-list-details-batch4.test.tsx`: PASS (`11.354 s`)
- `correction-workflow.test.tsx`: PASS (`11.508 s`)
- `oh-coordination-batch6-acceptance.test.tsx`: PASS (`12.653 s`)
- `wave1b-workflow-continuity.test.tsx`: PASS (`16.294 s`, `8/8` tests)

### 5.2 TypeScript, ESLint, and Git Diff Hygiene
- `npm run typecheck` (`tsc --noEmit`): **Passed (0 errors)**.
- Targeted ESLint on `DeclarationDetailsScreen.tsx`, `AdminReviewQueueScreen.tsx`, `OhCoordinationDetailScreen.tsx`, and `wave1b-workflow-continuity.test.tsx`: **Passed (`0` errors; `18` pre-existing warnings on untouched lines of the 3 screens; `0` errors and `0` warnings in `wave1b-workflow-continuity.test.tsx`)**.
- `git diff --check`: **Passed (exit code 0)**.

### 5.3 Full Repository Jest Run & Separate Known Search-Test Discrepancy
- **Baseline full run (`HEAD 490a302`, pre-edit):** `62 passed, 1 failed (63 total)` suites; `1314 passed, 1 failed (1315 total)` tests. The sole failure was the known issue in `src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx:322`, where a reference-prefix query (`ref.slice(0, 10)`, e.g. `AES-YYYY-X`) intermittently matches multiple random fixture references (an isolated baseline re-run of that file passed `9/9`).
- **Post-edit full run (`npx jest --no-coverage`):** **Passed (`64/64` suites, `1323/1323` tests, `41.028 s`)** — reflecting `1315` baseline tests plus `8` new tests in `wave1b-workflow-continuity.test.tsx`. Per task constraints, neither `declaration-list-migration.test.tsx`, fixture data, nor search semantics were altered; the probabilistic search-contract ambiguity remains open for separate resolution.

---

## 6. Remaining Limitations & Recommended Next Batch

- **No Android / physical device verification:** All test verification ran in Jest / React Native Testing Library against the test database setup; native Android builds and on-device navigation/SQLite testing were intentionally not executed in this checkout.
- **Unmodified sibling screens / closed transition:** Declaration closure (`under_review -> closed`), CAPA due-date terminology, and department catalogue choices remain intentionally deferred pending domain-owner decisions.
- **Recommended next batch (Wave 2):** Strict calendar date validation (`parseIsoDate`) and `AesDatePicker` alignment in `DeclarationFormScreen` and `PreventionActionCreateScreen` (wiring unused `validation.incidentDateInvalid` keys), paired with prevention register search (`AesSearchBar`) and `prevention.register.clearFilters`.

---

## 7. Repository State & Baseline Preservation Comparison

- **Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- **Branch / HEAD:** `migration/aes-guardian` at `490a302c3263c04d686ac85d0c96cc59220884ba` (unchanged; zero commits, staging, resets, checkouts, or stashes performed).
- **Initial state:** `642` untracked paths (`??`), `0` modified tracked files, `0` staged files.
- **Final state (`647` status lines):** Exact `Compare-Object` verification of `git status --porcelain=v2 --untracked-files=all` against the pre-edit snapshot confirms **all `642` baseline untracked paths remain 100% preserved** (including `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1_REPORT.md`), with only the 5 expected Wave 1B entries added (`3` modified tracked screens, `1` new Jest test file, and this report).
