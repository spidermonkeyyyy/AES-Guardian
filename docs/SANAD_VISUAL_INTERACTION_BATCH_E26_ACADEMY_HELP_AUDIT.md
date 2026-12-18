# SANAD — UX & Interaction Quality — Batch E26
## Academy, Help and Independent Educational Access Audit

**Outcome:** Academy remains independent and public, the bundled Academy pack
is draft-only, and the loader/screens expose published content only. No source
correction was reproduced as necessary. Unit and static evidence pass; Android
runtime acceptance remains untested.

## 1. Repository preservation

### Baseline and final

- Repository:
  `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Repository: `spidermonkeyyyy/AES-Guardian`
- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Initial and final branch/HEAD matched.
- Pre-existing modifications and untracked files were preserved.
- No stage, commit, push, fetch, reset, clean, stash or branch switch occurred.
- No build, install or Android runtime launch was performed.
- No database or app-data operation occurred.
- No Welcome, Access, clinical protocol, SQLite, migration or record file was
  changed in E26.

The worktree remained with the pre-existing modified/untracked entries
recorded at the start of the batch. E26 added this report only.

## 2. Independent Academy access

### Welcome/Access entry

`AccessScreen.handleAcademy()`:

1. calls `enterGuest()`,
2. clears demo-role selection,
3. navigates to `academy`.

This does not create an AES incident, open Personal Care, select a clinical
role or create a research code.

The sign-in institution-action remains a notice only; it is not required for
Academy.

### Nurse navigation

- The bottom-tab Education destination maps to the nurse education home.
- The nurse education home provides Academy/education navigation through the
  existing workspace.
- The root `academy` route is public and not gated by
  `canAccessNurseWorkspace` or clinician authorization.

### Profile and Help

- Academy is not a profile-only feature.
- Help is public through `helpGlossary`.
- The Help screen remains independently available and nurse-mode filtering
  limits its glossary to exposure terms when a nurse context is active.

### Direct routes

The route inventory classifies these routes as `PUBLIC_ACADEMY`:

- `academy`
- `academyModule`
- `academyLesson`
- `academyGlossary`
- `academyProgress`
- `academyMissions`
- `academySearch`

Guest navigation is restricted to public Academy/public Access routes.
Entering guest mode resets/maintains the clinical back stack at `academy`.

Direct Academy and Academy-child routes do not require:

- AES incident creation,
- Personal Care,
- research code,
- clinical role selection,
- clinician authorization,
- a database record.

**Classification: REPRODUCED**

### Offline access

The Academy pack is a bundled TypeScript object loaded locally. The loader,
search, glossary and progress screens do not require a network request.

## 3. Actual Academy pack inventory

`BUNDLED_ACADEMY_CONTENT`:

- ID: `sanad-academy`
- version: `0.1.0-draft`
- supported locales: FR, EN, AR
- pack status: `draft`

Actual bundled counts:

| Resource | Count |
|---|---:|
| Modules | 5 draft modules |
| Lessons | 0 |
| Activities | 0 |
| Objectives | 0 |
| Glossary terms | 0 |
| Source references | 0 |

The modules are metadata only:

1. Comprendre les AES / Understanding blood exposure incidents
2. Réagir immédiatement / Respond immediately
3. Consulter sans délai / Seek medical consultation promptly
4. Comprendre le suivi / Understand follow-up
5. Prévenir les AES / Prevent blood exposure incidents

Each module's description is explicitly “Educational structure under
preparation” and every module status is `draft`.

No published lesson, activity, glossary term or source reference exists in the
bundled pack.

### Publication filtering

`loadPublishedAcademyContent()` calls
`filterActiveAcademyContent()` before producing public pack objects.

The active filter keeps only:

- published modules,
- published lessons,
- published activities,
- published objectives,
- published glossary terms.

Published content is additionally validated against:

- pack lifecycle,
- parent/child lifecycle consistency,
- required localized fields,
- publication evidence,
- clinical source references where required,
- stable references and section/activity relationships.

Draft or withdrawn items are removed rather than exposed.

**Classification: REPRODUCED**

### Empty Academy state

The Academy landing screen shows:

- title: “Les contenus de l’Académie sont en préparation”
- body: “Les modules d’apprentissage publiés apparaîtront ici lorsqu’ils seront
  prêts.”

The equivalent strings exist in English and Arabic.

The state is honest: it says preparation is in progress and that only published
learning modules will appear later.

The landing still exposes local Search, Glossary, Progress and Missions controls.
Each of those has an honest empty/no-published state:

- search: “No educational content is published in this language yet.”
- glossary: no published terms
- progress: no published modules
- missions: no published missions.

No empty card behaves like a published lesson or actionable clinical guidance.

**Classification: REPRODUCED**

## 4. Clinical-content governance inventory

### Academy bundle

The actual Academy bundle contains no visible clinical lesson or glossary
content. It contains only draft module metadata.

The module titles refer to educational areas, but the module descriptions
explicitly say preparation is in progress. They are not actionable instruction.

Because all modules are draft and all lessons/content arrays are empty, no PEP,
hepatitis B, ocular/oral/cutaneous branch, antiseptic, washing, serology or
follow-up schedule is visible from the bundled pack.

### Academy architecture

The governance types support:

- `draft`
- `under_clinical_review`
- `approved`
- `published`
- `withdrawn`

Only `approved`/`published` content requires publication evidence in validation.
Clinical content requires clinical publication evidence and source references.

The actual draft pack does not claim these states.

### Help/Glossary

The separate legacy Help/glossary is local and independently accessible.
For nurses, only exposure glossary items are shown.

Relevant visible exposure terms:

| Wording | Type | Source/reference | State | Disposition |
|---|---|---|---|---|
| AES: accidental contact with blood/biological fluid through needlestick, cut or splash | Educational definition | No source reference in Help | Not represented as Academy review/published metadata | REWRITE AFTER APPROVAL if clinical wording is published |
| Percutaneous exposure: penetrating injury by hollow needle, blade or sharp instrument | Educational definition | No source reference in Help | Not represented as Academy review/published metadata | REWRITE AFTER APPROVAL if clinical wording is published |
| Mucous-membrane exposure: ocular or oral splash | Educational definition | No source reference in Help | Not represented as Academy review/published metadata | REWRITE AFTER APPROVAL if clinical wording is published |
| Broken skin exposure: pre-existing wound, dermatitis or abrasion | Educational definition | No source reference in Help | Not represented as Academy review/published metadata | REWRITE AFTER APPROVAL if clinical wording is published |

The exact definitions are descriptive in the Help screen, not marked with an
Academy publication badge or clinical approval record.

Other Help sections include administrative workflow descriptions such as
declaration, administrative review, Occupational Health coordination,
surveillance, CAPA and role boundaries. These are navigation/workflow
descriptions and can be KEPT as application documentation, but the Help copy
contains claims that may require institutional synchronization:

- strict access compartments,
- formal role workflows,
- declaration non-editability,
- transmission and review outcomes.

The screen clearly includes a prototype disclaimer and does not present itself
as a medical device.

**Dispositions:**

- Navigation/workflow copy: KEEP where it describes the synthetic app.
- Exposure glossary definitions: REWRITE AFTER APPROVAL if they are intended as
  published clinical education.
- PEP, hepatitis B, follow-up, serology and timer content: HIDE UNTIL APPROVED;
  none is present in the actual bundled Academy pack.
- Published Academy clinical content: HIDE until content lifecycle and evidence
  validation are satisfied.

## 5. Help/glossary/search/reference audit

### Entry points

Help is available independently through:

- root `helpGlossary`,
- `helpGlossary` with `initialSection: 'glossary'`,
- nurse education/Help navigation,
- nurse Report/education paths.

`helpGlossary` is public in the route inventory.

### Search

Nurse mode filters the static glossary to the exposure category and supports:

- localized term search,
- accent-insensitive search,
- clear search,
- expandable cards,
- FR/EN/AR text.

No Academy draft or under-review content participates in this Help search.
The static Help glossary and Academy pack are separate datasets.

### References

No source/reference records exist in the bundled Academy pack.

The Academy lesson reader is capable of showing:

- approved source cards,
- authority and publication metadata,
- local artifacts,
- valid HTTPS URLs,
- external-open failure feedback.

Those capabilities are inactive for the actual pack because it has no lessons,
source references or published content.

### Back behavior

All Academy child screens implement:

- `navigation.goBack()` if back is available,
- `navigation.navigate('academy')` as fallback.

Help uses `navigation.goBack()` directly and does not implement the same
fallback. On a route entered with an originating stack screen, Back is coherent.
For a direct/deep entry with no prior route, no runtime evidence was produced
to prove that Back has a usable fallback.

This is a static **NOT TESTABLE** risk pending Android or navigation-container
reproduction. No untested claim of a dead button is made.

### Empty/inaccessible destinations

No empty Academy module is rendered as a usable lesson because draft modules
are filtered. Search and missions contain no-published states. Progress and
glossary contain no-published states. Direct unpublished module/lesson IDs lead
to explicit unavailable/not-found states.

## 6. Offline architecture

Static evidence:

- Academy loader imports the bundled `modules.ts` pack.
- No `fetch`, Axios, Supabase or HTTP request was found in the Academy feature.
- Local search iterates the published pack.
- Local glossary/search/reference fields are in memory.
- Progress is a session-only Zustand store.
- `clearSession()` resets progress.
- Academy source URLs are only optional in future published content and would
  require external browser access; they are not used by the current draft pack.

No Android device was available, so offline operation is not runtime-verified.

## 7. FR/EN/AR and RTL findings

### Localization

The draft modules contain FR, EN and AR titles/descriptions.
Academy and Help loading states use localized strings.

Empty Academy content states exist in FR, EN and AR.

### RTL

Academy screens use `writingDirection` and layout-direction helpers.
Tests verify Arabic glossary/empty behavior and RTL alignment for synthetic
published fixtures.

No bundled draft module is rendered, so current RTL observation of the actual
pack is limited to the landing and empty states.

**Classification: NOT TESTABLE for Android actual display**

## 8. Interaction and visual quality

Findings:

- No duplicate headings were found in the actual empty Academy landing.
- No published-progress module or result is shown in the draft-only bundle.
- Empty cards explain that content is not yet published.
- Search and mission screens distinguish no-published-content from no-search-
  matches.
- Module and lesson direct IDs use unavailable/not-found states.
- Academy child Back behavior is consistent and has catalogue fallback.
- Help can be independently opened from public routes.
- No published sample/placeholder clinical lesson is present.
- The Help help-tab can still show application workflow copy, while nurse-mode
  glossary filtering hides non-exposure Help categories.

No reproducible source defect justified a correction in this batch.

## 9. Tests and evidence

### Commands

```powershell
npm test -- --runInBand src/features/academy/screens/__tests__/academy-screens.test.tsx src/features/academy/__tests__/academy-content.test.ts src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/navigation/__tests__/AppNavigator.academy-security.test.tsx
npm run typecheck
git diff --check
git --no-pager status --short
git --no-pager branch --show-current
git --no-pager rev-parse HEAD
```

### Results

- Academy screen tests: passed as part of 4 suites
- Academy content validation tests: passed
- Help/glossary/profile tests: passed
- Navigation Academy-security tests: passed
- 4 suites passed
- 96 tests passed
- 0 snapshots failed
- TypeScript: PASS
- `git diff --check`: PASS

Existing React/React-Navigation/Reanimated test console warnings remain but do
not fail the suites.

## 10. Android acceptance

**NOT TESTABLE**

No emulator or physical Android device was connected. No screenshots or
on-device navigation, Help, RTL or offline acceptance claims are made.

## 11. Clinical approvals required

No clinical content should be marked published or approved until a clinical
supervisor approves:

- exact exposure glossary definitions,
- PEP references,
- hepatitis B references,
- first-aid washing/rinsing instructions,
- antiseptic wording and duration,
- follow-up schedules and serology,
- ocular, oral and cutaneous exposure guidance,
- clinical scenarios and answer explanations,
- any first-aid timer or prescribed duration.

## 12. Product decisions required

- Confirm whether public Help should remain available to guest users with
  administrative and role descriptions.
- Confirm whether a direct Academy route should have an explicit return target
  rather than native Back only.
- Confirm whether the nurse education tab should link explicitly to Academy,
  since the existing education/Help and public Academy routes are separate.
- Confirm whether empty Academy search/Help controls should remain accessible
  before published content exists.
- Decide whether any external source link in published Academy content can
  open from the app, given offline-first behavior.

## 13. Remaining risks and E27 recommendation

### Remaining risks

- No Android runtime acceptance.
- Direct Help Back fallback is less explicit than Academy child-screen fallback.
- Static Help glossary definitions have no Academy publication metadata or
  source evidence.
- No actual clinical pack exists to validate end-to-end approval publication.
- Progress is session-only in the current implementation.

### Recommended Batch E27

Do not populate Academy. E27 should first authorize and add one clinically
approved, synthetic educational fixture only if:

1. a clinical supervisor identifies an approved source,
2. publication evidence fields are prepared,
3. FR/EN/AR content is approved,
4. a product owner defines direct-Help/Academy return behavior.

E27 may test that one published module/lesson/glossary result across guest,
nurse, search and RTL states. It should not publish an unreviewed clinical
lesson or approve existing source material.

## Modified-file list

No source or test file was modified in E26.

Added report:

- `docs/SANAD_VISUAL_INTERACTION_BATCH_E26_ACADEMY_HELP_AUDIT.md`

No data, migration, fixture, clinical wording or navigation change was made.
