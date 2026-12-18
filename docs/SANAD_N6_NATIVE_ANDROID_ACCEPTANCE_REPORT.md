# SANAD N6 Native Android Acceptance Report

## 1. Executive summary and disposition

**N6 BLOCKED — A critical fresh-APK startup failure prevents reliable native Android acceptance.**

The Android `debug` build completed and installed, but crashes at the app entrance with `View config getter callback for component RNSVGPath must be a function (received undefined)`. This occurs before N1–N5 workflows can run. To meet the request for current-app screenshots, the working-tree JavaScript was then served through Metro to the pre-existing APK's native emulator host. This enabled broad, genuine current-source UI captures and exposed a Favorites render-time crash. A narrow source fix now routes that error through the existing localized loading/error/retry UI; its regression test passes. **The Favorites change has not been rebuilt into a fresh APK, and Metro-backed screenshots do not prove the fresh APK works.**

The collection contains 54 genuine emulator PNGs and diagnostic UI hierarchies. Source/Jest checks pass. The most important unresolved limits are the fresh APK startup crash, invalid bundled Academy source URLs, workflows requiring persisted data, and untested native interaction states.

## 2. Live initial and final repository state

At the recorded start of N6: branch `migration/aes-guardian`, HEAD `6613859de9978f0de6ad048cfd758fcd26a70a35`, 399 porcelain entries (154 modified, 1 pre-existing deletion, 244 untracked, 0 staged). The pre-existing deletion was `src/assets/images/welcome/sanad-welcome-illustration.png` and was left untouched.

At final verification: same branch and HEAD; 402 porcelain entries (154 modified, 1 pre-existing deletion, 247 untracked, 0 staged). The branch remains ahead of `origin/migration/aes-guardian` by 2 commits. N6 report/manifest and the current-source screenshot collection are present in the worktree. The Favorites screen and its test are untracked working-tree files and remain unstaged. Existing modifications, screenshots, Android files and app data were not intentionally discarded or overwritten.

**Preservation exception:** an earlier troubleshooting attempt inadvertently ran Gradle from the repository root and altered 10 already-modified tracked `android/.gradle` cache files. The saved pre-build snapshot did not include that cache directory, so those files could not be restored byte-for-byte. Other tracked Android paths with exact saved copies (76 files) were restored from the snapshot. The 10 cache files remain present; no Android files were cleaned or deleted by N6. Nine untracked Android Java/XML files identified in the initial state were left untouched. This exception is disclosed rather than represented as full byte-for-byte preservation.

The original repository APK remains byte-identical: 152,788,238 bytes; SHA-256 `5DFADA98A49D980C2F4E3EC1867B5DEF83D48275D4DBCFB06D549FAB3080676A`.

## 3. Documents consulted

Reviewed the SANAD prompt standard; master requirements and decision register; Dr. Unslopovich diagnosis and relevant visit record; N1, N2, N3, N4 and N5 implementation reports; Ground Zero screenshot manifest and original images; H1 haptic and Motion & Tactile records; Navigation Continuity, UX Refinement and Liquid Glass navigation records; and the relevant Academy validation/loader behavior and product decisions for Nurse, Academy independence, local-only behavior and navigation.

The three original “Prompt Claude For UX Ideas” conversations were not found in the repository. Consolidated research records were used; no claim is made that the missing transcripts were consulted. The intentional Personal Care `ScrollView`, constrained navigation labels, local-only mode and limits on authentication/back-navigation changes were preserved.

## 4. Build environment and exact build outcome

- Host: Windows; OpenJDK 17.0.3; Gradle wrapper 8.11.1; Android Gradle Plugin 8.6.0; React Native 0.76.9; Kotlin 1.9.25; Android compile/target SDK 35.
- Device: emulator `sdk_gphone16k_x86_64`, serial `emulator-5554`; Android 16/API 36; 1220 x 2712 pixels at 480 dpi. Not a physical device.
- Build attempts in the long-path/link-based project first failed to resolve React Native through linked dependencies and later encountered CMake/Ninja `build.ninja still dirty after 100 tries`. A physically short project copy at `C:\N6proj` and temporary Metro resolver setup avoided those path-related build failures.
- Successful command, run against that isolated short-path copy:

  ```powershell
  .\android\gradlew.bat -p .\android :app:assembleDebug --offline --console=plain --no-daemon --project-cache-dir 'C:\Users\User\.copilot\session-state\431514d0-1a5e-4915-a5ad-a54a03b0fb6b\files\N6-project-cache' --max-workers=1 -PreactNativeArchitectures=x86_64
  ```

- Result: `BUILD SUCCESSFUL in 9m 8s` (266 actionable tasks), variant `debug`.
- APK: `C:\N6proj\android\app\build\outputs\apk\debug\app-debug.apk`, 135,400,027 bytes; SHA-256 `63C28B5E016792E9FEA26B2165CC38130597B561D8B824C946C4F5FB8001133B`.
- Build logs are retained outside the repository in the session files (`N6-build-attempt-1.log` and `N6-build-attempt-3.log` through `N6-build-attempt-9.log`).
- Build output included Metro configuration warnings for unrecognized `server.forwardClientLogs` and `watcher.unstable_*` options, and an Android SDK XML version warning. They did not prevent packaging.

The build succeeded; the APK did not pass runtime startup. `SvgPackage` was found in generated package registration and APK DEX, so the exact `RNSVGPath` cause remains unconfirmed. No speculative Gradle, native registration or dependency changes were made. The successful APK predates the Favorites source correction and was not rebuilt afterward.

## 5. APK installation and launch outcome

The fresh APK was installed without clearing app data:

```powershell
adb -s emulator-5554 install -r C:\N6proj\android\app\build\outputs\apk\debug\app-debug.apk
adb -s emulator-5554 shell am force-stop com.sanad
adb -s emulator-5554 shell monkey -p com.sanad 1
```

Install succeeded. Launch displayed a React Native redbox at SplashScreen: `View config getter callback for component RNSVGPath must be a function (received undefined)`. Logcat recorded the same ReactNativeJS exception. This is a startup failure, not a successful fresh-build runtime check.

The pre-existing repository APK was restored via `adb install -r` without clearing app data. For current-source screenshots, Metro was started for the working tree and connected with `adb reverse tcp:8081 tcp:8081`. The old APK's native host then rendered the current JavaScript bundle. This is native emulator rendering of current working-tree JS, but the native binary is not the fresh N6 build. The fresh APK was not launched after the Favorites correction. App data was not wiped.

## 6. N1–N5 acceptance matrix

| Batch | Result | Emulator evidence and limits |
|---|---|---|
| N1 — Typography, scaling, Arabic RTL | **Partial; not accepted on fresh APK** | Metro-backed captures include French and Arabic Home in Light/Dark, Access in French/English/Arabic, and French Dark screens at font scales 1.3 and 1.5. Visible Arabic direction and mixed Arabic/Latin labels render; larger-font Home, Care Hub and declaration layouts are represented. No systematic text clipping/overlap audit across all screens, Light/Dark Access combinations in every language, synthetic italic/letter-spacing audit, or fresh-APK confirmation. |
| N2 — Error handling and data entry | **Not accepted** | Declaration initial step/date picker and incident capture were opened. No draft restoration, local persistence, submit/correction, duplicate-write, database-error injection, retry-after-read-failure or unsaved-navigation test was performed. No data was intentionally saved or modified. |
| N3 — Nurse Home and hierarchy | **Partial** | Current-source French and Arabic Home screenshots in Light/Dark show the urgent report panel, secondary new-report/incidents cards, one Academy entry and the five-tab navigation. Tested navigation reached several app screens. Proactive follow-up banner behavior and all touch/navigation paths were not established. No redesign was made. |
| N4 — FlatList runtime behavior | **Not accepted** | Care Hub was observed empty; no >20-entry fixture or row-recycling/scroll stress test. The separate Help & Glossary list displayed terms, but this does not establish Academy Glossary list acceptance. Academy Search/landing could not load bundled content. Favorites now shows a retryable error instead of crashing in Metro-backed JS; no populated Favorites data was tested. |
| N5 — Press, haptics, back and duplicate actions | **Not accepted** | Current-source screens and navigation were reachable through Metro, and one Care Hub-to-Home hardware-Back path was observed. Ripple bounds/colors, elevated shadow clipping, disabled/loading feedback, action locks, Access duplicate transition protection and detail-screen internal headers were not systematically tested. No physical haptic verification; no predictive-back architecture changes. |

## 7. Native workflow results

Observed with the pre-existing native host loading current working-tree JS over Metro:

- AccessScreen offline notice in French Light/Dark, English Dark and Arabic Dark; French/English/Arabic labels and Arabic right-to-left layout are visible. Demo-account entry screen was captured, but repeat-transition protection was not tested.
- Nurse Home, Profile, Personal Care, empty Nurse Care Hub, incident capture, declaration form/date picker, Education entry, Help & Glossary term list, and Academy landing/search/favorites states.
- Hardware Back from the Care Hub returned to Nurse Home. Root Home Back exited to the Android launcher; relaunch returned to the welcome/Splash route.
- Academy Favorites crashed before correction because it synchronously invoked bundled Academy loading during render. It now uses the existing `usePublishedAcademy` and `AcademyLoadStateView` loading/error/retry flow. After the change, Favorites displayed a localized retryable content-load failure instead of a React Native render redbox. Retrying does not repair the invalid underlying content.

Not exercised: declaration draft restore/save/submit/details, correction loading/validation/submit, Nurse incident restore/persistence/details/PDF, Personal Care consultation persistence/duplicate taps, recovery from injected local database failures, incident population, and safe persistence-failure boundaries. No writes or real records were intentionally created or replaced.

## 8. French/Arabic, theme and font-scale results

Default scale 1.0, 1.3 and 1.5 were used; emulator scale was restored to 1.0 afterward. Home was captured French Light/Dark and Arabic Light/Dark. Access offline presentation was captured French Light/Dark, Arabic Dark at 1.5, and English Dark at 1.5. Declaration form was captured French Light and Dark at 1.5; Care Hub was captured French Dark at 1.3.

These are visual samples from the Metro-backed current JS, not evidence that every text surface or language/theme combination passed on the fresh APK. Arabic text and mixed Latin “SANAD” direction look appropriately arranged in the captured Home and Access views. Detailed typography rules, forms/error messages across every step, scroll reachability at large scale, and all Light/Dark combinations remain unverified. No TalkBack or 200% font requirement was applied.

## 9. Ripple, tactile feedback and navigation

No reliable pressed-frame screenshot was obtained. Android ripple colors/bounds on pills, rounded cards, headers and elevated shadows are **unverified**. Disabled/loading action behavior and duplicate-tap persistence protection were not tested. No haptic action was validated on physical hardware; emulator output is not treated as physical-device evidence. No haptics were added.

The app's five-tab bar is visible and unchanged in Home captures. The limited Care Hub → Home hardware Back path worked in the Metro-backed session. AccessScreen, DeclarationDetailsScreen, NurseIncidentDetailScreen, HelpGlossaryScreen, guest Academy exit/fallback, empty-stack behavior and exact-once internal detail headers were not fully tested. Root Home Back exited to Android launcher and relaunch returned to welcome; predictive-back behavior was not verified. No custom-back/predictive-back architecture change was made.

## 10. FlatList runtime observations

No performance or correctness claim is made for the four target collections. Nurse Care Hub was empty; no >20-row synthetic data was introduced. A populated Help & Glossary list is a different screen and is not accepted as Academy Glossary evidence. Academy content validation prevented populated Academy landing/search/favorites behavior. After the Favorites correction, the route rendered its retryable error state, but no real favorites or session-progress behavior was tested. Scrolling, row recycling, keyboard interaction, search/filter accuracy, and Arabic/French variable-height rows remain unverified. `PersonalCareScreen` remains a `ScrollView`, as intended; no profiling or FPS/memory measurement was performed.

## 11. PDF and biometric behavior

PDF generation, Android share sheet, per-page `DEMO - UNOFFICIAL` watermark, native Arabic PDF shaping, sensitive-field exclusions, and export failure behavior were not tested. No share receipt by another app/person is claimed. Biometrics were not tested; the opt-in/off-by-default product decision was not changed.

## 12. Screenshot inventory and Ground Zero correction

The original N6 evidence collection remains under `docs/screenshots/SANAD_N6_ANDROID_ACCEPTANCE/`; its manifest lists **54 genuine PNG captures** (44 numbered captures and 10 supplementary captures). Following the user's request for a full capture of the current app, a separate collection was captured at `docs/screenshots/SANAD_CURRENT_APP_FULL_2026-12-10/`, containing **82 genuine emulator PNGs** and a collection-specific `MANIFEST.md`. It covers reachable welcome/access, Nurse tabs, forms, Education/Help Glossary, Academy error states, language/theme variants, and labeled font-scale captures. The new set includes duplicate, transient, error, launcher, and developer-warning images, all explicitly labeled rather than presented as distinct successful screens. It is not possible to reach every workflow or populate Academy content under the current runtime limitations.

Most app screens in the new collection show working-tree JavaScript served through Metro to the pre-existing APK native host. They are genuine Android emulator screenshots, but not fresh-debug-APK runtime evidence. Screens from the old APK are marked reference-only in the original manifest. XML hierarchy dumps are diagnostics, not screenshots. No existing screenshot was deleted or fabricated.

The clearly mislabeled captures were visually audited and renamed while preserving their image bytes: the Android launcher was not AccessScreen, the French Light Personal Care view was not Nurse Care Hub, the earlier Favorites image was a React Native redbox, and several Education/Help Glossary/Academy captures had inaccurate screen labels. Ground Zero entries `24_NurseHome_ar_light_top.png` and `25_NurseHome_ar_light_scrolled.png` were corrected to identify the older Arabic Profile images they actually show; originals remain intact. Current Arabic Nurse Home captures are in the N6 collection.

## 13. Defects found, severity, evidence and resolution

| Severity | Finding and evidence | Resolution / status |
|---|---|---|
| **Critical — acceptance blocker** | Fresh debug APK installs but crashes before the first app screen with the `RNSVGPath` view-config error; reproduced on Android 16 emulator and in ReactNativeJS logcat. | Unresolved. Registration is present in build output; no confirmed root cause or safe narrow native fix. N6 remains blocked. |
| **Major — Academy content unavailable** | Bundled Academy validation rejects 11 source records because their URLs are not valid HTTPS URLs. Metro-backed landing/search fail; pre-fix Favorites threw. | No source/citation changes made because source/reference approval is required. Retry communicates failure but does not restore content. |
| **Major — Favorites render crash (corrected in working-tree JS)** | Genuine pre-fix Favorites redbox captures `30_...pre-fix-redbox.png` and `31_...pre-fix-redbox-log2.png`; validation error was thrown synchronously while rendering. | Reused `usePublishedAcademy` and `AcademyLoadStateView` for loading/error/retry; added regression coverage. Focused test: 13/13 passed. This correction was not rebuilt into the fresh APK, so native-binary verification remains outstanding. |

No additional source defect was fixed. No database or clinical/source content changes were made.

## 14. Exact test commands and results

| Command | Result |
|---|---|
| `.\android\gradlew.bat -p .\android :app:assembleDebug --offline --console=plain --no-daemon --project-cache-dir 'C:\Users\User\.copilot\session-state\431514d0-1a5e-4915-a5ad-a54a03b0fb6b\files\N6-project-cache' --max-workers=1 -PreactNativeArchitectures=x86_64` | Exit 0; `BUILD SUCCESSFUL` in 9m 8s; `debug` APK. |
| `npx jest --runInBand src/features/academy/__tests__/favorites.test.tsx` | Exit 0; 1 suite, 13 tests passed. A pre-existing React `act(...)` warning from `ThemeProvider` was logged. |
| `npx jest --runInBand` | Exit 0; 106 suites and 1,942 tests passed; 0 snapshots; 173.775 s. |
| `npm run typecheck` | Exit 0; `tsc --noEmit`. |
| `npm run lint` | Exit 0; 0 errors, 379 warnings. |
| `git diff --check` | Exit 0; emitted existing LF/CRLF working-tree notices. |
| `adb -s emulator-5554 install -r ...app-debug.apk`, force-stop and `monkey -p com.sanad 1` | Install succeeded; launch failed with the `RNSVGPath` redbox. |
| `adb reverse tcp:8081 tcp:8081` with Metro serving the working tree | Enabled current-JS screen exploration on the pre-existing native host; not a fresh APK launch pass. |

Jest and TypeScript results are source/mock checks. Gradle is build verification. Metro-backed emulator captures are native rendering of current JavaScript with a pre-existing Android binary. Fresh-APK runtime verification failed. No physical-device verification was performed.

## 15. Remaining limitations and unverified items

- Fresh debug APK crashes on startup; no rebuild/runtime run after the Favorites correction.
- Academy's 11 invalid bundled source URLs block real Academy content, search and favorites. Approved source/reference corrections are outside N6's safe correction scope.
- No local database failure injection, draft restore, submission, correction, incident detail or populated data workflow.
- No >20-item datasets; FlatList performance/recycling/filter/keyboard checks remain open.
- No systematic ripple, disabled/loading, duplicate-write, physical haptic, PDF/share, biometric, predictive-back or all-route header verification.
- No FPS, memory, or startup performance measurements.
- The final recorded emulator font scale is 1.0. Emulator only; no physical device was available.
- Ten pre-existing tracked Gradle cache files could not be byte-for-byte restored after the earlier root build; see Section 2.

## 16. Repository preservation statement

The existing branch, HEAD, unrelated working-tree modifications, pre-existing deletion, pre-existing screenshots, Ground Zero originals, app data and original repository APK were preserved. Current-source screenshot files and N6 documentation remain in the worktree; nothing was staged or committed. No reset, clean, stash, checkout, branch switch, push, fetch, pull, dependency install, database migration/schema change or app-data wipe was performed. The earlier tracked `.gradle` cache modification exception is disclosed in Section 2. Screenshot filename corrections were moves only; original image contents were retained.

## 17. P-step confirmation and final disposition

No P-step implementation was started. No following batch was started. The next product-development decision remains dependent on the user's completed main SANAD research master document.

**N6 BLOCKED — the fresh current-source debug APK fails at startup, preventing reliable native Android acceptance.** Broad current-JavaScript emulator screenshots and source-level regression checks are complete, but they do not substitute for a working fresh native APK or the unexecuted persistence, populated-list, ripple, tactile, PDF and biometric checks.
