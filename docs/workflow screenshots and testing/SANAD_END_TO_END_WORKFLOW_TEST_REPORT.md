# SANAD End-to-End Workflow Runtime Test Report

## Scope and runtime

- Batch E21 is a real-device visual/navigation walkthrough, not exhaustive acceptance.
- The running app was the already-verified E20 build on the isolated `sanad-e20-isolated` AVD (`emulator-5556`); no build, install, source edit, or test edit occurred.
- Package `com.sanad`, version `0.1.0` (`versionCode=1`); verified E20 APK SHA-256: `63B45BEC7F808EC1135D37258F282334C1E14A36B6F3C51A9A383E98FABDA082`.
- Device `sdk_gphone16k_x86_64`, Android 16 / API 36, 1080 x 2400, 420 dpi, font scale 1.0, gesture navigation mode 2.
- Locale was French throughout. The nurse and clinician accounts were local demo sessions; clinician records were synthetic fixtures only.
- Evidence folder: `docs/workflow screenshots and testing/`. All 27 PNGs are genuine emulator captures at 1080 x 2400; PNG signatures and chunk CRCs validated.

## Intended route checklist and coverage

| Area | Intended route / boundary | Result |
|---|---|---|
| Entry | Welcome → access choice → demo role | Visually exercised; independent Academy entry also reached. |
| Core capture | Nurse Home → report/capture → structured form | Form inspected; stopped before any persistent save. |
| Records and care | Nurse care orientation and existing events | Synthetic events and orientation inspected; no nurse incident-history/detail route found. |
| Clinician follow-up | Clinician mode → queue → exact incident detail | Both isolated synthetic records opened; no plan created. |
| Independent Academy | Access → Academy → glossary | Independence confirmed; no published Academy modules or terms available. |
| Education / Help | Nurse Education → Help and glossary | Review notice and general glossary inspected. |
| Profile/settings | Nurse Profile and locale controls | French settings inspected; no locale or account setting changed. |
| Administrative/declaration | Demo role list exposes administrative roles; legacy declaration routes exist | Not entered; outside the authorized nurse/clinician journey. No filing or administrative-system claim is made. |

## Chronological evidence ledger

| # | Screenshot | Action and expected behavior | Actual result |
|---:|---|---|---|
| 1 | `01_Welcome_Screen.png` | Launch to genuine welcome/entry screen. | **PASS** — welcome screen rendered. |
| 2 | `02_Access_and_Demo_Selection.png` | Reach access choices and demo entry. | **PASS** — access and synthetic-demo choices visible. |
| 3 | `03_Demo_Role_Selection.png` | Inspect demo roles before entering a role. | **PASS** — nurse selected; admin/quality roles visible but not entered. |
| 4 | `04_Nurse_Home.png` | Enter nurse Home. | **PASS** — Home and main destinations visible. |
| 5 | `05_Nurse_Report_and_Capture_Entry.png` | Open Report destination and identify its purpose. | **PASS** — it is a capture-entry screen, not an incident-history list. |
| 6 | `06_Incident_Capture_Form_Initial.png` | Inspect the structured form without entering data. | **PASS** — required fields and form hierarchy visible. |
| 7 | `07_Incident_Capture_Time_Field_Keyboard.png` | Focus the time field and expect a usable keyboard. | **FAIL (visual/runtime)** — field focus was reported, but no keyboard was visible in the capture; no time was entered. |
| 8 | `08_Incident_Date_Picker.png` | Open the date picker and safely dismiss it. | **PASS** — calendar opened; no date was selected. |
| 9 | `09_Incident_Capture_Form_Additional_Fields.png` | Inspect further required form fields. | **PASS** — field labels and choices were visible. |
| 10 | `10_Incident_Capture_Form_Additional_Fields_and_Actions.png` | Inspect lower form fields and available actions. | **PASS** — no action was activated. |
| 11 | `11_Incident_Capture_Form_Final_Fields.png` | Inspect the remaining form fields. | **PASS** — content and required markers visible. |
| 12 | `12_Incident_Capture_Form_Context_and_Save_Boundary.png` | Inspect source-context/circumstances and stop before persistent save. | **PARTIAL** — required context and privacy wording visible; save/validation/draft behavior intentionally untested. |
| 13 | `13_Nurse_Care_Orientation_and_Events.png` | Open nurse care orientation and existing records. | **PASS** — generic medical-orientation disclaimer and two synthetic event summaries shown; no plan assigned. |
| 14 | `14_Nurse_Education_Review_Notice.png` | Open nurse Education without requiring an incident. | **PASS** — Help/glossary entry reachable; clinical modules are explicitly under medical review. |
| 15 | `15_Exposure_Glossary.png` | Open Help and glossary. | **PASS** — general glossary terms and prototype disclaimer visible. |
| 16 | `16_Glossary_Definition_Expanded.png` | Expand a glossary definition. | **PASS** — definition opened; it is demonstration content, not authority for care. |
| 17 | `17_Help_Centre.png` | Inspect the Help tab. | **PASS** — review notice displayed; no separate references list appeared. |
| 18 | `18_Return_From_Help_to_Nurse_Space.png` | Return from Help using its visible navigation. | **PASS** — returned to nurse Education. |
| 19 | `19_Nurse_Home_Review.png` | Revisit nurse Home and its available destinations. | **PASS** — capture, care, Education, and urgent-information entry visible. |
| 20 | `20_Nurse_Profile_Settings.png` | Inspect profile, locale, privacy and prototype information. | **PASS** — French selected; locale was not changed. |
| 21 | `21_Clinician_Mode_Entry.png` | Enter clinician mode through Profile. | **PASS** — clinician queue entry and return-to-nurse control visible. |
| 22 | `22_Clinician_Queue_Synthetic_Incidents.png` | Inspect queue references and exposure descriptors. | **PASS** — synthetic `#2` and `#1`, same date and exposure type; create-plan actions left untouched. |
| 23 | `23_Clinician_Incident_2_Detail.png` | Open the reference area for synthetic incident `#2`. | **PASS** — detail shows matching `#2`, date and percutaneous exposure; plan action untouched. |
| 24 | `24_Clinician_Incident_1_Detail.png` | Return to queue and open synthetic incident `#1`. | **PASS** — detail shows matching `#1`, date and exposure. Native header Back returned to queue before selecting the other item. |
| 25 | `25_Access_Mode_Selection_Return.png` | Back out to Access and inspect independent entry. | **PASS** — Academy entry is available alongside sign-in and demo access. |
| 26 | `26_Academy_Independent_Entry.png` | Enter Academy directly from Access. | **PASS** — screen states Academy is free to access without AES declaration, care plan or study participation; no modules are published. |
| 27 | `27_Academy_Glossary_Access.png` | Open glossary from independent Academy. | **PARTIAL** — route works, but states no published terms are currently available. |

## Functional results and limitations

- Capture form: date, time, exposure, anatomy, mechanism, activity, source context and circumstances were visually inspected; required markers and the non-identifying-data warning were visible. No field value was entered or choice changed. The `Enregistrer l’incident` action was never pressed. Validation, saving, drafts and post-save history are **NOT TESTED**.
- Keyboard: the time-field tap produced focus but no visible soft keyboard in screenshot 07. This failure was observed once on the isolated API 36 emulator; independent repeatability and behavior on other devices are **UNRESOLVED**. It affects a required field and merits a separate focused fix/acceptance pass.
- Nurse records: the Report tab is a capture entry, not history. `Ma prise en charge` shows two existing synthetic event summaries and general orientation; it does not expose a nurse incident-detail route. Both summaries state no follow-up plan was assigned.
- Clinician queue: fixture IDs `1` and `2` remain synthetic (`is_synthetic=1`), recorded, same-date, same-exposure and unassigned; isolated care-plan count stayed at zero. Matching detail references were verified. No assigned-plan fixture existed, so assigned-plan navigation/filter behavior is **NOT TESTED**.
- Back behavior: the visible native Back control returned from detail to the queue and preserved the originating context. One Android system-Back key attempt did not leave detail; the native control then worked. System-Back behavior is **PARTIAL / unresolved**.
- Academy: direct Access-to-Academy navigation proves it does not require a clinical role or incident. Academy modules are in preparation; Academy glossary reports no published terms. The nurse Help glossary has demonstration terms, but that does not establish approval or clinical authority. Search, progress, missions and lessons were not exercised.
- Clinical-content governance: screens identify the app as a demonstration prototype, state that clinical content/modules are under clinician validation, and disclaim diagnosis, prescription and automated treatment decisions. No clinical guidance was relied on as authoritative.
- Other observations: nurse care and clinician queue repeat section headings; noted as a low-priority visual clarity observation, not a blocking workflow failure. Separate references, urgent-information content, and administrative routes were not inspected.
- No exhaustive acceptance is claimed. No incident history detail, saved/draft workflow, keyboard recovery, assigned plan, Academy lesson, reference collection, or admin/declaration workflow was exercised.

## Actions intentionally not performed

- No incident was entered, saved, submitted, or drafted; no form validation submission was attempted.
- No care plan was created, assigned, edited or deleted; no create-plan control was pressed.
- No original-app data, clinical record, draft, locale setting, source code, test, manifest or dependency was changed.
- No build, install, uninstall, app-data clear, database reset, Git staging, commit, push, fetch, clean, stash or branch switch occurred.

## Preservation and final status

- Initial repository: branch `migration/aes-guardian`, HEAD `6613859de9978f0de6ad048cfd758fcd26a70a35`; porcelain **47** entries (**25 modified tracked, 22 untracked, 0 staged, 0 deleted**).
- Final repository: same branch and HEAD; porcelain **48** entries (**25 modified tracked, 23 untracked, 0 staged, 0 deleted**). The only new repository path is this E21 evidence directory, containing 27 screenshots and this report. All pre-existing source/test changes, Gradle artifacts and E3–E20 reports remain.
- Original `l3andalib` / `emulator-5554` still has `com.sanad` installed. A read-only post-run snapshot reports 3 incidents (2 recorded, 1 draft), all `is_synthetic=0`, and 0 care plans, matching the E18/E20 aggregate baseline. The E20 preservation report's prior full-row digest is `09C218D021B012AFCD455543C7C2B3C700A7D1C61603B2F27D3A9E97F0B42D2E`; no operation in E21 targeted that database.
- Isolated `emulator-5556` still has exactly the two recorded synthetic fixtures (`1`, `2`) and 0 care plans. No clinician action changed or assigned them.
- All 27 referenced screenshots exist, open as PNGs, have valid chunk CRCs, and match chronological numbering. No pre-existing report, screenshot, generated file, database row or draft was removed or overwritten.

## Wave 4 acceptance-plan extension (not executed)

This addendum extends the historical E21 plan only. The E21 runtime findings and screenshots above remain unchanged. No device was available during Wave 4 planning; these steps are unexecuted and require an already-authorized installed build. Use synthetic data only. Do not build or install an APK as part of this plan.

| # | Journey / fault | Acceptance evidence |
|---:|---|---|
| 1 | Open both declaration and nurse incident routes from their supported entry points. | Confirm each route's purpose and local lifecycle are distinct; neither is described as institutional filing, clinical review, or care approval. |
| 2 | Save, leave, reopen and resume a partial nurse incident draft. | Confirm the owner sees the same saved values and no duplicate draft; repeat with a failed save and verify the screen retains values and blocks navigation. |
| 3 | Save and resume a declaration draft; submit only a synthetic test record. | Confirm draft/submitted state follows the local declaration workflow, failed writes retain form values, and repeat taps do not duplicate submission. Do not infer transmission outside the app. |
| 4 | Exercise Android Back, app backgrounding, process termination and relaunch during a pending draft write. | Record separately which state survives actual process death; a component/unit test is not a substitute for this device evidence. |
| 5 | Open a recorded nurse incident in care orientation with and without an assigned plan. | Confirm the incident identity matches across screens, absent clinical values remain unavailable, and no plan is shown as assigned when none exists. |
| 6 | Open the same unassigned incident in clinician mode; attempt duplicate plan creation. | Confirm the plan is linked to that incident, only one plan can exist, and clinician-only assessment/private fields remain unavailable to the nurse. |
| 7 | Record a permitted nurse consultation event and inspect J0 status. | Confirm the event has nurse provenance and J0 remains clinician-controlled. |
| 8 | Enter Academy as guest, nurse and clinician. | Confirm no AES record is required, published-only loading remains, preview stays visibly identified, and no unpublished core lesson appears. |
| 9 | Repeat capture, back-navigation, date/time and care transitions in airplane mode and Arabic RTL. | Record keyboard visibility, date/time interaction, layout direction, save/retry feedback and return paths. Do not treat unknown or approximate incident-time proposals as implemented unless separately approved. |

No screenshots should be added until a step is actually performed. A device run must report blocked, failed, partial and unexecuted checks separately and preserve the existing 27 E21 captures.
