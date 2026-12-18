# SANAD N6 Native Android Screenshot Manifest

## Capture environment and evidence boundaries

- Device: Android Studio emulator `sdk_gphone16k_x86_64`, serial `emulator-5554` (not a physical device).
- Android: 16 / API 36; build fingerprint `google/sdk_gphone16k_x86_64/emu64xa16k:16/BE2A.250530.026.F3/13894323:userdebug/dev-keys`.
- Screenshot dimensions: 1220 x 2712 pixels; emulator density 480 dpi.
- Final emulator system font scale: 1.0. Captures labeled 1.3 or 1.5 were taken at those Android font-scale settings; the setting was restored to 1.0 after capture.
- Screenshot method: Android emulator framebuffer captured with `adb shell screencap -p` and pulled from the emulator. These are genuine emulator images, not browser or mocked component renders.
- **Current-source capture boundary:** most current-source screens were served by Metro to the pre-existing APK's native host using `adb reverse tcp:8081 tcp:8081`. The native host is real Android, but this is not a successful runtime test of the fresh debug APK. That APK crashes before the first screen. Images captured from the pre-existing APK without Metro are marked reference-only.
- Theme/language/font scale are reported from the actual displayed screen and emulator setting when known. `Not established` means the state cannot safely be inferred from the image. No image was composited or fabricated.

## Numbered screenshot inventory

| Filename | Screen / state | Language | Theme | Font scale | Capture status / limitation |
|---|---|---|---|---:|---|
| `01_NurseHome_fr_light_top.png` | Nurse Home, top | French | Light | 1.0 | Genuine emulator capture from the pre-existing APK; reference only, not current-source evidence. |
| `02_NurseReport_fr_light.png` | Nurse Report | French | Light | 1.0 | Pre-existing APK; reference only. |
| `03_NurseCare_fr_light_empty.png` | Nurse Care Hub, empty list | French | Light | 1.0 | Pre-existing APK; reference only; no synthetic list data. |
| `04_Education_entry_fr_light.png` | Education / Academy entry | French | Light | 1.0 | Pre-existing APK; reference only. |
| `05_AcademyLanding_fr_light_load_error.png` | Academy landing load failure | French | Light | 1.0 | Pre-existing APK; reference only; retry did not recover. |
| `06_AcademyGlossary_fr_light_runtime_error.png` | Academy Glossary React Native error | French | Light | 1.0 | Pre-existing APK; reference only. |
| `07_Access_fr_light_legacy_sign-in.png` | AccessScreen with legacy sign-in action | French | Light | 1.0 | Pre-existing APK; explicitly stale and retained as historical evidence only. |
| `08_CurrentBuild_runtime.png` | Fresh debug APK startup redbox (`RNSVGPath`) | Not reached | Not established | 1.0 | Freshly built APK; genuine failure evidence. |
| `09_AcademyGlossary_hardware-back_black-frame_legacy-apk.png` | Black content frame after Back from Glossary error | Not established | Not established | 1.0 | Pre-existing APK; reference-only navigation observation. |
| `10_AcademyLanding_fr_light_load-error_Metro-bundling.png` | Academy landing error during Metro bundling overlay | French | Light | 1.0 | Current working-tree JS via Metro; capture includes transient bundling banner. |
| `11_AndroidLauncher_after-app-exit.png` | Android launcher after app exit | N/A | N/A | 1.0 | Emulator capture, not an app screen. |
| `12_Reopened_Metro_state.png` | App reopened / welcome transition | French | Light | 1.0 | Current-source Metro session; transitional capture, not a workflow acceptance result. |
| `13_Splash_fr_light_current-source-dev.png` | Welcome / Splash screen with developer warning | French | Light | 1.0 | Current-source Metro session; developer warning overlays part of the screen. |
| `14_Welcome_fr_light_current-source-dev-warning.png` | Welcome / Splash screen with developer warning | French | Light | 1.0 | Current-source Metro session; developer warning overlays part of the screen. |
| `14_Access_fr_light_offline-notice_current-source.png` | AccessScreen with offline notice | French | Light | 1.0 | Current-source Metro session; demonstrates the French Light offline presentation. |
| `15_Demo_entry_current-source.png` | Synthetic demo-account entry | French | Light | 1.0 | Current-source Metro session; entry screen only, not proof of role entry or duplicate-transition behavior. |
| `16_NurseHome_fr_light_current-source.png` | Nurse Home | French | Light | 1.0 | Current-source JS rendered by the pre-existing native host. |
| `17_PersonalCare_fr_light_current-source.png` | Personal Care / care summary | French | Light | 1.0 | Current-source JS rendered by the pre-existing native host; not Nurse Care Hub. |
| `18_DeclarationForm_fr_light_current-source.png` | Declaration form, initial step | French | Light | 1.0 | Current-source JS via Metro; no save or submission performed. |
| `19_DeclarationDatePicker_fr_light_current-source.png` | Declaration form date picker | French | Light | 1.0 | Current-source JS via Metro; no declaration persisted. |
| `20_Profile_fr_light_current-source.png` | Profile | French | Light | 1.0 | Current-source JS via Metro. |
| `21_Profile_ar_light_current-source.png` | Profile | Arabic | Light | 1.0 | Current-source JS via Metro. |
| `22_NurseHome_ar_light_current-source.png` | Nurse Home | Arabic | Light | 1.0 | Current-source JS via Metro; genuine current Arabic Home capture correcting the misleading historical Ground Zero labels. |
| `23_Profile_ar_dark_current-source.png` | Profile | Arabic | Dark | 1.0 | Current-source JS via Metro. |
| `24_NurseHome_ar_dark_current-source.png` | Nurse Home | Arabic | Dark | 1.0 | Current-source JS via Metro. |
| `25_NurseHome_fr_dark_current-source.png` | Nurse Home | French | Dark | 1.0 | Current-source JS via Metro. |
| `26_EducationEntry_fr_dark_current-source.png` | Education entry | French | Dark | 1.0 | Current-source JS via Metro; filename corrected after visual inspection. |
| `27_HelpGlossary_fr_dark_populated-list_current-source.png` | Help & Glossary with populated terms | French | Dark | 1.0 | Current-source JS via Metro; this is Help Glossary, not the Academy content Glossary. |
| `28_AcademyLanding_fr_dark_load-error_current-source.png` | Academy landing with retryable content-load failure | French | Dark | 1.0 | Current-source JS via Metro. |
| `29_AcademySearch_fr_dark_load-error_current-source.png` | Academy Search with retryable content-load failure | French | Dark | 1.0 | Current-source JS via Metro; no populated search results available. |
| `30_AcademyFavorites_fr_dark_pre-fix-redbox.png` | Favorites render crash before N6 correction | French | Dark | 1.0 | Genuine pre-fix React Native redbox; retained to document reproduced defect. |
| `31_AcademyFavorites_fr_dark_pre-fix-redbox-log2.png` | Second pre-fix Favorites render crash | French | Dark | 1.0 | Genuine pre-fix React Native redbox; retained, not a post-fix result. |
| `32_Access_fr_dark_current-source.png` | AccessScreen with offline notice | French | Dark | 1.0 | Current-source JS via Metro. |
| `33_NurseHome_fr_dark_after-fix.png` | Nurse Home after Favorites correction | French | Dark | 1.0 | Current-source JS via Metro; Home reference after correction. |
| `34_AcademyFavorites_fr_dark_after-fix.png` | Favorites localized retryable content-load error | French | Dark | 1.0 | Current-source JS via Metro after correction; route stays usable instead of throwing during render. |
| `35_PersonalCare_fr_dark_current-source.png` | Personal Care / care summary | French | Dark | 1.0 | Current-source JS via Metro; ScrollView retained. |
| `36_IncidentCapture_fr_dark_current-source.png` | Nurse incident capture form | French | Dark | 1.0 | Current-source JS via Metro; restoration/persistence not exercised. |
| `37_NurseHome_fr_dark_font-1.3_current-source.png` | Nurse Home | French | Dark | 1.3 | Current-source JS via Metro; representative larger-font capture. |
| `38_NurseCareHub_fr_dark_font-1.3_current-source.png` | Nurse Care Hub, empty | French | Dark | 1.3 | Current-source JS via Metro; no >20-row synthetic data. |
| `39_NurseCareHub_after-back_current-source.png` | Nurse Care Hub after navigation/back check | French | Dark | 1.3 | Current-source JS via Metro; empty collection only. |
| `40_NurseHome_fr_dark_font-1.5_current-source.png` | Nurse Home | French | Dark | 1.5 | Current-source JS via Metro; largest practical font scale exercised. |
| `41_DeclarationForm_fr_dark_font-1.5_current-source.png` | Declaration form, initial step | French | Dark | 1.5 | Current-source JS via Metro; no save or submission performed. |
| `42_Access_ar_dark_font-1.5_current-source.png` | AccessScreen with Arabic offline notice | Arabic | Dark | 1.5 | Current-source JS via Metro; Arabic direction and wrapping visible, not fresh-APK evidence. |
| `43_Access_en_dark_font-1.5_current-source.png` | AccessScreen with English offline notice | English | Dark | 1.5 | Current-source JS via Metro. |

## Additional genuine emulator captures

These unnumbered PNGs were preserved as supplementary navigation or troubleshooting evidence. They are genuine device captures, but are not additional claims that a blocked workflow passed. For captures served through Metro, the same native-host/current-JS limitation above applies.

| Filename | Screen / state | Language / theme / scale | Capture status / limitation |
|---|---|---|---|
| `back-test.png` | Academy landing showing load error | French / Dark / 1.0 | Current-source Metro capture used during back/navigation exploration. |
| `DeclarationForm_fr_dark_Metro-bundle-loading-diagnostic.png` | Declaration form with Metro bundle-loading banner | French / Dark / 1.0 | Transient bundling diagnostic, not a workflow acceptance result. |
| `dev-menu-before-current-bundle.png` | React Native developer menu over Academy screen | French / Dark / 1.0 | Diagnostic state, not app UI acceptance evidence. |
| `devmenu-after-error.png` | React Native developer menu over black content frame | Not established | Diagnostic state, not app UI acceptance evidence. |
| `education-return.png` | Education entry | French / Dark / 1.0 | Current-source Metro navigation capture. |
| `hardware-back-current-source.png` | Nurse Home after hardware Back | French / Dark / 1.0 | Current-source Metro navigation capture; does not establish predictive-back behavior. |
| `pre-access-state.png` | AccessScreen, offline notice | French / Light / 1.0 | Current-source Metro capture; supplementary to the numbered French Light Access capture. |
| `reloaded-current-source.png` | French welcome / Splash after reload | French / Light / 1.0 | Current-source Metro capture; transitional state. |
| `reopened-after-hardware-back.png` | Arabic welcome / Splash after reopening | Arabic / Dark / 1.0 | Current-source Metro capture; not an Arabic Home capture. |
| `splash-ar-current-source.png` | Arabic welcome / Splash | Arabic / Dark / 1.0 | Current-source Metro capture; not part of N1–N5 workflow acceptance. |

## Diagnostic hierarchy captures (not screenshots)

Raw `uiautomator` XML dumps are retained as diagnostics, not screenshot evidence:

`academy-content-hierarchy.xml`, `academy-hierarchy.xml`, `academy-retry-hierarchy.xml`, `access-ar-hierarchy.xml`, `access-en-hierarchy.xml`, `access-hierarchy.xml`, `after-start-hierarchy.xml`, `back-from-academy-hierarchy.xml`, `back-from-incident-capture-hierarchy.xml`, `care-hub-hierarchy.xml`, `current-access-hierarchy.xml`, `current-screen-hierarchy.xml`, `current-start-hierarchy.xml`, `current-ui-hierarchy.xml`, `declaration-form-hierarchy.xml`, `demo-next-hierarchy.xml`, `dev-menu-hierarchy.xml`, `favorites-fixed-hierarchy.xml`, `favorites-hierarchy.xml`, `glossary-hierarchy.xml`, `hardware-back-hierarchy.xml`, `home-ar-hierarchy.xml`, `home-fr-dark-hierarchy.xml`, `home-large-font-hierarchy.xml`, `incident-capture-hierarchy.xml`, `metro-current-hierarchy.xml`, `navigation-next-hierarchy.xml`, `nurse-care-hub-hierarchy.xml`, `personal-care-current-hierarchy.xml`, `pre-access-hierarchy.xml`, `profile-ar-hierarchy.xml`, `profile-hierarchy.xml`, `reopened-hierarchy.xml`, `runtime-error-hierarchy.xml`, `search-hierarchy.xml`, `splash-ar-hierarchy.xml`, `splash-current-hierarchy.xml`, `splash-now.xml`.

## Ground Zero manifest correction

Ground Zero entries `24_NurseHome_ar_light_top.png` and `25_NurseHome_ar_light_scrolled.png` were visually confirmed to show the older Arabic Profile screen, not Nurse Home. Their manifest descriptions now identify the actual Profile content. The original PNGs and hierarchy evidence were retained. Genuine current-source Arabic Nurse Home screenshots are present in this N6 collection as `22_NurseHome_ar_light_current-source.png` and `24_NurseHome_ar_dark_current-source.png`.

## States not captured

No current-source native capture was obtained from the freshly built APK because it fails during startup. No incident or declaration was saved/submitted; no correction response was submitted; no populated (>20-entry) synthetic dataset was loaded; no incident detail was available. No reliable ripple frame, PDF/share sheet, biometric prompt, or successful persistence/failure-recovery state was captured. Physical-device haptics were not tested. No image in this collection should be interpreted as evidence that those states passed.
