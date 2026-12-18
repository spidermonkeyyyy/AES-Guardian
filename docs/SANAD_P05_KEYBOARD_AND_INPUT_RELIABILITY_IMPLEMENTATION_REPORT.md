# SANAD Implementation Batch 1 — P05 Keyboard and Input Reliability

**Date:** 2026-12-06  
**Disposition:** Source-level corrections implemented and automated checks pass. **P05 is not fully accepted:** Android keyboard/date-time behavior remains unverified, and the historical E21 no-keyboard observation is unresolved.

## Executive summary

P05 preserved the separate declaration and nurse incident workflows, their fields and persistence semantics. Two source-traced input/layout gaps were corrected:

- The declaration wizard's `KeyboardAvoidingView` had no Android behavior, leaving Android keyboard accommodation to `adjustResize` alone. Android 16 evidence from the nurse workflow had already shown an edge-to-edge window where `adjustResize` did not shorten the React Native viewport. The declaration now uses the existing React Native `height` behavior on Android and keeps its iOS `padding` behavior.
- Opening the calendar from the manually editable date field did not dismiss that field's keyboard. The shared `AesDatePicker` now dismisses the keyboard before showing the calendar. Manual text and calendar selection semantics are unchanged.

The nurse capture's measured keyboard-overlap correction was already present in the live worktree and has regression coverage; it was reviewed, not rewritten. No current device was attached. In particular, P05 does **not** claim to fix E21's one-time report that tapping the nurse time field showed no keyboard.

## 1. Research and implementation evidence consulted

The consulted research records were:

- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`

The Wave 4 master consultation record was checked for the broader Programme II batches 1-5, Programme III batches 1-6, relevant Academy A1-A40/P1/W2 materials, and the requirements/evidence/clinical registers. Programme I remains absent; it was not reconstructed.

Prior implementation and acceptance evidence reviewed:

- Wave 1 toast, alert-dialog and progress-component reports under `docs/SANAD_WAVE_1_*`.
- `docs/SANAD_ACADEMY_WAVE_2_FINAL_HANDOFF.md`
- `docs/SANAD_WAVE_3_FINAL_HANDOFF.md`
- `docs/SANAD_W3_E_SHARED_UX_AND_LOCALIZATION_AUDIT.md`
- `docs/SANAD_WAVE_4_MASTER_REPORT.md`
- `docs/SANAD_W4_E_FORM_UX_AND_INTERACTION_AUDIT.md`
- `docs/SANAD_W4_G_REGRESSION_AND_BASELINE_FAILURES.md`
- `docs/SANAD_W4_I_DEVICE_ACCEPTANCE_READINESS.md`
- `docs/SANAD_VISUAL_INTERACTION_BATCH_E10_KEYBOARD_AND_CARE_NAVIGATION.md`
- `docs/SANAD_VISUAL_INTERACTION_BATCH_E12_KEYBOARD_GEOMETRY_AND_NAVIGATION.md`
- `docs/workflow screenshots and testing/SANAD_END_TO_END_WORKFLOW_TEST_REPORT.md` (E21 evidence and its unexecuted Wave 4 addendum)

Relevant direction: `REQ-P1-07` still awaits owner approval. P05 must not relax exact-time/circumstance validation or unify date/time semantics across forms. Programme III Batch 3 is needs evidence, not implementation authorization. Wave 4's source-backed architecture distinction remains intact.

## 2. Live repository preflight and files inspected

| Item | Starting value |
|---|---|
| Branch | `migration/aes-guardian` |
| HEAD | `6613859de9978f0de6ad048cfd758fcd26a70a35` |
| Worktree | 298 status entries: 69 modified tracked, 229 untracked; 0 staged, 0 deleted |
| Generated Android changes | Seven pre-existing modified paths under `android/.gradle/` |

The live repository, not the historical Wave 4 snapshot, was used. The four P05 surfaces inspected in detail were:

- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`
- `src/components/saved/AesDatePicker.tsx`
- `src/components/saved/AesFormControl.tsx`
- `src/components/AppTextInput.tsx`
- `src/components/saved/AesCalendar.tsx`
- `src/features/aes-guardian/components/AesScreenContainer.tsx`
- `android/app/src/main/AndroidManifest.xml`
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
- `src/components/__tests__/aes-date-picker.test.tsx`

The relevant Android activity still declares `windowSoftInputMode="adjustResize"`. The nurse screen already contains the Wave E12 measured `UIManager.measureInWindow` overlap calculation, temporary bottom scroll padding, focus gating for circumstances, and keyboard-hide/blur reset. Its existing test verifies the 312-DIP overlap calculation and reset, but does not simulate Android IME geometry.

## 3. Findings: reproduced or traced problems

| Finding | Evidence and cause | Disposition |
|---|---|---|
| Nurse circumstances obscured by IME | E11 on Android 16/API 36 measured a 312-DIP overlap between the nurse capture ScrollView bottom and IME. `adjustResize` did not shorten that edge-to-edge viewport; `scrollToEnd` alone could not expose the focused field. E12 added dynamic measured padding. Current source and regression test contain that correction. | Existing correction retained. No device reacceptance in P05. |
| Declaration Android keyboard accommodation | Live form set `KeyboardAvoidingView.behavior` to `padding` only on iOS and `undefined` on Android. Its footer sits outside the ScrollView, so Android relied entirely on resize behavior despite the app's documented edge-to-edge resize limitation. | Set Android behavior to `height`; preserve iOS behavior and existing layout. Automated prop test added; runtime geometry still needs device verification. |
| Calendar opened while manual date keyboard may remain | `AesDatePicker.openPicker` opened the modal without dismissing the editable date field's keyboard. That interaction can leave the keyboard overlapping the calendar/dialog. | Call `Keyboard.dismiss()` before opening the modal. Preserve current value until manual edit or explicit calendar confirmation; cancel still discards the calendar draft. Regression test added. |
| E21 nurse time field did not show a keyboard | E21 recorded one focus/tap with no visible keyboard on an isolated Android 16/API 36 emulator. That run used the already-verified E20 APK, did not enter a time, and did not establish repeatability. Current source uses a controlled `TextInput`, `keyboardType="numbers-and-punctuation"`, and does not disable soft-input-on-focus. No device was available to reproduce or trace the native IME cause. | Unresolved; no speculative keyboard-type/native change. No claim of fix or confirmed regression. |
| Date/time value retention | Date-picker tests already established that a calendar choice is committed only on explicit Confirm, Cancel preserves the original, invalid existing values are not normalized, and date boundaries/leap days work. Nurse draft tests cover entered date/time persistence and restore. | Existing semantics retained; P05 adds no schema, validation or date/time interpretation changes. |

## 4. Exact implementation changes

1. `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
   - Android `KeyboardAvoidingView` now uses `behavior="height"`; iOS remains `padding`.
   - The existing form `ScrollView` now has `keyboardDismissMode="on-drag"` and explicitly calls `Keyboard.dismiss()` when a drag begins, matching the established nurse-capture interaction.
   - Existing draft save, autosave, save-before-navigation, and submit guards are unchanged.
2. `src/components/saved/AesDatePicker.tsx`
   - Dismisses the soft keyboard before opening its calendar modal. It does not change `value` until manual edits are made or a valid calendar selection is confirmed.
3. `src/components/__tests__/aes-date-picker.test.tsx`
   - Adds coverage that opening the calendar after date-field focus dismisses the keyboard and leaves the date unchanged through cancellation.
4. `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
   - Adds coverage for platform-specific keyboard-avoidance configuration, persistent handled taps, and drag-to-dismiss.

The nurse capture component was inspected but not changed in P05. Its current date-only/date-time distinctions, ownership, required fields, draft queue, autosave, save failure behavior and care navigation remain unchanged. No clinical content, route, lifecycle, database schema, migration, native configuration, dependency or design system was changed.

## 5. Tests and validation

### Baseline before P05 edits

- `npm test -- --runInBand --silent src/components/__tests__/aes-date-picker.test.tsx src/features/aes-guardian/__tests__/declaration-workflow.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx` — **3 suites, 80 tests passed**.
- `npm test -- --runInBand --silent` — **89 suites, 1,737 tests passed**.

### After P05 edits

- Same focused command — **3 suites, 82 tests passed** (2 new tests).
- `npm test -- --runInBand --silent` — **89 suites, 1,739 tests passed**.
- `npm run typecheck` — **passed** (`tsc --noEmit`).
- `npm run lint` — **exit 0; 0 errors, 377 warnings**.
- `npx eslint src\components\saved\AesDatePicker.tsx src\components\__tests__\aes-date-picker.test.tsx src\features\aes-guardian\screens\DeclarationFormScreen.tsx src\features\aes-guardian\__tests__\declaration-workflow.test.tsx` — **0 errors**. Existing warnings in the two declaration files remain; the two date-picker files report no lint warnings.
- `git diff --check` — **passed**. Git emitted a line-ending notice for the separate, pre-existing `prevention-overview-ui.test.tsx`.
- `adb devices -l` — **no devices attached**.

### Failure classification

Baseline and final full Jest runs both pass all suites; P05 introduced no test failures. The full lint command exits successfully but retains 377 warnings; their baseline status was not separately measured. Focused declaration-file lint warnings are existing unused bindings/`any` findings in dirty files, not errors introduced by the P05 changes.

## 6. Locale, workflow and persistence checks

- FR/EN/AR date-picker labels and Arabic calendar direction remain covered by the existing component suite.
- Existing nurse capture tests cover all three locale choice labels and Arabic time-field LTR direction. No language or RTL behavior was changed.
- Declaration validation, date field errors, draft save failures, dirty-exit protection and submit guards remain covered by the declaration suite.
- Nurse validation, entered date/time persistence, draft restore, save failure, incident ownership and care-transition behavior remain covered by `nurse-phase2.test.tsx`.
- Automated React Native tests verify props, handlers and persistence logic; they do not prove keyboard visibility, caret position, IME overlap, actual scrolling geometry, or button reachability on Android.

## 7. Device status and unresolved issues

No Android device or emulator was available (`adb devices -l` returned no devices). No APK was built, installed, uninstalled, or launched. No screenshots were captured.

Required device checks remain:

- Repeat the E21 nurse time-field focus on an authorized Android 16 device/emulator, confirm whether the soft keyboard appears, then type, blur, reopen and verify retention. E21 is one historical observation on an E20 build, not a confirmed current regression.
- With the current installed app build, exercise declaration text fields and nurse time/circumstances fields while the keyboard is open; verify focused-field/caret visibility and access to save/submit/care actions.
- Open the calendar after manual date entry with the keyboard visible; verify the keyboard dismisses, the modal actions are reachable on short screens, Confirm updates once, and Cancel preserves the value.
- Repeat in FR, EN and Arabic RTL, including scroll dismissal and validation-error visibility.
- Verify actual Android geometry for declaration `KeyboardAvoidingView` `height` and the existing nurse measured-inset behavior.

These are acceptance checks, not authorization to build or install an APK. E21's missing time keyboard remains the smallest unresolved defect requiring device reproduction. If it reproduces on the current build, inspect Android input-method/device settings and a focused trace before changing the time input type or native behavior.

## 8. Files and repository preservation

P05 implementation/test changes:

- `src/components/saved/AesDatePicker.tsx`
- `src/components/__tests__/aes-date-picker.test.tsx`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`

This consolidated report is the only new report file for P05:

- `docs/SANAD_P05_KEYBOARD_AND_INPUT_RELIABILITY_IMPLEMENTATION_REPORT.md`

`DeclarationFormScreen.tsx` and its test were already dirty from earlier work; P05 made only the keyboard-related additions described above and preserved the existing changes. All unrelated modified, untracked and generated paths were preserved. In particular, the seven pre-existing `android/.gradle/` modifications remain untouched. No staging, commit, push, fetch, pull, reset, clean, stash, checkout, branch switch, file deletion, APK operation, or database operation occurred.

Final repository state after adding this report: branch and HEAD unchanged; 301 entries, 71 modified tracked and 230 untracked, with no staged or deleted paths.

## 9. Handoff

P05's safe, source-traced corrections and automated regression coverage are implemented. The changes preserve both workflows and their save/validation behavior. **Do not mark P05 fully complete yet:** device acceptance is unavailable, and the E21 time-keyboard observation remains unresolved. The next step is a focused authorized device reproduction and visual acceptance of the date picker, declaration footer, and nurse time/circumstances fields. Do not begin another feature batch until that evidence is recorded.
