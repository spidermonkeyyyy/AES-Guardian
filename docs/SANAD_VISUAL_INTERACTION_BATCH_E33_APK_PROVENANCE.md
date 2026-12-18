# SANAD — UX & Interaction Quality — Batch E33
## Installed APK Provenance and Source/Runtime Mismatch Investigation

**Overall finding: LIKELY STALE PACKAGE / PROVENANCE UNKNOWN**

The isolated emulator package is consistent with an existing 0.1.0 debug-style
build, but the live package cannot be tied to the exact current HEAD or to a
specific source revision. The strongest source/runtime mismatch evidence is
the first-aid gate and E28 Education action: current source hides
checklist/timer content and includes a direct Academy action, while the E30
runtime showed both the old timer/checklist and no direct Education Academy
action.

No build, install, source correction or app-data change was performed.

## 1. Repository preservation baseline

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial/final worktree status in E33:
  - 32 modified tracked entries,
  - 32 untracked entries,
  - 64 porcelain entries total.
- Existing source, reports, screenshots, untracked files and Android/Gradle
  artifacts were preserved.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No build, install, uninstall, emulator reset, app-data clear or record change
  occurred.

## 2. Live package metadata

The live package was inspected while `sanad-e20-isolated` was running.

Observed package fields:

- package name: `com.sanad`
- versionName: `0.1.0`
- versionCode: `1`
- minSdk: `24`
- targetSdk: `35`
- APK signing version: `2`
- splits: `base`
- primary ABI: `x86_64`
- data directory: `/data/user/0/com.sanad`
- base APK path:
  `/data/app/~~Q-dFphNx17HzjJ7ZUx0Q7g==/com.sanad-sA12yB_zYBKbEjrKk2qOJw==/base.apk`
- first install time: `2026-12-03 00:51:26`
- last update time: `2026-12-03 00:51:26`

The live package signature's package-signature record was present, but a full
certificate dump and installed-base-APK SHA-256 could not be obtained because
the emulator was stopped and direct pull from the app's private `/data/app`
path was unavailable without destructive or elevated operations.

No live package hash is claimed.

## 3. Repository build artifacts

The repository contains:

### Debug APK

- path:
  `android/app/build/outputs/apk/debug/app-debug.apk`
- size:
  `156,537,479` bytes
- SHA-256:
  `63B45BEC7F808EC1135D37258F282334C1E14A36B6F3C51A9A383E98FABDA082`
- creation time:
  `2026-11-24 22:18:30`
- last-write time:
  `2026-12-03 00:50:59`
- output metadata:
  - applicationId `com.sanad`
  - variant `debug`
  - versionCode `1`
  - versionName `0.1.0`
  - minSdk `24`

Signing:

- debug certificate
- signer SHA-256:
  `129273adc2ac2a82e9e7ac06ad4aca7cb2893a6981ccd5b5b3afe44f67857da5`

This APK hash exactly matches the hash recorded in the E20 isolated-AVD report
as the installed SANAD APK. It does not, by itself, prove exact source revision.

### Release APK

- path:
  `android/app/build/outputs/apk/release/app-release-unsigned.apk`
- size:
  `67,760,711` bytes
- SHA-256:
  `8356A93F84A56AABC84AA21156AC172EB7E4C129589B62DFFB284C6B21EF5B80`

It was not the package observed in E30 and has no release signing certificate
in the repository output name.

### Debug JavaScript bundle

- path:
  `android/app/build/generated/assets/createBundleDebugJsAndAssets/index.android.bundle`
- SHA-256:
  `8687DCDA276B2AB61F2750AEDC282A3624D6EDAA354864B09E6379BA323D242C`
- size:
  `3,090,336` bytes
- last-write time:
  `2026-12-03 00:50:53`

The bundle timestamp predates the current repository APK debug timestamp by
6 seconds. It is the existing generated debug bundle, not evidence that it
matches the latest source tree.

## 4. Build provenance evidence

The repository has:

- Gradle debug and release outputs,
- version metadata `0.1.0`,
- debug signing configuration,
- generated JavaScript bundle,
- historical reports recording APK builds and installations,
- no reliable embedded source-commit identifier found in the inspected APK
  metadata.

The live package was first/last updated at `00:51:26`; the repository debug APK
was last written at `00:50:59`. This is close timing, but close timing alone
does not establish identity or source revision.

The E20 report establishes that an installed isolated-AVD package matched the
repository debug APK hash `63B45BEC...`. E33 cannot confirm that E32 still ran
the exact same package without pulling and hashing it under a live device.

The live package source revision is therefore **UNKNOWN**.

## 5. Source/runtime comparison

### A. First-aid publication gate

Current source:

- `CLINICAL_PROTOCOL_CONFIG.validationStatus` is
  `pending_physician_approval`,
- `UrgentFirstAidScreen` computes `clinicalContentApproved` only for
  `approved` or `published`,
- pending mode initializes `steps=[]`,
- wash/rinse/antiseptic rendering is wrapped by the approval condition,
- timer UI is wrapped by the same condition,
- timer interval is only created from `running=true`.

E30 runtime:

- visible “ne pas faire saigner la plaie” warning,
- visible wash/rinse/antiseptic checklist,
- visible 5-minute timer and 05:00,
- visible timer start/reset controls.

Classification: **CONFIRMED SOURCE/RUNTIME MISMATCH**

The mismatch is clear in source versus runtime. It is likely stale-package
behavior, but the exact source revision cannot be proven.

No clinical approval is implied.

### B. Nurse Education Academy action

Current source:

- `NurseEducationHomeScreen` retains the Help/glossary action,
- it adds `nurse-education-academy`,
- it navigates to root `academy`,
- it uses existing `nurse.education.academyTitle` and
  `nurse.education.academyDescription` localization keys.

E30 runtime:

- Education showed the existing Help/glossary action,
- no direct Academy action was visible.

Classification: **CONFIRMED SOURCE/RUNTIME MISMATCH**

Likely stale package; exact source revision unknown.

### C. Help and Back navigation

Current source:

- origin-preserving `navigation.goBack()` is used when `canGoBack()` is true,
- direct guest fallback navigates to `academy`,
- direct nurse fallback navigates to `aesGuardianWorkspace`,
- direct labels use Academy/nurse-workspace localized keys.

E30 runtime:

- visible Back from Help returned to Education,
- native Back returned to Education,
- guest root Back exited to Android launcher,
- the direct guest/nurse fallback labels were not fully exercised.

Classification:

- origin-preserving Help Back: **NOT REPRODUCED AS A CURRENT-SOURCE DEFECT**
- guest root Back: **RUNTIME DEFECT STILL UNCONFIRMED**
- direct fallback label behavior: **PROVENANCE UNKNOWN**

The guest root exit may be current React Navigation behavior rather than a
missing fallback; direct guest Help with no origin was not fully runtime-
tested.

### D. Capture rapid edits

Current source:

- `fieldsRef.current` receives each React state update,
- the latest ref is used for flush and save,
- the debounce is replaced on field changes,
- save queue serializes draft and record operations.

E30 runtime:

- after two synthetic text operations, the reopened value showed
  `E30_synthetic_first_editE30_synthetic_latest_edit`.

The E30 automation used Android text-entry plus `CTRL+A` behavior. It could
have appended rather than selected/replaced the EditText. This is not enough
to prove the current React field logic is defective.

Classification: **RUNTIME DEFECT STILL UNCONFIRMED**

No current source test confirms the concatenated Android behavior.

### E. Repeated Back

Current source:

- capture has navigation-blur and app-background draft flush,
- capture Care navigation opens Personal Care,
- native stack and bottom-tab state remain navigation-dependent,
- no explicit route-reset result was observed in source tests.

E30 runtime:

- repeated Back moved capture -> Personal Care -> first-aid,
- it did not settle at nurse Home/workspace.

Classification: **RUNTIME DEFECT STILL UNCONFIRMED**

It could be stale package navigation code or a real current-source back-stack
issue. E30 did not reproduce it in a current verified package.

## 6. E30 issue disposition table

| E30 finding | Disposition | Evidence |
|---|---|---|
| First-aid checklist/timer visible | **CONFIRMED SOURCE/RUNTIME MISMATCH**, likely stale package | Current source gate hides content; runtime exposed it |
| Direct Education Academy action missing | **CONFIRMED SOURCE/RUNTIME MISMATCH**, likely stale package | Current source includes action; runtime Education did not |
| Rapid-edit concatenation | **RUNTIME DEFECT STILL UNCONFIRMED** | Could be Android `CTRL+A`/text selection behavior; source uses latest ref |
| Repeated Back reaching first-aid | **RUNTIME DEFECT STILL UNCONFIRMED** | Not reproduced in a current verified package |
| Guest root Back to launcher | **RUNTIME DEFECT STILL UNCONFIRMED** | Current source has guest reset logic; direct no-origin behavior requires current package reproduction |

## 7. Mismatch conclusions

Likely explanation:

- the isolated AVD ran an older installed debug package,
- that package lacked E25/E27/E28 source behavior,
- E30 first-aid mismatch is therefore strongest evidence of a stale APK,
- exact source revision remains unknown because no live APK hash could be
  collected without an emulator run and no embedded commit record is available.

It is not safe to claim that the live package is definitively old solely from
the observed behavior. It is safe to classify the package source as unknown
and the source/runtime differences as mismatches.

## 8. Remaining unknowns

- exact live installed APK SHA-256,
- exact APK signing certificate serial from the live package,
- whether the live package was rebuilt or installed after current source
  changes,
- exact source commit used for the live package,
- whether rapid concatenation reproduces without `adb` text automation,
- whether repeated capture Back reproduces in the current package.

## 9. Proposed build/install plan

This plan requires explicit owner authorization before execution.

### Build variant

- variant: `debug`
- command:
  `.\gradlew.bat assembleDebug`
- working directory:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\android`

The build will use the repository's current dirty worktree. Any source changes
already present must be included in the build-input description.

### Expected output

- `android/app/build/outputs/apk/debug/app-debug.apk`

### Provenance capture

Before install:

1. record `git rev-parse HEAD`,
2. record `git status --porcelain` counts and names,
3. hash the output APK,
4. record `output-metadata.json`,
5. record debug signing certificate,
6. record package version/name,
7. save build log and timestamps.

### Target isolation

- launch only `sanad-e20-isolated`,
- install with `adb -s emulator-5554 install -r` only if the emulator serial
  is confirmed,
- do not use `l3andalib`,
- do not use `-r` semantics that may replace app data unless a separate
  approval explicitly permits package replacement,
- do not clear, wipe or reset app data.

The existing package and records will remain unless package replacement is
authorized and the existing test setup confirms preservation.

### Stop/rollback conditions

- stop if the wrong emulator serial appears,
- stop if package name/hash cannot be recorded,
- stop if the build produces release instead of debug,
- stop if app data is unexpectedly cleared,
- stop if pre-existing source or clinical files are modified,
- do not wipe AVD or uninstall to recover.

## 10. Authorization required

Separate explicit authorization is required for:

- starting `sanad-e20-isolated`,
- building the debug APK,
- installing or replacing `com.sanad`,
- rerunning first-aid or capture/device mutations.

No build or install is authorized by E33.

## 11. Recommendation for E34

E34 should be deployment verification and comparison:

1. build a debug APK from the current HEAD,
2. record source and APK hash,
3. install only on `sanad-e20-isolated`,
4. verify first-aid gate,
5. verify Education direct Academy action,
6. rerun Help Back,
7. rerun rapid edits with normal selection behavior,
8. rerun repeated native Back,
9. only after current-package verification, classify or fix remaining issues.
