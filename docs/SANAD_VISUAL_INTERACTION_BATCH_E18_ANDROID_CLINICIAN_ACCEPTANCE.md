# SANAD Visual & Interaction Quality — Batch E18
## Clinician Disambiguation Android Acceptance

**Overall: NOT ACCEPTED — runtime validation of E17 clinician changes was
blocked by the available app-data provenance.** The current E17 APK was
built and installed successfully, but clinician queue/detail behavior was
not exercised against records because none qualify as synthetic test data.

## Preservation and build

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch / HEAD before and after: `migration/aes-guardian` /
  `6613859de9978f0de6ad048cfd758fcd26a70a35` (expected HEAD matched).
- Initial porcelain: 42 entries — 23 modified tracked, 19 untracked,
  0 staged, 0 deleted.
- Final porcelain: 43 entries — 23 modified tracked, 20 untracked,
  0 staged, 0 deleted. The only additional repository file is this report.
- Existing source/test changes, reports, generated Gradle files, app data,
  and draft were retained. No E18 source or test edits were made.
- Authorized command `.\android\gradlew.bat -p .\android :app:assembleDebug`:
  **PASS**, `BUILD SUCCESSFUL`.
- APK: `android\app\build\outputs\apk\debug\app-debug.apk`,
  156,537,479 bytes; SHA-256
  `F7A6E5F200701A027C7FED773C9A838D22D25D7921D9E5A98A08A70A2CBBFC30`.
- `adb install -r`: **PASS**, installed over the existing package without
  uninstall or data clear. Pulled installed `base.apk` SHA-256 exactly
  matches the build APK. Package `com.sanad`, version `0.1.0`, code 1,
  target SDK 35. Bundle includes E17 route/title/reference keys and labels.

## Emulator configuration

- AVD `l3andalib`, serial `emulator-5554`; model `sdk_gphone16k_x86_64`.
- Android 16 / API 36; physical resolution 1220×2712; density 480 dpi;
  font scale 1.0; gesture navigation mode 2.
- Visible language remained French. The existing synthetic `NURSE-001`
  demonstration entry was used to verify workspace access and navigation.

## Runtime acceptance results

| Check | Result | Observation |
|---|---|---|
| Current E17 APK build/install | **PASS** | Build hash matched installed APK; no app-data clear. |
| French clinician queue references/date/exposure | **NOT TESTED** | Existing rows are not marked synthetic; avoided displaying/selecting them. |
| Incident detail reference matches selected queue item | **NOT TESTED** | No eligible synthetic incident could safely be opened. |
| Selected incident and Back-to-queue behavior | **NOT TESTED** | No eligible item opened; no plan action pressed. |
| French native clinician detail title | **NOT TESTED** | No safe route to detail without selecting a non-synthetic row. |
| English native clinician detail title | **NOT TESTED** | Locale was not changed because detail could not be reached. |
| Arabic title, RTL alignment and Back placement | **NOT TESTED** | Locale was not changed; no detail screen was available safely. |
| Assigned-plan cards / clinician filtering and actions | **NOT TESTED** | Pre/post database had zero care plans; queue was not opened. |
| Nurse workspace and unrelated navigation | **PASS** | Entered French nurse workspace, opened Education/Help, returned to Home. |
| E16-03 Education Help inset | **FAIL — persists** | Notice text remains visibly almost flush with its blue border. |

### Data limitation and safeguards

- Read-only pre-install and post-test snapshots each contained three incident
  rows: two recorded and one existing draft. Every row had
  `is_synthetic=0`; therefore the recorded entries did not meet E18's
  synthetic/test-only requirement. No records were manufactured or edited.
- Complete logical incident-row SHA-256 before and after was identical:
  `747861AF6BCAF08BF4E875484D005DC21A931D3B6F3D63F7AA604ABE74CC3401`.
- Care-plan count remained zero. No care plan or incident was created,
  modified, submitted, or deleted; the existing draft was not edited or
  cleaned. No locale change was made; app was left in French nurse Home.

## Genuine emulator evidence

Evidence directory:
`C:\Users\User\.copilot\session-state\9835575b-bb68-4e36-86bf-b18dfd396fd7\files\E18`

- `E18-demo-access.png` — synthetic demo-account selector.
- `E18-nurse-workspace.png` and `E18-nurse-home-final.png` — nurse workspace
  and restored French Home tab.
- `E18-education-screen.png`, `E18-glossary-screen.png`,
  `E18-help-notice.png`, `E18-workspace-return.png` — Education navigation;
  Help notice screenshot shows the remaining near-zero inset.
- `E18-installed-launch-after-wait.png` — app launch after update. No
  clinician queue/detail screenshots were captured: those would expose
  records not marked synthetic.
- Pre/post read-only SQLite snapshots and `installed-base.apk` are preserved
  in the same folder. No raw database content is reproduced here.

## Outcome and next acceptance requirement

- E17 source changes are present in the exact installed APK, but their
  clinician queue, detail identifier, selected-ID path, and FR/EN/AR native
  header behavior remain **unverified on Android**.
- To complete E18, provide an explicitly approved synthetic clinician test
  dataset through a setup that cannot write to or replace existing app data.
  Then rerun only the clinician queue/detail and locale acceptance paths.
- No APK uninstall, data clear, database reset, destructive Git operation,
  plan action, or source correction was performed. Existing worktree and
  app-data rows were preserved.
