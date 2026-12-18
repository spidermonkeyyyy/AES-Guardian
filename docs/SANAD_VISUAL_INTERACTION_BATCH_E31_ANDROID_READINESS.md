# SANAD — UX & Interaction Quality — Batch E31
## Android Runtime Readiness and Non-Destructive Device Provisioning Audit

**Overall classification: READY WITH LIMITATIONS**

The Android SDK and emulator component are installed, WHPX acceleration is
usable, two existing AVDs are present, and both target API 36 with an installed
16 KB page-size Google APIs system image. No emulator was launched and no AVD
was changed. The `ANDROID_SDK_ROOT` environment variable currently points to a
directory that does not exist; the SDK used by the project and tools is
`C:\Users\User\AppData\Local\Android\Sdk`.

## 1. Repository preservation

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial worktree:
  - 32 modified tracked entries,
  - 32 untracked entries,
  - 64 porcelain entries total.
- Existing source, tests, reports, generated Android/Gradle files and app data
  were preserved.
- No source, test or configuration file was changed.
- No build, install, uninstall or SANAD launch occurred.
- No emulator launch, AVD reset, data clear or SDK modification occurred.
- No environment variable or PATH change occurred.

## 2. SDK environment

Environment values observed:

- `ANDROID_HOME=C:\Users\User\AppData\Local\Android\Sdk`
- `ANDROID_SDK_ROOT=C:\Users\User\Local\Android\Sdk`
- Detected SDK candidate:
  `C:\Users\User\AppData\Local\Android\Sdk`

The `ANDROID_SDK_ROOT` path does not exist and is inconsistent with
`ANDROID_HOME`. The active installed SDK is at
`C:\Users\User\AppData\Local\Android\Sdk`.

No environment change was performed.

## 3. Installed SDK components

At `C:\Users\User\AppData\Local\Android\Sdk`:

| Component | Installed |
|---|---|
| `platform-tools` | Yes |
| `emulator` | Yes |
| `cmdline-tools` | Yes |
| Android platforms | API 34, 35, 36, 37.0 |
| Build tools | 34.0.0, 35.0.0, 36.0.0 |
| System images | Android 35 Google APIs, Android 36/36.1 Google APIs, Android 36 16KB, Android 37.0 16KB |

Notable exact system-image directories:

- `system-images\android-35\google_apis`
- `system-images\android-36\google_apis`
- `system-images\android-36\google_apis_ps16k`
- `system-images\android-36.1\google_apis`
- `system-images\android-36.1\google_apis_ps16k`
- `system-images\android-37.0\google_apis_ps16k`

The emulator package is installed and versioned.

Emulator:

```text
Android emulator version 37.3.10.0
Build 16970787
Graphics backend: gfxstream
```

## 4. ADB status

ADB executable:

```text
C:\Users\User\AppData\Local\Android\Sdk\platform-tools\adb.exe
```

ADB:

```text
Android Debug Bridge version 1.0.41
Version 37.0.3-16887417
Running on Windows 10.0.26200
```

Final `adb devices -l` result:

```text
List of devices attached
```

No emulator or physical Android device is currently connected.

## 5. Emulator executable

Located at:

```text
C:\Users\User\AppData\Local\Android\Sdk\emulator\emulator.exe
```

Acceleration check:

```text
WHPX(10.0.26200) is installed and usable.
```

Windows Hypervisor Platform acceleration is available.

## 6. Existing AVD inventory

`emulator -list-avds` reports:

1. `l3andalib`
2. `sanad-e20-isolated`

### l3andalib

Observed:

- target/API: 36
- ABI: x86_64
- profile: custom `l3andalib`
- image:
  `system-images\android-36\google_apis_ps16k\x86_64`
- portrait
- density: 480 dpi
- 1220 x 2712 pixels
- RAM: 2048 MB
- data partition: 10 GB
- keyboard: enabled
- Play Store: disabled

This AVD is suitable for API compatibility testing, but it is an existing app
AVD and may contain prior data. E30 must not clear or reset it.

### sanad-e20-isolated

Observed:

- target/API: 36
- ABI: x86_64
- profile: Pixel 6
- image:
  `system-images\android-36\google_apis_ps16k\x86_64`
- portrait
- density: 420 dpi
- 1080 x 2400 pixels
- RAM: 2 GB
- data partition: 10 GB
- keyboard: no in the stored config
- Play Store: disabled

The existing isolated AVD is the safer non-destructive candidate for the
SANAD E30 journey because its purpose and isolated app sandbox are documented
from earlier device evidence.

No launch or app-data check was performed in E31.

## 7. SANAD project compatibility

The project configuration is compatible with Android API 36 AVDs:

- `minSdk=24`
- `compileSdk=35`
- `targetSdk=35`
- build tools 35.0.0

An API 36 emulator is compatible with an app targeting API 35.

Existing AVD profiles are more recent than the target SDK but should not
require source changes for standard runtime testing.

## 8. Readiness classification

**READY WITH LIMITATIONS**

Reasons:

- SDK exists,
- emulator exists,
- ADB works,
- WHPX acceleration is usable,
- API 35/36/37 platforms and 16 KB system images are installed,
- two existing API 36 AVDs are available,
- no provisioning is necessary to launch an existing AVD.

Limitations:

- no AVD is currently running,
- `ANDROID_SDK_ROOT` is invalid,
- AVD launch should be explicitly approved because runtime launch is outside
  this read-only batch,
- existing app/data state must be preserved,
- no physical device is required but none is connected.

## 9. Recommended non-destructive provisioning and configuration

No provisioning is needed for readiness.

Before E30:

1. Correct or align environment variables in a later explicitly authorized
   environment step:
   - set `ANDROID_SDK_ROOT` to
     `C:\Users\User\AppData\Local\Android\Sdk`,
   - or remove `ANDROID_SDK_ROOT` and rely on `ANDROID_HOME`.

This is a session/environment adjustment, not an SDK modification.
Owner approval is recommended before changing persistent machine variables.

2. Prefer launching the existing `sanad-e20-isolated` AVD.

No AVD creation or modification is required.

Alternative:

- use `l3andalib` only if the separate existing app sandbox is intentionally
  accepted and preserved,
- do not reset, uninstall or clear either AVD.

Disk implications:

- no new component or image is required,
- exact free-disk space was not measured,
- launching an existing AVD reuses its existing virtual disk.

## 10. E30 emulator target recommendation

Recommended existing target:

- AVD: `sanad-e20-isolated`
- API: 36
- system image: `google_apis_ps16k` / x86_64
- profile: Pixel 6
- resolution: 1080 x 2400
- density: 420 dpi
- language: French at session start, then English/Arabic where required
- font scale: 1.0 for baseline acceptance
- orientation: portrait baseline

This recommendation is grounded in the existing AVD config and prior E20
device evidence. A launch will be required in a later explicitly authorized
Android batch.

The eventual E30 session must:

- use synthetic data,
- not clear or reset app data,
- not uninstall or reinstall unless separately authorized,
- not delete or overwrite existing records,
- not alter AVD files.

## 11. Proposed E32/next-batch action

E31 is complete. E30 runtime acceptance remains outstanding.

Recommended sequence:

1. owner authorization for launching an existing AVD,
2. launch `sanad-e20-isolated`,
3. verify `adb devices -l`,
4. confirm package state without reset or deletion,
5. run E30 device journey on that existing sandbox,
6. save screenshots and report under `docs/SANAD_VISUAL_INTERACTION_BATCH_E30_ANDROID_ACCEPTANCE/`.

No source or app-data change is authorized at this stage.

## 12. Preservation confirmation

E31 made no source/test/application-data change.

Only this report was created.
