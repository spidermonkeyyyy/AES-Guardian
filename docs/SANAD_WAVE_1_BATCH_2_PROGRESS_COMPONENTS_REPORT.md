# SANAD Wave 1, Batch 2 — Progress Components

## Outcome

**PASS — the three existing SANAD primitives were retained and tightened; they were not duplicated.** No onboarding workflow was added or changed.

## Baseline and preservation

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `31b5582f113f86b4e609eb292d80d038b2bc5d9a`
- Upstream: `origin/migration/aes-guardian`
- Staged paths: `0`
- Initial porcelain-v2 status entries: `640`
- Complete before/after status snapshots: `GIT_STATUS_BEFORE_PORCELAIN_V2.txt` and `GIT_STATUS_AFTER_PORCELAIN_V2.txt`.

The progress component sources and focused test were clean at initial inspection. `src/localization/index.ts` was already modified before this batch by Wave 1 Batch 1; its toast-related changes were preserved. Nine unrelated untracked reports under `docs/research/open-source/batch-05/` appeared after the initial snapshot and were left untouched. Existing generated Android output changes and other untracked evidence were preserved.

## Source provenance and dependencies

Inspected the converted reference implementations:

- `C:\Users\User\Downloads\saved-components-rn\all-components\CircleProgress.tsx`
- `C:\Users\User\Downloads\saved-components-rn\all-components\AnimatedProgressCard.tsx`
- `C:\Users\User\Downloads\saved-components-rn\all-components\ProgressIndicator.tsx`
- `C:\Users\User\Downloads\saved-components-rn\all-components\index.ts`
- `C:\Users\User\Downloads\saved-components-rn\README.md`
- The corresponding original JSX files in `C:\Users\User\Downloads\saved-components.zip`.

The reference README describes a conversion from the saved-components archive. No LICENSE, LICENCE, NOTICE, COPYING file, SPDX identifier, or license declaration was present in the inspected reference folder/archive; therefore, a specific upstream license cannot be verified from the supplied materials. No upstream implementation was newly copied in this batch.

Existing dependencies are reused: React Native `0.76.9`, `react-native-reanimated` (installed `3.19.5`, manifest range `^3.16.1`), and `react-native-svg` `15.12.1`. No dependency or lockfile changed. SANAD `AppText`, `AppIcon`, `ThemeContext`, theme tokens, locale hooks, and layout-direction helpers remain the integration surface.

## Adaptations and behavior

- `CircleProgress` remains an animated SVG ring. It normalizes invalid/non-finite values and non-positive maxima, clamps the displayed/accessibility value to the valid range, localizes its default accessible label and value announcement, uses the reduced-motion hook, and now relies on scalable `AppText` typography rather than a fixed computed font size.
- `AnimatedProgressCard` remains a controlled summary primitive. It safely normalizes and clamps values, exposes an accessible progressbar value, uses SANAD secondary/primary theme colors instead of a hard-coded RGBA track, and delegates type scale to localized `AppText` variants.
- `ProgressIndicator` remains controlled by `step`/`totalSteps`; it does not own screen state. Non-finite, negative, fractional, and out-of-range values are normalized. Missing progress/action labels now use French, English, or Arabic localization keys; explicit caller labels still take precedence. Interactive Back/Continue/Finish targets are at least 48dp.
- All three respect light/dark theme through `useTheme()`. The card and indicator use layout-direction helpers; Arabic RTL and caller-localized card/circle content are tested. Text remains dynamically scalable through `AppText` and no custom font family was introduced.
- `DeclarationFormScreen` continues to use `ProgressIndicator` in presentation-only mode (`showActions={false}`); its existing footer retains validation, persistence, and submission. Existing surveillance/prevention consumers, exports, and domain metrics were not changed. The onboarding-specific indicator remains deferred.

## Changed files

- `src/components/saved/CircleProgress.tsx`
- `src/components/saved/AnimatedProgressCard.tsx`
- `src/components/saved/ProgressIndicator.tsx`
- `src/components/__tests__/saved-progress-components.test.tsx`
- `src/localization/index.ts` — five progress label/action/value keys were added by this batch; pre-existing toast localization was preserved.

## Validation

- Focused progress component tests: **39/39 passed**.
- Focused declaration, surveillance, and prevention integration tests: **3 suites, 143/143 passed**.
- Full Jest: **58/58 suites, 1,258/1,258 tests passed**.
- `npm run typecheck`: passed.
- Targeted ESLint on all changed source/test/localization files: **0 errors, 0 warnings**.
- `git diff --check`: passed. Git emitted existing LF-to-CRLF notices for five generated Android files; none were edited by this batch.

Jest output includes existing React `act(...)` warnings in UI suites; no test failed. The Reanimated Jest mock exercises reduced-motion skipping and the normal animation-helper path synchronously. No Android build, emulator, physical device, TalkBack, or native animation acceptance was performed.

## Final Git audit

Final branch/HEAD/upstream remained `migration/aes-guardian` / `31b5582f113f86b4e609eb292d80d038b2bc5d9a` / `origin/migration/aes-guardian`; no paths were staged. The complete final porcelain-v2 status is in `GIT_STATUS_AFTER_PORCELAIN_V2.txt`. The before/after snapshots distinguish the four newly modified progress component/test files, the pre-existing localization modification, pre-existing work, and unrelated paths observed during this batch.

Final porcelain-v2 status entries: `656`.

No staging, commit, push, fetch, pull, branch/ref change, reset, clean, stash, Android build, or destructive cleanup was performed.

## Complete Git status snapshots

### Before this batch (git status --porcelain=v2 --untracked-files=all)

```text
1 .M N... 100644 100644 100644 7ebde224caeea82f90dec394e7d6fc0f128937c2 7ebde224caeea82f90dec394e7d6fc0f128937c2 App.test.tsx
1 .M N... 100644 100644 100644 4a2edb0716a241507501340c5e91d3c0e913688f 4a2edb0716a241507501340c5e91d3c0e913688f App.tsx
1 .M N... 100644 100644 100644 7a2f90df93df3050e9b622bf9bf32e1830adb30d 7a2f90df93df3050e9b622bf9bf32e1830adb30d android/.gradle/8.11.1/executionHistory/executionHistory.bin
1 .M N... 100644 100644 100644 fabbd51ffeb012554fc90b545634baac27698902 fabbd51ffeb012554fc90b545634baac27698902 android/.gradle/8.11.1/executionHistory/executionHistory.lock
1 .M N... 100644 100644 100644 7161696ae047b732f8c161a5ed24ae4138998af3 7161696ae047b732f8c161a5ed24ae4138998af3 android/.gradle/8.11.1/fileHashes/fileHashes.bin
1 .M N... 100644 100644 100644 a288daa6a1c676c073a0a96beae5ef8163d1f027 a288daa6a1c676c073a0a96beae5ef8163d1f027 android/.gradle/8.11.1/fileHashes/fileHashes.lock
1 .M N... 100644 100644 100644 a6e04bcfb8ba8d04cfdff06e29ef805cc3147991 a6e04bcfb8ba8d04cfdff06e29ef805cc3147991 android/.gradle/8.11.1/fileHashes/resourceHashesCache.bin
1 .M N... 100644 100644 100644 b842a3136218436a177150242b95ef37cd399931 b842a3136218436a177150242b95ef37cd399931 android/.gradle/buildOutputCleanup/buildOutputCleanup.lock
1 .M N... 100644 100644 100644 284c775e1c063d507ff7bf72f665e3571422cfa4 284c775e1c063d507ff7bf72f665e3571422cfa4 android/.gradle/buildOutputCleanup/outputFiles.bin
1 .M N... 100644 100644 100644 5db72533edad03d4ec6c34bb0a0f4ac0f4be9a5f 5db72533edad03d4ec6c34bb0a0f4ac0f4be9a5f android/.gradle/file-system.probe
1 .M N... 100644 100644 100644 6df79aeac792d095bdf34ba760449dfa3aa464eb 6df79aeac792d095bdf34ba760449dfa3aa464eb android/compat/build/.transforms/9bc5c0576752baf13c4091f3f41586c3/transformed/classes/classes_dex/classes.dex
1 .D N... 100644 100644 000000 67180b7cfd0d46b90a880c205b461a01a0bc966e 67180b7cfd0d46b90a880c205b461a01a0bc966e android/compat/build/.transforms/f60866945425cf8151f5c39319cd56e8/transformed/bundleLibRuntimeToDirDebug/bundleLibRuntimeToDirDebug_dex/com/facebook/react/uimanager/ReactPointerEventsView.dex
1 .M N... 100644 100644 100644 2e6b1dd29403c08fa71a8baef5a9fd41856e06bb 2e6b1dd29403c08fa71a8baef5a9fd41856e06bb android/compat/build/intermediates/aar_main_jar/debug/syncDebugLibJars/classes.jar
1 .M N... 100644 100644 100644 850f2f25ee37d9deeb3d3ca42fba4e727ad304a3 850f2f25ee37d9deeb3d3ca42fba4e727ad304a3 android/compat/build/intermediates/compile_library_classes_jar/debug/bundleLibCompileToJarDebug/classes.jar
1 .M N... 100644 100644 100644 22b2957df36474e2487ecd042dbbc2a31e5beca5 22b2957df36474e2487ecd042dbbc2a31e5beca5 android/compat/build/intermediates/incremental/debug-mergeJavaRes/merge-state
1 .M N... 100644 100644 100644 c89c19f2b7d8ce065164b30b0ab6e8505b2b5993 c89c19f2b7d8ce065164b30b0ab6e8505b2b5993 android/compat/build/intermediates/incremental/debug/packageDebugResources/compile-file-map.properties
1 .M N... 100644 100644 100644 455f78803e1559be5d4eaa94180859a63b8823a2 455f78803e1559be5d4eaa94180859a63b8823a2 android/compat/build/intermediates/incremental/debug/packageDebugResources/merger.xml
1 .M N... 100644 100644 100644 325df75f5f84fafd8cd7926cb48164ba9145d85f 325df75f5f84fafd8cd7926cb48164ba9145d85f android/compat/build/intermediates/incremental/mergeDebugJniLibFolders/merger.xml
1 .M N... 100644 100644 100644 140edd1e79a1a38deaab609cbbc120820b8f8f05 140edd1e79a1a38deaab609cbbc120820b8f8f05 android/compat/build/intermediates/incremental/mergeDebugShaders/merger.xml
1 .M N... 100644 100644 100644 24a1137d1e632e083b477f29dba626c96dce6840 24a1137d1e632e083b477f29dba626c96dce6840 android/compat/build/intermediates/incremental/packageDebugAssets/merger.xml
1 .D N... 100644 100644 000000 1e9f2ca4d180a083a06174d407c30581ce729120 1e9f2ca4d180a083a06174d407c30581ce729120 android/compat/build/intermediates/java_res/debug/processDebugJavaRes/out/META-INF/compat_debug.kotlin_module
1 .M N... 100644 100644 100644 094fd8ffd2005f15c785fb2698be6b5ef4c66100 094fd8ffd2005f15c785fb2698be6b5ef4c66100 android/compat/build/intermediates/merged_java_res/debug/mergeDebugJavaResource/feature-compat.jar
1 .D N... 100644 100644 000000 1e9f2ca4d180a083a06174d407c30581ce729120 1e9f2ca4d180a083a06174d407c30581ce729120 android/compat/build/intermediates/runtime_library_classes_dir/debug/bundleLibRuntimeToDirDebug/META-INF/compat_debug.kotlin_module
1 .D N... 100644 100644 000000 7bf1f55c76b44aaaaf56b0cb33d9325772af564c 7bf1f55c76b44aaaaf56b0cb33d9325772af564c android/compat/build/intermediates/runtime_library_classes_dir/debug/bundleLibRuntimeToDirDebug/com/facebook/react/uimanager/ReactPointerEventsView.class
1 .M N... 100644 100644 100644 c208b91e38451777a8d8bd6d17b3e775b0bdf569 c208b91e38451777a8d8bd6d17b3e775b0bdf569 android/compat/build/intermediates/runtime_library_classes_jar/debug/bundleLibRuntimeToJarDebug/classes.jar
1 .M N... 100644 100644 100644 a450009cb07e58ba1a054eed10ee833c3a63338f a450009cb07e58ba1a054eed10ee833c3a63338f android/compat/build/outputs/aar/compat-debug.aar
1 .M N... 100644 100644 100644 35e8f4d01cf17f676b8679451a9624c019b6d986 35e8f4d01cf17f676b8679451a9624c019b6d986 android/compat/build/outputs/logs/manifest-merger-debug-report.txt
1 .D N... 100644 100644 000000 1e9f2ca4d180a083a06174d407c30581ce729120 1e9f2ca4d180a083a06174d407c30581ce729120 android/compat/build/tmp/kotlin-classes/debug/META-INF/compat_debug.kotlin_module
1 .D N... 100644 100644 000000 7bf1f55c76b44aaaaf56b0cb33d9325772af564c 7bf1f55c76b44aaaaf56b0cb33d9325772af564c android/compat/build/tmp/kotlin-classes/debug/com/facebook/react/uimanager/ReactPointerEventsView.class
1 .M N... 100644 100644 100644 ae9e43773b5c1f4932537436e04adf7c974518bb ae9e43773b5c1f4932537436e04adf7c974518bb src/components/index.ts
1 .M N... 100644 100644 100644 d7fb9923638172775b06d01b2202c88c5c85a899 d7fb9923638172775b06d01b2202c88c5c85a899 src/features/aes-guardian/__tests__/declaration-workflow.test.tsx
1 .M N... 100644 100644 100644 09ce7ad8996af4781f37eef37d396cb0934381e6 09ce7ad8996af4781f37eef37d396cb0934381e6 src/features/aes-guardian/__tests__/oh-coordination-batch6-acceptance.test.tsx
1 .M N... 100644 100644 100644 fc1408d88c7bb294fa3d2520b7865a432e54b2be fc1408d88c7bb294fa3d2520b7865a432e54b2be src/features/aes-guardian/screens/CreateCoordinationScreen.tsx
1 .M N... 100644 100644 100644 ef575afa7083ca628d6294d325c8282cebc8e437 ef575afa7083ca628d6294d325c8282cebc8e437 src/features/aes-guardian/screens/DeclarationFormScreen.tsx
1 .M N... 100644 100644 100644 b4cb125c084ae30d8d07e446af214423e77cc861 b4cb125c084ae30d8d07e446af214423e77cc861 src/features/aes-guardian/screens/NotificationCentreScreen.tsx
1 .M N... 100644 100644 100644 cef0ffce2dc390c1d865217017ea1c239e9a87cf cef0ffce2dc390c1d865217017ea1c239e9a87cf src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx
1 .M N... 100644 100644 100644 8d4064cf6764bb932b50a2b96b0077d80d09d7a0 8d4064cf6764bb932b50a2b96b0077d80d09d7a0 src/localization/index.ts
? android/compat-pointer-events/build/generated/source/buildConfig/debug/com/sanad/compat/pointerevents/BuildConfig.java
? android/compat-pointer-events/build/generated/source/buildConfig/release/com/sanad/compat/pointerevents/BuildConfig.java
? android/compat-pointer-events/build/intermediates/aapt_friendly_merged_manifests/debug/processDebugManifest/aapt/AndroidManifest.xml
? android/compat-pointer-events/build/intermediates/aapt_friendly_merged_manifests/debug/processDebugManifest/aapt/output-metadata.json
? android/compat-pointer-events/build/intermediates/aapt_friendly_merged_manifests/release/processReleaseManifest/aapt/AndroidManifest.xml
? android/compat-pointer-events/build/intermediates/aapt_friendly_merged_manifests/release/processReleaseManifest/aapt/output-metadata.json
? android/compat-pointer-events/build/intermediates/aar_main_jar/debug/syncDebugLibJars/classes.jar
? android/compat-pointer-events/build/intermediates/aar_main_jar/release/syncReleaseLibJars/classes.jar
? android/compat-pointer-events/build/intermediates/aar_metadata/debug/writeDebugAarMetadata/aar-metadata.properties
? android/compat-pointer-events/build/intermediates/aar_metadata/release/writeReleaseAarMetadata/aar-metadata.properties
? android/compat-pointer-events/build/intermediates/annotation_processor_list/debug/javaPreCompileDebug/annotationProcessors.json
? android/compat-pointer-events/build/intermediates/annotation_processor_list/release/javaPreCompileRelease/annotationProcessors.json
? android/compat-pointer-events/build/intermediates/annotations_typedef_file/debug/extractDebugAnnotations/typedefs.txt
? android/compat-pointer-events/build/intermediates/annotations_typedef_file/release/extractReleaseAnnotations/typedefs.txt
? android/compat-pointer-events/build/intermediates/compile_library_classes_jar/debug/bundleLibCompileToJarDebug/classes.jar
? android/compat-pointer-events/build/intermediates/compile_library_classes_jar/release/bundleLibCompileToJarRelease/classes.jar
? android/compat-pointer-events/build/intermediates/compile_r_class_jar/debug/generateDebugRFile/R.jar
? android/compat-pointer-events/build/intermediates/compile_r_class_jar/release/generateReleaseRFile/R.jar
? android/compat-pointer-events/build/intermediates/compile_symbol_list/debug/generateDebugRFile/R.txt
? android/compat-pointer-events/build/intermediates/compile_symbol_list/release/generateReleaseRFile/R.txt
? android/compat-pointer-events/build/intermediates/default_proguard_files/global/proguard-android-optimize.txt-8.6.0
? android/compat-pointer-events/build/intermediates/default_proguard_files/global/proguard-android.txt-8.6.0
? android/compat-pointer-events/build/intermediates/default_proguard_files/global/proguard-defaults.txt-8.6.0
? android/compat-pointer-events/build/intermediates/full_jar/release/createFullJarRelease/full.jar
? android/compat-pointer-events/build/intermediates/incremental/debug-mergeJavaRes/merge-state
? android/compat-pointer-events/build/intermediates/incremental/debug/packageDebugResources/compile-file-map.properties
? android/compat-pointer-events/build/intermediates/incremental/debug/packageDebugResources/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/mergeDebugJniLibFolders/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/mergeDebugShaders/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/mergeReleaseJniLibFolders/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/mergeReleaseShaders/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/packageDebugAssets/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/packageReleaseAssets/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/release-mergeJavaRes/merge-state
? android/compat-pointer-events/build/intermediates/incremental/release/mergeReleaseResources/compile-file-map.properties
? android/compat-pointer-events/build/intermediates/incremental/release/mergeReleaseResources/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/release/packageReleaseResources/compile-file-map.properties
? android/compat-pointer-events/build/intermediates/incremental/release/packageReleaseResources/merger.xml
? android/compat-pointer-events/build/intermediates/java_res/debug/processDebugJavaRes/out/META-INF/compat-pointer-events_debug.kotlin_module
? android/compat-pointer-events/build/intermediates/java_res/release/processReleaseJavaRes/out/META-INF/compat-pointer-events_release.kotlin_module
? android/compat-pointer-events/build/intermediates/javac/debug/compileDebugJavaWithJavac/classes/com/sanad/compat/pointerevents/BuildConfig.class
? android/compat-pointer-events/build/intermediates/javac/release/compileReleaseJavaWithJavac/classes/com/sanad/compat/pointerevents/BuildConfig.class
? android/compat-pointer-events/build/intermediates/lint_model/release/generateReleaseLintModel/module.xml
? android/compat-pointer-events/build/intermediates/lint_model/release/generateReleaseLintModel/release-artifact-dependencies.xml
? android/compat-pointer-events/build/intermediates/lint_model/release/generateReleaseLintModel/release-artifact-libraries.xml
? android/compat-pointer-events/build/intermediates/lint_model/release/generateReleaseLintModel/release.xml
? android/compat-pointer-events/build/intermediates/lint_model_metadata/release/writeReleaseLintModelMetadata/lint-model-metadata.properties
? android/compat-pointer-events/build/intermediates/local_aar_for_lint/release/out.aar
? android/compat-pointer-events/build/intermediates/local_only_symbol_list/debug/parseDebugLocalResources/R-def.txt
? android/compat-pointer-events/build/intermediates/local_only_symbol_list/release/parseReleaseLocalResources/R-def.txt
? android/compat-pointer-events/build/intermediates/manifest_merge_blame_file/debug/processDebugManifest/manifest-merger-blame-debug-report.txt
? android/compat-pointer-events/build/intermediates/manifest_merge_blame_file/release/processReleaseManifest/manifest-merger-blame-release-report.txt
? android/compat-pointer-events/build/intermediates/merged_java_res/debug/mergeDebugJavaResource/feature-compat-pointer-events.jar
? android/compat-pointer-events/build/intermediates/merged_java_res/release/mergeReleaseJavaResource/feature-compat-pointer-events.jar
? android/compat-pointer-events/build/intermediates/merged_manifest/debug/processDebugManifest/AndroidManifest.xml
? android/compat-pointer-events/build/intermediates/merged_manifest/release/processReleaseManifest/AndroidManifest.xml
? android/compat-pointer-events/build/intermediates/nested_resources_validation_report/debug/generateDebugResources/nestedResourcesValidationReport.txt
? android/compat-pointer-events/build/intermediates/nested_resources_validation_report/release/generateReleaseResources/nestedResourcesValidationReport.txt
? android/compat-pointer-events/build/intermediates/runtime_library_classes_jar/release/bundleLibRuntimeToJarRelease/classes.jar
? android/compat-pointer-events/build/intermediates/source_set_path_map/release/mapReleaseSourceSetPaths/file-map.txt
? android/compat-pointer-events/build/intermediates/symbol_list_with_package_name/debug/generateDebugRFile/package-aware-r.txt
? android/compat-pointer-events/build/intermediates/symbol_list_with_package_name/release/generateReleaseRFile/package-aware-r.txt
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/counters.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/last-build.bin
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/classpath-snapshot/shrunk-classpath-snapshot.bin
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/local-state/build-history.bin
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/counters.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/last-build.bin
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/classpath-snapshot/shrunk-classpath-snapshot.bin
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/local-state/build-history.bin
? android/compat-pointer-events/build/outputs/aar/compat-pointer-events-debug.aar
? android/compat-pointer-events/build/outputs/aar/compat-pointer-events-release.aar
? android/compat-pointer-events/build/outputs/logs/manifest-merger-debug-report.txt
? android/compat-pointer-events/build/outputs/logs/manifest-merger-release-report.txt
? android/compat-pointer-events/build/tmp/compileDebugJavaWithJavac/previous-compilation-data.bin
? android/compat-pointer-events/build/tmp/compileReleaseJavaWithJavac/previous-compilation-data.bin
? android/compat-pointer-events/build/tmp/kotlin-classes/debug/META-INF/compat-pointer-events_debug.kotlin_module
? android/compat-pointer-events/build/tmp/kotlin-classes/debug/com/facebook/react/uimanager/ReactPointerEventsView.class
? android/compat-pointer-events/build/tmp/kotlin-classes/release/META-INF/compat-pointer-events_release.kotlin_module
? android/compat-pointer-events/build/tmp/kotlin-classes/release/com/facebook/react/uimanager/ReactPointerEventsView.class
? docs/SANAD_WAVE_1_BATCH_1_TOAST_INTEGRATION_REPORT.md
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/01_welcome_fr.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/01_welcome_fr.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/02_welcome_after_wait_fr.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/03_welcome_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/03_welcome_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/04_access_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/04_access_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/05_demo_roles_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/05_demo_roles_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/06_workspace_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/06_workspace_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/07_declaration_list_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/07_declaration_list_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/08_declaration_detail_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/08_declaration_detail_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/09_declaration_detail_ar_corrected.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/10_welcome_restored_fr.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/listdump.xml
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/00-current-launch.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/02-after-welcome.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/03-demo-role-picker.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/04-exposed-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/05-exposed-arabic-declaration.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/06-exposed-arabic-followup.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/07-quality-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/08-quality-arabic-surveillance.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/09-quality-arabic-prevention.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/10-admin-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/11-admin-arabic-review.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/12-admin-arabic-prevention.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/13-oh-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/14-oh-arabic-followup.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/15-tech-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/16-tech-arabic-profile.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/17-tech-profile-fr.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/19-tech-home-fr.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/22-tech-profile-fr-scrolled.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/23-tech-profile-en.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/24-tech-home-en.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/25-exposed-en-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/26-exposed-en-declaration.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/27-android-back.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/28-small-screen-exposed.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/29-welcome-ar-final.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/30-final-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/31-keyboard-open.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/32-installed-build-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/33-followup-selection-loading.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/34-followup-destination-settled.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/admin-review-queue.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/admin-review-queue.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/admin-reviewer-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/admin-reviewer-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/after-android-back-from-notifications.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/after-android-back-from-notifications.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/after-welcome.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/back-reproduction-exposed-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/back-transition-access.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/back-transition-current.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/background-foreground-state.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/background-foreground-state.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/baseline-home.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/demo-picker-after-back.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/demo-role-picker-selected.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/demo-role-picker.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/demo-role-picker.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-declaration-action.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-declaration-action.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-notification-centre.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-notification-centre.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-english.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-english.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-large-font-1.3-02.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-large-font-1.3.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-large-font.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/final-french-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/final-french-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/final-post-scale-screen.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/final-post-scale-screen.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/installed-com.sanad-after-install.apk
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/installed-com.sanad-before-install.apk
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/logcat-after-launch.txt
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/logcat-prelaunch.txt
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/logcat-runtime-final.txt
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/notification-centre-back-test.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/oh-coordination-queue.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/oh-coordination-queue.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/oh-professional-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/oh-professional-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-arabic.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-arabic.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-bottom.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-fr.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-fr.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-register-quality.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-register-quality.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/profile-arabic-locale-selector.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/profile-languages-scrolled.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-arabic.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-arabic.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-english-02.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-english.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-english.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-after-keyboard-cancel.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-after-reset-tap.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-after-reset-tap.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-arabic.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-arabic.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-english-02.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-english.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-english.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-fr.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-fr.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-distributions-bottom.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-distributions-bottom.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-filters-cleared.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-filters-scrolled.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-indicators-and-charts.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-indicators-and-charts.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-calendar-date.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-calendar-date.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-date.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-filter-visible.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-filter-visible.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-oh-summary.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-oh-summary.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-reset-confirmed.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-returned.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-start-date-after-keyboard.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-start-date-entered.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-start-date-valid.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-status-filtered.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-tech-unauthorized-ar.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-tech-unauthorized-ar.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-arabic.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-arabic.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-english.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-english.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-settings.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-settings.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/uiautomator-baseline.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/welcome-fr.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-arabic-tech.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-large-font-1.3.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-role-selector-before-tech.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-role-selector-scrolled.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-role-selector-tech-visible.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-prevention-normal.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-prevention-normal.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-profile-locale.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-workspace-normal.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-workspace-normal.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/baseline-hierarchy.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/baseline-home-hierarchy.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/baseline-home-screen.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/baseline-screen.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-ar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-ar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-fr.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-fr.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-start.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-start.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-statuses-ar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-statuses-ar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-statuses-fr.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-statuses-fr.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-surveillance-ar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-surveillance-ar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-surveillance-fr.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-surveillance-fr.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-ar-verified.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-ar-verified.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-ar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-ar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-fr.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-fr.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention-start-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention-start-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-profile-current.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-profile-current.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-kpis-charts.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-kpis-charts.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-summary-charts.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-summary-charts.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-top-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-top-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-workspace-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-workspace-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-workspace.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-clear-probe.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-exact-probe.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-incomplete-iso.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-incomplete-iso.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-invalid-calendar-exact.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-invalid-calendar-exact.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-invalid-calendar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-invalid-calendar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-probe-start.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-reset.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-reversed-range.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-reversed-range.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-empty-range.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-empty-range.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-range-confirmed.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-range.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-range.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-visible.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/device-final-state.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/final-before-home.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/final-exposed-workspace.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/final-exposed-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/final-quality-home.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/git-status-final-post-report.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/git-status-final-pre-report.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/git-status-initial-full.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/installed-com.sanad-baseline.apk
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/locale-restored-french.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/logcat-after-clean-relaunch.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/logcat-before-clean-relaunch.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/logcat-runtime-final-relevant.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/post-metro-quality-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/post-relaunch-demo-picker.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/post-relaunch-hierarchy.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/post-relaunch-welcome-next.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/profile-locale-controls.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/quality-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/reduced-motion-surveillance.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/reduced-motion-surveillance.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/reduced-motion-workspace.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/reduced-motion-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/restore-locale-controls.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/restore-locale-start.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/role-selector-visible.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/rotation-surveillance-landscape.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/rotation-surveillance-landscape.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/rotation-workspace-landscape.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/rotation-workspace-landscape.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/surveillance-initial.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-enabled-accessibility-dump.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-permission-prompt.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-permission-prompt.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-relevant-logcat.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-workspace-hierarchy.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-workspace.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/accessibility-settings.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/current-screen-check.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/dark-initial-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-end-focused-fr-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-end-focused-fr-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-entry-keyboard-dismissed-fr-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-entry-keyboard-dismissed-fr-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-filter-reset-current.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-incomplete-retention-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-incomplete-retention-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-invalid-calendar-retention-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-invalid-calendar-retention-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-iso-ltr-ar-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-iso-ltr-ar-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reset-after-invalid-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reset-after-invalid-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reversed-retention-fr-verified.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reversed-retention-fr-verified.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reversed-retention-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reversed-retention-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-start-entered-fr-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-start-entered-fr-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-start-partial-current.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-valid-empty-range-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-valid-empty-range-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-valid-range-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-valid-range-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/demo-entry.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/demo-entry.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/demo-login-ar-compact-font-1_3.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/demo-login-ar-compact-font-1_3.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/final-restored-workspace-fr-exposed.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/final-restored-workspace-fr-exposed.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font-1_3-demo-roles-scrolled.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font-1_3-demo-roles-scrolled2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font-1_3-demo-roles.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-demo-accounts.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-demo-accounts2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-demo-accounts3.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-demo-accounts4.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-initial-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-login-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/landscape-initial-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/onboarding-ar-compact-font-1_3.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/onboarding-ar-compact-font-1_3.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/onboarding-next.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/onboarding-next.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-accessibility-availability.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-apk-identity.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-copy-manifest-exclusions.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-copy-manifest.csv
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-emulator-baseline.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-install-logcat-summary.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-installed-package.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-logcat-after-install.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-logcat-before-install.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-react-native-config.json
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/post-install-splash-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/post-install-splash-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-dark-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-dark-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-dark-landscape.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-dark-landscape.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-quality-fr-compact-top.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-quality-fr-compact-top.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font13-locale.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font13-locale2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font15-locale.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font15-locale2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font15-locale3.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-locale-current.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-ar-compact-locale.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-ar-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-ar-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-fr-bottom.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-fr-bottom.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/restored-app-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/restored-app-state2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/restored-demo-accounts.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/sanad-phase3h-debug.apk
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/sanad-phase3h-final-installed-base.apk
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/sanad-phase3h-installed-base.apk
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-compact-font-1_3-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-compact-font-1_3-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-compact-font-1_5-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-compact-font-1_5-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-date-focused.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-date-focused.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-font-1_3-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-font-1_3-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-font-1_5-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-font-1_5-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-dark-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-dark-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-dark-landscape.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-dark-landscape.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-ar-compact-top.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-ar-compact-top.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-baseline-bottom.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-baseline-bottom.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-app-start.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-app-start.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-detail.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-enabled-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-focus-step1.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-warning.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-ar-compact-font-1_3-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-ar-compact-font-1_3-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-ar-compact-font-1_5-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-ar-compact-font-1_5-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-compact-font-1_3-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-compact-font-1_3-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-compact-font-1_5-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-compact-font-1_5-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-dark-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-dark-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-dark-landscape.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-dark-landscape.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact-role-scroll-left.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact-role-scroll-left.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact-scrolled.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact-scrolled.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-fr-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-fr-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-fr-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-fr-compact.xml
? src/components/__tests__/aes-toast.test.tsx
? src/components/saved/AesToast.tsx
```

### After this batch (git status --porcelain=v2 --untracked-files=all)

```text
1 .M N... 100644 100644 100644 7ebde224caeea82f90dec394e7d6fc0f128937c2 7ebde224caeea82f90dec394e7d6fc0f128937c2 App.test.tsx
1 .M N... 100644 100644 100644 4a2edb0716a241507501340c5e91d3c0e913688f 4a2edb0716a241507501340c5e91d3c0e913688f App.tsx
1 .M N... 100644 100644 100644 7a2f90df93df3050e9b622bf9bf32e1830adb30d 7a2f90df93df3050e9b622bf9bf32e1830adb30d android/.gradle/8.11.1/executionHistory/executionHistory.bin
1 .M N... 100644 100644 100644 fabbd51ffeb012554fc90b545634baac27698902 fabbd51ffeb012554fc90b545634baac27698902 android/.gradle/8.11.1/executionHistory/executionHistory.lock
1 .M N... 100644 100644 100644 7161696ae047b732f8c161a5ed24ae4138998af3 7161696ae047b732f8c161a5ed24ae4138998af3 android/.gradle/8.11.1/fileHashes/fileHashes.bin
1 .M N... 100644 100644 100644 a288daa6a1c676c073a0a96beae5ef8163d1f027 a288daa6a1c676c073a0a96beae5ef8163d1f027 android/.gradle/8.11.1/fileHashes/fileHashes.lock
1 .M N... 100644 100644 100644 a6e04bcfb8ba8d04cfdff06e29ef805cc3147991 a6e04bcfb8ba8d04cfdff06e29ef805cc3147991 android/.gradle/8.11.1/fileHashes/resourceHashesCache.bin
1 .M N... 100644 100644 100644 b842a3136218436a177150242b95ef37cd399931 b842a3136218436a177150242b95ef37cd399931 android/.gradle/buildOutputCleanup/buildOutputCleanup.lock
1 .M N... 100644 100644 100644 284c775e1c063d507ff7bf72f665e3571422cfa4 284c775e1c063d507ff7bf72f665e3571422cfa4 android/.gradle/buildOutputCleanup/outputFiles.bin
1 .M N... 100644 100644 100644 5db72533edad03d4ec6c34bb0a0f4ac0f4be9a5f 5db72533edad03d4ec6c34bb0a0f4ac0f4be9a5f android/.gradle/file-system.probe
1 .M N... 100644 100644 100644 6df79aeac792d095bdf34ba760449dfa3aa464eb 6df79aeac792d095bdf34ba760449dfa3aa464eb android/compat/build/.transforms/9bc5c0576752baf13c4091f3f41586c3/transformed/classes/classes_dex/classes.dex
1 .D N... 100644 100644 000000 67180b7cfd0d46b90a880c205b461a01a0bc966e 67180b7cfd0d46b90a880c205b461a01a0bc966e android/compat/build/.transforms/f60866945425cf8151f5c39319cd56e8/transformed/bundleLibRuntimeToDirDebug/bundleLibRuntimeToDirDebug_dex/com/facebook/react/uimanager/ReactPointerEventsView.dex
1 .M N... 100644 100644 100644 2e6b1dd29403c08fa71a8baef5a9fd41856e06bb 2e6b1dd29403c08fa71a8baef5a9fd41856e06bb android/compat/build/intermediates/aar_main_jar/debug/syncDebugLibJars/classes.jar
1 .M N... 100644 100644 100644 850f2f25ee37d9deeb3d3ca42fba4e727ad304a3 850f2f25ee37d9deeb3d3ca42fba4e727ad304a3 android/compat/build/intermediates/compile_library_classes_jar/debug/bundleLibCompileToJarDebug/classes.jar
1 .M N... 100644 100644 100644 22b2957df36474e2487ecd042dbbc2a31e5beca5 22b2957df36474e2487ecd042dbbc2a31e5beca5 android/compat/build/intermediates/incremental/debug-mergeJavaRes/merge-state
1 .M N... 100644 100644 100644 c89c19f2b7d8ce065164b30b0ab6e8505b2b5993 c89c19f2b7d8ce065164b30b0ab6e8505b2b5993 android/compat/build/intermediates/incremental/debug/packageDebugResources/compile-file-map.properties
1 .M N... 100644 100644 100644 455f78803e1559be5d4eaa94180859a63b8823a2 455f78803e1559be5d4eaa94180859a63b8823a2 android/compat/build/intermediates/incremental/debug/packageDebugResources/merger.xml
1 .M N... 100644 100644 100644 325df75f5f84fafd8cd7926cb48164ba9145d85f 325df75f5f84fafd8cd7926cb48164ba9145d85f android/compat/build/intermediates/incremental/mergeDebugJniLibFolders/merger.xml
1 .M N... 100644 100644 100644 140edd1e79a1a38deaab609cbbc120820b8f8f05 140edd1e79a1a38deaab609cbbc120820b8f8f05 android/compat/build/intermediates/incremental/mergeDebugShaders/merger.xml
1 .M N... 100644 100644 100644 24a1137d1e632e083b477f29dba626c96dce6840 24a1137d1e632e083b477f29dba626c96dce6840 android/compat/build/intermediates/incremental/packageDebugAssets/merger.xml
1 .D N... 100644 100644 000000 1e9f2ca4d180a083a06174d407c30581ce729120 1e9f2ca4d180a083a06174d407c30581ce729120 android/compat/build/intermediates/java_res/debug/processDebugJavaRes/out/META-INF/compat_debug.kotlin_module
1 .M N... 100644 100644 100644 094fd8ffd2005f15c785fb2698be6b5ef4c66100 094fd8ffd2005f15c785fb2698be6b5ef4c66100 android/compat/build/intermediates/merged_java_res/debug/mergeDebugJavaResource/feature-compat.jar
1 .D N... 100644 100644 000000 1e9f2ca4d180a083a06174d407c30581ce729120 1e9f2ca4d180a083a06174d407c30581ce729120 android/compat/build/intermediates/runtime_library_classes_dir/debug/bundleLibRuntimeToDirDebug/META-INF/compat_debug.kotlin_module
1 .D N... 100644 100644 000000 7bf1f55c76b44aaaaf56b0cb33d9325772af564c 7bf1f55c76b44aaaaf56b0cb33d9325772af564c android/compat/build/intermediates/runtime_library_classes_dir/debug/bundleLibRuntimeToDirDebug/com/facebook/react/uimanager/ReactPointerEventsView.class
1 .M N... 100644 100644 100644 c208b91e38451777a8d8bd6d17b3e775b0bdf569 c208b91e38451777a8d8bd6d17b3e775b0bdf569 android/compat/build/intermediates/runtime_library_classes_jar/debug/bundleLibRuntimeToJarDebug/classes.jar
1 .M N... 100644 100644 100644 a450009cb07e58ba1a054eed10ee833c3a63338f a450009cb07e58ba1a054eed10ee833c3a63338f android/compat/build/outputs/aar/compat-debug.aar
1 .M N... 100644 100644 100644 35e8f4d01cf17f676b8679451a9624c019b6d986 35e8f4d01cf17f676b8679451a9624c019b6d986 android/compat/build/outputs/logs/manifest-merger-debug-report.txt
1 .D N... 100644 100644 000000 1e9f2ca4d180a083a06174d407c30581ce729120 1e9f2ca4d180a083a06174d407c30581ce729120 android/compat/build/tmp/kotlin-classes/debug/META-INF/compat_debug.kotlin_module
1 .D N... 100644 100644 000000 7bf1f55c76b44aaaaf56b0cb33d9325772af564c 7bf1f55c76b44aaaaf56b0cb33d9325772af564c android/compat/build/tmp/kotlin-classes/debug/com/facebook/react/uimanager/ReactPointerEventsView.class
1 .M N... 100644 100644 100644 5589fde93a971fe0d6b58081a24c687efde71a49 5589fde93a971fe0d6b58081a24c687efde71a49 src/components/__tests__/saved-progress-components.test.tsx
1 .M N... 100644 100644 100644 ae9e43773b5c1f4932537436e04adf7c974518bb ae9e43773b5c1f4932537436e04adf7c974518bb src/components/index.ts
1 .M N... 100644 100644 100644 6afd4f3f040a17bceaf4e10a588ed46f7880809e 6afd4f3f040a17bceaf4e10a588ed46f7880809e src/components/saved/AnimatedProgressCard.tsx
1 .M N... 100644 100644 100644 0b0ca29bc0d3e6da10f85feee3581d2d0caed69a 0b0ca29bc0d3e6da10f85feee3581d2d0caed69a src/components/saved/CircleProgress.tsx
1 .M N... 100644 100644 100644 4050d6e176e60ad94164f56b75342b80fec6acec 4050d6e176e60ad94164f56b75342b80fec6acec src/components/saved/ProgressIndicator.tsx
1 .M N... 100644 100644 100644 d7fb9923638172775b06d01b2202c88c5c85a899 d7fb9923638172775b06d01b2202c88c5c85a899 src/features/aes-guardian/__tests__/declaration-workflow.test.tsx
1 .M N... 100644 100644 100644 09ce7ad8996af4781f37eef37d396cb0934381e6 09ce7ad8996af4781f37eef37d396cb0934381e6 src/features/aes-guardian/__tests__/oh-coordination-batch6-acceptance.test.tsx
1 .M N... 100644 100644 100644 fc1408d88c7bb294fa3d2520b7865a432e54b2be fc1408d88c7bb294fa3d2520b7865a432e54b2be src/features/aes-guardian/screens/CreateCoordinationScreen.tsx
1 .M N... 100644 100644 100644 ef575afa7083ca628d6294d325c8282cebc8e437 ef575afa7083ca628d6294d325c8282cebc8e437 src/features/aes-guardian/screens/DeclarationFormScreen.tsx
1 .M N... 100644 100644 100644 b4cb125c084ae30d8d07e446af214423e77cc861 b4cb125c084ae30d8d07e446af214423e77cc861 src/features/aes-guardian/screens/NotificationCentreScreen.tsx
1 .M N... 100644 100644 100644 cef0ffce2dc390c1d865217017ea1c239e9a87cf cef0ffce2dc390c1d865217017ea1c239e9a87cf src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx
1 .M N... 100644 100644 100644 8d4064cf6764bb932b50a2b96b0077d80d09d7a0 8d4064cf6764bb932b50a2b96b0077d80d09d7a0 src/localization/index.ts
? android/compat-pointer-events/build/generated/source/buildConfig/debug/com/sanad/compat/pointerevents/BuildConfig.java
? android/compat-pointer-events/build/generated/source/buildConfig/release/com/sanad/compat/pointerevents/BuildConfig.java
? android/compat-pointer-events/build/intermediates/aapt_friendly_merged_manifests/debug/processDebugManifest/aapt/AndroidManifest.xml
? android/compat-pointer-events/build/intermediates/aapt_friendly_merged_manifests/debug/processDebugManifest/aapt/output-metadata.json
? android/compat-pointer-events/build/intermediates/aapt_friendly_merged_manifests/release/processReleaseManifest/aapt/AndroidManifest.xml
? android/compat-pointer-events/build/intermediates/aapt_friendly_merged_manifests/release/processReleaseManifest/aapt/output-metadata.json
? android/compat-pointer-events/build/intermediates/aar_main_jar/debug/syncDebugLibJars/classes.jar
? android/compat-pointer-events/build/intermediates/aar_main_jar/release/syncReleaseLibJars/classes.jar
? android/compat-pointer-events/build/intermediates/aar_metadata/debug/writeDebugAarMetadata/aar-metadata.properties
? android/compat-pointer-events/build/intermediates/aar_metadata/release/writeReleaseAarMetadata/aar-metadata.properties
? android/compat-pointer-events/build/intermediates/annotation_processor_list/debug/javaPreCompileDebug/annotationProcessors.json
? android/compat-pointer-events/build/intermediates/annotation_processor_list/release/javaPreCompileRelease/annotationProcessors.json
? android/compat-pointer-events/build/intermediates/annotations_typedef_file/debug/extractDebugAnnotations/typedefs.txt
? android/compat-pointer-events/build/intermediates/annotations_typedef_file/release/extractReleaseAnnotations/typedefs.txt
? android/compat-pointer-events/build/intermediates/compile_library_classes_jar/debug/bundleLibCompileToJarDebug/classes.jar
? android/compat-pointer-events/build/intermediates/compile_library_classes_jar/release/bundleLibCompileToJarRelease/classes.jar
? android/compat-pointer-events/build/intermediates/compile_r_class_jar/debug/generateDebugRFile/R.jar
? android/compat-pointer-events/build/intermediates/compile_r_class_jar/release/generateReleaseRFile/R.jar
? android/compat-pointer-events/build/intermediates/compile_symbol_list/debug/generateDebugRFile/R.txt
? android/compat-pointer-events/build/intermediates/compile_symbol_list/release/generateReleaseRFile/R.txt
? android/compat-pointer-events/build/intermediates/default_proguard_files/global/proguard-android-optimize.txt-8.6.0
? android/compat-pointer-events/build/intermediates/default_proguard_files/global/proguard-android.txt-8.6.0
? android/compat-pointer-events/build/intermediates/default_proguard_files/global/proguard-defaults.txt-8.6.0
? android/compat-pointer-events/build/intermediates/full_jar/release/createFullJarRelease/full.jar
? android/compat-pointer-events/build/intermediates/incremental/debug-mergeJavaRes/merge-state
? android/compat-pointer-events/build/intermediates/incremental/debug/packageDebugResources/compile-file-map.properties
? android/compat-pointer-events/build/intermediates/incremental/debug/packageDebugResources/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/mergeDebugJniLibFolders/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/mergeDebugShaders/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/mergeReleaseJniLibFolders/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/mergeReleaseShaders/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/packageDebugAssets/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/packageReleaseAssets/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/release-mergeJavaRes/merge-state
? android/compat-pointer-events/build/intermediates/incremental/release/mergeReleaseResources/compile-file-map.properties
? android/compat-pointer-events/build/intermediates/incremental/release/mergeReleaseResources/merger.xml
? android/compat-pointer-events/build/intermediates/incremental/release/packageReleaseResources/compile-file-map.properties
? android/compat-pointer-events/build/intermediates/incremental/release/packageReleaseResources/merger.xml
? android/compat-pointer-events/build/intermediates/java_res/debug/processDebugJavaRes/out/META-INF/compat-pointer-events_debug.kotlin_module
? android/compat-pointer-events/build/intermediates/java_res/release/processReleaseJavaRes/out/META-INF/compat-pointer-events_release.kotlin_module
? android/compat-pointer-events/build/intermediates/javac/debug/compileDebugJavaWithJavac/classes/com/sanad/compat/pointerevents/BuildConfig.class
? android/compat-pointer-events/build/intermediates/javac/release/compileReleaseJavaWithJavac/classes/com/sanad/compat/pointerevents/BuildConfig.class
? android/compat-pointer-events/build/intermediates/lint_model/release/generateReleaseLintModel/module.xml
? android/compat-pointer-events/build/intermediates/lint_model/release/generateReleaseLintModel/release-artifact-dependencies.xml
? android/compat-pointer-events/build/intermediates/lint_model/release/generateReleaseLintModel/release-artifact-libraries.xml
? android/compat-pointer-events/build/intermediates/lint_model/release/generateReleaseLintModel/release.xml
? android/compat-pointer-events/build/intermediates/lint_model_metadata/release/writeReleaseLintModelMetadata/lint-model-metadata.properties
? android/compat-pointer-events/build/intermediates/local_aar_for_lint/release/out.aar
? android/compat-pointer-events/build/intermediates/local_only_symbol_list/debug/parseDebugLocalResources/R-def.txt
? android/compat-pointer-events/build/intermediates/local_only_symbol_list/release/parseReleaseLocalResources/R-def.txt
? android/compat-pointer-events/build/intermediates/manifest_merge_blame_file/debug/processDebugManifest/manifest-merger-blame-debug-report.txt
? android/compat-pointer-events/build/intermediates/manifest_merge_blame_file/release/processReleaseManifest/manifest-merger-blame-release-report.txt
? android/compat-pointer-events/build/intermediates/merged_java_res/debug/mergeDebugJavaResource/feature-compat-pointer-events.jar
? android/compat-pointer-events/build/intermediates/merged_java_res/release/mergeReleaseJavaResource/feature-compat-pointer-events.jar
? android/compat-pointer-events/build/intermediates/merged_manifest/debug/processDebugManifest/AndroidManifest.xml
? android/compat-pointer-events/build/intermediates/merged_manifest/release/processReleaseManifest/AndroidManifest.xml
? android/compat-pointer-events/build/intermediates/nested_resources_validation_report/debug/generateDebugResources/nestedResourcesValidationReport.txt
? android/compat-pointer-events/build/intermediates/nested_resources_validation_report/release/generateReleaseResources/nestedResourcesValidationReport.txt
? android/compat-pointer-events/build/intermediates/runtime_library_classes_jar/release/bundleLibRuntimeToJarRelease/classes.jar
? android/compat-pointer-events/build/intermediates/source_set_path_map/release/mapReleaseSourceSetPaths/file-map.txt
? android/compat-pointer-events/build/intermediates/symbol_list_with_package_name/debug/generateDebugRFile/package-aware-r.txt
? android/compat-pointer-events/build/intermediates/symbol_list_with_package_name/release/generateReleaseRFile/package-aware-r.txt
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/inputs/source-to-output.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/counters.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/file-to-id.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/id-to-file.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab.keystream
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab.values.at
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab_i
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/caches-jvm/lookups/lookups.tab_i.len
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/cacheable/last-build.bin
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/classpath-snapshot/shrunk-classpath-snapshot.bin
? android/compat-pointer-events/build/kotlin/compileDebugKotlin/local-state/build-history.bin
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/inputs/source-to-output.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-attributes.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/class-fq-name-to-source.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/internal-name-to-source.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/proto.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/jvm/kotlin/source-to-classes.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/counters.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/file-to-id.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/id-to-file.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab.keystream
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab.keystream.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab.values.at
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab_i
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/caches-jvm/lookups/lookups.tab_i.len
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/cacheable/last-build.bin
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/classpath-snapshot/shrunk-classpath-snapshot.bin
? android/compat-pointer-events/build/kotlin/compileReleaseKotlin/local-state/build-history.bin
? android/compat-pointer-events/build/outputs/aar/compat-pointer-events-debug.aar
? android/compat-pointer-events/build/outputs/aar/compat-pointer-events-release.aar
? android/compat-pointer-events/build/outputs/logs/manifest-merger-debug-report.txt
? android/compat-pointer-events/build/outputs/logs/manifest-merger-release-report.txt
? android/compat-pointer-events/build/tmp/compileDebugJavaWithJavac/previous-compilation-data.bin
? android/compat-pointer-events/build/tmp/compileReleaseJavaWithJavac/previous-compilation-data.bin
? android/compat-pointer-events/build/tmp/kotlin-classes/debug/META-INF/compat-pointer-events_debug.kotlin_module
? android/compat-pointer-events/build/tmp/kotlin-classes/debug/com/facebook/react/uimanager/ReactPointerEventsView.class
? android/compat-pointer-events/build/tmp/kotlin-classes/release/META-INF/compat-pointer-events_release.kotlin_module
? android/compat-pointer-events/build/tmp/kotlin-classes/release/com/facebook/react/uimanager/ReactPointerEventsView.class
? docs/SANAD_WAVE_1_BATCH_1_TOAST_INTEGRATION_REPORT.md
? docs/research/open-source/batch-05/BATCH_05_FULL_REPORT.md
? docs/research/open-source/batch-05/FEATURE_GAP_MAPPING.md
? docs/research/open-source/batch-05/FINAL_REPORT.md
? docs/research/open-source/batch-05/INTEGRATION_OPPORTUNITIES.md
? docs/research/open-source/batch-05/NEW_CANDIDATE_CATALOGUE.md
? docs/research/open-source/batch-05/NEXT_IMPLEMENTATION_BATCHES.md
? docs/research/open-source/batch-05/PREVIOUS_BATCH_RECONCILIATION.md
? docs/research/open-source/batch-05/README.md
? docs/research/open-source/batch-05/REJECTED_AND_DEFERRED.md
? docs/research/open-source/wave-1/batch-2/GIT_STATUS_AFTER_PORCELAIN_V2.txt
? docs/research/open-source/wave-1/batch-2/GIT_STATUS_BEFORE_PORCELAIN_V2.txt
? docs/research/open-source/wave-1/batch-2/SANAD_WAVE_1_BATCH_2_PROGRESS_COMPONENTS_REPORT.md
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/01_welcome_fr.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/01_welcome_fr.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/02_welcome_after_wait_fr.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/03_welcome_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/03_welcome_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/04_access_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/04_access_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/05_demo_roles_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/05_demo_roles_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/06_workspace_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/06_workspace_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/07_declaration_list_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/07_declaration_list_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/08_declaration_detail_ar.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/08_declaration_detail_ar.xml
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/09_declaration_detail_ar_corrected.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/10_welcome_restored_fr.png
? docs/screenshots/SANAD_ARABIC_RTL_REMEDIATION/listdump.xml
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/00-current-launch.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/02-after-welcome.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/03-demo-role-picker.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/04-exposed-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/05-exposed-arabic-declaration.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/06-exposed-arabic-followup.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/07-quality-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/08-quality-arabic-surveillance.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/09-quality-arabic-prevention.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/10-admin-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/11-admin-arabic-review.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/12-admin-arabic-prevention.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/13-oh-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/14-oh-arabic-followup.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/15-tech-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/16-tech-arabic-profile.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/17-tech-profile-fr.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/19-tech-home-fr.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/22-tech-profile-fr-scrolled.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/23-tech-profile-en.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/24-tech-home-en.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/25-exposed-en-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/26-exposed-en-declaration.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/27-android-back.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/28-small-screen-exposed.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/29-welcome-ar-final.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/30-final-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/31-keyboard-open.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/32-installed-build-arabic-home.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/33-followup-selection-loading.png
? docs/screenshots/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION/34-followup-destination-settled.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/admin-review-queue.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/admin-review-queue.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/admin-reviewer-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/admin-reviewer-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/after-android-back-from-notifications.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/after-android-back-from-notifications.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/after-welcome.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/back-reproduction-exposed-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/back-transition-access.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/back-transition-current.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/background-foreground-state.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/background-foreground-state.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/baseline-home.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/demo-picker-after-back.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/demo-role-picker-selected.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/demo-role-picker.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/demo-role-picker.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-declaration-action.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-declaration-action.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-notification-centre.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-notification-centre.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-english.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-english.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-large-font-1.3-02.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-large-font-1.3.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace-large-font.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/exposed-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/final-french-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/final-french-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/final-post-scale-screen.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/final-post-scale-screen.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/installed-com.sanad-after-install.apk
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/installed-com.sanad-before-install.apk
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/logcat-after-launch.txt
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/logcat-prelaunch.txt
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/logcat-runtime-final.txt
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/notification-centre-back-test.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/oh-coordination-queue.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/oh-coordination-queue.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/oh-professional-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/oh-professional-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-arabic.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-arabic.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-bottom.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-fr.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-overview-fr.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-register-quality.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/prevention-register-quality.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/profile-arabic-locale-selector.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/profile-languages-scrolled.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-arabic.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-arabic.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-english-02.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-english.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace-english.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/quality-staff-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-after-keyboard-cancel.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-after-reset-tap.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-after-reset-tap.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-arabic.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-arabic.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-english-02.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-english.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-english.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-fr.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-dashboard-fr.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-distributions-bottom.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-distributions-bottom.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-filters-cleared.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-filters-scrolled.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-indicators-and-charts.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-indicators-and-charts.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-calendar-date.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-calendar-date.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-date.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-filter-visible.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-invalid-filter-visible.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-oh-summary.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-oh-summary.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-reset-confirmed.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-returned.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-start-date-after-keyboard.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-start-date-entered.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-start-date-valid.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-status-filtered.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-tech-unauthorized-ar.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/surveillance-tech-unauthorized-ar.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-arabic.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-arabic.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-english.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-english.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-settings.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-profile-settings.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-workspace.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/tech-admin-workspace.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/uiautomator-baseline.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/welcome-fr.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-arabic-tech.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-large-font-1.3.png
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-role-selector-before-tech.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-role-selector-scrolled.xml
? docs/screenshots/SANAD_PHASE3D_DEVICE_ACCEPTANCE/workspace-role-selector-tech-visible.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-prevention-normal.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-prevention-normal.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-profile-locale.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-workspace-normal.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/arabic-workspace-normal.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/baseline-hierarchy.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/baseline-home-hierarchy.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/baseline-home-screen.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/baseline-screen.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-ar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-ar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-fr.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-fr.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-start.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-start.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-statuses-ar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-statuses-ar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-statuses-fr.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-prevention-statuses-fr.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-surveillance-ar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-surveillance-ar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-surveillance-fr.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-surveillance-fr.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-ar-verified.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-ar-verified.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-ar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-ar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-fr.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/compact-workspace-fr.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention-start-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention-start-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-prevention.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-profile-current.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-profile-current.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-kpis-charts.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-kpis-charts.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-summary-charts.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-summary-charts.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-top-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance-top-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-surveillance.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-workspace-clean.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-workspace-clean.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-workspace.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/dark-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-clear-probe.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-exact-probe.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-incomplete-iso.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-incomplete-iso.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-invalid-calendar-exact.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-invalid-calendar-exact.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-invalid-calendar.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-invalid-calendar.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-probe-start.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-reset.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-reversed-range.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-reversed-range.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-empty-range.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-empty-range.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-range-confirmed.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-range.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-valid-range.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/date-visible.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/device-final-state.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/final-before-home.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/final-exposed-workspace.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/final-exposed-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/final-quality-home.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/git-status-final-post-report.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/git-status-final-pre-report.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/git-status-initial-full.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/installed-com.sanad-baseline.apk
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/locale-restored-french.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/logcat-after-clean-relaunch.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/logcat-before-clean-relaunch.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/logcat-runtime-final-relevant.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/post-metro-quality-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/post-relaunch-demo-picker.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/post-relaunch-hierarchy.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/post-relaunch-welcome-next.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/profile-locale-controls.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/quality-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/reduced-motion-surveillance.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/reduced-motion-surveillance.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/reduced-motion-workspace.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/reduced-motion-workspace.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/restore-locale-controls.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/restore-locale-start.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/role-selector-visible.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/rotation-surveillance-landscape.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/rotation-surveillance-landscape.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/rotation-workspace-landscape.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/rotation-workspace-landscape.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/surveillance-initial.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-enabled-accessibility-dump.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-permission-prompt.png
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-permission-prompt.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-relevant-logcat.txt
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-workspace-hierarchy.xml
? docs/screenshots/SANAD_PHASE3E_RUNTIME_GAP_CLOSURE/talkback-workspace.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/accessibility-settings.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/current-screen-check.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/dark-initial-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-end-focused-fr-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-end-focused-fr-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-entry-keyboard-dismissed-fr-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-entry-keyboard-dismissed-fr-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-filter-reset-current.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-incomplete-retention-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-incomplete-retention-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-invalid-calendar-retention-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-invalid-calendar-retention-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-iso-ltr-ar-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-iso-ltr-ar-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reset-after-invalid-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reset-after-invalid-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reversed-retention-fr-verified.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reversed-retention-fr-verified.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reversed-retention-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-reversed-retention-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-start-entered-fr-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-start-entered-fr-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-start-partial-current.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-valid-empty-range-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-valid-empty-range-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-valid-range-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/date-valid-range-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/demo-entry.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/demo-entry.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/demo-login-ar-compact-font-1_3.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/demo-login-ar-compact-font-1_3.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/final-restored-workspace-fr-exposed.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/final-restored-workspace-fr-exposed.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font-1_3-demo-roles-scrolled.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font-1_3-demo-roles-scrolled2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font-1_3-demo-roles.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-demo-accounts.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-demo-accounts2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-demo-accounts3.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-demo-accounts4.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-initial-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/font15-login-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/landscape-initial-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/onboarding-ar-compact-font-1_3.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/onboarding-ar-compact-font-1_3.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/onboarding-next.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/onboarding-next.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-accessibility-availability.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-apk-identity.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-copy-manifest-exclusions.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-copy-manifest.csv
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-emulator-baseline.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-install-logcat-summary.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-installed-package.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-logcat-after-install.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-logcat-before-install.txt
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/phase3h-react-native-config.json
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/post-install-splash-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/post-install-splash-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-dark-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-dark-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-dark-landscape.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-fr-dark-landscape.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-quality-fr-compact-top.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/prevention-quality-fr-compact-top.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font13-locale.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font13-locale2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font15-locale.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font15-locale2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-font15-locale3.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-locale-current.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-ar-compact-locale.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-ar-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-ar-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-fr-bottom.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-fr-bottom.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-fr.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/profile-quality-fr.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/restored-app-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/restored-app-state2.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/restored-demo-accounts.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/sanad-phase3h-debug.apk
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/sanad-phase3h-final-installed-base.apk
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/sanad-phase3h-installed-base.apk
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-compact-font-1_3-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-compact-font-1_3-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-compact-font-1_5-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-ar-compact-font-1_5-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-date-focused.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-date-focused.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-font-1_3-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-font-1_3-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-font-1_5-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-compact-font-1_5-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-dark-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-dark-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-dark-landscape.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-fr-dark-landscape.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-ar-compact-top.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-ar-compact-top.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-baseline-bottom.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-baseline-bottom.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/surveillance-quality-fr-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-app-start.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-app-start.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-detail.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-enabled-state.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-focus-step1.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/talkback-warning.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-ar-compact-font-1_3-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-ar-compact-font-1_3-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-ar-compact-font-1_5-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-ar-compact-font-1_5-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-compact-font-1_3-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-compact-font-1_3-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-compact-font-1_5-accepted.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-compact-font-1_5-accepted.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-dark-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-dark-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-dark-landscape.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-fr-dark-landscape.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact-role-scroll-left.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact-role-scroll-left.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact-scrolled.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact-scrolled.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-ar-compact.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-fr-baseline.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-fr-baseline.xml
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-fr-compact.png
? docs/screenshots/SANAD_PHASE3H_DEVICE_ACCEPTANCE/workspace-quality-fr-compact.xml
? src/components/__tests__/aes-toast.test.tsx
? src/components/saved/AesToast.tsx
```
