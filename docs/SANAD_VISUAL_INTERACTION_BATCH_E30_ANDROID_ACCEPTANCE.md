# SANAD — UX & Interaction Quality — Batch E30
## Android Runtime Acceptance: Capture, Navigation, Education and Role Boundaries

**Overall: PASS WITH LIMITATIONS**

The isolated emulator was authorized, launched, and used for real E30 runtime
evidence. It was stopped without wipe or reset. Several steps passed, while
source/runtime mismatch and navigation limitations are recorded as reproduced
issues rather than inferred defects.

## 1. Repository and runtime baseline

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial worktree: 32 modified tracked entries and 32 untracked entries.
- Existing source, reports, untracked files and generated Android/Gradle files
  were preserved.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No build, install or uninstall occurred.
- No app-data clear, AVD wipe, cold reset or record deletion occurred.
- No SANAD source or clinical-content change occurred.

## 2. Device baseline

- AVD: `sanad-e20-isolated`
- Product: `sdk_gphone16k_x86_64`
- Android: 16
- API: 36
- Resolution: 1080 x 2400
- Density: 420 dpi
- Orientation: portrait
- Font scale: normal
- Active app language: French
- Package present: `com.sanad`

The emulator launched successfully after explicit owner authorization. It was
stopped after evidence capture without wipe or reset.

## 3. Screenshot inventory

Screenshots are in:

`docs/SANAD_VISUAL_INTERACTION_BATCH_E30_ANDROID_ACCEPTANCE/`

| Screenshot | Observation |
|---|---|
| `e30-01-launch.png` | Initial launch state |
| `e30-02-after-systemui-dialog.png` | System UI response after launch |
| `e30-02-current.png` | SANAD splash |
| `e30-03-after-welcome.png` | Access screen |
| `e30-04-guest-academy.png` | Guest Academy empty state |
| `e30-05-guest-native-back.png` | Guest Academy native Back reached launcher |
| `e30-06-nurse-relaunch.png` | Relaunch guest/Academy state |
| `e30-07-access-from-guest.png` | Access after guest exit |
| `e30-08-demo-picker.png` | Synthetic demo role picker |
| `e30-09-nurse-home.png` | Nurse home |
| `e30-10-nurse-education.png` | Nurse Education, glossary-only action |
| `e30-11-nurse-education-scrolled.png` | Education scrolled state |
| `e30-12-help-glossary.png` | Help/glossary |
| `e30-12-help-scrolled.png` | Help scrolled |
| `e30-13-help-visible-back.png` | Visible Back attempt |
| `e30-14-help-native-back.png` | Native Back to Education |
| `e30-15-help-visible-back-confirmed.png` | Exact visible Back to Education |
| `e30-16-nurse-home.png` | Nurse home urgent card |
| `e30-17-first-aid-pending.png` | First-aid screen in running package |
| `e30-18-first-aid-scrolled.png` | First-aid lower actions |
| `e30-19-capture.png` | Incident capture |
| `e30-20-capture-circumstances.png` | Capture lower fields |
| `e30-23-capture-rapid-edit.png` | Rapid synthetic edit state |
| `e30-24-personal-care-from-capture.png` | Personal Care after Care action |
| `e30-25-report-tab.png` | Capture re-entry through report route |
| `e30-26-restored-capture.png` | Restored capture scroll state |
| `e30-29-native-back-from-capture.png` | Native Back to Personal Care |
| `e30-30-nurse-profile.png` | Profile navigation attempt |
| `e30-31-nurse-profile-retry.png` | Profile retry attempt |
| `e30-32-after-repeated-back.png` | Repeated Back returned to first-aid |

## 4. Journey results

### A. Nurse capture and draft recovery

**PASS WITH LIMITATIONS**

Observed:

- capture opened from first-aid,
- circumstances field accepted synthetic text,
- a draft-saved status appeared,
- Care navigated to Personal Care,
- re-opening capture restored the synthetic circumstances value,
- native Back returned from capture to Personal Care.

Rapid-edit limitation:

- two attempted synthetic strings were restored concatenated:
  `E30_synthetic_first_editE30_synthetic_latest_edit`.
- This may reflect Android text-selection/input behavior or a deployed-bundle
  mismatch. It is not presented as a source-tested latest-only pass.

No incident was submitted or recorded.

### B. Nurse incident detail and Personal Care

**PASS WITH LIMITATIONS**

Observed Personal Care:

- “Ma prise en charge” was reachable,
- no-plan state was visible,
- no clinical recommendation or completion status appeared,
- a synthetic date reference was visible in the running care view.

Opening a recorded incident detail was not completed in this journey.

No source-patient or employee sentinel was observed on the reached screens.

### C. Native Android Back

**REPRODUCED DEFECT — stale route continuity**

Observed:

- guest native Back at the root Academy exited to Android launcher,
- native Back from Help returned to Education,
- visible Back from Help returned to Education,
- native Back from capture returned to Personal Care,
- repeated Back from capture moved through Personal Care and returned to
  first-aid, rather than settling in a stable nurse Home/workspace route.

This is a real navigation continuity concern in the running package. No source
correction was made in E30.

### D. Education, Help and Academy

**PASS WITH LIMITATIONS**

Observed:

- nurse Education home was reachable,
- existing Help/glossary action was reachable,
- visible Help Back returned to Education,
- native Help Back returned to Education,
- Help displayed only local exposure glossary content,
- guest Academy showed the independent draft-only empty state,
- no unpublished lesson or clinical Academy instruction was visible.

The direct Academy action proposed in E28 was not present in the running
Education home. This indicates the running package does not match the current
source bundle.

### E. First-aid pending state

**REPRODUCED DEFECT — deployed bundle mismatch**

The running app displayed:

- “Attention : ne pas faire saigner la plaie.”
- “Laver soigneusement à l’eau et au savon.”
- “Rincer soigneusement.”
- antiseptic wording,
- a 5-minute timer,
- 05:00,
- start/reset controls.

This conflicts with the current source-pending gate that hides these elements.

No timer start was executed. The incident-capture and Personal Care actions
remained available.

This is not an approved clinical protocol. It is evidence of a stale/deployed
bundle mismatch.

### F. Clinician plan confirmation

**NOT TESTABLE**

No clinician-mode journey was completed. Profile/role navigation remained on
stale capture state during this session, and no synthetic plan was created,
cancelled or confirmed.

### G. Guest access and route boundaries

**PASS WITH LIMITATIONS**

Observed:

- Academy was accessible independently from the demo role flow,
- the guest Academy state was honest and draft-only,
- guest mode persisted across relaunch,
- native Back from guest Academy root returned to Android launcher,
- explicit “Retour à l’accès” returned to Access.

Direct guest Help route and restricted clinical route attempts were not
exhaustively exercised.

## 5. Runtime defect summary

| Severity | Finding | Evidence |
|---|---|---|
| High | Running APK exposes first-aid checklist/timer while current source expects pending gate | `e30-17-first-aid-pending.png`, hierarchy |
| Medium | Running Education home lacks source-added direct Academy action | `e30-10-nurse-education.png`, `e30-11-nurse-education-scrolled.png` |
| Medium | Rapid synthetic circumstances edit restored concatenated values | `e30-23-capture-rapid-edit.png`, hierarchy |
| Medium | Repeated Back/capture state did not return to stable nurse Home/workspace | `e30-29-native-back-from-capture.png`, `e30-32-after-repeated-back.png` |
| Low | Guest root native Back exited to launcher instead of Access | `e30-05-guest-native-back.png` |

Severity reflects runtime usability impact, not clinical significance.

## 6. Corrections made

No source or test correction was made in E30.

No clinical content was changed or approved.

No database, migration, fixture or app-data reset was performed.

The synthetic circumstances entry was entered in the running app and was not
recorded as an incident or deleted.

## 7. Test/typecheck status

No source change occurred, so no code test suite or source typecheck was
required for E30. E29’s prior cross-batch evidence remains 7 suites and 130
tests passing with typecheck and diff-check passing.

## 8. Product decisions

- whether guest native Back should remain launcher-exit or explicitly return
  to Access,
- whether Education direct Academy entry must be included in the next deployed
  APK,
- whether repeated capture/Personal Care/first-aid Back routing requires a
  route-stack correction,
- whether rapid-edit replacement semantics require UI/input confirmation or
  a source fix.

## 9. Clinical approvals

No first-aid instruction or timer was approved.

The visible first-aid content must not be treated as approved clinical guidance.
The discrepancy requires deployment/source verification and clinical approval
before future publication.

## 10. Recommendation for E33

The next step is deployment verification before any UX correction:

1. identify the APK currently installed on `sanad-e20-isolated`,
2. verify it matches the current source bundle,
3. if mismatch is confirmed, prepare a separately authorized build/install
   path on an existing isolated AVD,
4. rerun the E30 journey,
5. then fix only the repeated-Back, rapid-edit or guest-root defect if it
   persists in the current bundle.
