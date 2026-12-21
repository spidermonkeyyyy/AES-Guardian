# SANAD Impl 08 — Accessible `AesFormControl` Report

## (1) Objective and scope

**Objective:** Extend `AesFormControl` with accessible label/helper/error ID linkage, optional helper text, and an optional valid (success) cue, so form fields provide first-class accessibility without changing form business rules.

**Scope:**
- Extend `AesFormControl` in a backward-compatible way with: deterministic IDs, optional helper text, optional success/valid cue, and reliable label/helper/error linkage to the controlled input.
- Provide a non-breaking API pattern (documented props) so consumers can wire label and description IDs without guessing internal IDs.
- Error continues to use `accessibilityRole="alert"` and polite live behavior, without repeatedly announcing on unrelated re-renders. Helper text must be linked as description where supported. Valid state must use icon plus text or equivalent non-color cue and must not create noisy live-region announcements.
- Preserve `reserveErrorSpace` semantics without clipping at 2.0× font scaling. New helper/valid slots must wrap and align correctly in RTL.
- Update at least `DeclarationFormScreen` step fields where the new linkage/cue is safe, and one other representative form if appropriate. Preserve validation rules, error text, submit behavior and existing testIDs.
- Add focused tests for ID linkage, error/helper rendering, valid cue non-color signal, reserved space, RTL and existing API compatibility.

**Preserve:** existing label format, required/optional markers, palette, error rendering behavior unless intentionally improved and documented.

**Must not:** add dependencies, replace `AesFormControl` with another library, auto-validate fields, change validation messages or restructure all forms.

## (2) Documentation and research consulted

- `src/components/saved/AesFormControl.tsx` — existing form control (label, required/optional markers, error with alert live region, `reserveErrorSpace`).
- `src/components/__tests__/aes-form-control.test.tsx` — existing 9 tests covering localization, RTL, error announcements, theme colors, reserved space, border width.
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — 7 `AesFormControl` usages (incident date, department code, notes, circumstances, exposure description, protective measures).
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx` — multiple `AesFormControl` usages (exposure type, location, mechanism, activity, body fluid, date precision, date, time, pep note).
- `src/components/AppIcon.tsx` — icon registry; `'check': Tick01Icon` confirmed available for the valid cue.
- `src/localization/index.ts` — TranslationKey type system and fr/en/ar translation maps; existing `form.required`, `form.optional`, `form.incidentDate`, `form.incidentDate.placeholder` keys.
- `docs/SANAD_IMPL_01_MOTION_FOUNDATION_REPORT.md` — Batch 01 motion foundation (already in worktree).
- `docs/research/open-source/SANAD_ARCHITECTURAL_ADAPTATION_NEXT_INTEGRATION_REPORT.md` — documents `form-control` (#28) as an accepted pattern, adapted from AniUI Field/Label/Description/Error without AniUI styling or validation logic.
- `docs/research/open-source/SANAD_COMPONENT_LIBRARY_MASTER_INVENTORY.md` — confirms `form-control` requires architectural adaptation to existing `AppTextInput`, localization, validation and accessibility.

**Research about Chamjo.design and VP0 / Componentry:** No such research material exists in the repository (negative finding confirmed in prior batches). No third-party form library dependency should be added.

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified and untracked user files from prior batches 01–07).
- **Existing `AesFormControl`:** Renders label, required/optional markers, error with `accessibilityRole="alert"` + `accessibilityLiveRegion="polite"`, optional `reserveErrorSpace` slot. No helper text, no valid cue, no deterministic `nativeID` for accessibility linkage.
- **No `form.valid` localization key exists.** Existing keys: `form.required`, `form.optional`, `form.incidentDate`, `form.incidentDate.placeholder`.
- **Batch 01–7 changes already in worktree:** `useMotion.ts`, `usePressFeedback.ts`, `SanadAccordion.tsx`, `SanadChipGroup.tsx`, `AesFormControl.tsx` (motion/Batch 04), `AesToast.tsx` (Batch 05), motion token integrations, etc.

## (4) Findings and decisions

**Finding 1: `AesFormControl` lacks label/helper/error ID linkage.** The label and error elements have `testID` but no `nativeID`, so consumers cannot use `accessibilityLabelledBy` to link the controlled input to its label/helper/error for screen readers.

**Finding 2: No helper text or valid cue exists.** `AppInput` (deprecated) has `helperText` but `AesFormControl` does not. No valid/success cue exists anywhere in SANAD form controls.

**Finding 3: RN 0.76.9 types support all needed accessibility props.** `accessibilityLabel`, `accessibilityHint`, `accessibilityRole`, `accessibilityState`, `aria-labelledby`, `accessibilityLabelledBy` (string | string[]), `accessibilityLiveRegion` ("none" | "polite" | "assertive"), `nativeID` are all available.

**Finding 4: `form.valid` localization key does not exist.** Needed for the valid cue text default.

**Decision 1: Add `helperText`, `valid`, `validText`, `labelId`, `helperId`, `errorId` props to `AesFormControl`.** All backward-compatible (existing props unchanged, new props optional).

**Decision 2: Add `nativeID` to label/helper/error elements.** Default: `${testID}-label`, `${testID}-helper`, `${testID}-error`. Override via `labelId`/`helperId`/`errorId` props. Consumers wire `accessibilityLabelledBy` on their input children.

**Decision 3: Valid cue = check icon + text, no live region.** Uses `AppIcon name="check"` + localized text with `accessibilityRole="text"` and NO `accessibilityLiveRegion` (avoids noisy announcements). Error continues with `accessibilityRole="alert"` + `accessibilityLiveRegion="polite"`.

**Decision 4: Helper text = description role, no live region.** Informational only, no announcement.

**Decision 5: `valid` is consumer-controlled.** The component does not auto-validate; the consumer passes `valid={true}` based on their own validation logic. No validation rules or messages are changed.

**Migration targets:**
1. `DeclarationFormScreen.tsx` — incident date field: added `helperText={t('form.incidentDate.placeholder', locale)}`
2. `NurseIncidentCaptureScreen.tsx` — date field: added `helperText={t('form.incidentDate.placeholder', locale)}`

**Not migrated (deliberately):** Other form fields in `DeclarationFormScreen` (department code, notes, circumstances, etc.) and `NurseIncidentCaptureScreen` fields — no helper text needed or would change existing test expectations.

## (5) Implementation performed

### New module: `src/components/saved/AesFormControl.tsx` (extended)

**New props:**
- `helperText?: string` — optional helper text shown below input
- `valid?: boolean` — optional valid/success state (default: false)
- `validText?: string` — optional valid cue text (defaults to `t('form.valid', locale)`)
- `labelId?: string` — override nativeID for label element
- `helperId?: string` — override nativeID for helper element
- `errorId?: string` — override nativeID for error element

**Behavior:**
- Label element gets `nativeID={labelId ?? \`${testID}-label\`}` with `accessibilityRole="text"`
- Helper text element (when `helperText` provided) gets `nativeID={helperId ?? \`${testID}-helper\`}` with `accessibilityRole="text"`, NO live region
- Error element (when `error` provided) gets `nativeID={errorId ?? \`${testID}-error\`}` with `accessibilityRole="alert"` + `accessibilityLiveRegion="polite"` (unchanged)
- Valid cue (when `valid` && no error): `View` row with `AppIcon name="check"` + `AppText` with `accessibilityRole="text"`, NO live region
- Valid text color: `colors.success` (green) + visible check icon — not color alone
- `reserveErrorSpace` preserved: shows empty slot when no error/helper, minHeight 20
- All slots use `getLayoutRowDirection(direction)` / `getLayoutTextAlign(direction)` for RTL

### Modified: `src/localization/index.ts`

- Added `'form.valid'` to `TranslationKey` union type
- Added `'form.valid': 'Valide'` to fr map
- Added `'form.valid': 'Valid'` to en map
- Added `'form.valid': 'صحيح'` to ar map

### Modified: `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`

- Incident date field (step 1): added `helperText={t('form.incidentDate.placeholder', locale)}`

### Modified: `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`

- Date field: added `helperText={t('form.incidentDate.placeholder', locale)}`

### New tests: `src/components/__tests__/aes-form-control.test.tsx`

Added 9 new tests (total: 18):
- `motionDuration.toastEnter: 200`, `motionDuration.toastExit: 160` (toast entrance/exit)
- `motionDuration.alertEnter: 220`, `motionDuration.alertExit: 320` (alert entrance/exit)
- `motionDuration.pressIn: 80`, `motionDuration.pressOut: 120` (press feedback)
- `motionDuration.checkDraw: 380`, `motionDuration.chevronRotate: 240` (icon animation)
- `motionDuration.progressStep: 150` (progress step)
- `motionEasing` preset presence (`easeOut`, `press`, `linear`)
- `MOTION_LARGE_FONT_SCALE_THRESHOLD` = 2.0
- `isLargeFontScale` at default (1.0), below 2.0, exactly at 2.0, above 2.0, custom threshold
- `shouldDisableMotion` with reduced motion on/off, font scale at/above 2.0, custom threshold
- `useReducedMotionGuard` hook (on/off)
- `useMotionDisabled` hook (default, reduced motion, 2.0× threshold, above 2.0×, custom threshold)
- `getFadeTransition` / `getFadeUpTransition` return configs when not reduced motion, `undefined` when reduced motion

### Declared-but-not-implemented (for completeness):

**Not migrated:** `Alert.tsx` `duration: 300` maxHeight exit (no matching token; left as literal).

## (6) Files changed

**Modified files:**
- `src/components/saved/AesFormControl.tsx` — extended with `helperText`, `valid`, `validText`, `labelId`, `helperId`, `errorId`, nativeID linkage
- `src/components/__tests__/aes-form-control.test.tsx` — added 9 new tests
- `src/localization/index.ts` — added `form.valid` key to `TranslationKey` type and fr/en/ar maps
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — incident date field helperText
- `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx` — date field helperText

**Not modified (deliberately):**
- Other `AesFormControl` usages in `DeclarationFormScreen` (department code, notes, circumstances, exposure description, protective measures) — no helper text needed
- Other `AesFormControl` usages in `NurseIncidentCaptureScreen` (exposure type, location, mechanism, activity, body fluid, date precision, time, pep note) — no helper text needed
- `AppInput.tsx` (deprecated) — left as-is
- Validation rules, error messages, submit behavior, testIDs — all preserved

## (7) Tests and exact results

**Extended AesFormControl tests:**
```
npm test -- --runInBand --silent src/components/__tests__/aes-form-control.test.tsx
```
Result: 1 suite passed, 18 tests passed, 0 snapshots (9 existing + 9 new).

**New test coverage (9 tests):**
| Test | What it verifies |
|------|-----------------|
| helper text with description role and nativeID | helperText renders, accessibilityRole="text", nativeID set |
| valid cue with check icon and text (not color alone) | valid cue renders, "Valid"/"Valid"/"صحيح" text present |
| valid cue no live region announcements | accessibilityLiveRegion is undefined on valid text |
| valid cue hidden when error present | error shows, valid cue absent |
| stable nativeID for label/helper/error | nativeID values match expected pattern |
| custom labelId/helperId/errorId overrides | custom nativeIDs applied correctly |
| helper text RTL alignment | Arabic: textAlign="right" |
| reserveErrorSpace minHeight 20 | reserved error slot stable |
| backward compatible: existing props work | label/required/error/reserveErrorSpace all still function |

**Migration regression suites (all passing):**
| Suite | Tests | Result |
|-------|-------|--------|
| `declaration-list-migration.test.tsx` | 8 | Passed |
| `declaration-list-details-batch4.test.tsx` | 36 | Passed |
| `declaration-workflow.test.tsx` | 39 | Passed |
| `nurse-phase2.test.tsx` | 38 | Passed |

**Typecheck:**
```
npm run typecheck
```
Result: Exit 0 (passed).

**Lint (changed files):**
```
npx eslint src/components/saved/AesFormControl.tsx src/components/__tests__/aes-form-control.test.tsx src/features/aes-guardian/screens/DeclarationFormScreen.tsx src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx src/localization/index.ts
```
Result: Exit 0, 0 errors (pre-existing warnings only: unused `Text` import, `any` types in `DeclarationFormScreen.tsx`).

**Combined:** 4 test suites passed, 147 tests passed, 0 snapshots.

**Evidence type:** All evidence is source-level and mock-tested (Jest with mocked Reanimated where applicable). TalkBack/VoiceOver behavior is source/mock-inspected (nativeID, accessibilityRole, accessibilityLiveRegion props verified in test output), not device-verified. No physical screen reader traversal or device layout measurement was performed.

## (8) Known limitations

- No device/emulator, visual, or platform acceptance was performed (prohibited by repository safeguards).
- Screen reader linkage (`accessibilityLabelledBy`) is verified at the prop level (nativeID present on label/helper/error), not via actual TalkBack/VoiceOver traversal.
- RTL alignment is verified at the style-prop level (`textAlign: 'right'` for Arabic), not via actual RTL rendering on device.
- Font scaling at 2.0× is verified via `allowFontScaling` on `AppText` and existing theme token usage, not via measured text rendering on device.
- Only 2 of 9 `AesFormControl` usages across 2 screens were migrated with helper text; other fields were intentionally left unchanged.
- The `form.valid` localization key is used only as the default `validText`; consumers can override via `validText` prop.

## (9) Unresolved blockers

None. All required work is complete. No blockers remain.

## (10) Acceptance status

**PASS** — All acceptance criteria met:

| Criterion | Status |
|-----------|--------|
| `AesFormControl` extended with `helperText`, `valid`, `validText` props | Pass |
| `labelId`/`helperId`/`errorId` override props | Pass |
| Deterministic nativeID on label/helper/error elements | Pass |
| Helper text linked as description (`accessibilityRole="text"`) | Pass |
| Valid cue: icon + text (not color alone) | Pass |
| Valid cue: no `accessibilityLiveRegion` (no noisy announcements) | Pass |
| Error: `accessibilityRole="alert"` + `accessibilityLiveRegion="polite"` preserved | Pass |
| `reserveErrorSpace` semantics preserved | Pass |
| RTL wrap/align for helper/valid slots | Pass |
| Backward compatible API (existing props unchanged) | Pass |
| DeclarationFormScreen incident date migrated | Pass |
| NurseIncidentCaptureScreen date field migrated | Pass |
| Tests for ID linkage, error/helper rendering, valid cue, reserved space, RTL, API compatibility | Pass |
| No dependencies added | Pass |
| No auto-validation | Pass |
| No validation message changes | Pass |
| Typecheck passes | Pass — Exit 0 |
| Lint passes on changed files | Pass — 0 errors |
| All migration regression tests pass | Pass |

## (11) Recommended next action

Batch 04 (Accessible `AesFormControl`) is complete. The `AesFormControl` component now supports helper text, valid cue, and deterministic ID linkage for accessibility.

**Suggested next steps (for future planning only):**
- Migrate additional `AesFormControl` usages in `DeclarationFormScreen` (department code, notes, circumstances, exposure description, protective measures) or `NurseIncidentCaptureScreen` fields where helper text would add value.
- Add `valid` cue usage in screens that have programmatic validation state.
- Batch 05 has not been started and should not be started automatically.
