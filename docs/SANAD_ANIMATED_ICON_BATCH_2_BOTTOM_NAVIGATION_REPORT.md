# SANAD Animated Icon System — Batch 2: Bottom Navigation

## Result

Batch 2 integrates the approved `AnimatedAppIcon` foundation into the existing Liquid Glass bottom navigation. Each press triggers only that item's brief icon animation while preserving the navigation callback, selected state, role-filtered destinations, RTL order, accessibility properties, safe area, and glass indicator animation.

## Changed files

| File | Change |
|---|---|
| `src/navigation/LiquidGlassNavigation.tsx` | Maps the existing six icon names to animation names, keeps independent counters by navigation item key, increments the pressed key before invoking the existing `onSelect`, and renders `AnimatedAppIcon`. |
| `src/navigation/__tests__/LiquidGlassNavigation.test.tsx` | Tests all six mappings, per-item counters, callback behavior, role-derived clipboard/activity variants, unavailable tabs, active state, RTL order, reduced-motion fallback, accessibility/test IDs, and no animation replay on unrelated rerenders. |
| `src/navigation/__tests__/AesGuardianTabNavigator.test.tsx` | Extends the test-only Reanimated mock with the APIs used by `AnimatedAppIcon`, so the existing role/navigation integration suite continues to exercise the real navigator. |
| `docs/SANAD_ANIMATED_ICON_BATCH_2_BOTTOM_NAVIGATION_REPORT.md` | This report. |

No navigation destination definitions, role rules, `AesGuardianTabNavigator.tsx`, `AppIcon.tsx`, or icon registry entries were changed. No dependencies or Android files were changed.

## Behavior and preservation

The animation mapping is based on the actual icon supplied by the existing role-filtered navigation items:

| Existing icon | Animation |
|---|---|
| `home` | `tab-pop` |
| `document-add` | `file-add-pop` |
| `clipboard-list` | `clipboard-sweep` |
| `activity` | `activity-pulse` |
| `target` | `target-lock` |
| `user` | `user-nod` |

This preserves the existing role-specific `followup` behavior: reviewer and exposed-professional destinations with the clipboard icon use `clipboard-sweep`; OH and quality/surveillance destinations with the activity icon use `activity-pulse`. The current `tech_admin` destination list contains only Home and Profile, so no clinical or prevention tab is added or animated for that role. Hidden/unavailable destinations are not rendered by the navigation component.

Press counters are keyed by destination key, not icon name. Repeated presses increment only that item's trigger. The existing `onSelect(item.key)` call, row and label test IDs, accessibility tab role/label/hint/selected state, light/dark colors, safe-area padding, physical RTL ordering helper, and spring-driven active glass indicator remain intact. Reduced motion is handled by `AnimatedAppIcon`'s static `AppIcon` fallback; the pre-existing active indicator also retains its reduced-motion behavior.

## Validation

The following focused command completed with exit code 0:

`npm test -- --runInBand src/navigation/__tests__/LiquidGlassNavigation.test.tsx src/navigation/__tests__/AesGuardianTabNavigator.test.tsx src/components/__tests__/AnimatedAppIcon.test.tsx src/components/__tests__/AppIcon.test.tsx`

Result: **4 suites passed; 56 tests passed; 0 snapshots.**

| Check | Result |
|---|---|
| `npm run typecheck` | Exit 0. |
| `npx eslint src/navigation/LiquidGlassNavigation.tsx src/navigation/__tests__/LiquidGlassNavigation.test.tsx src/navigation/__tests__/AesGuardianTabNavigator.test.tsx` | Exit 0; no warnings or errors. |
| `git diff --check` | Exit 0. Git reports the existing LF-to-CRLF warning for unrelated `src/features/aes-guardian/prevention-date-format.ts`. |

These are automated component and navigation tests, not native runtime or visual-device verification. No Android build, emulator run, or device acceptance was performed.

## Repository preservation

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Batch 2 starting status: 718 porcelain-v2 records.
- Final status after this report: 722 records. The three newly modified paths are the navigation source and the two navigation test files listed above; the fourth added record is this report.
- Every pre-existing path/status from the Batch 2 baseline remains present and unchanged.
- Batch 1 source, test, export, and report remain present; `AppIcon.tsx` and the static icon registry remain unchanged.
- No files were staged, committed, pushed, fetched, reset, cleaned, stashed, or reverted.

## Remaining limitations

Native animation timing and rendering have not been verified on device. Existing Batch 1 limitations for check-path drawing and bell pivot behavior are unchanged and are not exercised by bottom navigation. The navigation uses short, press-triggered animations only; no continuous animation was added.

**Batch 2 disposition:** complete and ready for review. Batch 3 has not been started.
