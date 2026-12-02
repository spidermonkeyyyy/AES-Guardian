# SANAD Guided UX Refinement — Batch 2: Forms, Input Experience and Data-entry Usability

## 1. Repository baseline and final state

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Initial Batch 2 porcelain state: `611` entries, `0` staged, `94` tracked unstaged, `516` untracked, and `1` deleted tracked file.
- The worktree was already substantially dirty. Existing source, Android/Gradle, report and untracked changes were preserved and were not overwritten, reverted, staged, reset, cleaned or stashed.
- Final Batch 2 porcelain state: `615` entries, `0` staged, `96` tracked unstaged, `519` untracked, and `1` deleted tracked file.

## 2. Batch 1 disclaimer verification and disposition

The original and current value of `nurse.home.disclaimer` is clinical-safety content, not only a synthetic-data/prototype disclosure:

- French: `Les contenus cliniques sont soumis a validation médicale. SANAD ne pose pas de diagnostic et ne prescrit pas de traitement.` (normalized for this report, while the source retains the existing accented copy.)
- English: `Clinical content requires medical approval. SANAD does not diagnose or prescribe treatment.`
- Arabic: `يجب اعتماد المحتوى السريري طبياً. لا يشخّص SANAD ولا يصف العلاج.`

It communicates pending clinical approval and the limits of the application. Batch 1 therefore removed protection that was still meaningful from the ordinary nurse home context. Batch 2 restored the existing localized `nurse.home.disclaimer` footer on `NurseHomeScreen` as a concise, unobtrusive safety note. This is a correction of Batch 1's disposition, not a new clinical statement or a clinical-protocol change.

The profile prototype notice and report-tab disclosure remain intact. No synthetic-data wording was moved or newly repeated.

## 3. Forms inspected and prioritization rationale

Active forms reviewed:

- AES declaration wizard: highest priority due to its five-step structure, frequent use, existing draft/save behavior and high data-entry friction.
- Occupational-health follow-up event form: date, category, administrative note and submit state were reviewed.
- Clinician care-plan/follow-up interactions: reviewed for authorization, text input and action state conventions.
- Prevention/CAPA create form: reviewed for grouped fields, validation and submission/error recovery.
- Profile/settings: mostly role and language controls rather than free-text forms.
- Academy search and learning inputs: mostly text search and selection controls; already covered separately by prior batches.

The declaration wizard received the focused implementation because it is the largest and most frequently used active data-entry flow. Shared date and text-input behavior were polished without redesigning all forms or changing clinical fields.

## 4. Improvements made by screen

### Nurse home

- Restored the existing clinical-content disclaimer after the quick-access cards.
- Preserved the Batch 1 subtitle and clinician queue copy improvements.
- Preserved urgent first-aid priority and role controls.

### AES declaration wizard

- Grouped department code and incident notes under consistent `AesFormControl` labels.
- Added clear optional markers to department code and incident notes.
- Applied the same grouped control pattern to circumstances, exposure description and protective-measures fields.
- Kept the incident date as a required control with existing field-level alert behavior.
- Added localized keyboard behavior for the department code and date fields.
- Preserved all entered values after validation failures and during save/submit errors.
- Disabled save, next and submit actions during relevant busy states where applicable.
- Added a synchronous save guard to reduce duplicate draft-save submissions.
- Kept existing draft persistence and five-step structure unchanged.
- Kept all required fields, incident meanings, incident choices, attestation and submission rules unchanged.
- Improved attestation validation announcements with alert/live-region semantics.

### Occupational-health follow-up form

No clinical or data-model behavior was changed. The existing date picker, field-level date error, character counter and duplicate-submit guard were retained as a baseline.

### Prevention/CAPA and care-plan forms

These routed forms were inspected. They already use explicit submit/loading, field validation and localized error states. No broad UX migration was introduced in this batch to avoid changing workflow behavior beyond the declaration and shared input surfaces.

## 5. Shared component changes

- `AesFormControl`
  - Added an `optional` presentation mode so optional fields are labeled consistently instead of relying on ad hoc rows.
  - Preserved required and field-level error behavior.
- `AppTextInput`
  - Preserved disabled state and existing theme behavior.
  - Added `aria-invalid` support for invalid inputs and disabled accessibility-state synchronization.
- `AesDatePicker`
  - Added a date-friendly manual keyboard type.
  - Disabled capitalization and correction for ISO-date entry.
  - Added a done return key for manual date entry.
- `AppInput`
  - Replaced physical left/right icon margins with logical start/end margins for RTL consistency.

## 6. Localization changes

- No clinical or form meanings were changed.
- No hardcoded replacement copy was added.
- Existing FR/EN/AR strings were reused for required, optional, date, save, validation and disclaimer UI.
- The existing `nurse.home.disclaimer` was restored on the nurse home and remains localized.
- No new localization key was required for the shared optional-field marker; it uses `form.optional`.

## 7. Accessibility and RTL considerations

- Field labels remain associated visually with controls and use RTL-aware text alignment.
- Optional/required markers use existing localization and direction helpers.
- Field-level declaration date errors and attestation errors retain or gain live alert semantics.
- Date input now exposes invalid state and a date-oriented keyboard.
- Shared input components synchronize disabled state and expose `aria-invalid` where supported.
- AppInput icon spacing now follows logical start/end direction.
- Existing 48dp date, button and option controls remain intact.
- No physical-device TalkBack/VoiceOver, 200% text scaling or actual RTL hardware acceptance was performed.

## 8. Files changed

- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
  - Restored the clinical safety disclaimer on the ordinary nurse home.
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
  - Added consistent form-control grouping, optional labels, keyboard behavior, busy-state guard and attestation announcements.
- `src/components/saved/AesFormControl.tsx`
  - Added optional-field presentation support.
- `src/components/AppTextInput.tsx`
  - Added invalid-state and disabled-state accessibility support.
- `src/components/saved/AesDatePicker.tsx`
  - Improved manual date-entry keyboard behavior.
- `src/components/AppInput.tsx`
  - Improved logical RTL icon spacing.
- `src/features/aes-guardian/__tests__/workspace-screen.test.tsx`
  - Updated the home test to verify localized clinical-safety copy remains visible.
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
  - Added optional-field control assertions.
- `src/components/__tests__/aes-date-picker.test.tsx`
  - Added date keyboard and invalid-state regression coverage.
- `docs/SANAD_UX_REFINEMENT_BATCH_02_FORMS_AND_INPUT_EXPERIENCE.md`
  - Added this report.

## 9. Tests and results

- Focused Jest suites:
  - `workspace-screen.test.tsx`
  - `declaration-workflow.test.tsx`
  - `wave2-date-and-register-search.test.tsx`
  - `aes-date-picker.test.tsx`
- **4 suites passed, 83 tests passed**
- `npm run typecheck`: passed.
- `git diff --check`: passed.
- No full-suite rerun was performed.
- No APK, Android build, emulator or physical-device check was performed.

## 10. Known limitations and deferred opportunities

- The declaration remains a five-step wizard. The batch improved grouping and field consistency but did not introduce a new progress-completion calculation or change draft/resume behavior.
- The submitted declaration summary was inspected and preserved without changing scope or clinical meaning.
- Prevention/CAPA and care-plan forms were inspected but not broadly restyled because they already have workflow-specific validation and recovery behavior.
- Profile/settings inputs are limited to localized selectors and role controls; no additional text-entry fields were needed.
- Academy search and learning inputs were not modified because this batch focused on active clinical and operational form surfaces.
- Device-level keyboard obstruction, text scaling, RTL hardware rendering and screen-reader traversal remain deferred to physical acceptance.

## 11. Final repository evidence

- Final branch: `migration/aes-guardian`
- Final HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Final porcelain status: `615` entries, `0` staged, `96` tracked unstaged, `519` untracked, and `1` deleted tracked file.
- Existing worktree changes were preserved. No branch switch, staging, commit, reset, clean, stash, fetch or push occurred.

## 12. Preservation confirmation

The app entrance and welcome experience were not modified. Clinical protocols, PEP/follow-up schedules, medical decision logic, data-model/persistence behavior, database schema, role permissions, Academy publication state and PFE/research handling were not changed.

Recommended next screen group: **Batch 3 — Navigation and transitions**, with priority on declaration wizard step transitions, back/forward behavior, bottom-tab navigation, drawer/header consistency and reduced-motion behavior. This recommendation is based on declaration footer navigation and existing route-level complexity found during this batch.
