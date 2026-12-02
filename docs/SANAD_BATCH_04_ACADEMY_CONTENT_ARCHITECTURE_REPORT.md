# SANAD Batch 4: Academy Content Architecture Report

**Implementation date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `490a302c3263c04d686ac85d0c96cc59220884ba`

## 1. Repository baseline

Before and after Batch 4:

- Branch remained `migration/aes-guardian`.
- HEAD remained `490a302c3263c04d686ac85d0c96cc59220884ba`.
- Batch 2 Academy guest/landing implementation remained present.
- Batch 3 route inventory and navigation guards remained present.
- No commit, stage, reset, stash, branch switch, fetch or push occurred.

## 2. Preservation and conflict assessment

The implementation inspected existing Academy and navigation files before adding new independent Academy content files.

No existing modified source file was reset or discarded. The main landing screen remained unchanged in behavior and continues to show all five modules as unavailable or under preparation.

No database, migration, Android build or clinical workflow file was modified.

## 3. Existing architecture inspected

- `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`
- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
- `src/features/aes-guardian/index.ts`
- `src/navigation/academy-access.ts`
- `src/navigation/AppNavigator.tsx`
- `src/localization/index.ts`
- `src/components/AppText.tsx`
- `src/components/AppIcon.tsx`
- `src/components/saved/Questionnaire.tsx`
- `src/theme/ThemeContext.tsx`
- `src/theme/SanadUiKittenProvider.tsx`

The existing UI Kitten/Eva provider, AppText/AppIcon components and localization/RTL hooks remain the application foundation. No duplicate design system or content dependency was introduced.

## 4. Content model and file structure

Created:

- `src/features/academy/types.ts`
- `src/features/academy/activities.ts`
- `src/features/academy/modules.ts`
- `src/features/academy/loader.ts`
- `src/features/academy/validation.ts`
- `src/features/academy/index.ts`
- `src/features/academy/__tests__/academy-content.test.ts`

Modified:

- `src/features/academy/types.ts`
- `src/features/academy/validation.ts`
- `src/features/aes-guardian/index.ts`

The model provides:

- Stable Academy, module, lesson and activity IDs.
- Content pack versions and supported locales.
- Localized title, description, objective, prompt and feedback text.
- Section discriminated types.
- Source/reviewer/approval metadata placeholders.
- Lifecycle status.

## 5. Six activity contracts

The typed contracts in `src/features/academy/activities.ts` cover:

- `mcq`
- `true_false`
- `multi_select`
- `ordering`
- `matching`
- `scenario_branch`

Each contract supports localized prompt, instructions, accessible labels, feedback, hints, provenance, lifecycle status and structured answer representations.

Scenario branches are representational structures only. They do not execute code or make clinical decisions.

## 6. Five-module structure

Stable draft module IDs were created for:

1. Comprendre les AES
2. Reagir immediatement
3. Consulter sans delai
4. Comprendre le suivi
5. Prevenir les AES

The module structure includes proposed lesson IDs and no detailed clinical lesson content:

- 4 proposed lessons in modules 1-4
- 3 proposed lessons in module 5

All modules remain `draft`. No module, lesson or activity is marked approved or published.

## 7. Lifecycle and publication controls

`ContentLifecycle` supports:

- `draft`
- `under_clinical_review`
- `approved`
- `published`
- `withdrawn`

Validation enforces:

- Published modules require an approval record ID.
- Published content must belong to a published pack.
- Withdrawn content is excluded from active results.
- Lifecycle transitions are checked against a constrained transition map.

Approval identities and review records are not invented. Locale-specific lifecycle metadata is supported for future evidence.

## 8. French, English and Arabic

All bundled module placeholders include French, English and Arabic strings.

The model keeps long-form content locale-keyed and separate from interface translation keys.

Existing application RTL hooks remain reusable; no Arabic font or RTL dependency was added.

The loader reports missing locale fields. It does not silently fall back to French.

## 9. Offline loader

`src/features/academy/loader.ts` deterministically loads `BUNDLED_ACADEMY_CONTENT` from local TypeScript data.

It performs:

- Full content validation.
- Draft/withdrawn filtering.
- Optional locale completeness reporting.
- Clear `AcademyContentLoadError` output.

No network, CMS, cloud, image or runtime code loading is present.

## 10. Content validation

Validation currently detects:

- Duplicate module IDs
- Duplicate lesson IDs
- Duplicate activity IDs
- Missing module/lesson/activity references
- Invalid ordering permutations
- Invalid MCQ and multi-select answer references
- Invalid matching and scenario branch references
- Missing French/English/Arabic fields
- Missing feedback
- Withdrawn and draft content in active publication results
- Missing approval evidence for published modules

Invalid content reports stable content IDs and field names.

## 11. Tests

Exact commands:

```text
npm test -- --runInBand --watch=false --no-cache src/features/academy/__tests__/academy-content.test.ts src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx
npm run typecheck
```

Results:

- 3 Jest suites passed.
- 50 tests passed.
- `tsc --noEmit` passed.

The tests cover the five-module draft pack, locale completeness, lifecycle filtering, invalid references, duplicate IDs, all six activity contracts, and guest route security.

## 12. UI integration

No complete lesson UI or activity renderer was added.

`AcademyLandingScreen` remains a placeholder page and continues to show unavailable module structures.

The landing screen and existing guest route remain independent of the content loader. Clinical route guards remain separate.

## 13. Persistence

No SQLite migration or table was added.

No progress, outcome, review queue, milestone or research-attempt structure was implemented.

No T0/T1 research storage was added.

## 14. Explicit exclusions respected

This batch did not publish clinical educational copy or clinical answer keys.

It did not implement PEP, follow-up schedules, first-aid branching, gamification, content persistence or participant workflows.

## 15. Remaining limitations

- The bundled pack contains structure only and zero published lessons.
- There is no lesson/detail or activity UI.
- The existing module references do not yet resolve to lesson objects, intentionally because lessons are not implemented.
- Publication remains blocked by clinical, bilingual and institutional approval.
- No physical-device or TalkBack acceptance was performed.

## 16. Batch 5 recommendation

Proceed next only with approved lesson content, lesson detail UI and the first activity architecture. Do not create clinical answer keys or publish content until explicit approval evidence exists.
