# SANAD Search Bar Integration Report

## Result and source adaptation

Adapted the corrected library's `search-bar\sanad-adapted\index.tsx` into the reusable `AesSearchBar` component. It uses `AppTextInput`, `AppIcon`, SANAD theme colors/tokens, and localization layout helpers. The component adds no framework, icon package, styling system, or dependency. Its input exposes a localized accessible label and hint, uses the native search keyboard action and blurs on submit, and keeps search keystrokes out of live-region announcements. The clear action is an accessible button with a 48dp target. No animation was introduced.

## Selected screen and rationale

Integrated search into `DeclarationListScreen.tsx` only. This screen has a meaningful search task—finding an authorized declaration by its human-readable reference, incident date, or displayed incident category—and already loads a role-scoped projection. `exposed_professional` remains limited to their own declarations through `getDeclarations({ requestingUserId: userId })`; `admin_reviewer` sees the records the existing repository query permits. The search applies only to that already-loaded array and does not change the query, navigation, row actions, or sort order.

`NotificationCentreScreen` was not selected. Its notification presentation and navigation are tied to localized messages and notification payloads, and searching those would require decisions about whether payload-derived or private text is safe to index. Declaration list search can use only its already-visible, bounded metadata and avoid that ambiguity.

## Data projection and matching safeguards

Search is local and offline. It includes only the displayed `reference_number`, `incident_date`, and translated incident-type label. Type labels are mapped from the existing typed category and searched in French, English, and Arabic so a category can be found regardless of the currently selected locale. Matching is case-insensitive, ignores Latin and Arabic combining marks/diacritics, collapses whitespace, and uses substring matching.

The matcher excludes the internal numeric record ID, status, free-text circumstances, department data, notes, and all other fields. It performs no database/network request, does not persist query history, and does not widen either role's projection. Search results preserve source order. Clearing the search clears the query and resets the existing status chip to “all,” restoring the complete authorized list. Selecting a status chip while a query is present continues to apply both filters.

## Localization, RTL, accessibility, and theme

Search label, placeholder, clear action, and no-results copy are localized in French, English, and Arabic. The field and clear control follow the active layout direction; input text direction and alignment follow dynamic RTL. The search bar uses existing SANAD card/border/theme tokens and follows light/dark theme changes. The clear button is accessible and at least 48dp wide and high. The input has no live-region behavior, avoiding announcements on each keystroke. Search has no motion and works without network access.

## Files created and modified

Created:

- `src/components/saved/AesSearchBar.tsx` — reusable themed and localized search control.
- `docs/research/open-source/SANAD_SEARCH_BAR_INTEGRATION_REPORT.md` — this report.

Modified:

- `src/components/index.ts` — exports the search component and props.
- `src/localization/index.ts` — adds declaration-search strings for all three locales.
- `src/features/aes-guardian/screens/DeclarationListScreen.tsx` — adds safe local matching and the search control.
- `src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx` — adds search, localization, RTL, accessibility, theme, clear, role-scope, and navigation coverage.

`src/components/index.ts` and `src/localization/index.ts` already had working-tree changes at baseline from earlier work; these search additions were layered on without reverting them.

## Validation

- Focused screen and regression suites: **2 suites passed; 46 tests passed** (`declaration-list-migration.test.tsx` and `declaration-list-details-batch4.test.tsx`).
- TypeScript: `npm run typecheck` passed.
- ESLint on changed files: **0 errors; 5 warnings**, all existing explicit-`any` warnings in `DeclarationListScreen.tsx`; no lint warnings were reported for the new component, localization changes, or tests.
- `git diff --check` passed. Git printed LF-to-CRLF working-copy warnings for pre-existing Android generated XML/report files.
- The Jest suites emitted React `act(...)` console warnings from existing screen test updates; all tests passed.
- The declaration list has focus-triggered data loading and no pull-to-refresh control. That behavior is unchanged; typing and clearing search only recompute the already-loaded list.
- No Android build, device test, or TalkBack acceptance was performed.

## Repository preservation

Baseline and final repository identity: branch `migration/aes-guardian`, HEAD `31b5582f113f86b4e609eb292d80d038b2bc5d9a`. The baseline porcelain-v2 status contained 669 paths and no staged paths. Before this report was created, the same 669 baseline paths remained present with unchanged status codes; the only additional paths were the new search component and the two declaration-list files modified by this task. The final status adds this report as the fourth task path. No baseline paths were removed or had their status codes changed, and there are no staged paths. No Git refs were changed. All pre-existing user changes were preserved.
