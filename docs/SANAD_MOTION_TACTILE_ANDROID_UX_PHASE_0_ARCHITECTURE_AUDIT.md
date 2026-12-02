# SANAD Motion, Tactile and Android UX - Phase 0 Architecture Audit

**Audit date:** 2026-12-01

## 1. Repository baseline and exact Git status

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- HEAD subject: `feat(aes-guardian): complete theme migration, RTL/multilingual localization, and durable CAPA workflow`
- Pre-audit raw `git status --porcelain=v1` status-line count: **621**
- Tracked modified paths: **96**
- Tracked deleted paths: **1**
- Untracked paths: **524**
- Staged paths: **0**
- Final repository status after this report: **622 raw status lines**
- Final tracked modified: **96**
- Final tracked deleted: **1**
- Final untracked: **525**
- Final staged: **0**

The repository was already substantially dirty. The pre-existing tracked modifications, deleted paths and untracked files were preserved. No source file, report, lockfile, package configuration or Android configuration was modified during this audit.

## 2. Installed dependency inventory

### Verified application versions

| Package | Declared | Installed/lockfile |
|---|---:|---:|
| React Native | `0.76.9` | `0.76.9` |
| React | `18.3.1` | `18.3.1` |
| Reanimated | `^3.16.1` | `3.19.5` |
| Gesture Handler | `^2.20.2` | `2.32.0` |
| React Native Screens | `^3.34.0` | `3.37.0` |
| Safe Area Context | `^4.11.0` | `4.14.1` |
| React Navigation native | `^6.1.18` | `6.1.18` |
| Native stack | `^3.10.2` | `6.11.0` |
| Bottom tabs | `^6.6.0` | `6.6.1` |
| UI Kitten components | `6.2.1` | `6.2.1` |
| Eva | `6.2.1` | `6.2.1` |
| React Native SVG | `15.12.1` | `15.12.1` |

The actual lockfile is npm `package-lock.json`, lockfile version 3. The project is using npm; no Yarn or pnpm lockfile was found.

The dependency tree shows no haptic package installed:

- `react-native-haptic-feedback`: absent
- `expo-haptics`: absent
- `@mhpdev/react-native-haptics`: absent
- React Native `Vibration` API: available in the framework, but there is no SANAD source usage or matching `VIBRATE` manifest permission

### Android/toolchain versions

| Setting | Verified value |
|---|---|
| Application package | `com.sanad` |
| Min SDK | 24 |
| Compile SDK | 35 |
| Target SDK | 35 |
| Build tools | 35.0.0 |
| Android Gradle Plugin | 8.6.0 |
| Gradle wrapper | 8.11.1 |
| Kotlin | 1.9.25 |
| New Architecture | disabled (`newArchEnabled=false`) |
| JavaScript engine | Hermes |
| AndroidX Jetifier | disabled |

The application package and Android identity match the provided context.

Historical workspace evidence shows AVD `l3andalib_2`, but this audit did not launch an emulator and could not verify the live current device state. The repository has historical evidence for this AVD and Android 16/API 36 runtime, not current live-device evidence.

## 3. Existing navigation and transition architecture

SANAD uses `@react-navigation/native` 6 and `@react-navigation/native-stack` 6.11 inside `NavigationContainer`. The native stack supplies push/pop and Android platform transitions. It is the appropriate active navigation foundation.

Verified route behavior:

- The native stack starts at `aesSplash`.
- The welcome/entrance routes are separate and remain out of scope.
- Academy routes are public and guest navigation is guarded by a route-access inventory.
- Nurse routes are role-conditional.
- Declaration, detail, care, follow-up and notification routes use normal native stack `navigate`/`goBack`.
- Declaration wizard navigation is custom step navigation, not a separate native route step.
- The bottom tab navigator is React Navigation bottom-tabs, with a custom `LiquidGlassNavigation` tab bar.
- No custom native-stack `animation` or `presentation` option is currently configured.
- No navigation reset or broad route reset was found in the current active stack beyond guest Academy boundary enforcement.
- Native back behavior is supplemented locally inside the declaration wizard and follow-up form.

The native stack is already the lowest-risk transition foundation. Additional JavaScript custom transitions would add state and gesture risk and are not required for a premium Android pass.

## 4. Existing animation and gesture foundations

### Reanimated usage

Reanimated 3.19.5 is used for:

- Liquid-glass tab indicator spring movement.
- Per-tab/section icon micro-interactions.
- Toast `FadeInUp`/`FadeOutUp`.
- Confirmation-dialog icon and entry/exit motion.
- Progress indicators and progress cards.
- Circle-progress timing.
- Existing animated icon primitives.
- Reduced-motion branches using `useReducedMotion`.

The existing motion implementations use:

- `withSpring`
- `withTiming`
- `withRepeat`
- `withSequence`
- `FadeIn`/`FadeOut`
- `useAnimatedStyle`
- Shared values

There are tested reduced-motion paths for the tab navigator, confirmation dialog, toast and animated icons.

### Gesture Handler

Gesture Handler 2.32.0 is declared and installed, but no `GestureHandlerRootView`, `GestureDetector`, or `Gesture` API usage was found in the `src` tree. It is not currently a SANAD interaction foundation in application code.

Native stack gestures remain platform/React Navigation behavior rather than custom Gesture Handler code.

### Reusable components

Reusable and already motion-aware:

- `AesButton`
- `AesScreenHeader`
- `AesConfirmDialog`
- `AesToast`
- `AesCalendar`
- `AesDatePicker`
- `ProgressIndicator`
- `AnimatedProgressCard`
- `CircleProgress`
- `AnimatedAppIcon`
- `LiquidGlassNavigation`

These should be the only shared surfaces considered for a measured motion pass.

## 5. Reanimated compatibility findings

### Verified installed compatibility

The project is:

- React Native `0.76.9`
- Legacy architecture, `newArchEnabled=false`
- Reanimated `3.19.5`

The official Reanimated compatibility table says:

- Reanimated 3.18.x supports React Native 0.76 on the Paper/legacy architecture.
- Reanimated 3.19.x does not list React Native 0.76 for Paper.
- Reanimated 3.19.x is listed for newer RN lines on legacy/Paper.
- Reanimated 3.18.2 is the latest patch found in the 3.18 line.
- Reanimated 3.x is no longer actively maintained.

Therefore, installed Reanimated 3.19.5 is outside the officially documented 0.76 legacy/Paper compatibility matrix.

### Reanimated 4

Verified official guidance:

- Reanimated 4 supports only the React Native New Architecture.
- Reanimated 4 migration requires `react-native-worklets`.
- Reanimated 4 changes the Reanimated 3 plugin import and some animation APIs.
- Reanimated 4.0/4.1 compatibility is centered on newer React Native releases, not RN 0.76.

The latest fetched npm metadata is Reanimated 4.8.0, with React Native peers 0.87-0.89. It is not compatible with the current project architecture.

### Conclusion

Do not enable New Architecture or upgrade React Native only to obtain Reanimated 4. For the current RN 0.76/legacy architecture:

1. Pin a 3.18-compatible patch line for implementation validation, preferably `3.18.2`, or
2. Keep 3.19.5 only after a native compatibility investigation proves it is safe on this exact app.

Reanimated 3.18.2 was fetched from npm and is compatible as a package peer, while its exact legacy RN support is confirmed by the official compatibility table.

## 6. Android edge-to-edge and inset assessment

### Current configuration

- `compileSdk=35`
- `targetSdk=35`
- `minSdk=24`
- Manifest `windowSoftInputMode="adjustResize"`
- MainActivity does not call `WindowCompat.enableEdgeToEdge`
- Theme is `Theme.AppCompat.DayNight.NoActionBar`
- No explicit status-bar or navigation-bar XML colors are configured
- No explicit cutout mode or inset resource is configured
- Safe Area Context is installed and used by the app root, liquid tab dock, toast provider and many screens
- `AesScreenContainer` uses `SafeAreaView` with top/left/right edges
- Liquid navigation adds `useSafeAreaInsets().bottom`
- `AesToastProvider` adds top safe-area inset

### Android 15/16 implications

Official Android guidance states edge-to-edge is automatically enforced for apps targeting API 35 or higher on Android 15+. System/status/navigation/different cutout and gesture insets must be handled.

The project is targetSdk 35, so this behavior applies.

The existing Safe Area Context and bottom/tab handling are useful, but:

- not every active screen necessarily applies bottom inset explicitly;
- native dialogs and modals should be checked on device;
- status-bar icon contrast remains split between React Native `StatusBar` components and native theme behavior;
- no native cutout-specific or system-gesture-specific padding was found;
- keyboard resize is declared through `adjustResize`, but physical keyboard behavior was not device-validated in this audit.

### Recommended approach

No additional edge-to-edge package is justified at this phase.

For the RN 0.76 native project, the safest future implementation is a small native adjustment:

- call AndroidX `WindowCompat.enableEdgeToEdge(window)` from `MainActivity` only if needed after runtime/API validation
- retain and extend `react-native-safe-area-context`
- retain `adjustResize`
- add bottom inset handling only where bottom controls are not already safe
- leave status-bar style on the existing React Native `StatusBar` component
- validate system bars, cutouts and 3-button/gesture navigation on API 35/36

## 7. Haptic technology comparison and recommendation

### Existing implementation

No haptic package or `Vibration` API call exists in application source. No `VIBRATE` permission exists in the manifest.

### Options

| Approach | Android coverage | System setting respect | Integration | Assessment |
|---|---|---|---|---|
| `react-native-haptic-feedback` 3.0.0 | API 23+, predefined/custom effects | Option defaults to respecting settings | RN >=0.71, auto-link | Preferred |
| React Native `Vibration` | Fixed patterns and durations | Less event-specific | Core API, no package | Rejected for premium haptics |
| `expo-haptics` | Android/iOS | Android system HapticFeedback APIs available | Requires Expo modules in a bare app | Rejected as architecture mismatch |
| `@mhpdev/react-native-haptics` | Android/iOS, TurboModule | Not central/current verification needed | New Architecture only | Rejected |
| Native Android module | Android API-specific | Full control possible | Highest maintenance | Deferred fallback |

### Recommendation

Use `react-native-haptic-feedback` as a future single haptic package.

Verified package metadata:

- stable latest: `3.0.0`
- React Native peer: `>=0.71.0`
- Android minimum: API 23
- supports predefined haptics, custom intensity and custom patterns
- `ignoreAndroidSystemSettings` defaults to false
- exposes in-memory enabled state, suitable for a central utility wrapper

The native Android API itself supports `HapticFeedbackConstants.CONFIRM`, `REJECT`, `CLOCK_TICK`, `KEYBOARD_TAP`, and `VibrationEffect` patterns. The package is a practical RN wrapper without an Expo dependency or new architecture requirement.

## 8. Proposed SANAD motion language

Recommended ranges:

| Category | Recommended duration |
|---|---|
| Press/selection | 80-120 ms |
| Short feedback | 120-180 ms |
| Modal/toast entrance | 180-240 ms |
| Tab indicator | 220-300 ms spring |
| Progress/long state | 300-500 ms |

Spring guidance:

- Tabs: damping 18-24, stiffness 180-260
- Buttons: subtle scale/opacity only, no bounce
- Progress: timing curve rather than spring
- Modals: short fade/scale or native presentation
- Avoid overshoot on clinical or administrative actions

Screen transitions:

- Keep native-stack platform defaults.
- Use native `default` push/pop unless a workflow clearly benefits from a selected equivalent.
- Use `fade_from_bottom`/`slide_from_bottom` only for an intentional modal-like form presentation.
- Do not customize every route.
- Preserve parent-stack routes and existing `goBack`.

Reduced motion:

- Replace movement with immediate state, opacity or no animation.
- `useReducedMotion` should remain the single runtime decision.
- Reduced-motion state must not delay loading or validation feedback.

## 9. Workflow-specific opportunities

### Declaration wizard

- Keep native/screen state; no route reset.
- Add only a subtle step cross-fade or horizontal slide.
- Retain duplicate-submission guards.
- Keep busy and validation feedback as status content, not animation.
- Avoid animating progress more than needed.

### Declaration list/detail

- Keep native push/pop.
- Preserve filters and scroll context.
- No custom shared-element animation.
- Use press feedback and result refresh only.

### Care-plan detail

- Subtle button press response.
- Progress/milestone state transition.
- Native toast or existing success toast.
- No celebratory animation.

### OH follow-up

- Native modal/form presentation only if justified.
- Preserve dirty-state alert and in-flight lock.
- No haptic while typing or scrolling.

### Notifications

- Native destination push/pop.
- Toast for successful read/save actions.
- No decorative motion for stale or error targets.

### Academy

- Keep independent public navigation.
- No clinical navigation-linked learning animation.
- Use existing native stack behavior and Reanimated micro-interactions only.

## 10. Compatibility risks and rejected approaches

### Compatibility risks

- Reanimated 3.19.5 is not officially listed for RN 0.76 legacy/Paper.
- Reanimated 3.x is no longer actively maintained.
- Reanimated 4 requires New Architecture and a RN upgrade.
- Gesture Handler 2.32.0 is new relative to the declared range and has no direct source usage.
- React Navigation 6 is deprecated; upgrading now would be a separate migration.
- Android targetSdk 35 activates edge-to-edge behavior.
- Safe Area Context is installed, but no explicit edge/cutout/system-gesture native audit exists.
- Native theme lacks explicit status/navigation bar resources.
- Existing entrance/workflow animation may include an always-running breathing animation but this component has no active source reference found.

### Rejected approaches

- Reanimated 4 migration for this RN 0.76 app.
- Enabling New Architecture solely for animation.
- React Native upgrade for motion.
- Expo module migration.
- Broad navigation rewrite.
- Shared-element navigation as a core dependency.
- Blur/glass across the application.
- Replacing native stack with custom JavaScript transitions.
- Adding a gesture package or haptic package merely to match a design trend.
- Binding haptics to ordinary typing or scrolling.
- Ignoring Android system haptic settings.

## 11. Recommended implementation batches

### Batch A - Compatibility and native foundation

Priority: critical.

- Resolve Reanimated patch compatibility: 3.18.2 candidate or document verified runtime behavior for 3.19.5.
- Retain legacy architecture.
- Add an explicit native edge-to-edge call only if API 35/36 runtime evidence justifies it.
- Validate Safe Area Context top/bottom behavior and keyboard resize.

Estimated complexity: medium.

### Batch B - Shared press and success feedback

Priority: high.

- Standardize `AesButton` press feedback.
- Define card/option press feedback.
- Constrain toast and confirmation transitions.
- Preserve reduced motion.

Estimated complexity: low-medium.

### Batch C - Tab and native stack continuity

Priority: high.

- Refine the existing liquid tab indicator and icon press motion.
- Add only small route-specific native transition options where needed.
- Preserve parent context and Academy guest boundaries.

Estimated complexity: medium.

### Batch D - Central haptics

Priority: medium.

- Add one haptic package, preferably `react-native-haptic-feedback`.
- Add a centralized utility with system-setting respect and dedupe/rapid-press guards.
- Map selection, press, success, warning and destructive actions.
- Add no typing/scroll haptics.

Estimated complexity: low-medium.

### Batch E - Device validation

Priority: required before acceptance.

- API 35 and 36 emulators/devices.
- Gesture and 3-button navigation.
- Cutouts and dark/light/status bars.
- Small screens and keyboard.
- TalkBack/VoiceOver and text scaling.
- Reduced motion.

## 12. Exact packages to reuse, add, upgrade or avoid

### Reuse unchanged initially

- `react-native` `0.76.9`
- `react` `18.3.1`
- `react-native-reanimated` `3.19.5` only until compatibility resolution
- `react-native-gesture-handler` `2.32.0`
- `react-native-screens` `3.37.0`
- `react-native-safe-area-context` `4.14.1`
- `@react-navigation/native` `6.1.18`
- `@react-navigation/native-stack` `6.11.0`
- `@react-navigation/bottom-tabs` `6.6.1`
- UI Kitten/Eva 6.2.1

### Candidate package pin

- `react-native-reanimated` `3.18.2` is the recommended compatibility candidate for RN 0.76 legacy/Paper, subject to native validation.

### Candidate package add

- `react-native-haptic-feedback` `3.0.0`, package metadata shows RN >=0.71 and Android API 23 coverage.

### Upgrades or migrations

- None required for the motion foundation.
- React Native upgrade is not recommended as an animation-only decision.
- Reanimated 4 migration is not recommended until RN/New Architecture migration is approved.
- React Navigation 7+ migration is a separate, broad compatibility decision.

### Avoid

- Reanimated 4 on RN 0.76.
- `expo-haptics` in this bare RN app.
- `@mhpdev/react-native-haptics` until New Architecture is intentionally adopted.
- Additional edge-to-edge libraries.
- Shared-element navigation core dependency.
- Blur/large glass libraries.
- Global motion libraries.

## 13. Estimated complexity and validation requirements

| Workstream | Complexity | Validation |
|---|---|---|
| Reanimated compatibility pin | Medium | Android build/runtime, Jest, Reanimated icon/tests |
| Native edge-to-edge/insets | Medium | API 35/36, cutouts, 3-button/gesture, keyboard |
| Press/micro-interaction pass | Low-medium | Jest/a11y, small-screen rendering |
| Native stack transitions | Low-medium | Navigation suite, back/state retention |
| Haptics utility | Low-medium | Emulator/device haptic availability, duplicate press tests |
| Physical acceptance | Manual | TalkBack, VoiceOver, RTL, 200% scaling |

No package installation or build was performed for this audit.

## 14. Explicit preservation confirmation

No package installation, package upgrade, source modification, Android configuration change, lockfile edit, build, APK generation, emulator action or Git write operation was performed.

The existing dirty worktree was preserved. No staged, committed, reset, cleaned, stashed or switched state was created.

## 15. Official documentation links checked

Documentation checked on 2026-12-01:

- Reanimated compatibility: https://docs.swmansion.com/react-native-reanimated/docs/guides/compatibility/
- Reanimated 3 compatibility: https://docs.swmansion.com/react-native-reanimated/docs/3.x/guides/compatibility/
- Reanimated 3 to 4 migration: https://docs.swmansion.com/react-native-reanimated/docs/guides/migration-from-3.x/
- React Navigation native stack: https://reactnavigation.org/docs/native-stack-navigator
- React Native StatusBar: https://reactnative.dev/docs/statusbar
- React Native SafeAreaView status: https://reactnative.dev/docs/safeareaview
- React Native Vibration: https://reactnative.dev/docs/vibration
- React Native New Architecture: https://reactnative.dev/architecture/landing-page
- Android edge-to-edge: https://developer.android.com/develop/ui/views/layout/edge-to-edge
- Android manual edge-to-edge setup: https://developer.android.com/develop/ui/views/layout/edge-to-edge-manually
- Android 15 behavior changes: https://developer.android.com/about/versions/15/behavior-changes-15
- Android HapticFeedbackConstants: https://developer.android.com/reference/android/view/HapticFeedbackConstants
- Android VibrationEffect: https://developer.android.com/reference/android/os/VibrationEffect
- Expo Haptics: https://docs.expo.dev/versions/latest/sdk/haptics/
- react-native-haptic-feedback npm: https://www.npmjs.com/package/react-native-haptic-feedback
- @mhpdev/react-native-haptics: https://github.com/mhpdev-com/react-native-haptics

## Final decision

**READY WITH CONSTRAINTS**

Architecture and dependencies are sufficiently understood for planning. The implementation should not proceed until the Reanimated 3.19.5/RN 0.76 legacy compatibility mismatch is resolved or explicitly runtime-verified, and edge-to-edge behavior should be validated on API 35/36 with the same app code and installed native dependencies.
