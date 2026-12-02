# SANAD Date Picker Integration Report

## Result

Added a reusable SANAD date picker and migrated exactly one existing field: the occupational-health follow-up event date in `OhFollowUpEventScreen.tsx`. Manual `YYYY-MM-DD` entry remains available. Calendar selection is staged until explicit confirmation; canceling leaves the field unchanged.

## Source and adaptations

The corrected library source was `date-picker\sanad-adapted\index.tsx`. Its adapted implementation depended on an `AesCalendar` that was not available in the app and applied date selection immediately. The app implementation supplies a calendar using existing SANAD primitives and stages a selection so the user must confirm it. It uses `AppText`, `AppTextInput`, `AppIcon`, `AesButton`, theme tokens, `useTheme()`, and the existing localization/RTL utilities. It adds no UI framework, styling system, icon library, or package dependency.

The calendar supports localized month/day labels and month navigation. The picker supplies manual input, explicit confirm/cancel controls, a selected-date announcement, accessible labels for navigation and day buttons, modal semantics, and interactive targets of at least 48dp. French, English, and Arabic strings and dynamic RTL layout are supported. Modal animation is disabled, so the component introduces no motion that would need reduced-motion handling. Theme colors come from the existing light/dark theme.

## Migrated field and date semantics

The migrated field is the follow-up event date, not a declaration date. Its existing storage contract is a date-only `YYYY-MM-DD` string; the submitted value is passed unchanged to the existing database operation. The picker does not convert date-only values through UTC timestamps. Parsing validates actual Gregorian dates, including leap days, and rejects malformed or impossible dates without normalizing the input. The screen's default date now uses local year/month/day parts rather than slicing a UTC ISO timestamp, avoiding a date shift near timezone boundaries.

The screen's existing validation path now rejects impossible calendar dates as well as malformed strings. Authorization, role checks, workflow transitions, database schema, and follow-up event handling were not changed for this integration. No clinical date limits or urgency inferences were introduced.

## Files created and modified

Created:

- `src/components/saved/dateOnly.ts` — strict date-only parsing/formatting and locale helpers.
- `src/components/saved/AesCalendar.tsx` — localized, themed calendar.
- `src/components/saved/AesDatePicker.tsx` — reusable date field, modal, and manual-entry fallback.
- `src/components/__tests__/aes-date-picker.test.tsx` — focused date picker tests.
- `docs/research/open-source/SANAD_DATE_PICKER_INTEGRATION_REPORT.md` — this report.

Modified:

- `src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx` — migrated the event date field and retained its submission/authorization behavior.
- `src/features/aes-guardian/__tests__/oh-coordination-batch6-acceptance.test.tsx` — added date validation and storage coverage.
- `src/components/index.ts` — exports the reusable picker and calendar.
- `src/localization/index.ts` — adds picker strings in French, English, and Arabic and clarifies invalid-date messages.

These files already had unrelated working-tree modifications at baseline. The integration was applied without reverting or staging those existing changes; the pre-existing Toast-related code and test updates remain in place.

## Verification

- Focused picker and OH acceptance tests: **2 suites passed; 51 tests passed**.
- Related OH coordination detail-screen regression test: **1 suite passed; 7 tests passed**.
- TypeScript: `npm run typecheck` passed.
- ESLint on changed source/test files: **0 errors; 15 warnings** (unused bindings and explicit-`any` warnings in the existing OH screen/acceptance test files).
- `git diff --check` passed. Git emitted existing LF-to-CRLF working-copy warnings for Android generated files.
- The focused Jest runs emitted existing `act(...)` and audit-logger/database-initialization console warnings; they did not fail tests.
- No Android build, APK installation, device test, or TalkBack test was performed. No dependency was installed.

## Limitations and deferred work

Only the OH follow-up event date was migrated. Other date fields remain unchanged. Device-level screen-reader behavior, platform-specific modal presentation, and touch-target rendering have not been independently verified on Android hardware.

## Repository preservation

Baseline and final repository identity: branch `migration/aes-guardian`, HEAD `31b5582f113f86b4e609eb292d80d038b2bc5d9a`. The baseline porcelain-v2 status contained 664 entries and no staged paths. Before adding this report, status contained the same 664 baseline paths plus the four new implementation/test files: no baseline paths were missing, no baseline status codes changed, and there were no staged paths. The final status adds this report as the only additional path. No branch or Git ref changes were made. All pre-existing status paths and staged/unstaged states were preserved; no unexpected paths were created.
