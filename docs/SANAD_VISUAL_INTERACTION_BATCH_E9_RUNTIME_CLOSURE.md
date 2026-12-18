# SANAD Visual & Interaction Quality — Batch E9
# Deterministic Capture Completion and Runtime Closure

## Disposition
- **FAIL** — one synthetic incident was recorded and verified in the local database, and a fresh capture entry opened blank rather than restoring it as a draft.
- Keyboard-open usability failed: the focused circumstances field was covered by the on-screen keyboard.
- The Care screen's visible “Enregistrer un événement” action did not navigate on two verified taps.
- Arabic/RTL rendering passed the inspected areas. Access status-bar behavior and repeated-submit behavior were not tested.

## Repository and package preflight
- Initial branch: `migration/aes-guardian`
- Initial HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial worktree: 16 modified tracked files; 0 staged; 0 deleted; 7 untracked E3–E8R reports.
- Six existing generated changes under `android/.gradle` were preserved:
  `8.11.1/checksums/checksums.lock`,
  `8.11.1/executionHistory/executionHistory.bin`,
  `8.11.1/executionHistory/executionHistory.lock`,
  `8.11.1/fileHashes/fileHashes.bin`,
  `8.11.1/fileHashes/fileHashes.lock`,
  `buildOutputCleanup/buildOutputCleanup.lock`.
- All E3–E8R reports were present. Existing E7 source/test changes remained intact.
- Final branch and HEAD match the initial values.
- Final worktree: the same 16 modified tracked files, 0 staged, 0 deleted, and the 7 prior reports plus this E9 report untracked.
- No source, test, dependency, manifest, migration or schema files were edited.
- No build, install, destructive Git operation, database reset, app-data clear or AVD reconfiguration occurred.

## Emulator and installed E7 package
- AVD: `l3andalib`; serial: `emulator-5554`; remained online at completion.
- Android 16 / API 36; `sdk_gphone16k_x86_64`; 1220×2712; 480 dpi; font scale 1.0; gesture navigation mode 2.
- Installed package: `com.sanad`, version `0.1.0`, version code `1`.
- Installed base APK SHA-256 at preflight and final check:
  `2B5266A43225AA33F2A48FF59B378B3CB2D35D1E42334314A69BF9B4112A0DDF`.
- `firstInstallTime` remained `2026-11-27 20:15:47`; package update time remained `2026-12-02 14:42:02`.
- The existing app data/database were preserved. App data did change through the requested UI draft edit and synthetic incident submission; no database rows were manually altered.

## Visible workflow and draft restoration
- Started in the already active French demo nurse session on the visible “Signaler un AES” landing screen; no internal route was injected.
- Opened capture using the visible “Enregistrer un événement” card.
- Reopened partial draft values observed: date `2026-12-02`; time `10:30`; exposure `Percutanée`; location `Main`; mechanism `Autre objet piquant ou tranchant`; activity `Autre`; source context `Contexte général uniquement`; circumstances `E8R-SYNTH-PARTIAL-2026-12-02-10:30`.
- Status shown: “Brouillon enregistré localement.”
- Per-field initial restoration: date **PASS**; time **PASS**; exposure **PASS**; anatomical location **PASS**; device/mechanism **PASS**; nursing activity **PASS**; source context **PASS**; circumstances **PASS**.
- First-aid steps: no first-aid control was present on this capture screen. Read-only inspection of the saved incident row later showed `wash`, `rinse` and `antiseptic` as `not_completed`; no first-aid values were changed.
- Appended synthetic marker `E9-EDIT` to the circumstances field and waited for the local saved indication.
- Left using visible “Ma prise en charge.” The Care screen's visible “Enregistrer un événement” action was tapped twice at its hierarchy-reported bounds; it remained on Care both times.
- One Back action returned to the capture form with the `E9-EDIT` text, activity `Autre` and source context still visible. This verifies retained form state, but not a fresh route-level reload or the same underlying draft ID.
- After submission, Back from Care returned to the success screen; Back from success returned to the retained form state; one more Back returned to the visible report landing. Reopening from that landing card produced an empty form: date/time placeholders, no selected exposure/location, and no previous circumstances. Database status showed no remaining draft row.

## Valid synthetic submission and persistence
- Exact values submitted: date `2026-12-02`; time `10:30`; exposure `percutaneous_exposure` / Percutanée; anatomical location `hand` / Main; device `other_sharp` / Autre objet piquant ou tranchant; nursing activity `other` / Autre; source status `context_only` / Contexte général uniquement; circumstances `E8R-SYNTH-PARTIAL-2026-12-02-10:30 E9-EDIT`.
- Before submission the completed form was inspected across screenshots `E9-after-event-entry.png`, `E9-form-middle.png`, `E9-form-lower.png` and `E9-after-drag-dismiss.png`. The visible final action was “Enregistrer l’incident.”
- Submitted once. The next screen showed “Enregistré localement” and said the record was stored on-device; no contradictory error appeared.
- Read-only SQLite verification found exactly one row containing `E9-EDIT`: incident ID `2`, date/time `2026-12-02` / `10:30`, status `recorded`; there were 2 recorded rows total and 0 draft rows.
- The E9 row's idempotency key was `nurse-incident-1796213328836-jl6i2557ml`; `is_synthetic` was `0` in the database even though the entered values were synthetic. No direct SQL write was performed.
- Care displayed two generic “Événement personnel” cards dated `2026-12-02`, before and after the submission. Their visible details do not distinguish records; the database confirms one matching E9 marker and recorded status, but the new row could not be identified by card text alone.
- No repeated submit tap was made after success, to honor “submit once” and avoid an unapproved duplicate attempt. Duplicate-on-repeat behavior is **NOT TESTED**; the marker query found exactly one matching row.
- Returning via Back showed the retained previous form state, not a save-error message. A fresh visible re-entry from the landing card was blank, consistent with no recorded event restored as a draft.
- This confirms local event recording only; it does not indicate consultation completion or assigned clinical follow-up.

## Keyboard, scrolling and final actions
- Circumstances was focused twice with the Android keyboard open. Synthetic text entry succeeded and the field contents remained intact after drag dismissal.
- In both keyboard-open screenshots, the focused field's screen bounds were behind the keyboard; the text input was not visually inspectable while typing. Keyboard-open usability: **FAIL**.
- Dragging the form dismissed the keyboard and moved the content; the local saved indication and text remained visible.
- After dismissal, French “Enregistrer l’incident” and “Ma prise en charge” were full-width, stacked and completely visible above the bottom system inset: **PASS**.
- Arabic save and care actions were also fully visible after scrolling to the bottom: **PASS**.

## Arabic/RTL
- Changed locale through Profile → “العربية”; restored French through Profile → “Français” afterward.
- Profile, report landing, capture top, choice groups and final actions were inspected.
- Arabic labels aligned right; radio indicators appeared on the right and text on the left; required markers remained on the left without overlap.
- Anatomical heading, cards, circumstances prompt and both actions were readable with no observed clipping or collision in inspected views: **PASS**.
- Evidence: `E9-profile-arabic.png`, `E9-arabic-report-home.png`, `E9-arabic-capture.png`, `E9-arabic-middle.png`, `E9-arabic-lower.png`, `E9-arabic-actions-bottom.png`.

## Status bar, navigation and interruptions
- Dark status icons remained readable against the light background on the report landing, Home, Profile, capture and Care screens. No flicker or competing appearance was observed across captured transitions.
- Access was not revisited: the active demo session exposed no visible sign-out route, and session reset was outside scope. Status-bar result for Access: **NOT TESTED**. Dark-theme status-bar behavior was also not tested.
- Home was inspected through the visible main-navigation tab; it showed the SANAD home/dashboard in Arabic. Access and the initial demo account picker were not re-entered.
- Reproducible navigation issue: from Care, the enabled “Enregistrer un événement” button at `[60,2163][1160,2307]` did not change route after either of two hierarchy-guided taps. A single Back returned to the retained capture form; no repeated blind Back presses were used.
- No emulator interruption occurred. The Care button no-op limited an independent fresh draft re-entry; recovery and post-submit verification used the visible report landing and its capture card.

## Reproducible runtime findings
- Keyboard: focusing circumstances on capture displayed the Android keyboard but left the focused field beneath it; screenshot `E9-keyboard-cycle-2-open.png` records the overlap.
- Care route: on “Ma prise en charge,” tapping the enabled “Enregistrer un événement” target twice left the screen unchanged.
- Recovery: one Back from Care returned to the capture form; Back from a retained capture state returned to the visible report landing.
- No workaround, source correction or configuration change was made.

## Evidence and preservation
- Additional key evidence: `E9-current.png` / `.xml`, `E9-after-event-entry.png` / `.xml`, `E9-form-middle.png` / `.xml`, `E9-form-lower.png` / `.xml`, `E9-draft-edited-keyboard.png` / `.xml`, `E9-after-drag-dismiss.png` / `.xml`, `E9-after-draft-exit.png`, `E9-after-single-back.png`, `E9-after-submit.png` / `.xml`, `E9-care-after-save.png` / `.xml`, `E9-after-record-to-entry.png`, `E9-post-record-reopen.png` / `.xml`, `E9-keyboard-cycle-2-open.png`, `E9-arabic-actions-bottom.png`.
- Screenshots and hierarchies are preserved in the session evidence folder; no test artifacts were added to the repository.
- No source/test changes or destructive Git operations occurred. The expected synthetic edit and UI submission changed app data; the database was inspected only with read-only SELECT queries.
- The emulator remains running on `l3andalib`, with French restored and the app still open.

## Final acceptance
- Repository/package preservation: **PASS**.
- Emulator identity and running state: **PASS**.
- Visible French capture route: **PASS**; started from an existing nurse session.
- Visible Access and demo-account-picker route: **NOT TESTED**; the session was already active.
- Draft field restoration: **PASS** for all visible supported fields on initial reopen; second independent fresh reload after editing: **NOT VERIFIED** because the Care CTA did not navigate.
- Draft save indication after edit: **PASS**.
- Same underlying draft identity after an independent reload: **NOT VERIFIED**; the UI exposes no draft ID and the attempted Care CTA was a no-op.
- Valid synthetic record and recorded status: **PASS**.
- Success confirmation after persistence: **PASS**.
- Care-list visual identification: **PARTIAL**; exact E9 record is verified by a unique database marker, but cards are generic and share the same date.
- Fresh post-record capture did not restore the event as a draft: **PASS**.
- Keyboard-open field visibility/usability: **FAIL**.
- Drag dismissal and circumstances retention: **PASS**.
- French final action reachability after keyboard dismissal: **PASS**.
- Arabic/RTL choice labels and action visibility: **PASS** for inspected screens.
- Status bar: **PARTIAL**; available light-theme routes pass, Access not tested.
- Repeated-submit duplicate behavior: **NOT TESTED**.
- First-aid fields on this capture screen: **NOT APPLICABLE**; no such UI control was present.
- Manual database/app-data modification: **NONE**; requested UI draft edit and submission did write app data.
- Physical haptics and the separate declaration wizard remain outside scope.
- **Final disposition: FAIL.**
