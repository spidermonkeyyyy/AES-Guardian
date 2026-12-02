# SANAD Architectural-Adaptation Integration Report

## Candidate comparison and selection

The ten candidates below are the folders marked **Requires architectural adaptation** in `SANAD_COMPONENT_LIBRARY_MASTER_INVENTORY.md` (catalogue entries noted for traceability).

| Candidate | Source behavior and SANAD fit | Why not selected |
|---|---|---|
| `autocomplete` (#21) | AniUI autocomplete uses NativeWind/CVA, Lucide, and AniUI theme helpers. A local suggestion list could support search-and-select. | Glossary already has search; no distinct authorized option catalogue or selection task merits another input/dropdown. |
| `checkbox` (#30) | Upstream React Native Reusables checkbox depends on `@rn-primitives/checkbox`, NativeWind, and Lucide. | No new declaration multi-select field is established; `AesOptionCard` and Questionnaire already provide checkbox semantics. |
| `combobox` (#20) | Adapted `AesCombobox` uses SANAD sheet/theme/icon/layout helpers and no extra package; it supports local, caller-supplied options and custom values. | The nearest target, declaration department code, is free text and has no authoritative catalogue. Adding suggestions would invent values. |
| `date-time-picker` (#18) | Gluestack date/time picker uses Gluestack, NativeWind, and `@react-native-community/datetimepicker`, defaults to datetime, and is platform-sensitive. | Current fields are date-only and the reusable `AesDatePicker` already serves that need; time selection is not established. |
| `form-control` (#28) | AniUI Field/Label/Description/Error provides a useful presentation grouping and alert-style error. Its styling utility and form validation context are not SANAD-compatible. | **Selected**, rebuilt as a small SANAD presentation component without AniUI styling or validation logic. |
| `input` (#26) | Source variants use NativeWind, Unistyles, or other framework-specific utilities. | `AppTextInput` is already the canonical themed, localized input; another input stack would duplicate it. |
| `label` (#29) | Upstream label depends on `@rn-primitives/label` and NativeWind. | Existing screens already render localized labels; a standalone label would add little beyond the selected form-control pattern. |
| `radio` (#31) | Upstream radio group depends on `@rn-primitives/radio-group` and NativeWind. | `AesOptionCard` already supplies accessible, RTL-aware radio choices and is used in declaration/prevention flows. |
| `select` (#19) | Adapted `AesSelect` uses SANAD sheet/theme/RTL helpers and no new package; it presents caller-supplied local options. | Existing constrained choices use `AesOptionCard`; department code is not an authoritative select catalogue. |
| `textarea` (#27) | Upstream component is a multiline `TextInput` styled with NativeWind utilities. | `AppTextInput` already supports multiline, and existing long-text fields and counters cover current workflows. |

`form-control` ranked first because it addresses an observable repeated presentation pattern—labels, required indication, and validation errors—across existing forms, has a concrete declaration-form target, and can be adapted with low effort and no dependency. Unlike the choice controls, it does not require inventing domain values or duplicate an existing purpose-built control. Unlike autocomplete/date-time-picker, it adds no data catalogue or date/time semantics. Its benefit is consistency and accessibility, not a new workflow.

The source inspected was `form-control\aniui-field\field.tsx`: `Field`, `FieldLabel`, `FieldDescription`, and `FieldError`. The SANAD adaptation deliberately omits AniUI `cn`, NativeWind, the field context system, and its validation form logic. It uses `AppText`, `useTheme()`, current layout/localization helpers, and SANAD spacing tokens.

## Integration target and safeguards

Integrated the reusable `AesFormControl` around only the required incident-date field in `DeclarationFormScreen.tsx`. That field already has an explicit localized label, required indicator, and validation message, making it a narrow target to standardize without redesigning the screen.

The wrapper does not own values, validation, navigation, persistence, or authorization. Existing `canDeclare` checks, form validation, SQLite draft writes, and declaration workflow transitions remain authoritative and unchanged. It introduces no record access, private data, network requests, or storage. The existing declaration-workflow regression suite continues to cover role restriction, validation, save, and navigation behavior.

## Implementation details

`AesFormControl` renders a SANAD label and optional required marker, its supplied child control, and an optional validation message. Required text comes from the existing localized `form.required` key. Errors use the existing localized validation result, theme danger color, and polite accessible alert semantics. Layout follows dynamic LTR/RTL helpers; text typography, label color, spacing, and theme behavior use existing SANAD primitives/tokens. The declaration date input retains its original `AppTextInput`, label, value handlers, validation, and test ID. No changes were made to other forms or fields.

The component has no animation, network, SQLite, or other I/O, so it remains offline and introduces no reduced-motion concern. No dependency was added.

## Files created and modified

Created:

- `src/components/saved/AesFormControl.tsx`
- `src/components/__tests__/aes-form-control.test.tsx`
- `docs/research/open-source/SANAD_ARCHITECTURAL_ADAPTATION_NEXT_INTEGRATION_REPORT.md` — this report

Modified:

- `src/components/index.ts` — exports the reusable component and props.
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — wraps the incident-date field only.
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx` — verifies the field wrapper and accessible validation error.

Some modified files had pre-existing dirty changes before this task, including declaration Toast integration and other component exports. Those changes were preserved and not reverted.

## Validation and limitations

- Focused component and declaration workflow suites: **2 suites passed; 30 tests passed**.
- TypeScript: `npm run typecheck` passed.
- ESLint on changed files: **0 errors; 10 warnings**, all in the already-modified declaration screen/workflow test files (unused bindings and explicit `any`). The new `AesFormControl` component and its tests produced no lint warnings.
- `git diff --check` passed; Git emitted LF-to-CRLF working-copy warnings for pre-existing Android generated XML/report files.
- The test run emitted React `act(...)` console warnings during localization/theme updates; all tests passed.
- No Android build, device test, or TalkBack acceptance was performed. Dynamic RTL and accessibility semantics were tested in Jest, not on a device.

## Repository preservation

Branch and HEAD before and after the task: `migration/aes-guardian` / `31b5582f113f86b4e609eb292d80d038b2bc5d9a`. Baseline `git status --porcelain=v2 --untracked-files=all` contained 673 entries. After implementation and before report creation, all 673 baseline paths remained with unchanged status codes; only the two new component/test paths were added. Final status adds this report as the third task path. No baseline paths were removed or altered, no paths were staged, and no Git refs were changed. Pre-existing user changes were preserved.
