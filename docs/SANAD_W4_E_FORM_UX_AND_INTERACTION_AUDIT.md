# SANAD Wave 4-E — Form UX and Interaction Audit

## Scope and evidence

Reviewed the five-step `DeclarationFormScreen`, nurse `NurseIncidentCaptureScreen`, shared `AesFormControl`, `AesDatePicker`, `AppText`/`AppTextInput`, `AesButton`, localization/layout-direction utilities, existing form/component tests, and the E6/E21 device reports. This was source and automated-test review only; no live screen/device was available.

## Findings

| Area | Observation | Disposition |
|---|---|---|
| Purpose and progression | Declaration is a five-step attested draft/submission journey; nurse capture is a focused structured event form linked to care. They use different lifecycle language and fields. | Keep route purpose explicit; do not merge forms or imply identical completion. Product purpose clarification is still required. |
| Required/optional fields | Declaration has step-level validation for date, incident type and final attestation. Nurse capture currently requires exact date/time and circumstances plus structured capture choices. Optional versus required is shown at field/control level; `REQ-P1-07` is still blocked. | No validation relaxation or new required fields. |
| Save feedback | Declaration has auto-save state/error indicator and explicit localized Save Draft alert. Wave 4 now blocks dirty Back/removal on failed save. Incident capture has saved/error states and a queued flush. | Preserve existing localized feedback; do not display a success state after failure. |
| Step length and repetition | Declaration separates general information, exposure type, circumstances/nature, measures taken, and summary/attestation. No source-backed evidence justified reordering or removing fields in this phase. | No content/clinical meaning change. Future wording review needs the approved purpose and user validation. |
| Date/time friction | Nurse date picker is structured; current exact time is a keyboard field. E21 reported no visible keyboard after one time-field focus on an isolated Android 16 emulator; repeatability was unresolved. | Device acceptance blocker; do not claim fixed or universally reproducible. |
| Keyboard obstruction | Nurse capture has scroll/keyboard-inset handling for the circumstances field. E21 did not enter values and did not verify save/keyboard recovery. | Preserve implementation; verify lower fields and primary actions on a device. |
| Localization and RTL | FR/EN/AR paths and shared layout-direction helpers exist. Automated tests cover representative Arabic layout and wording. | Code-level coverage is not translation approval or device-rendered acceptance. |
| Touch targets | Two baseline tests inspected `.height`, while shared `AesButton` provides a `minHeight` of 48. The controls retain the 48dp minimum; tests now assert `height ?? minHeight >= 48`. | Corrected the test measurement, not the component dimensions or threshold. |
| Loading, empty and error states | Declaration, incident and care routes expose localized loading/error/empty states in source. | Existing patterns retained; runtime and offline error rendering remain pending. |

## Shared design-system compliance

The changes stay within the existing React Native/UI Kitten and SANAD component architecture: shared AES controls, `AppText`, `AppTextInput`, theme tokens, localization and navigation utilities. No component library, design-system rewrite, framework change, entrance/logo change, or new mandatory accessibility criterion was introduced. The green identity and frozen entrance remain untouched.

## Deferred UX decisions

- Exact/approximate/unknown date-time behavior and optional/uncertain circumstances require owner approval under `REQ-P1-07`.
- Declaration route purpose and its relationship to nurse capture require an owner decision before changing labels or entry points.
- Android keyboard, date/time interaction, save state visibility, and Arabic RTL geometry require an authorized installed build/device. Wave 4 did not build or install one.
- Avoid claiming accessibility acceptance from code-only tests; no new VoiceOver/TalkBack or 200% text-scaling gate was added.
