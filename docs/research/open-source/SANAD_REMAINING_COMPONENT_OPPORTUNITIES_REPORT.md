# SANAD — Remaining Component Opportunities Report

## Decision

No remaining inventory candidate currently has enough evidence to justify another integration. No application source, tests, configuration, or dependencies were changed. The safest next step is to obtain a domain-approved department/unit catalogue and its persistence/compatibility rules before considering the inventory's `combobox` or `autocomplete` candidates.

The assessment used the established 125-folder master inventory, its reconciliation and roadmap, prior integration reports, the corrected component-library source, and current SANAD form, notification, and workflow code. Previously accepted integrations, rejected items, and prior deferrals were not reopened without new evidence.

## Ranked remaining opportunities

| Rank | Candidate and source | Plausible use and current evidence | Disposition |
|---|---|---|---|
| 1 | `combobox` — `C:\Users\User\Desktop\sure\sanad-components-library\combobox\sanad-adapted\index.tsx` (`AesCombobox`) | Could assist with declaration `department_code` entry. `DeclarationFormScreen` currently treats this field as optional free text, persists it as entered, and existing tests cover varied codes. The inventory and roadmap establish that no authoritative catalogue or controlled vocabulary exists. The adapted component also permits custom values, but populating suggestions now would still invent a list and risk presenting examples as valid departments. | Strongest conditional candidate; do not integrate before a real catalogue is approved. |
| 2 | `autocomplete` — `C:\Users\User\Desktop\sure\sanad-components-library\autocomplete\aniui\autocomplete.tsx` (`AutoComplete`) | The library README suggests local glossary suggestions, but `HelpGlossaryScreen` already has a localized local search over glossary entries. The source itself uses NativeWind, CVA, Lucide, and English-only empty/clear/loading labels. | No distinct need; would duplicate glossary search and require a substantial accessibility/localization/theme adaptation. |
| 3 | `swipeable-list-item` — `C:\Users\User\Desktop\sure\sanad-components-library\swipeable-list-item\sanad-adapted\index.tsx` (`AesSwipeableRow`) | Could reveal a “mark read” action on notification rows. The current row is an accessible button that uses the authorized notification resolver and marks a notification read only after successful navigation. No demonstrated friction requires a second, gesture-triggered state change. | Keep deferred. Swipe gestures would need a fully equivalent visible action, careful RTL behavior, and preservation of resolver/read ordering. |
| 4 | `back-to-bottom-button` — `C:\Users\User\Desktop\sure\sanad-components-library\back-to-bottom-button\sanad-adapted\index.tsx` (`AesScrollJumpButton`) | Could assist navigation in long notifications or other feeds. Notifications are loaded newest-first and recipient-scoped, but no measured long-list navigation problem or representative volume requirement was found. Existing React Native scrolling works. | Keep deferred until user evidence or a measured list-size threshold exists. |
| 5 | `select` — `C:\Users\User\Desktop\sure\sanad-components-library\select\sanad-adapted\index.tsx` (`AesSelect`) | Could replace the four OH coordination reason cards in `CreateCoordinationScreen`. Those reasons are already a small, authoritative set presented as visible `AesOptionCard` radio choices. A sheet would hide choices and add interaction without solving a demonstrated problem. | Do not replace current controls. |
| 6 | `banner` — `C:\Users\User\Desktop\sure\sanad-components-library\banner\sanad-adapted\index.tsx` (`AesBanner`) | A persistent notice could represent prototype/read-only information. The coordination screen already renders its prototype disclaimer, and existing SANAD alert semantics are available; no additional banner behavior is required. | Keep deferred as duplicate presentation. |

Other relevant inventory items remain covered by established decisions: `data-table`, chart/stat-card families, and skeletons remain deferred because no new aggregate/reporting or measured loading gap is established; chips, segmented controls, accordions, and expandable views overlap working filters and help content; `stepper` overlaps the accepted declaration progress model; `textarea`, `form-control`, and choice controls overlap existing `AppTextInput`, accepted `AesFormControl`, and domain controls. Rejected clinical scoring, voice/AI, image, barcode, and gesture-only confirmation candidates remain excluded.

## Candidate implementation and impact assessment

### Conditional combobox candidate

The exact supplied SANAD-adapted source is `combobox/sanad-adapted/index.tsx`. It composes a bottom sheet, search bar, list options, and an optional custom-value action. Its API expects the caller to supply options; it does not provide an authoritative data source. It imports SANAD-local `AesBottomSheet`, `AesSearchBar`, `AppIcon`, `AppText`, `AesButton`, theme, and layout helpers rather than requiring another UI framework. The folder source indicates no new package is needed if those existing local primitives are used.

The closest target, `DeclarationFormScreen`'s optional `department_code`, must remain free-text until domain owners approve allowed values, localization/display rules, and how historical or user-entered values behave. The field is persisted in the existing declaration record; adding a hard-coded list could mislead declarants, constrain legitimate departments, or imply a validation rule that does not exist. Current behavior is already offline and covered by tests using multiple distinct codes. A future implementation must preserve arbitrary-value entry if that remains the approved contract.

The source is theme- and RTL-aware but its visible placeholder/action copy is supplied by the caller and would need localized labels and accessible selection semantics. Reuse should not add dependencies, network access, role access, or persistence. No source from this candidate is copied in this task, so no dependency or license surface changes; verify the exact upstream license before any future code reuse.

### Other shortlisted sources

- The AniUI autocomplete source is a local suggestion-list pattern, but assumes NativeWind/CVA/Lucide and uses hard-coded English. Adapting it would be more work than a targeted SANAD implementation, and the proposed glossary task overlaps the existing local search.
- The SANAD swipeable-row source uses React Native Gesture Handler and Reanimated, already present in the project, and contains RTL/reduced-motion handling. It would still introduce gesture-state and notification workflow regression risk without an evidenced need. Do not make a swipe the only way to perform a state-changing action.
- The SANAD scroll-jump source uses existing Reanimated, `AppIcon`, theme, and reduced-motion behavior. There is no dependency blocker, but there is also no measured long-list usability problem.
- The SANAD select source uses the existing bottom sheet, icons, text, and layout helpers. The four coordination-reason choices are already visible, localized radio cards with no catalogue problem.
- The SANAD banner source could be adapted without a new framework, but duplicates an existing disclaimer card and alert presentation.

No upstream code was copied, no new packages were installed, and no library license was relied on for a new code distribution. Any future reuse must follow the selected variant's license and attribution terms; the current evidence does not justify adding that maintenance surface.

## SANAD architecture and safety review

No runtime behavior changed. Existing role gates, data queries/projections, navigation, SQLite/offline behavior, and declaration/OH/CAPA state machines are unchanged. No personal data, clinical decision support, diagnosis, PEP recommendation, scoring, cloud behavior, or fabricated metrics were introduced.

The assessed interactions are already local. Current notification loading scopes records to the requesting user and excludes `tech_admin`; tapping a notification resolves its destination against the current identity and marks it read only after successful navigation. `CreateCoordinationScreen` remains restricted by `canCoordinate`, and declaration entry remains restricted by `canDeclare`. There is no role or data-boundary change proposed.

## Files and validation

No application files, tests, manifests, or lockfiles were modified. Exactly one task file was created:

- `docs/research/open-source/SANAD_REMAINING_COMPONENT_OPPORTUNITIES_REPORT.md`

Jest, typecheck, and ESLint were not run because no application or test code changed. No Android build, device, visual, or TalkBack validation was performed. The final `git diff --check` result is recorded in the preservation section.

## Repository preservation

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `31b5582f113f86b4e609eb292d80d038b2bc5d9a`
- Pre-edit full porcelain-v2 status: 690 entries, captured before this report was created.
- Final full porcelain-v2 status: 691 entries. The sole new path is this untracked report.
- Every pre-edit status entry is unchanged in the final path/status comparison; no baseline paths were removed or had their staged/unstaged status changed. The existing dirty work, including generated Android artifacts, remains untouched.
- No staging, commits, pushes, fetches, pulls, branch changes, resets, cleans, stashes, Git-ref changes, dependency installs, or Android builds were performed.
- `git diff --check` was run after creating the report and passed. Git emitted line-ending notices for pre-existing tracked Android build artifacts.

## Recommended next step

Ask the relevant domain owners to define whether `department_code` is intentionally free-form or backed by an authoritative catalogue, including valid values, aliases/localized labels, historical-value handling, and offline update ownership. If an authoritative local list is approved, reassess `AesCombobox` for that specific field with custom-value behavior governed by the approved contract. Until then, retain the current free-text field and stop component integrations rather than manufacture option data.
