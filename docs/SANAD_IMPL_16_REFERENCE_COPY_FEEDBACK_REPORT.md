# SANAD Impl 16 — Gated Reference-Copy Feedback

## 1. Objective and scope

**Objective:** Determine whether SANAD currently has (a) a real, user-facing reference-copy action, and (b) an already-installed, approved clipboard facility. Only if both exist may this batch add accessible success/failure feedback to an existing copy action.

**Scope:** Gate audit only. If either gate fails, make no source, component, dependency, configuration, or test changes. Document the exact missing authorization or dependency and recommend deferral.

**Must not:** install a clipboard package, invent a copy feature, add native permissions, change reference content, or modify any production code.

## 2. Documentation and research consulted

- `src/features/academy/screens/AcademyReferencesScreen.tsx` — live reference screen (313 lines), inspected in full
- `src/features/academy/components/AcademySourceCard.tsx` — source card component (379 lines), inspected in full
- `src/features/academy/screens/__tests__/academy-screens.test.tsx` — existing reference screen tests
- `src/features/academy/__tests__/academy-content.test.ts` — existing Academy content tests
- `src/localization/index.ts` — reference localization keys (`academy.reference.*`, `academy.references.*`)
- `package.json` — dependency inventory (no clipboard package)
- `docs/SANAD_ACADEMY_BATCH_11_REFERENCES_REPORT.md` — references batch report (confirms references show metadata + optional HTTPS link via `Linking.openURL`, no clipboard)
- `src/components/saved/AesToast.tsx` — existing toast feedback primitive (success/info/warning/error variants)
- `src/components/SanadFeedbackIndicator.tsx` — existing feedback indicator primitive
- `docs/SANAD_IMPL_05_TOAST_ACTION_RETRY_REPORT.md` — toast action/retry report
- `docs/SANAD_IMPL_15_FAVORITE_TOGGLE_FEEDBACK_REPORT.md` — prior micro-feedback batch for comparison

No document matching `SANAD_MOTION_*` or `SANAD_ANIMATED_ICON_*` describes a reference-copy interaction.

## 3. Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b` (feat(academy): author M4-04 follow-up participation lesson (draft))
- **Worktree state:** dirty with pre-existing unrelated user modifications (~40 modified files, ~150+ untracked files including docs, Android build artifacts, research reports). All pre-existing changes preserved.
- **package.json dependencies:** React Native 0.76.9, `react-native-reanimated` 3.18.2, `@react-native-async-storage/async-storage`, Zustand, navigation, etc. **No clipboard package** (`@react-native-clipboard/clipboard`, `expo-clipboard`, or any clipboard-related dependency).
- **Clipboard API usage:** Zero occurrences of `Clipboard.setString`, `Clipboard.getString`, or `import ... Clipboard from 'react-native'` anywhere in `src/`. The only `Clipboard` matches are icon imports (`ClipboardIcon`, `ClipboardListIcon` from `@hugeicons/core-free-icons`) in `AppIcon.tsx` — these are icon components, not clipboard API.

## 4. Findings and decisions — Gate A and Gate B

### Gate A — Existing reference-copy action: FAILS

Audit of all reference/citation/bibliography surfaces in `src/`:

| Surface | File | Has copy action? | Evidence |
|---------|------|-----------------|----------|
| References screen | `AcademyReferencesScreen.tsx` | No | Renders source cards, filters, empty state, back navigation, preview banner, boundary notice. No copy handler, no Clipboard API, no copy testID. |
| Source card | `AcademySourceCard.tsx` | No | Renders source metadata (title, classification, provenance, jurisdiction, author, publisher, date, DOI, PMID, locators, limitations, related lessons, external link via `Linking.openURL`). No copy handler, no Clipboard API. |
| Lesson reader | `AcademyLessonReaderScreen.tsx` | No | No copy action found (per Batch 11 report, references show metadata + optional external link only). |
| Glossary screen | `AcademyGlossaryScreen.tsx` | No | No copy action found. |

Comprehensive grep results:
- `copyReference\|copyCitation\|copySource\|onCopy\|handleCopy\|copyText\|copyToClipboard` across all `.ts*` files: **0 matches**
- `testID.*copy\|copy.*testID\|reference.*copy\|copy.*reference` in academy `.tsx` files: **0 matches**
- `Clipboard` across all `.ts*` files: only icon imports (`ClipboardIcon`, `ClipboardListIcon`), **0 clipboard API matches**

**No qualifying reference-copy action exists.** The only interactive action on reference cards is opening an external HTTPS URL via `Linking.openURL` (with explicit user activation and offline disclosure) — this is not a copy action.

### Gate B — Existing approved clipboard facility: FAILS

- `package.json` lists **no clipboard dependency** (`@react-native-clipboard/clipboard`, `expo-clipboard`, or equivalent).
- The Clipboard API from `react-native` is **not imported or used anywhere** in `src/`.
- No native clipboard module, no clipboard permission, no clipboard configuration exists.
- No prior report or documentation approves clipboard use in SANAD.

**No approved clipboard facility exists.**

### Combined gate outcome: BOTH GATES FAIL

Since Gate A fails (no copy action) and Gate B fails (no clipboard facility), per the prompt instructions:

> "If either condition is absent, make no source, component, dependency, configuration, or test changes. Stop before behavior changes and document the exact missing authorization or dependency in the single required report."

**No source changes were made.** No implementation tests were run.

## 5. Implementation performed

**No source changes — both authorization gates failed.**

No component, test, dependency, lockfile, native configuration, or localization file was modified. No copy feature was created. No clipboard package was installed.

## 6. Files changed

| File | Change |
|------|--------|
| `docs/SANAD_IMPL_16_REFERENCE_COPY_FEEDBACK_REPORT.md` | New — this report only |

No source, test, dependency, lockfile, native configuration, or localization files were modified. Pre-existing dirty worktree preserved.

## 7. Tests and exact results

No implementation tests were run because no code changed. Gate audit was performed by static inspection:

- `AcademyReferencesScreen.tsx` — full read (313 lines): no copy action
- `AcademySourceCard.tsx` — full read (379 lines): no copy action
- Grep for copy handlers across `src/`: 0 matches
- Grep for Clipboard API across `src/`: 0 matches (only icon imports)
- `package.json` dependency check: no clipboard package

## 8. Known limitations

- Gate audit is based on static source inspection only; no runtime or device verification was performed (not authorized).
- The built-in React Native `Clipboard` module exists in React Native 0.76.9 but is **not imported, used, or approved anywhere** in the repository — its presence in the framework does not constitute an "already-installed, approved clipboard facility" under Gate B criteria.

## 9. Unresolved blockers and exact authorization request

**Two gates failed. The user must explicitly decide before any further work:**

1. **Gate A blocker:** No reference-copy interaction exists in SANAD. To proceed, the user must authorize:
   - Creation of a user-facing copy action on reference cards (copy source title, citation text, DOI/PMID, or other reference identifier to clipboard)
   - UX/product decision on what text is copied and where the copy control is placed

2. **Gate B blocker:** No clipboard package or clipboard API usage exists. To proceed, the user must authorize:
   - Installation of a clipboard dependency (e.g., `@react-native-clipboard/clipboard`) — this would change `package.json`, `package-lock.json`, and likely native configuration
   - OR use of React Native's built-in `Clipboard` API (available in RN 0.76.9 but not currently used anywhere) — this would be a new usage pattern requiring product approval

**Precise authorization needed:** The user must approve both (a) a reference-copy interaction and (b) a clipboard facility before a subsequent batch can implement copy feedback. Neither is authorized by this prompt.

## 10. Acceptance status

| Criterion | Status |
|-----------|--------|
| Gate A: real reference-copy action exists | Fail — none found |
| Gate B: approved clipboard facility exists | Fail — none installed or used |
| No source changes when gate fails | Pass — zero files modified |
| No clipboard package installed | Pass — no dependency changes |
| No test changes when gate fails | Pass — zero test files modified |
| Report documents exact missing authorization | Pass — this report |

**Overall: NOT IMPLEMENTED (gate failure documented)** — Both gates failed. No implementation attempted. The report documents the exact blockers and required user decisions.

## 11. Recommended next action

**Do not start another implementation batch.** The next step is an explicit user decision:

1. Authorize whether SANAD should have a reference-copy interaction at all (product/UX decision).
2. If yes, authorize a clipboard facility (dependency installation or React Native built-in `Clipboard` adoption).
3. Only after both authorizations are granted can a subsequent batch implement accessible copy success/failure feedback using existing primitives (`AesToast`, `SanadFeedbackIndicator`) and add focused tests.

No clipboard package should be installed and no copy button should be created preemptively.