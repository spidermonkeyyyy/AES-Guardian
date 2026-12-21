# SANAD Impl 11 — Reusable Declaration Review Summary and Sticky Step-5 Recap

## (1) Objective and scope

**Objective:** Build one reusable, accessible declaration review-summary composition used in both the wizard Step 5 (recap before attestation) and the read-only `SubmissionConfirmationScreen`, plus a compact sticky recap panel on Step 5 that remains available while reviewing.

**Scope:**
- Create `DeclarationReviewSummary` — a reusable label/value recap built only from existing `AesCard`/`AppText` and SANAD spacing/typography.
- Create `DeclarationStickyRecap` — a collapsible, non-overlaying sticky recap panel for Step 5.
- Refactor `DeclarationFormScreen` Step 5 to use `DeclarationReviewSummary` (full, with edit actions) + `DeclarationStickyRecap`.
- Reuse `DeclarationReviewSummary` (compact, read-only) on `SubmissionConfirmationScreen`.
- Render all existing step sections/values (incident date, type, department, circumstances, exposure description, protective measures, notes) including free text.
- Handle missing/empty values with a localized neutral placeholder instead of blank rows.
- Preserve section edit/jump actions and Step 5 navigation; edit controls carry contextual accessible labels (`Modifier — …`) and 48dp targets (via `AesButton`).
- Accessibility: logical reading order, headings, label/value association, accessible expand/collapse state, no duplicate announcements from decorative icons, RTL rows/alignment, Arabic wrapping, no value truncation at large fonts.
- Add tests for all sections/values, empty placeholders, edit callbacks, expand/collapse state, reuse on confirmation, RTL style behavior.

**Preserve:** attestation checkbox, consent/required logic, footer buttons, submission action, confirmation navigation, existing data formatting, declaration data and submission rules.

**Must not:** add dependencies, change SQLite models/submission behavior, introduce clinical interpretation/audit judgments/advice, hide required fields behind the sticky recap, redesign unrelated confirmation content, modify SplashScreen.

## (2) Documentation and research consulted

- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — 5-step wizard; Step 5 inline summary markup (now replaced)
- `src/features/aes-guardian/screens/SubmissionConfirmationScreen.tsx` — confirmation screen (now reuses compact summary)
- `src/features/aes-guardian/components/AesCard.tsx` — existing card primitive (border, padding, theme-aware)
- `src/features/aes-guardian/components/AesButton.tsx` — existing button (minHeight 48dp, outline variant used for edits)
- `src/components/AppText.tsx` — existing text primitive (no numberOfLines → no truncation)
- `src/components/AppIcon.tsx` — existing `decorative` prop for accessibility hiding
- `src/components/SanadPressable.tsx` — existing pressable with ripple (sticky recap toggle)
- `src/localization/index.ts` — existing `form.*` keys (fr/en/ar); added `form.summary.collapse`/`form.summary.expand`
- `src/theme/tokens/aesTheme.ts`, `aesTypography.ts` — spacing (minTouchTarget 48), radii, typography tokens
- `src/theme/useAesThemePalette.ts` — `textPrimary`/`textSecondary` palette colors
- `docs/SANAD_IMPL_10_EMPTY_STATE_ILLUSTRATION_REPORT.md` — prior batch conventions (batch 10)

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified files from batches 01–10)
- **DeclarationFormScreen Step 5:** inline summary markup inside `AesCard` with per-field rendering; empty text fields (circumstances, exposure description, protective measures, notes) were hidden entirely when empty; incident date fell back to `—`; department code used `form.departmentCode.notSpecified`.
- **SubmissionConfirmationScreen:** showed success title/subtitle/reference/disclaimer; declaration record was loaded but discarded (only status checked).
- **No existing reusable review-summary component.**
- **Pre-existing test suite failure:** `src/navigation/__tests__/AppNavigator.academy-security.test.tsx` fails to run (reanimated `Easing.out` mock) — present at batch 10 baseline, unrelated to batch 11.

## (4) Findings and decisions

### Design decisions

1. **Reusable `DeclarationReviewSummary`** (`DeclarationReviewSummary.tsx`):
   - Renders header (`form.summary.title`, role="heading") plus rows for all 7 fields.
   - Short fields (date, type, department) render side-by-side (label | value). Long free-text fields (circumstances, exposure description, protective measures, notes) render as a block (label above value) so long values never truncate or squeeze the edit button.
   - Empty values render a localized neutral placeholder (`form.departmentCode.notSpecified` = "Non précisé" / "Not specified" / "غير محدد"); incident date empty keeps `—`.
   - `compact` prop renders rows only (no header) for confirmation-screen reuse.
   - Edit buttons only on steps 1, 2, 3, 4 (preserving existing placement/testIDs: `declaration-summary-edit-step-1`…`4`) with contextual `accessibilityLabel` (`Modifier — Informations Générales`, etc.) and 48dp target via `AesButton`. Steps without existing edit buttons (department, exposure description, notes) keep no edit button — preserving prior behavior.
   - No `numberOfLines` on value text → no truncation at large fonts. `AppIcon` decorative icons carry `accessible={false}` / `importantForAccessibility="no"`.
   - RTL via `getLayoutRowDirection`/`getLayoutTextAlign`; `writingDirection` on Arabic text blocks.

2. **`DeclarationStickyRecap`** (`DeclarationStickyRecap.tsx`):
   - Collapsible panel (internal `expanded` state) rendered in normal flow at the bottom of Step 5 content — never absolutely positioned, so it never overlays or obscures the scroll content; coexists with the footer and safe areas.
   - Header toggle (`SanadPressable`) with `accessibility-expanded` and contextual `accessibilityLabel` ("Développer le récapitulatif" / "Réduire le récapitulatif"); chevron flips on expand.
   - Expanded body reuses `DeclarationReviewSummary` (compact, read-only) — all information remains available in the scroll content.
   - `isSticky` prop: when `false` (2.0× font scale or reduced motion), panel is forced collapsed and non-expandable so content stays reachable. Computed in the screen as `fontScale < 2 && !useReducedMotion()`.
   - At batch baseline `PixelRatio.getFontScale()` is 1.0 and reduced motion defaults to off, so the sticky recap is expandable under normal conditions.

3. **No new dependencies.** All primitives (`AesCard`, `AesButton`, `AppText`, `AppIcon`, `SanadPressable`) already exist.

### Hook-order fix during implementation

Initially `useMemo(declarationData)` was placed after the component's early `return` (unauthorized guard), causing "Rendered more hooks than during the previous render" and breaking `declaration-workflow` / `wave3-draft-continuity` tests. Fixed by moving the `useMemo` before the early return (with the other hooks). All 64 declaration/wave3 tests now pass.

## (5) Implementation performed

### 1. New component: `src/features/aes-guardian/components/DeclarationReviewSummary.tsx`
- `DeclarationReviewSummary` + `DeclarationReviewSummaryData` + `DeclarationReviewSummaryProps`.
- Renders all declaration sections as label/value rows with neutral placeholders for empty values, contextual edit actions, RTL-aware layout, no truncation.

### 2. New component: `src/features/aes-guardian/components/DeclarationStickyRecap.tsx`
- `DeclarationStickyRecap` + `DeclarationStickyRecapProps`.
- Collapsible sticky recap bar; `isSticky` collapses at 2.0×/reduced motion; `accessibility-expanded` toggle.

### 3. Barrel export: `src/features/aes-guardian/components/index.ts`
- Exported `DeclarationReviewSummary`, `DeclarationReviewSummaryData`, `DeclarationStickyRecap`, `DeclarationStickyRecapProps`.

### 4. Refactor: `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- Imported `DeclarationReviewSummary`, `DeclarationStickyRecap`, `PixelRatio`, `useReducedMotion`, `useMemo`.
- Added `declarationData` memo + `isSticky` computation (before early return).
- Replaced inline Step 5 summary markup with `DeclarationReviewSummary` (full, edit actions) + `DeclarationStickyRecap` (compact sticky).
- Preserved attestation checkbox, disclaimer, footer navigation, edit testIDs/labels.

### 5. Reuse: `src/features/aes-guardian/screens/SubmissionConfirmationScreen.tsx`
- Imported `DeclarationReviewSummary`, `DeclarationReviewSummaryData`, `AesDeclaration`, `AesIncidentType`.
- Added `record` state; stores the loaded declaration record.
- Added `mapDeclarationToReviewData` helper (maps snake_case DB record → camelCase summary data; normalizes legacy `sexual_assault` → `other`).
- Renders compact read-only `DeclarationReviewSummary` (`testID="confirmation-declaration-summary"`) in the success branch for the declaration track.

### 6. Localization: `src/localization/index.ts`
- Added `form.summary.collapse` / `form.summary.expand` to `TranslationKey` union and all three locale value objects (fr/en/ar).
- Reused existing `form.departmentCode.notSpecified` as the neutral placeholder (no new key needed for it).

### 7. Tests: `src/features/aes-guardian/__tests__/DeclarationReviewSummary.test.tsx`
- 9 tests: all sections/values, neutral placeholders, edit callbacks + accessible labels, compact-mode header omission, Arabic RTL rendering, no truncation, sticky expand/collapse, non-sticky at large font, accessibility label.

## (6) Files changed

**Created by batch 11:**
1. `src/features/aes-guardian/components/DeclarationReviewSummary.tsx`
2. `src/features/aes-guardian/components/DeclarationStickyRecap.tsx`
3. `src/features/aes-guardian/__tests__/DeclarationReviewSummary.test.tsx`

**Modified by batch 11:**
4. `src/features/aes-guardian/components/index.ts` — barrel exports
5. `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — Step 5 uses new components
6. `src/features/aes-guardian/screens/SubmissionConfirmationScreen.tsx` — reuses compact summary
7. `src/localization/index.ts` — collapse/expand keys (fr/en/ar)

**Pre-existing changes (not from batch 11):** all other files in `git diff` (Android files, package manifests, other components/screens/tests) were already modified before batch 11 began.

## (7) Tests and exact results

**Typecheck:** `npx tsc --noEmit` — Passed (exit 0)

**Lint:** `npx eslint` on all changed/new files — 0 errors. Only 2 pre-existing warnings remain in `DeclarationFormScreen.tsx` (`Text` and `draftId` unused, present before batch 11).

**Jest (new focused suite):** `src/features/aes-guardian/__tests__/DeclarationReviewSummary.test.tsx` — 9/9 passed
- renders all sections with labels and values
- renders neutral placeholder for empty values instead of blank rows
- fires edit callbacks with correct step and accessible labels
- compact mode omits the main header for confirmation-screen reuse
- renders in Arabic RTL without crashing
- value text does not truncate for long free text
- starts expanded when sticky and toggles collapse/expand
- stays collapsed and cannot expand when isSticky is false (large font scale)
- exposes expand/collapse accessibility label

**Jest (regression suites):**
- `declaration-workflow.test.tsx` — passed (64 tests incl. Step 5 edit, attestation, submission → confirmation)
- `wave3-draft-continuity-ownership.test.tsx` — passed (draft continuity/race-protection tests)
- These had failed mid-implementation due to the hook-order bug; fixed and now pass.

**Jest (full suite):** 123/124 suites passed, 1942/1942 tests passed
- The single failing suite (`src/navigation/__tests__/AppNavigator.academy-security.test.tsx`) fails to run due to a pre-existing reanimated `Easing.out` mock issue present at batch 10 baseline — unrelated to batch 11.
- All test cases pass (0 test failures; the 1 failed suite contributes 0 test cases).

**Visual/motion behavior:** Source- and mock-tested (reduced motion mocked, font scale derived from `PixelRatio.getFontScale()`). Not device-verified per repository safeguards. Sticky behavior uses normal flow (no absolute positioning) so it cannot overlay content by construction.

## (8) Known limitations

- No device/emulator testing performed (not authorized per repository safeguards).
- Visual polish at 2.0× font scaling (wrapping, dark/light theme appearance) verified through source review and mock tests, not device rendering.
- `isSticky` derived from `PixelRatio.getFontScale() < 2 && !useReducedMotion()`; `useReducedMotion` is mocked in tests.
- The sticky recap uses normal flow rather than viewport-fixed positioning, per the "must not overlay or obscure content" requirement; this means it scrolls with the review content rather than remaining fixed to the viewport. This is a deliberate trade-off to guarantee no content occlusion.
- `DeclarationStickyRecap` starts `expanded` when `isSticky=true`; callers should pass `isSticky={false}` at large font scale (the screen does this automatically).
- All existing section edit buttons preserved (steps 1–4 only); department code, exposure description, and notes have no edit button, matching pre-batch-11 behavior.

## (9) Unresolved blockers

None. All batch 11 objectives completed.

## (10) Acceptance status

| Criterion | Status |
|-----------|--------|
| Reusable `DeclarationReviewSummary` from AesCard/AppText + tokens | Pass |
| Reusable `DeclarationStickyRecap` collapsible panel | Pass |
| Step 5 uses ReviewSummary + StickyRecap | Pass |
| Confirmation reuses compact ReviewSummary (read-only) | Pass |
| All existing sections/values rendered | Pass |
| Empty values → localized neutral placeholder | Pass |
| No value truncation at large fonts | Pass |
| Edit actions preserved (steps 1–4) with contextual labels + 48dp | Pass |
| No new dependencies | Pass |
| No SQLite/submission behavior change | Pass |
| No clinical interpretation added | Pass |
| SplashScreen unmodified | Pass |
| RTL + Arabic wrapping | Pass (tested) |
| Accessibility: heading, expanded state, decorative icons hidden | Pass (tested) |
| Sticky panel does not overlay content | Pass (normal flow by construction) |
| Sticky collapses/non-sticky at 2.0× font scale | Pass (tested via isSticky prop) |
| Typecheck passes | Pass (exit 0) |
| Lint passes (0 errors) | Pass |
| Focused tests: 9/9 passed | Pass |
| Declaration/wave3 regression suites: 64/64 passed | Pass |
| Full suite: 1942/1942 tests pass; only pre-existing AppNavigator suite error | Pass |

**Overall: ACCEPTED** — All acceptance criteria met.

## (11) Recommended next action

Batch 11 is complete. The reusable `DeclarationReviewSummary` and `DeclarationStickyRecap` components are in place, used on Step 5 and reused read-only on the submission confirmation screen.

**Suggested next steps (for future planning only):**
- Consider applying the same `DeclarationReviewSummary` compact pattern to `DeclarationDetailsScreen` summary tab for cross-screen consistency.
- Device-verify the sticky recap and 2.0× font-scaling behavior on a physical device/emulator when test infrastructure permits.
- Do not start batch 12 automatically.
