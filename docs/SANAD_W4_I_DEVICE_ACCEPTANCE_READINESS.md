# SANAD Wave 4-I — Device Acceptance Readiness

## Device and build status

- `adb devices -l` returned `List of devices attached` with no device.
- No APK was built, installed, uninstalled or launched for Wave 4.
- No app data, SQLite rows, Android configuration or generated Gradle artifact was changed.
- The existing workflow/testing directory and all 27 E21 PNG screenshots were preserved.
- `SANAD_END_TO_END_WORKFLOW_TEST_REPORT.md` received a clearly labeled, unexecuted Wave 4 acceptance-plan extension. The historical E21 report and images were not rewritten.

## Prepared acceptance coverage

The appended plan covers:

- Both declaration and nurse-capture routes with distinct purpose and local lifecycle wording.
- Nurse incident draft save/resume, failed-save retention, no-duplicate behavior and declaration draft/submission boundaries.
- Android Back, external route removal, app background, process termination and relaunch during pending persistence.
- Correct incident identity across nurse detail, clinician queue and care orientation.
- No-plan and assigned-plan states, clinician-only plan/J0/private fields, nurse consultation provenance and duplicate-plan protection.
- Academy access from guest, nurse and clinician paths; published-only content and visible preview labeling.
- Airplane-mode behavior, Arabic RTL, keyboard/date/time interactions and return paths.

All steps are explicitly unexecuted. Any future run requires an already-authorized installed build, synthetic records only, and accurate recording of failures, partial checks and blocked cases. No build/install is authorized by this report.
