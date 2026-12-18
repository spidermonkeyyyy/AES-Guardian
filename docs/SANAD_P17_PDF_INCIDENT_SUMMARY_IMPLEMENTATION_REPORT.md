# SANAD P17 - PDF Incident Summary Implementation Report

## 1. Outcome

P17 source-level implementation is complete. An authorized nurse or occupational-health clinician can revalidate and export a local, unofficial incident summary from the existing nurse incident and care-plan records. The document uses the `DEMO - UNOFFICIAL` watermark on every generated page and is shareable only through a local Android share sheet.

This is not an official statutory declaration, institutional filing or clinical certificate. P14 remains unpublished and was not modified or published. P16, P24 and P25 implementation surfaces were not modified as clinical or feature publication batches.

## 2. Repository and preservation state

The live repository was verified before changes:

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Live branch: `migration/aes-guardian`
- Live HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- The historical branch/HEAD values match the live repository.
- The worktree was already heavily dirty, including existing modified source files and Gradle/Android files plus many untracked docs and source files.
- No branch, commit, reset, clean, checkout, stash, pull, fetch or native-project regeneration operation was performed.
- Existing Android/Gradle files and P14/P16 evidence were preserved. P17 touched `MainApplication.java`, `AndroidManifest.xml`, and added only the P17 native module/provider/resource files necessary for local PDF generation.

## 3. Research and predecessor materials consulted

Mandatory research and repository sources reviewed include:

- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/master-synthesis/SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`
- `docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md`
- `docs/SANAD_WAVE_4_MASTER_REPORT.md`
- `docs/SANAD_WAVE_4_FINAL_HANDOFF.md`
- `docs/SANAD_W3_C_CARE_AND_FOLLOWUP_AUTHORITY_AUDIT.md`
- `docs/SANAD_W3_F_OFFLINE_DATA_INTEGRITY_AND_PRIVACY.md`
- `docs/SANAD_W4_A_DECLARATION_AND_INCIDENT_ARCHITECTURE_AUDIT.md`
- `docs/SANAD_W4_C_DECLARATION_TO_CARE_INTEGRITY.md`
- `docs/SANAD_P11_P27_INCIDENT_TIMELINE_AND_FOLLOW_UP_SUMMARY_REPORT.md`
- `docs/SANAD_P12_CLINICIAN_DASHBOARD_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P14_BRANCHING_EDUCATIONAL_SCENARIO_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P24_LOCAL_NOTIFICATIONS_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_AND_INPUT_RELIABILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P08_LOTTIE_UI_FEEDBACK_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P09_HELP_AND_LIGHTWEIGHT_ONBOARDING_IMPLEMENTATION_REPORT.md`
- A1-A40 and the A40 review package were inventoried and reviewed for published-content boundaries, bilingual constraints and P14 independence. P14 is not imported or modified by P17.

Programme I is unavailable and was not reconstructed.

## 4. PDF engine decision

No existing compatible PDF library or document-generation utility was present in `package.json`; there was also no existing file-sharing dependency. A third-party PDF/share package was not added because P17 can use the Android SDK already provided by the React Native Android project.

The implementation uses:

- Android `PdfDocument` for local PDF creation.
- Android `StaticLayout` with `TextDirectionHeuristics` for Unicode text layout and RTL text direction.
- Android `FileProvider` for sharing the generated file through the device share chooser.
- The Android cache directory only.
- Existing local React Native database and care-plan projections.

Native requirements:

- Android `minSdk 24`.
- Android `FileProvider` from `androidx.core`.
- A provider declaration and cache-path XML.
- `MainApplication` registration of `SanadPdfExporterPackage`.
- No remote font, logo, conversion service or cloud service.
- No native-project regeneration or APK build was performed.

This approach avoids a dependency and bundle-size increase. Limitations: Android native output has not been built or rendered on an authorized physical device, and system font/glyph behavior may vary by Android device. The native implementation expects system sans-serif shaping support for Arabic.

## 5. Architecture and workflow

P17 uses a privacy-filtered, role-aware export snapshot:

- Nurse export: `getNurseIncidentExportSnapshot(incidentId, requestingUserId)`
- Clinician export: `getClinicianIncidentExportSnapshot(incidentId, requestingClinicianId)`

The nurse method revalidates the exposed-professional owner. The clinician method revalidates occupational-health clinician authorization and checks that the incident is assigned to the clinician or remains in the existing unassigned recorded-incident queue. It then removes private clinical text before JavaScript PDF document construction.

The UI flow is:

1. Open a recorded nurse incident detail or clinician care-plan detail.
2. Select the localized `Export PDF summary` action.
3. Revalidate the incident and permissions against the live database.
4. Build a payload containing only approved fields.
5. Generate the PDF in `cacheDir/sanad-p17`.
6. Open the Android share chooser.
7. Preserve no persistent archive; stale P17 PDFs are deleted at generation time and individual cache files can be cleaned explicitly.

Duplicate exports are blocked by an in-progress guard. Loading and error feedback remain localized. The UI does not claim that a file was delivered; it reports only that the share sheet was opened.

## 6. Included fields

All exports include only existing incident/care-plan fields:

- SANAD identity and localized incident-summary title.
- Export-generation timestamp, clearly separate from the incident date.
- Local incident reference `#<id>`.
- Recorded incident date or explicit approximate/unknown representation.
- Recorded incident time or explicit neutral missing value.
- Exposure type.
- Anatomical location.
- Device or mechanism.
- Nursing activity.
- Recorded incident status.
- Incident circumstances when present.
- Care-plan version, referent type, orientation status and consultation status where a nurse-visible or clinician-authorized plan exists.
- Consultation date.
- J0 serology status.
- J15 indication.
- Existing milestone codes, target dates and statuses.

Empty optional sections are omitted rather than represented as fabricated data.

## 7. Excluded fields

The PDF excludes:

- Source-patient identifiers and all source-context identity fields.
- `source_context_ref`, `source_context_status` as identifying data.
- Nurse-owner/internal user identifiers.
- Idempotency keys.
- Database timestamps not approved for document content.
- Internal plan and care-plan IDs.
- Internal timezone metadata.
- Hidden database metadata.
- Authentication credentials and tokens.
- T0/T1 values and research codes.
- Academy, P14, P16 or unrelated clinical content.
- Clinician-private notes.
- Clinician internal assignment identifiers.
- Unapproved statutory filing, certificate or institutional-declaration fields.

Clinician-private notes are explicitly omitted even for authorized clinician exports. This is conservative and avoids adding private note content to a shareable document.

## 8. Privacy and authorization

Authorization is enforced in both the UI and database:

- Nurse exports require an authenticated `exposed_professional`/nurse owner and a recorded incident owned by that user.
- Clinician exports require `oh_professional`/occupational-health-clinician authorization.
- A clinician may export an assigned incident or an incident in the existing unassigned recorded-incident queue.
- A nurse cannot export another owner's incident.
- Unauthorized roles receive no export snapshot.

The PDF module receives only an already sanitized document payload. It does not read SQLite directly, and it does not receive private notes or prohibited identifiers.

## 9. Watermark and unofficial-document safeguards

The exact `DEMO - UNOFFICIAL` text is included in the native PDF payload and is drawn once on every PDF page. The native renderer rotates and lightly tints the watermark to preserve readability.

Every exported document includes localized limitations stating that it is unofficial and informational, is not statutory/institutional filing, does not replace medical advice or clinical records, and reflects SANAD data at export time.

No demo banner or disclaimer was added to normal application UI.

## 10. French, English and Arabic support

The implementation has localized P17 copy for:

- French: incident information, care summary, neutral missing values and limitations.
- English: incident information, care summary, neutral missing values and limitations.
- Arabic: incident information, care summary, neutral missing values and RTL layout/limitations.

Arabic rendering uses Android `StaticLayout`:

- `Layout.Alignment.ALIGN_OPPOSITE` for RTL text.
- `TextDirectionHeuristics.RTL`.
- System sans-serif Arabic-capable font selection.
- RTL-safe heading and paragraph layout.
- ISO/invoice-style incident dates and numeric references remain normal text.

The native Arabic implementation has not been visually inspected on an Android device or PDF renderer from a built app binary. Therefore it is not claimed as physically device-accepted. Synthetic Arabic evidence was generated separately and inspected for text representation, but it is not evidence of Android `StaticLayout` rendering.

## 11. Actual PDF visual evidence

Synthetic-only PDF evidence was generated under `docs/evidence/SANAD_P17/`:

- `SANAD_P17_FR_ONE_PAGE_SYNTHETIC.pdf`
- `SANAD_P17_FR_ONE_PAGE_SYNTHETIC-page-1.png`
- `SANAD_P17_FR_MULTI_PAGE_SYNTHETIC.pdf`
- `SANAD_P17_FR_MULTI_PAGE_SYNTHETIC-page-1.png`
- `SANAD_P17_FR_MULTI_PAGE_SYNTHETIC-page-2.png`
- `SANAD_P17_AR_RTL_SYNTHETIC.pdf`
- `SANAD_P17_AR_RTL_SYNTHETIC-page-1.png`

The PDFs were opened with PyMuPDF. The French one-page sample rendered as one page, the French long-description sample rendered as two pages, and the watermark text was detected on each corresponding rendered page. The Arabic sample was generated with an Arabic reshaper and TTF, but this evidence does not prove Android native glyph rendering.

These files use synthetic incidents only and contain no real patient or staff information.

## 12. Offline and temporary-file behavior

P17 requires no internet request:

- Incident data is read from local SQLite.
- PDF generation uses Android SDK APIs.
- Sharing uses the local Android share chooser.
- No remote fonts, logos or APIs are used.
- The output is stored only in the app cache directory.

Generation clears stale P17 PDFs in the P17 cache directory and creates a new safe filename using the incident reference and UTC generation timestamp. Filenames contain no patient or staff identifiers. The native module also provides explicit file cleanup.

## 13. Tests run

Initial focused baseline before P17 changes:

- 3 suites passed.
- 37 tests passed.

P17-focused test suite:

- 1 suite passed.
- 6 tests passed after the role test was added.

P17 plus care/nurse/clinician regression selection:

- The first post-change selection found a duplicate visible French text regression in an existing nurse detail test.
- The duplicate P17 description text was corrected.
- The nurse regression suite was rerun:
  - 1 suite passed.
  - 26 tests passed.

Final complete Jest suite:

- 104 suites passed.
- 1873 tests passed.

TypeScript:

- `npm run typecheck` passed.

ESLint:

- `npm run lint` completed with 0 errors and 378 existing warnings.

Whitespace:

- `git diff --check` passed.

P17 tests cover localized payloads, missing values, export timestamps, care-plan inclusion, prohibited identifier omission, role boundaries and native share invocation. Mocked native responses verify integration control flow, not PDF visual rendering.

## 14. Limitations and unresolved risks

- Android native PDF generation was not compiled or built. Native class/provider integration could require Gradle/AOSP validation.
- No APK build, ADB operation or physical-device operation was performed.
- Arabic native shaping, glyph joining and RTL alignment require authorized Android-device verification.
- System font availability differs across Android devices.
- The native share promise confirms that the share sheet started, not that the recipient received or downloaded the file.
- An Android user could still share the document onward after export; P17 applies only the in-document watermark and disclaimer and cannot control downstream redistribution.
- Clinician-private notes are intentionally excluded, even though clinicians can view them in the application.
- P17 does not create a persistent document archive.

## 15. P14 and repository safeguards

P14 clinical content was not published or modified. P17 has no imports or dependencies on P14 publication state.

No P15 work was started. No P16/P24/P25 feature content was changed. P17 does not add statutory filing or institutional-submission capability.

## 16. Final repository state and handoff

P17 is source-level complete and ready for a native build plus authorized Android PDF/share acceptance. The remaining handoff requirements are:

1. Compile and build without native-project regeneration.
2. Inspect actual Android-generated French one-page and multi-page PDFs.
3. Inspect actual Android-generated Arabic PDF text shaping and RTL alignment.
4. Perform authorized role/device privacy validation.
5. Do not describe P17 as clinically approved or as an official filing capability until independent validation is complete.
