# SANAD Impl 17 — Quick-Add and Deferred Capabilities Decision Gate

## 1. Objective and scope

**Objective:** Produce one evidence-based decision on whether any deferred capability should be implemented now:
- Quick-add interaction.
- Pinch/pan zoom.
- Bottom sheet.
- Shared-element transitions.
- Any related motion or gesture capability proposed by earlier reports but not yet authorized.

**Default outcome: audit only.** Make no source, component, dependency, configuration, or test changes. This prompt authorizes an audit and decision record only — no implementation.

A capability proceeds only if the live product has a concrete user need, existing primitives cannot solve it, the runtime supports it, and the user explicitly authorizes the implementation batch.

## 2. Documentation and research consulted

- `src/features/academy/activities/ImageHotspotActivityRenderer.tsx` — existing PanResponder-based pinch/pan for a specialized academic activity (image hotspot targeting), not a general viewer
- `src/features/academy/activities/image-hotspot-utils.ts` — zoom/pan clamping and touch-to-normalized utilities for the hotspot activity
- `src/components/saved/AesConfirmDialog.tsx` — existing Modal-based confirm dialog primitive
- `src/components/saved/AesDatePicker.tsx` — existing Modal-based date picker
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx` — existing Modal-based glossary context peek
- `src/components/saved/AesToast.tsx` — existing toast feedback primitive
- `src/components/saved/Alert.tsx` — existing alert component
- `src/theme/tokens/aesTheme.ts` — design tokens including `bottomSheet: 24` radius token (no bottom sheet component)
- `src/theme/tokens/shapes.ts` — shapes including `bottomSheet: 24` (token only, no component)
- `package.json` — dependency inventory: React Native 0.76.9, Reanimated 3.18.2, RNGH 2.20.2, keyboard-controller 1.14.5; **no bottom sheet package, no Lottie, no shared-element library**
- `docs/SANAD_P08_LOTTIE_UI_FEEDBACK_IMPLEMENTATION_REPORT.md` — P08 Lottie non-adoption precedent; Reanimated 3.18.2 + AnimatedAppIcon reused instead
- `docs/research/open-source/SANAD_COMPONENT_INTEGRATION_MASTER_ROADMAP.md` — explicitly: "No dependency additions, broad redesign, duplicate provider, new navigation, onboarding animation, bottom sheet, swipe-confirm or theme-switch integration is authorized by this audit."
- `docs/research/open-source/SANAD_COMPONENT_LIBRARY_MASTER_INVENTORY.md` — `AesBottomSheet` listed as "Reference/inspiration only", not integrated; no distinct safe workflow gain evidenced
- `docs/research/open-source/batch-05/BATCH_05_FULL_REPORT.md` — `@gorhom/bottom-sheet` v5.2.14: "Deferred — no concrete workflow"
- `docs/research/open-source/batch-05/FINAL_REPORT.md` — `@gorhom/bottom-sheet`: "Deferred — no concrete workflow"
- `docs/research/open-source/batch-05/REJECTED_AND_DEFERRED.md` — `@gorhom/bottom-sheet`: "Deferred — no concrete workflow"
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md` — Line 1301 proposes "Context-Preserving Inline Glossary Peek Modal: Lightweight bottom-sheet/overlay" as an idea, not implemented
- `docs/research/open-source/SANAD_DEPARTMENT_CODE_DOMAIN_CONTRACT.md` — notes missing bottom sheet blocks reuse of an external combobox; scope that prerequisite separately, do not infer approval
- `docs/research/open-source/SANAD_COMPONENT_INTEGRATION_CLOSURE_AUDIT.md` — bottom sheet not authorized

No document matching `SANAD_QUICK_ADD_*` or `SANAD_SHARED_ELEMENT_*` was found. Programme I remains absent.

## 3. Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b` (feat(academy): author M4-04 follow-up participation lesson (draft))
- **Worktree state:** dirty with pre-existing unrelated user modifications (~40 modified files, ~150+ untracked files). All pre-existing changes preserved.
- **package.json dependencies:**
  - React Native 0.76.9
  - React 18.3.1
  - react-native-reanimated 3.18.2 (NOT v4 — no built-in shared element transitions)
  - react-native-gesture-handler 2.20.2
  - react-native-keyboard-controller 1.14.5
  - `@react-navigation/native-stack` 6.10.2
  - `@react-navigation/elements` 1.3.6
  - **No bottom sheet package** (`@gorhom/bottom-sheet`, `react-native-pure-bottom-sheet`, etc.)
  - **No Lottie package**
  - **No shared-element transition library**
- **Existing modal/dialog patterns:** `AesConfirmDialog` (Modal-based), `AesDatePicker` (Modal-based), Academy glossary context Modal (in `AcademyLessonReaderScreen.tsx`)
- **Existing toast:** `AesToast` / `AesToastProvider`
- **Existing pinch/pan:** `ImageHotspotActivityRenderer.tsx` uses PanResponder for a specialized academic activity (scale 1–3x, for hotspot targeting), not a general image/document viewer
- **Gesture handling:** RNGH 2.20.2 installed; PanResponder used in ImageHotspotActivityRenderer
- **Pre-existing typecheck errors:** known in `AesEventTimeline.tsx` and `localization/index.ts` (unrelated to this batch)

## 4. Findings and decisions — capability decision matrix

### Capability 1: Quick-add interaction

| Dimension | Finding |
|-----------|---------|
| Real user need and target screen | None found. No quick-add interaction exists anywhere in `src/` or in any research doc. No screen, workflow, or user task has been identified that requires quick-add. |
| Existing coverage | Add flows already exist via dedicated screens (e.g., `DeclarationFormScreen`, `CreateCoordinationScreen`, `NurseIncidentCaptureScreen`). No quick-add shortcut duplicates or complements these. |
| Runtime/dependency implications | Would require new dependency or custom component + navigation integration. No current need established. |
| Accessibility and RTL | Not applicable — no implementation exists to evaluate. |
| Clinical/content governance | Not applicable — no implementation exists. |
| Recommendation | **Decline** (no demonstrated need). |
| Preconditions for reconsideration | User must name a specific screen, user task, and measurable problem that quick-add solves better than existing dedicated screens. |
| Estimated scope if later authorized | Small — one button + dedicated add screen, but only after need is proven. |

### Capability 2: Pinch/pan zoom

| Dimension | Finding |
|-----------|---------|
| Real user need and target screen | Exists only in the specialized `ImageHotspotActivityRenderer.tsx` (Academy activity — scale 1–3x PanResponder-based pinch/pan for hotspot targeting on schematic artwork). This is an educational activity, not a general image/document viewer. No general viewer screen needs zoom. |
| Existing coverage | `ImageHotspotActivityRenderer.tsx` + `image-hotspot-utils.ts` already provide pinch/pan for the hotspot activity. Scale clamping, touch-to-normalized translation, and pan clamping are implemented and tested (`ImageHotspotActivity.test.tsx`). |
| Runtime/dependency implications | Already uses PanResponder + React Native (no RNGH gestures specifically for zoom). No new dependency needed for the existing specialized use. |
| Accessibility and RTL | Hotspot activity already handles tap-when-zoomed (movement <= 3px still dispatches). Gesture-only interaction has accessible tap fallback. RTL not relevant to geometric zoom. |
| Clinical/content governance | Hotspot artwork is schematic primitive shapes (`IllustrationArtwork`), not clinical anatomy. No clinical content dependency on zoom. |
| Recommendation | **Defer** — the existing specialized implementation covers the only current need (academic hotspot activity). No general viewer with a demonstrated zoom need exists. |
| Preconditions for reconsideration | A real image/document viewer screen must be added with a demonstrated need for user-controlled zoom, plus an accessible non-gesture alternative (e.g., step-through controls). |
| Estimated scope if later authorized | Moderate — general viewer component + accessible controls + tests. |

### Capability 3: Bottom sheet

| Dimension | Finding |
|-----------|---------|
| Real user need and target screen | None found as an implemented need. `SANAD_Academy_Complete_Learning_Engine_Compendium.md` Line 1301 proposes a "Context-Preserving Inline Glossary Peek Modal: Lightweight bottom-sheet/overlay" as an idea, not implemented. No screen currently requires a bottom sheet. |
| Existing coverage | Modals already serve confirmation (`AesConfirmDialog`), date picking (`AesDatePicker`), and glossary context peek (Modal in `AcademyLessonReaderScreen`). These cover the interactive-overlay need without a bottom sheet. |
| Runtime/dependency implications | `AesBottomSheet` is referenced in research docs as "Reference/inspiration only" — not integrated. `@gorhom/bottom-sheet` v5.2.14 was deferred in Batch 02/05 with "no concrete workflow". No bottom sheet package is installed. Installing one would change `package.json`, `package-lock.json`, and likely native configuration. |
| Accessibility and RTL | Not evaluated — no implementation exists. Bottom sheets require careful focus management, backdrop dismissal, and RTL-safe positioning. |
| Clinical/content governance | Not applicable — no implementation exists. |
| Recommendation | **Defer** — no concrete workflow requires a bottom sheet; existing Modal primitives cover current overlay needs. |
| Preconditions for reconsideration | A concrete workflow (filter panel, detail sheet, glossary peek) must be defined where Modal is demonstrably inadequate, plus dependency authorization. |
| Estimated scope if later authorized | Moderate — bottom sheet component + dependency + tests + accessibility validation. |

### Capability 4: Shared-element transitions

| Dimension | Finding |
|-----------|---------|
| Real user need and target screen | None found. No shared-element transition exists anywhere in `src/` or research docs. No navigation flow has been identified that requires shared-element animation. |
| Existing coverage | Stack navigation via `@react-navigation/native-stack` handles screen transitions. Modal-based dialogs cover focused interactions. No shared-element need identified. |
| Runtime/dependency implications | Reanimated 3.18.2 is installed (NOT v4). Shared element transitions are a Reanimated 4 feature. Implementing them would require upgrading Reanimated (breaking change risk) or adding a new animation stack. No shared-element library is installed. |
| Accessibility and RTL | Not applicable — no implementation exists. Shared-element transitions can conflict with reduced motion and screen reader announcements. |
| Clinical/content governance | Not applicable — no implementation exists. |
| Recommendation | **Decline** — no demonstrated need, Reanimated 3.18.2 (not v4) is installed, no shared-element library exists, and adding one would be a significant dependency/runtime change. |
| Preconditions for reconsideration | User must authorize a Reanimated upgrade to v4 (or alternative stack), name a specific navigation flow requiring shared elements, and approve accessibility/reduced-motion handling. |
| Estimated scope if later authorized | Large — Reanimated upgrade, shared-element components, navigation integration, accessibility testing. |

### Capability 5: Related motion/gesture capabilities (unspecified proposals)

| Dimension | Finding |
|-----------|---------|
| Real user need and target screen | No specific related motion/gesture capability beyond the above has been proposed in a concrete, implementable form. |
| Existing coverage | `AnimatedAppIcon` (check-draw, chevron-rotate, etc.), `SanadPressable` press feedback, `usePressFeedback` hook, `SanadFeedbackIndicator` (success/info/warning/error/loading variants), `AesToast`, Reanimated `FadeInUp/FadeOutUp` transitions — all already cover animated feedback needs. |
| Runtime/dependency implications | Reanimated 3.18.2 and RNGH 2.20.2 are installed. No additional gesture library is needed for current patterns. |
| Accessibility and RTL | Existing motion primitives already gate on `useReducedMotion()` and use transform-only animations (no layout shift). |
| Clinical/content governance | Not applicable — no clinical content is conveyed through motion alone. |
| Recommendation | **Decline** — existing primitives (AnimatedAppIcon, SanadPressable, SanadFeedbackIndicator, AesToast, Reanimated fades) already cover animated feedback. No gap justifies a new gesture/motion capability. |
| Preconditions for reconsideration | A specific, concrete gesture/motion need must be named with a target screen and user task. |
| Estimated scope if later authorized | Variable — depends on the specific capability proposed. |

## 5. Implementation performed

**None — audit-only gate.** No source, component, test, dependency, package.json, lockfile, native, or configuration changes were made. No quick-add, pinch/pan zoom, bottom sheet, shared-element transition, or related capability was implemented.

## 6. Files changed

| File | Change |
|------|--------|
| `docs/SANAD_IMPL_17_QUICK_ADD_AND_DEFERRED_CAPABILITIES_GATE_REPORT.md` | New — this report only |

No source, test, dependency, lockfile, native configuration, or localization files were modified. Pre-existing dirty worktree preserved.

## 7. Tests and exact results

No implementation tests were run because this batch is audit-only and no code changed.

Baseline verification performed:
- `package.json` dependency inventory — reviewed (React Native 0.76.9, Reanimated 3.18.2, RNGH 2.20.2, no bottom sheet/Lottie/shared-element packages)
- Grep for `quick-add`, `bottomSheet`, `BottomSheet`, `shared-element`, `shared element`, `pinch`, `pan`, `zoom` across `src/` — found only `ImageHotspotActivityRenderer.tsx` PanResponder-based pinch/pan for a specialized academic activity; no general implementation
- Grep for `AesBottomSheet` across `src/` — 0 matches (not integrated)
- Research docs reviewed — bottom sheet listed as "Reference/inspiration only" and "Deferred — no concrete workflow"; no quick-add or shared-element proposals found

Evidence classification:
- Implemented: ❌ (audit-only, nothing implemented)
- Source-tested: ❌ (no code changed)
- Mock-tested: ❌ (no code changed)
- Emulator-tested: ❌ (not authorized, not performed)
- Device-tested: ❌ (not authorized, not performed)
- Clinically reviewed: N/A (audit only, no clinical content changes)
- Publication-approved: N/A (audit only)

## 8. Known limitations

- This audit is based on static source and documentation inspection only; no runtime behavior was verified.
- The `ImageHotspotActivityRenderer` pinch/pan is verified only through source inspection and its existing Jest tests; it was not re-run as part of this batch.
- Reanimated 3.18.2 limitations (no built-in shared element transitions) are inferred from version number, not from upgrade testing.
- `@gorhom/bottom-sheet` compatibility with React Native 0.76.9 was not verified — it was not installed or tested.

## 9. Unresolved blockers and authorization requirements

No capability is authorized for implementation by this prompt. If the user wishes to revisit any deferred capability, the following explicit authorizations are required:

1. **Quick-add:** Name a specific screen, user task, and measurable problem; approve a dedicated add interaction.
2. **Pinch/pan zoom:** Define a general viewer screen with a demonstrated zoom need; specify accessible non-gesture alternatives.
3. **Bottom sheet:** Define a concrete workflow where Modal is inadequate; authorize dependency installation (`@gorhom/bottom-sheet` or equivalent).
4. **Shared-element transitions:** Authorize Reanimated upgrade to v4 (or alternative stack); name a specific navigation flow; approve accessibility/reduced-motion handling.

## 10. Acceptance status

| Criterion | Status |
|-----------|--------|
| Audit-only — no source changes | Pass — zero files modified |
| Capability inventory complete | Pass — all 5 capabilities evaluated |
| Decision matrix with recommendations | Pass — all capabilities have adopt/defer/decline recommendations |
| Preconditions for reconsideration documented | Pass — each capability lists required preconditions |
| No dependency installation | Pass — no package.json/lockfile changes |
| Report documents authorization requirements | Pass — exact preconditions named for each capability |

**Overall: ACCEPTED** — Audit completed. All capabilities evaluated with evidence-based decisions. No implementation attempted.

## 11. Recommended next action

**Do not start another implementation batch.** The next step is the user's decision on the audit recommendations:

- **Quick-add:** Decline unless a concrete need is named.
- **Pinch/pan zoom:** Defer — existing hotspot activity implementation covers the only current need.
- **Bottom sheet:** Defer — existing Modal primitives cover current overlay needs; no concrete workflow requires a sheet.
- **Shared-element transitions:** Decline — Reanimated 3.18.2 (not v4), no library, no demonstrated need.

No deferred capability should be implemented until it has a concrete user need, verified runtime compatibility, an accessible design, and explicit user authorization.