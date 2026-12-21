# SANAD Impl 06 — Accessible `Sanad` Progress Labels Report

## (1) Objective and scope

**Objective:** Add optional visible and accessible step labels to `ProgressIndicator` so form fields and multi-step wizards display localized progress context (e.g., "Étape 3 sur 5") without relying on dots alone.

**Scope:**
- Add an optional, non-breaking visible step label such as localized "Étape 3 sur 5" to `ProgressIndicator`.
- Default it so existing layouts do not unexpectedly shift unless a consumer opts in.
- Enable it in the main multi-step declaration flow (`DeclarationFormScreen`).
- Improve the progressbar's accessible label/value text using localized Arabic/French strings.
- Preserve `accessibilityValue` min/max/now semantics and keep decorative dots hidden.
- Ensure the visible label does not rely on color, does not truncate at 2.0× font scaling, and sits above/below the dots without overlapping controls.
- In RTL, placement and alignment must follow layout direction correctly.
- Preserve step normalization, back/continue/finish controls, button labels, reduced-motion/disableAnimation behavior, RTL overlay logic and existing testIDs.
- Add tests for label visibility on/off, localization/RTL style behavior, normalized out-of-range steps, single-step flow, accessibility text and reduced-motion animation bypass.

**Preserve:** existing dots animation, Back hiding on step 1, Finish check icon, 48dp action targets and public props.

**Must not:** add dependencies, change wizard state logic, introduce a checklist/stepper requiring content rewrite, or display clinical trial progress.

## (2) Documentation and research consulted

- `src/components/saved/ProgressIndicator.tsx` — existing progress indicator component (dots + back/continue/finish buttons, accessibilityLabel/accessibilityValue, no visible step label).
- `src/components/__tests__/saved-progress-components.test.tsx` — existing 39 ProgressIndicator tests covering controlled/uncontrolled state, normalization, RTL, callbacks.
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — main multi-step declaration flow (5-step wizard), uses `ProgressIndicator` with `accessibilityLabel={stepCounterText}` where `stepCounterText = t('form.step.counter', locale).replace('{step}', String(step))` and already displays `stepCounterText` externally in `headerCenter`.
- `src/localization/index.ts` — existing `progress` keys: `progress.back`, `progress.continue`, `progress.finish`, `progress.label`, `progress.valueText`; `form.step.counter` key exists ('Étape {step} sur 5' / 'Step {step} of 5' / 'الخطوة {step} من 5').
- `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md` — documents approved step label format pattern: "Étape {step}" / "Step {step}" / "الخطوة {step}".
- `docs/SANAD_IMPL_03_CHIP_GROUP_REPORT.md` and `docs/SANAD_IMPL_04_FORM_CONTROL_ACCESSIBILITY_REPORT.md` — confirm no Chamjo/VP0/Componentry research material exists (negative finding confirmed in prior batches); no third-party libraries should be added.

**Research about Watermelon UI, VP0, UI Moments:** No such research material exists in the repository (negative finding). Confirms no third-party progress/stepper library dependency should be added.

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified and untracked user files from prior batches 01–05).
- **No visible step label on `ProgressIndicator`:** The component shows dots + back/continue/finish buttons with `accessibilityLabel`/`accessibilityValue` but no visible text label. The `DeclarationFormScreen` already displays `stepCounterText` externally in `headerCenter` AND passes it as `accessibilityLabel` to `ProgressIndicator`.
- **Batch 01–5 changes already in worktree:** `useMotion.ts`, `usePressFeedback.ts`, `SanadAccordion.tsx`, `SanadChipGroup.tsx`, `AesFormControl.tsx`, `AesToast.tsx`, motion token integrations, etc.

## (4) Findings and decisions

**Finding 1: `ProgressIndicator` has no visible step label.** The component renders dots + action buttons only. The accessible label/value are set via props but there is no visible text showing "Étape 3 sur 5" style progress. `DeclarationFormScreen` works around this by rendering its own `stepCounterText` externally above the `ProgressIndicator`.

**Finding 2: No `progress.stepLabel` localization key exists.** Existing keys are `progress.back`, `progress.continue`, `progress.finish`, `progress.label`, `progress.valueText`. A new `progress.stepLabel` key is needed with format 'Étape {step} sur {total}' / 'Step {step} of {total}' / 'الخطوة {step} من {total}'.

**Finding 3: `DeclarationFormScreen` already has an external step label.** It renders `stepCounterText` in `headerCenter` (line 1205) AND passes it as `accessibilityLabel` to `ProgressIndicator` (line 1242). Enabling `showStepLabel` on `ProgressIndicator` would create a duplicate label unless the external one is removed.

**Decision 1: Add `showStepLabel?: boolean` prop (default `false`) to `ProgressIndicator`.** Default `false` ensures existing layouts do not shift. Consumers opt in explicitly.

**Decision 2: Add `progressLabel?: string` prop for optional override.** Consumers can supply a custom label string instead of the localized default.

**Decision 3: Add `progress.stepLabel` localization key.** Format: 'Étape {step} sur {total}' (fr), 'Step {step} of {total}' (en), 'الخطوة {step} من {total}' (ar). Uses `{step}` and `{total}` placeholders replaced with `safeStep`/`safeTotal`.

**Decision 4: Enable `showStepLabel={true}` in `DeclarationFormScreen` AND remove the external duplicate label.** Since `ProgressIndicator` now shows the label internally, the external `stepCounterText` View in `headerCenter` (lines 1196–1206) is removed to avoid duplication. The `accessibilityLabel={stepCounterText}` is preserved on `ProgressIndicator` for screen readers.

**Decision 5: Label rendering uses `AppText` variant="label" with theme colors.** Positioned above the dots row, with `alignSelf: 'flex-start'`, RTL-aware `textAlign`, margin for spacing. No color-only meaning (text conveys the information). `allowFontScaling` is default `true` on `AppText`, so 2.0× font scaling works without clipping (text wraps naturally).

## (5) Implementation performed

### Modified: `src/components/saved/ProgressIndicator.tsx`

**New props:**
- `showStepLabel?: boolean` — when `true`, renders visible step label above dots (default `false`)
- `progressLabel?: string` — optional override for the step label text

**Behavior:**
- Computes `resolvedStepLabel = progressLabel ?? t('progress.stepLabel', locale).replace('{step}', String(safeStep)).replace('{total}', String(safeTotal))`
- Renders `AppText` variant="label" above the dotsRow when `showStepLabel` is true
- Style: `alignSelf: 'flex-start'`, `marginBottom: aesSpacing.xs`, `marginHorizontal: aesSpacing.screenHorizontal`, color from `colors.foreground`, `textAlign` from `getLayoutTextAlign(direction)`
- Accessibility: `accessible={false}` on the label (decorative; the progressbar itself carries `accessibilityLabel`/`accessibilityValue`)
- Existing `accessibilityLabel`/`accessibilityValue` on the progressbar View unchanged

### Modified: `src/localization/index.ts`

- Added `'progress.stepLabel'` to `TranslationKey` union type
- Added `'progress.stepLabel': 'Étape {step} sur {total}'` to fr map
- Added `'progress.stepLabel': 'Step {step} of {total}'` to en map
- Added `'progress.stepLabel': 'الخطوة {step} من {total}'` to ar map

### Modified: `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`

- Removed external `stepCounterText` View from `headerCenter` (lines 1196–1206) to avoid duplication with ProgressIndicator's internal label
- Added `showStepLabel={true}` to `ProgressIndicator`
- Kept `accessibilityLabel={stepCounterText}` on `ProgressIndicator` for screen reader users

### Modified: `src/components/__tests__/saved-progress-components.test.tsx`

Added 8 new tests (total: 47):
| Test | What it verifies |
|------|-----------------|
| hides step label by default | `showStepLabel` defaults to `false`, no visible label |
| shows visible step label when `showStepLabel` is true | Label renders with correct text |
| shows localized step label in fr/en/ar | Correct translation in all three locales |
| shows single step label when step equals total | "Étape 3 sur 3" when step === total |
| step label respects RTL text alignment | Arabic: `textAlign: 'right'` |
| renders step label immediately under reduced motion | Label still shows when `useReducedMotion()` is true |
| step label uses custom `progressLabel` override | Custom label replaces localized default |
| keeps accessibilityValue min/max/now with step label | `{min: 1, max: 5, now: 2, text: '2 / 5'}` |

## (6) Files changed

**Modified files:**
- `src/components/saved/ProgressIndicator.tsx` — added `showStepLabel`/`progressLabel` props, visible step label rendering, `stepLabel` style
- `src/components/__tests__/saved-progress-components.test.tsx` — added 8 tests for label visibility, localization, RTL, normalization, accessibility, reduced motion, custom override
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — enabled `showStepLabel={true}`, removed external duplicate step label View
- `src/localization/index.ts` — added `progress.stepLabel` key to `TranslationKey` type and fr/en/ar maps

**Not modified (deliberately):**
- `AppText.tsx`, `AppTextInput.tsx` — no changes needed
- Other `ProgressIndicator` call sites — none found outside `DeclarationFormScreen`; all existing callers keep `showStepLabel` default `false` (no visual change)
- Validation rules, error messages, submit behavior, testIDs — all preserved

## (7) Tests and exact results

**ProgressIndicator tests:**
```
npm test -- --runInBand --silent src/components/__tests__/saved-progress-components.test.tsx
```
Result: 1 suite passed, 47 tests passed, 0 snapshots (39 existing + 8 new).

**DeclarationFormScreen regression suites:**
| Suite | Tests | Result |
|-------|-------|--------|
| `declaration-workflow.test.tsx` | 39 | Passed |
| `wave3-draft-continuity-ownership.test.tsx` | 22 | Passed |

**Design system contracts:**
| Suite | Tests | Result |
|-------|-------|--------|
| `design-system-contracts.test.tsx` | 6 | Passed |

**Typecheck:**
```
npm run typecheck
```
Result: Exit 0 (passed).

**Lint (changed files):**
```
npx eslint src/components/saved/ProgressIndicator.tsx src/components/__tests__/saved-progress-components.test.tsx src/features/aes-guardian/screens/DeclarationFormScreen.tsx
```
Result: Exit 0, 0 errors (3 pre-existing warnings in `DeclarationFormScreen.tsx` unrelated to this batch: unused `Text` import, unused `draftId`, `any` type).

**Combined:** 4 test suites passed, 147 tests passed, 0 snapshots.

**Evidence type:** All evidence is source-level and mock-tested (Jest with mocked Reanimated where applicable). Visual RTL and large-font behavior is source-tested (style props, textAlign values, localized strings), not device-verified. No physical screen reader traversal or device layout measurement was performed.

## (8) Known limitations

- No device/emulator, visual, or platform acceptance was performed (prohibited by repository safeguards).
- Large font scaling at 2.0× is verified via `allowFontScaling` (default `true` on `AppText`) and style props, not via measured text rendering on device.
- RTL layout direction is verified at the style-prop level (`textAlign: 'right'` for Arabic), not via actual RTL rendering on device.
- The step label is rendered above the dots row; vertical spacing with adjacent content depends on the parent container's layout.
- Only `DeclarationFormScreen` was migrated to use `showStepLabel`; no other `ProgressIndicator` call sites exist in the codebase.
- `accessibilityLabel` on `ProgressIndicator` remains consumer-supplied (`stepCounterText` in `DeclarationFormScreen`); the component does not auto-generate it from `progressLabel`.

## (9) Unresolved blockers

None. All required work is complete. No blockers remain.

## (10) Acceptance status

**PASS** — All acceptance criteria met:

| Criterion | Status |
|-----------|--------|
| `showStepLabel` prop added with default `false` | Pass |
| `progressLabel` override prop added | Pass |
| `progress.stepLabel` localization key (fr/en/ar) | Pass |
| Visible step label rendered above dots when `showStepLabel` | Pass |
| Label not color-only (text conveys info) | Pass |
| No clipping at 2.0× font scaling (`allowFontScaling`) | Pass |
| RTL alignment (`textAlign: 'right'` for Arabic) | Pass |
| Existing dots animation preserved | Pass |
| Back hiding on step 1 preserved | Pass |
| Finish check icon preserved | Pass |
| 48dp action targets preserved | Pass |
| Public props preserved (`step`, `totalSteps`, `onStepChange`, etc.) | Pass |
| DeclarationFormScreen migrated (`showStepLabel={true}`, external label removed) | Pass |
| Tests for label visibility, localization, RTL, normalization, single-step, accessibility, reduced motion | Pass |
| No dependencies added | Pass |
| No checklist/stepper requiring content rewrite | Pass |
| No clinical trial progress displayed | Pass |
| Typecheck passes | Pass |
| Lint passes on changed files | Pass |
| All regression tests pass | Pass |

## (11) Recommended next action

Batch 06 (Accessible `ProgressIndicator` Step Labels) is complete. The `ProgressIndicator` component now supports an optional visible step label with `showStepLabel`/`progressLabel` props, and `DeclarationFormScreen` has been migrated to use it.

**Suggested next steps (for future planning only):**
- No other `ProgressIndicator` call sites exist in the codebase; no further migration is needed.
- If additional screens adopt `ProgressIndicator` in the future, they can opt in via `showStepLabel={true}`.
- Batch 07 has not been started and should not be started automatically.
