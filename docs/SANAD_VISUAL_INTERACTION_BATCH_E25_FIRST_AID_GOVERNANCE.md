# SANAD — UX & Interaction Quality — Batch E25
## Immediate First-Aid Experience and Clinical Content Governance

**Outcome:** the home entry now states that first-aid content is pending
medical approval. The destination no longer renders wash/rinse, antiseptic,
or a five-minute timer while source approval is pending. Existing navigation
and incident-capture handoff remain available.

## Preservation

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Batch date: 2026-12-03
- Welcome and Access screens were not changed.
- Home-card layout and visual identity were preserved.
- SANAD green identity and existing design system were preserved.
- No cloud service, external API, institutional authentication or new clinical
  engine was introduced.
- No SQLite schema, migration, fixture, incident or draft was changed.
- No build, commit, push, fetch, reset, clean, stash or branch switch was
  performed.
- Existing worktree changes and generated Android/Gradle files were preserved.

## 1. Home-card-to-destination navigation trace

### Entry points

The nurse home card is in `NurseHomeScreen`:

- test ID: `nurse-home-urgent-cta`
- title: `nurse.home.urgentTitle`
- supporting text: `nurse.home.urgentDescription`
- press: `rootNavigation.navigate('urgentFirstAid')`

The nurse Report screen has the same entry:

- test ID: `nurse-report-urgent-entry`
- title: `nurse.home.urgentTitle`
- supporting text: `nurse.home.urgentDescription`
- press: `rootNavigation.navigate('urgentFirstAid')`

### Destination

`AppNavigator` registers `urgentFirstAid` with `UrgentFirstAidScreen`.
The route is nurse-mode guarded by the existing role guard and guest navigation
boundaries. It is available offline because the screen and its strings are
bundled in the application.

The destination uses:

- `SafeAreaView`
- a vertical `ScrollView`
- a pending-approval warning
- the existing incident-capture button
- the existing Personal Care button
- no external link or network request

Back behavior is provided by the existing native stack header when available.
The destination also provides explicit “Enregistrer l’incident” and
“Ma prise en charge” actions.

## 2. Complete current destination audit

### Before this batch

The destination rendered:

- “Premiers gestes immédiats”
- “Attention : ne pas faire saigner la plaie.”
- “Laver soigneusement à l’eau et au savon.”
- “Rincer soigneusement.”
- an antiseptic string
- a five-minute timer
- start, pause and reset controls
- a contact-to-medical-referent message
- incident-capture and Personal Care actions

The source configuration explicitly labeled antiseptic, timer and follow-up
content as `pending_physician_approval`.

This meant actionable instructions and a duration were visible before
physician/institutional approval.

### After this batch

The destination now renders only a neutral pending-state experience while
`validationStatus` is pending:

- screen title: “Premiers gestes immédiats”
- “Contenu en attente de validation médicale”
- “SANAD ne fournit pas de protocole clinique autonome.”
- contact guidance
- incident recording action
- Personal Care action

The wash/rinse/antiseptic checklist and five-minute timer are not mounted.
There are no timer intervals or controls available in the pending state.

The pending gate allows future content when source
`validationStatus` becomes `approved` or `published`. It does not create or
approve content itself.

## 3. Clinical content inventory

| Exact wording | Location | Type | State | Evidence | Clinical approval | Disposition |
|---|---|---|---|---|---|---|
| “Attention : ne pas faire saigner la plaie.” | `NurseJourneyScreens.tsx`, `nurse.urgent.doNotSqueeze` | Warning / instruction | Hidden in pending state | `CLINICAL_PROTOCOL_CONFIG.validationStatus=pending_physician_approval` | Yes | HIDE UNTIL APPROVED |
| “Laver soigneusement à l’eau et au savon.” | `NurseJourneyScreens.tsx`, `nurse.urgent.wash` | Instruction | Hidden in pending state | Localized source only | Yes | HIDE UNTIL APPROVED |
| “Rincer soigneusement.” | `NurseJourneyScreens.tsx`, `nurse.urgent.rinse` | Instruction | Hidden in pending state | Localized source only | Yes | HIDE UNTIL APPROVED |
| “Antiseptique approuvé par un médecin — durée à confirmer selon le protocole institutionnel.” | `nurse.urgent.antiseptic` | Instruction/duration | Hidden in pending state | Config antiseptic label pending institutional validation | Yes | HIDE UNTIL APPROVED |
| “Minuteur indicatif de 5 minutes” | `nurse.urgent.timerTitle` | Duration/timer | Hidden in pending state | `timer.durationSeconds=300`, pending physician approval | Yes | HIDE UNTIL APPROVED |
| “Le lien entre le minuteur et les étapes de soins reste à valider par le médecin référent.” | `nurse.urgent.timerDisclaimer` | Warning | Hidden with timer | Config attribution pending institutional validation | Yes | HIDE UNTIL APPROVED |
| “Contenu en attente de validation médicale” | Urgent first-aid screen | Publication-state label | Pending | Localization and config | Yes for source content, but label is governance UI | KEEP |
| “SANAD ne fournit pas de protocole clinique autonome.” | Urgent first-aid screen | Informational boundary | Unapproved-content-safe status | Localization only | No | KEEP |
| “Pour toute exposition réelle, contactez rapidement un médecin du travail…” | Urgent first-aid screen | Orientation/warning | Existing local guidance | Localization only | Yes for clinical meaning | REWRITE AFTER APPROVAL if institution requires |
| “Enregistrer l’incident” | Destination action | Navigation | Existing workflow | Routes to `incidentCapture` | No | KEEP |
| “Ma prise en charge” | Destination action | Navigation | Existing workflow | Routes to `personalCare` | No | KEEP |
| “Exposition au sang ? Informations d’urgence” | Nurse home and Report entries | Navigation label | Updated pending-aware | Existing localization | No | KEEP |
| “Contenu en attente de validation médicale…” | Nurse home and Report entries | Availability/pending label | Updated pending-aware | Existing localization | No | KEEP |

## 4. Timer and duration inventory

The source defines:

- `CLINICAL_PROTOCOL_CONFIG.timer.durationSeconds = 300`
- displayed title: “Minuteur indicatif de 5 minutes”
- timer attribution: pending institutional protocol validation
- timer validation: `pending_physician_approval`

No timer starts or leaves an interval in the pending state because the timer
controls and CircleProgress are not mounted.

No timer duration or clinical relationship was changed.

## 5. Approval/publication-state audit

`clinicalProtocolConfig.ts` represents:

- top-level validation: `pending_physician_approval`
- antiseptic instruction: `physician_approved_antiseptic`
- antiseptic duration: pending institutional protocol validation
- timer: five minutes, pending physician approval
- follow-up: pending physician approval
- validation references: `PV-5 / Audit Section 12`,
  `PV-7 / Audit Sections 8-9`

There is no verified clinical publication record or approved protocol source
represented in the application. Internal PV/audit labels are not evidence of
clinical approval.

The new UI gate recognizes future `approved` or `published` source states;
current pending state remains hidden.

## 6. Governance risks addressed

The audit found that the destination previously displayed actionable
wash/rinse/antiseptic content and an optional five-minute timer while source
configuration said physician approval was pending.

This could imply a ready-to-use protocol despite unavailable approval.

The correction is limited to publication gating and neutral home wording. It
does not rewrite or publish the hidden clinical instructions.

No PEP, hepatitis B, ocular/oral/cutaneous branch, PEP decision or exposure-
specific protocol was found in this first-aid screen. The nurse incident form
separately captures exposure categories but was not changed.

## 7. Offline and navigation findings

- All pending-state text and screen components are bundled locally.
- No network, API or CMS request occurs on entry or destination render.
- The destination can work offline.
- Native Back returns using existing stack behavior.
- “Enregistrer l’incident” navigates to capture with an empty first-aid steps
  array while content is pending.
- “Ma prise en charge” navigates to Personal Care.
- No external or empty clinical destination was found.

Android runtime evidence was not available.

## 8. Home-card promise recommendation

**MODIFY — implemented narrowly.**

The home and Report entry wording now says the content is pending medical
approval. It no longer promises immediate approved medical guidance.

The layout, card color, icon and navigation destination are unchanged.

## 9. Minimal architecture recommendation

Use the existing local config as a source-level publication gate:

```text
draft
  -> pending_clinical_review
  -> approved
  -> published
```

Recommended UI behavior:

- `draft` / `pending` / unknown: show pending-state boundary and no clinical
  instructions.
- `approved` / `published`: mount already-approved, bundled localized content.
- localized approval metadata stays with the content package.
- no content is rendered solely because source code exists.
- no remote CMS or clinical engine is required.
- retain the existing incident-capture and Personal Care return actions.

No database migration or schema change is required.

## 10. Tests

### Commands

```powershell
npm run typecheck
npm test -- --runInBand src/features/aes-guardian/__tests__/nurse-phase2.test.tsx src/features/aes-guardian/__tests__/workspace-screen.test.tsx src/navigation/__tests__/origin-preserving-capture-navigation.test.tsx
git diff --check
```

### Results

- TypeScript: **PASS**
- Targeted suites: **3 suites, 35 tests passed**
- `git diff --check`: **PASS**
- Existing React Reanimated `act(...)` console warnings remain in test output
  but do not fail tests.

The tests verify:

- pending title/disclaimer is visible,
- wash/rinse/timer/checklist nodes are absent,
- the timer controls are absent,
- record navigation passes an empty first-aid steps array,
- origin-preserving capture navigation remains intact,
- home/Report entry remains navigable.

## 11. Android runtime evidence

**NOT TESTABLE**

No emulator or physical Android device was connected, so no genuine screenshot
or on-device offline test is claimed. Unit tests establish component behavior
only.

## 12. Modified files

- `src/features/aes-guardian/config/clinicalProtocolConfig.ts`
  - widened the source validation state to support an explicit approval gate.
- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
  - hides unapproved checklist/timer content,
  - renders only pending-state guidance,
  - passes no first-aid steps when the content is pending.
- `src/localization/index.ts`
  - changes nurse and Report entry wording to state pending medical approval.
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
  - updates pending-content, timer, localization and theme assertions.

No database, migration, fixture, Welcome, Access or unrelated layout file was
changed.

## 13. Decisions required

### Product owner

- Confirm that neutral pending-state wording is acceptable.
- Decide whether the incident-capture action should remain visible while
  clinical content is unpublished.
- Confirm whether the 5-minute timer should remain hidden until approval.

### Clinical supervisor

- Approve or reject the washing/rinse/antiseptic instructions.
- Approve or reject the 5-minute timer relationship and duration.
- Approve the “do not squeeze” warning if it is to be restored.
- Define approved exposure-specific guidance and publication records.
- Approve PEP, hepatitis B, ocular, oral or cutaneous branches before display.
- Confirm whether contact/referral wording requires institutional revision.

## Exit status

E25 reproduces a governance risk in the current first-aid destination and
implements only a narrowly justified pending-content gate plus neutral
home-entry wording. Unapproved clinical instructions and timers are not
rendered. No clinical protocol was approved or published.
