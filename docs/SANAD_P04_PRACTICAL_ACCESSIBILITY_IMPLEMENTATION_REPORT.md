# SANAD P04 — Practical Accessibility Foundations

**Disposition:** P04 source-level implementation is complete. Native/device accessibility acceptance remains pending; no device, TalkBack, or 200% scaling acceptance is claimed.

## Research materials consulted

- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- Relevant Programme II and III accessibility, bilingual, nursing-needs, and technical-audit reports.
- `docs/SANAD_DESIGN_SYSTEM.md`
- `docs/AES_GUARDIAN_PHASE2E1_1_THEME_FOUNDATION_REPORT.md`
- `docs/SANAD_PHASE4_BATCH1C_R_DARK_THEME_REMEDIATION_REPORT.md`
- `docs/SANAD_GLOBAL_DESIGN_SYSTEM_AND_UI_ACCEPTANCE_REPORT.md`
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md`
- Existing RTL, touch-target, dark-theme, keyboard, Academy, and visual interaction reports.

Programme I remains absent and was not reconstructed.

The approved P04 decision is scoped to practical touch targets, contrast, meaningful interactive labels, Arabic RTL/directional behavior, and shared `AppText` font-scaling control. It explicitly excludes VoiceOver, TalkBack, screen-reader navigation testing, 200% text scaling, a separate high-contrast theme, an accessibility settings screen, broad redesign, clinical changes, P10, and unrelated catalogue features.

P04 was reconciled with P03 and P05: P04 uses P03 semantic theme tokens, preserves P03 System/Light/Dark switching, and leaves P05 native-keyboard behavior and workflows unchanged.

## Live repository baseline

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- React Native 0.76.9 / React 18.3.1 / Reanimated 3.18.2
- Existing P03 theme provider and P05 keyboard-controller integration were present and retained.
- No Android device or emulator was attached.
- No APK build or installation was performed.
- No Android/Gradle file was generated, deleted, or regenerated.
- No database, migration, route, declaration field, nurse workflow, clinical content, or P10 demo feature was changed.

Before P04, the worktree was already heavily modified and untracked. P04 edits were confined to shared typography/buttons/header/components and representative Academy/declaration controls. Existing user-owned and generated work was preserved.

## Approved P04 implementation

### Shared typography

`AppText` now sets `allowFontScaling={false}` on the shared native `Text` element. The value is applied after caller props, preventing per-call `allowFontScaling` or inherited text scaling from re-enabling system font scaling through shared SANAD text. Existing locale-aware font families and typography roles remain unchanged.

The PFE limitation is documented: dynamic 200% OS font scaling is deliberately not supported as a P04 acceptance requirement. This batch implements the approved fixed-text behavior only.

### Touch targets

The following actual corrections were implemented:

- `AppButton` small variant now uses the existing `spacing.minTouchTarget` value of 48dp instead of 36dp.
- `AppHeader` back affordance now uses a 48x48dp interactive area.
- Existing shared alert close affordance now uses 48x48dp.
- Shared AesCalendar weekday labels are now 48dp row targets; the calendar day/navigation controls already use 48dp minimum dimensions.
- Constructed-recall reveal/retry actions now use 48dp minimum height.
- Academy progress lesson rows now use 48dp minimum height.
- Academy landing preview exit/open affordances now use at least 48dp height.
- `LiquidGlassNavigation` retains 56dp item height and 48dp minimum width.
- Existing `AesButton`, `AesPagination`, P05 toolbar, and P03 profile controls already enforce 48dp minimums and remain preserved.

Visual-only indicators, radio dots, status badges, timeline dots, icon circles, and progress markers are not converted into touch targets.

### Contrast

P04 uses the P03 light/dark token values rather than adding a separate palette. Automated contrast coverage verifies:

- Primary text against main background.
- Secondary text against main background.
- Primary-button foreground against primary button background.
- Semantic danger text against card/surface.

Light/dark tokens and the existing semantic AES banners/status adapter remain the source of truth. No known P04 contrast correction required replacing the SANAD green identity or introducing a high-contrast mode.

`AesToast`, `AesConfirmDialog`, `AesDatePicker`, status badges, banners, navigation, and the P05 toolbar continue to consume P03 theme tokens. Neutral modal backdrops and elevation shadows are deliberately not color-inverted.

### Interactive labels

Shared buttons derive meaningful labels from their titles or accept explicit localized labels. Shared header back controls use `navigation.back`. Liquid navigation uses the supplied localized tab label and state. P05 toolbar controls retain localized Previous/Next/Done labels and hints. Decorative icons remain marked decorative in the shared icon API.

No decorative text or visual element was given an unnecessary interactive label.

### RTL and directional behavior

The existing layout-direction helpers remain authoritative. P04 did not change application RTL architecture:

- Back/forward and pagination controls resolve their directional icon from Arabic RTL context.
- Bottom navigation reverses physical item order in RTL.
- Shared action buttons use logical RTL row direction.
- P05 toolbar navigation uses existing directional arrows.
- The SANAD logo and educational imagery are not mirrored.
- Arabic text/input alignment and mixed-script handling continue through existing locale utilities.

## Actual area coverage

| Area | P04 source audit/correction |
|---|---|
| Shared text/button/header/card/input/icon | Shared scaling, small-button, header, alert, input-height, and icon-card behavior audited. |
| Navigation | 48dp stack back control, 48dp-tab minimum, directional RTL icons and labels retained. |
| P03 profile/settings | Three localized 48dp appearance controls retained and covered. |
| Declaration/nurse workflows | Existing P05/P03 layouts preserved; form header and relevant shared controls audited. |
| Clinician/OH/prevention/surveillance | Shared P03/AES controls and 48dp component contracts retained. |
| Academy | Constructed recall, progress lesson rows, landing preview controls, search/glossary and lesson surfaces reviewed. |
| Help/glossary/profile | Existing 48dp card/search/settings controls retained. |
| Forms/modals/date pickers/toasts | Shared 48dp input/button contracts, neutral dialog overlays, and semantic theme colors reviewed. |
| P05 toolbar | Existing 48dp SANAD Previous/Next/Done controls and localized accessible labels retained. |

## Remaining P04 limitations

- Native touch geometry and physical 48dp tap-hit acceptance were not device-verified.
- VoiceOver and TalkBack were not tested and remain explicitly out of scope.
- 200% text scaling was not enabled or accepted.
- The app intentionally disables shared `AppText` font scaling; layouts should be reassessed only in future batches through approved device visual acceptance, not by reopening P04 into global 200% scaling.
- The historical partial-RTL/localization notice and unrelated mixed-language copy remain outside P04 scope.
- No separate high-contrast theme or font-size system was introduced.

## Testing

Baseline before P04:

| Check | Result |
|---|---|
| Full Jest | 91 suites / 1,749 tests passed |
| Focused P03/theme baseline | 5 suites / 35 tests passed |
| TypeScript | Passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

Final P04 verification:

| Check | Result |
|---|---|
| Full Jest | 92 suites / 1,753 tests passed |
| Focused P04 suite | `src/components/__tests__/practical-accessibility.test.tsx` passed |
| P04/navigation/theme/RTL focused set | 6 suites / 114 tests passed |
| TypeScript | `npm run typecheck` passed |
| ESLint | 0 errors / 376 warnings |
| `git diff --check` | Passed |
| Android devices | No devices/emulator attached |

The P04 regression suite covers:

- Shared `AppText.allowFontScaling === false`
- Small `AppButton` 48dp minimum height
- Light/dark primary, secondary, danger contrast thresholds
- Localized accessible labels
- 48dp appearance controls
- RTL typography and directional navigation behavior

Automated tests verify source behavior and styles; they do not prove native accessibility rendering or physical tap comfort.

## Baseline versus final failures

No baseline or final Jest failures remain. No baseline or final TypeScript failures remain. No lint errors remain. ESLint warning count remained 376.

The focused P04 set and complete Jest suite pass after the implementation.

## Native/device verification limitations

No APK was built or installed and no device was attached. P04 cannot claim:

- Native OS text-scaling behavior
- Physical tap target comfort
- TalkBack or screen-reader traversal
- VoiceOver or screen-reader behavior
- Device-level RTL visual alignment
- P05 keyboard toolbar touch geometry

These exclusions must remain outside P04 acceptance.

## Files changed

- `src/components/AppText.tsx`
- `src/components/AppButton.tsx`
- `src/components/AppHeader.tsx`
- `src/components/saved/Alert.tsx`
- `src/components/saved/AesCalendar.tsx`
- `src/components/__tests__/practical-accessibility.test.tsx`
- `src/navigation/LiquidGlassNavigation.tsx`
- `src/features/academy/activities/ConstructedRecallActivityRenderer.tsx`
- `src/features/academy/screens/AcademyProgressScreen.tsx`
- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`

No staged, committed, pushed, fetched, pulled, reset, cleaned, stashed, branch-switched, or discarded work occurred.

## Preservation check

Repository identity remained unchanged:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`

Existing P03 and P05 source, P03/P05 reports, untracked documentation, generated files, and Android/Gradle cache files were preserved. No APK or Android/Gradle artifact was created or modified by P04.

## Recommended next step

Perform an authorized Android visual/touch acceptance run if a device or emulator becomes available, limited to P04's approved scope: 48dp targets, P03 light/dark contrast, localized labels, RTL directional placement, P05 toolbar targets, and representative forms/modals/Academy screens.

Do not expand the run into TalkBack, VoiceOver, 200% font scaling, or a high-contrast theme.
