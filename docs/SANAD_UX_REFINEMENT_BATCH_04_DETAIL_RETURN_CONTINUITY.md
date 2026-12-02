# SANAD Guided UX Refinement — Batch 4: Detail-Screen Return Continuity and Nested-Stack Recovery

## 1. Repository baseline and final state

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Initial Batch 4 porcelain status:
  - 617 repository status-line entries
  - 0 staged
  - 96 tracked unstaged
  - 521 untracked
  - 1 deleted tracked file
- The worktree was already substantially dirty. Existing source, report, Android/Gradle and untracked files were preserved.
- No branch switch, staging, commit, reset, clean, stash, fetch or push occurred.
- Final Batch 4 porcelain status after this report:
  - 618 repository status-line entries
  - 0 staged
  - 96 tracked unstaged
  - 521 untracked
  - 1 deleted tracked file

## 2. Batch 3 status discrepancy reconciliation

Batch 3 reported a final porcelain state of `617` status-line entries. The same section reported category counts that can appear to sum to `618`:

- 96 tracked unstaged
- 521 untracked
- 1 deleted tracked file

The deleted file is represented within the tracked unstaged status set, so adding it as a separate category double-counts it. The authoritative repository status-line total is `617`. The deleted count remains `1` as an additional state detail, not another disjoint status line.

Batch 3's report was corrected to state clearly that `617` is the status-line total and that the deleted count is already represented by tracked unstaged status.

## 3. Active routes and journeys inspected

Routes and journeys inspected:

- Declaration list -> declaration detail -> edit draft/correction/coordination/admin action.
- Declaration detail refresh and focus regain.
- Care-plan queue -> care-plan detail -> milestone/action/private-note update.
- Unassigned incident -> care-plan creation -> replacement care-plan detail.
- Occupational-health coordination detail -> follow-up event form -> return and refresh.
- OH coordination acknowledgment and completion actions.
- Notification centre -> notification destination -> return to notification context.
- Android custom and native back controls.

No legacy or unreachable route was exposed.

## 4. Defects identified

### Care-plan detail actions

The care-plan detail used `busy` state but did not maintain a synchronous action lock for repeated milestone/private-note actions or plan creation. React state alone could allow multiple rapid calls before the busy state rendered.

### Follow-up event interruption

The follow-up event screen allowed its header or Android hardware back to leave an unsaved form immediately. In-progress submission already used a synchronous submission guard, but unsaved input did not have an explicit interruption choice.

### Existing continuity found intact

- Declaration list and detail screens preserve and refresh their parent context.
- Declaration list search/filter state remains mounted while a detail is open.
- OH coordination detail reloads in the background when focus returns from event entry.
- Care-plan queue reloads when focus returns.
- Notification taps resolve stale/missing targets safely and do not mark unread records read on navigation failure.
- Notification navigation returns to the notification or relevant care context rather than resetting the app.

No concrete defect requiring a broad navigation reset or new route was found in these intact paths.

## 5. Changes by screen and component

### Clinician care-plan detail

- Added a synchronous `busyLockRef` for care-plan actions.
- Rapid repeated milestone, private-note or plan-create calls are ignored while an operation is active.
- Existing `busy` loading state remains the visible feedback.
- Existing `navigation.replace` on successful unassigned-plan creation remains the parent-safe route behavior, replacing the incident-detail route with the created care-plan detail.
- Existing failure behavior remains: no navigation away on failure and an inline error is shown.

### Occupational-health follow-up event form

- Added an Android hardware-back listener while the form is focused.
- While submission is in progress, hardware back is consumed rather than leaving the form.
- If the user has changed category/date/note, header or hardware back opens a localized confirmation to continue or discard unsaved changes.
- Clean back navigation remains immediate.
- Submission success continues to use `navigation.goBack()` to return to the coordination detail.
- Submission failure continues to preserve entered values and show the existing error alert.

### Localization

- Added FR/EN/AR unsaved-change titles, messages and continue/leave actions for follow-up event exit.
- No clinical or follow-up schedule text was invented or changed.

## 6. Before/after return behavior

### Declaration detail

Before and after: opening a declaration from the list and pressing back returns to the existing declaration list. Search and active filter state remain because the list screen stays mounted and focus reload does not replace component state.

Draft edit, correction response and related detail actions continue to use normal stack navigation and `goBack()`; no duplicate route or reset was added.

### Care-plan detail

Before: repeated action calls could race before React's busy state was rendered.

After: repeated calls are synchronously blocked, successful actions still refresh the loaded plan, failed actions remain on the detail and display an error.

Creating a plan from an unassigned incident still replaces that incident-detail route with the created plan-detail route, so back unwinds to the queue rather than retaining a stale assignment screen.

### Follow-up event

Before: header/back or Android hardware back could discard dirty form input without a continuation choice.

After: dirty input prompts for leave/continue; submitting input blocks hardware back; successful submission returns to the parent coordination detail and focus refreshes it.

### Notification destination

Notification taps continue to navigate only after verified target resolution. Stale, unsupported or unauthorized targets show a safe alert and do not mark the notification read. Successful navigation keeps the notification centre below the destination, and users can go back to it. Read/unread refresh remains role-scoped.

## 7. Notification destination findings

Verified notification destinations:

- `oh_coordination_created` -> clinician care detail.
- `oh_coordination_acknowledged` / `oh_coordination_completed` -> personal care.
- `oh_milestone_recorded` -> personal care.

The resolver verifies the active and persisted identity, notification ownership, event entity type and target existence before navigation. Unsupported event types and stale targets fail safely. No notification semantics or new notification types were introduced.

## 8. Android back behavior

- Declaration wizard hardware-back behavior from Batch 3 remains unchanged.
- OH follow-up event hardware back now consumes the event if submission is active and confirms dirty exit.
- Native stack detail headers continue to use `goBack()`, preserving the current parent route.
- Care-plan detail and coordination detail have no local resets and preserve the stack parent.
- Repeated hardware back does not create a second follow-up route or bypass submission guards.
- Device-level physical Android behavior was not performed.

## 9. Localization and accessibility findings

- FR/EN/AR unsaved-event copy was added through `translations` and the existing `TranslationKey` union.
- Alert and destructive/cancel choices use localized labels.
- Existing headers, `AesButton` busy states and follow-up input remain accessible.
- RTL direction and logical icon placement continue to use existing locale helpers.
- No physical TalkBack/VoiceOver, actual RTL hardware rendering or 200% text-scaling acceptance was performed.

## 10. Tests and exact results

Focused Jest suites:

- `oh-coordination-batch6-acceptance.test.tsx`
- `wave1b-workflow-continuity.test.tsx`
- `notification-centre.test.tsx`
- `notification-navigation.test.ts`

Exact result:

- **4 suites passed**
- **148 tests passed**
- `npm run typecheck`: passed
- `git diff --check`: passed
- No full Jest suite was rerun.
- No Android build, emulator, APK or physical-device test was run.

The OH follow-up suite now also verifies that dirty hardware back presents a localized leave/continue choice and that submission/error behavior remains intact.

## 11. Deferred device-level acceptance

- Physical Android hardware-back behavior for nested detail stacks.
- Modal/Alert interaction with TalkBack or VoiceOver.
- Actual RTL back placement and reading order.
- 200% system text scaling in detail headers and care/follow-up action rows.
- Touch-target and keyboard-obstruction behavior on small devices.

These remain manual acceptance items.

## 12. Files changed

- `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx`
  - Added synchronous care-plan action locking.
- `src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx`
  - Added dirty-state exit confirmation and Android hardware-back protection.
- `src/localization/index.ts`
  - Added FR/EN/AR unsaved-follow-up exit strings and translation-key entries.
- `src/features/aes-guardian/__tests__/oh-coordination-batch6-acceptance.test.tsx`
  - Added dirty follow-up back/exit regression coverage.
- `docs/SANAD_UX_REFINEMENT_BATCH_03_NAVIGATION_AND_TRANSITIONS.md`
  - Corrected the Batch 3 status-line/category reconciliation.
- `docs/SANAD_UX_REFINEMENT_BATCH_04_DETAIL_RETURN_CONTINUITY.md`
  - Added this report.

## 13. Preservation confirmation

Pre-existing dirty worktree content was preserved. No database, migration, clinical schedule, PEP logic, role permission, declaration field, authentication, Academy publication, PFE research, entrance or Android build file was changed.
