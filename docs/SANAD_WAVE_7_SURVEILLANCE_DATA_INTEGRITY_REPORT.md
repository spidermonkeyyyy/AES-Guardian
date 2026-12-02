# SANAD Wave 7 — Surveillance & Dashboard Data Integrity Report

## Baseline and repository safety

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Baseline: 696 entries from `git status --porcelain=v2 --untracked-files=all`.
- Final: 700 entries after this report was added.
- All 696 baseline paths remain and their porcelain status codes are unchanged. Three previously clean tracked paths became modified for Wave 7; `src/core/database/AesGuardianDatabase.ts` was already modified at baseline and remains so.
- Wave 7 paths: `src/core/database/AesGuardianDatabase.ts` (existing modified path), `src/features/aes-guardian/screens/SurveillanceDashboardScreen.tsx`, `src/features/aes-guardian/__tests__/surveillance-dashboard.test.ts`, `src/features/aes-guardian/__tests__/surveillance-dashboard-ui.test.tsx`, and this new report.
- No stage, commit, push, fetch, branch switch, reset, clean, or stash was performed. No Android build ran and no generated Android artifacts were changed.

## Audited data flow and metric definitions

`AesGuardianDatabase.getSurveillanceDashboardMetrics()` is the source for surveillance aggregates. It first verifies that the requesting persisted demo user exists and has one of the permitted roles: `quality_staff`, `admin_reviewer`, or `oh_professional`. It rejects `exposed_professional` and `tech_admin` at the query boundary. The query projects only declaration ID, incident date/type, and status; returned metrics contain aggregates and distributions, not identity, reference, or clinical narrative fields.

Declaration totals, status counts, exposure-type counts, and monthly distributions are derived once per persisted declaration. All six current statuses (draft, submitted, under review, correction requested, resubmitted, and closed) are included. Optional status, incident-type, and inclusive date-only filters apply to this declaration set before related events are counted. The date comparisons use the `YYYY-MM-DD` prefix without UTC conversion. Invalid or missing incident dates contribute to `unknown`, not an invented calendar month; strict date parsing now also rejects impossible month/day values.

Occupational-health coordination counts are records linked to the filtered declarations; pending-acknowledgement and acknowledged records are active, while completed records are separate. Follow-up event categories count persisted event rows linked through those coordinations. Administrative-review outcomes and correction requests count review-history rows, and correction responses count response rows linked to filtered declarations. These event totals are intentionally distinct from the declaration count, avoiding join-based declaration inflation. Prevention Overview uses the separate persisted prevention-action aggregation and obtains its declaration total from the surveillance metric method; it does not merge CAPA actions into declaration totals.

## Confirmed defects and corrections

- The surveillance screen maintained a local role context initialized to quality staff rather than the shared active demo identity. It could show metrics for a stale user/role after switching context. The screen now reads the current role store, routes role-switcher selections through that store, and clears access for unauthorized roles.
- Filter and focus-triggered loads could apply late results after a role, filter, or focus change, and an error could display raw database details. Loads now use request identity/focus guards, clear metrics while a valid reload is pending, and display a localized generic error rather than SQL/path details.
- Temporal grouping checked only a year/month-shaped prefix, allowing impossible dates such as `2025-99-40` to form a month bucket. It now validates the complete date prefix with the existing strict date-only parser.
- Added focused regressions for both inclusive date boundaries, invalid calendar dates, query errors propagating instead of becoming fabricated zero metrics, active-role changes during an in-flight load, and generic localized error display.
- Added a native SQLite regression using synthetic records. It verifies all relevant persisted declaration statuses, inclusive date-only filters, multiple reviews not inflating declaration totals, and aggregate output excluding synthetic private narratives and identity/reference fields.

## Authorization, privacy, refresh, and presentation evidence

The database method independently enforces the persisted-role matrix. Existing database tests cover each permitted and forbidden role, missing users, and aggregate-field privacy. The screen also checks the active role context before rendering protected metrics; role switching during a pending load is covered by a UI regression. Prevention Overview separately checks its active role context and uses request-version/context guards around its persisted queries.

Dashboard reloads occur on focus and filter/context changes. Request tokens and current-context checks suppress outdated responses; failed metric queries are surfaced as errors instead of zero-valued data. Existing UI tests cover French, English, Arabic, RTL layout, date-filter validation, and touch-target requirements. No translations or charting/navigation dependencies were added. Validation was source/test-level only; no visual device or Android acceptance is claimed.

## Validation

| Command | Result |
|---|---|
| `npm test -- --runInBand src/features/aes-guardian/__tests__/surveillance-dashboard.test.ts` | Passed: 1 suite, 26 tests, including native SQLite coverage. |
| `npm test -- --runInBand src/features/aes-guardian/__tests__/surveillance-dashboard.test.ts src/features/aes-guardian/__tests__/surveillance-dashboard-ui.test.tsx src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx src/features/aes-guardian/__tests__/workspace-integration.test.ts` | Passed: 4 suites, 160 tests (focused run before the final native SQLite/date-parser additions). |
| `npm test -- --runInBand` | Final retry passed: 67 suites, 1,402 tests. The first full run had 66 suites pass and one order-sensitive declaration-list search assertion fail; that suite passed independently (9 tests) and on the full retry. |
| `npm run typecheck` | Passed. |
| `npx eslint src/core/database/AesGuardianDatabase.ts src/features/aes-guardian/__tests__/surveillance-dashboard.test.ts src/features/aes-guardian/screens/SurveillanceDashboardScreen.tsx src/features/aes-guardian/__tests__/surveillance-dashboard-ui.test.tsx` | Exit 0; 0 errors and 40 warnings. Warnings are unused-variable/explicit-`any` lint findings in the touched legacy implementation/tests and native-adapter boundary; they are not lint errors. |
| `git diff --check` | Passed; Git emitted only a line-ending notice for a pre-existing prevention date-format file. |

## Limitations and unresolved rules

- Current product behavior includes all six declaration statuses in surveillance totals, including drafts. This was preserved and tested; no alternate policy was inferred.
- Inverted date ranges continue to produce an empty result under the existing filter contract. The screen separately validates user-entered date ranges.
- For invalid date input, the existing screen behavior shows a localized validation alert, does not issue a query, and retains the last successfully loaded metrics while the user corrects the field. This behavior is covered by the existing UI contract; the dashboard does not currently label those retained values as the last valid result.
- The database API accepts a user ID and validates the persisted role associated with that ID; it does not authenticate identities independently of the local demo-role/session boundary.
- Full Jest emits existing React `act(...)` console warnings. The first-run declaration-list failure was not changed because it is outside this wave and passed in isolation and on the full retry.
- No Android build, visual device validation, or device acceptance was performed.
