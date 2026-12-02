# SANAD Guided UX Refinement — Batch 5: Accessibility and Small-Screen Resilience

## 1. Repository baseline and final state

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Initial Batch 5 porcelain status:
  - Raw `git status --porcelain=v1` status-line count: **618**
  - Tracked modified paths: **95**
  - Tracked deleted paths: **1**
  - Untracked paths: **522**
  - Staged paths: **0**
- The tracked-deleted path is separate from the untracked category and is not a staged entry.
- The initial count reconciles by raw status lines: **618 status lines**.
- Existing modifications, deletions and untracked files were preserved.
- Final Batch 5 porcelain status after this report:
  - Raw `git status --porcelain=v1` status-line count: **620**
  - Tracked modified paths: **96**
  - Tracked deleted paths: **1**
  - Untracked paths: **523**
  - Staged paths: **0**

No staging, commit, branch switch, reset, clean, stash, fetch or push was performed.

## 2. Screens and shared components inspected

Active workflows and components inspected:

- Declaration list and declaration wizard.
- Declaration details and declaration detail tabs.
- Clinician care-plan queue and detail.
- Occupational-health coordination detail and follow-up event form.
- Notification centre summary, list and mark-all controls.
- Shared `AesButton`, `AesScreenHeader`, `AesConfirmDialog`, `AesDatePicker`, `AesCalendar`, `AesFormControl`, bottom-tab navigation and confirmation surfaces.

Academy was inspected only for shared-component compatibility. No Academy content or publication behavior was changed.

## 3. Concrete defects found and changes made

### Shared action buttons

Concrete defect: `AesButton` used a fixed `height: 48`. Larger text or long localized labels could clip or force visually cramped content inside the fixed container.

Change:

- Replaced fixed height with `minHeight: 48`.
- Added vertical padding so wrapped labels can grow safely.
- Preserved the existing 48dp minimum and green/primary/outline/danger semantics.

### Shared screen headers

Concrete defect: the reusable screen-header spacer and some top-row sizing did not match the 48dp back control consistently.

Change:

- Raised the header top-row minimum height to 48dp.
- Set the spacer to 48x48.
- Preserved RTL side placement and existing title/subtitle behavior.

### Confirmation dialogs

Concrete defect: long descriptions or long localized action labels could consume the viewport with no vertical scroll container. Dialog actions could remain in one horizontal row.

Change:

- Added vertical scrolling inside confirmation dialogs.
- Limited dialog height to 90% of the viewport.
- Made footer actions wrapping and use a 120dp flexible action basis.
- Preserved modal semantics, focus transfer, busy state, destructive styling and reduced-motion behavior.

### Date picker and calendar

Concrete defect: date-picker and calendar modals could become too tall or crowded on small screens and the weekday row could force 48dp minimum widths.

Change:

- Added vertical scrolling to the date-picker dialog.
- Limited dialog height to 90% of the viewport.
- Made calendar and confirmation actions wrap.
- Removed forced weekday minimum-width pressure while retaining 48dp navigation and day targets where the available width permits.
- Preserved manual ISO entry, explicit confirmation, RTL month navigation and no implicit normalization.

### Declaration wizard

Concrete defect: the wizard footer remained a non-wrapping three-action row at later steps. Large text or a narrow viewport could squeeze labels and make actions difficult to distinguish.

Change:

- Made the footer action row wrap.
- Added a 120dp flexible basis to each action.
- Removed fixed 10dp sync status font overrides so status text can participate in normal text scaling.
- Reduced header-right fixed-width pressure and allowed status content to shrink/wrap.
- Preserved existing busy states and duplicate-transition guards.

### Declaration detail tabs

Concrete defect: detail tabs used vertical padding alone and could provide less than a clear 48dp interaction height.

Change:

- Set tabs to a 48dp minimum height and center labels vertically.
- Retained horizontal scrolling for all five translated tabs.

### Notification summary

Concrete defect: unread count and mark-all content could crowd on a narrow width or Arabic text expansion.

Change:

- Added wrapping to the notification summary bar.
- Added flex shrinking to the unread summary and mark-all control.
- Preserved existing 48dp mark-all height and unread-state semantics.

### Occupational-health coordination detail

Concrete defect: the declaration/reference number was clipped to one line in a dense detail header.

Change:

- Removed forced single-line clipping so the reference can wrap while retaining its existing header hierarchy.

### Care-plan detail

Concrete defect: care-plan metadata rows could remain in a horizontal row under constrained width.

Change:

- Added wrapping to the care-plan metadata row.
- Preserved existing action grouping and the already-added action lock.

## 4. FR/EN/AR and RTL findings

- French, English and Arabic labels continue to use existing translation keys.
- Confirmation dialog and date-picker action rows use logical RTL row direction.
- Declaration footer actions now wrap instead of assuming a wide Western layout.
- Declaration detail tabs remain horizontally scrollable and use RTL row direction.
- Notification summary uses logical row direction and can wrap in Arabic.
- Occupational-health reference text can wrap in all locales.
- No clinical wording or translated clinical guidance was rewritten.

## 5. Tests and exact results

Focused Jest commands and suites:

1. `npm test -- --runInBand --silent src/features/aes-guardian/__tests__/theme-aware-components.test.tsx src/components/__tests__/aes-confirm-dialog.test.tsx src/components/__tests__/aes-date-picker.test.tsx src/features/aes-guardian/__tests__/declaration-workflow.test.tsx src/features/aes-guardian/__tests__/notification-centre.test.tsx`
   - **5 suites passed**
   - **117 tests passed**

2. `npm run typecheck`
   - **Passed**

3. `git diff --check`
   - **Passed**

4. Narrow ESLint command:
   - **0 errors**
   - **26 existing warnings** across touched files
   - The warnings include existing unused imports/variables and existing explicit `any` usages; no new lint error was introduced.

No full Jest suite was run.

## 6. Issues deliberately left unchanged

- Did not rewrite Academy content or affect independent Academy access.
- Did not change clinical field meanings, PEP/follow-up logic, role permissions or database behavior.
- Did not alter the entrance/welcome screen.
- Did not replace React Native or UI Kitten/Eva components.
- Did not claim or add a responsive framework.
- Did not force 48dp width for every calendar weekday in a 320dp viewport; keeping the calendar usable and scroll-safe was prioritized while navigation/day controls retain existing target behavior.
- Did not perform a broad list or dashboard redesign.

## 7. Manual device-level acceptance still required

The following remain unverified:

- TalkBack traversal and announcements.
- VoiceOver traversal and announcements.
- Actual Android font scaling and 200% text scaling.
- Physical small-screen touch-target usability and adjacent-control spacing.
- Real RTL rendering and mixed-direction text in headers and cards.
- Real Android keyboard obstruction and final-action reachability.
- Confirmation dialog and date-picker behavior on an actual short/small device.
- Reduced-motion behavior on a physical device.

These require manual device testing and are not claimed by this report.

## 8. Exact files changed

- `src/features/aes-guardian/components/AesButton.tsx`
- `src/features/aes-guardian/components/AesScreenHeader.tsx`
- `src/components/saved/AesConfirmDialog.tsx`
- `src/components/saved/AesDatePicker.tsx`
- `src/components/saved/AesCalendar.tsx`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx`
- `src/features/aes-guardian/screens/NotificationCentreScreen.tsx`
- `src/features/aes-guardian/screens/OhCoordinationDetailScreen.tsx`
- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
- `src/features/aes-guardian/__tests__/theme-aware-components.test.tsx`
- `src/components/__tests__/aes-confirm-dialog.test.tsx`
- `src/components/__tests__/aes-date-picker.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `docs/SANAD_UX_REFINEMENT_BATCH_05_ACCESSIBILITY_AND_SMALL_SCREEN_RESILIENCE.md`

## 9. Preservation confirmation

All pre-existing dirty worktree content was preserved. No staged changes were created, and no source cleanup or unrelated historical work was performed. No APK, Android build, emulator install or device acceptance claim was made.
