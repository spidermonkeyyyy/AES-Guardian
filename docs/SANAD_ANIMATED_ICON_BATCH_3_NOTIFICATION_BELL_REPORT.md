# SANAD Animated Icon System — Batch 3: Notification Bell

## Result

The workspace notification bell now uses the approved `AnimatedAppIcon` with `bell-ring`. It rings once for an observed unread-count increase after the first successful load and once for an explicit bell tap. Initial data establishes a baseline, decreases and unchanged values do not trigger, and the existing notification navigation and badge remain intact.

## Files changed

| File | Change |
|---|---|
| `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx` | Adds a per-screen trigger counter, tracks the last successfully loaded unread count by role/user identity, triggers on increases only, and increments independently in the existing bell press handler. Replaces only the static bell render with `AnimatedAppIcon`. |
| `src/features/aes-guardian/__tests__/workspace-screen.test.tsx` | Adds controlled Reanimated/focus test support and regression coverage for initial zero/existing/late counts, increases/decreases, repeated increases, manual tap, unrelated rerenders, focus with unchanged count, manual-plus-count events, reduced motion, and notification navigation. The existing real SQLite test inserts and counts a notification using the database APIs. |
| `docs/SANAD_ANIMATED_ICON_BATCH_3_NOTIFICATION_BELL_REPORT.md` | This report. |

Both source and test files were already modified before Batch 3. Their existing changes were inspected and preserved; the new changes are additive to those files.

## Trigger and loading behavior

The unread badge source remains `getUnreadNotificationCount(activeContext.userId)` in the focused workspace dashboard load. No notification persistence, authorization, or navigation code changed.

The screen does not compare the display fallback `0` while dashboard data is loading. An effect observes only successful, non-`tech_admin` dashboard data. Its ref stores `{ identityKey, count }`, where identity includes the active role and demo user. The first successful result for an identity sets the baseline without ringing; a later strictly higher count increments the trigger once. Lower and equal counts only update the stored baseline. A role/user change establishes a new baseline instead of comparing different contexts.

The explicit bell handler increments the same counter with a functional state update, then invokes the original `navigation.navigate('notificationCentre')`. This keeps manual triggering independent of unread-count comparisons and avoids stale state closures. Existing label, button role, badge count/cap, touch target, and test IDs are unchanged. `AnimatedAppIcon` retains its reduced-motion static `AppIcon` fallback.

## Automated validation

The focused combined command completed with exit code 0:

`npm test -- --runInBand src/features/aes-guardian/__tests__/workspace-screen.test.tsx src/features/aes-guardian/__tests__/notification-centre.test.tsx src/features/aes-guardian/__tests__/notification-navigation.test.ts src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts src/navigation/__tests__/AesGuardianTabNavigator.test.tsx src/navigation/__tests__/LiquidGlassNavigation.test.tsx src/components/__tests__/AnimatedAppIcon.test.tsx src/components/__tests__/AppIcon.test.tsx`

Result: **8 suites passed, 213 tests passed, 0 snapshots.** The workspace suite includes 20 passing tests, including the 11 new bell-focused cases.

| Check | Result |
|---|---|
| `npm run typecheck` | Exit 0. |
| `npx eslint src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx src/features/aes-guardian/__tests__/workspace-screen.test.tsx` | Exit 0; no warnings or errors. |
| `git diff --check` | Exit 0. Git reports the existing LF-to-CRLF warning for unrelated `src/features/aes-guardian/prevention-date-format.ts`. |

The combined notification/navigation test run emitted 44 React `act(...)` console warnings from mocked animated updates in notification-centre test rendering. The workspace bell test run itself passed without these warnings. Warnings did not fail the suite.

These are automated component/database integration tests. They do not verify native Reanimated timing, bell pivot appearance, or device rendering. No Android build, emulator run, or device acceptance was performed.

## Repository preservation

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Batch 3 starting status: 722 porcelain-v2 records.
- After implementation, before this report: 722 records. The two Batch 3 target files remained modified as they were at baseline; their statuses did not change.
- After adding this report: 723 records. The report is the only new worktree status record.
- All 722 pre-existing paths and statuses are preserved. Batch 1 and Batch 2 files/reports remain present; `AppIcon.tsx`, its static icon registry, and `AesGuardianTabNavigator.tsx` remain unchanged.
- No dependencies were added. No files were staged, committed, pushed, fetched, reset, cleaned, stashed, or reverted.

## Remaining limitations

The bell ring uses the existing `bell-ring` animation and rotates around its wrapper center; the bell-specific SVG pivot has not been validated on device. Reduced-motion behavior and trigger decisions are covered by automated tests, but native visual behavior remains for the dedicated device-acceptance stage.

**Batch 3 disposition:** complete and ready for review. Batch 4 has not been started.
