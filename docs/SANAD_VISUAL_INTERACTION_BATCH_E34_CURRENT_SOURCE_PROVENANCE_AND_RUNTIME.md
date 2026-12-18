# SANAD — UX & Interaction Quality — Batch E34
## Current-Source APK Provenance and Runtime Verification

**Outcome: PARTIAL — current-source identity is established and the
first-aid gate, direct Education Academy action, and Help/Back behavior pass
on the isolated emulator. Rapid-edit replacement and clinician-plan work remain
limited or not tested.**

## 1. Repository preflight

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial porcelain: 32 modified tracked entries and 32 untracked entries.
- Initial total: 64 porcelain entries.
- Final porcelain: 32 modified tracked entries and 36 untracked entries.
- Final total: 68 porcelain entries.
- The 4 new untracked entries include E34 report/screenshot artifacts and
  existing report work; pre-existing work was preserved.
- No source code or test file was edited in E34.

Relevant dirty source inputs were fingerprinted:

| Source | SHA-256 |
|---|---|
| `src/features/aes-guardian/config/clinicalProtocolConfig.ts` | `A2C1B5D4FC45A31FE2809FCE0D196F342A186591AC1CABD009A2E16206B2482F` |
| `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` | `347CEC91796CA99A6D65B2891CD1885F3FE66E3801A72EF41E82E8AE6ED7F534` |
| `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx` | `233D0F8055B3416C47705672F905D16975B7BF671F63B9733DCEE56BB19C2254` |
| `src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx` | `0A4B087945F5FE809AA17FC368A6A002FC6150A0CECD469F66F59ED64D32D289` |
| `src/navigation/AppNavigator.tsx` | `C7DE691D242C015666D753BD3F2CE7E59CA4F08577EB41B70FD9D34F30DC828C` |
| `src/localization/index.ts` | `AC6AE2F5C489843B2A23B2CEB87BC1913BB4689E67F7EED6A6DF62484FE9F9A1` |

The APK is described as built from this dirty tree at the recorded HEAD, not
as representing a clean commit.

## 2. Authorization and isolation

- Owner authorization was confirmed for starting the isolated AVD, building,
  installing, and runtime interactions.
- AVD target: `sanad-e20-isolated`
- Target serial: `emulator-5554`
- `l3andalib` was enumerated but not started or modified.
- The emulator remains running at session close.

The target serial was never inferred: it was observed in `adb devices -l` after
starting only `sanad-e20-isolated`.

## 3. Isolated package and fixture preflight

Before installation:

- package name: `com.sanad`
- versionName: `0.1.0`
- versionCode: `1`
- first install: `2026-12-03 00:51:26`
- last update: `2026-12-03 00:51:26`
- signing: APK signing version 2
- application data directory: `/data/user/0/com.sanad`

Pre-install incident snapshot:

- total incidents: `3`
- recorded synthetic incidents: `2`
- recorded IDs: `1` and `2`
- draft incidents: `1`
- care plans: `0`

Both fixture incidents #1 and #2 have `is_synthetic=1`.

The fixture snapshot was not exposed beyond aggregate/status data in this
report.

## 4. Dirty-source build provenance

Build command, run from `android`:

```powershell
.\gradlew.bat assembleDebug
```

Build:

- start: `2026-12-03T20:33:54.8000765+01:00`
- result: `BUILD SUCCESSFUL in 2m 24s`
- APK:
  `android/app/build/outputs/apk/debug/app-debug.apk`
- size: `156,537,479` bytes
- APK SHA-256:
  `B33DA33594421C3B4EDD0C4E9E66D7EA1E6A01D8BA9484BE6B7D463FB7FBA362`
- APK last write:
  `2026-12-03 20:36:18`
- output metadata:
  - applicationId `com.sanad`
  - variant `debug`
  - versionCode `1`
  - versionName `0.1.0`

Debug signing:

- signer: Android Debug
- certificate SHA-256:
  `129273adc2ac2a82e9e7ac06ad4aca7cb2893a6981ccd5b5b3afe44f67857da5`

Generated debug bundle:

- SHA-256:
  `F5588163521BB851C20DA57C02D3B0E6A57A06963FECE15ADD2EC40A6465862D`
- size: `3,098,844` bytes
- last write:
  `2026-12-03 20:36:13`

## 5. Installation and installed-APK identity

Installation command targeted only `emulator-5554`:

```powershell
adb -s emulator-5554 install -r -t app-debug.apk
```

Result: `Success`.

Post-install package:

- versionName: `0.1.0`
- versionCode: `1`
- first install: `2026-12-03 00:51:26`
- last update: `2026-12-03 20:37:02`
- signing version: `2`

Installed base APK SHA-256:

`B33DA33594421C3B4EDD0C4E9E66D7EA1E6A01D8BA9484BE6B7D463FB7FBA362`

The installed APK hash exactly matches the newly built APK hash.

## 6. Preservation verification

Post-install and final database snapshots:

- total incidents: `3`
- recorded synthetic incidents: `2`
- recorded IDs: `1` and `2`
- draft incidents: `1`
- care plans: `0`

No incident was submitted or recorded by E34.

No care plan was created or assigned.

No data reset, app-data clear or database deletion occurred.

The existing draft's circumstances text remained
`E30_synthetic_first_editE30_synthetic_latest_edit`; E34 did not deliberately
edit or correct it.

`l3andalib` was not started or modified.

## 7. First-aid publication gate

**PASS**

Genuine screenshot:

- `e34-06-first-aid-current.png`

The current package displayed:

- title: “Premiers gestes immédiats”
- pending text: “Contenu en attente de validation médicale”
- neutral boundary: “SANAD ne fournit pas de protocole clinique autonome”
- in-person contact text
- incident-capture action
- Personal Care action

The hierarchy contained no:

- wash/rinse/antiseptic checklist,
- timer title,
- `05:00`,
- timer progress,
- timer start/reset controls.

No timer was started.

Absence of content is a publication-state result, not clinical approval.

## 8. Nurse Education Academy action

**PASS**

Genuine screenshots:

- `e34-08-education.png`
- `e34-09-academy-empty.png`

The Education screen showed both:

- `Glossaire des expositions`
- `Ouvrir l’Académie`

The Academy action navigated to the public Academy route.

Academy showed the honest empty state:

- “Les contenus de l’Académie sont en préparation”
- published modules would appear when ready.

No published lesson or clinical instruction was visible.

## 9. Help Back behavior

**PASS**

Genuine screenshots:

- `e34-11-help-from-education.png`
- `e34-12-help-visible-back.png`
- `e34-13-help-native-back.png`

Visible Help Back returned to Education.

Native Android Back, tested once after reopening Help, also returned to
Education.

Both behaviors preserve the Education origin in the current package.

## 10. Capture rapid edits

**PARTIAL / NOT RETESTED AS A NEW EDIT**

No new synthetic text edit was made in E34.

The existing draft restored in capture showed:

`E30_synthetic_first_editE30_synthetic_latest_edit`

This proves preservation of the existing value, but it does not prove that a
deliberate replacement of selected text works.

No fresh replacement test was performed because editing would alter the existing
draft and conflict with preservation constraints.

## 11. Repeated Back

**PASS WITH LIMITATIONS**

Genuine screenshots:

- `e34-16-native-back-capture.png`
- `e34-21-native-back-personal-care.png`
- `e34-22-back-capture-to-report.png`

Observed current-package routes:

- capture -> native Back -> Report,
- capture -> Personal Care,
- Personal Care -> native Back -> capture,
- capture -> native Back -> Report.

No repeated uncontrolled Back loop or return to first-aid was observed.

This is an ordinary origin-preserving sequence, not a clinician or guest claim.

## 12. Genuine E34 screenshots

The report directory contains 18 E34 PNG screenshots, including:

- `e34-05-nurse-home.png`
- `e34-06-first-aid-current.png`
- `e34-08-education.png`
- `e34-09-academy-empty.png`
- `e34-11-help-from-education.png`
- `e34-12-help-visible-back.png`
- `e34-13-help-native-back.png`
- `e34-15-capture-no-edit.png`
- `e34-20-personal-care-current.png`
- `e34-21-native-back-personal-care.png`
- `e34-22-back-capture-to-report.png`

## 13. Remaining not tested

- fresh deliberate rapid text replacement,
- clinician plan confirmation/cancellation,
- guest direct Help with no origin,
- guest clinical-route restrictions on the newly installed package,
- first-aid leave/re-enter timer state,
- physical Android device or other emulator profiles.

The isolated emulator remains running at session close.

## 14. Repository preservation and final state

Final porcelain: 32 modified tracked and 36 untracked entries.

No source or test file was edited.

The build modified only generated build/APK outputs permitted by the build
authorization.

Existing worktree files and reports remain.

No care plan or recorded incident was added.

## 15. Classification

| Finding | Classification |
|---|---|
| First-aid pending gate | PASS |
| Education direct Academy action | PASS |
| Academy empty state | PASS |
| Help visible Back | PASS |
| Help native Back | PASS |
| Capture/Personal Care ordinary Back | PASS WITH LIMITATIONS |
| Fresh rapid replacement | NOT TESTED |
| Clinician plan workflow | NOT TESTED |
| Guest direct route boundaries | NOT TESTED |

## 16. Remaining clinical and product decisions

Clinical approval remains required for:

- first-aid instructions,
- antiseptic wording/duration,
- five-minute timer,
- PEP/hepatitis B guidance,
- follow-up/serology,
- Academy clinical content.

Product decisions remain for:

- fresh rapid-edit replacement semantics,
- direct guest Help label/fallback,
- Education universality across roles,
- clinical plan UX.

## 17. E35 recommendation

E35 should be a narrow follow-up using this verified current APK:

1. test deliberate text selection/replacement on a disposable synthetic draft,
2. test clinician plan cancellation/confirmation without plan creation unless
   explicitly permitted,
3. test guest Academy/Help boundaries,
4. test ordinary repeated Back once per route,
5. preserve the running isolated emulator for evidence continuity.
