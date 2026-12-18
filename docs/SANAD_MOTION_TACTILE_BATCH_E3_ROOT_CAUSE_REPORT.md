# SANAD Motion & Tactile Batch E3 — Root-Cause Report

## Disposition and evidence boundary

- Read-only diagnosis; no source, test, dependency, manifest, Gradle, or emulator changes were made.
- E2 report: `docs/SANAD_MOTION_TACTILE_BATCH_E2_L3ABBAS_EMULATOR_ACCEPTANCE.md`.
- All three named E2 screenshots are present: Access/insets, capture layout, and RTL dock.
- E2 records the final AVD as `l3andalib` (the request also refers to `l3abbas`); the run was one Android 16/API 36 emulator, 1220×2712 at 480 dpi.
- The capture screenshot visibly shows very tall, mostly blank option cards, radio indicators, clipped/absent option labels, and the next section heading crossing the card area. The report independently records the same capture failure.
- The Access screenshot visibly shows white status icons against the light canvas. E2 also records this on workspace and capture screens.
- The RTL screenshot covers the Arabic workspace/dock, not the capture form. Do not treat it as Arabic capture-form visual evidence.
- E2 documents that a fresh APK was installed, but its source worktree was dirty and no source hash was recorded. Current checkout is `6613859`; E2 records HEAD `490a302`. Therefore tracked HEAD alone cannot prove the precise JS bundle contents of that APK.

## P0 — Capture-form choice cards

### Confirmed findings

- The reproduced screen is `NurseIncidentCaptureScreen`, reached as stack route `incidentCapture` from the nurse first-aid flow (`src/navigation/AppNavigator.tsx:214`; `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx`).
- Choice sections are rendered at `NurseIncidentCaptureScreen.tsx:233-250,313-320`. The screen passes translated `title` text to `AesOptionCard`; values and keys are explicitly mapped.
- FR, EN, and Arabic strings exist for the choice labels (for example `src/localization/index.ts:1301-1325,2418-2442,3535-3559`). No source conditional suppresses unselected radio titles.
- The card title uses `AppText` with `aesThemeColors.textPrimary`; the theme palette resolves to dark text on light surfaces and light text on dark surfaces. The radio indicator is separate. Disabled-card opacity is not enabled by these calls (`AesOptionCard.tsx:51-69,140-160,190-239`; `src/theme/useAesThemePalette.ts:24-44`).
- No fixed card height, min/max height, width, or flex-basis is set in `AesOptionCard`. Its content column has `flex: 1`; the title row wraps. The capture screen's options parent is a horizontal `flexWrap: 'wrap'` row with only a gap (`NurseIncidentCaptureScreen.tsx:242-250,363`; `AesOptionCard.tsx:178-207`).
- `AesFormControl` places the label and child in normal flow with a gap; the capture screen's scroll content also uses normal flow (`src/components/saved/AesFormControl.tsx:18-61`; `NurseIncidentCaptureScreen.tsx:276-297,357-364`). No absolute positioning is present in this path.
- The declaration workflow is a separate route (`newDeclaration`). Its `DeclarationFormScreen` uses a vertical `optionsList` for its option cards and `AesScreenContainer`; it is not the E2 capture screenshot (`src/navigation/AppNavigator.tsx:186-190`; `DeclarationFormScreen.tsx:1100-1180,1560-1590`).

### Capture surface inventory

- Screen root: `SafeAreaView` with top/right/bottom/left edges; its child `ScrollView` owns the content flow (`NurseIncidentCaptureScreen.tsx:276-297`).
- Scroll content: 20-point padding, 16-point gaps, and 36-point bottom padding; no absolute or overlay positioning (`NurseIncidentCaptureScreen.tsx:357-364`).
- Section heading: `AesFormControl` renders a label row followed by its option group; each section is required (`NurseIncidentCaptureScreen.tsx:241-250`; `AesFormControl.tsx:18-61`).
- Choice direction: `getLayoutRowDirection(direction)` switches the flex row for RTL; `flexWrap` stays enabled (`NurseIncidentCaptureScreen.tsx:242,363`).
- Choice card geometry: `AesOptionCard` supplies padding, border, vertical margin, and row internals, but no outer width or height bounds (`AesOptionCard.tsx:178-207`).
- Card content: the 22-point radio slot precedes a `flex: 1` text column; title text is in a wrapping title row (`AesOptionCard.tsx:102-160,200-239`).
- Label presentation: title typography is 16 points with the app heading role; text uses the theme's primary foreground, not a transparent or surface-matching color (`AesOptionCard.tsx:230-239`; `AppText.tsx:39-96`).
- Theme modes: light and dark palette values are paired for card surfaces and text; no mode-specific label hiding exists (`tokens/colors.ts`; `useAesThemePalette.ts:24-44`).
- Localization: each configured value has a key in the relevant mapping; FR/EN/AR translations are present for representative labels (`NurseIncidentCaptureScreen.tsx:32-68`; `localization/index.ts:1301-1325,2418-2442,3535-3559`).
- Existing test gap: capture tests press test IDs and verify persistence, while their Arabic case checks date text and time direction only (`nurse-phase2.test.tsx:156-180,220-242`).

### Root cause assessment

- **Confirmed symptom:** the E2 capture layout is unusable, and the supplied screenshot corroborates the report.
- **Strongest source-level cause (partially confirmed):** sizing is under-constrained for a horizontal wrapping grid. Cards have no width/flex-basis, while their content column and title are allowed to shrink/wrap. On a narrow allocated width, labels can wrap into tall cards; wrapped rows then consume abnormal space. The E2 image is consistent with that failure mode.
- **Not proven from available artifacts:** the exact Yoga-computed dimensions and why the next section heading paints across a card row. The source has no explicit overlap/absolute-position rule; exact APK bundle provenance and runtime layout measurements are unavailable. Treat the row sizing as the leading cause, not a fully measured proof of every overlap.
- Label color, empty translation values, and an intentional hidden-label branch are not supported by source evidence. Text is supplied and uses contrasting theme colors. An Android font/text measurement interaction remains a secondary possibility, not the leading cause.
- The same unsized row implementation is deterministic source layout, not evidence that the emulator alone caused it. Only one AVD was tested; viewport, font scale, Android/Yoga version, and locale can change severity.
- E2 did not document capture-form screenshots in FR or Arabic. Although translations and RTL direction are implemented, visual wrap/overlap in those locales remains unverified.
- In the screenshot, the green radio is visible while the title text is not; that rules out a completely missing card subtree but does not establish whether the title is clipped, wrapped outside the visible card region, or separately mismeasured.
- The heading-over-card symptom is more severe than a long card alone. No local `position: 'absolute'`, negative margin, or fixed card height explains it directly; capture runtime bounds are needed to distinguish Yoga row-height reporting from artifact/source mismatch.
- The exposure choice group uses the same horizontal-wrap helper as the anatomical, mechanism, activity, and source-context groups, so one correction to that helper can address all five groups.

### Ownership, related changes, and risks

- Local to the nurse incident capture's `renderChoices` row and shared `AesOptionCard` sizing contract; `AesFormControl` does not position headings over cards.
- The E2 report documents A2 safe-area wrapping and motion/tactile changes. Safe-area edges affect the available viewport, not card width rules. Current press feedback is a small scale transform (`src/hooks/usePressFeedback.ts:5-28`), not a persistent height/width setting; it is unlikely to explain the unpressed screenshot. E2's dirty-tree limitation prevents asserting exact APK source revision.
- Changing the shared `AesOptionCard` layout can affect declaration, coordination, and other option-card workflows. Prefer correcting the capture choice-group layout first or verify every shared consumer before changing the shared component.
- A grid may reintroduce the defect with longer Arabic/FR strings, larger system font scaling, or narrower widths if its basis is not constrained.
- A shared-card change may alter tap target size and scanability in non-capture workflows; preserve the radio hit area and selected-state styling.

### Minimal proposed correction and regression coverage

- Render capture choices as a vertical, full-width list (one card per row), or use a deliberately bounded grid with tested `flexBasis`/width and text wrapping. The vertical list is the smallest low-risk choice for long FR/Arabic labels and small screens; avoid fixed card heights.
- Add focused capture tests asserting every configured option has non-empty visible text and an accessible name in FR, EN, and Arabic, and that selection still updates the intended field. Existing `nurse-phase2.test.tsx:156-180` verifies selection/persistence but does not assert option labels or layout.
- Add Android layout/E2E or screenshot regression coverage for card bounds, label visibility, and section-heading non-overlap; JS tree tests alone cannot establish Yoga geometry.
- The text regression should assert the exact translated title rendered for every configured choice, not just an accessible test ID on its touch target.
- The geometry regression should compare each card's measured bounds with the preceding section heading and next heading, and assert that option labels lie within their own card bounds.
- Exercise both an unselected and selected card; the screenshot is an unselected-state defect, while selection must not introduce a new visual regression.
- After an authorized fix, check portrait at the E2 viewport and a narrow phone width, default and enlarged font scale, scroll through every section, select each category, open/dismiss the IME, and verify save/care actions remain reachable.
- Repeat visual checks in light/dark themes and in FR/EN/Arabic with RTL enabled. Confirm card labels remain readable, no horizontal overflow or overlapping headings, and selection/accessibility state is clear. Do not count this report as an E2 acceptance rerun.

## P1 — Status-bar icon contrast

### Confirmed findings and root cause

- E2 directly records white icons on light Access, workspace, and capture backgrounds; the Access screenshot corroborates low contrast.
- Root owner `App.tsx:56-59` selects `light-content` in dark theme and `dark-content` in light theme. This root setting is correct for the reported light canvas.
- `SplashScreen.tsx:63,70` separately sets a hard-coded `light-content` status bar. Its normal proceed path calls `navigation.navigate('aesAccess')`, not `replace`; the splash remains in the stack beneath subsequent routes. A mounted screen-level `StatusBar` can override the root status-bar entry, explaining persistent white icons across Access/workspace/capture.
- The affected Access and incident-capture screens do not declare their own `StatusBar`; capture uses `SafeAreaView` directly (`NurseIncidentCaptureScreen.tsx:276-297`). Workspace uses the tab route. `AesScreenContainer.tsx:48-51` is a second, theme-aware status-bar owner for screens that use it, including the separate declaration form.
- `AppNavigator` starts at `aesSplash` and registers Access and `incidentCapture` in the same native stack (`AppNavigator.tsx:126,152-154,214-216`); ordinary `navigate` leaves the previous route available for Back.
- `AesScreenContainer` computes its icon style from `isDark` unless an explicit prop is provided; it does not explain the white icons on Access or direct incident capture (`AesScreenContainer.tsx:30-51`).
- The E2 inset report says the root safe-area provider is singular and no explicit app-level edge-to-edge policy was added. Insets protect content but do not select status-icon brightness (`SANAD_MOTION_TACTILE_BATCH_A2_EDGE_TO_EDGE_INSETS_REPORT.md`, baseline section).
- Android `MainActivity` has no explicit system-bar appearance override; `styles.xml` only sets a transparent window background. The manifest uses `adjustResize`; app target SDK is 35. E2 observed Android 16/API 36. This is not evidence that the emulator alone caused the icon mismatch; the conflicting React Native owners explain it.
- The finding is shared across routes while the splash-level entry remains mounted, but declaration-form routes using the theme-aware `AesScreenContainer` may supersede it. E2's “form” observation is specifically the nurse incident capture.

### Minimal proposed correction, risks, and checks

- Make `App.tsx` the single status-bar appearance owner: remove the splash's hard-coded `StatusBar` (or, as a narrower interim correction, make it theme-aware). Keep any unavoidable screen-specific owner synchronized with the same theme policy; avoid native XML overrides as a competing owner.
- Regression risk: removing the splash override may change the intended splash appearance if its artwork requires light icons. Check splash light/dark contrast and ensure route changes restore the correct bar style, including back navigation.
- Add a focused test for light/dark root bar style and a navigation regression for Splash → Access → workspace → incident capture → back, asserting no stale `light-content` override.
- Include navigation from the splash to the declaration form in the same status-bar regression, because `AesScreenContainer` is a second owner that should agree with the root theme.
- Status-bar icon brightness and status-bar background/inset behavior are separate assertions; SDK 35+ edge-to-edge can make the background transparent even when icon brightness is correct.
- Verify system-bar appearance after both forward navigation and Android Back; the stale screen-level entry can remain until its owning route is actually removed.
- After an authorized fix, verify icon contrast on Access, workspace, incident capture, and declaration form in light and dark themes on Android API 35+ with gesture and three-button navigation. Check route transitions, splash, status-bar background/insets, and return navigation; do not infer navigation-bar appearance from status-bar checks.

## Required final disposition

- Capture-form diagnosis: **PARTIALLY CONFIRMED** — failure is reproduced; unconstrained wrapped-card sizing is the leading source cause, but exact runtime geometry/overlap mechanics are not proven.
- Status-bar diagnosis: **CONFIRMED** — E2 contrast failure aligns with a hard-coded splash `light-content` owner overriding the otherwise theme-correct root owner across stacked routes.
- Recommended minimal remediation scope: replace the capture choices' unconstrained horizontal wrap with a tested full-width vertical list; remove or theme-align the splash status-bar override and centralize appearance ownership.
- Exact tests and emulator checks required afterward: localized option/accessibility assertions plus Android geometry/screenshot regression; light/dark route-transition status-bar regression; runtime checks listed above across narrow/default/enlarged layouts and API 35+ navigation modes.
- Repository preservation confirmation: opening checkout was clean at `6613859`; no existing source, test, dependency, manifest, Gradle, emulator, index, or history state was changed. Only this requested report is newly untracked; no build, install, test run, stage, commit, fetch, reset, clean, stash, or branch switch was performed.
