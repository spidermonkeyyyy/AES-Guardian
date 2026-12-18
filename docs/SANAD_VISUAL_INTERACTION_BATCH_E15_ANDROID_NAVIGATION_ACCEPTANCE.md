# SANAD Visual & Interaction Quality — Batch E15
## Android Acceptance of Origin-Preserving Capture Navigation

**Overall result: PASS WITH LIMITATIONS**

All three required visible navigation paths restored their originating screen
after one Back action. The existing-capture history, three repeated Report
cycles, and focused keyboard regression check also behaved as expected.
First-aid capture parameters and internal navigation route counts were not
inspected; no inference is made about those internals.

## Preservation and environment

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD before and after: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial worktree: 19 modified tracked files, 15 untracked files,
  0 staged, 0 deleted.
- Final worktree: 19 modified tracked files, 16 untracked files,
  0 staged, 0 deleted. The only added repository file is this report.
- Existing source/test changes, E3–E14 reports, seven dirty Gradle files,
  `android/.gradle/file-system.probe`, and the synthetic draft were preserved.
- E15 made no source, test, manifest, database, migration, or dependency edits.
- Emulator: `l3andalib`, serial `emulator-5554`; Android 16, API 36;
  1220 × 2712 pixels at 480 dpi; gesture navigation (mode 2).
- Visible app language: French. Demo role `NURSE-001` was selected.
- Package: `com.sanad`, version `0.1.0` (versionCode 1), target SDK 35.

## Build and installation

- Build command: `.\android\gradlew.bat -p .\android :app:assembleDebug`
- Result: **PASS**, `BUILD SUCCESSFUL`, exit code 0.
- APK: `android\app\build\outputs\apk\debug\app-debug.apk`
- APK size: 156,537,479 bytes.
- SHA-256: `8A66F2929F6ED350FBA877C74CEDEE2B7FB9F237F730416136FF1C1F884D3B57`
- Installed with `adb install -r`: **Success**; no uninstall or data clear.
- Pulled installed `base.apk` SHA-256 matched the newly built APK exactly.

## Origin and history acceptance

| Path | Runtime observation | Result |
|---|---|---|
| Root Care → Capture → Back | Opened Report, Capture, then Care from the Capture action. Root Care CTA opened Capture; one Back restored root Personal Care. | **PASS** |
| Workspace Care tab → Capture → Back | Care CTA opened Capture; one Back restored the same Care screen and selected Care tab. | **PASS** |
| Report → Capture → Back | One Back restored Report and its selected workspace tab in each cycle. | **PASS, 3/3** |

- The root-Care test included an older Capture route beneath Care in the
  navigation history. The root CTA still returned to Care after one Back.
- One further Back from restored root Care went directly to Report; no stale
  Capture screen appeared behind the restored origin.
- Three consecutive Report cycles each required exactly one Back. No duplicate
  Capture workflow became visible and Report remained selected.
- These are visible route outcomes only. No instrumentation was available to
  inspect internal route counts, and none are inferred from screenshots.
- Required origin, history-resilience, and repeated-cycle acceptance criteria:
  **PASS** based on the visible one-Back results above.

## Regression and data checks

- Report landing capture entry continued to open the existing Capture form.
- Report first-aid card opened “Premiers gestes immédiats”; one Back restored
  Report. The screen opened with its existing defaults; no steps were changed.
- First-aid capture parameters were not introspected or independently verified.
- Keyboard check: focused the existing “Circonstances concises” field. The
  screenshot shows the complete field, existing text, and active caret above
  the open keyboard. UI hierarchy bounds: ScrollView `[0,72][1220,2640]`;
  field `[60,840][1160,1182]`.
- Dismissed the keyboard with a content drag. Existing text remained intact,
  and both `Enregistrer l’incident` and `Ma prise en charge` were visible.
- No Save action or incident submission occurred.
- Read-only database snapshots before and after both showed 3 incidents:
  IDs 1–2 remained recorded and ID 3 remained the same draft with E11/E13
  keyboard markers. No additional record or duplicate was created.
- Existing draft and app data were preserved; no app data was cleared.
- Status icons remained dark/visible against light screens; gesture navigation
  inset remained visible. No status-bar or bottom-inset regression was observed.

## Evidence and limitations

- Screenshots and UI hierarchies are preserved outside the repository at:
  `C:\Users\User\.copilot\session-state\9835575b-bb68-4e36-86bf-b18dfd396fd7\files\E15`
- Key evidence: `E15-root-care-back.png`, `E15-root-care-second-back.png`,
  `E15-workspace-care-back.png`, `E15-cycle-{1,2,3}-report.png`,
  `E15-keyboard-open.png`, `E15-keyboard-final-actions.png`,
  `E15-first-aid.png`, and corresponding XML files.
- Pre/post database snapshots are `aes_guardian.db` and
  `E15-final-aes_guardian.db` with their WAL/SHM sidecars in that evidence
  directory.
- This batch verifies visible Android behavior, not internal route structure
  or first-aid route parameter contents. No source correction was necessary.
- Overall status remains **PASS WITH LIMITATIONS** because those internal
  route details and first-aid parameter contents were not runtime-inspected.
