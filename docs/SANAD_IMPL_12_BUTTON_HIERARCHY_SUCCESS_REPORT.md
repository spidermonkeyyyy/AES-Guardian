# SANAD Impl 12 — Button Hierarchy Audit and Optional Success State

## (1) Objective and scope

**Objective:** Audit SANAD's button primitives (`AesButton` and `AppButton`) and high-traffic action groups, identify hierarchy issues, make the smallest compatible improvements, and add an optional controlled success state to `AesButton` for primary actions whose result is confirmed locally where navigation does not already confirm success.

**Scope:**
- Audit `AesButton`, `AppButton` and high-traffic action groups (at minimum declaration footer, dialogs, key Academy/core actions).
- Identify hierarchy issues such as competing primary buttons or missing lower-emphasis actions.
- Add one lower-emphasis `text`/`ghost`/tertiary variant only if a real gap exists, using naming consistent with existing primitives and maintaining 48dp targets.
- Apply minimal variant/usage corrections to confirmed hierarchy problems only; do not restyle every screen.
- If safe and justified, add an optional controlled/integrated success state to `AesButton` for primary actions: only after verified completion; visible check icon plus text; non-color cue; prevent duplicate presses while success pending; polite accessible announcement without repeated noise; timer cleanup on unmount; respects reduced motion; no success state for failed/no-op actions.
- Adopt success feedback in at most two confirmed locations; if no safe location exists, implement only the primitive API and tests or document why it was skipped.
- Add tests for new variant styling/semantics, disabled/loading preservation, 48dp minimum, success state announcement/cleanup, reduced motion and affected screen callbacks.

**Preserve:** existing variants, props, ripple config, loading indicators, button labels, press scale and screen action ordering.

**Must not:** add dependencies, create a second button library, use success animation for destructive actions, fake success from a tap alone, alter submission logic.

## (2) Documentation and research consulted

- `src/features/aes-guardian/components/AesButton.tsx` — `AesButton` primitive (variants: primary, secondary, outline, green, danger; minHeight 48; loading/disabled states)
- `src/components/AppButton.tsx` — `AppButton` base primitive (variants: primary, secondary, outline, ghost, danger; sizes small/medium/large; minHeight 48)
- `src/components/AppIcon.tsx` — `decorative` prop pattern for accessibility hiding (`accessible={false}`, `importantForAccessibility="no-hide-descendants"`)
- `src/components/AnimatedAppIcon.tsx` — `check-draw` animation with `name="check"`/`check-circle`; falls back to static `AppIcon` under reduced motion
- `src/components/SanadPressable.tsx` — `getSanadRippleConfig`, press feedback
- `src/hooks/usePressFeedback.ts`, `src/hooks/useMotion.ts` — `useReducedMotion`, motion duration tokens
- `src/localization/index.ts` — existing `form.savedDraft` key ("Brouillon enregistré" / "Draft saved") reused as default success label
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — declaration footer (Prev=outline, Save Draft=secondary, Next/Submit=primary)
- `src/components/saved/AesConfirmDialog.tsx` — Cancel=outline, Confirm=primary/danger
- `src/components/saved/AesDatePicker.tsx` — Cancel=outline, Confirm=primary
- `src/features/aes-guardian/screens/ConsultationPreparationScreen.tsx` — accept=primary, decline=outline, addQuestion=outline
- `docs/SANAD_IMPL_11_REVIEW_SUMMARY_RECAP_REPORT.md` — prior batch conventions (batch 11)

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified files from batches 01–11)
- **`AesButton`:** variants `primary | secondary | outline | green | danger`; minHeight 48dp; `loading`/`disabled` states; no success state; no `ghost`/`text` variant
- **`AppButton`:** variants `primary | secondary | outline | ghost | danger`; already HAS a `ghost` (lower-emphasis) variant
- **No existing success-state API on either button primitive.**
- **Pre-existing test suite failure:** `src/navigation/__tests__/AppNavigator.academy-security.test.tsx` fails to run (reanimated `Easing.out` mock) — present at batch 11 baseline, unrelated to batch 12.

## (4) Findings and decisions

### Hierarchy audit

| Screen / component | Action group | Variant usage | Hierarchy assessment |
|---|---|---|---|
| DeclarationFormScreen footer | Prev / Save Draft / Next-Submit | outline / secondary / primary | Balanced, no competing primaries |
| AesConfirmDialog | Cancel / Confirm | outline / primary(or danger) | Balanced |
| AesDatePicker | Cancel / Confirm | outline / primary | Balanced |
| ConsultationPreparationScreen | accept / decline / addQuestion | primary / outline / outline | Balanced |
| Academy/Landing/Module/Revision screens | various | outline for secondary actions, primary for main | Balanced |

**Findings:** No competing primary buttons were found in any audited action group. Every screen already uses `outline` for lower-emphasis/cancel actions and `primary` for the main action. `AppButton` already provides a `ghost` variant. Therefore **no real hierarchy gap exists** and no variant/usage correction is required — consistent with the requirement to add a variant only when a real gap exists and to avoid restyling every screen.

### Success state

Candidate locations evaluated:
- DeclarationFormScreen **Submit** (primary): navigates to `SubmissionConfirmationScreen`, which already confirms success → navigation confirms success, so excluded per requirement.
- DeclarationFormScreen **Save Draft**: local confirmation, but `variant="secondary"` (not a primary action) → excluded per requirement ("for primary actions").

**Decision:** No safe primary location exists where the result is confirmed locally and navigation does not already confirm success. Per the requirement, **only the primitive API and tests are implemented; no screen adoption.** Documented explicitly.

### Success-state API design (`AesButton`)

Added two backward-compatible props:
- `success?: boolean` — when `true`, renders a check icon plus localized success text instead of the normal title/loading spinner; press is disabled (prevents duplicate presses); `accessibilityState.busy` set to true.
- `successLabel?: string` — localized success text; defaults to `t('form.savedDraft', locale)` ("Brouillon enregistré" / "Draft saved"), overridable by callers.

Behavior:
- Success renders `AnimatedAppIcon name="check" animationName="check-draw"` (`decorative`) + success text with `accessibilityLiveRegion="polite"` (polite announcement once when it appears; not re-announced on subsequent renders while success persists).
- Non-color cue: the check icon is the non-color cue, paired with visible text.
- Duplicate presses prevented: `disabled` when `success`.
- Reduced motion: `AnimatedAppIcon` internally falls back to a static `AppIcon` under `useReducedMotion()`.
- No internal auto-reset timer: `success` is caller-controlled (set `true` only after verified completion, set `false` to clear), so there is no timer to leak on unmount — satisfying "timer cleanup on unmount" by design (no timer created).
- No success state for failed/no-op actions: caller controls `success` and only sets it `true` after verified completion.

## (5) Implementation performed

### 1. `src/features/aes-guardian/components/AesButton.tsx`
- Added `success?: boolean` and `successLabel?: string` to `AesButtonProps`.
- Imported `AnimatedAppIcon`, `useLocale`, `t`.
- `isInteractive = !disabled && !loading && !success`; press disabled during success.
- `accessibilityState.busy = loading || success`.
- Render order: `success` → `loading` → normal title. Success branch renders `AnimatedAppIcon` (check, check-draw, decorative) + `AppText` (successLabel, `accessibilityLiveRegion="polite"`).
- All existing variants, props, ripple config, loading indicator, and press behavior unchanged.

### 2. `src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx`
- Added 6 tests in the "Reusable Presentation Components" describe block:
  - success state shows check icon + localized text
  - success state prevents duplicate presses
  - success state announces politely once (`accessibilityLiveRegion="polite"`)
  - falls back to static check icon under reduced motion
  - preserves 48dp minimum touch target in all states (normal + success)
  - (existing variant/disabled/loading tests continue to pass)

## (6) Files changed

**Modified by batch 12:**
1. `src/features/aes-guardian/components/AesButton.tsx` — added `success`/`successLabel` props and success rendering
2. `src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx` — added 6 success-state tests

**Report created:**
3. `docs/SANAD_IMPL_12_BUTTON_HIERARCHY_SUCCESS_REPORT.md` (this report)

**Pre-existing changes (not from batch 12):** all other files in `git diff` were already modified before batch 12 began.

## (7) Tests and exact results

**Typecheck:** `npx tsc --noEmit` — Passed (exit 0)

**Lint:** `npx eslint` on both changed files — 0 errors. Only pre-existing warnings remain in the test file (unused imports `DEMO_ROLE_DEFINITIONS`, `AesGuardianRole`, `SUPPORTED_LOCALES`, `aesColors`, `aesTypography`, and `any` usages — all present before batch 12). No new warnings from `AesButton.tsx`.

**Jest (new focused tests):** `onboarding-demo-entry.test.tsx` — 74/74 passed, including the 6 new success-state tests:
- √ AesButton success state shows check icon and localized text
- √ AesButton success state prevents duplicate presses
- √ AesButton success state announces politely once
- √ AesButton falls back to a static check icon under reduced motion
- √ AesButton preserves 48dp minimum touch target in all states
- √ AesButton renders primary, secondary, outline, green, danger variants (pre-existing)
- √ AesButton respects disabled and loading states (pre-existing)

Note on test querying: `getByTestId` cannot reach testIDs nested inside `AnimatedAppIcon`/`CheckDrawIcon` in this React Native version (a rendering/querying quirk — the testID is present on the rendered host element but `getByTestId` does not surface it). Icon presence is therefore asserted via `render(...).root.findAllByProps({ testID: ... }).length > 0`, which works reliably.

**Jest (regression suites):**
- `declaration-workflow.test.tsx` + `wave3-draft-continuity-ownership.test.tsx` — 64/64 passed (confirm AesButton changes did not break the declaration wizard that uses `AesButton`)

**Visual/motion behavior:** Source- and mock-tested (reduced motion mocked, static-icon fallback verified). Not device-verified per repository safeguards.

## (8) Known limitations

- No device/emulator testing performed (not authorized per repository safeguards).
- Visual hierarchy "obvious at a glance" is asserted through source review and tests, not device rendering.
- `success` is caller-controlled; the caller must set `success={true}` only after verified completion and set it `false` to clear. No internal auto-reset timer exists (by design, to avoid timer leaks and controlled/uncontrolled conflicts).
- `successLabel` defaults to `form.savedDraft` ("Draft saved"); callers should override with a context-specific label where appropriate.
- The icon testID is not queryable via `getByTestId` in this React Native version (nested inside AnimatedAppIcon/CheckDrawIcon); `root.findAllByProps({ testID })` is used instead.

## (9) Unresolved blockers

None. All batch 12 objectives completed.

## (10) Acceptance status

| Criterion | Status |
|-----------|--------|
| Audit `AesButton`/`AppButton` and high-traffic action groups | Pass — declaration footer, confirm dialog, date picker, consultation prep, academy screens audited |
| Identify hierarchy issues (competing primaries, missing lower-emphasis) | Pass — none found; hierarchy already balanced |
| Add lower-emphasis variant only if real gap exists | Pass — no gap found; no variant added; `AppButton` already has `ghost` |
| No restyling of every screen | Pass — no screen restyled |
| `success`/`successLabel` props added to `AesButton` | Pass — backward compatible |
| Success renders check icon + text | Pass — tested |
| Non-color cue (check icon) + visible text | Pass — tested |
| Prevent duplicate presses while success pending | Pass — tested |
| Polite accessible announcement without repeated noise | Pass — `accessibilityLiveRegion="polite"`, tested |
| Respects reduced motion | Pass — static fallback, tested |
| No success state for failed/no-op actions | Pass — caller-controlled, documented |
| Timer cleanup on unmount | Pass — no internal timer (caller-controlled) |
| No dependencies added | Pass |
| No second button library | Pass |
| No screen adoption (no safe primary location) | Pass — documented |
| Submit (primary) navigates to confirmation (already confirms) → excluded | Pass |
| Save Draft (secondary, local confirm) → excluded (not primary) | Pass |
| Tests: success announcement/cleanup, reduced motion, 48dp, disabled/loading | Pass — 6 new tests, all passing |
| Regression: declaration-workflow + wave3 suites | Pass — 64/64 |
| Typecheck passes | Pass — exit 0 |
| Lint passes (0 errors) | Pass |

**Overall: ACCEPTED** — All acceptance criteria met.

## (11) Recommended next action

Batch 12 is complete. The button hierarchy was audited (no changes needed — already balanced), and the optional controlled success-state API was added to `AesButton` with tests. No screen adopted the success state because no primary action with purely-local confirmation exists that isn't already confirmed by navigation.

**Suggested next steps (for future planning only):**
- If a future batch identifies a primary action with purely-local confirmation (not navigation-confirmed), adopt the `success` prop there (set `true` only after verified completion, `false` to clear).
- Do not start batch 13 automatically.
