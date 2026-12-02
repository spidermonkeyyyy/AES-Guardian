# SANAD Animated Icon System — Batch 0 Compatibility Spike

**Disposition: CONDITIONAL GO.** The installed stack supports Reanimated-driven `Animated.View` transforms and animated SVG stroke properties in principle. Do not integrate the proposed animated SVG group bell rotation as written: its animated `rotation`/`origin` props are not shown to reach the native group transform. Gate every animation for reduced motion, and strengthen the spike tests before treating this as runtime-accepted.

## Environment verified

Repository branch and HEAD were `migration/aes-guardian` and `490a302c3263c04d686ac85d0c96cc59220884ba`.

| Package | Manifest range/version | Installed |
|---|---:|---:|
| React | `18.3.1` | `18.3.1` |
| React Native | `0.76.9` | `0.76.9` |
| React Native Reanimated | `^3.16.1` | `3.19.5` |
| react-native-svg | `15.12.1` | `15.12.1` |
| Jest | `^29.7.0` | `29.7.0` |
| React Native Testing Library | `^12.9.0` | `12.9.0` |

`babel.config.js` includes `react-native-reanimated/plugin`; this is required for Reanimated worklets and is already configured. The project already uses Reanimated animations and `useReducedMotion()`. `src/components/saved/CircleProgress.tsx` is an existing production example that creates an animated SVG `Circle`, animates `strokeDashoffset` with `useAnimatedProps`, and skips the animation for reduced motion. No dependency change is indicated. Android was not built, and platform-specific runtime behavior was not verified.

## Technique-by-technique compatibility

| Proposed technique | Result | Evidence / qualification |
|---|---|---|
| Reanimated `Animated.View` spring scaling | **Compatible** | Reanimated `useSharedValue`, `withSpring`, `withSequence`, and animated style transforms are used in the installed version; Reanimated's Babel plugin is enabled. The spike imports `Animated` from Reanimated, so this is not the legacy `Animated` export from `react-native`. |
| `AnimatedPath` + `strokeDashoffset` | **Supported by installed APIs; runtime still unverified** | `react-native-svg` includes `strokeDashoffset` in its native path/renderable properties and Android/iOS renderable managers. Reanimated can animate props via `useAnimatedProps`. The supplied Jest test only checks construction/rendering with mocks; it does not demonstrate a changing native stroke. |
| `AnimatedCircle` circumference animation | **Supported; strongest evidence** | The same animated Circle / `strokeDashoffset` pattern is already used by `CircleProgress.tsx`. The spike's circumference formula is conventional. A real rendering check is still needed for the spike's exact sizes and timing. |
| Chevron rotation on `Animated.View` | **Compatible** | Standard Reanimated animated `View` transform style. The SVG inside remains static. No runtime animation is exercised by the supplied tests. |
| `translateX` nudge | **Compatible** | Standard Reanimated transform style on `Animated.View`; invert the logical direction for RTL as the spike description proposes. The supplied demo does not derive its direction from SANAD's locale helper; integration must do so. |
| `AnimatedG` bell rotation with SVG `rotation` and `origin` | **Not accepted as written; verify/fix before integration** | `G` accepts transform props in the JS API, but `G.render()` extracts transforms into a `matrix`. The installed native `RNSVGGroup` codegen props expose `matrix`, not `rotation` or `origin`. Reanimated animated props update native props without re-rendering the `G` transform extraction, so these props may be ignored rather than recomputed into a matrix. The supplied test never tests `AnimatedG` rendering or an animated transform. Prefer rotating an `Animated.View` wrapper with a pivot assembled from layout/translations, or supply an explicitly computed animated matrix through a supported adapter, then verify on device. |
| `useReducedMotion()` gate | **API available; semantics require care** | The hook exists and is already used in production. Reanimated 3.19.5 snapshots the system reduced-motion setting at app start; changing the OS setting does not cause a rerender. The spike's gate skips Demo 7's next animation, but a gate should instead ensure the visual state is immediate/settled when reduced motion is enabled. |
| Delayed fade + `translateY` entrance | **Compatible primitives, but spike omits reduced-motion gating** | `withDelay`, `withTiming`, `withSpring`, opacity, and view transforms are compatible Reanimated primitives. Demo 8 runs the entrance unconditionally. Batch 1 must bypass the delay/spring and set the final visible state when reduced motion is enabled. |

The path dash length (`22`) is described as approximate. It is not a compatibility blocker, but should be measured or visually calibrated per path so the stroke does not stop short or leave an unintended gap.

## Supplied test execution and actual coverage

The supplied test is outside the repository's configured Jest roots. A normal repository Jest run reported no tests found. Running it with an expanded root initially resolved `react` from `C:\Users\User\node_modules`, not the app's React, and produced invalid-element failures. Pinning the test's React resolution to the repository allowed the test file to run:

```powershell
npx jest --runInBand --rootDir 'C:\Users\User\Desktop\sure\AES-Guardian-phase0.2' --roots 'C:\Users\User\Desktop\sure\AES-Guardian-phase0.2' 'C:\Users\User\.gemini\antigravity\brain\2a44253b-99b7-4512-b350-d52463751ecc\scratch\sanad-animated-icons' --modulePaths 'C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\node_modules' --moduleNameMapper '{"^react$":"<rootDir>/node_modules/react","^react/(.*)$":"<rootDir>/node_modules/react/$1"}' --runTestsByPath 'C:\Users\User\.gemini\antigravity\brain\2a44253b-99b7-4512-b350-d52463751ecc\scratch\sanad-animated-icons\Batch0_AnimationCompatibilitySpike.test.tsx'
```

**Result: 1 suite failed; 9 tests passed, 1 failed.** The failure is `useReducedMotion returns a boolean`: the test replaces Reanimated with `react-native-reanimated/mock`, whose installed mock does not implement `useReducedMotion` (the package mock explicitly leaves it as “ADD ME IF NEEDED”). Repository tests that use this hook add a local mock implementation. This is a test-mock gap, not evidence that the production hook is absent.

Coverage is limited: the tests mock Reanimated and SVG, and the test file does not import/render the supplied spike screen. It checks component-factory construction for Path/Circle/G, basic hook return values, `withSpring`/`withTiming` not throwing, and static mocked Path/Circle rendering. It does **not** test live animation frames, `withDelay`/`withSequence`/`withRepeat`, Animated.View transforms, the reduced-motion branch, AnimatedG animated props/origin, native rendering, or device behavior. The failed hook test and these omissions mean the supplied suite is not a passing compatibility gate.

## Runtime demonstration

No development runtime demonstration was run. It would require an already-installed compatible debug app/device and a development-only entry that mounts the spike; neither a build nor a device session was authorized/performed. A later demonstration can keep production source unchanged by using a temporary entry/Metro configuration under the scratch directory, registering the spike screen with `AppRegistry`, adding that directory as a Metro watch folder, and loading the dev bundle in an existing debug app. Check each of the eight animations, repeat with OS reduced motion enabled before app launch, and test LTR/RTL direction. This is a manual demonstration, not a substitute for focused automated assertions. Do not add the spike or temporary route to production navigation.

## Required before Batch 1 integration

1. Replace or independently verify `AnimatedG`'s `rotation`/`origin` animation; use the supported `Animated.View` transform approach unless native matrix updates are proven on both target platforms.
2. Gate every animated interaction and entrance for reduced motion, including Demo 8; initialize directly into the settled state. Document that the hook observes the setting at app start and test after app restart with the OS setting enabled.
3. Add a test-specific `useReducedMotion` mock and behavior assertions for both enabled and disabled states. Add meaningful animated-prop/transform tests without relying on an identity `createAnimatedComponent` mock as proof of native compatibility.
4. Perform the dev-only runtime spike on an existing debug app for Android and iOS targets as applicable. In particular, verify SVG stroke updates and the bell pivot visually; no Android build was performed in this batch.

**Batch 1 decision:** It may proceed on the low-risk Reanimated `Animated.View` and SVG stroke-dash primitives, with reduced-motion behavior included from the start. Do not integrate the bell `AnimatedG` rotation implementation or claim the full system accepted until the above corrections and runtime checks are complete.

## Repository preservation

- Baseline porcelain-v2 status was captured before inspection: **713 entries**. All pre-existing dirty and untracked work was left untouched.
- No production SANAD source file was modified; the spike files were inspected in place and were not copied into the repository.
- This report is the only intentional repository change: `docs/SANAD_ANIMATED_ICON_BATCH_0_COMPATIBILITY_REPORT.md`.
- No dependencies were installed. No Android build was run. No staging, commit, push, fetch, branch switch, reset, clean, or stash operation was performed.
- Final branch/HEAD: `migration/aes-guardian` / `490a302c3263c04d686ac85d0c96cc59220884ba`. Final porcelain-v2 status contains **714 entries**; comparison found **0 differences** among the 713 baseline paths/statuses and exactly **1 added path**, this report. Final `git diff --check` passed.
