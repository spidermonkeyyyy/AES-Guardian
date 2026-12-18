# Current App Screenshot Collection

## Capture context

- Captured: 2026-12-10.
- Device: Android Studio emulator `sdk_gphone16k_x86_64`, serial `emulator-5554`; Android 16 / API 36; 1220 × 2712 pixels; 480 dpi.
- Method: genuine emulator framebuffer PNGs captured with `adb shell screencap -p` and pulled from the emulator. These are not browser captures, mocked renders, or composites.
- App package/activity: `com.sanad/.MainActivity`.
- Most app screens show the current working-tree JavaScript served by Metro (`adb reverse tcp:8081 tcp:8081`) through the pre-existing APK native host. This verifies native emulator rendering of the current JavaScript, **not** the fresh debug APK, which still crashes at startup with the `RNSVGPath` view-config error.
- System font scale was varied to 1.3 and 1.5 for the specifically labeled images, then restored to 1.0. Final emulator font scale is 1.0.
- Language, theme, and font scale are shown as recorded or identifiable from the screen/file name; `Not established` means the state cannot be confidently inferred. `Diagnostic` identifies a transient, error, launcher, or developer-warning frame rather than a clean workflow screen.
- UI hierarchy XML files are supplemental diagnostics, not screenshots. Some captures have no matching XML and some XML dumps have no matching PNG.

## Screenshot inventory

| Filename | Screen / state | Language | Theme | Font scale | Status / limitation |
|---|---|---|---|---:|---|
| `00-initial-bundle-loading.png` | Black bundle-loading frame | Not established | Not established | 1.0 | Diagnostic transient; current-source emulator session. |
| `01-current-app-launch.png` | Welcome / app launch | French | Dark | 1.0 | Current-source emulator session. |
| `02-welcome-en.png` | Welcome | English | Dark | 1.0 | Current-source emulator session. |
| `02-welcome-fr.png` | Welcome | French | Light | 1.0 | Current-source emulator session. |
| `03-welcome-ar.png` | Welcome | Arabic | Light | 1.0 | Current-source emulator session. |
| `03-welcome-fr.png` | Welcome | French | Dark | 1.0 | Current-source emulator session. |
| `04-access-ar.png` | Access with offline notice | Arabic | Dark | 1.0 | Current-source emulator session. |
| `04-welcome-ar.png` | Welcome | Arabic | Dark | 1.0 | Current-source emulator session. |
| `05-access-en.png` | Access with offline notice | English | Dark | 1.0 | Current-source emulator session. |
| `07-access-ar.png` | Access with offline notice | Arabic | Dark | 1.0 | Duplicate-state capture; retained. |
| `08-demo-role-selection.png` | Demo role selection | Arabic | Dark | 1.0 | Current-source emulator session. |
| `09-demo-nurse-selected.png` | Demo role selection with Nurse selected | Arabic | Dark | 1.0 | Current-source emulator session. |
| `10-nurse-home-ar.png` | Nurse Home | Arabic | Light | 1.0 | Current-source emulator session. |
| `11-profile-ar-dark.png` | Profile | Arabic | Dark | 1.0 | Current-source emulator session. |
| `12-personal-care-ar-dark.png` | Personal Care | Arabic | Dark | 1.0 | Current-source emulator session. |
| `13-incident-reports-tab-ar-dark.png` | Incident Reports tab | Arabic | Dark | 1.0 | Current-source emulator session. |
| `14-education-tab-ar-dark.png` | Education tab | Arabic | Dark | 1.0 | Current-source emulator session. |
| `15-nurse-home-ar-dark.png` | Nurse Home | Arabic | Dark | 1.0 | Current-source emulator session. |
| `16-urgent-information-ar-dark.png` | Urgent Information | Arabic | Dark | 1.0 | Current-source emulator session; content is not clinically approved. |
| `17-incidents-list-ar-dark.png` | Incidents list, empty | Arabic | Dark | 1.0 | No incident was created. |
| `18-declaration-form-step1-ar-dark.png` | Declaration form, step 1 | Arabic | Dark | 1.0 | Not saved or submitted. |
| `19-declaration-form-step2-ar-dark.png` | Declaration form, step 2 | Arabic | Dark | 1.0 | Not saved or submitted. |
| `20-declaration-step2-selection-ar-dark.png` | Declaration form, step 2 selection | Arabic | Dark | 1.0 | Not saved or submitted. |
| `21-declaration-step3-ar-dark.png` | Declaration form, step 3 | Arabic | Dark | 1.0 | Not saved or submitted. |
| `22-declaration-step4-ar-dark.png` | Declaration form, step 4 | Arabic | Dark | 1.0 | Not saved or submitted. |
| `23-declaration-step5-review-ar-dark.png` | Declaration review, step 5 | Arabic | Dark | 1.0 | Review only; not submitted. |
| `26-welcome-from-access.png` | Welcome after leaving Access | Arabic | Dark | 1.0 | Navigation capture. |
| `27-welcome-fr.png` | Welcome | French | Dark | 1.0 | Current-source emulator session. |
| `28-access-fr.png` | Access with offline notice | French | Dark | 1.0 | Current-source emulator session. |
| `29-demo-role-selection-fr.png` | Demo role selection | French | Dark | 1.0 | Current-source emulator session. |
| `30-nurse-home-fr-dark.png` | Nurse Home | French | Dark | 1.0 | Current-source emulator session. |
| `31-profile-fr-dark.png` | Profile | French | Dark | 1.0 | Current-source emulator session. |
| `32-personal-care-fr-dark.png` | Personal Care | French | Dark | 1.0 | Current-source emulator session. |
| `33-report-tab-fr-dark.png` | Incident Reports tab | French | Dark | 1.0 | Current-source emulator session. |
| `34-education-tab-fr-dark.png` | Education tab | French | Dark | 1.0 | Current-source emulator session. |
| `35-nurse-home-fr-dark.png` | Nurse Home | French | Dark | 1.0 | Current-source emulator session. |
| `36-nurse-home-fr-dark-before-profile-navigation.png` | Nurse Home before Profile navigation | French | Dark | 1.0 | Duplicate navigation capture; retained. |
| `37-nurse-home-fr-dark-before-profile-navigation.png` | Nurse Home before Profile navigation | French | Dark | 1.0 | Duplicate navigation capture; retained. |
| `38-nurse-home-fr-dark-before-profile-navigation.png` | Nurse Home before Profile navigation | French | Dark | 1.0 | Duplicate navigation capture; retained. |
| `39-nurse-home-fr-dark-before-profile-navigation.png` | Nurse Home before Profile navigation | French | Dark | 1.0 | Duplicate navigation capture; retained. |
| `40-profile-fr-dark.png` | Profile | French | Dark | 1.0 | Current-source emulator session. |
| `41-profile-fr-light.png` | Profile | French | Light | 1.0 | Current-source emulator session. |
| `42-profile-en-light.png` | Profile | English | Light | 1.0 | Current-source emulator session. |
| `43-profile-ar-light.png` | Profile | Arabic | Light | 1.0 | Current-source emulator session. |
| `44-profile-ar-dark.png` | Profile | Arabic | Dark | 1.0 | Current-source emulator session. |
| `45-profile-en-dark.png` | Profile | English | Dark | 1.0 | Current-source emulator session. |
| `46-profile-fr-dark-restored.png` | Profile after restoring theme | French | Dark | 1.0 | Current-source emulator session. |
| `47-nurse-home-fr-light.png` | Nurse Home | French | Light | 1.0 | Current-source emulator session. |
| `49-profile-ar-light.png` | Profile | Arabic | Light | 1.0 | Duplicate-state capture; retained. |
| `50-nurse-home-ar-light.png` | Nurse Home | Arabic | Light | 1.0 | Current-source emulator session; genuine Arabic Home capture. |
| `51-education-ar-light.png` | Education tab | Arabic | Light | 1.0 | Current-source emulator session. |
| `52-help-glossary-ar-light.png` | Help Glossary with terms | Arabic | Light | 1.0 | This is Help Glossary, not the Academy Glossary. |
| `53-academy-landing-ar-light.png` | Academy landing | Arabic | Light | 1.0 | Academy source validation error prevents loaded content. |
| `54-academy-search-ar-light.png` | Academy Search | Arabic | Light | 1.0 | Academy source validation error prevents populated results. |
| `55-academy-glossary-ar-light.png` | Academy Glossary | Arabic | Light | 1.0 | Diagnostic error state; bundled URLs fail HTTPS validation. |
| `56-after-academy-glossary-back.png` | Academy Glossary after Back | Arabic | Light | 1.0 | Diagnostic; retained error/redbox state. |
| `57-after-glossary-redbox-dismiss.png` | Screen after dismissing Glossary redbox | Arabic | Light | 1.0 | Diagnostic; no successful Glossary content load. |
| `58-welcome-ar-after-relaunch.png` | Welcome after relaunch | Arabic | Dark | 1.0 | Navigation/relaunch capture. |
| `59-access-fr.png` | Access with offline notice | French | Dark | 1.0 | Current-source emulator session. |
| `60-access-fr-demo-loading-transient.png` | Access while entering demo mode | French | Dark | 1.0 | Diagnostic transient; not a stable screen. |
| `61-demo-role-selection-fr.png` | Demo role selection | French | Dark | 1.0 | Stable capture. |
| `62-nurse-home-fr-stable.png` | Nurse Home | French | Light | 1.0 | Stable capture after demo entry. |
| `63-incidents-list-fr.png` | Incidents list, empty | French | Light | 1.0 | No incident was created. |
| `64-declaration-form-fr-step1.png` | Declaration form, step 1 | French | Light | 1.0 | Not saved or submitted. |
| `65-declaration-date-picker-fr.png` | Declaration date picker | French | Light | 1.0 | Not saved or submitted. |
| `66-report-tab-fr-dark.png` | Incident Reports tab | French | Dark | 1.0 | Current-source emulator session. |
| `67-incident-capture-fr.png` | Incident capture form | French | Dark | 1.0 | Not saved or submitted. |
| `68-welcome-fr-initializing-font-1.3.png` | Welcome with database initialization | French | Light | 1.3 | Diagnostic transient after changing system font scale. |
| `69-welcome-fr-initializing-font-1.5.png` | Welcome with database initialization | French | Light | 1.5 | Diagnostic transient after changing system font scale. |
| `70-access-fr-current.png` | Access with offline notice | French | Dark | 1.0 | Current-source emulator session. |
| `71-demo-role-selection-fr-stable.png` | Demo role selection | French | Dark | 1.0 | Stable capture. |
| `72-current-app-after-demo-entry.png` | Nurse Home after demo entry | French | Light | 1.0 | Current-source emulator session. |
| `73-welcome-fr-font-1.3.png` | Welcome / initialization | French | Light | 1.3 | Diagnostic transient after changing system font scale. |
| `74-welcome-fr-font-1.5.png` | Welcome / initialization | French | Light | 1.5 | Diagnostic transient after changing system font scale. |
| `75-nurse-home-fr-font-1.3-current-js.png` | Nurse Home | French | Light | 1.3 | Stable current-JS screen; no visual difference from 1.5 capture was observed. |
| `76-nurse-home-fr-font-1.5-current-js.png` | Nurse Home | French | Light | 1.5 | Stable current-JS screen; pixel-identical to the 1.3 capture, so scaling effect is unverified. |
| `77-current-source-welcome-fr-font-1.0.png` | Welcome | French | Light | 1.0 | Final capture after restoring system default scale. |
| `89-access-en-second-capture.png` | Access with offline notice | English | Dark | 1.0 | Duplicate of English Access; filename corrected after visual audit. |
| `90-black-screen-relaunch-before-bundle.png` | Black frame during relaunch before bundle | Not established | Not established | 1.0 | Diagnostic transient. |
| `91-after-back.png` | Android launcher after Back | N/A | N/A | 1.0 | Launcher, not an app screen. |
| `91-android-launcher.png` | Android launcher | N/A | N/A | 1.0 | Launcher, not an app screen. |
| `92-welcome-en-dev-warning.png` | Welcome with developer warning | English | Dark | 1.0 | Diagnostic overlay; not a clean presentation capture. |

**Inventory count:** 82 PNGs and 87 UI hierarchy XML diagnostics. Duplicate, transient, error, launcher, and developer-warning captures are intentionally retained and labeled; they are not 82 distinct successful screens.

## Not captured / limits

The collection does not establish a successful fresh-APK launch. Academy source validation blocks populated Academy landing/search/Glossary content. Incident detail, declaration details, correction response, persisted drafts/submissions, populated lists, reliable ripple frames, PDF/share sheet, biometrics, physical-device haptics, and injected persistence-failure/retry states were not captured. No declaration or incident was intentionally saved. See `docs/SANAD_N6_NATIVE_ANDROID_ACCEPTANCE_REPORT.md` for the N6 disposition and workflow limitations.
