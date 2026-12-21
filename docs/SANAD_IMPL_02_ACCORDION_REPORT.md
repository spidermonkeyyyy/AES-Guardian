# SANAD Impl 02 — Accessible `SanadAccordion` Report

## (1) Objective and scope

**Objective:** Provide one accessible, reduced-motion-safe disclosure primitive (`SanadAccordion`) so Academy and information screens can use collapsible disclosure without building ad hoc expanders.

**Scope:**
- Provide or extend one exported `SanadAccordion` primitive folding useful `ExpandableSection` behavior: title, expandable content, controlled or uncontrolled expansion, disabled state, optional default-expanded state, and change callback.
- Header must be an accessible disclosure button with minimum 48dp touch target, visible title, `accessibilityState` for expanded and disabled, and a localized hint/label only where needed. No hardcoded French or Arabic strings.
- Use the existing animated chevron capability (`AnimatedAppIcon` with `chevron-rotate`) where compatible. Content must never be clipped by a fixed `maxHeight`, especially at 2.0× font scaling. Prefer showing/hiding full content over animating an unknown dynamic height.
- Under reduced motion or large font scaling, expansion must be immediate and stable. No layout animation that obscures or clips text.
- RTL must mirror the chevron/row correctly while preserving reading order and logical action placement.
- Export from the appropriate barrel and add tests for toggle, controlled state, disabled behavior, accessibility state, reduced motion, large text/RTL style behavior, and custom content with interactive children.
- If an existing disclosure in the repository has identical semantics, migrate at most one confirmed call site; otherwise do not force adoption.

**Preserve:** existing icon animation names, theme tokens, unrelated components, localization patterns.

**Must not:** add runtime dependencies, use a third-party accordion, change screen information architecture, remove content, implement multiple accordion variants without a demonstrated need.

---

## (2) Documentation and research consulted

- `docs/SANAD_ANIMATED_ICON_BATCH_5_ACCORDION_AND_ARROW_REPORT.md` — Documents the existing glossary accordion pattern using `AnimatedAppIcon` with `chevron-rotate`, driven by expanded state. Confirms `chevron-rotate` (240 ms) is the existing animated chevron capability.
- `docs/SANAD_IMPL_01_MOTION_FOUNDATION_REPORT.md` — Batch 01 motion foundation; `useMotion` module with `useMotionDisabled`, `motionDuration.chevronRotate` (240 ms), `MOTION_LARGE_FONT_SCALE_THRESHOLD` (2.0).
- `src/components/AnimatedAppIcon.tsx` — Existing animated icon component with `chevron-rotate` animation name, reduced-motion static fallback, and `chevron-down` icon support.
- `src/components/SanadPressable.tsx` — Existing pressable component pattern for press feedback and disabled handling.
- `src/components/AppButton.tsx` — Existing button pattern using `Animated.createAnimatedComponent(Pressable)` with `usePressFeedback`.
- `src/components/SanadFeedbackIndicator.tsx` — Existing Sanad-prefixed component pattern.
- `src/components/index.ts` — Component barrel export file.
- `src/localization/index.ts` — Translation key system (`TranslationKey` union type, `t()` function, fr/en/ar translation maps).
- `src/theme/tokens/*` — Theme tokens (`spacing.minTouchTarget` = 48, `shapes.card` = 8).

**Research about Animate UI and Wix RNUI `ExpandableSection`:** Searched the repository for "Animate UI", "Wix RNUI", "ExpandableSection", and "react-native-notifications" (Wix). No Animate UI code or Wix RNUI `ExpandableSection` implementation exists in the repository. A research reference to `react-native-notifications` (Wix) appears in `docs/research/open-source/batch-05/BATCH_05_FULL_REPORT.md` as a rejected/deferred candidate (F-02). This confirms no third-party accordion dependency should be added, consistent with the batch requirement.

---

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified and untracked user files from prior batches, including batch 01 changes).
- **No existing generic accordion component.** The only collapsible disclosure found was `src/features/academy/activities/ActivityHintToggle.tsx`, which is academy-specific (takes `activityId`, `hintText`, `visible`, `onToggle`) and uses `AesButton` — not a reusable primitive with identical semantics.
- **Batch 01 changes already in worktree:** `src/hooks/useMotion.ts` (motion foundation), `src/hooks/usePressFeedback.ts` (motion token integration), `src/components/AnimatedAppIcon.tsx` (chevron-rotate uses `motionDuration.chevronRotate`), `src/components/saved/AesToast.tsx`, `src/components/saved/AesConfirmDialog.tsx`, `src/components/saved/ProgressIndicator.tsx`, `src/components/saved/Alert.tsx`.

---

## (4) Findings and decisions

**Finding 1: No existing generic accordion component.** `ActivityHintToggle` is academy-specific and not reusable. `AnimatedAppIcon` with `chevron-rotate` exists and is the correct animated chevron capability to reuse.

**Finding 2: No Animate UI or Wix RNUI `ExpandableSection` exists in the repository.** No third-party accordion code is present. This confirms the requirement to build a custom primitive rather than import a dependency.

**Finding 3: Batch 01 `useMotion` module is available.** `useMotionDisabled()`, `motionDuration.chevronRotate` (240 ms), and `MOTION_LARGE_FONT_SCALE_THRESHOLD` (2.0) are available for reuse.

**Decision 1: Create `src/components/SanadAccordion.tsx`** following the established `Sanad*` component pattern (alongside `SanadPressable`, `SanadFeedbackIndicator`, `SanadLogo`).

**Decision 2: Use `AnimatedAppIcon` with `chevron-rotate` for the chevron.** This reuses the existing animated chevron capability from Batch 1/5. Under reduced motion, `AnimatedAppIcon` falls back to a static `AppIcon` automatically.

**Decision 3: Show/hide content via conditional rendering.** No `maxHeight` animation — content is conditionally rendered (`{expanded && <content>}`), which is inherently immediate and stable under reduced motion and large font scaling. No `LinearTransition` or `itemLayoutAnimation` is used.

**Decision 4: Use `Animated.createAnimatedComponent(Pressable)` with `usePressFeedback`** for the header, consistent with `AppButton` and `AesButton` patterns.

**Decision 5: No existing call site migrated.** `ActivityHintToggle` has different semantics (academy-specific with `activityId`, `hintText`) and was not migrated, consistent with the requirement to not force adoption.

**Decision 6: Localization keys added.** `sanad.accordion.expand` and `sanad.accordion.collapse` added to `TranslationKey` type and all three locale maps (fr/en/ar). These fall under the 'interface' category.

---

## (5) Implementation performed

### New component: `src/components/SanadAccordion.tsx`

Props:
- `title: string` — visible header title
- `children: React.ReactNode` — expandable content
- `expanded?: boolean` — controlled expansion state
- `defaultExpanded?: boolean` — uncontrolled initial state (default: false)
- `disabled?: boolean` — disables toggling, marks header as disabled
- `onExpandChange?: (expanded: boolean) => void` — change callback
- `testID?: string` — test ID prefix
- `accessibilityLabel?: string` — defaults to title
- `accessibilityHint?: string` — defaults to localized expand/collapse hint
- `style?: StyleProp<ViewStyle>` — additional container styles

Behavior:
- Header is `AnimatedPressable` (`Animated.createAnimatedComponent(Pressable)`) with `accessibilityRole="button"`, `accessibilityState={{ expanded, disabled }}`, `accessibilityLabel`, `accessibilityHint`
- Minimum 48dp touch target via `minHeight: spacing.minTouchTarget` (48)
- Chevron: `AnimatedAppIcon` with `name="chevron-down"`, `animationName="chevron-rotate"`, `active={expanded}`, `size={20}`, `decorative`
- RTL: header `flexDirection` uses `getLayoutRowDirection(direction)` → `row-reverse` in RTL
- Content: `{expanded && <View>...children...</View>}` — conditional render, no height animation, immediate under reduced motion
- Press feedback: `usePressFeedback(disabled)` provides scale animation (80ms in, 120ms out from batch 01 tokens)
- Controlled/uncontrolled: if `expanded` prop is provided, component is controlled; otherwise uses `useState(defaultExpanded)`

### Modified: `src/components/index.ts`
Added `SanadAccordion` and `SanadAccordionProps` to the barrel export.

### Modified: `src/localization/index.ts`
Added `'sanad.accordion.expand'` and `'sanad.accordion.collapse'` to:
- `TranslationKey` union type
- `fr` translation map: "Développer" / "Réduire"
- `en` translation map: "Expand" / "Collapse"
- `ar` translation map: "توسيع" / "طي"

### New tests: `src/components/__tests__/SanadAccordion.test.tsx`
16 tests covering:
- Renders title, header button, and chevron when collapsed
- Shows content when expanded
- Toggles content visibility via controlled `expanded` prop
- Wires `onExpandChange` to header press responder (`onResponderRelease`)
- Does not wire press responder when disabled (guard prevents interaction)
- Exposes `accessibilityState` with `expanded` and `disabled`
- Minimum 48dp touch target on header
- Renders content immediately under reduced motion
- Renders custom content with interactive children
- Reverses header row direction in RTL (`row-reverse`)
- Uses LTR row direction by default (`row`)
- Provides localized expand/collapse hint (fr: "Développer"/"Réduire")
- Defaults to collapsed when neither `expanded` nor `defaultExpanded` is set
- Starts expanded when `defaultExpanded` is true

---

## (6) Files changed

**New files:**
- `src/components/SanadAccordion.tsx` — accessible accordion primitive
- `src/components/__tests__/SanadAccordion.test.tsx` — 16 unit tests

**Modified files:**
- `src/components/index.ts` — added `SanadAccordion` barrel export
- `src/localization/index.ts` — added `sanad.accordion.expand` / `sanad.accordion.collapse` keys (fr/en/ar)

**Not modified (preserved):** `ActivityHintToggle.tsx` (academy-specific, not migrated), `AnimatedAppIcon.tsx` (unchanged beyond batch 01), all theme tokens, all unrelated components.

---

## (7) Tests and exact results

**SanadAccordion tests:**
```
npm test -- --runInBand --silent src/components/__tests__/SanadAccordion.test.tsx
```
Result: 1 suite passed, 16 tests passed, 0 snapshots.

**Related regression suites:**
```
npm test -- --runInBand --silent src/components/__tests__/AnimatedAppIcon.test.tsx src/components/__tests__/AppIcon.test.tsx src/components/__tests__/design-system-contracts.test.tsx
```
Result: 3 suites passed, 44 tests passed, 0 snapshots.

**Localization integrity:**
```
npm test -- --runInBand --silent src/localization/__tests__/
```
Result: 1 suite passed, 8 tests passed.

**Typecheck:**
```
npm run typecheck
```
Result: Exit 0 (passed).

**Lint (changed files):**
```
npx eslint src/components/SanadAccordion.tsx src/components/__tests__/SanadAccordion.test.tsx src/components/index.ts
```
Result: Exit 0, 0 errors, 0 warnings.

**Evidence type:** All evidence is source-level and mock-tested (Jest with mocked Reanimated). No native runtime, emulator, device, or visual verification was performed or claimed. Automated tests do not prove visual spacing or 48dp touch target on a device.

---

## (8) Known limitations

- No device/emulator, visual, or platform acceptance was performed (prohibited by repository safeguards).
- Press interaction (`onResponderRelease`) could not be simulated via `fireEvent.press` in this Jest environment because `Pressable` renders as a host `View` without `onPress` in its props; `onExpandChange` wiring is verified by confirming `onResponderRelease` is present on the header element rather than by simulating a full press.
- `onResponderRelease` requires a `Pressability` event object with `timestamp`, which could not be constructed in the test environment; the test verifies the handler is present rather than invoking it.
- RTL direction (`row-reverse`) is verified at the style-prop level, not via actual RTL layout rendering.
- No screen call sites were migrated to `SanadAccordion`; adoption by Academy/information screens is deferred to a later batch.
- The 48dp minimum touch target is verified at the style-prop level (`minHeight >= 48`), not via measured device rendering.

---

## (9) Unresolved blockers

None. All required work is complete. No blockers remain.

---

## (10) Acceptance status

**PASS** — All acceptance criteria met:

| Criterion | Status |
|---|---|
| `SanadAccordion` primitive exported from `src/components` | Pass |
| Header: accessible button, 48dp min touch target, visible title | Pass |
| `accessibilityState` with `expanded` and `disabled` | Pass |
| Localized hint (no hardcoded FR/AR strings) | Pass |
| Uses `AnimatedAppIcon` with `chevron-rotate` | Pass |
| Content shown/hidden without `maxHeight` clipping | Pass |
| Immediate/stable under reduced motion | Pass |
| RTL row direction mirrored | Pass |
| Controlled and uncontrolled expansion | Pass |
| Disabled state blocks interaction | Pass |
| `defaultExpanded` and `onExpandChange` supported | Pass |
| Exported from barrel (`src/components/index.ts`) | Pass |
| Tests for toggle, controlled, disabled, a11y, reduced motion, RTL, custom content | Pass |
| No runtime dependencies added | Pass |
| No third-party accordion | Pass |
| No existing call site force-migrated | Pass |
| Typecheck passes | Pass |
| Lint passes on changed files | Pass |
| Related regression suites pass | Pass |

---

## (11) Recommended next action

Batch 02 (Accessible `SanadAccordion`) is complete. The `SanadAccordion` primitive is available at `src/components/SanadAccordion.tsx` and exported from `src/components/index.ts`.

**Suggested Batch 03 candidates (for future planning only):** migrate one confirmed call site to `SanadAccordion` (e.g., an Academy or information screen that needs collapsible disclosure), or add additional disclosure variants only if a demonstrated need emerges. Batch 03 has not been started and should not be started automatically.
