# SANAD Motion & Tactile — Batch A1S Native Provenance Audit

## Scope and repository state

Read-only inspection was performed on the requested paths and their source, build, history, tests, and documentation references. No builds, installs, tests, or cleanup were run. The only write was creation of this report.

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Status before this report: 637 porcelain entries; the four investigated items appear as one tracked modification and three untracked entries. No staged changes.

## Files and directories inspected

- `android\app\src\main\java\com\sanad\MainApplication.java`
- `android\app\src\main\java\com\sanad\SanadSecureRandomModule.java`
- `android\app\src\main\java\com\sanad\SanadSecureRandomPackage.java`
- `android\compat-pointer-events\build.gradle`
- `android\compat-pointer-events\src\main\kotlin\com\facebook\react\uimanager\ReactPointerEventsView.kt`
- `android\compat-pointer-events\build\` (recursive inventory; 204 files, 809,441 bytes)
- `android\settings.gradle`, `android\build.gradle`, `android\app\build.gradle`
- React Native Gesture Handler sources/config in `node_modules\react-native-gesture-handler\`
- React Native 0.76.9 pointer-events interface source in `node_modules\react-native\ReactAndroid\`
- `src\core\database\capa-operation-utils.ts`
- `src\core\database\__tests__\capa-operation-entropy.test.ts`
- `src\core\database\AesGuardianDatabase.ts`
- `package.json`, `package-lock.json`, `.gitignore`
- `docs\SANAD_PHASE4_BATCH2_COORDINATION_AND_CAPA_REMEDIATION_REPORT.md`
- `docs\research\research-programme-iii\SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`
- `docs\research\research-programme-iii\SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md`
- `docs\SANAD_NURSE_SPECIALISED_PRODUCT_TRANSITION_AUDIT.md`
- Git history for these Java paths, the CAPA helper/tests, and pointer-events module/build wiring.

## Secure-random bridge

### Purpose and active use

The bridge is intended to provide cryptographically strong entropy for CAPA operation UUIDs when JavaScript Web Crypto is unavailable in the Android Hermes runtime. Current `createCapaOperationId()` code checks `crypto.randomUUID`, then `crypto.getRandomValues`, then `NativeModules.SanadSecureRandom.getRandomBytesHex(16)`. The native value is validated and formatted as a UUIDv4; inability to obtain usable entropy fails closed. The database uses this operation ID for CAPA creation/idempotency (`AesGuardianDatabase.ts`, including `createCapaCreationOperationId()`).

This is an application feature, not an unused animation or edge-to-edge addition. The current TypeScript call site, package registration, and corresponding entropy tests establish intended runtime use. The tests mock the native module; they do not themselves prove the native implementation is currently running on a device. The Batch 2 report separately claims successful offline Android CAPA creation using the bridge.

### Native implementation and assessment

- `SanadSecureRandomModule` exports the React Native module name `SanadSecureRandom` and synchronous method `getRandomBytesHex(int byteLength)`.
- It constructs `java.security.SecureRandom`, checks that the requested byte count is between 16 and 1024 inclusive, fills a byte array with `nextBytes`, and encodes each byte as two lowercase hexadecimal digits.
- `SanadSecureRandomPackage` exposes that module and no view managers.
- The only `MainApplication.java` change is registration with `packages.add(new SanadSecureRandomPackage())`.
- There are no additional bridge methods, stored keys, manifest permissions, or encryption behavior in these sources.

**Security assessment:** using the platform `SecureRandom` is appropriate for generating the non-secret CAPA idempotency identifier material. The reviewed call site requests 16 bytes, sets UUID version/variant bits, rejects malformed or all-zero output, and does not fall back to timestamps or `Math.random()`. Documentation explicitly says this module is for identifier entropy, not encryption keys. Nothing inspected suggests it is a key-storage or authentication boundary.

**Risks and maintenance considerations:** the exported method is synchronous, so a call occupies the React Native bridge/JS execution path; the current 16-byte request is small, but the API permits up to 1024 bytes. Hex encoding uses per-byte `String.format`, which is acceptable at the present low-volume 16-byte use but is unnecessary overhead for a general-purpose high-volume API. The module uses the legacy `ReactPackage` API; that fits the current Legacy Architecture but would need a planned migration if the app moves to TurboModules/New Architecture. Java argument errors and generation failures are not hidden in the native method; the JS caller fails closed.

### Provenance and discrepancy

The Batch 2 remediation report states that the Java module/package and registration were added, and documents the Android CAPA entropy use and device verification. The research audit describes the bridge as solely for idempotency entropy, and the later nurse transition audit explicitly recommends retaining it.

However, the relevant available commit `e1f83eb` (`feat(aes-guardian): harden CAPA and RTL workflows`, 2026-11-24) does **not** contain either `SanadSecureRandomModule.java` or `SanadSecureRandomPackage.java`; its `MainApplication.java` has no registration. The current Java files and registration are untracked/modified relative to HEAD. Their filesystem timestamps show the two Java files and registration change at 2026-11-27, but timestamps do not prove authorship or exact introduction. The current source and reports establish a clear intended purpose, but available Git history does not establish exactly when or by whom these Java changes entered the worktree. Preserve them and do not treat the documentation as proof that the files are committed.

## `android\compat-pointer-events\build\`

### Owner and purpose

The directory belongs to the local Android library module `:compat-pointer-events`, whose tracked sources are:

- `android\compat-pointer-events\build.gradle`
- `android\compat-pointer-events\src\main\kotlin\com\facebook\react\uimanager\ReactPointerEventsView.kt`

The source declares the `com.facebook.react.uimanager.ReactPointerEventsView` interface with a `PointerEvents` property. React Native Gesture Handler 2.32.0 imports and implements this interface in its Android sources. `android\settings.gradle` includes the local module. `android\build.gradle` adds it as a `compileOnly` dependency for Gesture Handler and injects its compiled classes into Gesture Handler Kotlin compilation. The project is therefore a local compile-compatibility shim associated with Gesture Handler, not SANAD screen/application source.

The installed React Native is 0.76.9, and its own source also contains `ReactPointerEventsView` with the matching JVM getter contract. The local shim is supplied to Gesture Handler's compile classpath; `android\app\build.gradle` does not directly package `:compat-pointer-events` as an app implementation dependency. Runtime compatibility and the rationale for providing a duplicate compile-time symbol cannot be proven from source inspection alone; this is a build compatibility workaround that should remain owned by the Android/Gesture Handler compatibility workstream.

### Build-output origin

The directory contains generated Gradle outputs: `generated`, `intermediates`, `kotlin`, `outputs`, and `tmp`. The inspected output includes debug/release AARs, compiled jars/classes, manifest-merger reports, Kotlin compiler caches, and Gradle intermediates. It has 204 files totaling 809,441 bytes. Its contents and timestamps are consistent with generated output from the local library module; it is not tracked application source.

The root `.gitignore` ignores `android/app/build/`, `android/compat/build/`, and `android/build/`, but has no corresponding `android/compat-pointer-events/build/` rule. This explains why the module's output is visible as an untracked path; it does not authorize removal or an ignore-rule change. Metadata timestamps (module source dated 2026-11-20; generated outputs dated 2026-11-23 through 2026-11-25) support, but do not prove, the output's generation history.

Git history attributes the tracked compatibility module source/build file to `e1f83eb`; its module introduction is therefore better evidenced than the Java bridge's provenance. The generated `build/` tree itself is untracked and has no Git history.

## Edge-to-edge impact

Neither item implements or configures window insets, status/navigation bars, display cutouts, keyboard resizing, or edge-to-edge behavior. The secure-random bridge has no direct edge-to-edge relationship. The pointer-events module affects Android Gesture Handler compilation and pointer-event type compatibility, not window-inset handling. It may be a build prerequisite for native Gesture Handler use, so future edge-to-edge work must avoid overwriting its Gradle wiring; it does not require an edge-to-edge change.

## Findings and recommendations

| Item | Verified disposition | Recommendation |
|---|---|---|
| Secure-random Java module, package, and registration | Active intended CAPA operation-ID entropy fallback; documentation supports retaining it, but the actual Java code/registration are not in the referenced implementation commit. | **Retain; investigate in the CAPA/native security workstream** to reconcile the uncommitted implementation with its report and capture native/runtime verification in its owning workstream. Do not remove as unexplained animation work. |
| `android\compat-pointer-events\build\` | Generated output from the local Gesture Handler compatibility module; not application source; unignored, untracked, and currently preserved. | **Retain for this audit; investigate in the Android compatibility workstream.** Any cleanup or `.gitignore` adjustment requires separate authorization. Do not regenerate or delete it here. |

## Remaining unknowns

- Exact authorship and introduction event for the secure-random Java files and `MainApplication` registration.
- Whether a device/runtime test in the Batch 2 report used these exact current file contents; this read-only audit did not execute the app.
- Why a local pointer-events compile shim is required when the installed React Native source exposes an interface with the same contract, and whether the custom Gradle classpath manipulation is still necessary for this exact dependency set.
- Whether the untracked generated module outputs are needed by any current local build state. No build was run to test that, and no cleanup is authorized.

## Final disposition

**PASS WITH LIMITATIONS** — both items now have evidence-based ownership and purpose assessments. The CAPA bridge has a documentation/history mismatch that requires reconciliation in its owning workstream; the pointer-events build directory is generated output from a tracked compile-compatibility module. Neither item directly affects edge-to-edge inset implementation. All investigated files and output were preserved.
