# SANAD Visual & Interaction Quality — Batch E16
## Whole-App Interaction Defect Sweep

**Disposition: PASS WITH LIMITATIONS**

The accessible French nurse workspace, capture draft, glossary, Profile, and
clinician queue/detail were exercised through visible controls. Three
reproducible UI defects were confirmed. The separate declaration wizard,
published Academy modules, dark theme, and fresh app entrance were not
available for safe runtime coverage; no exhaustive whole-app claim is made.

## Preservation, app and evidence

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch / HEAD before and after: `migration/aes-guardian` /
  `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial worktree: 19 modified tracked files, 16 untracked files,
  0 staged, 0 deleted.
- Final worktree: 19 modified tracked files, 17 untracked files,
  0 staged, 0 deleted. The only new repository file is this report.
- Emulator: `l3andalib`, serial `emulator-5554`; Android 16/API 36,
  1220×2712 at 480 dpi, gesture navigation mode 2.
- Installed package: `com.sanad`, version 0.1.0/code 1, target SDK 35.
- Existing debug APK size: 156,537,479 bytes. Installed and local APK
  SHA-256 both:
  `8A66F2929F6ED350FBA877C74CEDEE2B7FB9F237F730416136FF1C1F884D3B57`.
- E16 did not build or install an APK and did not change emulator settings.
- Screenshots, UI hierarchies, and read-only database snapshots are stored
  outside the repository in:
  `C:\Users\User\.copilot\session-state\9835575b-bb68-4e36-86bf-b18dfd396fd7\files\E16`
- E3–E15 reports were reviewed. E12/E13 keyboard and E14/E15 navigation
  acceptance were not rerun; no regression was observed incidentally.

## Workflow coverage

| Workflow | Entry path / actions exercised | Result and evidence | Limitation |
|---|---|---|---|
| App entry / nurse workspace | Existing French `NURSE-001` session; Home visible. | Home quick links and selected tab rendered; `E16-nurse-mode-restored.png`. | Welcome, Access, and demo picker not revisited; no session reset. |
| Report | Workspace Report tab; inspected both cards; Capture opened and Back returned to Report. | Labels, disclaimer, selected tab and origin visible; `E16-report.png`, `E16-report-back.png`. | First-aid action/back relied on E15 evidence; not repeated. |
| Incident capture | Report → Capture; scrolled form, inspected choice labels and actions; opened/cancelled date picker; verified draft text. | Form scroll and final actions reachable; E11/E13 markers intact; `E16-capture-top-2.png`, `E16-capture-draft-bottom.png`, `E16-capture-date-dialog.png`, `E16-capture-date-cancel.png`. | No choices changed, keyboard reopened, Save, or submit; keyboard acceptance relies on E13/E15. |
| Nurse Care | Care tab; inspected guidance, existing events and follow-up text. | Content visible; `E16-nurse-care.png`. E15 had already accepted Care CTA/back. | No plan or record actions taken. |
| Clinician care | Profile mode entry → queue → record detail → date picker cancel → Back → nurse mode. | Visible navigation/back worked; queue/details surfaced finding E16-01; screenshots below. | No care plan, clinical status, or note was created/changed. |
| Declaration workflow | Inspected available nurse workspace entry points. | No visible declaration-wizard entry in this active role/path. | Wizard not opened by internal route; valid/partial save states untested. |
| Academy / education | Education tab → glossary; expanded an entry, searched a no-match term, cleared search, switched Help/Glossary tabs, returned. | Search empty state and return control worked; `E16-education.png`, `E16-glossary-expanded.png`, `E16-glossary-noresults.png`, `E16-help-tab.png`. | Training modules explicitly remain under medical validation; this is content state, not a defect. |
| Profile / preferences | Changed FR→EN→AR→FR; opened professional mode and returned to nurse mode. | Locale controls and observed RTL Profile layout worked; `E16-profile-en.png`, `E16-profile-ar.png`, `E16-profile-fr-restored.png`. | Dark theme and other device font/accessibility settings not tested. |
| Shared dialogs / system bars | Opened/cancelled capture and care-plan date pickers; observed Back; inspected light-screen status icons. | Cancel left date unchanged; Back restored prior screen. Icons appeared dark on light surfaces. | No save/error toast or network failure state safely induced; Access and dark-theme bars not revisited. |

## Confirmed defects (ranked)

### E16-01 — P1: Clinician cannot distinguish same-date incidents before plan assignment

- **Screen / path:** Profile → “Mode professionnel de santé au travail” →
  “Ouvrir la file de prise en charge” → select an unassigned event.
- **Reproduction:** The queue displayed two separate events with identical
  “Événement personnel” labels, date `2026-12-02`, and “Créer un plan de
  suivi” action. Opening one showed the same generic label/date and no
  distinguishing incident details. Return to the queue and the other item
  is visually indistinguishable.
- **Expected:** Provide enough approved, non-identifying event metadata or a
  stable reference to let an authorized user verify the intended record
  before creating a follow-up plan.
- **Actual / impact:** In the current two-record state, the target cannot be
  identified from either the queue or detail view. This blocks reliable
  selection in a core clinician workflow and risks attaching a plan to the
  wrong incident. No plan action was pressed.
- **Reproducibility / confidence:** Confirmed in both visible cards and their
  detail screen in this emulator dataset; high confidence in ambiguity,
  while downstream clinical consequence was not tested.
- **Evidence:** `E16-clinician-queue.png`,
  `E16-clinician-detail.png`, `E16-clinician-queue-back.png`;
  matching UI hierarchies are adjacent `.xml` files.
- **Root-cause area:** `src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx:132-146, 312-325`
  renders only the generic recorded label and date in both queue and
  unassigned detail. Source binds the eventual action to `unassigned.id`,
  but does not visibly identify that ID/incident to the user.
- **Minimal correction direction:** Define an approved, non-sensitive
  differentiator (for example a stable short reference plus permitted
  incident summary); show it consistently in queue and detail and verify
  the selected ID before plan creation. Do not expose personal identifiers.

### E16-02 — P3: Internal route name shown in clinician detail header

- **Screen / path:** Same clinician queue → unassigned event detail.
- **Reproduction:** Open any listed unassigned event.
- **Expected:** A localized, user-facing title consistent with the body
  heading “Plan de prise en charge”.
- **Actual:** Native header displays literal `clinicianCarePlanDetail`
  above the localized body title.
- **Reproducibility / confidence:** Confirmed on the visible French detail
  screen; source explains the fallback.
- **Evidence:** `E16-clinician-detail.png/.xml`.
- **Root cause:** `AppNavigator.tsx:152-155` supplies the route name as the
  fallback to `getLocalizedStackTitle`; `DirectionalStackBackButton.tsx:16-39`
  has no `clinicianCarePlanDetail` title mapping, so the raw route key is
  rendered.
- **Minimal correction direction:** Map the route to the existing localized
  clinician detail-title key or provide localized screen options; test FR,
  EN, AR and Back navigation.

### E16-03 — P3: Nurse Education review notice text nearly touches its border

- **Screen / path:** Nurse workspace Education → glossary/help screen →
  “Centre d’Aide” tab.
- **Reproduction:** Switch to the Help tab.
- **Expected:** Notice text inset from its bordered callout for clear,
  consistent readability.
- **Actual:** The text is rendered almost flush with the blue callout border.
  UI bounds were `[48,858][1172,972]` for the panel and
  `[51,861][1169,969]` for text: only 3 physical pixels (1 DIP) of inset.
- **Reproducibility / confidence:** Confirmed in `E16-help-tab.png/.xml`;
  source layout matches the measurement.
- **Root cause:** `HelpGlossaryScreen.tsx:193-195` renders the notice directly
  inside `styles.card`; the card style at `:460-465` has no padding.
- **Minimal correction direction:** Add normal theme spacing to this
  informational callout or use its padded content container; retain the
  “under validation” message unchanged.

## Suspected / unverified observations

- The clinician queue repeats “Suivi clinique attribué” as both page and
  section title and showed no section-specific empty message while only
  unassigned events existed. This may be intentional hierarchy; not counted
  as a defect pending product intent.
- No other new defect was confirmed in the inspected workflows. Content
  explicitly marked as awaiting medical review was not treated as an
  interaction failure.

## Limits, safety and recommendation

- Fresh app entry and Access were not revisited because the existing nurse
  session was active and preserving app data precluded session reset.
- The separate declaration wizard was not reachable through the visible
  nurse path; no internal route was forced. Published Academy modules were
  explicitly under review; only the available glossary/help content was tested.
- No failure was injected, incident submitted, follow-up plan created,
  database reset, app data cleared, or draft edited/cleaned.
- Read-only pre/post snapshots both contained the same 3 incidents:
  IDs 1–2 recorded; ID 3 remained the E11/E13 draft with all markers.
  No additional record was created. Temporary locale changes were restored
  to French.
- No source or test files changed. No stage, commit, push, fetch, reset,
  clean, stash, branch switch, uninstall, or destructive operation occurred.
- **Recommended next batch:** E17, targeted clinician follow-up target
  disambiguation, because it blocks safe completion of the visible queue
  workflow. Agree on non-identifying metadata first, test two same-date
  records end-to-end without clinical plan writes, and include the adjacent
  localized route-title regression.
