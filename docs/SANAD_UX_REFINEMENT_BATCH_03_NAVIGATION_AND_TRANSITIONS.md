# SANAD Guided UX Refinement — Batch 3: Navigation, Transitions and Interaction Continuity

## 1. Repository baseline and final state

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- HEAD subject: `feat(aes-guardian): complete theme migration, RTL/multilingual localization, and durable CAPA workflow`
- Initial Batch 3 porcelain state: `615` entries
  - 0 staged
  - 96 tracked unstaged
  - 518 untracked
  - 1 deleted tracked file
- Existing generated Android/Gradle files, source modifications, reports and untracked files were preserved.
- No staging, commit, branch switch, reset, clean, stash, fetch or push occurred.
- Final Batch 3 porcelain state after the report: `617` status-line entries
  - 0 staged
  - 96 tracked unstaged
    - 521 untracked
  - 1 deleted tracked file

  Reconciliation note: the category sum is `96 + 521 + 1 = 618` because the deleted tracked file is also represented within the tracked unstaged status count. The repository status-line total is the authoritative disjoint count: `617`.

## 2. Navigation architecture inspected

The active application uses:

- A root React Navigation native stack in `src/navigation/AppNavigator.tsx`.
- An approved nurse-first bottom-tab navigator in `src/navigation/AesGuardianTabNavigator.tsx`.
- A custom liquid-style tab surface in `src/navigation/LiquidGlassNavigation.tsx`.
- Role-conditional root-stack routes and guest Academy navigation boundaries.
- Directional native-stack back controls in `src/navigation/DirectionalStackBackButton.tsx`.
- Existing custom screen headers in `AesScreenHeader` and screen-specific headers.
- Independent guest Academy navigation that resets to `academy` and does not require a role.

The active role and route restrictions remain driven by `useDemoRoleStore`, `useAcademyAccessStore`, and existing route guards. Legacy or unreachable implementations were not promoted or exposed.

## 3. Existing defects identified

1. The declaration wizard could be reached through both the native stack header and its custom wizard header, creating duplicate back affordances.
2. Android hardware back had no wizard-local handler. It could rely on the native stack action while the wizard was on a later step.
3. Rapid next-step presses could enter duplicate async transition attempts before React state settled.
4. Back navigation from declaration Step 1 could exit even when a required invalid date was on screen, instead of keeping the invalid value and showing validation.
5. The declaration footer back, next and save controls could remain interactive during busy state changes.
6. The reusable `AesScreenHeader` used a 40dp back control while the app's native and declaration controls used 48dp targets.

Existing route guards, the five-step structure, draft persistence, validation and role boundaries were otherwise intact.

## 4. Changes implemented

### Declaration wizard

- Added wizard-local Android hardware-back handling with `BackHandler`.
- Hardware back and the custom back control now:
  - Move from Step 2-5 back to the prior step.
  - Validate Step 1 before exiting.
  - Keep the user on Step 1 and show field validation for an invalid or missing incident date.
  - Preserve valid in-memory values and existing draft flush behavior.
- Added a synchronous transition guard and loading state for next/previous transitions.
- Next-step presses are disabled and shown as loading while silent autosave/step transition work completes.
- Save, previous, next and submit controls are disabled consistently during busy states.
- The custom wizard back button exposes disabled state for screen readers.
- Preserved existing five-step structure, field meanings, required fields, attestation, autosave and submission behavior.

### Root navigation headers

- Hid the native stack header for `newDeclaration`, leaving the declaration's purpose-built step header as the only active header/back affordance.
- Existing native-stack back controls remain unchanged for other active routes.

### Shared screen header

- Increased `AesScreenHeader` back-control size from 40dp to 48dp.
- Preserved icon size, placement, RTL side behavior, title hierarchy and existing theme tokens.

### Tabs and motion

- Inspected and preserved the custom liquid tab active indicator, role visibility and selected-state semantics.
- Existing Reanimated `useReducedMotion` behavior remains in place.
- Existing tab and icon feedback is still limited to press/selection state and does not delay route interaction.
- No new navigation library or global transition architecture was introduced.

## 5. Declaration wizard navigation before and after

Before:

- Back on later steps returned to the previous step.
- Back on Step 1 could exit after only an optional valid-draft flush.
- Android hardware back was handled only by the native stack.
- Rapid next presses could call the transition path more than once before state updated.
- Custom and native headers could present competing back affordances.

After:

- The custom wizard header is the only declaration-header affordance.
- Later-step back and Android hardware back move one step backward.
- Step 1 back/hardware back validates before exit and does not discard invalid entered date values.
- Rapid transitions are guarded.
- Busy state is communicated consistently and ordinary navigation remains immediate.

## 6. Tab, drawer, header and nested-stack findings

- No drawer is used by the active application.
- Bottom tabs contain exactly the five approved nurse destinations in the active nurse role.
- Clinician mode intentionally switches to a single home screen and exposes no nurse tab set.
- Guest Academy navigation remains independent and does not require role selection.
- The active native stack conditionally registers role-specific routes and retains existing guest boundaries.
- Native and custom header spacing is mostly consistent; the declaration route was the concrete duplicate-header issue changed in this batch.
- RTL back placement remains directional; declaration controls use the existing localized direction helpers.

## 7. Android back behavior

The declaration screen now consumes Android hardware back locally when focused:

- Later wizard steps return to the previous step.
- Step 1 validates the incident date and remains open for correction when invalid.
- Valid dirty state can use the existing silent draft save before returning.
- Busy submission/save/transition states prevent duplicate back transitions.

The native-stack behavior for unrelated detail routes was inspected but not changed.

## 8. Reduced-motion and accessibility changes

- No new animation was added.
- Existing tab indicator and icon transitions remain guarded by `useReducedMotion`.
- Declaration busy state, disabled state and loading feedback reuse existing button/accessibility conventions.
- The declaration back control exposes a disabled accessibility state.
- Screen-level `AesScreenHeader` back target is now 48dp.
- The custom declaration header remains 48dp.
- Physical-device TalkBack/VoiceOver and 200% text behavior were not performed.

## 9. Localization and RTL findings

- No navigation label was hardcoded.
- Existing FR/EN/AR navigation, wizard and validation strings were reused.
- Back icon direction remains based on the existing RTL locale helper.
- Declaration action layout preserves logical direction and existing RTL text alignment.
- The new busy and validation behavior requires no clinical or navigation copy changes.
- Arabic tab labels and title mirroring were covered by existing focused navigation tests.

## 10. Tests and exact results

Focused navigation tests:

- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `src/navigation/__tests__/AesGuardianTabNavigator.test.tsx`
- `src/navigation/__tests__/LiquidGlassNavigation.test.tsx`
- `src/navigation/__tests__/DirectionalStackBackButton.test.tsx`

Exact result:

- **4 suites passed**
- **62 tests passed**
- `npm run typecheck`: passed
- `git diff --check`: passed
- No full Jest suite was rerun.
- No APK, Android build, emulator or physical-device test was run.

## 11. Deferred issues and device-level acceptance gaps

- Actual Android hardware-back behavior should be exercised on a device for nested stacks and keyboard state.
- Native RTL physical rendering and TalkBack/VoiceOver focus order were not tested.
- 200% font scaling should be accepted on the custom declaration header and tab dock.
- Tab indicator behavior in Arabic and unusual screen widths remains a source-level/reduced-motion item, not physical acceptance.
- Modal and Academy scenario hardware-back behavior were inspected as existing code paths but were not changed in this batch.
- No additional confirmation dialog was introduced, preserving existing workflow speed.

## 12. Files changed

- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
  - Added Android hardware-back handling.
  - Added duplicate-transition protection and busy-state guards.
  - Added Step 1 validation before exit.
- `src/navigation/AppNavigator.tsx`
  - Hid the native stack header for the declaration wizard.
- `src/features/aes-guardian/components/AesScreenHeader.tsx`
  - Increased back-target height and width to 48dp.
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
  - Added hardware-back and rapid-next-transition regression coverage.
- `docs/SANAD_UX_REFINEMENT_BATCH_03_NAVIGATION_AND_TRANSITIONS.md`
  - Added this report.

## 13. Repository preservation confirmation

No pre-existing modified, deleted or untracked work was overwritten or cleaned. Existing Android/Gradle modifications were not edited. Role permissions, route restrictions, Academy guest access, clinical fields, validation rules, declaration persistence, database behavior and entrance/welcome screens remain unchanged.

Recommended next UX batch: **detail-screen return continuity and nested-stack recovery**. After this navigation pass, the highest-value unverified continuity area is preserving parent context and safe back behavior across declaration details, care-plan details, follow-up screens, notifications and related action screens. This should be implemented as a small, route-specific batch rather than a global navigation rewrite.
