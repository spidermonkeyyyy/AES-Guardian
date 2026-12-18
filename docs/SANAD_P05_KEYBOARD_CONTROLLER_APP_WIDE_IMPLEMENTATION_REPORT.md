# SANAD P05 — App-Wide Keyboard Controller Implementation Report

**Disposition:** Source-level implementation is complete. Native/device acceptance is pending; this is not a claim of full device acceptance.

## Research and evidence consulted

- Programme IV master research and the Academy A1–A40 compendium:
  `docs/research/SANAD_Programme_IV_Master_Research_Report.md` and
  `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`.
- Master synthesis and governance records:
  `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`,
  `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`,
  `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`,
  `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`,
  `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`,
  `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`, and
  `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`.
- Relevant Programme II/III materials, including the React Native architecture/offline implementation batch, the integrated specification, nursing needs, bilingual medical-content validation, and integrated technical/product audit.
- Prior P05 and workflow evidence:
  `docs/SANAD_P05_KEYBOARD_AND_INPUT_RELIABILITY_IMPLEMENTATION_REPORT.md`,
  `docs/SANAD_WAVE_3_CONSOLIDATED.md`,
  `docs/SANAD_WAVE_3_FINAL_HANDOFF.md`,
  `docs/SANAD_WAVE_4_MASTER_REPORT.md`,
  `docs/SANAD_WAVE_4_FINAL_HANDOFF.md`, and Wave 3 A–I and Wave 4 A–I audits.
- Keyboard/device evidence:
  `docs/SANAD_VISUAL_INTERACTION_BATCH_E10_KEYBOARD_AND_CARE_NAVIGATION.md`,
  `E11_ANDROID_REACCEPTANCE.md`,
  `E12_KEYBOARD_GEOMETRY_AND_NAVIGATION.md`,
  `E20_ISOLATED_CLINICIAN_ANDROID_ACCEPTANCE.md`, and
  `docs/workflow screenshots and testing/SANAD_END_TO_END_WORKFLOW_TEST_REPORT.md`, including the E21 observation and the explicitly unexecuted Wave 4 acceptance addendum.
- The supplied RNUI recording and `Solarin-Johnson/my-app` source were inspected. That project demonstrates a separate custom-keyboard UI; it is not functionality supplied by `react-native-keyboard-controller`. SANAD retains the operating-system keyboard.
- Programme I was confirmed absent in the repository inventory and was not reconstructed.

## Live repository baseline and preservation

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35` (unchanged)
- Stack verified from the live repository: React Native 0.76.9, React 18.3.1, TypeScript, Reanimated 3.18.2, npm with `package-lock.json`, and legacy architecture (`newArchEnabled=false`). Android is configured with min SDK 24 and target SDK 35. No `ios/` project is present.
- Before this work, the worktree already contained 301 modified/untracked status entries, including seven modified `android/.gradle/` cache paths. No staged or deleted paths were reported. The existing changes, including those generated/cache paths, were preserved; no reset, cleanup, branch operation, staging, commit, or file deletion was performed.
- The declaration and nurse capture changes from the prior P05 implementation were reviewed in place and retained. No database schema, migration, clinical rule, route, ownership, or workflow lifecycle changes were made in this batch.

## Library assessment and native integration

The exact-pinned dependency is `react-native-keyboard-controller@1.14.5`. Its package metadata specifies MIT licensing, React Native/React peer ranges of `*`, Reanimated `>=3.0.0`, and a `react-native-is-edge-to-edge` dependency. The package's own development stack uses React Native 0.76.2 and Reanimated 3.16.1, compatible with the live project's 0.76.9 and 3.18.2. Its documentation supports the legacy architecture; this project uses that architecture. The package Android minimum is SDK 16 (below the app's SDK 24); its podspec minimum is iOS 11, though there is no iOS project here.

`npx react-native config` recognized the package's Android native module/package and iOS podspec for autolinking. The library detects edge-to-edge through its `react-native-is-edge-to-edge` dependency. Version 1.14.5's provider API has no keyboard-preload prop and its provider does not preload the keyboard; no preload behavior or launch keyboard flash was introduced. These findings establish source/configuration compatibility, not a successful native compile or runtime integration.

No Android/Gradle project configuration was edited or generated, and no APK was built, installed, or removed. `npm install --save-exact` changed only the package manifest and lockfile for this dependency. npm reported 65 dependency-tree audit advisories (50 moderate, 13 high, 2 critical); no audit remediation was attempted, and those notices were not attributed to this package.

Official references:

- [Keyboard Controller repository](https://github.com/kirillzyusko/react-native-keyboard-controller)
- [Keyboard Controller documentation](https://kirillzyusko.github.io/react-native-keyboard-controller/)
- [Supplied RNUI recording](https://www.rnui.dev/recording/01M4NPZHSSJ4C5EFEARD0V2KHW)
- [Supplied RNUI source](https://github.com/Solarin-Johnson/my-app)

## Implementation and input coverage

`KeyboardProvider` now wraps the app once at the root. `SanadKeyboardToolbar` is mounted alongside the navigator inside the existing theme, locale, safe-area, and toast providers. It uses the library's `KeyboardToolbar` default field-order navigation and dismissal actions, with SANAD-rendered Previous/Next/Done controls. The app does not replace the keyboard or its keys.

The toolbar obtains colors from `ThemeContext`; both toolbar light/dark palette slots receive the active SANAD tokens so system appearance and the currently selected app theme do not create mismatched surfaces. Controls have 48dp minimum targets, ripple/pressed feedback, disabled states, and localized accessible labels/hints. French, English, and Arabic strings were added. Arabic arrows use the existing layout-direction helpers; field order remains the package's logical focus order. Keyboard background/key colors are not overridden.

The live source scan covered shared `AppTextInput`/`AppInput`, direct React Native `TextInput`, the editable `AesDatePicker`, `AesSearchBar`, search inputs, and Academy constructed-recall input. Coverage and strategy:

| Surface | Keyboard strategy |
|---|---|
| Declaration wizard and nurse incident capture | Retain their separate, already-hardened P05 scrolling/keyboard geometry, date/time semantics, save behavior, and form ownership. The global toolbar applies without replacing these layouts. |
| Admin review, correction response, OH follow-up, prevention action create/detail, and surveillance dashboard | Opt their existing long form containers into the shared `KeyboardAwareScrollView` branch. Drag dismissal and handled taps are retained. |
| Clinician care-plan detail/private note | Use `KeyboardAwareScrollView` for the detail form; the read-only queue remains a regular `ScrollView`. |
| Academy lesson reader/constructed recall | Use `KeyboardAwareScrollView` around the existing lesson content and multiline recall input. |
| Academy search/glossary and Help glossary | Keep their existing single-search-field layout, but make result/content scrolling dismiss on drag and allow handled taps while the keyboard is open. |
| Declaration-list and prevention-register search (`AesSearchBar`) | The global toolbar applies. The declaration results `FlatList` and prevention-register's shared scroll container support handled taps and drag-to-dismiss; no nested scroll wrapper was introduced. |
| Dialogs, date-picker calendar, authentication/demo selection, and settings | No additional embedded runtime text-input surfaces were found in the source scan. The calendar is a native date-selection surface, not a text input. |

`AppInput` exists as a shared wrapper but no runtime screen use was found. Other direct input types, formats, and return-key settings were left unchanged. The declaration and nurse capture workflows remain distinct:
`newDeclaration` → `DeclarationFormScreen` → `aes_declarations`, and
`incidentCapture` → `NurseIncidentCaptureScreen` → `nurse_incidents`.

## E21 and device acceptance

E21 is one historical Android 16/API 36 observation on an E20 build: the nurse time field was tapped and no visible keyboard was reported. It did not establish repeatability, type a time, or verify saving. The current implementation does not change the time field's keyboard type, focus configuration, or native input behavior. A keyboard controller can coordinate layout/events but cannot guarantee that an operating-system IME appears. **E21 remains unresolved; this report does not claim it is fixed or currently reproducible.**

`adb devices -l` returned no attached devices. Therefore Android IME visibility, keyboard animation/geometry, short-screen behavior, toolbar focus movement and Done dismissal, numeric-keypad behavior, modal behavior, and live FR/AR RTL appearance remain unverified. No iOS project is available. Eventual device acceptance should repeat E21 on an already-authorized installed build and cover the declaration footer/calendar, nurse time/circumstances fields, long-form scrolling, toolbar navigation, numeric keypad, and FR/AR layout. No build or installation is authorized or claimed here.

## Verification and baseline comparison

| Check | Baseline | Final |
|---|---|---|
| Full Jest | 89 suites / 1,739 tests passed | 91 suites / 1,747 tests passed |
| Focused keyboard/workflow/search tests | Existing targeted baseline: 6 suites / 97 tests passed | 8 suites / 187 tests passed |
| TypeScript | Passed | `npm run typecheck` passed |
| ESLint | 0 errors / 377 warnings | 0 errors / 377 warnings |
| `git diff --check` | — | Passed; Git emitted only its existing LF→CRLF working-copy notice for `prevention-overview-ui.test.tsx` |
| React Native native config | — | `npx react-native config` recognized the package's Android and iOS autolinking metadata |

The added Jest coverage checks provider rendering, toolbar localization/accessibility, disabled controls, SANAD light/dark theme colors, RTL arrows, and keyboard-aware scroll/tap-dismiss configuration. Existing declaration, nurse, Academy, and Help/Glossary suites also pass. Jest mocks native keyboard-controller primitives, so these checks do not prove native focus transfer, IME behavior, or animation. There were no baseline or final Jest/typecheck/lint errors; the 377 lint warnings match the established baseline.

## Files changed by this implementation

Some listed source and test files were already dirty before this batch; changes were integrated without replacing their unrelated content.

- `App.tsx`
- `App.test.tsx`
- `jest.setup.js`
- `package.json`
- `package-lock.json`
- `src/components/keyboard/SanadKeyboardToolbar.tsx`
- `src/components/keyboard/__tests__/SanadKeyboardToolbar.test.tsx`
- `src/localization/index.ts`
- `src/features/aes-guardian/components/AesScreenContainer.tsx`
- `src/features/aes-guardian/components/__tests__/AesScreenContainer.keyboard.test.tsx`
- `src/features/aes-guardian/screens/DeclarationListScreen.tsx`
- `src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx`
- `src/features/aes-guardian/screens/AdminReviewActionScreen.tsx`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
- `src/features/aes-guardian/screens/CorrectionResponseScreen.tsx`
- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
- `src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx`
- `src/features/aes-guardian/screens/PreventionActionCreateScreen.tsx`
- `src/features/aes-guardian/screens/PreventionActionDetailScreen.tsx`
- `src/features/aes-guardian/screens/SurveillanceDashboardScreen.tsx`
- `src/features/academy/screens/AcademyLessonReaderScreen.tsx`
- `src/features/academy/screens/AcademySearchScreen.tsx`
- `src/features/academy/screens/AcademyGlossaryScreen.tsx`
- `src/features/academy/screens/__tests__/academy-screens.test.tsx`
- `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md` (this report)

No unrelated dirty or untracked work was deleted, reverted, staged, or committed. The seven pre-existing modified Android Gradle-cache paths remain present. No schema, migration, generated Android/Gradle configuration, logo, or application identity files were changed by this implementation.

## Handoff

The compatible dependency, root provider, localized SANAD toolbar, and selective input-scroll integration are source-level complete, and automated checks pass at the recorded baseline. P05 is **not fully device-accepted**. The next step is focused acceptance on an already-authorized device/emulator, especially E21 nurse time-field IME visibility; keep that observation unresolved until reproduced and verified. Do not start another feature batch before recording that acceptance.
