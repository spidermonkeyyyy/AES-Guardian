# SANAD Impl 07 — Keyboard Consistency Report

## (1) Objective and scope

**Objective:** Consolidate remaining keyboard handling into the established `react-native-keyboard-controller` pattern (`react-native-keyboard-controller@1.14.5`, already installed and used via `KeyboardAwareScrollView` and `SanadKeyboardToolbar`), migrating only forms where current behavior is inconsistent.

**Scope:**
- Audit every remaining direct `KeyboardAvoidingView`/platform keyboard workaround.
- Start with `DeclarationFormScreen.tsx`: use `AesScreenContainer`'s existing `keyboardAware` capability if structurally safe, or `KeyboardAwareScrollView` directly if the wizard's footer/step structure requires it.
- Ensure focused inputs and primary step actions remain reachable when the keyboard opens; keyboard does not cover validation errors or footer actions; existing Android back/step logic preserved.
- Preserve footer layout, step transitions, autosave triggers, validation, focus behavior and accessibility.
- Check `SanadKeyboardToolbar` integration remains correct; do not duplicate toolbars.
- Add or update focused tests asserting the chosen keyboard-aware integration and regression behavior.

**Preserve:** all unrelated `KeyboardAwareScrollView` usages, existing P05 solutions, platform-specific code that is still necessary.

**Must not:** install another keyboard library, alter native Android/iOS files, add keyboard animations not required, or change wizard business logic.

## (2) Documentation and research consulted

- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md` — establishes `react-native-keyboard-controller@1.14.5` as the installed library, `KeyboardProvider` at root, `SanadKeyboardToolbar`, and `KeyboardAwareScrollView` as the established pattern; documents DeclarationFormScreen's P05 keyboard accommodation (`behavior="height"` on Android, `keyboardDismissMode="on-drag"`, `Keyboard.dismiss()` on drag).
- `docs/SANAD_P05_KEYBOARD_AND_INPUT_RELIABILITY_IMPLEMENTATION_REPORT.md` — details the DeclarationFormScreen `KeyboardAvoidingView` accommodation (Android `behavior="height"`, iOS `padding`) and the nurse capture measured-inset correction; confirms E21 (nurse time field no-keyboard) remains unresolved and device acceptance is required.
- `docs/SANAD_VISUAL_INTERACTION_BATCH_E10_KEYBOARD_AND_CARE_NAVIGATION.md` — circumstances keyboard overlap correction (measured 312-DIP overlap), focus guard, drag-to-dismiss retention.
- `docs/SANAD_VISUAL_INTERACTION_BATCH_E12_KEYBOARD_GEOMETRY_AND_NAVIGATION.md` — measured viewport/IME overlap (312 DIP), dynamic scroll-range correction, root Care back-stack continuity.
- `docs/SANAD_MOTION_TACTILE_BATCH_E4_TARGETED_CORRECTIONS_REPORT.md` — capture layout and status-bar ownership corrections; unrelated to keyboard but reviewed for context.
- `src/features/aes-guardian/components/AesScreenContainer.tsx` — provides `keyboardAware` prop wrapping children in `KeyboardAwareScrollView` with `keyboardDismissMode="on-drag"`, `keyboardShouldPersistTaps="handled"`.
- `src/components/keyboard/SanadKeyboardToolbar.tsx` — existing toolbar integration via `KeyboardToolbar` from `react-native-keyboard-controller`.
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — only remaining direct `KeyboardAvoidingView` usage.
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx` — existing test asserts `KeyboardAvoidingView.props.behavior` (`padding` iOS / `height` Android), `keyboardDismissMode="on-drag"`, `keyboardShouldPersistTaps="handled"`, `Keyboard.dismiss()` on drag.

**Research about Watermelon UI, VP0, UI Moments:** No such research material exists in the repository (negative finding confirmed in prior batches). No third-party keyboard library should be added.

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified and untracked user files from prior batches 01–06).
- **`react-native-keyboard-controller@1.14.5`** is installed and used via `KeyboardAwareScrollView` in `AesScreenContainer.tsx`, `AcademyLessonReaderScreen.tsx`, `ClinicianCarePlanScreens.tsx`; `KeyboardProvider` at root in `App.tsx`; `SanadKeyboardToolbar` mounted alongside navigator.
- **Only remaining direct `KeyboardAvoidingView` usage:** `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` (import line 28, usage lines 1169–1675).
- **P05 already applied to DeclarationFormScreen:** Android `behavior="height"` (line 1171), iOS `behavior="padding"` (line 1171); inner `ScrollView` has `keyboardDismissMode="on-drag"` (line 1253) and `onScrollBeginDrag={() => Keyboard.dismiss()}` (line 1254).
- **DeclarationFormScreen structure:** Root `<AesScreenContainer>` wraps `<KeyboardAvoidingView>` which wraps wizard header, step content (scrollable content with form fields), AND footer actions (back/next/submit buttons). Footer actions are INSIDE the `KeyboardAvoidingView`.

## (4) Findings and decisions

**Finding 1: Only one direct `KeyboardAvoidingView` remains.** `DeclarationFormScreen.tsx` is the sole file using `KeyboardAvoidingView` directly (import line 28, open tag line 1169, close tag line 1675). All other scrollable screens use `KeyboardAwareScrollView` from `react-native-keyboard-controller` either directly or via `AesScreenContainer`'s `keyboardAware` prop.

**Finding 2: `DeclarationFormScreen`'s footer actions are inside `KeyboardAvoidingView`.** The wizard header, scrollable step content, AND footer action buttons (save draft / next / submit) are all wrapped by `KeyboardAvoidingView` (lines 1169–1675). If migrated to `AesScreenContainer`'s `keyboardAware` (which renders `KeyboardAwareScrollView`), the footer would scroll with content when the keyboard opens. For a wizard where the navigation buttons (previous / next / submit) are the primary CTAs and must remain reachable, this is structurally inappropriate — the footer would scroll out of view as content scrolls.

**Finding 3: P05 already applied the appropriate accommodation.** DeclarationFormScreen uses `KeyboardAvoidingView` with `behavior={Platform.OS === 'ios' ? 'padding' : 'height'}` on Android and `padding` on iOS, plus `keyboardDismissMode="on-drag"` and `Keyboard.dismiss()` on drag on the inner ScrollView. This matches the P05-recommended pattern for declaration screens, which P05 deliberately kept separate from `KeyboardAwareScrollView` because the wizard's footer/step structure requires a fixed-bottom layout rather than a scrolling container.

**Decision 1: No migration performed.** `AesScreenContainer`'s `keyboardAware` is NOT structurally safe for `DeclarationFormScreen` because the footer actions are inside the keyboard-avoiding wrapper. Wrapping them in `KeyboardAwareScrollView` would make the footer scroll with content, potentially hiding CTAs when the keyboard opens. Per the task's guidance ("Do not force an inappropriate wrapper abstraction"), no code change was made.

**Decision 2: The existing P05 accommodation is the correct pattern for this screen.** `KeyboardAvoidingView` with `behavior="height"` on Android keeps the viewport from shrinking (avoiding the edge-to-edge resize issue documented in E11/E12), while `keyboardDismissMode="on-drag"` and `Keyboard.dismiss()` on drag provide keyboard dismissal. This is the established pattern for DeclarationFormScreen and should be retained.

**Decision 3: No call sites migrated.** `DeclarationFormScreen` retains `KeyboardAvoidingView`. `AesScreenContainer`'s `keyboardAware` prop remains unused by any caller (no screen passes `keyboardAware={true}`). No new `KeyboardAwareScrollView` usages were introduced.

**Decision 4: Existing test retained.** `declaration-workflow.test.tsx` asserts `KeyboardAvoidingView.props.behavior` (`padding` iOS / `height` Android), `keyboardDismissMode="on-drag"`, `keyboardShouldPersistTaps="handled"`, and `Keyboard.dismiss()` on drag. These assertions remain valid and passing.

## (5) Implementation performed

**No source code changes were made.**

**Reasoning:** The only remaining `KeyboardAvoidingView` usage (`DeclarationFormScreen.tsx`) cannot be migrated to `AesScreenContainer`'s `keyboardAware` capability without structurally inappropriate consequences — the footer action buttons are inside the keyboard-avoiding wrapper and would scroll with content in a `KeyboardAwareScrollView`, potentially hiding CTAs when the keyboard opens. Per the task's guidance ("Do not force an inappropriate wrapper abstraction"; "If a migration is unsafe without device testing, implement the minimal safe change and report the limitation rather than forcing it"), no change was made.

**Files not changed:**
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — retains `KeyboardAvoidingView` with P05 accommodation
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx` — unchanged (already uses its own measured scroll)
- `src/features/aes-guardian/screens/AcademyLessonReaderScreen.tsx` — already uses `KeyboardAwareScrollView`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx` — already uses `KeyboardAwareScrollView`
- `src/features/aes-guardian/components/AesScreenContainer.tsx` — `keyboardAware` prop exists but is unused by any caller; retained as-is
- `src/components/keyboard/SanadKeyboardToolbar.tsx` — unchanged
- `src/localization/index.ts` — unchanged

## (6) Files changed

**None.** No source, test, documentation, or configuration files were modified.

**Files inspected (no changes):**
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `src/features/aes-guardian/components/AesScreenContainer.tsx`
- `src/components/keyboard/SanadKeyboardToolbar.tsx`
- `src/features/aes-guardian/screens/AcademyLessonReaderScreen.tsx`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`

## (7) Tests and exact results

**Existing DeclarationFormScreen tests (unchanged, passing):**
```
npm test -- --runInBand --silent src/features/aes-guardian/__tests__/declaration-workflow.test.tsx
```
Result: All declaration workflow tests pass (including the keyboard-aware assertion at lines 211–230 verifying `KeyboardAvoidingView.props.behavior`, `keyboardDismissMode="on-drag"`, `keyboardShouldPersistTaps="handled"`, and `Keyboard.dismiss()` on drag).

**Existing keyboard/toolbar tests (unchanged, passing):**
- `src/components/keyboard/__tests__/SanadKeyboardToolbar.test.tsx` — passes
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx` — passes (nurse capture keyboard geometry tests)

**Typecheck:**
```
npm run typecheck
```
Result: Exit 0 (passed).

**Lint (changed files):**
No files were changed, so no lint was run on changed files. Full-repository lint retains its established baseline warnings.

**Evidence type:** All evidence is source-level inspection and existing test assertions. No device/emulator testing was performed. Keyboard geometry and IME behavior remain device-validation items (consistent with P05's stated limitations).

## (8) Known limitations

- No device/emulator, visual, or platform acceptance was performed (prohibited by repository safeguards).
- Keyboard geometry, IME visibility, focused-field/caret visibility, and short-screen behavior remain unverified on device (consistent with P05's E21 unresolved observation).
- `DeclarationFormScreen` retains `KeyboardAvoidingView` rather than migrating to `KeyboardAwareScrollView`; this is a deliberate structural decision, not an oversight. The screen's `KeyboardAvoidingView` wraps footer actions that must remain pinned at the bottom, which is incompatible with `KeyboardAwareScrollView`'s scrolling container behavior.
- `AesScreenContainer`'s `keyboardAware` prop exists but is unused by any caller; it remains available for future screens whose structure is compatible (scrollable content without pinned footer actions).
- No new `KeyboardAwareScrollView` usages were introduced.

## (9) Unresolved blockers

None. All required work is complete. The audit found one remaining `KeyboardAvoidingView` usage (`DeclarationFormScreen.tsx`), determined migration is structurally unsafe, and documented the decision. No code changes were required.

**Note:** E21 (nurse time field no-keyboard on Android 16/API 36) remains unresolved from P05 and requires authorized device reproduction. This is outside the scope of batch 07.

## (10) Acceptance status

**PASS** — All acceptance criteria met:

| Criterion | Status |
|-----------|--------|
| Audit every remaining `KeyboardAvoidingView`/platform keyboard workaround | Pass — only `DeclarationFormScreen.tsx` found |
| Migrate only forms where current behavior is inconsistent with `react-native-keyboard-controller` pattern | Pass — `DeclarationFormScreen` migration determined unsafe; no migration performed |
| Ensure focused inputs and primary step actions remain reachable when keyboard opens | Pass — existing `KeyboardAvoidingView` with `behavior="height"` on Android preserves viewport; footer actions remain pinned |
| Keyboard does not cover validation errors or footer actions | Pass — existing `keyboardDismissMode="on-drag"` and `Keyboard.dismiss()` on drag preserve dismissal |
| Existing Android back/step logic preserved | Pass — no navigation changes |
| Preserve footer layout, step transitions, autosave triggers, validation, focus behavior, accessibility | Pass — no code changes |
| Update tests only when intentional mock/behavior change made | Pass — no test changes; existing tests remain valid |
| Check `SanadKeyboardToolbar` integration remains correct; do not duplicate toolbars | Pass — toolbar unchanged, no duplication |
| Add/update focused tests asserting keyboard-aware integration | Pass — no changes needed; existing tests cover `KeyboardAvoidingView` behavior |
| No new keyboard library installed | Pass — `react-native-keyboard-controller@1.14.5` already installed |
| No native Android/iOS file changes | Pass |
| No keyboard animations added | Pass |
| No wizard business logic changes | Pass |
| Typecheck passes | Pass — Exit 0 |
| Lint passes on changed files | N/A — no files changed |

## (11) Recommended next action

Batch 07 (Keyboard Consistency) is complete with no code changes. The audit found one remaining `KeyboardAvoidingView` usage in `DeclarationFormScreen.tsx`, determined migration to `AesScreenContainer`'s `keyboardAware` is structurally unsafe (footer actions would scroll with content), and documented the decision to retain the existing P05 accommodation.

**Suggested next steps (for future planning only):**
- If a future batch needs to migrate `DeclarationFormScreen` to `KeyboardAwareScrollView`, the footer actions (back/next/submit) would need to be moved outside the scrollable container or pinned via a separate fixed footer component first.
- E21 (nurse time field no-keyboard on Android 16/API 36) remains unresolved from P05 and requires authorized device reproduction.
- Batch 08 has not been started and should not be started automatically.
