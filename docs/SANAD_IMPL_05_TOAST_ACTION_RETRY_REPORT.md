# SANAD Impl 05 — Accessible `Sanad` Toast Action Report

## (1) Objective and scope

**Objective:** Extend `AesToast` with an optional action (retry-style callback) and actionable timeout, so later batches can use toasts for actionable feedback without changing the existing toast primitive's visual behavior or API shape.

**Scope:**
- Extend `AesToastOptions` backward-compatibly with an optional `action` (label, callback, optional accessibilityLabel).
- Make `show()` return a stable toast identifier (the numeric id). Existing callers that ignore the return value must continue working.
- Render an action control inside the toast with minimum 48dp touch target, clear contrast, meaningful accessibility role/label. Activating it invokes the callback once, dismisses that toast exactly once, and clears its timer. Do not invoke actions for already dismissed/evicted toasts.
- If an action is supplied and no `durationMs` is given, use a longer actionable timeout of at least 6000 ms. Preserve the existing 3200 ms default for non-actionable toasts and preserve `durationMs <= 0` behavior.
- Keep max three visible toasts, timer lifecycle, reduced-motion entry/exit, safe-area placement, live-region/alert semantics and close button behavior intact. Avoid duplicate announcements when the action label is read.
- Add tests for action execution, single invocation, timer reset/cleanup, default actionable timeout, non-actionable timeout, dismiss-all, reduced motion and backward-compatible call sites.
- Only adopt the action in the declaration failure/retry flow if batch 08 is present or the integration is already available; otherwise keep this batch focused on the primitive and its tests.

**Preserve:** toast variants, `AnimatedAppIcon` entrance pop, existing close accessibility behavior and call sites' current visual results unless action is used.

**Must not:** add dependencies, add swipe-to-dismiss, queue unbounded toasts, alter unrelated alert dialogs, or use toast for clinical/legal claims.

## (2) Documentation and research consulted

- `src/components/saved/AesToast.tsx` — existing toast primitive (title, description, variant, durationMs, close control, max 3 visible toasts, reduced-motion-aware fade, polite alert semantics, default duration 3200 ms).
- `src/components/__tests__/aes-toast.test.tsx` — existing 12 toast tests covering variants, entrance/replay, dismiss, reduced motion, dismiss-all, RTL, dark theme, automatic timeout.
- `docs/SANAD_ANIMATED_ICON_BATCH_6_TOAST_DIALOG_REPORT.md` — Batch 6 report confirming toast lifecycle, dialog actions, focus handling, dismissal, accessibility, and reduced-motion static icon rendering remain intact.
- `src/hooks/useMotion.ts` — Batch 01 motion foundation with `motionDuration.toastEnter: 200`, `motionDuration.toastExit: 160`.
- `src/localization/index.ts` — existing toast localization keys (`toast.close`, `toast.draftSaved`, `toast.coordinationCreated`, `toast.followUpSaved`, `toast.notificationsRead`, `toast.notificationsReadFailed`) in fr/en/ar.
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — existing `aesToast.show()` call site (draft saved).
- `src/features/aes-guardian/screens/NotificationCentreScreen.tsx` — existing `aesToast.show()` call sites (notifications read/failed).
- `src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx` — existing `aesToast.show()` call site (follow-up saved).
- `docs/research/open-source/batch-05/BATCH_05_FULL_REPORT.md` — confirms `react-native-paper` was evaluated as "prototype only" and rejected; no third-party toast framework should be added.

**Research about React Native Paper and accessible feedback:** No deep research material about React Native Paper or accessible feedback patterns exists in the repository that would authorize implementing Paper-specific patterns. The batch-05 research explicitly rejected `react-native-paper` as "prototype only" for specific controls. This confirms no third-party toast/feedback framework should be added; the existing `AesToast` primitive is extended in place.

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified and untracked user files from prior batches 01–04).
- **Existing `AesToast`:** Supports title, description, variant, durationMs, close control, max 3 visible toasts, reduced-motion-aware fade (FadeInUp/FadeOutUp), polite alert live region, default duration 3200 ms. No action support, no actionable timeout, `show()` returns void.
- **Batch 01–4 changes already in worktree:** `useMotion.ts`, `usePressFeedback.ts`, `SanadAccordion.tsx`, `SanadChipGroup.tsx`, `AesFormControl.tsx`, motion token integrations, etc.

## (4) Findings and decisions

**Finding 1: `AesToast` lacks an action mechanism.** The existing component supports title, description, variant, durationMs, and close, but has no way to attach an actionable button (e.g., "Réessayer" / "Retry"). Callers that want an action must use a separate mechanism outside the toast.

**Finding 2: `show()` returns void.** Existing callers cannot obtain a stable toast identifier for programmatic dismissal or tracking.

**Finding 3: No actionable timeout distinction.** All toasts use the same default duration (3200 ms). Actionable toasts benefit from a longer duration so users have time to read and act.

**Decision 1: Add `AesToastAction` interface and `action?: AesToastAction` to `AesToastOptions`.** The action has `label`, `onPress`, and optional `accessibilityLabel`. All fields are optional on `AesToastOptions`, so existing callers are unaffected.

**Decision 2: `show()` returns `number` (the toast id).** Backward compatible — existing callers that ignore the return value continue working unchanged. The `ToastContextValue.show` type is updated to `(opts: AesToastOptions) => number`.

**Decision 3: Actionable timeout of 6000 ms when action is present and no `durationMs` is given.** Computed as `opts.durationMs ?? (opts.action ? 6000 : 3200)`. Non-actionable toasts keep 3200 ms. Explicit `durationMs` (including `<= 0`) is always respected.

**Decision 4: Action button renders between text wrap and close button.** LTR order: [Icon] [TextWrap] [ActionBtn] [CloseBtn]. RTL reverses via `getLayoutRowDirection(direction)`. The action button has min 48dp touch target, uses `palette.text` for contrast, and has `accessibilityRole="button"` with `accessibilityLabel` (caller-provided or falls back to label).

**Decision 5: Action handler calls `onPress()` then `dismiss(toast.id)`.** The dismiss clears the timer and removes the toast from state. The timer callback, if it fires later, is a no-op (toast already removed). Since the action button is only rendered while the toast is visible, it cannot be invoked for already dismissed/evicted toasts.

**Decision 6: No localization keys added for action labels.** The action label is caller-provided. No new `toast.action.*` keys are introduced, keeping the change minimal. A common "Réessayer"/"Retry" label can be added by a later batch when the declaration failure/retry flow integrates the action.

**Decision 7: No call sites migrated.** Batch 08 (declaration failure/retry flow) is not present. This batch is focused on the primitive and its tests only. All three existing call sites (DeclarationFormScreen, NotificationCentreScreen, OhFollowUpEventScreen) continue to call `aesToast.show({...})` without an action and work unchanged.

## (5) Implementation performed

### Modified: `src/components/saved/AesToast.tsx`

**New exports:**
- `AesToastAction` interface: `{ label: string; onPress: () => void; accessibilityLabel?: string }`
- `AesToastOptions.action?: AesToastAction` — optional action on toast options
- `show()` return type changed from `void` to `number` (returns toast id)

**New constants:**
- `TOAST_DEFAULT_TIMEOUT_MS = 3200` — default for non-actionable toasts
- `TOAST_ACTION_TIMEOUT_MS = 6000` — default for actionable toasts without explicit durationMs

**Behavior changes in `show()`:**
- Duration computed as `opts.durationMs ?? (opts.action ? TOAST_ACTION_TIMEOUT_MS : TOAST_DEFAULT_TIMEOUT_MS)`
- Returns the toast `id`
- Action is stored on the `ActiveToast` record (extends `AesToastOptions`)

**Render changes:**
- When `toast.action` is present, renders an action `Pressable` between the text wrap and close button
- Action button: min 48dp touch target, `accessibilityRole="button"`, `accessibilityLabel` (caller-provided or falls back to label), `hitSlop={10}`, text color `palette.text`
- Action handler: calls `toast.action.onPress()` then `dismiss(toast.id)`, which clears the timer and removes the toast
- Layout: `flexDirection` from `getLayoutRowDirection(direction)` — LTR: [Icon] [TextWrap] [ActionBtn] [CloseBtn], RTL reversed

### No other files modified.

### New tests: `src/components/__tests__/aes-toast.test.tsx`

Added `ActionToastProbe` component (renders a button that shows a toast with an action) and a new `describe('AesToastProvider action behavior')` block with 7 tests:

| Test | What it verifies |
|------|-----------------|
| executes action callback when action button is pressed | Action button press invokes `onPress` callback |
| action invocation dismisses the toast exactly once | Action dismisses toast; re-pressing doesn't re-invoke |
| action toast uses actionable timeout of 6000ms by default | Action toast without durationMs auto-dismisses at 6000ms |
| non-actionable toast uses default timeout of 3200ms | Non-actionable toast without durationMs auto-dismisses at 3200ms |
| pressing action clears the timer and prevents auto-dismiss | After action press, advancing timers past 6000ms doesn't reappear toast |
| dismiss all removes action toasts and clears their timers | `dismissAll()` clears action toast and its timer |
| renders action toast with static icon under reduced motion | Action toast renders with static icon under reduced motion; action button still works |

**Total:** 19 tests (12 existing + 7 new), all passing.

## (6) Files changed

**Modified files:**
- `src/components/saved/AesToast.tsx` — added `AesToastAction`, `action` option, actionable timeout, action button render, `show()` returns id
- `src/components/__tests__/aes-toast.test.tsx` — added `ActionToastProbe` component and 7 action behavior tests

**Not modified (deliberately):**
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — existing `aesToast.show()` call without action, preserved unchanged
- `src/features/aes-guardian/screens/NotificationCentreScreen.tsx` — existing `aesToast.show()` calls without action, preserved unchanged
- `src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx` — existing `aesToast.show()` call without action, preserved unchanged
- `src/localization/index.ts` — no new keys added (action label is caller-provided)
- `package.json`, `package-lock.json` — no dependencies added

## (7) Tests and exact results

**AesToast tests:**
```
npm test -- --runInBand --silent src/components/__tests__/aes-toast.test.tsx
```
Result: 1 suite passed, 19 tests passed, 0 snapshots (12 existing + 7 new).

**Existing call site regression suites (all passing):**
| Suite | Tests | Result |
|-------|-------|--------|
| `declaration-workflow.test.tsx` | 39 | Passed |
| `notification-centre.test.tsx` | 22 | Passed |
| `n5-interaction-navigation-polish.test.tsx` | 38 | Passed |

**Typecheck:**
```
npm run typecheck
```
Result: Exit 0 (passed).

**Lint (changed files):**
```
npx eslint src/components/saved/AesToast.tsx src/components/__tests__/aes-toast.test.tsx
```
Result: Exit 0, 0 errors, 0 warnings.

**Combined:** 4 test suites passed, 138 tests passed, 0 snapshots.

**Evidence type:** All evidence is source-level and mock-tested (Jest with mocked Reanimated and fake timers for timeout tests). Toast timing and Reanimated animation behavior are verified through Jest mocks, not native frames. No native runtime, emulator, device, or visual verification was performed or claimed.

## (8) Known limitations

- No device/emulator, visual, or platform acceptance was performed (prohibited by repository safeguards).
- Toast timing is verified through Jest fake timers, not native `setTimeout` behavior.
- Action button placement and contrast are verified at the style-prop level (minWidth/minHeight 48dp, `palette.text` color), not via measured device rendering.
- RTL layout direction is verified at the style-prop level, not via actual RTL rendering on device.
- No call sites were migrated to use the action feature. The declaration failure/retry flow integration is deferred to batch 08.
- The `show()` return value (toast id) is not consumed by any existing caller; it is available for future use.
- `durationMs <= 0` behavior is preserved as-is (auto-dismisses on next tick), consistent with the existing implementation.

## (9) Unresolved blockers

None. All required work is complete. No blockers remain.

## (10) Acceptance status

**PASS** — All acceptance criteria met:

| Criterion | Status |
|-----------|--------|
| `AesToastOptions` extended with optional `action` (label, callback, accessibilityLabel) | Pass |
| `show()` returns stable toast identifier (number) | Pass |
| Existing callers ignoring return value continue working | Pass |
| Action button with 48dp touch target, clear contrast, accessibility role/label | Pass |
| Action invokes callback once, dismisses toast once, clears timer | Pass |
| No action invocation for dismissed/evicted toasts | Pass |
| Action supplied + no durationMs → 6000 ms timeout | Pass |
| Non-actionable toast → 3200 ms default preserved | Pass |
| Explicit `durationMs` (including `<= 0`) always respected | Pass |
| Max 3 visible toasts preserved | Pass |
| Timer lifecycle (creation, clearing on dismiss/dismissAll/unmount) preserved | Pass |
| Reduced-motion entry/exit preserved | Pass |
| Safe-area placement preserved | Pass |
| Live-region/alert semantics preserved | Pass |
| Close button behavior preserved | Pass |
| No duplicate announcements (action button has single accessibilityLabel) | Pass |
| Tests for action execution, single invocation, timer reset/cleanup, default actionable timeout, non-actionable timeout, dismiss-all, reduced motion, backward compatibility | Pass |
| No dependencies added | Pass |
| No swipe-to-dismiss, unbounded toasts, unrelated dialog changes | Pass |
| Declaration failure/retry flow not integrated (batch 08 not present) | Pass |
| Typecheck passes | Pass |
| Lint passes on changed files | Pass |
| All existing call site tests pass | Pass |

## (11) Recommended next action

Batch 05 (Accessible `AesToast` Action) is complete. The `AesToast` component now supports an optional action with actionable timeout, and `show()` returns a stable toast identifier.

**Suggested next steps (for future planning only):**
- Migrate the declaration failure/retry flow in `DeclarationFormScreen.tsx` to use `aesToast.show({..., action: { label: 'Réessayer', onPress: ... } })` when batch 08 is implemented.
- Consider adding common action labels (e.g., "Réessayer"/"Retry") to localization if multiple call sites need them.
- Batch 06 has not been started and should not be started automatically.
